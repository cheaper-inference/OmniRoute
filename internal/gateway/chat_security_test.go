package gateway

import (
	"io"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"

	"go.uber.org/goleak"
)

func TestGateway_SanitizationAndStreamPermitLifetime(t *testing.T) {
	defer goleak.VerifyNone(t)

	// 1. sanitizeErrorMessage strips .go:, goroutine lines, Bearer tokens, and sk- keys.
	raw := "goroutine 12 [running]:\ninternal/gateway/chat.go:42\nauth failed Bearer secretToken.123 and sk-abcdefgh12345678"
	cleaned := sanitizeErrorMessage(raw)
	if strings.Contains(cleaned, "goroutine ") || strings.Contains(cleaned, ".go:") ||
		strings.Contains(cleaned, "secretToken.123") || strings.Contains(cleaned, "sk-abcdefgh12345678") {
		t.Fatalf("sanitizeErrorMessage leaked sensitive info: %q", cleaned)
	}

	// 2. Semaphore permit is held across full SSE stream lifetime and released on EOF.
	pr, pw := io.Pipe()
	gw, db := newTestGateway(t, func(r *http.Request) (*http.Response, error) {
		return &http.Response{
			StatusCode: http.StatusOK,
			Header:     http.Header{"Content-Type": []string{"text/event-stream"}},
			Body:       pr,
		}, nil
	}, nil)
	defer gw.Close()

	insertTestNodeAndConn(t, db, "node-sem", "ns", "chat", "conn-sem", "sk-sem")
	_, _ = db.ExecContext(t.Context(), `UPDATE provider_connections SET max_concurrent = 1 WHERE id = 'conn-sem'`)

	streamDone := make(chan error, 1)
	go func() {
		req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"ns/m-sem","stream":true,"messages":[{"role":"user","content":"hi"}]}`))
		req.Header.Set("Content-Type", "application/json")
		rec := httptest.NewRecorder()
		NewRouter(gw).ServeHTTP(rec, req)
		streamDone <- nil
	}()

	_, _ = pw.Write([]byte("data: {\"id\":\"1\",\"choices\":[{\"index\":0,\"delta\":{\"content\":\"hi\"}}]}\n\n"))
	sem := gw.semaphores.GetSemaphore("node-sem:m-sem", 1)
	running, _, _ := sem.Stats()
	if running != 1 {
		_ = pw.Close()
		<-streamDone
		t.Fatalf("expected semaphore running == 1 during active SSE stream, got %d", running)
	}
	_, _ = pw.Write([]byte("data: [DONE]\n\n"))
	_ = pw.Close()
	<-streamDone

	runningAfter, _, _ := sem.Stats()
	if runningAfter != 0 {
		t.Fatalf("expected semaphore running == 0 after SSE stream EOF, got %d", runningAfter)
	}
}

func TestGateway_BifrostNonJSON4xxUsesDefaultErrorMessage(t *testing.T) {
	defer goleak.VerifyNone(t)

	bifrostSrv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusBadRequest)
		_, _ = w.Write([]byte("raw html/stack body internal/secret.go:99"))
	}))
	defer bifrostSrv.Close()

	bc := NewBifrostClient(BifrostConfig{
		BaseURL: bifrostSrv.URL,
		Enabled: true,
		Backend: "bifrost",
	})
	defer bc.client.CloseIdleConnections()

	req := httptest.NewRequest(http.MethodPost, "/v1/chat/completions", strings.NewReader(`{}`))
	rec := httptest.NewRecorder()
	handled, _, _ := bc.TryForward(rec, req, []byte(`{}`), "/v1/chat/completions", "corr-1", false)
	if !handled {
		t.Fatal("expected Bifrost 4xx to be handled")
	}
	if rec.Code != http.StatusBadRequest {
		t.Fatalf("status = %d, want 400", rec.Code)
	}
	body := rec.Body.String()
	if strings.Contains(body, "raw html/stack body") || strings.Contains(body, "secret.go") {
		t.Fatalf("Bifrost non-JSON 4xx leaked raw body: %s", body)
	}
	if !strings.Contains(body, `"Invalid request"`) {
		t.Fatalf("expected default 400 message, got: %s", body)
	}
}

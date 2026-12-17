package gateway

import (
	"bytes"
	"io"
	"net/http"
	"net/http/httptest"
	"strings"
	"sync/atomic"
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

func TestGateway_BifrostAndFallbackProxyBoundedDrain(t *testing.T) {
	defer goleak.VerifyNone(t)

	oversized := bytes.Repeat([]byte("X"), (1<<20)+2048)

	t.Run("Bifrost 5xx and oversized 4xx drain boundedly", func(t *testing.T) {
		var returnStatus atomic.Int32
		returnStatus.Store(http.StatusInternalServerError)

		srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			w.WriteHeader(int(returnStatus.Load()))
			_, _ = w.Write(oversized)
		}))
		defer srv.Close()

		bc := NewBifrostClient(BifrostConfig{
			BaseURL: srv.URL,
			Enabled: true,
			Backend: "auto",
		})
		defer bc.client.CloseIdleConnections()

		// 5xx falls back cleanly after draining up to 64KiB.
		req500 := httptest.NewRequest(http.MethodPost, "/v1/chat/completions", strings.NewReader(`{}`))
		rec500 := httptest.NewRecorder()
		handled, _, reason := bc.TryForward(rec500, req500, []byte(`{}`), "/v1/chat/completions", "corr-500", false)
		if handled || reason != "bifrost-error" {
			t.Fatalf("5xx TryForward = (handled=%v, reason=%q), want (false, bifrost-error)", handled, reason)
		}

		// Clear cooldown and test oversized non-JSON 4xx.
		bc.clearFailure(bc.cooldownKey("/v1/chat/completions"))
		returnStatus.Store(http.StatusBadRequest)

		req400 := httptest.NewRequest(http.MethodPost, "/v1/chat/completions", strings.NewReader(`{}`))
		rec400 := httptest.NewRecorder()
		handled, _, _ = bc.TryForward(rec400, req400, []byte(`{}`), "/v1/chat/completions", "corr-400", false)
		if !handled || rec400.Code != http.StatusBadRequest {
			t.Fatalf("4xx TryForward = (handled=%v, code=%d), want (true, 400)", handled, rec400.Code)
		}
		if !strings.Contains(rec400.Body.String(), `"Invalid request"`) {
			t.Fatalf("expected sanitized default 400 envelope, got %s", rec400.Body.String())
		}
	})

	t.Run("FallbackProxy HEAD drains boundedly with empty body", func(t *testing.T) {
		srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(http.StatusOK)
			_, _ = w.Write(oversized)
		}))
		defer srv.Close()

		fp := NewFallbackProxyWithBaseURL(srv.URL)
		defer fp.client.CloseIdleConnections()

		req := httptest.NewRequest(http.MethodHead, "/api/v1/models", nil)
		rec := httptest.NewRecorder()
		fp.ProxyRequest(rec, req, "models", nil, "corr-head")

		if rec.Code != http.StatusOK {
			t.Fatalf("HEAD status = %d, want 200", rec.Code)
		}
		if rec.Body.Len() != 0 {
			t.Fatalf("HEAD body len = %d, want 0", rec.Body.Len())
		}
	})
}

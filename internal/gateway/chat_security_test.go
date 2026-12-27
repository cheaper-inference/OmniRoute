package gateway

import (
	"bytes"
	"encoding/json"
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
	sem := gw.semaphores.GetSemaphore("node-sem:conn:conn-sem", 1)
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

func TestChatDispatch_SemaphoreScopedByConnectionID(t *testing.T) {
	defer goleak.VerifyNone(t)

	// 1. Two models on the same connection share the connection-scoped semaphore;
	// a different connection on the same provider/model uses its own semaphore.
	pr1, pw1 := io.Pipe()
	gw, db := newTestGateway(t, func(r *http.Request) (*http.Response, error) {
		if strings.Contains(r.Header.Get("Authorization"), "sk-conn-a") {
			return &http.Response{
				StatusCode: http.StatusOK,
				Header:     http.Header{"Content-Type": []string{"text/event-stream"}},
				Body:       pr1,
			}, nil
		}
		return &http.Response{
			StatusCode: http.StatusOK,
			Header:     http.Header{"Content-Type": []string{"application/json"}},
			Body:       io.NopCloser(strings.NewReader(`{"id":"ok-b","object":"chat.completion","choices":[{"index":0,"message":{"role":"assistant","content":"ok"},"finish_reason":"stop"}]}`)),
		}, nil
	}, nil)
	defer gw.Close()

	insertTestNodeAndConn(t, db, "node-sc", "nsc", "chat", "conn-a", "sk-conn-a")
	_, err := db.ExecContext(t.Context(), `
		INSERT INTO provider_connections (id, provider, auth_type, name, priority, is_active, api_key, max_concurrent, created_at, updated_at)
		VALUES ('conn-b', 'node-sc', 'apikey', 'ConnB', 2, 1, 'sk-conn-b', 1, '2026-01-01T00:00:00Z', '2026-01-01T00:00:00Z')
	`)
	if err != nil {
		t.Fatalf("insert conn-b: %v", err)
	}
	_, _ = db.ExecContext(t.Context(), `UPDATE provider_connections SET max_concurrent = 1 WHERE id = 'conn-a'`)

	router := NewRouter(gw)
	doneA := make(chan struct{})
	go func() {
		defer close(doneA)
		req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"nsc/model-1","stream":true,"messages":[{"role":"user","content":"hi"}]}`))
		req.Header.Set("Content-Type", "application/json")
		req.Header.Set(HeaderConnection, "conn-a")
		rec := httptest.NewRecorder()
		router.ServeHTTP(rec, req)
	}()

	_, _ = pw1.Write([]byte("data: {\"id\":\"1\",\"choices\":[{\"index\":0,\"delta\":{\"content\":\"a\"}}]}\n\n"))

	semA := gw.semaphores.GetSemaphore("node-sc:conn:conn-a", 1)
	if running, _, _ := semA.Stats(); running != 1 {
		_ = pw1.Close()
		<-doneA
		t.Fatalf("expected conn-a semaphore running == 1, got %d", running)
	}

	// Model-scoped key must NOT hold the connection permit.
	semModel1 := gw.semaphores.GetSemaphore("node-sc:model-1", 1)
	if running, _, _ := semModel1.Stats(); running != 0 {
		_ = pw1.Close()
		<-doneA
		t.Fatalf("expected model semaphore node-sc:model-1 running == 0, got %d", running)
	}

	// Different connection on the SAME model must succeed immediately without blocking on conn-a.
	reqB := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"nsc/model-1","messages":[{"role":"user","content":"hi-b"}]}`))
	reqB.Header.Set("Content-Type", "application/json")
	reqB.Header.Set(HeaderConnection, "conn-b")
	recB := httptest.NewRecorder()
	router.ServeHTTP(recB, reqB)
	if recB.Code != http.StatusOK {
		_ = pw1.Close()
		<-doneA
		t.Fatalf("expected conn-b request to succeed immediately, got %d (%s)", recB.Code, recB.Body.String())
	}

	_, _ = pw1.Write([]byte("data: [DONE]\n\n"))
	_ = pw1.Close()
	<-doneA

	if running, _, _ := semA.Stats(); running != 0 {
		t.Fatalf("expected conn-a semaphore running == 0 after stream EOF, got %d", running)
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

func TestGateway_BifrostExplicitBackendRejectsIneligibleRequests(t *testing.T) {
	defer goleak.VerifyNone(t)

	t.Run("TryForward rejects isIneligible even when Backend is bifrost", func(t *testing.T) {
		var hits atomic.Int32
		srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			hits.Add(1)
			w.WriteHeader(http.StatusOK)
		}))
		defer srv.Close()

		bc := NewBifrostClient(BifrostConfig{
			BaseURL: srv.URL,
			Enabled: true,
			Backend: "bifrost",
		})
		defer bc.client.CloseIdleConnections()

		req := httptest.NewRequest(http.MethodPost, "/v1/chat/completions", strings.NewReader(`{}`))
		rec := httptest.NewRecorder()
		handled, fbHdr, fbReason := bc.TryForward(rec, req, []byte(`{}`), "/v1/chat/completions", "corr-inelig", true)
		if handled || fbHdr != "bifrost-ineligible" || fbReason != "bifrost-ineligible" {
			t.Fatalf("TryForward = (handled=%v, hdr=%q, reason=%q), want (false, bifrost-ineligible, bifrost-ineligible)", handled, fbHdr, fbReason)
		}
		if hits.Load() != 0 {
			t.Fatalf("expected 0 hits to Bifrost server for ineligible request in explicit bifrost mode, got %d", hits.Load())
		}
	})

	t.Run("forced model bypasses explicit bifrost backend and dispatches authorized model", func(t *testing.T) {
		var bifrostHits atomic.Int32
		bifrostSrv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			bifrostHits.Add(1)
			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(http.StatusOK)
			_, _ = io.WriteString(w, `{"id":"cmpl-bifrost","object":"chat.completion","choices":[{"index":0,"message":{"role":"assistant","content":"wrong-path"},"finish_reason":"stop"}]}`)
		}))
		defer bifrostSrv.Close()

		var seenModel atomic.Value
		gw, db := newTestGateway(t, func(r *http.Request) (*http.Response, error) {
			var payload map[string]any
			if raw, err := io.ReadAll(r.Body); err == nil {
				_ = json.Unmarshal(raw, &payload)
				if m, ok := payload["model"].(string); ok {
					seenModel.Store(m)
				}
			}
			return jsonHTTPResponse(http.StatusOK, map[string]any{
				"id":      "cmpl-native",
				"object":  "chat.completion",
				"choices": []any{map[string]any{"index": 0, "message": map[string]any{"role": "assistant","content": "ok"}, "finish_reason": "stop"}},
			}), nil
		}, nil)
		defer gw.Close()

		gw.bifrost = NewBifrostClient(BifrostConfig{
			BaseURL: bifrostSrv.URL,
			Enabled: true,
			Backend: "bifrost",
		})
		defer gw.bifrost.client.CloseIdleConnections()

		if _, err := db.ExecContext(t.Context(), `ALTER TABLE api_keys ADD COLUMN key_hash TEXT`); err != nil {
			t.Fatalf("alter key_hash: %v", err)
		}
		if _, err := db.ExecContext(t.Context(), `ALTER TABLE api_keys ADD COLUMN forced_model TEXT`); err != nil {
			t.Fatalf("alter forced_model: %v", err)
		}
		if _, err := db.ExecContext(t.Context(), `ALTER TABLE api_keys ADD COLUMN is_active INTEGER DEFAULT 1`); err != nil {
			t.Fatalf("alter is_active: %v", err)
		}
		if _, err := db.ExecContext(t.Context(), `ALTER TABLE api_keys ADD COLUMN model_access_mode TEXT`); err != nil {
			t.Fatalf("alter model_access_mode: %v", err)
		}
		if _, err := db.ExecContext(t.Context(), `
			INSERT INTO api_keys (id, name, key, key_hash, is_active, forced_model, model_access_mode, allowed_models, created_at)
			VALUES ('ak-forced-b', 'Forced', 'sk-forced-b', ?, 1, 'nb/forced-model', 'restricted', '["nb/forced-model"]', '2026-01-01T00:00:00Z')
		`, HashAPIKeySHA256("sk-forced-b")); err != nil {
			t.Fatalf("insert forced key: %v", err)
		}
		insertTestNodeAndConn(t, db, "node-b", "nb", "chat", "conn-b", "sk-b")

		req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"nb/other-model","messages":[{"role":"user","content":"hi"}]}`))
		req.Header.Set("Content-Type", "application/json")
		req.Header.Set("Authorization", "Bearer sk-forced-b")
		rec := httptest.NewRecorder()
		NewRouter(gw).ServeHTTP(rec, req)

		if rec.Code != http.StatusOK {
			t.Fatalf("status = %d, want 200 (body: %s)", rec.Code, rec.Body.String())
		}
		if bifrostHits.Load() != 0 {
			t.Fatalf("expected 0 hits to Bifrost in explicit mode when forced_model is set, got %d", bifrostHits.Load())
		}
		if got, _ := seenModel.Load().(string); got != "forced-model" {
			t.Fatalf("upstream model = %q, want forced-model", got)
		}
	})
}

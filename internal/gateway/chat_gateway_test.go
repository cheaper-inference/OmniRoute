package gateway

import (
	"bytes"
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"sync"
	"testing"
	"time"

	"go.uber.org/goleak"

	"omniroute/internal/resilience"
	"omniroute/internal/store"
	"omniroute/internal/translator"
)

type roundTripFunc func(*http.Request) (*http.Response, error)

func (f roundTripFunc) RoundTrip(r *http.Request) (*http.Response, error) {
	return f(r)
}

func newTestGateway(t *testing.T, rt roundTripFunc, fbProxy *FallbackProxy) (*Gateway, *store.DB) {
	t.Helper()
	dbPath := filepath.Join(t.TempDir(), "test.sqlite")
	schemaPath := filepath.Join("..", "store", "testdata", "sqlite_schema_snapshot.sql")
	schemaBytes, err := os.ReadFile(schemaPath)
	if err != nil {
		t.Fatalf("read schema snapshot: %v", err)
	}
	baseSchema, _, found := strings.Cut(string(schemaBytes), "-- 3. Schema Column Healers")
	if !found {
		t.Fatalf("schema snapshot missing section 3 marker")
	}

	db, err := store.OpenGatewayDB(dbPath)
	if err != nil {
		t.Fatalf("OpenGatewayDB: %v", err)
	}
	if _, err := db.ExecContext(t.Context(), baseSchema); err != nil {
		_ = db.Close()
		t.Fatalf("apply schema: %v", err)
	}
	// Registered AFTER t.TempDir() so LIFO cleanup closes SQLite before dir removal.
	t.Cleanup(func() { _ = db.Close() })

	gw := NewGateway(GatewayDeps{
		DB:                   db,
		Store:                store.NewGatewayStore(db),
		FallbackProxy:        fbProxy,
		DisableFallbackProxy: fbProxy == nil,
		HTTPClient:           &http.Client{Transport: rt},
		OwnsDB:               true,
	})
	return gw, db
}

func insertTestNodeAndConn(t *testing.T, db *store.DB, nodeID, prefix, apiType, connID, apiKey string) {
	t.Helper()
	const ts = "2026-01-01T00:00:00Z"
	_, err := db.ExecContext(t.Context(), `
		INSERT INTO provider_nodes (id, type, name, prefix, api_type, base_url, created_at, updated_at)
		VALUES (?, 'openai-compatible', ?, ?, ?, 'https://mock.local/v1', ?, ?)
	`, nodeID, nodeID, prefix, apiType, ts, ts)
	if err != nil {
		t.Fatalf("insert provider_node %s: %v", nodeID, err)
	}
	_, err = db.ExecContext(t.Context(), `
		INSERT INTO provider_connections (id, provider, auth_type, name, priority, is_active, api_key, created_at, updated_at)
		VALUES (?, ?, 'apikey', ?, 1, 1, ?, ?, ?)
	`, connID, nodeID, connID, apiKey, ts, ts)
	if err != nil {
		t.Fatalf("insert provider_connection %s: %v", connID, err)
	}
}

func insertTestCombo(t *testing.T, db *store.DB, id, name string, data map[string]any) {
	t.Helper()
	const ts = "2026-01-01T00:00:00Z"
	raw, err := json.Marshal(data)
	if err != nil {
		t.Fatalf("marshal combo %s: %v", name, err)
	}
	_, err = db.ExecContext(t.Context(), `
		INSERT INTO combos (id, name, data, sort_order, created_at, updated_at) VALUES (?, ?, ?, 0, ?, ?)
	`, id, name, string(raw), ts, ts)
	if err != nil {
		t.Fatalf("insert combo %s: %v", name, err)
	}
}

func jsonHTTPResponse(status int, payload any) *http.Response {
	b, _ := json.Marshal(payload)
	return &http.Response{
		StatusCode: status,
		Header:     http.Header{"Content-Type": []string{"application/json"}},
		Body:       io.NopCloser(bytes.NewReader(b)),
	}
}

func TestGateway_AuthBeforeContentTypeAndDelegateFallback(t *testing.T) {
	defer goleak.VerifyNone(t)

	fbServer := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if got := r.Header.Get(headerV1FallbackSecret); got != "" {
			http.Error(w, "spoofed fallback secret leaked: "+got, http.StatusForbidden)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		_, _ = w.Write([]byte(`{"delegated":true}`))
	}))
	defer fbServer.Close()
	fbProxy := NewFallbackProxyWithBaseURL(fbServer.URL)
	defer fbProxy.client.CloseIdleConnections()

	gw, db := newTestGateway(t, func(r *http.Request) (*http.Response, error) {
		return jsonHTTPResponse(200, map[string]any{"id": "ok"}), nil
	}, fbProxy)
	defer gw.Close()

	_, err := db.ExecContext(t.Context(), `
		INSERT INTO key_value (namespace, key, value) VALUES ('settings', 'requireApiKey', 'true')
	`)
	if err != nil {
		t.Fatalf("insert requireApiKey: %v", err)
	}

	router := NewRouter(gw)

	// Unauthenticated with text/plain must get 401, not 415.
	req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader("not-json"))
	req.Header.Set("Content-Type", "text/plain")
	rec := httptest.NewRecorder()
	router.ServeHTTP(rec, req)
	if rec.Code != http.StatusUnauthorized {
		t.Fatalf("chat completions status = %d, want 401 (body: %s)", rec.Code, rec.Body.String())
	}

	// Same for /v1/messages -> 401 Anthropic format.
	reqMsg := httptest.NewRequest(http.MethodPost, "/api/v1/messages", strings.NewReader("not-json"))
	reqMsg.Header.Set("Content-Type", "text/plain")
	recMsg := httptest.NewRecorder()
	router.ServeHTTP(recMsg, reqMsg)
	if recMsg.Code != http.StatusUnauthorized {
		t.Fatalf("messages status = %d, want 401 (body: %s)", recMsg.Code, recMsg.Body.String())
	}
	if !strings.Contains(recMsg.Body.String(), `"type":"error"`) {
		t.Fatalf("expected Anthropic error envelope, got %s", recMsg.Body.String())
	}

	// sso_user auth sets DelegateFallback=true: invalid Content-Type still gets 415, valid JSON delegates.
	reqSSO415 := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{}`))
	reqSSO415.Header.Set(HeaderAuthKind, "sso_user")
	reqSSO415.Header.Set("Content-Type", "text/plain")
	recSSO415 := httptest.NewRecorder()
	router.ServeHTTP(recSSO415, reqSSO415)
	if recSSO415.Code != http.StatusUnsupportedMediaType {
		t.Fatalf("sso_user text/plain status = %d, want 415", recSSO415.Code)
	}

	// Spoofed dashboard_session header without cookie must be rejected with 401.
	reqSpoof := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"x","messages":[{"role":"user","content":"hi"}]}`))
	reqSpoof.Header.Set(HeaderAuthKind, "dashboard_session")
	reqSpoof.Header.Set("Content-Type", "application/json")
	recSpoof := httptest.NewRecorder()
	router.ServeHTTP(recSpoof, reqSpoof)
	if recSpoof.Code != http.StatusUnauthorized {
		t.Fatalf("spoofed dashboard_session status = %d, want 401", recSpoof.Code)
	}

	reqSSO := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"x","messages":[{"role":"user","content":"hi"}]}`))
	reqSSO.Header.Set(HeaderAuthKind, "sso_user")
	reqSSO.Header.Set(headerV1FallbackSecret, "client-spoofed-secret")
	reqSSO.Header.Set("Content-Type", "application/json")
	recSSO := httptest.NewRecorder()
	router.ServeHTTP(recSSO, reqSSO)
	if recSSO.Code != http.StatusOK || !strings.Contains(recSSO.Body.String(), `"delegated":true`) {
		t.Fatalf("sso_user delegate failed: code=%d body=%s", recSSO.Code, recSSO.Body.String())
	}
}

func TestGateway_RespectsCustomHTTPClientOnDirectProvider(t *testing.T) {
	defer goleak.VerifyNone(t)

	var seenAuth string
	var seenURL string
	gw, db := newTestGateway(t, func(r *http.Request) (*http.Response, error) {
		seenURL = r.URL.String()
		seenAuth = r.Header.Get("Authorization")
		return jsonHTTPResponse(200, map[string]any{
			"id":      "chatcmpl-1",
			"object":  "chat.completion",
			"model":   "gpt-4o",
			"choices": []any{map[string]any{"index": 0, "message": map[string]any{"role": "assistant", "content": "hi"}, "finish_reason": "stop"}},
		}), nil
	}, nil)
	defer gw.Close()

	_, err := db.ExecContext(t.Context(), `
		INSERT INTO provider_connections (id, provider, auth_type, name, priority, is_active, api_key, created_at, updated_at)
		VALUES ('conn-openai', 'openai', 'apikey', 'openai-main', 1, 1, 'sk-test-direct', '2026-01-01T00:00:00Z', '2026-01-01T00:00:00Z')
	`)
	if err != nil {
		t.Fatalf("insert openai connection: %v", err)
	}

	router := NewRouter(gw)
	req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"openai/gpt-4o","messages":[{"role":"user","content":"hi"}]}`))
	req.Header.Set("Content-Type", "application/json")
	rec := httptest.NewRecorder()
	router.ServeHTTP(rec, req)

	if rec.Code != http.StatusOK {
		t.Fatalf("status = %d, want 200 (body: %s)", rec.Code, rec.Body.String())
	}
	if seenURL == "" || seenAuth != "Bearer sk-test-direct" {
		t.Fatalf("custom HTTPClient was not used: url=%q auth=%q", seenURL, seenAuth)
	}
}

func TestGateway_ComboStrategiesNestedRefAndAuto(t *testing.T) {
	defer goleak.VerifyNone(t)

	var mu sync.Mutex
	var hitModels []string
	var hitAuths []string
	gw, db := newTestGateway(t, func(r *http.Request) (*http.Response, error) {
		raw, _ := io.ReadAll(r.Body)
		var body map[string]any
		_ = json.Unmarshal(raw, &body)
		m, _ := body["model"].(string)
		mu.Lock()
		hitModels = append(hitModels, m)
		hitAuths = append(hitAuths, r.Header.Get("Authorization"))
		mu.Unlock()
		return jsonHTTPResponse(200, map[string]any{
			"id":      "cmpl-" + m,
			"object":  "chat.completion",
			"model":   m,
			"choices": []any{map[string]any{"index": 0, "message": map[string]any{"role": "assistant", "content": "ok-" + m}, "finish_reason": "stop"}},
		}), nil
	}, nil)
	defer gw.Close()

	insertTestNodeAndConn(t, db, "node-a", "na", "chat", "conn-a", "sk-a")
	insertTestNodeAndConn(t, db, "node-b", "nb", "chat", "conn-b", "sk-b")
	_, err := db.ExecContext(t.Context(), `
		INSERT INTO provider_connections (id, provider, auth_type, name, priority, is_active, api_key, created_at, updated_at)
		VALUES ('conn-a2', 'node-a', 'apikey', 'node-a-2', 2, 1, 'sk-a2', '2026-01-01T00:00:00Z', '2026-01-01T00:00:00Z')
	`)
	if err != nil {
		t.Fatalf("insert conn-a2: %v", err)
	}

	// 1. Round-robin with nested combo-ref and pinned connectionId
	insertTestCombo(t, db, "c-inner", "inner-combo", map[string]any{
		"strategy": "priority",
		"models": []any{
			map[string]any{"kind": "model", "providerId": "na", "model": "m-inner", "connectionId": "conn-a2"},
		},
	})
	insertTestCombo(t, db, "c-rr", "rr-combo", map[string]any{
		"strategy": "round-robin",
		"models": []any{
			map[string]any{"kind": "combo-ref", "comboName": "inner-combo"},
			map[string]any{"kind": "model", "model": "nb/m-outer"},
		},
	})

	router := NewRouter(gw)
	for i := range 3 {
		req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"rr-combo","messages":[{"role":"user","content":"hi"}]}`))
		req.Header.Set("Content-Type", "application/json")
		rec := httptest.NewRecorder()
		router.ServeHTTP(rec, req)
		if rec.Code != http.StatusOK {
			t.Fatalf("rr call %d failed: %d %s", i, rec.Code, rec.Body.String())
		}
	}

	mu.Lock()
	gotModels := append([]string(nil), hitModels...)
	gotAuths := append([]string(nil), hitAuths...)
	hitModels = nil
	hitAuths = nil
	mu.Unlock()

	if len(gotModels) != 3 || gotModels[0] != "m-inner" || gotModels[1] != "m-outer" || gotModels[2] != "m-inner" {
		t.Fatalf("round-robin order = %v, want [m-inner m-outer m-inner]", gotModels)
	}
	if gotAuths[0] != "Bearer sk-a2" {
		t.Fatalf("step.ConnectionID was not honored: auth[0]=%q, want Bearer sk-a2", gotAuths[0])
	}

	// 2. Auto strategy uses ScorePool & circuit breaker state
	cbA := gw.circuitBreakers.GetOrCreate("provider:node-a", resilience.CircuitBreakerOptions{FailureThreshold: 1})
	_, _ = cbA.Execute(t.Context(), func() (any, error) { return nil, errors.New("boom") }, nil) // trips node-a to OPEN

	insertTestCombo(t, db, "c-auto", "auto-combo", map[string]any{
		"strategy": "auto",
		"models":   []any{"na/m-open", "nb/m-healthy"},
	})
	reqAuto := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"auto-combo","messages":[{"role":"user","content":"hi"}]}`))
	reqAuto.Header.Set("Content-Type", "application/json")
	recAuto := httptest.NewRecorder()
	router.ServeHTTP(recAuto, reqAuto)
	if recAuto.Code != http.StatusOK {
		t.Fatalf("auto combo failed: %d %s", recAuto.Code, recAuto.Body.String())
	}
	mu.Lock()
	autoModels := append([]string(nil), hitModels...)
	hitModels = nil
	mu.Unlock()
	if len(autoModels) != 1 || autoModels[0] != "m-healthy" {
		t.Fatalf("auto combo hit %v, want [m-healthy]", autoModels)
	}

	// 3. Least-used strategy balances across requests on Gateway
	insertTestCombo(t, db, "c-lu", "lu-combo", map[string]any{
		"strategy": "least-used",
		"models":   []any{"na/m-lu-1", "nb/m-lu-2"},
	})
	cbA.Reset()
	for i := range 2 {
		reqLU := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"lu-combo","messages":[{"role":"user","content":"hi"}]}`))
		reqLU.Header.Set("Content-Type", "application/json")
		recLU := httptest.NewRecorder()
		router.ServeHTTP(recLU, reqLU)
		if recLU.Code != http.StatusOK {
			t.Fatalf("least-used call %d failed: %d %s", i, recLU.Code, recLU.Body.String())
		}
	}
	mu.Lock()
	luModels := append([]string(nil), hitModels...)
	mu.Unlock()
	if len(luModels) != 2 || luModels[0] == luModels[1] {
		t.Fatalf("least-used should alternate across requests, got %v", luModels)
	}
}

func TestGateway_FusionComboNonStreamAndStream(t *testing.T) {
	defer goleak.VerifyNone(t)

	var mu sync.Mutex
	var called []string
	gw, db := newTestGateway(t, func(r *http.Request) (*http.Response, error) {
		raw, _ := io.ReadAll(r.Body)
		var body map[string]any
		_ = json.Unmarshal(raw, &body)
		m, _ := body["model"].(string)
		mu.Lock()
		called = append(called, m)
		mu.Unlock()
		reply := "panel-" + m
		if m == "m-judge" {
			reply = "synthesized-answer"
		}
		return jsonHTTPResponse(200, map[string]any{
			"id":      "cmpl-" + m,
			"object":  "chat.completion",
			"model":   m,
			"choices": []any{map[string]any{"index": 0, "message": map[string]any{"role": "assistant", "content": reply}, "finish_reason": "stop"}},
			"usage":   map[string]any{"prompt_tokens": 10, "completion_tokens": 5, "total_tokens": 15},
		}), nil
	}, nil)
	defer gw.Close()

	insertTestNodeAndConn(t, db, "node-p1", "p1", "chat", "conn-p1", "sk-1")
	insertTestNodeAndConn(t, db, "node-p2", "p2", "chat", "conn-p2", "sk-2")
	insertTestNodeAndConn(t, db, "node-j", "pj", "chat", "conn-j", "sk-j")

	insertTestCombo(t, db, "c-fusion", "fusion-combo", map[string]any{
		"strategy":   "fusion",
		"judgeModel": "pj/m-judge",
		"models":     []any{"p1/m1", "p2/m2"},
	})

	router := NewRouter(gw)

	// Non-streaming fusion
	req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"fusion-combo","messages":[{"role":"user","content":"synthesize"}]}`))
	req.Header.Set("Content-Type", "application/json")
	rec := httptest.NewRecorder()
	router.ServeHTTP(rec, req)
	if rec.Code != http.StatusOK {
		t.Fatalf("fusion non-stream status = %d, body=%s", rec.Code, rec.Body.String())
	}
	if !strings.Contains(rec.Body.String(), "synthesized-answer") {
		t.Fatalf("expected judge synthesis in body, got %s", rec.Body.String())
	}

	mu.Lock()
	calledCount := len(called)
	called = nil
	mu.Unlock()
	if calledCount != 3 {
		t.Fatalf("expected 3 calls (2 panel + 1 judge), got %d", calledCount)
	}

	// Streaming fusion on /v1/messages (Claude SSE, no [DONE])
	reqStream := httptest.NewRequest(http.MethodPost, "/api/v1/messages", strings.NewReader(`{"model":"fusion-combo","stream":true,"messages":[{"role":"user","content":"synthesize"}]}`))
	reqStream.Header.Set("Content-Type", "application/json")
	recStream := httptest.NewRecorder()
	router.ServeHTTP(recStream, reqStream)
	if recStream.Code != http.StatusOK {
		t.Fatalf("fusion stream status = %d, body=%s", recStream.Code, recStream.Body.String())
	}
	bodyStr := recStream.Body.String()
	if !strings.Contains(bodyStr, "event: message_stop") || !strings.Contains(bodyStr, "synthesized-answer") {
		t.Fatalf("expected Claude fusion SSE events, got %s", bodyStr)
	}
	if strings.Contains(bodyStr, "[DONE]") {
		t.Fatalf("Claude fusion stream must not emit [DONE], got %s", bodyStr)
	}
}

func TestGateway_FusionPersistsUsageForEveryPanelAndJudge(t *testing.T) {
	defer goleak.VerifyNone(t)

	usageByModel := map[string][2]int64{
		"m1":      {11, 3},
		"m2":      {17, 5},
		"m-judge": {23, 7},
	}

	gw, db := newTestGateway(t, func(r *http.Request) (*http.Response, error) {
		raw, _ := io.ReadAll(r.Body)
		var body map[string]any
		_ = json.Unmarshal(raw, &body)
		m, _ := body["model"].(string)
		tok := usageByModel[m]
		reply := "panel-" + m
		if m == "m-judge" {
			reply = "synthesized-answer"
		}
		return jsonHTTPResponse(200, map[string]any{
			"id":      "cmpl-" + m,
			"object":  "chat.completion",
			"model":   m,
			"choices": []any{map[string]any{"index": 0, "message": map[string]any{"role": "assistant", "content": reply}, "finish_reason": "stop"}},
			"usage":   map[string]any{"prompt_tokens": tok[0], "completion_tokens": tok[1], "total_tokens": tok[0] + tok[1]},
		}), nil
	}, nil)
	addCallLogsTTFTColumnForTest(t, db)
	writer := store.NewGatewayUsageWriter(db, store.WithFlushSize(20), store.WithFlushInterval(50*time.Millisecond))
	gw.usageWriter = writer
	defer func() {
		_ = writer.Close()
		_ = gw.Close()
	}()

	insertTestNodeAndConn(t, db, "node-fp1", "fp1", "chat", "conn-fp1", "sk-1")
	insertTestNodeAndConn(t, db, "node-fp2", "fp2", "chat", "conn-fp2", "sk-2")
	insertTestNodeAndConn(t, db, "node-fj", "fpj", "chat", "conn-fj", "sk-j")
	insertTestCombo(t, db, "c-fusion-usage", "fusion-usage-combo", map[string]any{
		"strategy":   "fusion",
		"judgeModel": "fpj/m-judge",
		"models":     []any{"fp1/m1", "fp2/m2"},
	})

	router := NewRouter(gw)

	// 1. Non-streaming fusion: 2 panel + 1 judge = 3 usage rows (no drops, no duplicates).
	req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"fusion-usage-combo","messages":[{"role":"user","content":"synthesize"}]}`))
	req.Header.Set("Content-Type", "application/json")
	rec := httptest.NewRecorder()
	router.ServeHTTP(rec, req)
	if rec.Code != http.StatusOK {
		t.Fatalf("non-stream fusion status = %d, body=%s", rec.Code, rec.Body.String())
	}
	if err := writer.Flush(t.Context()); err != nil {
		t.Fatalf("flush usage writer: %v", err)
	}

	assertCounts := func(wantRows int, wantIn, wantOut int64, phase string) {
		t.Helper()
		var usageRows, callLogRows int
		var sumIn, sumOut int64
		if err := db.QueryRowContext(t.Context(), `SELECT COUNT(*), COALESCE(SUM(tokens_input),0), COALESCE(SUM(tokens_output),0) FROM usage_history`).Scan(&usageRows, &sumIn, &sumOut); err != nil {
			t.Fatalf("%s query usage_history: %v", phase, err)
		}
		if err := db.QueryRowContext(t.Context(), `SELECT COUNT(*) FROM call_logs`).Scan(&callLogRows); err != nil {
			t.Fatalf("%s query call_logs: %v", phase, err)
		}
		if usageRows != wantRows || callLogRows != wantRows {
			t.Fatalf("%s rows: usage_history=%d call_logs=%d, want %d", phase, usageRows, callLogRows, wantRows)
		}
		if sumIn != wantIn || sumOut != wantOut {
			t.Fatalf("%s tokens: in=%d out=%d, want in=%d out=%d", phase, sumIn, sumOut, wantIn, wantOut)
		}
	}
	assertCounts(3, 51, 15, "non-stream")

	// 2. Streaming fusion: 3 additional rows (6 total, 102 in / 30 out total).
	reqStream := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"fusion-usage-combo","stream":true,"messages":[{"role":"user","content":"synthesize-stream"}]}`))
	reqStream.Header.Set("Content-Type", "application/json")
	recStream := httptest.NewRecorder()
	router.ServeHTTP(recStream, reqStream)
	if recStream.Code != http.StatusOK {
		t.Fatalf("stream fusion status = %d, body=%s", recStream.Code, recStream.Body.String())
	}
	if err := writer.Flush(t.Context()); err != nil {
		t.Fatalf("flush usage writer after stream: %v", err)
	}
	assertCounts(6, 102, 30, "stream")
}

func TestGateway_FusionStreamSerializesToolCalls(t *testing.T) {
	defer goleak.VerifyNone(t)

	t.Run("Claude SSE emits tool_use block, input_json_delta, and stop_reason", func(t *testing.T) {
		gw, db := newTestGateway(t, func(r *http.Request) (*http.Response, error) {
			return jsonHTTPResponse(200, map[string]any{
				"id":     "msg_tool_1",
				"object": "chat.completion",
				"model":  "m-tc",
				"choices": []any{
					map[string]any{
						"index":         0,
						"finish_reason": "tool_calls",
						"message": map[string]any{
							"role":    "assistant",
							"content": "Checking weather.",
							"tool_calls": []any{
								map[string]any{
									"id":   "toolu_123",
									"type": "function",
									"function": map[string]any{
										"name":      "get_weather",
										"arguments": `{"city":"NYC"}`,
									},
								},
							},
						},
					},
				},
				"usage": map[string]any{"prompt_tokens": 12, "completion_tokens": 8, "total_tokens": 20},
			}), nil
		}, nil)
		defer gw.Close()

		insertTestNodeAndConn(t, db, "node-ftc-c", "ftcc", "chat", "conn-ftc-c", "sk-c")
		insertTestCombo(t, db, "c-ftc-c", "fusion-tc-claude", map[string]any{
			"strategy": "fusion",
			"models":   []any{"ftcc/m-tc"},
		})

		req := httptest.NewRequest(http.MethodPost, "/api/v1/messages", strings.NewReader(`{"model":"fusion-tc-claude","stream":true,"tools":[{"name":"get_weather","input_schema":{"type":"object"}}],"messages":[{"role":"user","content":"weather?"}]}`))
		req.Header.Set("Content-Type", "application/json")
		rec := httptest.NewRecorder()
		NewRouter(gw).ServeHTTP(rec, req)
		if rec.Code != http.StatusOK {
			t.Fatalf("status = %d body=%s", rec.Code, rec.Body.String())
		}
		wire := rec.Body.String()
		for _, want := range []string{
			`"type":"tool_use"`,
			`"id":"toolu_123"`,
			`"name":"get_weather"`,
			`"type":"input_json_delta"`,
			`"partial_json":"{\"city\":\"NYC\"}"`,
			`"stop_reason":"tool_use"`,
		} {
			if !strings.Contains(wire, want) {
				t.Fatalf("Claude fusion SSE missing %s\nwire:\n%s", want, wire)
			}
		}
	})

	t.Run("OpenAI SSE emits delta.tool_calls with arguments and finish_reason", func(t *testing.T) {
		gw, db := newTestGateway(t, func(r *http.Request) (*http.Response, error) {
			return jsonHTTPResponse(200, map[string]any{
				"id":     "chatcmpl-tc-1",
				"object": "chat.completion",
				"model":  "m-tc",
				"choices": []any{
					map[string]any{
						"index":         0,
						"finish_reason": "tool_calls",
						"message": map[string]any{
							"role":    "assistant",
							"content": nil,
							"tool_calls": []any{
								map[string]any{
									"id":   "call_456",
									"type": "function",
									"function": map[string]any{
										"name":      "get_weather",
										"arguments": `{"city":"NYC"}`,
									},
								},
							},
						},
					},
				},
				"usage": map[string]any{"prompt_tokens": 12, "completion_tokens": 8, "total_tokens": 20},
			}), nil
		}, nil)
		defer gw.Close()

		insertTestNodeAndConn(t, db, "node-ftc-o", "ftco", "chat", "conn-ftc-o", "sk-o")
		insertTestCombo(t, db, "c-ftc-o", "fusion-tc-openai", map[string]any{
			"strategy": "fusion",
			"models":   []any{"ftco/m-tc"},
		})

		req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"fusion-tc-openai","stream":true,"tools":[{"type":"function","function":{"name":"get_weather","parameters":{"type":"object"}}}],"messages":[{"role":"user","content":"weather?"}]}`))
		req.Header.Set("Content-Type", "application/json")
		rec := httptest.NewRecorder()
		NewRouter(gw).ServeHTTP(rec, req)
		if rec.Code != http.StatusOK {
			t.Fatalf("status = %d body=%s", rec.Code, rec.Body.String())
		}
		wire := rec.Body.String()
		for _, want := range []string{
			`"tool_calls":[`,
			`"index":0`,
			`"id":"call_456"`,
			`"name":"get_weather"`,
			`"arguments":"{\"city\":\"NYC\"}"`,
			`"finish_reason":"tool_calls"`,
			`data: [DONE]`,
		} {
			if !strings.Contains(wire, want) {
				t.Fatalf("OpenAI fusion SSE missing %s\nwire:\n%s", want, wire)
			}
		}
	})
}

func TestGateway_ClaudeSSESuppressesDoneAndFlushesTrailing(t *testing.T) {
	defer goleak.VerifyNone(t)

	gw, db := newTestGateway(t, func(r *http.Request) (*http.Response, error) {
		sseStream := strings.Join([]string{
			`data: {"id":"chatcmpl-1","object":"chat.completion.chunk","model":"m-openai","choices":[{"index":0,"delta":{"role":"assistant","content":"Hello"},"finish_reason":null}]}`,
			``,
			`data: {"id":"chatcmpl-1","object":"chat.completion.chunk","model":"m-openai","choices":[{"index":0,"delta":{},"finish_reason":"stop"}]}`,
			``,
			`data: [DONE]`,
			``,
		}, "\n")
		return &http.Response{
			StatusCode: http.StatusOK,
			Header:     http.Header{"Content-Type": []string{"text/event-stream"}},
			Body:       io.NopCloser(strings.NewReader(sseStream)),
		}, nil
	}, nil)
	defer gw.Close()

	insertTestNodeAndConn(t, db, "node-oai", "oai", "chat", "conn-oai", "sk-oai")

	// 1. /v1/messages (FormatClaude): must suppress data: [DONE]
	router := NewRouter(gw)
	req := httptest.NewRequest(http.MethodPost, "/api/v1/messages", strings.NewReader(`{"model":"oai/m-openai","stream":true,"messages":[{"role":"user","content":"hi"}]}`))
	req.Header.Set("Content-Type", "application/json")
	rec := httptest.NewRecorder()
	router.ServeHTTP(rec, req)
	if rec.Code != http.StatusOK {
		t.Fatalf("messages stream status = %d, body=%s", rec.Code, rec.Body.String())
	}
	outClaude := rec.Body.String()
	if strings.Contains(outClaude, "[DONE]") {
		t.Fatalf("FormatClaude stream must suppress [DONE], got:\n%s", outClaude)
	}
	if !strings.Contains(outClaude, "event: message_stop") {
		t.Fatalf("expected message_stop in Claude SSE stream, got:\n%s", outClaude)
	}

	// 2. FormatOpenAIResponses trailing flush on [DONE] emits response.completed
	sseStream := strings.Join([]string{
		`data: {"id":"chatcmpl-1","object":"chat.completion.chunk","model":"m-openai","choices":[{"index":0,"delta":{"role":"assistant","content":"Hello"},"finish_reason":null}]}`,
		``,
		`data: {"id":"chatcmpl-1","object":"chat.completion.chunk","model":"m-openai","choices":[{"index":0,"delta":{},"finish_reason":"stop"}]}`,
		``,
		`data: [DONE]`,
		``,
	}, "\n")
	reqCtx := &chatRequestContext{
		clientFormat: translator.FormatOpenAIResponses,
		modelStr:     "oai/m-openai",
		stream:       true,
	}
	attempt := &upstreamAttempt{
		target: resolvedTarget{providerID: "node-oai", model: "m-openai", format: translator.FormatOpenAI},
		conn:   &store.GatewayProviderConnection{ID: "conn-oai"},
		resp: &http.Response{
			StatusCode: http.StatusOK,
			Header:     http.Header{"Content-Type": []string{"text/event-stream"}},
			Body:       io.NopCloser(strings.NewReader(sseStream)),
		},
	}
	recResp := httptest.NewRecorder()
	reqResp := httptest.NewRequest(http.MethodPost, "/api/v1/responses", nil)
	if err := gw.streamUpstreamAttempt(recResp, reqResp, reqCtx, attempt); err != nil {
		t.Fatalf("streamUpstreamAttempt OpenAIResponses failed: %v", err)
	}
	outResp := recResp.Body.String()
	if !strings.Contains(outResp, `"type":"response.completed"`) {
		t.Fatalf("expected trailing response.completed event on [DONE], got:\n%s", outResp)
	}
	if !strings.Contains(outResp, "data: [DONE]") {
		t.Fatalf("expected data: [DONE] for non-Claude stream, got:\n%s", outResp)
	}
}

func TestGateway_BareModelLookup(t *testing.T) {
	defer goleak.VerifyNone(t)

	var seenModel string
	gw, db := newTestGateway(t, func(r *http.Request) (*http.Response, error) {
		raw, _ := io.ReadAll(r.Body)
		var body map[string]any
		_ = json.Unmarshal(raw, &body)
		seenModel, _ = body["model"].(string)
		return jsonHTTPResponse(200, map[string]any{
			"id":      "cmpl-bare",
			"object":  "chat.completion",
			"model":   seenModel,
			"choices": []any{map[string]any{"index": 0, "message": map[string]any{"role": "assistant", "content": "ok"}, "finish_reason": "stop"}},
		}), nil
	}, nil)
	defer gw.Close()

	insertTestNodeAndConn(t, db, "node-custom", "nc", "chat", "conn-nc", "sk-nc")
	_, err := db.ExecContext(t.Context(), `
		INSERT INTO key_value (namespace, key, value)
		VALUES ('customModels', 'nc', '[{"id":"my-bare-custom"}]')
	`)
	if err != nil {
		t.Fatalf("insert customModels: %v", err)
	}

	router := NewRouter(gw)

	// 1. Custom model bare lookup succeeds
	req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"my-bare-custom","messages":[{"role":"user","content":"hi"}]}`))
	req.Header.Set("Content-Type", "application/json")
	rec := httptest.NewRecorder()
	router.ServeHTTP(rec, req)
	if rec.Code != http.StatusOK || seenModel != "my-bare-custom" {
		t.Fatalf("bare custom model lookup failed: code=%d seen=%q body=%s", rec.Code, seenModel, rec.Body.String())
	}

	// 2. Catalog model bare lookup (from providerModels/providerRegistry) resolves instead of 404 model_not_found
	settings, _ := gw.store.GetGatewaySettings(t.Context())
	resolved, err := gw.resolveSingleTarget("deepseek-chat", nil, settings)
	if err != nil && err != errDelegateFallback {
		t.Fatalf("expected catalog bare model deepseek-chat to resolve (or delegate Tier-2), got err: %v", err)
	}
	if err == nil && resolved.providerID == "" {
		t.Fatalf("expected non-empty providerID for deepseek-chat")
	}

	// 3. Unknown bare model returns 404 model_not_found
	req404 := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"totally-unknown-bare-model-999","messages":[{"role":"user","content":"hi"}]}`))
	req404.Header.Set("Content-Type", "application/json")
	rec404 := httptest.NewRecorder()
	router.ServeHTTP(rec404, req404)
	if rec404.Code != http.StatusNotFound || !strings.Contains(rec404.Body.String(), `"model_not_found"`) {
		t.Fatalf("expected 404 model_not_found, got %d %s", rec404.Code, rec404.Body.String())
	}
}

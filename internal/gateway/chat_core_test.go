package gateway

import (
	"bufio"
	"context"
	"crypto/aes"
	"crypto/cipher"
	"crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"sync"
	"sync/atomic"
	"testing"
	"testing/iotest"
	"time"

	"go.uber.org/goleak"
	"golang.org/x/crypto/scrypt"

	"omniroute/internal/resilience"
	"omniroute/internal/sse"
	"omniroute/internal/store"
	"omniroute/internal/translator"
	"omniroute/internal/translator/helpers"
)

func openGatewayTestDB(t *testing.T) (*store.DB, string) {
	t.Helper()

	dir := t.TempDir()
	dbPath := filepath.Join(dir, "storage.sqlite")
	schemaPath := filepath.Join("..", "store", "testdata", "sqlite_schema_snapshot.sql")
	schemaBytes, err := os.ReadFile(schemaPath)
	if err != nil {
		t.Fatalf("read schema snapshot %q: %v", schemaPath, err)
	}
	baseSchema, _, found := strings.Cut(string(schemaBytes), "-- 3. Schema Column Healers")
	if !found {
		t.Fatalf("schema snapshot %q missing section 3 marker", schemaPath)
	}

	db, err := store.OpenGatewayDB(dbPath)
	if err != nil {
		t.Fatalf("OpenGatewayDB(%q): %v", dbPath, err)
	}
	if _, err := db.ExecContext(t.Context(), baseSchema); err != nil {
		_ = db.Close()
		t.Fatalf("apply schema snapshot: %v", err)
	}
	// Registered AFTER t.TempDir() so LIFO cleanup closes SQLite before dir removal.
	t.Cleanup(func() { _ = db.Close() })
	return db, dbPath
}

func addAPIKeyPolicyColumnsForTest(t *testing.T, db *store.DB) {
	t.Helper()
	stmts := []string{
		"ALTER TABLE api_keys ADD COLUMN key_hash TEXT",
		"ALTER TABLE api_keys ADD COLUMN allowed_combos TEXT",
		"ALTER TABLE api_keys ADD COLUMN allowed_connections TEXT",
		"ALTER TABLE api_keys ADD COLUMN model_access_mode TEXT",
		"ALTER TABLE api_keys ADD COLUMN is_active INTEGER DEFAULT 1",
		"ALTER TABLE api_keys ADD COLUMN is_banned INTEGER DEFAULT 0",
		"ALTER TABLE api_keys ADD COLUMN revoked_at TEXT",
		"ALTER TABLE api_keys ADD COLUMN expires_at TEXT",
		"ALTER TABLE api_keys ADD COLUMN forced_model TEXT",
		"ALTER TABLE api_keys ADD COLUMN stream_default_mode TEXT",
		"ALTER TABLE api_keys ADD COLUMN cache_default_mode TEXT",
		"ALTER TABLE api_keys ADD COLUMN disable_non_public_models INTEGER DEFAULT 0",
		"ALTER TABLE api_keys ADD COLUMN scopes TEXT",
		"ALTER TABLE api_keys ADD COLUMN max_requests_per_minute INTEGER",
		"ALTER TABLE api_keys ADD COLUMN max_requests_per_day INTEGER",
		"ALTER TABLE api_keys ADD COLUMN rate_limits TEXT",
	}
	for _, stmt := range stmts {
		if _, err := db.ExecContext(t.Context(), stmt); err != nil {
			t.Fatalf("exec %q: %v", stmt, err)
		}
	}
}

func addCallLogsTTFTColumnForTest(t *testing.T, db *store.DB) {
	t.Helper()
	if _, err := db.ExecContext(t.Context(), "ALTER TABLE call_logs ADD COLUMN ttft_ms INTEGER DEFAULT NULL"); err != nil {
		t.Fatalf("ALTER TABLE call_logs ttft_ms: %v", err)
	}
}

func encryptFieldForGatewayTest(t *testing.T, plaintext, secret string, legacySalt bool) string {
	t.Helper()

	const (
		encryptedPrefix = "enc:v1:"
		staticSalt      = "omniroute-field-encryption-v1"
		scryptN         = 16384
		scryptR         = 8
		scryptP         = 1
		scryptKeyLen    = 32
		aesGCMIVLen     = 16
		aesGCMTagLen    = 16
	)

	var salt []byte
	if legacySalt {
		sum := sha256.Sum256([]byte(secret))
		salt = sum[:16]
	} else {
		salt = []byte(staticSalt)
	}

	key, err := scrypt.Key([]byte(secret), salt, scryptN, scryptR, scryptP, scryptKeyLen)
	if err != nil {
		t.Fatalf("scrypt.Key: %v", err)
	}

	block, err := aes.NewCipher(key)
	if err != nil {
		t.Fatalf("aes.NewCipher: %v", err)
	}
	aead, err := cipher.NewGCMWithNonceSize(block, aesGCMIVLen)
	if err != nil {
		t.Fatalf("cipher.NewGCMWithNonceSize: %v", err)
	}

	iv := make([]byte, aesGCMIVLen)
	if _, err := io.ReadFull(rand.Reader, iv); err != nil {
		t.Fatalf("rand.Read iv: %v", err)
	}

	sealed := aead.Seal(nil, iv, []byte(plaintext), nil)
	ct := sealed[:len(sealed)-aesGCMTagLen]
	tag := sealed[len(sealed)-aesGCMTagLen:]

	return encryptedPrefix + hex.EncodeToString(iv) + ":" + hex.EncodeToString(ct) + ":" + hex.EncodeToString(tag)
}

func insertNodeWithBaseURL(t *testing.T, db *store.DB, nodeID, nodeType, prefix, apiType, baseURL, connID, apiKey string, priority int) {
	t.Helper()
	const ts = "2026-01-01T00:00:00Z"
	_, err := db.ExecContext(t.Context(), `
		INSERT INTO provider_nodes (id, type, name, prefix, api_type, base_url, created_at, updated_at)
		VALUES (?, ?, ?, ?, ?, ?, ?, ?)
	`, nodeID, nodeType, nodeID, prefix, apiType, baseURL, ts, ts)
	if err != nil {
		t.Fatalf("insert provider_node %s: %v", nodeID, err)
	}
	if connID != "" {
		_, err = db.ExecContext(t.Context(), `
			INSERT INTO provider_connections (id, provider, auth_type, name, priority, is_active, api_key, created_at, updated_at)
			VALUES (?, ?, 'apikey', ?, ?, 1, ?, ?, ?)
		`, connID, nodeID, connID, priority, apiKey, ts, ts)
		if err != nil {
			t.Fatalf("insert provider_connection %s: %v", connID, err)
		}
	}
}

func TestChatCore_NonStreamAndStream_OpenAIAndAnthropic(t *testing.T) {
	defer goleak.VerifyNone(t)

	upstream := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		raw, _ := io.ReadAll(r.Body)
		var body map[string]any
		_ = json.Unmarshal(raw, &body)
		stream, _ := body["stream"].(bool)

		if strings.HasSuffix(r.URL.Path, "/messages") {
			if stream {
				w.Header().Set("Content-Type", "text/event-stream")
				w.WriteHeader(http.StatusOK)
				_, _ = io.WriteString(w, strings.Join([]string{
					`event: message_start`,
					`data: {"type":"message_start","message":{"id":"msg_up_1","type":"message","role":"assistant","model":"claude-sonnet-4","content":[],"usage":{"input_tokens":15,"output_tokens":0}}}`,
					``,
					`event: content_block_start`,
					`data: {"type":"content_block_start","index":0,"content_block":{"type":"text","text":""}}`,
					``,
					`event: content_block_delta`,
					"data: {\"type\":\"content_block_delta\",\"index\":0,\"delta\":{\"type\":\"text_delta\",\"text\":\"Hello\\u200B world\"}}",
					``,
					`event: content_block_stop`,
					`data: {"type":"content_block_stop","index":0}`,
					``,
					`event: message_delta`,
					`data: {"type":"message_delta","delta":{"stop_reason":"end_turn"},"usage":{"output_tokens":7}}`,
					``,
					`event: message_stop`,
					`data: {"type":"message_stop"}`,
					``,
				}, "\n"))
				return
			}
			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(http.StatusOK)
			_ = json.NewEncoder(w).Encode(map[string]any{
				"id":    "msg_up_nonstream",
				"type":  "message",
				"role":  "assistant",
				"model": "claude-sonnet-4",
				"content": []any{
					map[string]any{"type": "thinking", "thinking": "step by step"},
					map[string]any{"type": "text", "text": "Answer ready"},
					map[string]any{"type": "tool_use", "id": "toolu_1", "name": "lookup", "input": map[string]any{"q": "go"}},
				},
				"stop_reason": "tool_use",
				"usage":       map[string]any{"input_tokens": 21, "output_tokens": 9},
			})
			return
		}

		if stream {
			w.Header().Set("Content-Type", "text/event-stream")
			w.WriteHeader(http.StatusOK)
			_, _ = io.WriteString(w, strings.Join([]string{
				`data: {"id":"chatcmpl-stream-1","object":"chat.completion.chunk","model":"gpt-4o","choices":[{"index":0,"delta":{"role":"assistant","content":"Hi\u200B there"},"finish_reason":null}]}`,
				``,
				`data: {"id":"chatcmpl-stream-1","object":"chat.completion.chunk","model":"gpt-4o","choices":[{"index":0,"delta":{"tool_calls":[{"index":0,"id":"call_1","type":"function","function":{"name":"ping","arguments":"{}"}}]},"finish_reason":"tool_calls"}],"usage":{"prompt_tokens":11,"completion_tokens":4,"total_tokens":15}}`,
				``,
				`data: [DONE]`,
				``,
			}, "\n"))
			return
		}

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		_ = json.NewEncoder(w).Encode(map[string]any{
			"id":      "chatcmpl-json-1",
			"object":  "chat.completion",
			"created": 1700000001,
			"model":   "gpt-4o",
			"choices": []any{
				map[string]any{
					"index": 0,
					"message": map[string]any{
						"role":              "assistant",
						"content":           "Clean\u200B <|reasoning|>reply to=functions.secret{\"a\":1}",
						"reasoning_content": "internal thought",
						"tool_calls": []any{
							map[string]any{
								"id":   "call_abc",
								"type": "function",
								"function": map[string]any{
									"name":      "get_weather",
									"arguments": "{\"city\":\"NY\u200B\"}",
								},
							},
						},
					},
					"finish_reason": "tool_calls",
				},
			},
			"usage": map[string]any{"prompt_tokens": 12, "completion_tokens": 8, "total_tokens": 20},
		})
	}))
	defer upstream.Close()

	db, dbPath := openGatewayTestDB(t)
	defer db.Close()
	insertNodeWithBaseURL(t, db, "node-oai", "openai-compatible", "oai", "chat", upstream.URL+"/v1", "conn-oai", "sk-oai-test", 1)
	insertNodeWithBaseURL(t, db, "node-anth", "anthropic-compatible", "anth", "messages", upstream.URL, "conn-anth", "sk-anth-test", 1)

	gw := NewGateway(GatewayDeps{
		DB:                   db,
		Store:                store.NewGatewayStore(db),
		DisableFallbackProxy: true,
		OwnsRateLimiter:      true,
	})
	defer gw.Close()

	router := NewRouter(gw)

	t.Run("OpenAI non-streaming JSON", func(t *testing.T) {
		req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{
			"model":"oai/gpt-4o",
			"messages":[{"role":"user","content":"weather?"}],
			"tools":[{"type":"function","function":{"name":"get_weather","parameters":{"type":"object"}}}]
		}`))
		req.Header.Set("Content-Type", "application/json")
		req.Header.Set(HeaderCorrelationID, "corr-oai-json")
		rec := httptest.NewRecorder()
		router.ServeHTTP(rec, req)

		if rec.Code != http.StatusOK {
			t.Fatalf("status = %d, want 200 (body: %s)", rec.Code, rec.Body.String())
		}
		h := rec.Header()
		if h.Get(HeaderCorrelationID) != "corr-oai-json" {
			t.Errorf("X-Correlation-Id = %q, want corr-oai-json", h.Get(HeaderCorrelationID))
		}
		if h.Get(HeaderProvider) != "node-oai" || h.Get(HeaderModel) != "gpt-4o" {
			t.Errorf("provider/model headers = (%q, %q), want (node-oai, gpt-4o)", h.Get(HeaderProvider), h.Get(HeaderModel))
		}
		if h.Get(HeaderCache) != "MISS" || h.Get(HeaderLatencyMs) == "" {
			t.Errorf("cache=%q latency=%q", h.Get(HeaderCache), h.Get(HeaderLatencyMs))
		}
		if h.Get(HeaderTokensIn) != "12" || h.Get(HeaderTokensOut) != "8" {
			t.Errorf("tokens headers = (%q, %q), want (12, 8)", h.Get(HeaderTokensIn), h.Get(HeaderTokensOut))
		}

		var resp map[string]any
		if err := json.Unmarshal(rec.Body.Bytes(), &resp); err != nil {
			t.Fatalf("decode response: %v", err)
		}
		choices := resp["choices"].([]any)
		c0 := choices[0].(map[string]any)
		if c0["finish_reason"] != "tool_calls" {
			t.Errorf("finish_reason = %v, want tool_calls", c0["finish_reason"])
		}
		msg := c0["message"].(map[string]any)
		content, _ := msg["content"].(string)
		if strings.Contains(content, "<|reasoning|>") || strings.Contains(content, "to=functions.secret") || strings.Contains(content, "\u200B") {
			t.Errorf("unsanitized content: %q", content)
		}
		tcs := msg["tool_calls"].([]any)
		fn := tcs[0].(map[string]any)["function"].(map[string]any)
		if strings.Contains(fn["arguments"].(string), "\u200B") {
			t.Errorf("tool_calls arguments still contain zero-width char: %q", fn["arguments"])
		}
	})

	t.Run("OpenAI streaming SSE", func(t *testing.T) {
		req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{
			"model":"oai/gpt-4o",
			"stream":true,
			"messages":[{"role":"user","content":"hi"}]
		}`))
		req.Header.Set("Content-Type", "application/json")
		req.Header.Set(HeaderCorrelationID, "corr-oai-sse")
		rec := httptest.NewRecorder()
		router.ServeHTTP(rec, req)

		if rec.Code != http.StatusOK {
			t.Fatalf("status = %d, want 200 (body: %s)", rec.Code, rec.Body.String())
		}
		h := rec.Header()
		if !strings.HasPrefix(h.Get("Content-Type"), "text/event-stream") {
			t.Errorf("Content-Type = %q", h.Get("Content-Type"))
		}
		if h.Get(HeaderCorrelationID) != "corr-oai-sse" || h.Get(HeaderCache) != "MISS" ||
			h.Get(HeaderProvider) != "node-oai" || h.Get(HeaderModel) != "gpt-4o" || h.Get(HeaderLatencyMs) == "" {
			t.Errorf("unexpected SSE headers: %+v", h)
		}
		body := rec.Body.String()
		if !strings.Contains(body, "data: [DONE]") || !strings.Contains(body, "Hi there") || strings.Contains(body, "\u200B") {
			t.Errorf("unexpected OpenAI SSE body: %s", body)
		}
	})

	t.Run("Anthropic non-streaming JSON and streaming SSE", func(t *testing.T) {
		req := httptest.NewRequest(http.MethodPost, "/api/v1/messages", strings.NewReader(`{
			"model":"anth/claude-sonnet-4",
			"messages":[{"role":"user","content":"lookup go"}]
		}`))
		req.Header.Set("Content-Type", "application/json")
		req.Header.Set(HeaderCorrelationID, "corr-anth-json")
		rec := httptest.NewRecorder()
		router.ServeHTTP(rec, req)

		if rec.Code != http.StatusOK {
			t.Fatalf("non-stream /v1/messages status = %d, body = %s", rec.Code, rec.Body.String())
		}
		if rec.Header().Get(HeaderCorrelationID) != "corr-anth-json" ||
			rec.Header().Get(HeaderProvider) != "node-anth" ||
			rec.Header().Get(HeaderModel) != "claude-sonnet-4" ||
			rec.Header().Get(HeaderCache) != "MISS" ||
			rec.Header().Get(HeaderTokensIn) != "21" ||
			rec.Header().Get(HeaderTokensOut) != "9" {
			t.Errorf("unexpected /v1/messages headers: %+v", rec.Header())
		}
		if !strings.Contains(rec.Body.String(), `"type":"tool_use"`) {
			t.Errorf("expected tool_use block in Claude response: %s", rec.Body.String())
		}

		reqSSE := httptest.NewRequest(http.MethodPost, "/api/v1/messages", strings.NewReader(`{
			"model":"anth/claude-sonnet-4",
			"stream":true,
			"messages":[{"role":"user","content":"stream"}]
		}`))
		reqSSE.Header.Set("Content-Type", "application/json")
		reqSSE.Header.Set(HeaderCorrelationID, "corr-anth-sse")
		recSSE := httptest.NewRecorder()
		router.ServeHTTP(recSSE, reqSSE)

		if recSSE.Code != http.StatusOK {
			t.Fatalf("stream /v1/messages status = %d, body = %s", recSSE.Code, recSSE.Body.String())
		}
		out := recSSE.Body.String()
		if strings.Contains(out, "[DONE]") {
			t.Fatalf("/v1/messages SSE must NOT emit data: [DONE], got:\n%s", out)
		}
		if !strings.Contains(out, "event: message_start") || !strings.Contains(out, "event: content_block_delta") || !strings.Contains(out, "event: message_stop") {
			t.Fatalf("missing event: lines in /v1/messages SSE:\n%s", out)
		}
		if strings.Contains(out, "\u200B") || !strings.Contains(out, "Hello world") {
			t.Fatalf("expected sanitized text in Claude SSE:\n%s", out)
		}
	})

	t.Run("ServeV1 base-prefix chat completions", func(t *testing.T) {
		t.Setenv("SQLITE_FILE", dbPath)
		defer func() {
			defaultGatewayMu.Lock()
			if defaultGateway != nil {
				_ = defaultGateway.Close()
				defaultGateway = nil
			}
			defaultGatewayMu.Unlock()
		}()

		req := httptest.NewRequest(http.MethodPost, "http://localhost:20128/base-prefix/api/v1/chat/completions", strings.NewReader(`{
			"model":"oai/gpt-4o",
			"messages":[{"role":"user","content":"via ServeV1"}]
		}`))
		req.Header.Set("Content-Type", "application/json")
		req.Header.Set(HeaderCorrelationID, "corr-servev1")
		rec := httptest.NewRecorder()
		ServeV1(rec, req, []string{"chat", "completions"})

		if rec.Code != http.StatusOK {
			t.Fatalf("ServeV1 status = %d, want 200 (body: %s)", rec.Code, rec.Body.String())
		}
		if rec.Header().Get(HeaderCorrelationID) != "corr-servev1" ||
			rec.Header().Get(HeaderProvider) != "node-oai" ||
			rec.Header().Get(HeaderModel) != "gpt-4o" {
			t.Errorf("ServeV1 headers = %+v", rec.Header())
		}
	})
}

func TestChatCore_ValidationAndAuthEnvelopes(t *testing.T) {
	defer goleak.VerifyNone(t)

	var seenConnKeys []string
	var mu sync.Mutex
	upstream := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		mu.Lock()
		seenConnKeys = append(seenConnKeys, r.Header.Get("Authorization"))
		mu.Unlock()
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		_ = json.NewEncoder(w).Encode(map[string]any{
			"id":      "cmpl-auth",
			"object":  "chat.completion",
			"model":   "gpt-4o",
			"choices": []any{map[string]any{"index": 0, "message": map[string]any{"role": "assistant", "content": "ok"}, "finish_reason": "stop"}},
		})
	}))
	defer upstream.Close()

	fbServer := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		_, _ = io.WriteString(w, `{"delegated":"sso_user"}`)
	}))
	defer fbServer.Close()
	fbProxy := NewFallbackProxyWithBaseURL(fbServer.URL)
	defer fbProxy.client.CloseIdleConnections()

	db, _ := openGatewayTestDB(t)
	defer db.Close()
	addAPIKeyPolicyColumnsForTest(t, db)
	insertNodeWithBaseURL(t, db, "node-a", "openai-compatible", "na", "chat", upstream.URL+"/v1", "conn-a", "sk-conn-a", 1)
	_, err := db.ExecContext(t.Context(), `
		INSERT INTO provider_connections (id, provider, auth_type, name, priority, is_active, api_key, created_at, updated_at)
		VALUES ('conn-b', 'node-a', 'apikey', 'conn-b', 2, 1, 'sk-conn-b', '2026-01-01T00:00:00Z', '2026-01-01T00:00:00Z')
	`)
	if err != nil {
		t.Fatalf("insert conn-b: %v", err)
	}
	insertTestCombo(t, db, "cmb-allowed", "allowed-combo", map[string]any{
		"strategy": "priority",
		"models":   []any{"na/gpt-4o"},
	})
	insertTestCombo(t, db, "cmb-denied", "denied-combo", map[string]any{
		"strategy": "priority",
		"models":   []any{"na/gpt-4o"},
	})

	const (
		validRawKey   = "sk-valid-hashed-key"
		bannedRawKey  = "sk-banned-key"
		revokedRawKey = "sk-revoked-key"
		expiredRawKey = "sk-expired-key"
		scopedRawKey  = "sk-scoped-key"
	)
	for _, row := range []struct {
		id, name, raw, models, combos, conns, mode string
		banned                                     int
		revoked, expires                           string
	}{
		{"ak-valid", "Valid", validRawKey, `[]`, `["*"]`, `[]`, "all", 0, "", "2099-01-01T00:00:00Z"},
		{"ak-banned", "Banned", bannedRawKey, `[]`, `["*"]`, `[]`, "all", 1, "", ""},
		{"ak-revoked", "Revoked", revokedRawKey, `[]`, `["*"]`, `[]`, "all", 0, "2026-01-01T00:00:00Z", ""},
		{"ak-expired", "Expired", expiredRawKey, `[]`, `["*"]`, `[]`, "all", 0, "", "2020-01-01T00:00:00Z"},
		{"ak-scoped", "Scoped", scopedRawKey, `["na/*"]`, `["allowed-combo"]`, `["conn-b"]`, "restricted", 0, "", "2099-01-01T00:00:00Z"},
	} {
		_, err := db.ExecContext(t.Context(), `
			INSERT INTO api_keys (
				id, name, key, key_hash, allowed_models, allowed_combos, allowed_connections,
				model_access_mode, is_active, is_banned, revoked_at, expires_at, created_at
			) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?, '2026-01-01T00:00:00Z')
		`, row.id, row.name, row.id+"-prefix", HashAPIKeySHA256(row.raw), row.models, row.combos, row.conns,
			row.mode, row.banned, row.revoked, row.expires)
		if err != nil {
			t.Fatalf("insert api_key %s: %v", row.id, err)
		}
	}

	gw := NewGateway(GatewayDeps{
		DB:              db,
		Store:           store.NewGatewayStore(db),
		FallbackProxy:   fbProxy,
		OwnsRateLimiter: true,
	})
	defer gw.Close()
	router := NewRouter(gw)

	// Enable REQUIRE_API_KEY via settings
	if _, err := db.ExecContext(t.Context(), `INSERT INTO key_value (namespace, key, value) VALUES ('settings', 'requireApiKey', 'true')`); err != nil {
		t.Fatalf("enable requireApiKey: %v", err)
	}

	// 1. 415 Unsupported Media Type (when authenticated)
	req415 := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{}`))
	req415.Header.Set("Authorization", "Bearer "+validRawKey)
	req415.Header.Set("Content-Type", "text/plain")
	rec415 := httptest.NewRecorder()
	router.ServeHTTP(rec415, req415)
	if rec415.Code != http.StatusUnsupportedMediaType || !strings.Contains(rec415.Body.String(), `"unsupported_media_type"`) {
		t.Fatalf("415 check failed: code=%d body=%s", rec415.Code, rec415.Body.String())
	}

	// 2. 400 validation errors
	validationCases := []struct {
		name string
		body string
	}{
		{"invalid json", `{not-json`},
		{"missing messages", `{"model":"na/gpt-4o"}`},
		{"empty messages", `{"model":"na/gpt-4o","messages":[]}`},
		{"bad temperature", `{"model":"na/gpt-4o","messages":[{"role":"user","content":"hi"}],"temperature":2.5}`},
		{"bad top_p", `{"model":"na/gpt-4o","messages":[{"role":"user","content":"hi"}],"top_p":1.5}`},
		{"bad max_tokens", `{"model":"na/gpt-4o","messages":[{"role":"user","content":"hi"}],"max_tokens":0}`},
		{"bad n", `{"model":"na/gpt-4o","messages":[{"role":"user","content":"hi"}],"n":0}`},
		{"non-string model", `{"model":123,"messages":[{"role":"user","content":"hi"}]}`},
	}
	for _, tc := range validationCases {
		t.Run("400_"+tc.name, func(t *testing.T) {
			req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(tc.body))
			req.Header.Set("Authorization", "Bearer "+validRawKey)
			req.Header.Set("Content-Type", "application/json")
			rec := httptest.NewRecorder()
			router.ServeHTTP(rec, req)
			if rec.Code != http.StatusBadRequest {
				t.Fatalf("%s: status=%d, want 400 (body: %s)", tc.name, rec.Code, rec.Body.String())
			}
		})
	}

	// 3. 401 OpenAI vs Anthropic shapes & banned/revoked/expired keys
	for _, badKey := range []string{"", "sk-unknown", bannedRawKey, revokedRawKey, expiredRawKey} {
		reqOAI := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"na/gpt-4o","messages":[{"role":"user","content":"hi"}]}`))
		reqOAI.Header.Set("Content-Type", "application/json")
		if badKey != "" {
			reqOAI.Header.Set("Authorization", "Bearer "+badKey)
		}
		recOAI := httptest.NewRecorder()
		router.ServeHTTP(recOAI, reqOAI)
		if recOAI.Code != http.StatusUnauthorized || !strings.Contains(recOAI.Body.String(), `"invalid_api_key"`) {
			t.Fatalf("OpenAI 401 for key %q: code=%d body=%s", badKey, recOAI.Code, recOAI.Body.String())
		}

		reqAnth := httptest.NewRequest(http.MethodPost, "/api/v1/messages", strings.NewReader(`{"model":"na/gpt-4o","messages":[{"role":"user","content":"hi"}]}`))
		reqAnth.Header.Set("Content-Type", "application/json")
		if badKey != "" {
			reqAnth.Header.Set("x-api-key", badKey)
		}
		recAnth := httptest.NewRecorder()
		router.ServeHTTP(recAnth, reqAnth)
		if recAnth.Code != http.StatusUnauthorized || !strings.Contains(recAnth.Body.String(), `"type":"error"`) || !strings.Contains(recAnth.Body.String(), `"authentication_error"`) {
			t.Fatalf("Anthropic 401 for key %q: code=%d body=%s", badKey, recAnth.Code, recAnth.Body.String())
		}
	}

	// 4. Scoped key: allowed_models, allowed_combos, allowed_connections
	reqDisallowedModel := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"openai/gpt-4o","messages":[{"role":"user","content":"hi"}]}`))
	reqDisallowedModel.Header.Set("Authorization", "Bearer "+scopedRawKey)
	reqDisallowedModel.Header.Set("Content-Type", "application/json")
	recDisallowedModel := httptest.NewRecorder()
	router.ServeHTTP(recDisallowedModel, reqDisallowedModel)
	if recDisallowedModel.Code != http.StatusForbidden || !strings.Contains(recDisallowedModel.Body.String(), `"permission_error"`) {
		t.Fatalf("disallowed model: code=%d body=%s", recDisallowedModel.Code, recDisallowedModel.Body.String())
	}

	reqDisallowedCombo := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"denied-combo","messages":[{"role":"user","content":"hi"}]}`))
	reqDisallowedCombo.Header.Set("Authorization", "Bearer "+scopedRawKey)
	reqDisallowedCombo.Header.Set("Content-Type", "application/json")
	recDisallowedCombo := httptest.NewRecorder()
	router.ServeHTTP(recDisallowedCombo, reqDisallowedCombo)
	if recDisallowedCombo.Code != http.StatusForbidden {
		t.Fatalf("disallowed combo: code=%d body=%s", recDisallowedCombo.Code, recDisallowedCombo.Body.String())
	}

	// Allowed combo + allowed_connections=["conn-b"] must pick conn-b (sk-conn-b), skipping conn-a (priority 1).
	reqAllowedCombo := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"allowed-combo","messages":[{"role":"user","content":"hi"}]}`))
	reqAllowedCombo.Header.Set("Authorization", "Bearer "+scopedRawKey)
	reqAllowedCombo.Header.Set("Content-Type", "application/json")
	recAllowedCombo := httptest.NewRecorder()
	router.ServeHTTP(recAllowedCombo, reqAllowedCombo)
	if recAllowedCombo.Code != http.StatusOK {
		t.Fatalf("allowed combo: code=%d body=%s", recAllowedCombo.Code, recAllowedCombo.Body.String())
	}
	mu.Lock()
	gotAuth := seenConnKeys[len(seenConnKeys)-1]
	mu.Unlock()
	if gotAuth != "Bearer sk-conn-b" {
		t.Fatalf("allowed_connections did not restrict to conn-b: got auth %q", gotAuth)
	}

	// 5. REQUIRE_API_KEY=false degrades stale/banned key to anonymous
	if _, err := db.ExecContext(t.Context(), `UPDATE key_value SET value = 'false' WHERE namespace = 'settings' AND key = 'requireApiKey'`); err != nil {
		t.Fatalf("disable requireApiKey: %v", err)
	}
	for _, staleKey := range []string{"sk-stale-nonexistent", bannedRawKey} {
		reqStale := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"na/gpt-4o","messages":[{"role":"user","content":"hi"}]}`))
		reqStale.Header.Set("Authorization", "Bearer "+staleKey)
		reqStale.Header.Set("Content-Type", "application/json")
		recStale := httptest.NewRecorder()
		router.ServeHTTP(recStale, reqStale)
		if recStale.Code != http.StatusOK {
			t.Fatalf("REQUIRE_API_KEY=false stale key %q status=%d body=%s", staleKey, recStale.Code, recStale.Body.String())
		}
	}

	// 6. sso_user delegates to FallbackProxy
	reqSSO := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"na/gpt-4o","messages":[{"role":"user","content":"hi"}]}`))
	reqSSO.Header.Set(HeaderAuthKind, "sso_user")
	reqSSO.Header.Set("Content-Type", "application/json")
	recSSO := httptest.NewRecorder()
	router.ServeHTTP(recSSO, reqSSO)
	if recSSO.Code != http.StatusOK || !strings.Contains(recSSO.Body.String(), `"sso_user"`) {
		t.Fatalf("sso_user delegation failed: code=%d body=%s", recSSO.Code, recSSO.Body.String())
	}
}

func TestChatCore_EncryptedCredentialsAndProviderSpecificData(t *testing.T) {
	defer goleak.VerifyNone(t)

	const secret = "gateway-enc-secret-01"
	t.Setenv("STORAGE_ENCRYPTION_KEY", secret)

	var seenAuth string
	upstream := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		seenAuth = r.Header.Get("Authorization")
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		_ = json.NewEncoder(w).Encode(map[string]any{
			"id":      "cmpl-enc",
			"object":  "chat.completion",
			"model":   "gpt-4o",
			"choices": []any{map[string]any{"index": 0, "message": map[string]any{"role": "assistant", "content": "decrypted"}, "finish_reason": "stop"}},
		})
	}))
	defer upstream.Close()

	db, _ := openGatewayTestDB(t)
	defer db.Close()
	insertNodeWithBaseURL(t, db, "node-enc", "openai-compatible", "ne", "chat", "https://unused.invalid/v1", "", "", 1)

	encKey := encryptFieldForGatewayTest(t, "sk-decrypted-secret", secret, false)
	encPSDToken := encryptFieldForGatewayTest(t, "psd-secret-val", secret, true)
	psdJSON := fmt.Sprintf(`{"baseUrl":%q,"apiKey":%q}`, upstream.URL+"/v1", encPSDToken)

	_, err := db.ExecContext(t.Context(), `
		INSERT INTO provider_connections (id, provider, auth_type, name, priority, is_active, api_key, provider_specific_data, created_at, updated_at)
		VALUES ('conn-enc', 'node-enc', 'apikey', 'EncryptedConn', 1, 1, ?, ?, '2026-01-01T00:00:00Z', '2026-01-01T00:00:00Z')
	`, encKey, psdJSON)
	if err != nil {
		t.Fatalf("insert encrypted connection: %v", err)
	}

	gw := NewGateway(GatewayDeps{
		DB:                   db,
		Store:                store.NewGatewayStore(db),
		DisableFallbackProxy: true,
		OwnsRateLimiter:      true,
	})
	defer gw.Close()

	router := NewRouter(gw)
	req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"ne/gpt-4o","messages":[{"role":"user","content":"hi"}]}`))
	req.Header.Set("Content-Type", "application/json")
	rec := httptest.NewRecorder()
	router.ServeHTTP(rec, req)

	if rec.Code != http.StatusOK {
		t.Fatalf("status = %d, want 200 (body: %s)", rec.Code, rec.Body.String())
	}
	if seenAuth != "Bearer sk-decrypted-secret" {
		t.Fatalf("Authorization = %q, want Bearer sk-decrypted-secret", seenAuth)
	}
}

func TestChatCore_ResilienceFailoverCooldownAndCircuitBreaker(t *testing.T) {
	defer goleak.VerifyNone(t)

	t.Run("429 account failover and model_cooldown", func(t *testing.T) {
		var conn1Hits atomic.Int32
		var conn2Hits atomic.Int32
		var forceAll429 atomic.Bool

		upstream := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			auth := r.Header.Get("Authorization")
			if auth == "Bearer sk-1" {
				conn1Hits.Add(1)
				w.Header().Set("Retry-After", "7")
				w.WriteHeader(http.StatusTooManyRequests)
				_, _ = io.WriteString(w, `{"error":{"message":"rate limited"}}`)
				return
			}
			conn2Hits.Add(1)
			if forceAll429.Load() {
				w.Header().Set("Retry-After", "7")
				w.WriteHeader(http.StatusTooManyRequests)
				_, _ = io.WriteString(w, `{"error":{"message":"rate limited"}}`)
				return
			}
			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(http.StatusOK)
			_ = json.NewEncoder(w).Encode(map[string]any{
				"id":      "cmpl-fo",
				"object":  "chat.completion",
				"model":   "gpt-4o",
				"choices": []any{map[string]any{"index": 0, "message": map[string]any{"role": "assistant", "content": "ok-from-2"}, "finish_reason": "stop"}},
			})
		}))
		defer upstream.Close()

		db, _ := openGatewayTestDB(t)
		defer db.Close()
		insertNodeWithBaseURL(t, db, "node-rl", "openai-compatible", "nrl", "chat", upstream.URL+"/v1", "conn-1", "sk-1", 1)
		_, err := db.ExecContext(t.Context(), `
			INSERT INTO provider_connections (id, provider, auth_type, name, priority, is_active, api_key, created_at, updated_at)
			VALUES ('conn-2', 'node-rl', 'apikey', 'conn-2', 2, 1, 'sk-2', '2026-01-01T00:00:00Z', '2026-01-01T00:00:00Z')
		`)
		if err != nil {
			t.Fatalf("insert conn-2: %v", err)
		}

		gw := NewGateway(GatewayDeps{
			DB:                   db,
			Store:                store.NewGatewayStore(db),
			DisableFallbackProxy: true,
			OwnsRateLimiter:      true,
		})
		defer gw.Close()
		router := NewRouter(gw)

		// 1. conn-1 returns 429 -> fails over to conn-2 with X-OmniRoute-Fallback-Attempts: 1
		req1 := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"nrl/gpt-4o","messages":[{"role":"user","content":"hi"}]}`))
		req1.Header.Set("Content-Type", "application/json")
		rec1 := httptest.NewRecorder()
		router.ServeHTTP(rec1, req1)

		if rec1.Code != http.StatusOK {
			t.Fatalf("failover status = %d, body = %s", rec1.Code, rec1.Body.String())
		}
		if rec1.Header().Get(HeaderFallbackAttempts) != "1" {
			t.Errorf("X-OmniRoute-Fallback-Attempts = %q, want 1", rec1.Header().Get(HeaderFallbackAttempts))
		}
		if conn1Hits.Load() != 1 || conn2Hits.Load() != 1 {
			t.Errorf("hits = (%d, %d), want (1, 1)", conn1Hits.Load(), conn2Hits.Load())
		}

		// 2. Now force conn-2 to 429 as well (conn-1 is already in cooldown) -> 429 model_cooldown
		forceAll429.Store(true)
		req2 := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"nrl/gpt-4o","messages":[{"role":"user","content":"hi2"}]}`))
		req2.Header.Set("Content-Type", "application/json")
		rec2 := httptest.NewRecorder()
		router.ServeHTTP(rec2, req2)

		if rec2.Code != http.StatusTooManyRequests {
			t.Fatalf("expected 429 model_cooldown, got %d body=%s", rec2.Code, rec2.Body.String())
		}
		if rec2.Header().Get(HeaderLocalCooldown) != "model" || rec2.Header().Get(HeaderRetryAfter) == "" {
			t.Errorf("missing cooldown headers: local=%q retry=%q", rec2.Header().Get(HeaderLocalCooldown), rec2.Header().Get(HeaderRetryAfter))
		}
		if !strings.Contains(rec2.Body.String(), `"model_cooldown"`) {
			t.Errorf("expected model_cooldown in body, got %s", rec2.Body.String())
		}

		// 3. Subsequent call hits local cooldown/lockout immediately without hitting upstream.
		hitsBefore := conn1Hits.Load() + conn2Hits.Load()
		req3 := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"nrl/gpt-4o","messages":[{"role":"user","content":"hi3"}]}`))
		req3.Header.Set("Content-Type", "application/json")
		rec3 := httptest.NewRecorder()
		router.ServeHTTP(rec3, req3)
		if rec3.Code != http.StatusTooManyRequests || rec3.Header().Get(HeaderLocalCooldown) != "model" {
			t.Fatalf("expected cached model_cooldown, got %d %+v", rec3.Code, rec3.Header())
		}
		if conn1Hits.Load()+conn2Hits.Load() != hitsBefore {
			t.Fatalf("expected 0 upstream hits while cooling")
		}
	})

	t.Run("503 provider_circuit_open", func(t *testing.T) {
		var upstreamHits atomic.Int32
		upstream := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			upstreamHits.Add(1)
			w.WriteHeader(http.StatusServiceUnavailable)
			_, _ = io.WriteString(w, `{"error":{"message":"upstream down"}}`)
		}))
		defer upstream.Close()

		db, _ := openGatewayTestDB(t)
		defer db.Close()
		insertNodeWithBaseURL(t, db, "node-cb", "openai-compatible", "ncb", "chat", upstream.URL+"/v1", "conn-cb", "sk-cb", 1)

		gw := NewGateway(GatewayDeps{
			DB:                   db,
			Store:                store.NewGatewayStore(db),
			DisableFallbackProxy: true,
			OwnsRateLimiter:      true,
		})
		defer gw.Close()
		router := NewRouter(gw)

		// apikey profile circuitBreakerThreshold is 12; 12 consecutive 503s open the breaker.
		for i := range 12 {
			req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"ncb/gpt-4o","messages":[{"role":"user","content":"fail"}]}`))
			req.Header.Set("Content-Type", "application/json")
			rec := httptest.NewRecorder()
			router.ServeHTTP(rec, req)
			if rec.Code != http.StatusServiceUnavailable {
				t.Fatalf("attempt %d status = %d, want 503", i, rec.Code)
			}
		}

		hitsAtOpen := upstreamHits.Load()
		reqOpen := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"ncb/gpt-4o","messages":[{"role":"user","content":"blocked"}]}`))
		reqOpen.Header.Set("Content-Type", "application/json")
		recOpen := httptest.NewRecorder()
		router.ServeHTTP(recOpen, reqOpen)

		if recOpen.Code != http.StatusServiceUnavailable {
			t.Fatalf("open breaker status = %d, want 503", recOpen.Code)
		}
		if recOpen.Header().Get(HeaderProviderBreaker) != "open" || recOpen.Header().Get(HeaderRetryAfter) == "" {
			t.Errorf("breaker headers: breaker=%q retry=%q", recOpen.Header().Get(HeaderProviderBreaker), recOpen.Header().Get(HeaderRetryAfter))
		}
		if !strings.Contains(recOpen.Body.String(), `"provider_circuit_open"`) {
			t.Errorf("expected provider_circuit_open in body, got %s", recOpen.Body.String())
		}
		if upstreamHits.Load() != hitsAtOpen {
			t.Fatalf("open circuit breaker should not hit upstream")
		}
	})
}

func TestChatCore_IdempotencyAndSingleflightDedup(t *testing.T) {
	defer goleak.VerifyNone(t)

	t.Run("Idempotency-Key replay and isolation without double-billing", func(t *testing.T) {
		var upstreamHits atomic.Int32
		upstream := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			n := upstreamHits.Add(1)
			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(http.StatusOK)
			_ = json.NewEncoder(w).Encode(map[string]any{
				"id":      fmt.Sprintf("cmpl-idemp-%d", n),
				"object":  "chat.completion",
				"model":   "gpt-4o",
				"choices": []any{map[string]any{"index": 0, "message": map[string]any{"role": "assistant", "content": fmt.Sprintf("reply-%d", n)}, "finish_reason": "stop"}},
				"usage":   map[string]any{"prompt_tokens": 10, "completion_tokens": 5, "total_tokens": 15},
			})
		}))
		defer upstream.Close()

		db, _ := openGatewayTestDB(t)
		addCallLogsTTFTColumnForTest(t, db)
		insertNodeWithBaseURL(t, db, "node-idemp", "openai-compatible", "nid", "chat", upstream.URL+"/v1", "conn-idemp", "sk-idemp", 1)
		_, err := db.ExecContext(t.Context(), `
			INSERT INTO api_keys (id, name, key, created_at) VALUES
			('ak-caller-1', 'Caller1', 'sk-caller-1', '2026-01-01T00:00:00Z'),
			('ak-caller-2', 'Caller2', 'sk-caller-2', '2026-01-01T00:00:00Z')
		`)
		if err != nil {
			t.Fatalf("insert api_keys: %v", err)
		}

		writer := store.NewGatewayUsageWriter(db, store.WithFlushSize(10), store.WithFlushInterval(50*time.Millisecond))
		defer writer.Close()

		gw := NewGateway(GatewayDeps{
			DB:                   db,
			Store:                store.NewGatewayStore(db),
			UsageWriter:          writer,
			DisableFallbackProxy: true,
			OwnsRateLimiter:      true,
		})
		defer gw.Close()
		router := NewRouter(gw)

		send := func(apiKey, idempKey, model, prompt string) *httptest.ResponseRecorder {
			payload := fmt.Sprintf(`{"model":%q,"temperature":0.7,"messages":[{"role":"user","content":%q}]}`, model, prompt)
			req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(payload))
			req.Header.Set("Content-Type", "application/json")
			req.Header.Set("Authorization", "Bearer "+apiKey)
			req.Header.Set(HeaderIdempotencyKey, idempKey)
			rec := httptest.NewRecorder()
			router.ServeHTTP(rec, req)
			return rec
		}

		// 1. First request -> hits upstream
		r1 := send("sk-caller-1", "key-abc", "nid/gpt-4o", "hello")
		if r1.Code != http.StatusOK || r1.Header().Get(HeaderIdempotent) != "" {
			t.Fatalf("first request: code=%d idemp=%q", r1.Code, r1.Header().Get(HeaderIdempotent))
		}
		// 2. Identical replay -> X-OmniRoute-Idempotent: true, same body, no upstream call
		r2 := send("sk-caller-1", "key-abc", "nid/gpt-4o", "hello")
		if r2.Code != http.StatusOK || r2.Header().Get(HeaderIdempotent) != "true" {
			t.Fatalf("replay request: code=%d idemp=%q", r2.Code, r2.Header().Get(HeaderIdempotent))
		}
		if r1.Body.String() != r2.Body.String() {
			t.Fatalf("replayed body mismatch: %s vs %s", r1.Body.String(), r2.Body.String())
		}
		// 3. Cross-caller isolation
		r3 := send("sk-caller-2", "key-abc", "nid/gpt-4o", "hello")
		if r3.Code != http.StatusOK || r3.Header().Get(HeaderIdempotent) != "" {
			t.Fatalf("cross-caller must not replay: idemp=%q", r3.Header().Get(HeaderIdempotent))
		}
		// 4. Cross-model isolation
		r4 := send("sk-caller-1", "key-abc", "nid/gpt-4.1", "hello")
		if r4.Code != http.StatusOK || r4.Header().Get(HeaderIdempotent) != "" {
			t.Fatalf("cross-model must not replay: idemp=%q", r4.Header().Get(HeaderIdempotent))
		}
		// 5. Cross-body isolation
		r5 := send("sk-caller-1", "key-abc", "nid/gpt-4o", "different-prompt")
		if r5.Code != http.StatusOK || r5.Header().Get(HeaderIdempotent) != "" {
			t.Fatalf("cross-body must not replay: idemp=%q", r5.Header().Get(HeaderIdempotent))
		}

		if upstreamHits.Load() != 4 {
			t.Fatalf("upstreamHits = %d, want 4", upstreamHits.Load())
		}
		if err := writer.Flush(t.Context()); err != nil {
			t.Fatalf("writer.Flush: %v", err)
		}
		var usageCount int
		if err := db.QueryRowContext(t.Context(), "SELECT COUNT(*) FROM usage_history").Scan(&usageCount); err != nil {
			t.Fatalf("count usage_history: %v", err)
		}
		if usageCount != 4 {
			t.Fatalf("usage_history rows = %d, want 4 (replayed request must not double-bill)", usageCount)
		}
	})

	t.Run("singleflight RequestDeduplicator leader bills once follower gets Cache HIT", func(t *testing.T) {
		var upstreamHits atomic.Int32
		leaderEntered := make(chan struct{}, 1)
		releaseLeader := make(chan struct{})

		upstream := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			upstreamHits.Add(1)
			select {
			case leaderEntered <- struct{}{}:
			default:
			}
			<-releaseLeader
			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(http.StatusOK)
			_ = json.NewEncoder(w).Encode(map[string]any{
				"id":      "cmpl-sf-1",
				"object":  "chat.completion",
				"model":   "gpt-4o",
				"choices": []any{map[string]any{"index": 0, "message": map[string]any{"role": "assistant", "content": "dedup-ok"}, "finish_reason": "stop"}},
				"usage":   map[string]any{"prompt_tokens": 9, "completion_tokens": 3, "total_tokens": 12},
			})
		}))
		defer upstream.Close()

		db, _ := openGatewayTestDB(t)
		addCallLogsTTFTColumnForTest(t, db)
		insertNodeWithBaseURL(t, db, "node-sf", "openai-compatible", "nsf", "chat", upstream.URL+"/v1", "conn-sf", "sk-sf", 1)

		writer := store.NewGatewayUsageWriter(db, store.WithFlushSize(10), store.WithFlushInterval(50*time.Millisecond))
		defer writer.Close()

		gw := NewGateway(GatewayDeps{
			DB:                   db,
			Store:                store.NewGatewayStore(db),
			UsageWriter:          writer,
			DisableFallbackProxy: true,
			OwnsRateLimiter:      true,
		})
		defer gw.Close()
		router := NewRouter(gw)

		const workers = 5
		results := make([]*httptest.ResponseRecorder, workers)
		var wg sync.WaitGroup

		// Launch leader first and wait until it is inside the upstream call so followers join in-flight.
		wg.Go(func() {
			req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"nsf/gpt-4o","temperature":0,"messages":[{"role":"user","content":"same"}]}`))
			req.Header.Set("Content-Type", "application/json")
			rec := httptest.NewRecorder()
			router.ServeHTTP(rec, req)
			results[0] = rec
		})
		<-leaderEntered

		for i := 1; i < workers; i++ {
			wg.Go(func() {
				req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"nsf/gpt-4o","temperature":0,"messages":[{"role":"user","content":"same"}]}`))
				req.Header.Set("Content-Type", "application/json")
				rec := httptest.NewRecorder()
				router.ServeHTTP(rec, req)
				results[i] = rec
			})
		}

		// Give followers a brief moment to enter singleflight.Do before releasing upstream.
		time.Sleep(40 * time.Millisecond)
		close(releaseLeader)
		wg.Wait()

		if upstreamHits.Load() != 1 {
			t.Fatalf("upstreamHits = %d, want 1", upstreamHits.Load())
		}
		var misses, hits int
		for i, rec := range results {
			if rec.Code != http.StatusOK {
				t.Fatalf("worker %d status = %d, body = %s", i, rec.Code, rec.Body.String())
			}
			switch rec.Header().Get(HeaderCache) {
			case "MISS":
				misses++
			case "HIT":
				hits++
			}
		}
		if misses != 1 || hits != workers-1 {
			t.Fatalf("cache headers: MISS=%d HIT=%d, want MISS=1 HIT=%d", misses, hits, workers-1)
		}

		if err := writer.Flush(t.Context()); err != nil {
			t.Fatalf("writer.Flush: %v", err)
		}
		var usageCount, callLogCount int
		if err := db.QueryRowContext(t.Context(), "SELECT COUNT(*) FROM usage_history").Scan(&usageCount); err != nil {
			t.Fatalf("count usage_history: %v", err)
		}
		if err := db.QueryRowContext(t.Context(), "SELECT COUNT(*) FROM call_logs").Scan(&callLogCount); err != nil {
			t.Fatalf("count call_logs: %v", err)
		}
		if usageCount != 1 || callLogCount != 1 {
			t.Fatalf("double-billing detected: usage=%d call_logs=%d, want 1 and 1", usageCount, callLogCount)
		}
	})
}

func TestChatCore_BifrostFastPathAndCooldownFallback(t *testing.T) {
	defer goleak.VerifyNone(t)

	var return500 atomic.Bool
	var bifrostHits atomic.Int32
	bifrostSrv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		bifrostHits.Add(1)
		if return500.Load() {
			w.WriteHeader(http.StatusInternalServerError)
			_, _ = io.WriteString(w, `{"error":"bifrost crash"}`)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		_ = json.NewEncoder(w).Encode(map[string]any{
			"id":      "cmpl-bifrost",
			"object":  "chat.completion",
			"model":   "gpt-4o",
			"choices": []any{map[string]any{"index": 0, "message": map[string]any{"role": "assistant", "content": "from-bifrost"}, "finish_reason": "stop"}},
		})
	}))
	defer bifrostSrv.Close()

	var gwHits atomic.Int32
	upstream := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		gwHits.Add(1)
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		_ = json.NewEncoder(w).Encode(map[string]any{
			"id":      "cmpl-gw-fallback",
			"object":  "chat.completion",
			"model":   "gpt-4o",
			"choices": []any{map[string]any{"index": 0, "message": map[string]any{"role": "assistant", "content": "from-gateway"}, "finish_reason": "stop"}},
		})
	}))
	defer upstream.Close()

	t.Setenv("BIFROST_BASE_URL", bifrostSrv.URL)
	t.Setenv("BIFROST_ENABLED", "1")
	t.Setenv("OMNIROUTE_RELAY_BACKEND", "auto")
	t.Setenv("OMNIROUTE_BIFROST_FAILURE_COOLDOWN_MS", "5000")

	db, _ := openGatewayTestDB(t)
	defer db.Close()
	insertNodeWithBaseURL(t, db, "node-bf", "openai-compatible", "nbf", "chat", upstream.URL+"/v1", "conn-bf", "sk-bf", 1)

	bifrostClient := NewBifrostClientFromEnv()
	defer bifrostClient.client.CloseIdleConnections()

	gw := NewGateway(GatewayDeps{
		DB:                   db,
		Store:                store.NewGatewayStore(db),
		Bifrost:              bifrostClient,
		DisableFallbackProxy: true,
		OwnsRateLimiter:      true,
	})
	defer gw.Close()
	router := NewRouter(gw)

	// 1. Healthy Bifrost -> X-Routed-By: bifrost
	req1 := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"nbf/gpt-4o","messages":[{"role":"user","content":"hi"}]}`))
	req1.Header.Set("Content-Type", "application/json")
	rec1 := httptest.NewRecorder()
	router.ServeHTTP(rec1, req1)
	if rec1.Code != http.StatusOK || rec1.Header().Get(HeaderRoutedBy) != "bifrost" {
		t.Fatalf("bifrost fast-path failed: code=%d routedBy=%q body=%s", rec1.Code, rec1.Header().Get(HeaderRoutedBy), rec1.Body.String())
	}
	if gwHits.Load() != 0 {
		t.Fatalf("gateway upstream should not be hit on bifrost success")
	}

	// 2. Bifrost 500 -> triggers cooldown & falls back to gateway
	return500.Store(true)
	req2 := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"nbf/gpt-4o","messages":[{"role":"user","content":"hi2"}]}`))
	req2.Header.Set("Content-Type", "application/json")
	rec2 := httptest.NewRecorder()
	router.ServeHTTP(rec2, req2)
	if rec2.Code != http.StatusOK {
		t.Fatalf("fallback after bifrost 500 failed: code=%d body=%s", rec2.Code, rec2.Body.String())
	}
	if rec2.Header().Get(HeaderRoutingFallback) == "" || rec2.Header().Get(HeaderRoutingFallbackReason) != "bifrost-error" {
		t.Errorf("fallback headers: fb=%q reason=%q", rec2.Header().Get(HeaderRoutingFallback), rec2.Header().Get(HeaderRoutingFallbackReason))
	}

	// 3. Subsequent request during 5s cooldown skips Bifrost completely
	bfHitsAtFail := bifrostHits.Load()
	req3 := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"nbf/gpt-4o","messages":[{"role":"user","content":"hi3"}]}`))
	req3.Header.Set("Content-Type", "application/json")
	rec3 := httptest.NewRecorder()
	router.ServeHTTP(rec3, req3)
	if rec3.Code != http.StatusOK || rec3.Header().Get(HeaderRoutingFallbackReason) != "bifrost-cooldown" {
		t.Fatalf("cooldown fallback failed: code=%d reason=%q", rec3.Code, rec3.Header().Get(HeaderRoutingFallbackReason))
	}
	if bifrostHits.Load() != bfHitsAtFail {
		t.Fatalf("bifrost should not be called during active cooldown")
	}
}

func TestChatCore_FallbackProxyDelegation(t *testing.T) {
	defer goleak.VerifyNone(t)

	const fallbackSecret = "test-v1-fallback-secret-99"
	t.Setenv("OMNIROUTE_V1_FALLBACK_SECRET", fallbackSecret)

	var mu sync.Mutex
	var recorded []struct {
		path   string
		goFB   string
		secret string
	}
	fbServer := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		mu.Lock()
		recorded = append(recorded, struct {
			path   string
			goFB   string
			secret string
		}{
			path:   r.URL.Path,
			goFB:   r.Header.Get(headerGoFallback),
			secret: r.Header.Get(headerV1FallbackSecret),
		})
		mu.Unlock()
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		_, _ = io.WriteString(w, `{"id":"cmpl-fb","object":"chat.completion","choices":[{"index":0,"message":{"role":"assistant","content":"delegated"},"finish_reason":"stop"}]}`)
	}))
	defer fbServer.Close()
	fbProxy := NewFallbackProxyWithBaseURL(fbServer.URL)
	defer fbProxy.client.CloseIdleConnections()

	db, _ := openGatewayTestDB(t)
	defer db.Close()
	// Insert expired OAuth connection on Bucket A provider (openai) without Go refresher.
	_, err := db.ExecContext(t.Context(), `
		INSERT INTO provider_connections (id, provider, auth_type, name, priority, is_active, access_token, expires_at, created_at, updated_at)
		VALUES ('conn-oauth-exp', 'openai', 'oauth', 'ExpiredOAuth', 1, 1, 'tok-old', '2020-01-01T00:00:00Z', '2026-01-01T00:00:00Z', '2026-01-01T00:00:00Z')
	`)
	if err != nil {
		t.Fatalf("insert expired oauth conn: %v", err)
	}

	gw := NewGateway(GatewayDeps{
		DB:              db,
		Store:           store.NewGatewayStore(db),
		FallbackProxy:   fbProxy,
		OwnsRateLimiter: true,
	})
	defer gw.Close()
	router := NewRouter(gw)

	for _, model := range []string{"claude-web/claude-fable-5-1", "kiro/claude-sonnet-5", "openai/gpt-4o"} {
		req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(fmt.Sprintf(`{"model":%q,"messages":[{"role":"user","content":"delegate"}]}`, model)))
		req.Header.Set("Content-Type", "application/json")
		rec := httptest.NewRecorder()
		router.ServeHTTP(rec, req)
		if rec.Code != http.StatusOK || !strings.Contains(rec.Body.String(), "delegated") {
			t.Fatalf("model %s delegation failed: code=%d body=%s", model, rec.Code, rec.Body.String())
		}
	}

	mu.Lock()
	defer mu.Unlock()
	if len(recorded) != 3 {
		t.Fatalf("expected 3 fallback calls, got %d", len(recorded))
	}
	for i, call := range recorded {
		if call.path != "/api/internal/v1-fallback/chat/completions" || call.goFB != "1" || call.secret != fallbackSecret {
			t.Errorf("call %d unexpected fallback headers/path: %+v", i, call)
		}
	}
}

func TestChatCore_ClientDisconnectMidStream(t *testing.T) {
	defer goleak.VerifyNone(t)

	upstreamAborted := make(chan struct{}, 1)
	upstream := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "text/event-stream")
		w.WriteHeader(http.StatusOK)
		flusher, _ := w.(http.Flusher)
		_, _ = io.WriteString(w, "data: {\"id\":\"cmpl-1\",\"object\":\"chat.completion.chunk\",\"model\":\"gpt-4o\",\"choices\":[{\"index\":0,\"delta\":{\"role\":\"assistant\",\"content\":\"chunk1\"},\"finish_reason\":null}]}\n\n")
		if flusher != nil {
			flusher.Flush()
		}
		select {
		case <-r.Context().Done():
			select {
			case upstreamAborted <- struct{}{}:
			default:
			}
		case <-time.After(5 * time.Second):
		}
	}))
	defer upstream.Close()

	db, _ := openGatewayTestDB(t)
	defer db.Close()
	insertNodeWithBaseURL(t, db, "node-abort", "openai-compatible", "nab", "chat", upstream.URL+"/v1", "conn-abort", "sk-abort", 1)

	gw := NewGateway(GatewayDeps{
		DB:                   db,
		Store:                store.NewGatewayStore(db),
		DisableFallbackProxy: true,
		OwnsRateLimiter:      true,
	})
	defer gw.Close()

	gwSrv := httptest.NewServer(NewRouter(gw))
	defer gwSrv.Close()

	client := &http.Client{}
	defer client.CloseIdleConnections()

	reqCtx, cancel := context.WithCancel(t.Context())
	defer cancel()

	req, err := http.NewRequestWithContext(reqCtx, http.MethodPost, gwSrv.URL+"/api/v1/chat/completions", strings.NewReader(`{"model":"nab/gpt-4o","stream":true,"messages":[{"role":"user","content":"slow"}]}`))
	if err != nil {
		t.Fatalf("NewRequestWithContext: %v", err)
	}
	req.Header.Set("Content-Type", "application/json")

	resp, err := client.Do(req)
	if err != nil {
		t.Fatalf("client.Do: %v", err)
	}
	defer resp.Body.Close()

	reader := bufio.NewReader(resp.Body)
	line, err := reader.ReadString('\n')
	if err != nil || !strings.Contains(line, "chunk1") {
		t.Fatalf("expected first chunk, got line=%q err=%v", line, err)
	}

	// Cancel client context mid-stream.
	cancel()
	_ = resp.Body.Close()

	select {
	case <-upstreamAborted:
	case <-time.After(2 * time.Second):
		t.Fatal("upstream stream was not aborted after client disconnect")
	}
}

func TestChatCore_LazyInitDefaultGateway(t *testing.T) {
	defer goleak.VerifyNone(t)

	defaultGatewayMu.Lock()
	if defaultGateway != nil {
		t.Fatalf("expected defaultGateway to be nil before lazy init check")
	}
	defaultGatewayMu.Unlock()

	// 1. /_go_health via ServeV1
	reqHealth := httptest.NewRequest(http.MethodGet, "http://localhost:20128/base-prefix/api/v1/_go_health", nil)
	recHealth := httptest.NewRecorder()
	ServeV1(recHealth, reqHealth, []string{"_go_health"})
	if recHealth.Code != http.StatusOK || !strings.Contains(recHealth.Body.String(), `"runtime":"go"`) {
		t.Fatalf("health failed: code=%d body=%s", recHealth.Code, recHealth.Body.String())
	}

	// 2. 404 /does-not-exist via ServeV1
	req404 := httptest.NewRequest(http.MethodGet, "http://localhost:20128/base-prefix/api/v1/does-not-exist", nil)
	rec404 := httptest.NewRecorder()
	ServeV1(rec404, req404, []string{"does-not-exist"})
	if rec404.Code != http.StatusNotFound || !strings.Contains(rec404.Body.String(), `"unknown_route"`) {
		t.Fatalf("404 failed: code=%d body=%s", rec404.Code, rec404.Body.String())
	}

	defaultGatewayMu.Lock()
	initialized := defaultGateway != nil
	defaultGatewayMu.Unlock()
	if initialized {
		t.Fatal("defaultGateway (SQLite + background workers) must NOT be initialized on /_go_health or 404")
	}
}

func TestChatCore_AsyncUsageHistoryAndCallLogs(t *testing.T) {
	defer goleak.VerifyNone(t)

	upstream := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		raw, _ := io.ReadAll(r.Body)
		var body map[string]any
		_ = json.Unmarshal(raw, &body)
		if stream, _ := body["stream"].(bool); stream {
			w.Header().Set("Content-Type", "text/event-stream")
			w.WriteHeader(http.StatusOK)
			_, _ = io.WriteString(w, strings.Join([]string{
				`data: {"id":"cmpl-u-s","object":"chat.completion.chunk","model":"gpt-4o","choices":[{"index":0,"delta":{"role":"assistant","content":"hi"},"finish_reason":"stop"}],"usage":{"prompt_tokens":14,"completion_tokens":6}}`,
				``,
				`data: [DONE]`,
				``,
			}, "\n"))
			return
		}
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		_ = json.NewEncoder(w).Encode(map[string]any{
			"id":      "cmpl-u-ns",
			"object":  "chat.completion",
			"model":   "gpt-4o",
			"choices": []any{map[string]any{"index": 0, "message": map[string]any{"role": "assistant", "content": "ok"}, "finish_reason": "stop"}},
			"usage":   map[string]any{"prompt_tokens": 30, "completion_tokens": 10, "total_tokens": 40},
		})
	}))
	defer upstream.Close()

	db, _ := openGatewayTestDB(t)
	defer db.Close()
	addCallLogsTTFTColumnForTest(t, db)
	insertNodeWithBaseURL(t, db, "node-usage", "openai-compatible", "nug", "chat", upstream.URL+"/v1", "conn-usage", "sk-usage", 1)
	if _, err := db.ExecContext(t.Context(), `INSERT INTO api_keys (id, name, key, created_at) VALUES ('ak-u1', 'UsageKey', 'sk-u1', '2026-01-01T00:00:00Z')`); err != nil {
		t.Fatalf("insert api_key: %v", err)
	}

	writer := store.NewGatewayUsageWriter(db, store.WithFlushSize(16), store.WithFlushInterval(50*time.Millisecond))
	defer writer.Close()

	gw := NewGateway(GatewayDeps{
		DB:                   db,
		Store:                store.NewGatewayStore(db),
		UsageWriter:          writer,
		DisableFallbackProxy: true,
		OwnsRateLimiter:      true,
	})
	defer gw.Close()
	router := NewRouter(gw)

	// Non-stream
	reqNS := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"nug/gpt-4o","messages":[{"role":"user","content":"ns"}]}`))
	reqNS.Header.Set("Content-Type", "application/json")
	reqNS.Header.Set("Authorization", "Bearer sk-u1")
	reqNS.Header.Set(HeaderCorrelationID, "corr-usage-ns")
	recNS := httptest.NewRecorder()
	router.ServeHTTP(recNS, reqNS)
	if recNS.Code != http.StatusOK {
		t.Fatalf("non-stream status = %d", recNS.Code)
	}

	// Stream
	reqS := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"nug/gpt-4o","stream":true,"messages":[{"role":"user","content":"s"}]}`))
	reqS.Header.Set("Content-Type", "application/json")
	reqS.Header.Set("Authorization", "Bearer sk-u1")
	reqS.Header.Set(HeaderCorrelationID, "corr-usage-s")
	recS := httptest.NewRecorder()
	router.ServeHTTP(recS, reqS)
	if recS.Code != http.StatusOK {
		t.Fatalf("stream status = %d", recS.Code)
	}

	if err := writer.Flush(t.Context()); err != nil {
		t.Fatalf("writer.Flush: %v", err)
	}
	if err := writer.Close(); err != nil {
		t.Fatalf("writer.Close: %v", err)
	}

	var usageRows int
	if err := db.QueryRowContext(t.Context(), "SELECT COUNT(*) FROM usage_history WHERE provider = 'node-usage' AND api_key_id = 'ak-u1'").Scan(&usageRows); err != nil {
		t.Fatalf("query usage_history: %v", err)
	}
	if usageRows != 2 {
		t.Fatalf("usage_history count = %d, want 2", usageRows)
	}

	var logRows int
	if err := db.QueryRowContext(t.Context(), "SELECT COUNT(*) FROM call_logs WHERE provider = 'node-usage' AND correlation_id IN ('corr-usage-ns','corr-usage-s')").Scan(&logRows); err != nil {
		t.Fatalf("query call_logs: %v", err)
	}
	if logRows != 2 {
		t.Fatalf("call_logs count = %d, want 2", logRows)
	}
}

func TestChatCore_RateLimitAutoEnableFalse(t *testing.T) {
	defer goleak.VerifyNone(t)

	upstream := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		time.Sleep(15 * time.Millisecond)
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		_ = json.NewEncoder(w).Encode(map[string]any{
			"id":      "cmpl-burst",
			"object":  "chat.completion",
			"model":   "gpt-4o",
			"choices": []any{map[string]any{"index": 0, "message": map[string]any{"role": "assistant", "content": "ok"}, "finish_reason": "stop"}},
		})
	}))
	defer upstream.Close()

	runBurst := func(t *testing.T, useEnv bool) {
		t.Helper()
		db, _ := openGatewayTestDB(t)
		const ts = "2026-01-01T00:00:00Z"
		_, err := db.ExecContext(t.Context(), `
			INSERT INTO provider_nodes (id, type, name, prefix, api_type, base_url, created_at, updated_at)
			VALUES ('node-burst', 'openai-compatible', 'node-burst', 'nbr', 'chat', ?, ?, ?)
		`, upstream.URL+"/v1", ts, ts)
		if err != nil {
			t.Fatalf("insert node: %v", err)
		}
		_, err = db.ExecContext(t.Context(), `
			INSERT INTO provider_connections (id, provider, auth_type, name, priority, is_active, api_key, max_concurrent, created_at, updated_at)
			VALUES ('conn-burst', 'node-burst', 'apikey', 'conn-burst', 1, 1, 'sk-burst', 1, ?, ?)
		`, ts, ts)
		if err != nil {
			t.Fatalf("insert conn: %v", err)
		}
		if useEnv {
			t.Setenv("RATE_LIMIT_AUTO_ENABLE", "false")
		} else {
			t.Setenv("RATE_LIMIT_AUTO_ENABLE", "")
			_, err = db.ExecContext(t.Context(), `
				INSERT INTO key_value (namespace, key, value) VALUES
				('settings', 'resilienceSettings', '{"requestQueue":{"autoEnableApiKeyProviders":false,"concurrentRequests":1}}')
			`)
			if err != nil {
				t.Fatalf("insert resilienceSettings: %v", err)
			}
		}

		gw := NewGateway(GatewayDeps{
			DB:                   db,
			Store:                store.NewGatewayStore(db),
			DisableFallbackProxy: true,
			OwnsRateLimiter:      true,
		})
		defer gw.Close()
		router := NewRouter(gw)

		const burstSize = 20
		var failures atomic.Int32
		var wg sync.WaitGroup
		for i := range burstSize {
			wg.Go(func() {
				body := fmt.Sprintf(`{"model":"nbr/gpt-4o","temperature":0.7,"messages":[{"role":"user","content":"burst-%d"}]}`, i)
				req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(body))
				req.Header.Set("Content-Type", "application/json")
				rec := httptest.NewRecorder()
				router.ServeHTTP(rec, req)
				if rec.Code != http.StatusOK {
					failures.Add(1)
				}
			})
		}
		wg.Wait()
		if failures.Load() != 0 {
			t.Fatalf("expected 0 errors (no 429) during burst, got %d failures", failures.Load())
		}
	}

	t.Run("RATE_LIMIT_AUTO_ENABLE=false", func(t *testing.T) {
		runBurst(t, true)
	})
	t.Run("autoEnableApiKeyProviders=false", func(t *testing.T) {
		runBurst(t, false)
	})
}

func TestChatCore_PanicRecoveryMiddleware(t *testing.T) {
	defer goleak.VerifyNone(t)

	db, _ := openGatewayTestDB(t)
	defer db.Close()
	insertNodeWithBaseURL(t, db, "node-panic", "openai-compatible", "npn", "chat", "https://panic.invalid/v1", "conn-panic", "sk-panic", 1)

	panicRT := roundTripFunc(func(r *http.Request) (*http.Response, error) {
		panic("boom secret sk-never-leak-123 at /app/src/secret.ts:42")
	})

	gw := NewGateway(GatewayDeps{
		DB:                   db,
		Store:                store.NewGatewayStore(db),
		HTTPClient:           &http.Client{Transport: panicRT},
		DisableFallbackProxy: true,
		OwnsRateLimiter:      true,
	})
	defer gw.Close()

	router := NewRouter(gw)
	req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"npn/gpt-4o","messages":[{"role":"user","content":"trigger panic"}]}`))
	req.Header.Set("Content-Type", "application/json")
	rec := httptest.NewRecorder()
	router.ServeHTTP(rec, req)

	if rec.Code != http.StatusInternalServerError {
		t.Fatalf("status = %d, want 500 (body: %s)", rec.Code, rec.Body.String())
	}
	body := rec.Body.String()
	if strings.Contains(body, "sk-never-leak") || strings.Contains(body, "secret.ts") || strings.Contains(body, "goroutine") {
		t.Fatalf("panic recovery leaked sensitive details: %s", body)
	}
	if !strings.Contains(body, `"Internal server error"`) || !strings.Contains(body, `"internal_error"`) {
		t.Fatalf("expected sanitized 500 JSON envelope, got: %s", body)
	}
	if errors.Is(context.Canceled, nil) {
		t.Fatal("unreachable sanity guard")
	}
}

func TestChatCore_StreamCanceledOrErrorDoesNotClearLockOrRecordSuccess(t *testing.T) {
	defer goleak.VerifyNone(t)

	const (
		providerID = "node-stream-lock"
		connID     = "conn-stream-lock"
		modelID    = "gpt-4o"
	)

	newFixture := func(t *testing.T) (*Gateway, *store.DB, *store.GatewayUsageWriter) {
		t.Helper()
		db, _ := openGatewayTestDB(t)
		addCallLogsTTFTColumnForTest(t, db)
		insertNodeWithBaseURL(t, db, providerID, "openai-compatible", "nsl", "chat", "https://mock.local/v1", connID, "sk-stream-lock", 1)
		writer := store.NewGatewayUsageWriter(db, store.WithFlushSize(10), store.WithFlushInterval(50*time.Millisecond))
		t.Cleanup(func() { _ = writer.Close() })

		gw := NewGateway(GatewayDeps{
			DB:                   db,
			Store:                store.NewGatewayStore(db),
			UsageWriter:          writer,
			DisableFallbackProxy: true,
			OwnsRateLimiter:      true,
		})
		t.Cleanup(func() { _ = gw.Close() })
		return gw, db, writer
	}

	assertCounts := func(t *testing.T, db *store.DB, writer *store.GatewayUsageWriter, wantUsage, wantLogs int) {
		t.Helper()
		if err := writer.Flush(t.Context()); err != nil {
			t.Fatalf("writer.Flush: %v", err)
		}
		var usageRows, logRows int
		if err := db.QueryRowContext(t.Context(), "SELECT COUNT(*) FROM usage_history").Scan(&usageRows); err != nil {
			t.Fatalf("count usage_history: %v", err)
		}
		if err := db.QueryRowContext(t.Context(), "SELECT COUNT(*) FROM call_logs").Scan(&logRows); err != nil {
			t.Fatalf("count call_logs: %v", err)
		}
		if usageRows != wantUsage || logRows != wantLogs {
			t.Fatalf("DB counts (usage=%d, call_logs=%d), want (%d, %d)", usageRows, logRows, wantUsage, wantLogs)
		}
	}

	t.Run("non-EOF upstream read error preserves lock and skips success recording", func(t *testing.T) {
		gw, db, writer := newFixture(t)
		gw.accountFallback.RecordModelLockoutFailure(providerID, connID, modelID, "rate_limit", 429, 30_000, nil, nil)
		if !gw.accountFallback.IsModelLocked(providerID, connID, modelID) {
			t.Fatal("expected model lock to be active before stream")
		}

		body := io.MultiReader(
			strings.NewReader("data: {\"id\":\"1\",\"choices\":[{\"index\":0,\"delta\":{\"content\":\"hi\"}}]}\n\n"),
			iotest.ErrReader(errors.New("upstream reset")),
		)
		attempt := &upstreamAttempt{
			target: resolvedTarget{providerID: providerID, model: modelID, format: translator.FormatOpenAI},
			conn:   &store.GatewayProviderConnection{ID: connID},
			resp: &http.Response{
				StatusCode: http.StatusOK,
				Header:     http.Header{"Content-Type": []string{"text/event-stream"}},
				Body:       io.NopCloser(body),
			},
		}
		reqCtx := &chatRequestContext{
			clientFormat: translator.FormatOpenAI,
			modelStr:     "nsl/" + modelID,
			stream:       true,
			startTime:    time.Now(),
		}
		req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", nil)
		rec := httptest.NewRecorder()
		if err := gw.streamUpstreamAttempt(rec, req, reqCtx, attempt); err != nil {
			t.Fatalf("streamUpstreamAttempt: %v", err)
		}
		if !gw.accountFallback.IsModelLocked(providerID, connID, modelID) {
			t.Fatal("non-EOF stream must NOT clear model lock")
		}
		assertCounts(t, db, writer, 0, 0)
	})

	t.Run("canceled request context preserves lock and skips success recording", func(t *testing.T) {
		gw, db, writer := newFixture(t)
		gw.accountFallback.RecordModelLockoutFailure(providerID, connID, modelID, "rate_limit", 429, 30_000, nil, nil)

		pr, pw := io.Pipe()
		reqCtxCancel, cancel := context.WithCancel(t.Context())
		defer cancel()

		attempt := &upstreamAttempt{
			target: resolvedTarget{providerID: providerID, model: modelID, format: translator.FormatOpenAI},
			conn:   &store.GatewayProviderConnection{ID: connID},
			resp: &http.Response{
				StatusCode: http.StatusOK,
				Header:     http.Header{"Content-Type": []string{"text/event-stream"}},
				Body:       pr,
			},
		}
		reqCtx := &chatRequestContext{
			clientFormat: translator.FormatOpenAI,
			modelStr:     "nsl/" + modelID,
			stream:       true,
			startTime:    time.Now(),
		}
		req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", nil).WithContext(reqCtxCancel)
		rec := httptest.NewRecorder()

		done := make(chan error, 1)
		go func() {
			done <- gw.streamUpstreamAttempt(rec, req, reqCtx, attempt)
		}()

		_, _ = pw.Write([]byte("data: {\"id\":\"1\",\"choices\":[{\"index\":0,\"delta\":{\"content\":\"part\"}}]}\n\n"))
		cancel()
		_ = pw.Close()

		if err := <-done; err != nil {
			t.Fatalf("streamUpstreamAttempt: %v", err)
		}
		if !gw.accountFallback.IsModelLocked(providerID, connID, modelID) {
			t.Fatal("canceled stream must NOT clear model lock")
		}
		assertCounts(t, db, writer, 0, 0)
	})

	t.Run("clean EOF clears lock and records 200 success", func(t *testing.T) {
		gw, db, writer := newFixture(t)
		gw.accountFallback.RecordModelLockoutFailure(providerID, connID, modelID, "rate_limit", 429, 30_000, nil, nil)

		sse := "data: {\"id\":\"1\",\"choices\":[{\"index\":0,\"delta\":{\"content\":\"ok\"},\"finish_reason\":\"stop\"}],\"usage\":{\"prompt_tokens\":3,\"completion_tokens\":1}}\n\ndata: [DONE]\n\n"
		attempt := &upstreamAttempt{
			target: resolvedTarget{providerID: providerID, model: modelID, format: translator.FormatOpenAI},
			conn:   &store.GatewayProviderConnection{ID: connID},
			resp: &http.Response{
				StatusCode: http.StatusOK,
				Header:     http.Header{"Content-Type": []string{"text/event-stream"}},
				Body:       io.NopCloser(strings.NewReader(sse)),
			},
		}
		reqCtx := &chatRequestContext{
			clientFormat: translator.FormatOpenAI,
			modelStr:     "nsl/" + modelID,
			stream:       true,
			startTime:    time.Now(),
		}
		req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", nil)
		rec := httptest.NewRecorder()
		if err := gw.streamUpstreamAttempt(rec, req, reqCtx, attempt); err != nil {
			t.Fatalf("streamUpstreamAttempt: %v", err)
		}
		if gw.accountFallback.IsModelLocked(providerID, connID, modelID) {
			t.Fatal("clean EOF stream should clear model lock")
		}
		assertCounts(t, db, writer, 1, 1)
	})
}

func TestChatCore_ProviderSpecificDataCloneIsolation(t *testing.T) {
	defer goleak.VerifyNone(t)

	gw, _ := newTestGateway(t, func(r *http.Request) (*http.Response, error) {
		return jsonHTTPResponse(200, map[string]any{
			"id":      "cmpl-psd-iso",
			"object":  "chat.completion",
			"model":   "gpt-4o",
			"choices": []any{map[string]any{"index": 0, "message": map[string]any{"role": "assistant", "content": "ok"}, "finish_reason": "stop"}},
		}), nil
	}, nil)
	defer gw.Close()

	sharedPSD := map[string]any{"custom": "keep"}
	conn := &store.GatewayProviderConnection{
		ID:                   "conn-psd-iso",
		APIKey:               "sk-psd-iso",
		ProviderSpecificData: sharedPSD,
	}
	target := resolvedTarget{
		providerID: "node-psd-iso",
		model:      "gpt-4o",
		execName:   "openai",
		format:     translator.FormatOpenAI,
		node: &store.GatewayProviderNode{
			ID:      "node-psd-iso",
			BaseURL: "https://mock.local/v1",
		},
	}
	cb := gw.circuitBreakers.GetOrCreate("provider:node-psd-iso", resilience.CircuitBreakerOptions{FailureThreshold: 5})

	start := make(chan struct{})
	var wg sync.WaitGroup
	var errs atomic.Int32
	for range 16 {
		wg.Go(func() {
			<-start
			req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", nil)
			reqCtx := &chatRequestContext{
				clientFormat: translator.FormatOpenAI,
				body:         map[string]any{"model": "gpt-4o", "messages": []any{map[string]any{"role": "user", "content": "hi"}}},
			}
			resp, _, err := gw.executeSingleConnection(t.Context(), req, reqCtx, target, conn, cb)
			if err != nil {
				errs.Add(1)
				return
			}
			_ = resp.Body.Close()
		})
	}
	close(start)
	wg.Wait()

	if errs.Load() != 0 {
		t.Fatalf("executeSingleConnection failed %d times", errs.Load())
	}
	if _, mutated := sharedPSD["baseUrl"]; mutated {
		t.Fatalf("conn.ProviderSpecificData was mutated with baseUrl: %+v", sharedPSD)
	}
	if sharedPSD["custom"] != "keep" || len(sharedPSD) != 1 {
		t.Fatalf("conn.ProviderSpecificData unexpectedly modified: %+v", sharedPSD)
	}
}

func TestShouldDelegateChatToFallback_CredentialRedaction(t *testing.T) {
	req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", nil)

	t.Run("disabled in both env and settings preserves Go execution", func(t *testing.T) {
		t.Setenv("CREDENTIAL_REDACTION_ENABLED", "")
		settings := &store.GatewaySettings{RawSettings: map[string]any{}}
		if shouldDelegateChatToFallback(req, nil, nil, settings) {
			t.Fatal("expected false when credential redaction is unset")
		}

		t.Setenv("CREDENTIAL_REDACTION_ENABLED", "false")
		settings.RawSettings["credentialRedactionEnabled"] = false
		if shouldDelegateChatToFallback(req, nil, nil, settings) {
			t.Fatal("expected false when credential redaction is explicitly false in both sources")
		}
	})

	t.Run("enabled via settings delegates to TS", func(t *testing.T) {
		t.Setenv("CREDENTIAL_REDACTION_ENABLED", "")
		settings := &store.GatewaySettings{
			RawSettings: map[string]any{"credentialRedactionEnabled": true},
		}
		if !shouldDelegateChatToFallback(req, nil, nil, settings) {
			t.Fatal("expected true when settings.credentialRedactionEnabled is true")
		}
	})

	t.Run("enabled via env delegates to TS even when settings is nil or false", func(t *testing.T) {
		t.Setenv("CREDENTIAL_REDACTION_ENABLED", "true")
		if !shouldDelegateChatToFallback(req, nil, nil, nil) {
			t.Fatal("expected true when CREDENTIAL_REDACTION_ENABLED=true and settings is nil")
		}
		settings := &store.GatewaySettings{
			RawSettings: map[string]any{"credentialRedactionEnabled": false},
		}
		if !shouldDelegateChatToFallback(req, nil, nil, settings) {
			t.Fatal("expected true when CREDENTIAL_REDACTION_ENABLED=true even if settings is false")
		}
	})
}

func TestGatewayAuth_ConfiguredEnvAPIKeys(t *testing.T) {
	defer goleak.VerifyNone(t)

	requireKey := true
	settings := &store.GatewaySettings{RequireAPIKey: &requireKey}

	makeReq := func(bearer string) *http.Request {
		req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", nil)
		req.Header.Set("Authorization", "Bearer "+bearer)
		return req
	}

	assertEnvIdentity := func(t *testing.T, authCtx *AuthContext, rej *AuthRejection) {
		t.Helper()
		if rej != nil {
			t.Fatalf("unexpected rejection: status=%d body=%s", rej.StatusCode, string(rej.Body))
		}
		if authCtx == nil || !authCtx.Authenticated || authCtx.Anonymous {
			t.Fatalf("expected authenticated non-anonymous context, got %+v", authCtx)
		}
		if authCtx.AuthKind != "client_api_key" || authCtx.AuthID != syntheticEnvAPIKeyID {
			t.Fatalf("unexpected auth identity: kind=%q id=%q", authCtx.AuthKind, authCtx.AuthID)
		}
		if authCtx.APIKey == nil || authCtx.APIKey.ID != syntheticEnvAPIKeyID ||
			authCtx.APIKey.Name != "Environment Key" || authCtx.APIKey.ModelAccessMode != "all" ||
			len(authCtx.APIKey.AllowedCombos) != 1 || authCtx.APIKey.AllowedCombos[0] != "*" ||
			len(authCtx.APIKey.Scopes) != 1 || authCtx.APIKey.Scopes[0] != "manage" ||
			!authCtx.APIKey.IsActive {
			t.Fatalf("unexpected synthetic API key metadata: %+v", authCtx.APIKey)
		}
	}

	t.Run("OMNIROUTE_API_KEY authenticates without DB store", func(t *testing.T) {
		t.Setenv("OMNIROUTE_API_KEY", "sk-omni-env-key")
		t.Setenv("ROUTER_API_KEY", "")
		auth := NewGatewayAuth(nil, nil)
		authCtx, rej := auth.Authenticate(makeReq("sk-omni-env-key"), settings)
		assertEnvIdentity(t, authCtx, rej)
	})

	t.Run("ROUTER_API_KEY authenticates when OMNIROUTE_API_KEY is unset", func(t *testing.T) {
		t.Setenv("OMNIROUTE_API_KEY", "")
		t.Setenv("ROUTER_API_KEY", "sk-router-env-key")
		auth := NewGatewayAuth(nil, nil)
		authCtx, rej := auth.Authenticate(makeReq("sk-router-env-key"), settings)
		assertEnvIdentity(t, authCtx, rej)
	})

	t.Run("OMNIROUTE_API_KEY takes precedence over ROUTER_API_KEY", func(t *testing.T) {
		t.Setenv("OMNIROUTE_API_KEY", "sk-omni-primary")
		t.Setenv("ROUTER_API_KEY", "sk-router-secondary")
		auth := NewGatewayAuth(nil, nil)

		authCtx, rej := auth.Authenticate(makeReq("sk-omni-primary"), settings)
		assertEnvIdentity(t, authCtx, rej)

		authCtx2, rej2 := auth.Authenticate(makeReq("sk-router-secondary"), settings)
		if authCtx2 != nil || rej2 == nil || rej2.StatusCode != http.StatusUnauthorized {
			t.Fatalf("expected ROUTER_API_KEY to be rejected when OMNIROUTE_API_KEY is set, got ctx=%+v rej=%+v", authCtx2, rej2)
		}
	})

	t.Run("wrong key is rejected when API keys are required", func(t *testing.T) {
		t.Setenv("OMNIROUTE_API_KEY", "sk-omni-real")
		t.Setenv("ROUTER_API_KEY", "")
		auth := NewGatewayAuth(nil, nil)
		authCtx, rej := auth.Authenticate(makeReq("sk-wrong"), settings)
		if authCtx != nil || rej == nil || rej.StatusCode != http.StatusUnauthorized {
			t.Fatalf("expected 401 for wrong key, got ctx=%+v rej=%+v", authCtx, rej)
		}
	})

	t.Run("DB-backed key authentication is preserved", func(t *testing.T) {
		t.Setenv("OMNIROUTE_API_KEY", "sk-omni-env-only")
		t.Setenv("ROUTER_API_KEY", "")
		db, _ := openGatewayTestDB(t)
		defer db.Close()
		addAPIKeyPolicyColumnsForTest(t, db)
		const dbRawKey = "sk-db-backed-key"
		_, err := db.ExecContext(t.Context(), `
			INSERT INTO api_keys (id, name, key, key_hash, is_active, created_at)
			VALUES ('key-db-1', 'DB Key', ?, ?, 1, '2026-01-01T00:00:00Z')
		`, dbRawKey, HashAPIKeySHA256(dbRawKey))
		if err != nil {
			t.Fatalf("insert api key: %v", err)
		}

		auth := NewGatewayAuth(store.NewGatewayStore(db), nil)
		authCtx, rej := auth.Authenticate(makeReq(dbRawKey), settings)
		if rej != nil || authCtx == nil || !authCtx.Authenticated {
			t.Fatalf("expected DB key to authenticate, got ctx=%+v rej=%+v", authCtx, rej)
		}
		if authCtx.AuthID != "key-db-1" || authCtx.APIKey == nil || authCtx.APIKey.ID != "key-db-1" {
			t.Fatalf("expected DB key identity key-db-1, got ctx=%+v", authCtx)
		}
	})
}

func TestComposeGatewayIdempotencyKey_MessagesNativeFields(t *testing.T) {
	cloneBody := func() map[string]any {
		return map[string]any{
			"messages":         []any{map[string]any{"role": "user", "content": "hi"}},
			"system":           "You are concise.",
			"thinking":         map[string]any{"type": "enabled", "budget_tokens": float64(1024)},
			"reasoning_effort": "medium",
			"output_config":    map[string]any{"effort": "high"},
			"top_k":            float64(40),
			"stop_sequences":   []any{"END"},
		}
	}

	baseKey := composeGatewayIdempotencyKey("idem-1", "sk-1", "ak-1", translator.FormatClaude, "", "anthropic", "claude-sonnet", cloneBody())
	sameKey := composeGatewayIdempotencyKey("idem-1", "sk-1", "ak-1", translator.FormatClaude, "", "anthropic", "claude-sonnet", cloneBody())
	if baseKey != sameKey {
		t.Fatalf("identical bodies produced different keys: %q vs %q", baseKey, sameKey)
	}

	cases := []struct {
		field string
		value any
	}{
		{"system", "You are verbose."},
		{"thinking", map[string]any{"type": "enabled", "budget_tokens": float64(2048)}},
		{"reasoning_effort", "high"},
		{"output_config", map[string]any{"effort": "low"}},
		{"top_k", float64(10)},
		{"stop_sequences", []any{"STOP"}},
	}

	for _, tc := range cases {
		t.Run(tc.field, func(t *testing.T) {
			modified := cloneBody()
			modified[tc.field] = tc.value
			got := composeGatewayIdempotencyKey("idem-1", "sk-1", "ak-1", translator.FormatClaude, "", "anthropic", "claude-sonnet", modified)
			if got == baseKey {
				t.Fatalf("changing %s did not change idempotency key (still %q)", tc.field, got)
			}
		})
	}
}

func TestChatCore_ForcedModelSkipsBifrostFastPath(t *testing.T) {
	defer goleak.VerifyNone(t)

	var bifrostHits atomic.Int32
	bifrostSrv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		bifrostHits.Add(1)
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		_, _ = io.WriteString(w, `{"id":"cmpl-bifrost","object":"chat.completion","choices":[{"index":0,"message":{"role":"assistant","content":"bypassed"},"finish_reason":"stop"}]}`)
	}))
	defer bifrostSrv.Close()

	var gwHits atomic.Int32
	var seenModel atomic.Value
	upstream := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		gwHits.Add(1)
		var payload map[string]any
		if err := json.NewDecoder(r.Body).Decode(&payload); err == nil {
			if m, ok := payload["model"].(string); ok {
				seenModel.Store(m)
			}
		}
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		_, _ = io.WriteString(w, `{"id":"cmpl-gw-forced","object":"chat.completion","model":"gpt-4o-mini","choices":[{"index":0,"message":{"role":"assistant","content":"forced-ok"},"finish_reason":"stop"}]}`)
	}))
	defer upstream.Close()

	t.Setenv("BIFROST_BASE_URL", bifrostSrv.URL)
	t.Setenv("BIFROST_ENABLED", "1")
	t.Setenv("OMNIROUTE_RELAY_BACKEND", "auto")
	t.Setenv("OMNIROUTE_BIFROST_FAILURE_COOLDOWN_MS", "5000")

	db, _ := openGatewayTestDB(t)
	defer db.Close()
	addAPIKeyPolicyColumnsForTest(t, db)
	insertNodeWithBaseURL(t, db, "node-bf-forced", "openai-compatible", "nbf", "chat", upstream.URL+"/v1", "conn-bf-forced", "sk-bf", 1)

	const rawKey = "sk-forced-key"
	_, err := db.ExecContext(t.Context(), `
		INSERT INTO api_keys (id, name, key, key_hash, is_active, forced_model, model_access_mode, allowed_models, created_at)
		VALUES ('key-forced', 'ForcedKey', ?, ?, 1, 'nbf/gpt-4o-mini', 'restricted', '["nbf/gpt-4o-mini"]', '2026-01-01T00:00:00Z')
	`, rawKey, HashAPIKeySHA256(rawKey))
	if err != nil {
		t.Fatalf("insert forced api key: %v", err)
	}

	bifrostClient := NewBifrostClientFromEnv()
	defer bifrostClient.client.CloseIdleConnections()

	gw := NewGateway(GatewayDeps{
		DB:                   db,
		Store:                store.NewGatewayStore(db),
		Bifrost:              bifrostClient,
		DisableFallbackProxy: true,
		OwnsRateLimiter:      true,
	})
	defer gw.Close()
	router := NewRouter(gw)

	req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"nbf/gpt-4o","messages":[{"role":"user","content":"hi"}]}`))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Authorization", "Bearer "+rawKey)
	rec := httptest.NewRecorder()
	router.ServeHTTP(rec, req)

	if rec.Code != http.StatusOK {
		t.Fatalf("status = %d, want 200 (body: %s)", rec.Code, rec.Body.String())
	}
	if bifrostHits.Load() != 0 {
		t.Fatalf("bifrost was hit %d times for forced-model request, want 0", bifrostHits.Load())
	}
	if gwHits.Load() != 1 {
		t.Fatalf("gateway upstream hits = %d, want 1", gwHits.Load())
	}
	if got, _ := seenModel.Load().(string); got != "gpt-4o-mini" {
		t.Fatalf("upstream model = %q, want gpt-4o-mini", got)
	}
	if reason := rec.Header().Get(HeaderRoutingFallbackReason); reason != "bifrost-ineligible" {
		t.Fatalf("X-Routing-Fallback-Reason = %q, want bifrost-ineligible", reason)
	}
}

func TestShouldDelegateChatToFallback_InjectionGuardMode(t *testing.T) {
	defer goleak.VerifyNone(t)
	req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", nil)

	t.Run("all unset or off preserves Go execution", func(t *testing.T) {
		t.Setenv("INJECTION_GUARD_MODE", "")
		t.Setenv("INPUT_SANITIZER_MODE", "")
		t.Setenv("CREDENTIAL_REDACTION_ENABLED", "")
		if shouldDelegateChatToFallback(req, nil, nil, &store.GatewaySettings{}) {
			t.Fatal("expected false when no injection guard mode is configured")
		}
		t.Setenv("INJECTION_GUARD_MODE", "off")
		if shouldDelegateChatToFallback(req, nil, nil, &store.GatewaySettings{}) {
			t.Fatal("expected false when INJECTION_GUARD_MODE=off")
		}
	})

	t.Run("INPUT_SANITIZER_MODE fallback delegates when active", func(t *testing.T) {
		t.Setenv("INJECTION_GUARD_MODE", "")
		t.Setenv("INPUT_SANITIZER_MODE", "block")
		if !shouldDelegateChatToFallback(req, nil, nil, nil) {
			t.Fatal("expected true when INPUT_SANITIZER_MODE=block")
		}
	})

	t.Run("INJECTION_GUARD_MODE env overrides INPUT_SANITIZER_MODE", func(t *testing.T) {
		t.Setenv("INJECTION_GUARD_MODE", "off")
		t.Setenv("INPUT_SANITIZER_MODE", "block")
		if shouldDelegateChatToFallback(req, nil, nil, nil) {
			t.Fatal("expected false when INJECTION_GUARD_MODE=off overrides INPUT_SANITIZER_MODE=block")
		}

		t.Setenv("INJECTION_GUARD_MODE", "warn")
		t.Setenv("INPUT_SANITIZER_MODE", "off")
		if !shouldDelegateChatToFallback(req, nil, nil, nil) {
			t.Fatal("expected true when INJECTION_GUARD_MODE=warn overrides INPUT_SANITIZER_MODE=off")
		}
	})

	t.Run("DB feature_flags override wins over env vars (both enable and disable)", func(t *testing.T) {
		db, _ := openGatewayTestDB(t)
		defer db.Close()
		gwStore := store.NewGatewayStore(db)

		// DB override = block enables delegation even when env vars are off.
		t.Setenv("INJECTION_GUARD_MODE", "off")
		t.Setenv("INPUT_SANITIZER_MODE", "off")
		_, err := db.ExecContext(t.Context(), `
			INSERT INTO key_value (namespace, key, value) VALUES ('feature_flags', 'INJECTION_GUARD_MODE', 'block')
		`)
		if err != nil {
			t.Fatalf("insert feature_flags override: %v", err)
		}
		settings, err := gwStore.GetGatewaySettings(t.Context())
		if err != nil {
			t.Fatalf("GetGatewaySettings: %v", err)
		}
		if !shouldDelegateChatToFallback(req, nil, nil, settings) {
			t.Fatal("expected true when DB INJECTION_GUARD_MODE=block overrides env off")
		}

		// DB override = off disables delegation even when env is block.
		t.Setenv("INJECTION_GUARD_MODE", "block")
		_, err = db.ExecContext(t.Context(), `
			UPDATE key_value SET value = 'off' WHERE namespace = 'feature_flags' AND key = 'INJECTION_GUARD_MODE'
		`)
		if err != nil {
			t.Fatalf("update feature_flags override: %v", err)
		}
		settings, err = gwStore.GetGatewaySettings(t.Context())
		if err != nil {
			t.Fatalf("GetGatewaySettings: %v", err)
		}
		if shouldDelegateChatToFallback(req, nil, nil, settings) {
			t.Fatal("expected false when DB INJECTION_GUARD_MODE=off overrides env block")
		}
	})
}

type failingReadCloser struct {
	readCalled bool
}

func (f *failingReadCloser) Read(_ []byte) (int, error) {
	f.readCalled = true
	return 0, io.EOF
}

func (f *failingReadCloser) Close() error { return nil }

func TestGateway_ChatAdmissionRejectsBeforeBodyRead(t *testing.T) {
	ctrl := newChatAdmissionController(1, 10, 0)
	occupied := httptest.NewRequest(http.MethodPost, "/api/v1/messages", nil)
	occupied.ContentLength = 64
	release, ok := ctrl.acquire(occupied)
	if !ok {
		t.Fatal("expected initial acquire to succeed")
	}
	defer release()

	db, _ := openGatewayTestDB(t)
	defer db.Close()
	gw := NewGateway(GatewayDeps{
		DB:                   db,
		Store:                store.NewGatewayStore(db),
		DisableFallbackProxy: true,
		OwnsRateLimiter:      true,
	})
	defer gw.Close()
	gw.chatAdmission = ctrl

	body := &failingReadCloser{}
	req := httptest.NewRequest(http.MethodPost, "/api/v1/messages", body)
	req.Header.Set("Content-Type", "application/json")
	req.ContentLength = 64
	rec := httptest.NewRecorder()
	NewRouter(gw).ServeHTTP(rec, req)

	if rec.Code != http.StatusServiceUnavailable {
		t.Fatalf("status = %d, want 503", rec.Code)
	}
	if rec.Header().Get("Retry-After") != "2" {
		t.Fatalf("Retry-After = %q, want 2", rec.Header().Get("Retry-After"))
	}
	if body.readCalled {
		t.Fatal("request body must not be read when chat admission rejects")
	}
}

func TestGatewayAuth_InactiveBearerFallsThroughToValidXAPIKey(t *testing.T) {
	db, _ := openGatewayTestDB(t)
	defer db.Close()
	addAPIKeyPolicyColumnsForTest(t, db)
	if _, err := db.ExecContext(t.Context(), `
		INSERT INTO api_keys (id, name, key, key_hash, is_active, created_at) VALUES
		('ak-inactive', 'Inactive', 'sk-inactive', ?, 0, '2026-01-01T00:00:00Z'),
		('ak-valid', 'Valid', 'sk-valid', ?, 1, '2026-01-01T00:00:00Z')
	`, HashAPIKeySHA256("sk-inactive"), HashAPIKeySHA256("sk-valid")); err != nil {
		t.Fatalf("seed api_keys: %v", err)
	}
	auth := NewGatewayAuth(store.NewGatewayStore(db), nil)
	req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", nil)
	req.Header.Set("Authorization", "Bearer sk-inactive")
	req.Header.Set("x-api-key", "sk-valid")
	require := true
	ctx, rej := auth.Authenticate(req, &store.GatewaySettings{RequireAPIKey: &require})
	if rej != nil || ctx == nil || ctx.APIKey == nil || ctx.APIKey.ID != "ak-valid" {
		t.Fatalf("got (ctx=%+v, rej=%+v), want ak-valid", ctx, rej)
	}
}

func TestApplyCustomSystemPrompt_ClaudeShapes(t *testing.T) {
	t.Run("array system appends text block", func(t *testing.T) {
		body := map[string]any{"system": []any{map[string]any{"type": "text", "text": "base"}}}
		applyCustomSystemPrompt(body, "custom", translator.FormatClaude)
		arr, ok := body["system"].([]any)
		if !ok || len(arr) != 2 {
			t.Fatalf("system = %#v, want 2-element slice", body["system"])
		}
		last, _ := arr[1].(map[string]any)
		if last["text"] != "custom" {
			t.Fatalf("last block = %#v, want text=custom", last)
		}
	})
	t.Run("empty string and null", func(t *testing.T) {
		b1 := map[string]any{"system": ""}
		applyCustomSystemPrompt(b1, "custom", translator.FormatClaude)
		if b1["system"] != "custom" {
			t.Fatalf("empty system = %#v, want custom", b1["system"])
		}
		b2 := map[string]any{"system": nil}
		applyCustomSystemPrompt(b2, "custom", translator.FormatClaude)
		if b2["system"] != "custom" {
			t.Fatalf("null system = %#v, want custom", b2["system"])
		}
	})
}

func TestBoundedSSEAndBifrostOversizedResponse(t *testing.T) {
	t.Run("readBoundedSSELine rejects unterminated oversized line", func(t *testing.T) {
		r := bufio.NewReaderSize(strings.NewReader(strings.Repeat("a", 128)), 32)
		if _, err := readBoundedSSELine(r, 64); !errors.Is(err, errSSELineTooLarge) {
			t.Fatalf("err = %v, want errSSELineTooLarge", err)
		}
	})

	t.Run("streamUpstreamAttempt rejects oversized accumulated eventData", func(t *testing.T) {
		db, _ := openGatewayTestDB(t)
		defer db.Close()
		gw := NewGateway(GatewayDeps{DB: db, Store: store.NewGatewayStore(db), DisableFallbackProxy: true, OwnsRateLimiter: true})
		defer gw.Close()
		var sseBuf strings.Builder
		chunk := strings.Repeat("x", 1024*1024)
		for range 17 {
			sseBuf.WriteString("data: ")
			sseBuf.WriteString(chunk)
			sseBuf.WriteByte('\n')
		}
		resp := &http.Response{
			StatusCode: http.StatusOK,
			Header:     http.Header{"Content-Type": {"text/event-stream"}},
			Body:       io.NopCloser(strings.NewReader(sseBuf.String())),
		}
		req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", nil)
		rec := httptest.NewRecorder()
		reqCtx := &chatRequestContext{clientFormat: translator.FormatOpenAI, startTime: time.Now()}
		attempt := &upstreamAttempt{resp: resp, target: resolvedTarget{providerID: "openai", format: translator.FormatOpenAI}, releaseSlot: func() {}}
		_ = gw.streamUpstreamAttempt(rec, req, reqCtx, attempt)
		if !strings.Contains(rec.Body.String(), "Upstream SSE event too large") {
			t.Fatalf("expected oversized SSE event error, got %q", rec.Body.String()[:min(200, len(rec.Body.String()))])
		}
	})

	t.Run("Bifrost rejects oversized buffered response before writing 200", func(t *testing.T) {
		srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, _ *http.Request) {
			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(http.StatusOK)
			buf := make([]byte, 1<<20)
			for range 33 {
				_, _ = w.Write(buf)
			}
		}))
		defer srv.Close()
		bc := NewBifrostClient(BifrostConfig{Enabled: true, Backend: "bifrost", BaseURL: srv.URL, Timeout: 10 * time.Second})
		req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{}`))
		rec := httptest.NewRecorder()
		bc.TryForward(rec, req, []byte(`{}`), "/v1/chat/completions", "corr-big", false)
		if rec.Code != http.StatusBadGateway {
			t.Fatalf("status = %d, want 502 (must not return truncated 200)", rec.Code)
		}
	})
}

func TestStreamUpstreamAttempt_ClaudeUsageMergedAcrossEvents(t *testing.T) {
	db, _ := openGatewayTestDB(t)
	defer db.Close()
	writer := store.NewGatewayUsageWriter(db, store.WithFlushSize(10), store.WithFlushInterval(50*time.Millisecond))
	defer writer.Close()
	gw := NewGateway(GatewayDeps{
		DB:                   db,
		Store:                store.NewGatewayStore(db),
		UsageWriter:          writer,
		DisableFallbackProxy: true,
		OwnsRateLimiter:      true,
	})
	defer gw.Close()

	stream := strings.Join([]string{
		`event: message_start`,
		`data: {"type":"message_start","message":{"id":"msg_1","type":"message","usage":{"input_tokens":15,"cache_read_input_tokens":4,"cache_creation_input_tokens":2,"output_tokens":0}}}`,
		``,
		`event: content_block_delta`,
		`data: {"type":"content_block_delta","index":0,"delta":{"type":"text_delta","text":"hi"}}`,
		``,
		`event: message_delta`,
		`data: {"type":"message_delta","delta":{"stop_reason":"end_turn"},"usage":{"output_tokens":7}}`,
		``,
		`event: message_stop`,
		`data: {"type":"message_stop"}`,
		``,
		``,
	}, "\n")

	resp := &http.Response{
		StatusCode: http.StatusOK,
		Header:     http.Header{"Content-Type": {"text/event-stream"}},
		Body:       io.NopCloser(strings.NewReader(stream)),
	}
	req := httptest.NewRequest(http.MethodPost, "/api/v1/messages", nil)
	rec := httptest.NewRecorder()
	reqCtx := &chatRequestContext{clientFormat: translator.FormatClaude, startTime: time.Now(), modelStr: "claude-sonnet-4"}
	attempt := &upstreamAttempt{
		resp:    resp,
		conn:    &store.GatewayProviderConnection{ID: "conn-1"},
		target:      resolvedTarget{providerID: "anthropic", model: "claude-sonnet-4", format: translator.FormatClaude},
		releaseSlot: func() {},
	}
	if err := gw.streamUpstreamAttempt(rec, req, reqCtx, attempt); err != nil {
		t.Fatalf("streamUpstreamAttempt: %v", err)
	}
	if err := writer.Flush(t.Context()); err != nil {
		t.Fatalf("writer.Flush: %v", err)
	}
	var tokensIn, tokensOut, cacheRead, cacheCreate int64
	if err := db.QueryRowContext(t.Context(), `
		SELECT tokens_input, tokens_output, tokens_cache_read, tokens_cache_creation FROM usage_history LIMIT 1
	`).Scan(&tokensIn, &tokensOut, &cacheRead, &cacheCreate); err != nil {
		t.Fatalf("query usage_history: %v", err)
	}
	if tokensIn != 21 || tokensOut != 7 || cacheRead != 4 || cacheCreate != 2 {
		t.Fatalf("persisted usage = (in=%d, out=%d, cr=%d, cc=%d), want (21, 7, 4, 2)", tokensIn, tokensOut, cacheRead, cacheCreate)
	}
}

func TestNormalizeChatPromptField_KEA10842(t *testing.T) {
	t.Run("string prompt converts to user message", func(t *testing.T) {
		body := map[string]any{"model": "openai/gpt-4o-mini", "prompt": "Say OK."}
		if msg := normalizeChatPromptField(body); msg != "" {
			t.Fatalf("unexpected error: %s", msg)
		}
		if _, exists := body["prompt"]; exists {
			t.Fatal("expected prompt field to be deleted after normalization")
		}
		if msg := validateChatRequestBody(body, translator.FormatOpenAI); msg != "" {
			t.Fatalf("validateChatRequestBody failed: %s", msg)
		}
		msgs := body["messages"].([]any)
		first := msgs[0].(map[string]any)
		if first["role"] != "user" || first["content"] != "Say OK." {
			t.Fatalf("normalized message = %#v", first)
		}
	})

	t.Run("string array joins with newline", func(t *testing.T) {
		body := map[string]any{"model": "openai/gpt-4o-mini", "prompt": []any{"Say OK.", "Then stop."}}
		if msg := normalizeChatPromptField(body); msg != "" {
			t.Fatalf("unexpected error: %s", msg)
		}
		first := body["messages"].([]any)[0].(map[string]any)
		if first["content"] != "Say OK.\nThen stop." {
			t.Fatalf("content = %#v", first["content"])
		}
	})

	t.Run("invalid prompts rejected", func(t *testing.T) {
		for _, bad := range []any{42, map[string]any{}, []any{"ok", 42}, "", []any{}} {
			body := map[string]any{"model": "openai/gpt-4o-mini", "prompt": bad}
			if msg := normalizeChatPromptField(body); msg != "prompt: Expected a non-empty string" {
				t.Fatalf("prompt=%#v got %q, want %q", bad, msg, "prompt: Expected a non-empty string")
			}
		}
	})

	t.Run("existing messages win and keep prompt intact", func(t *testing.T) {
		origMsgs := []any{map[string]any{"role": "user", "content": "keep"}}
		body := map[string]any{"model": "openai/gpt-4o-mini", "messages": origMsgs, "prompt": "extra"}
		if msg := normalizeChatPromptField(body); msg != "" {
			t.Fatalf("unexpected error: %s", msg)
		}
		if body["prompt"] != "extra" {
			t.Fatalf("expected prompt field to stay intact, got %#v", body["prompt"])
		}
	})
}

func TestAuth_SSOBearerNotDegradedWhenSSOEnabled(t *testing.T) {
	t.Setenv("REQUIRE_API_KEY", "false")
	auth := NewGatewayAuth(nil, nil)

	jwt := "eyJhbGciOiJSUzI1NiIsImtpZCI6InRlc3QifQ.eyJzdWIiOiJ1c2VyLTEifQ.c2ln"

	t.Run("oidc enabled delegates JWT instead of degrading to anonymous", func(t *testing.T) {
		settings := &store.GatewaySettings{
			RawSettings: map[string]any{"oidcInferenceEnabled": true},
		}
		req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", nil)
		req.Header.Set("Authorization", "Bearer "+jwt)
		ctx, rej := auth.Authenticate(req, settings)
		if rej != nil {
			t.Fatalf("unexpected rejection: %+v", rej)
		}
		if !ctx.DelegateFallback || ctx.Anonymous {
			t.Fatalf("expected DelegateFallback=true, Anonymous=false; got %+v", ctx)
		}
	})

	t.Run("entra enabled with tenant and audience delegates JWT", func(t *testing.T) {
		settings := &store.GatewaySettings{
			RawSettings: map[string]any{
				"entraSsoEnabled":  true,
				"entraTenantId":    "tenant-123",
				"entraApiAudience": "api://omniroute",
			},
		}
		req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", nil)
		req.Header.Set("Authorization", "Bearer "+jwt)
		ctx, rej := auth.Authenticate(req, settings)
		if rej != nil {
			t.Fatalf("unexpected rejection: %+v", rej)
		}
		if !ctx.DelegateFallback || ctx.Anonymous {
			t.Fatalf("expected DelegateFallback=true, Anonymous=false; got %+v", ctx)
		}
	})

	t.Run("sso disabled keeps anonymous fallback under REQUIRE_API_KEY=false", func(t *testing.T) {
		settings := &store.GatewaySettings{RawSettings: map[string]any{}}
		req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", nil)
		req.Header.Set("Authorization", "Bearer "+jwt)
		ctx, rej := auth.Authenticate(req, settings)
		if rej != nil {
			t.Fatalf("unexpected rejection: %+v", rej)
		}
		if ctx.DelegateFallback || !ctx.Anonymous {
			t.Fatalf("expected DelegateFallback=false, Anonymous=true; got %+v", ctx)
		}
	})
}

func TestEarlyJSONKeepalive_SlowAndFast(t *testing.T) {
	defer goleak.VerifyNone(t)

	gw := NewGateway(GatewayDeps{
		DisableFallbackProxy: true,
		OwnsRateLimiter:      true,
	})
	defer gw.Close()

	t.Run("fast path preserves status and adds no padding", func(t *testing.T) {
		req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", nil)
		rec := httptest.NewRecorder()
		reqCtx := &chatRequestContext{correlationID: "fast-1", endpointSub: "chat/completions"}
		gw.writeWithEarlyJSONKeepalive(rec, req, reqCtx, 200*time.Millisecond, 20*time.Millisecond, func(ctx context.Context) (*nonStreamDispatchPayload, error) {
			return &nonStreamDispatchPayload{
				statusCode: http.StatusCreated,
				headers:    http.Header{"X-Test": {"ok"}},
				body:       []byte(`{"id":"ok"}`),
			}, nil
		})
		if rec.Code != http.StatusCreated {
			t.Fatalf("status = %d, want 201", rec.Code)
		}
		if rec.Body.String() != `{"id":"ok"}` {
			t.Fatalf("body = %q, want exact unpadded JSON", rec.Body.String())
		}
	})

	t.Run("slow path emits leading spaces then valid JSON", func(t *testing.T) {
		req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", nil)
		rec := httptest.NewRecorder()
		reqCtx := &chatRequestContext{correlationID: "slow-1", endpointSub: "chat/completions"}
		gw.writeWithEarlyJSONKeepalive(rec, req, reqCtx, 30*time.Millisecond, 15*time.Millisecond, func(ctx context.Context) (*nonStreamDispatchPayload, error) {
			time.Sleep(85 * time.Millisecond)
			return &nonStreamDispatchPayload{
				statusCode: http.StatusOK,
				headers:    http.Header{},
				body:       []byte(`{"id":"slow-ok"}`),
			}, nil
		})
		if rec.Code != http.StatusOK {
			t.Fatalf("status = %d, want 200", rec.Code)
		}
		if !strings.HasPrefix(rec.Body.String(), " ") {
			t.Fatalf("expected leading keepalive space byte, got %q", rec.Body.String())
		}
		var parsed map[string]any
		if err := json.Unmarshal(rec.Body.Bytes(), &parsed); err != nil {
			t.Fatalf("response with keepalive spaces is not valid JSON: %v (%q)", err, rec.Body.String())
		}
		if parsed["id"] != "slow-ok" {
			t.Fatalf("parsed id = %v, want slow-ok", parsed["id"])
		}
	})

	t.Run("slow path error emits valid JSON error envelope", func(t *testing.T) {
		req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", nil)
		rec := httptest.NewRecorder()
		reqCtx := &chatRequestContext{correlationID: "slow-err", endpointSub: "chat/completions"}
		gw.writeWithEarlyJSONKeepalive(rec, req, reqCtx, 25*time.Millisecond, 15*time.Millisecond, func(ctx context.Context) (*nonStreamDispatchPayload, error) {
			time.Sleep(60 * time.Millisecond)
			return nil, &httpDispatchError{statusCode: http.StatusBadGateway, message: "boom"}
		})
		if rec.Code != http.StatusOK {
			t.Fatalf("status = %d, want committed 200", rec.Code)
		}
		var parsed map[string]any
		if err := json.Unmarshal(rec.Body.Bytes(), &parsed); err != nil {
			t.Fatalf("error body not valid JSON: %v (%q)", err, rec.Body.String())
		}
		if parsed["error"] == nil {
			t.Fatalf("expected error field in JSON envelope, got %v", parsed)
		}
	})
}

func TestStreamUpstreamAttempt_IdleTimeout(t *testing.T) {
	defer goleak.VerifyNone(t)

	t.Setenv("STREAM_IDLE_TIMEOUT_MS", "50")

	done := make(chan struct{})
	upstream := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "text/event-stream")
		w.WriteHeader(http.StatusOK)
		_, _ = io.WriteString(w, "data: {\"id\":\"1\",\"choices\":[{\"delta\":{\"content\":\"hi\"}}]}\n\n")
		if fl, ok := w.(http.Flusher); ok {
			fl.Flush()
		}
		select {
		case <-done:
		case <-r.Context().Done():
		}
	}))
	defer upstream.Close()
	defer close(done)

	db, _ := openGatewayTestDB(t)
	defer db.Close()
	insertNodeWithBaseURL(t, db, "node-idle", "openai-compatible", "nid", "chat", upstream.URL+"/v1", "conn-idle", "sk-idle", 1)

	gw := NewGateway(GatewayDeps{
		DB:                   db,
		Store:                store.NewGatewayStore(db),
		DisableFallbackProxy: true,
		OwnsRateLimiter:      true,
	})
	defer gw.Close()
	router := NewRouter(gw)

	req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"nid/gpt-4o","stream":true,"messages":[{"role":"user","content":"hi"}]}`))
	req.Header.Set("Content-Type", "application/json")
	rec := httptest.NewRecorder()
	router.ServeHTTP(rec, req)

	if rec.Code != http.StatusOK {
		t.Fatalf("status = %d, want 200 (headers committed before idle timeout)", rec.Code)
	}
	body := rec.Body.String()
	if !strings.Contains(body, "Upstream stream idle timeout") {
		t.Fatalf("expected idle timeout error frame in SSE body, got %q", body)
	}
}

func addExtendedAPIKeyPolicyColumnsForTest(t *testing.T, db *store.DB) {
	t.Helper()
	addAPIKeyPolicyColumnsForTest(t, db)
	stmts := []string{
		"ALTER TABLE api_keys ADD COLUMN allowed_endpoints TEXT",
		"ALTER TABLE api_keys ADD COLUMN access_schedule TEXT",
		"ALTER TABLE api_keys ADD COLUMN usage_limit_enabled INTEGER DEFAULT 0",
		"ALTER TABLE api_keys ADD COLUMN daily_usage_limit_usd REAL",
		"ALTER TABLE api_keys ADD COLUMN weekly_usage_limit_usd REAL",
		"ALTER TABLE api_keys ADD COLUMN five_hour_usage_limit_usd REAL",
		"ALTER TABLE api_keys ADD COLUMN allowed_quotas TEXT",
		"ALTER TABLE api_keys ADD COLUMN throttle_delay_ms INTEGER",
		"ALTER TABLE api_keys ADD COLUMN max_sessions INTEGER DEFAULT 0",
	}
	for _, stmt := range stmts {
		if _, err := db.ExecContext(t.Context(), stmt); err != nil {
			t.Fatalf("exec %q: %v", stmt, err)
		}
	}
}

type testHTTPStatusStreamErr struct {
	status int
	msg    string
}

func (e testHTTPStatusStreamErr) HTTPStatus() int { return e.status }
func (e testHTTPStatusStreamErr) Error() string   { return e.msg }

func TestEnforceEndpointPolicy(t *testing.T) {
	makeAuth := func(allowed []string) *AuthContext {
		return &AuthContext{
			Authenticated: true,
			APIKey: &store.GatewayAPIKey{
				ID:               "ak-ep",
				AllowedEndpoints: allowed,
				AllowedCombos:    []string{"*"},
				ModelAccessMode:  "all",
			},
		}
	}

	t.Run("unrestricted key passes all paths natively", func(t *testing.T) {
		auth := makeAuth(nil)
		req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", nil)
		if rej := EnforceEndpointPolicy(req, auth); rej != nil {
			t.Fatalf("unexpected rejection: %+v", rej)
		}
		if auth.DelegateFallback {
			t.Fatal("expected DelegateFallback == false for unrestricted key")
		}
	})

	t.Run("canonicalizes /api, /v1/v1, and alias paths", func(t *testing.T) {
		allowedChat := []string{"chat"}
		for _, p := range []string{
			"/api/v1/chat/completions",
			"/v1/v1/chat/completions",
			"/chat/completions",
			"/api/v1/messages",
			"/responses",
			"/codex",
			"/codex/responses",
		} {
			auth := makeAuth(allowedChat)
			req := httptest.NewRequest(http.MethodPost, p, nil)
			if rej := EnforceEndpointPolicy(req, auth); rej != nil {
				t.Fatalf("path %q unexpectedly rejected: %d %s", p, rej.StatusCode, string(rej.Body))
			}
			if auth.DelegateFallback {
				t.Fatalf("path %q unexpectedly set DelegateFallback", p)
			}
		}

		for _, p := range []string{"/api/v1/models", "/v1/v1/models", "/models"} {
			auth := makeAuth(allowedChat)
			req := httptest.NewRequest(http.MethodGet, p, nil)
			rej := EnforceEndpointPolicy(req, auth)
			if rej == nil || rej.StatusCode != http.StatusForbidden {
				t.Fatalf("path %q expected 403 rejection, got %+v", p, rej)
			}
			if !strings.Contains(string(rej.Body), "permission_error") {
				t.Fatalf("expected permission_error body for %q, got %s", p, string(rej.Body))
			}
		}

		// Messages route gets Anthropic envelope when restricted to models only.
		auth := makeAuth([]string{"models"})
		reqMsg := httptest.NewRequest(http.MethodPost, "/api/v1/messages", nil)
		rej := EnforceEndpointPolicy(reqMsg, auth)
		if rej == nil || rej.StatusCode != http.StatusForbidden {
			t.Fatalf("expected 403 on /api/v1/messages, got %+v", rej)
		}
		if !strings.Contains(string(rej.Body), `"type":"error"`) || !strings.Contains(string(rej.Body), `"type":"permission_error"`) {
			t.Fatalf("expected Anthropic permission_error envelope, got %s", string(rej.Body))
		}
	})

	t.Run("unknown category sets DelegateFallback on restricted key", func(t *testing.T) {
		auth := makeAuth([]string{"chat"})
		req := httptest.NewRequest(http.MethodPost, "/api/v1/custom-unknown", nil)
		if rej := EnforceEndpointPolicy(req, auth); rej != nil {
			t.Fatalf("expected nil rejection when delegating unknown category, got %+v", rej)
		}
		if !auth.DelegateFallback {
			t.Fatal("expected DelegateFallback == true for unknown endpoint category")
		}
	})
}

func TestChatCore_AccessScheduleAndPolicyDelegation(t *testing.T) {
	defer goleak.VerifyNone(t)

	t.Run("rejects outside access_schedule before rate limit, bifrost, or upstream", func(t *testing.T) {
		var upstreamHits, bifrostHits atomic.Int32
		bifrostSrv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			bifrostHits.Add(1)
			w.WriteHeader(http.StatusOK)
		}))
		defer bifrostSrv.Close()

		db, _ := openGatewayTestDB(t)
		defer db.Close()
		addExtendedAPIKeyPolicyColumnsForTest(t, db)
		insertNodeWithBaseURL(t, db, "node-s", "openai-compatible", "ns", "chat", "https://mock.local/v1", "conn-s", "sk-s", 1)

		// Schedule strictly outside current UTC minute: pick yesterday's weekday only.
		yesterday := int((time.Now().UTC().Weekday() + 6) % 7)
		schedJSON := fmt.Sprintf(`{"enabled":true,"from":"00:00","until":"23:59","days":[%d],"tz":"UTC"}`, yesterday)

		if _, err := db.ExecContext(t.Context(), `
			INSERT INTO api_keys (id, name, key, key_hash, is_active, access_schedule, max_requests_per_minute, created_at)
			VALUES ('ak-sched-out', 'SchedOut', 'sk-sched-out', ?, 1, ?, 1, '2026-01-01T00:00:00Z')
		`, HashAPIKeySHA256("sk-sched-out"), schedJSON); err != nil {
			t.Fatalf("insert key: %v", err)
		}

		gw := NewGateway(GatewayDeps{
			DB:                   db,
			Store:                store.NewGatewayStore(db),
			DisableFallbackProxy: true,
			OwnsRateLimiter:      true,
			Bifrost:              NewBifrostClient(BifrostConfig{BaseURL: bifrostSrv.URL, Enabled: true, Backend: "auto"}),
			HTTPClient: &http.Client{Transport: roundTripFunc(func(r *http.Request) (*http.Response, error) {
				upstreamHits.Add(1)
				return jsonHTTPResponse(200, map[string]any{"id": "ok"}), nil
			})},
		})
		defer gw.Close()
		defer gw.bifrost.client.CloseIdleConnections()

		req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"ns/gpt-4o","messages":[{"role":"user","content":"hi"}]}`))
		req.Header.Set("Content-Type", "application/json")
		req.Header.Set("Authorization", "Bearer sk-sched-out")
		rec := httptest.NewRecorder()
		NewRouter(gw).ServeHTTP(rec, req)

		if rec.Code != http.StatusForbidden {
			t.Fatalf("status = %d, want 403 (body: %s)", rec.Code, rec.Body.String())
		}
		if upstreamHits.Load() != 0 || bifrostHits.Load() != 0 {
			t.Fatalf("expected 0 upstream/bifrost hits, got upstream=%d bifrost=%d", upstreamHits.Load(), bifrostHits.Load())
		}
	})

	t.Run("inside access_schedule stays on native path", func(t *testing.T) {
		db, _ := openGatewayTestDB(t)
		defer db.Close()
		addExtendedAPIKeyPolicyColumnsForTest(t, db)
		insertNodeWithBaseURL(t, db, "node-sin", "openai-compatible", "nsin", "chat", "https://mock.local/v1", "conn-sin", "sk-sin", 1)

		schedJSON := `{"enabled":true,"from":"00:00","until":"24:00","days":[0,1,2,3,4,5,6],"tz":"America/New_York"}`
		if _, err := db.ExecContext(t.Context(), `
			INSERT INTO api_keys (id, name, key, key_hash, is_active, access_schedule, created_at)
			VALUES ('ak-sched-in', 'SchedIn', 'sk-sched-in', ?, 1, ?, '2026-01-01T00:00:00Z')
		`, HashAPIKeySHA256("sk-sched-in"), schedJSON); err != nil {
			t.Fatalf("insert key: %v", err)
		}

		gw := NewGateway(GatewayDeps{
			DB:                   db,
			Store:                store.NewGatewayStore(db),
			DisableFallbackProxy: true,
			OwnsRateLimiter:      true,
			HTTPClient: &http.Client{Transport: roundTripFunc(func(r *http.Request) (*http.Response, error) {
				return jsonHTTPResponse(200, map[string]any{
					"id":      "cmpl-ok",
					"object":  "chat.completion",
					"choices": []any{map[string]any{"index": 0, "message": map[string]any{"role": "assistant", "content": "ok"}, "finish_reason": "stop"}},
				}), nil
			})},
		})
		defer gw.Close()

		req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"nsin/gpt-4o","messages":[{"role":"user","content":"hi"}]}`))
		req.Header.Set("Content-Type", "application/json")
		req.Header.Set("Authorization", "Bearer sk-sched-in")
		rec := httptest.NewRecorder()
		NewRouter(gw).ServeHTTP(rec, req)

		if rec.Code != http.StatusOK {
			t.Fatalf("status = %d, want 200 (body: %s)", rec.Code, rec.Body.String())
		}
	})

	t.Run("delegates usage/quota/throttle/session/unmigrated policies before rateLimiter, bifrost, replay, and fails closed 501 without fallback", func(t *testing.T) {
		cases := []struct {
			name   string
			model  string
			insert string
		}{
			{
				name:  "usage_limit_enabled",
				model: "npd/gpt-4o",
				insert: `INSERT INTO api_keys (id, name, key, key_hash, is_active, usage_limit_enabled, daily_usage_limit_usd, max_requests_per_minute, created_at)
				         VALUES ('ak-d1', 'D1', 'sk-d1', ?, 1, 1, 5.0, 1, '2026-01-01T00:00:00Z')`,
			},
			{
				name:  "allowed_quotas",
				model: "npd/gpt-4o",
				insert: `INSERT INTO api_keys (id, name, key, key_hash, is_active, allowed_quotas, created_at)
				         VALUES ('ak-d2', 'D2', 'sk-d2', ?, 1, '["pool-1"]', '2026-01-01T00:00:00Z')`,
			},
			{
				name:  "quota_virtual_model",
				model: "qtSd/pool1/openai/gpt-4o",
				insert: `INSERT INTO api_keys (id, name, key, key_hash, is_active, created_at)
				         VALUES ('ak-d3', 'D3', 'sk-d3', ?, 1, '2026-01-01T00:00:00Z')`,
			},
			{
				name:  "throttle_delay_ms",
				model: "npd/gpt-4o",
				insert: `INSERT INTO api_keys (id, name, key, key_hash, is_active, throttle_delay_ms, created_at)
				         VALUES ('ak-d4', 'D4', 'sk-d4', ?, 1, 100, '2026-01-01T00:00:00Z')`,
			},
			{
				name:  "max_sessions",
				model: "npd/gpt-4o",
				insert: `INSERT INTO api_keys (id, name, key, key_hash, is_active, max_sessions, created_at)
				         VALUES ('ak-d5', 'D5', 'sk-d5', ?, 1, 2, '2026-01-01T00:00:00Z')`,
			},
			{
				name:  "domain_budgets",
				model: "npd/gpt-4o",
				insert: `INSERT INTO api_keys (id, name, key, key_hash, is_active, created_at)
				         VALUES ('ak-d6', 'D6', 'sk-d6', ?, 1, '2026-01-01T00:00:00Z');
				         INSERT INTO domain_budgets (api_key_id, daily_limit_usd) VALUES ('ak-d6', 2.0);`,
			},
		}

		for idx, tc := range cases {
			t.Run(tc.name, func(t *testing.T) {
				rawKey := fmt.Sprintf("sk-d%d", idx+1)
				var fallbackHits, bifrostHits, upstreamHits atomic.Int32
				fbSrv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
					fallbackHits.Add(1)
					w.Header().Set("Content-Type", "application/json")
					w.WriteHeader(http.StatusOK)
					_, _ = w.Write([]byte(`{"delegated":true}`))
				}))
				defer fbSrv.Close()
				bifrostSrv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
					bifrostHits.Add(1)
					w.WriteHeader(http.StatusOK)
				}))
				defer bifrostSrv.Close()

				db, _ := openGatewayTestDB(t)
				defer db.Close()
				addExtendedAPIKeyPolicyColumnsForTest(t, db)
				insertNodeWithBaseURL(t, db, "node-pd", "openai-compatible", "npd", "chat", "https://mock.local/v1", "conn-pd", "sk-pd", 1)

				stmts := strings.Split(strings.TrimSpace(tc.insert), ";")
				for i, stmt := range stmts {
					stmt = strings.TrimSpace(stmt)
					if stmt == "" {
						continue
					}
					if i == 0 {
						if _, err := db.ExecContext(t.Context(), stmt, HashAPIKeySHA256(rawKey)); err != nil {
							t.Fatalf("exec %d: %v", i, err)
						}
					} else {
						if _, err := db.ExecContext(t.Context(), stmt); err != nil {
							t.Fatalf("exec %d: %v", i, err)
						}
					}
				}

				fbProxy := NewFallbackProxyWithBaseURL(fbSrv.URL)
				defer fbProxy.client.CloseIdleConnections()

				gw := NewGateway(GatewayDeps{
					DB:              db,
					Store:           store.NewGatewayStore(db),
					FallbackProxy:   fbProxy,
					OwnsRateLimiter: true,
					Bifrost:         NewBifrostClient(BifrostConfig{BaseURL: bifrostSrv.URL, Enabled: true, Backend: "auto"}),
					HTTPClient: &http.Client{Transport: roundTripFunc(func(r *http.Request) (*http.Response, error) {
						upstreamHits.Add(1)
						return jsonHTTPResponse(200, map[string]any{"id": "ok"}), nil
					})},
				})
				defer gw.Close()
				defer gw.bifrost.client.CloseIdleConnections()

				// Pre-populate idempotency to ensure delegation happens BEFORE idempotency.Check.
				bodyMap := map[string]any{"model": tc.model, "messages": []any{map[string]any{"role": "user", "content": "hi"}}}
				idempKey := composeGatewayIdempotencyKey("idem-pre", rawKey, fmt.Sprintf("ak-d%d", idx+1), translator.FormatOpenAI, "", gw.inferProviderHint(tc.model), tc.model, bodyMap)
				gw.idempotency.Save(idempKey, []byte(`{"cached":true}`), http.StatusOK, 5*time.Second)

				payload := fmt.Sprintf(`{"model":%q,"messages":[{"role":"user","content":"hi"}]}`, tc.model)
				req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(payload))
				req.Header.Set("Content-Type", "application/json")
				req.Header.Set("Authorization", "Bearer "+rawKey)
				req.Header.Set(HeaderIdempotencyKey, "idem-pre")
				rec := httptest.NewRecorder()
				NewRouter(gw).ServeHTTP(rec, req)

				if rec.Code != http.StatusOK || !strings.Contains(rec.Body.String(), `"delegated":true`) {
					t.Fatalf("expected fallback delegation 200, got code=%d body=%s", rec.Code, rec.Body.String())
				}
				if fallbackHits.Load() != 1 || bifrostHits.Load() != 0 || upstreamHits.Load() != 0 {
					t.Fatalf("hits mismatch: fallback=%d bifrost=%d upstream=%d", fallbackHits.Load(), bifrostHits.Load(), upstreamHits.Load())
				}

				// Fail closed with 501 when fallback proxy is disabled.
				gwNoFB := NewGateway(GatewayDeps{
					DB:                   db,
					Store:                store.NewGatewayStore(db),
					DisableFallbackProxy: true,
					OwnsRateLimiter:      true,
				})
				defer gwNoFB.Close()

				req2 := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(payload))
				req2.Header.Set("Content-Type", "application/json")
				req2.Header.Set("Authorization", "Bearer "+rawKey)
				rec2 := httptest.NewRecorder()
				NewRouter(gwNoFB).ServeHTTP(rec2, req2)
				if rec2.Code != http.StatusNotImplemented {
					t.Fatalf("expected 501 fail-closed without fallback proxy, got %d (%s)", rec2.Code, rec2.Body.String())
				}
			})
		}
	})
}

func TestGateway_ChatAdmissionUnknownContentLength(t *testing.T) {
	defer goleak.VerifyNone(t)

	setupGW := func(t *testing.T, maxInFlight int, largeBytes int64) (*Gateway, *chatAdmissionController) {
		t.Helper()
		db, _ := openGatewayTestDB(t)
		t.Cleanup(func() { _ = db.Close() })
		insertNodeWithBaseURL(t, db, "node-adm", "openai-compatible", "nadm", "chat", "https://mock.local/v1", "conn-adm", "sk-adm", 1)

		gw := NewGateway(GatewayDeps{
			DB:                   db,
			Store:                store.NewGatewayStore(db),
			DisableFallbackProxy: true,
			OwnsRateLimiter:      true,
			HTTPClient: &http.Client{Transport: roundTripFunc(func(r *http.Request) (*http.Response, error) {
				return jsonHTTPResponse(200, map[string]any{
					"id":      "cmpl-adm",
					"object":  "chat.completion",
					"choices": []any{map[string]any{"index": 0, "message": map[string]any{"role": "assistant", "content": "ok"}, "finish_reason": "stop"}},
				}), nil
			})},
		})
		t.Cleanup(func() { _ = gw.Close() })
		ctrl := newChatAdmissionController(maxInFlight, largeBytes, 0)
		gw.chatAdmission = ctrl
		return gw, ctrl
	}

	t.Run("unknown-length large body sheds with 503 when slot occupied", func(t *testing.T) {
		gw, ctrl := setupGW(t, 1, 64)
		rel, ok := ctrl.acquireSlot(t.Context())
		if !ok {
			t.Fatal("expected slot acquire")
		}
		defer rel()

		largePayload := fmt.Sprintf(`{"model":"nadm/gpt-4o","messages":[{"role":"user","content":%q}]}`, strings.Repeat("a", 128))
		req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", io.NopCloser(strings.NewReader(largePayload)))
		req.Header.Set("Content-Type", "application/json")
		req.ContentLength = -1
		rec := httptest.NewRecorder()
		NewRouter(gw).ServeHTTP(rec, req)

		if rec.Code != http.StatusServiceUnavailable {
			t.Fatalf("status = %d, want 503 (body: %s)", rec.Code, rec.Body.String())
		}
		if rec.Header().Get("Retry-After") != "2" {
			t.Fatalf("Retry-After = %q, want 2", rec.Header().Get("Retry-After"))
		}
	})

	t.Run("unknown-length small body succeeds even when heavy slot is occupied", func(t *testing.T) {
		gw, ctrl := setupGW(t, 1, 256)
		rel, ok := ctrl.acquireSlot(t.Context())
		if !ok {
			t.Fatal("expected slot acquire")
		}
		defer rel()

		smallPayload := `{"model":"nadm/gpt-4o","messages":[{"role":"user","content":"hi"}]}`
		req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", io.NopCloser(strings.NewReader(smallPayload)))
		req.Header.Set("Content-Type", "application/json")
		req.ContentLength = -1
		rec := httptest.NewRecorder()
		NewRouter(gw).ServeHTTP(rec, req)

		if rec.Code != http.StatusOK {
			t.Fatalf("status = %d, want 200 (body: %s)", rec.Code, rec.Body.String())
		}
	})

	t.Run("unknown-length large body releases slot on 200, 400, and 413 exits", func(t *testing.T) {
		gw, ctrl := setupGW(t, 1, 32)
		router := NewRouter(gw)

		// 1. 200 OK exit
		okPayload := fmt.Sprintf(`{"model":"nadm/gpt-4o","messages":[{"role":"user","content":%q}]}`, strings.Repeat("b", 64))
		req1 := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", io.NopCloser(strings.NewReader(okPayload)))
		req1.Header.Set("Content-Type", "application/json")
		req1.ContentLength = -1
		rec1 := httptest.NewRecorder()
		router.ServeHTTP(rec1, req1)
		if rec1.Code != http.StatusOK {
			t.Fatalf("req1 status = %d, want 200", rec1.Code)
		}

		// 2. 400 invalid JSON exit
		badJSON := strings.Repeat("{", 64)
		req2 := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", io.NopCloser(strings.NewReader(badJSON)))
		req2.Header.Set("Content-Type", "application/json")
		req2.ContentLength = -1
		rec2 := httptest.NewRecorder()
		router.ServeHTTP(rec2, req2)
		if rec2.Code != http.StatusBadRequest {
			t.Fatalf("req2 status = %d, want 400", rec2.Code)
		}

		// 3. 413 MaxBytesReader exit after crossing largeBodyBytes
		t.Setenv("OMNIROUTE_CHAT_HARD_MAX_BODY_BYTES", "64")
		tooLarge := strings.Repeat("x", 128)
		req3 := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", io.NopCloser(strings.NewReader(tooLarge)))
		req3.Header.Set("Content-Type", "application/json")
		req3.ContentLength = -1
		rec3 := httptest.NewRecorder()
		router.ServeHTTP(rec3, req3)
		if rec3.Code != http.StatusRequestEntityTooLarge {
			t.Fatalf("req3 status = %d, want 413 (body: %s)", rec3.Code, rec3.Body.String())
		}

		// Slot must be free after all exits.
		rel, ok := ctrl.acquireSlot(t.Context())
		if !ok {
			t.Fatal("admission slot leaked after unknown-length exits")
		}
		rel()
	})
}

func TestChatCore_IdempotencyAndDedupIsolation(t *testing.T) {
	defer goleak.VerifyNone(t)

	var upstreamHits atomic.Int32
	db, _ := openGatewayTestDB(t)
	defer db.Close()
	insertNodeWithBaseURL(t, db, "node-iso", "openai-compatible", "niso", "chat", "https://mock.local/v1", "conn-1", "sk-1", 1)
	if _, err := db.ExecContext(t.Context(), `
		INSERT INTO provider_connections (id, provider, auth_type, name, priority, is_active, api_key, created_at, updated_at)
		VALUES ('conn-2', 'node-iso', 'apikey', 'conn-2', 2, 1, 'sk-2', '2026-01-01T00:00:00Z', '2026-01-01T00:00:00Z')
	`); err != nil {
		t.Fatalf("insert conn-2: %v", err)
	}

	gw := NewGateway(GatewayDeps{
		DB:                   db,
		Store:                store.NewGatewayStore(db),
		DisableFallbackProxy: true,
		OwnsRateLimiter:      true,
		HTTPClient: &http.Client{Transport: roundTripFunc(func(r *http.Request) (*http.Response, error) {
			n := upstreamHits.Add(1)
			auth := r.Header.Get("Authorization")
			return jsonHTTPResponse(200, map[string]any{
				"id":      fmt.Sprintf("cmpl-%d", n),
				"object":  "chat.completion",
				"model":   "gpt-4o",
				"choices": []any{map[string]any{"index": 0, "message": map[string]any{"role": "assistant", "content": auth}, "finish_reason": "stop"}},
			}), nil
		})},
	})
	defer gw.Close()
	router := NewRouter(gw)

	// 1. Different clientFormat must not share idempotency cache; same clientFormat replays.
	body := `{"model":"niso/gpt-4o","temperature":0,"messages":[{"role":"user","content":"hello"}]}`
	reqOAI := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(body))
	reqOAI.Header.Set("Content-Type", "application/json")
	reqOAI.Header.Set(HeaderIdempotencyKey, "idem-fmt")
	recOAI := httptest.NewRecorder()
	router.ServeHTTP(recOAI, reqOAI)
	if recOAI.Code != http.StatusOK {
		t.Fatalf("openai req status = %d: %s", recOAI.Code, recOAI.Body.String())
	}

	reqClaude := httptest.NewRequest(http.MethodPost, "/api/v1/messages", strings.NewReader(body))
	reqClaude.Header.Set("Content-Type", "application/json")
	reqClaude.Header.Set(HeaderIdempotencyKey, "idem-fmt")
	recClaude := httptest.NewRecorder()
	router.ServeHTTP(recClaude, reqClaude)
	if recClaude.Code != http.StatusOK {
		t.Fatalf("claude req status = %d: %s", recClaude.Code, recClaude.Body.String())
	}
	if recClaude.Header().Get(HeaderIdempotent) != "" {
		t.Fatal("different clientFormat must not replay cached OpenAI idempotency response")
	}
	if upstreamHits.Load() != 2 {
		t.Fatalf("upstreamHits = %d, want 2 across distinct formats", upstreamHits.Load())
	}

	// Retry same format replays from idempotency cache.
	reqOAI2 := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(body))
	reqOAI2.Header.Set("Content-Type", "application/json")
	reqOAI2.Header.Set(HeaderIdempotencyKey, "idem-fmt")
	recOAI2 := httptest.NewRecorder()
	router.ServeHTTP(recOAI2, reqOAI2)
	if recOAI2.Header().Get(HeaderIdempotent) != "true" {
		t.Fatal("identical format retry should hit idempotency cache")
	}
	if upstreamHits.Load() != 2 {
		t.Fatalf("upstreamHits = %d, want 2 after idempotent replay", upstreamHits.Load())
	}

	// 2. Different X-OmniRoute-Connection must not share deduplicator or idempotency cache.
	bodyConn := `{"model":"niso/gpt-4o","temperature":0,"messages":[{"role":"user","content":"conn-check"}]}`
	reqC1 := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(bodyConn))
	reqC1.Header.Set("Content-Type", "application/json")
	reqC1.Header.Set(HeaderConnection, "conn-1")
	reqC1.Header.Set(HeaderIdempotencyKey, "idem-conn")
	recC1 := httptest.NewRecorder()
	router.ServeHTTP(recC1, reqC1)
	if !strings.Contains(recC1.Body.String(), "Bearer sk-1") {
		t.Fatalf("expected conn-1 response, got %s", recC1.Body.String())
	}

	reqC2 := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(bodyConn))
	reqC2.Header.Set("Content-Type", "application/json")
	reqC2.Header.Set(HeaderConnection, "conn-2")
	reqC2.Header.Set(HeaderIdempotencyKey, "idem-conn")
	recC2 := httptest.NewRecorder()
	router.ServeHTTP(recC2, reqC2)
	if !strings.Contains(recC2.Body.String(), "Bearer sk-2") {
		t.Fatalf("expected conn-2 response instead of conn-1 replay, got %s", recC2.Body.String())
	}
	if recC2.Header().Get(HeaderIdempotent) != "" || recC2.Header().Get(HeaderCache) == "HIT" {
		t.Fatalf("different X-OmniRoute-Connection must not replay idempotency or dedup cache")
	}

	// Same connection without Idempotency-Key coalesces/replays via RequestDeduplicator.
	reqC2Dedup := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(bodyConn))
	reqC2Dedup.Header.Set("Content-Type", "application/json")
	reqC2Dedup.Header.Set(HeaderConnection, "conn-2")
	recC2Dedup := httptest.NewRecorder()
	router.ServeHTTP(recC2Dedup, reqC2Dedup)
	if recC2Dedup.Header().Get(HeaderCache) != "HIT" || !strings.Contains(recC2Dedup.Body.String(), "Bearer sk-2") {
		t.Fatalf("same X-OmniRoute-Connection should replay via deduplicator, got headers=%v body=%s", recC2Dedup.Header(), recC2Dedup.Body.String())
	}
}

func TestRecordUsageAsync_HeaderNoLogRetainsMetadata(t *testing.T) {
	defer goleak.VerifyNone(t)

	db, _ := openGatewayTestDB(t)
	defer db.Close()
	writer := store.NewGatewayUsageWriter(db, store.WithFlushSize(10), store.WithFlushInterval(50*time.Millisecond))
	defer writer.Close()

	gw := NewGateway(GatewayDeps{
		DB:                   db,
		Store:                store.NewGatewayStore(db),
		UsageWriter:          writer,
		DisableFallbackProxy: true,
		OwnsRateLimiter:      true,
	})
	defer gw.Close()

	attempt := &upstreamAttempt{
		conn:   &store.GatewayProviderConnection{ID: "conn-nl", Name: "acct-nl"},
		target: resolvedTarget{providerID: "openai", model: "gpt-4o", format: translator.FormatOpenAI},
	}
	usage := map[string]any{"prompt_tokens": 11, "completion_tokens": 7}

	// 1. Per-request HeaderNoLog retains usage and call log metadata.
	reqHdr := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", nil)
	reqHdr.Header.Set(HeaderNoLog, "true")
	reqCtxHdr := &chatRequestContext{
		clientFormat:  translator.FormatOpenAI,
		modelStr:      "openai/gpt-4o",
		correlationID: "corr-nolog-hdr",
		startTime:     time.Now(),
		auth:          &AuthContext{APIKey: &store.GatewayAPIKey{ID: "ak-normal", Name: "Normal", NoLog: false}},
	}
	gw.recordUsageAsync(reqHdr, reqCtxHdr, attempt, "req-nolog-hdr", http.StatusOK, usage, 5, "")

	// 2. Per-key APIKey.NoLog suppresses usage and call log.
	reqKey := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", nil)
	reqCtxKey := &chatRequestContext{
		clientFormat:  translator.FormatOpenAI,
		modelStr:      "openai/gpt-4o",
		correlationID: "corr-nolog-key",
		startTime:     time.Now(),
		auth:          &AuthContext{APIKey: &store.GatewayAPIKey{ID: "ak-nolog", Name: "NoLog", NoLog: true}},
	}
	gw.recordUsageAsync(reqKey, reqCtxKey, attempt, "req-nolog-key", http.StatusOK, usage, 5, "")

	if err := writer.Flush(t.Context()); err != nil {
		t.Fatalf("writer.Flush: %v", err)
	}

	var usageCount, logCount int
	if err := db.QueryRowContext(t.Context(), `SELECT COUNT(*) FROM usage_history`).Scan(&usageCount); err != nil {
		t.Fatalf("count usage_history: %v", err)
	}
	if err := db.QueryRowContext(t.Context(), `SELECT COUNT(*) FROM call_logs`).Scan(&logCount); err != nil {
		t.Fatalf("count call_logs: %v", err)
	}
	if usageCount != 1 || logCount != 1 {
		t.Fatalf("counts = (usage=%d, logs=%d), want (1, 1)", usageCount, logCount)
	}

	var gotKeyID string
	if err := db.QueryRowContext(t.Context(), `SELECT api_key_id FROM call_logs LIMIT 1`).Scan(&gotKeyID); err != nil {
		t.Fatalf("select call_logs: %v", err)
	}
	if gotKeyID != "ak-normal" {
		t.Fatalf("call_logs api_key_id = %q, want ak-normal", gotKeyID)
	}
}

func TestStreamUpstreamAttempt_DoneTerminationAndErrorPropagation(t *testing.T) {
	defer goleak.VerifyNone(t)

	t.Run("terminates stream loop on [DONE] without waiting for EOF", func(t *testing.T) {
		pr, pw := io.Pipe()
		defer pw.Close()

		db, _ := openGatewayTestDB(t)
		defer db.Close()
		writer := store.NewGatewayUsageWriter(db, store.WithFlushSize(10), store.WithFlushInterval(50*time.Millisecond))
		defer writer.Close()
		gw := NewGateway(GatewayDeps{
			DB:                   db,
			Store:                store.NewGatewayStore(db),
			UsageWriter:          writer,
			DisableFallbackProxy: true,
			OwnsRateLimiter:      true,
		})
		defer gw.Close()

		released := make(chan struct{})
		attempt := &upstreamAttempt{
			resp: &http.Response{
				StatusCode: http.StatusOK,
				Header:     http.Header{"Content-Type": {"text/event-stream"}},
				Body:       pr,
			},
			conn:        &store.GatewayProviderConnection{ID: "conn-done"},
			target:      resolvedTarget{providerID: "openai", model: "gpt-4o", format: translator.FormatOpenAI},
			releaseSlot: func() { close(released) },
		}

		doneCh := make(chan error, 1)
		rec := httptest.NewRecorder()
		req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", nil)
		reqCtx := &chatRequestContext{clientFormat: translator.FormatOpenAI, startTime: time.Now(), modelStr: "openai/gpt-4o"}

		go func() {
			doneCh <- gw.streamUpstreamAttempt(rec, req, reqCtx, attempt)
		}()

		_, _ = pw.Write([]byte("data: {\"id\":\"1\",\"choices\":[{\"index\":0,\"delta\":{\"content\":\"hi\"}}],\"usage\":{\"prompt_tokens\":3,\"completion_tokens\":2}}\n\n"))
		_, _ = pw.Write([]byte("data: [DONE]\n\n"))
		// Deliberately keep pw open (do NOT close pw before streamUpstreamAttempt returns).

		select {
		case err := <-doneCh:
			if err != nil {
				t.Fatalf("streamUpstreamAttempt error: %v", err)
			}
		case <-time.After(2 * time.Second):
			t.Fatal("streamUpstreamAttempt blocked waiting for EOF after [DONE]")
		}

		select {
		case <-released:
		case <-time.After(time.Second):
			t.Fatal("expected connection permit release after [DONE]")
		}

		if err := writer.Flush(t.Context()); err != nil {
			t.Fatalf("writer.Flush: %v", err)
		}
		var usageCount int
		if err := db.QueryRowContext(t.Context(), `SELECT COUNT(*) FROM usage_history`).Scan(&usageCount); err != nil {
			t.Fatalf("count usage_history: %v", err)
		}
		if usageCount != 1 {
			t.Fatalf("usage_history count = %d, want 1", usageCount)
		}
	})

	t.Run("propagates HTTPStatus and ErrRetainedBudgetExceeded stream errors without recording success", func(t *testing.T) {
		translator.Register("test-http-err-src", translator.FormatOpenAI, nil, func(chunk, state map[string]any) (map[string]any, error) {
			return nil, testHTTPStatusStreamErr{status: http.StatusTooManyRequests, msg: "upstream quota exceeded"}
		})
		translator.Register("test-budget-src", translator.FormatOpenAI, nil, func(chunk, state map[string]any) (map[string]any, error) {
			return nil, helpers.ErrRetainedBudgetExceeded
		})

		cases := []struct {
			name       string
			srcFormat  string
			wantSubstr string
		}{
			{name: "HTTPStatus error", srcFormat: "test-http-err-src", wantSubstr: "upstream quota exceeded"},
			{name: "ErrRetainedBudgetExceeded", srcFormat: "test-budget-src", wantSubstr: helpers.RetainedBudgetExceededMessage},
		}

		for _, tc := range cases {
			t.Run(tc.name, func(t *testing.T) {
				db, _ := openGatewayTestDB(t)
				defer db.Close()
				writer := store.NewGatewayUsageWriter(db, store.WithFlushSize(10), store.WithFlushInterval(50*time.Millisecond))
				defer writer.Close()
				gw := NewGateway(GatewayDeps{
					DB:                   db,
					Store:                store.NewGatewayStore(db),
					UsageWriter:          writer,
					DisableFallbackProxy: true,
					OwnsRateLimiter:      true,
				})
				defer gw.Close()

				// Pre-set cooldown to confirm RecordProviderSuccess is NOT called on streamErr.
				gw.cooldowns.RecordProviderCooldown("prov-err", "conn-err", nil)

				streamBody := "data: {\"candidates\":[]}\n\ndata: [DONE]\n\n"
				attempt := &upstreamAttempt{
					resp: &http.Response{
						StatusCode: http.StatusOK,
						Header:     http.Header{"Content-Type": {"text/event-stream"}},
						Body:       io.NopCloser(strings.NewReader(streamBody)),
					},
					conn:        &store.GatewayProviderConnection{ID: "conn-err"},
					target:      resolvedTarget{providerID: "prov-err", model: "m-err", format: tc.srcFormat},
					releaseSlot: func() {},
				}

				rec := httptest.NewRecorder()
				req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", nil)
				reqCtx := &chatRequestContext{clientFormat: translator.FormatOpenAI, startTime: time.Now(), modelStr: "prov-err/m-err"}

				if err := gw.streamUpstreamAttempt(rec, req, reqCtx, attempt); err != nil {
					t.Fatalf("unexpected error: %v", err)
				}
				if !strings.Contains(rec.Body.String(), tc.wantSubstr) {
					t.Fatalf("expected SSE error frame containing %q, got %q", tc.wantSubstr, rec.Body.String())
				}
				if strings.Contains(rec.Body.String(), "data: [DONE]") {
					t.Fatalf("aborted stream must not emit [DONE], got %q", rec.Body.String())
				}
				if !gw.cooldowns.IsProviderInCooldown("prov-err", "conn-err", nil) {
					t.Fatal("expected cooldown NOT to be cleared by RecordProviderSuccess on aborted stream")
				}
				if err := writer.Flush(t.Context()); err != nil {
					t.Fatalf("writer.Flush: %v", err)
				}
				var usageCount int
				if err := db.QueryRowContext(t.Context(), `SELECT COUNT(*) FROM usage_history`).Scan(&usageCount); err != nil {
					t.Fatalf("count usage_history: %v", err)
				}
				if usageCount != 0 {
					t.Fatalf("usage_history count = %d, want 0 after aborted stream error", usageCount)
				}
			})
		}
	})
}

func TestAccessSchedule_FixedOffsetAndBifrostAliasRewrite(t *testing.T) {
	t.Run("fixed-offset timezone enforced consistently in access_schedule", func(t *testing.T) {
		fixedNow := time.Date(2026, 12, 27, 10, 0, 0, 0, time.UTC) // Sunday 12:00 in +02:00, 05:00 in -05:00
		inWindow := &store.GatewayAccessSchedule{
			Enabled: true,
			From:    "11:00",
			Until:   "13:00",
			Days:    []int{0},
			TZ:      "+02:00",
		}
		if !isWithinSchedule(inWindow, fixedNow) {
			t.Fatal("expected 12:00 +02:00 to be inside 11:00-13:00 window")
		}
		outWindow := &store.GatewayAccessSchedule{
			Enabled: true,
			From:    "11:00",
			Until:   "13:00",
			Days:    []int{0},
			TZ:      "-05:00",
		}
		if isWithinSchedule(outWindow, fixedNow) {
			t.Fatal("expected 05:00 -05:00 to be outside 11:00-13:00 window")
		}
		noonUTC := time.Date(2026, 12, 27, 12, 0, 0, 0, time.UTC) // Sunday 14:00 in +02:00
		morningOnly := &store.GatewayAccessSchedule{
			Enabled: true,
			From:    "09:00",
			Until:   "10:00",
			Days:    []int{0},
			TZ:      "+02:00",
		}
		if isWithinSchedule(morningOnly, noonUTC) {
			t.Fatal("expected 2026-12-27T12:00:00Z (14:00 +02:00) outside 09:00-10:00 window")
		}
	})

	t.Run("alias-rewritten model bypasses Bifrost sidecar in auto and explicit modes", func(t *testing.T) {
		for _, backendMode := range []string{"auto", "bifrost"} {
			t.Run(backendMode, func(t *testing.T) {
				var bifrostHits, upstreamHits atomic.Int32
				bifrostSrv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
					bifrostHits.Add(1)
					w.WriteHeader(http.StatusOK)
				}))
				defer bifrostSrv.Close()

				db, _ := openGatewayTestDB(t)
				defer db.Close()
				insertNodeWithBaseURL(t, db, "node-alias", "openai-compatible", "nali", "chat", "https://mock.local/v1", "conn-ali", "sk-ali", 1)
				if _, err := db.ExecContext(t.Context(), `
					INSERT INTO key_value (namespace, key, value) VALUES ('modelAliases', 'my-alias', 'nali/gpt-4o')
				`); err != nil {
					t.Fatalf("insert modelAliases: %v", err)
				}

				gw := NewGateway(GatewayDeps{
					DB:                   db,
					Store:                store.NewGatewayStore(db),
					DisableFallbackProxy: true,
					OwnsRateLimiter:      true,
					Bifrost:              NewBifrostClient(BifrostConfig{BaseURL: bifrostSrv.URL, Enabled: true, Backend: backendMode}),
					HTTPClient: &http.Client{Transport: roundTripFunc(func(r *http.Request) (*http.Response, error) {
						upstreamHits.Add(1)
						return jsonHTTPResponse(200, map[string]any{
							"id":      "cmpl-alias",
							"object":  "chat.completion",
							"choices": []any{map[string]any{"index": 0, "message": map[string]any{"role": "assistant", "content": "ok"}, "finish_reason": "stop"}},
						}), nil
					})},
				})
				defer gw.Close()
				defer gw.bifrost.client.CloseIdleConnections()

				req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"my-alias","messages":[{"role":"user","content":"hi"}]}`))
				req.Header.Set("Content-Type", "application/json")
				rec := httptest.NewRecorder()
				NewRouter(gw).ServeHTTP(rec, req)

				if rec.Code != http.StatusOK {
					t.Fatalf("status = %d, want 200 (body: %s)", rec.Code, rec.Body.String())
				}
				if bifrostHits.Load() != 0 {
					t.Fatalf("expected alias-rewritten model to skip Bifrost (%s), got %d hits", backendMode, bifrostHits.Load())
				}
				if upstreamHits.Load() != 1 {
					t.Fatalf("expected 1 upstream hit, got %d", upstreamHits.Load())
				}
			})
		}
	})

	t.Run("SchemaPreparationError returns 400 with zero cooldown and zero failover", func(t *testing.T) {
		var upstreamHits atomic.Int32
		db, _ := openGatewayTestDB(t)
		defer db.Close()
		for _, c := range []struct {
			id, key string
			prio    int
		}{
			{"conn-g1", "sk-g1", 1},
			{"conn-g2", "sk-g2", 2},
		} {
			if _, err := db.ExecContext(t.Context(), `
				INSERT INTO provider_connections (id, provider, auth_type, name, api_key, priority, is_active, created_at, updated_at)
				VALUES (?, 'gemini', 'apikey', ?, ?, ?, 1, '2026-01-01T00:00:00Z', '2026-01-01T00:00:00Z')
			`, c.id, c.id, c.key, c.prio); err != nil {
				t.Fatalf("insert %s: %v", c.id, err)
			}
		}

		gw := NewGateway(GatewayDeps{
			DB:                   db,
			Store:                store.NewGatewayStore(db),
			DisableFallbackProxy: true,
			OwnsRateLimiter:      true,
			HTTPClient: &http.Client{Transport: roundTripFunc(func(r *http.Request) (*http.Response, error) {
				upstreamHits.Add(1)
				return jsonHTTPResponse(200, map[string]any{}), nil
			})},
		})
		defer gw.Close()

		payload := `{"model":"gemini/gemini-2.5-pro","messages":[{"role":"user","content":"hi"}],"response_format":{"type":"json_schema","json_schema":{"schema":{"type":"object","properties":{"x":{"type":"null"}}}}}}`
		req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(payload))
		req.Header.Set("Content-Type", "application/json")
		rec := httptest.NewRecorder()
		NewRouter(gw).ServeHTTP(rec, req)

		if rec.Code != http.StatusBadRequest {
			t.Fatalf("status = %d, want 400 (body: %s)", rec.Code, rec.Body.String())
		}
		if upstreamHits.Load() != 0 {
			t.Fatalf("expected 0 upstream hits, got %d", upstreamHits.Load())
		}
		if gw.cooldowns.IsProviderInCooldown("gemini", "conn-g1", nil) || gw.cooldowns.IsProviderInCooldown("gemini", "conn-g2", nil) {
			t.Fatal("expected zero provider cooldown on SchemaPreparationError")
		}
	})
}

func TestGateway_BlockedModelsBifrostGuardsPIIServiceTierAndGeminiBuffered(t *testing.T) {
	t.Run("EnforceModelPolicy rejects blocked_models patterns", func(t *testing.T) {
		auth := &AuthContext{
			APIKey: &store.GatewayAPIKey{
				ID:            "ak-blk",
				BlockedModels: []string{"openai/gpt-4*", "anthropic/claude-opus"},
			},
		}
		req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", nil)
		if rej := EnforceModelPolicy(req, auth, "openai/gpt-4o", nil); rej == nil || rej.StatusCode != http.StatusForbidden {
			t.Fatalf("expected 403 for blocked glob openai/gpt-4o, got %+v", rej)
		}
		if rej := EnforceModelPolicy(req, auth, "openai/gpt-3.5-turbo", nil); rej != nil {
			t.Fatalf("expected allowed model openai/gpt-3.5-turbo, got %+v", rej)
		}
	})

	t.Run("shouldDelegateChatToFallback honors standalone PII flags and env vars", func(t *testing.T) {
		req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", nil)
		if shouldDelegateChatToFallback(req, nil, nil, &store.GatewaySettings{}) {
			t.Fatal("expected false when PII flags are off")
		}
		if !shouldDelegateChatToFallback(req, nil, nil, &store.GatewaySettings{PIIRedactionEnabled: true}) {
			t.Fatal("expected true when PIIRedactionEnabled is on")
		}
		if !shouldDelegateChatToFallback(req, nil, nil, &store.GatewaySettings{PIIResponseSanitization: true}) {
			t.Fatal("expected true when PIIResponseSanitization is on")
		}
		t.Setenv("PII_REDACTION_ENABLED", "true")
		if !shouldDelegateChatToFallback(req, nil, nil, nil) {
			t.Fatal("expected true when env PII_REDACTION_ENABLED=true")
		}
		t.Setenv("PII_REDACTION_ENABLED", "")
		t.Setenv("PII_RESPONSE_SANITIZATION", "true")
		if !shouldDelegateChatToFallback(req, nil, nil, nil) {
			t.Fatal("expected true when env PII_RESPONSE_SANITIZATION=true")
		}
	})

	t.Run("allowedConnections and custom system prompt skip Bifrost sidecar", func(t *testing.T) {
		for _, tc := range []struct {
			name        string
			allowedConn string
			sysPrompt   string
			body        string
		}{
			{"allowed_connections", `["conn-1"]`, "", `{"model":"ncb/gpt-4o","messages":[{"role":"user","content":"hi"}]}`},
			{"custom_system_prompt", "", "Always be brief.", `{"model":"ncb/gpt-4o","messages":[{"role":"user","content":"hi"}]}`},
			{"prompt_normalized", "", "", `{"model":"ncb/gpt-4o","prompt":"hi"}`},
		} {
			t.Run(tc.name, func(t *testing.T) {
				var bifrostHits, upstreamHits atomic.Int32
				bifrostSrv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
					bifrostHits.Add(1)
					w.WriteHeader(http.StatusOK)
				}))
				defer bifrostSrv.Close()

				db, _ := openGatewayTestDB(t)
				defer db.Close()
				insertNodeWithBaseURL(t, db, "node-cb", "openai-compatible", "ncb", "chat", "https://mock.local/v1", "conn-1", "sk-1", 1)
				if tc.sysPrompt != "" {
					if _, err := db.ExecContext(t.Context(), `
						INSERT INTO key_value (namespace, key, value) VALUES
						('settings', 'customSystemPromptEnabled', 'true'),
						('settings', 'customSystemPrompt', ?)
					`, tc.sysPrompt); err != nil {
						t.Fatalf("insert sysPrompt: %v", err)
					}
				}
				var authHdr string
				if tc.allowedConn != "" {
					addExtendedAPIKeyPolicyColumnsForTest(t, db)
					if _, err := db.ExecContext(t.Context(), `
						INSERT INTO api_keys (id, name, key, key_hash, is_active, allowed_connections, created_at)
						VALUES ('ak-cb', 'CB', 'sk-cb', ?, 1, ?, '2026-01-01T00:00:00Z')
					`, HashAPIKeySHA256("sk-cb"), tc.allowedConn); err != nil {
						t.Fatalf("insert key: %v", err)
					}
					authHdr = "Bearer sk-cb"
				}

				gw := NewGateway(GatewayDeps{
					DB:                   db,
					Store:                store.NewGatewayStore(db),
					DisableFallbackProxy: true,
					OwnsRateLimiter:      true,
					Bifrost:              NewBifrostClient(BifrostConfig{BaseURL: bifrostSrv.URL, Enabled: true, Backend: "bifrost"}),
					HTTPClient: &http.Client{Transport: roundTripFunc(func(r *http.Request) (*http.Response, error) {
						upstreamHits.Add(1)
						return jsonHTTPResponse(200, map[string]any{
							"id":      "ok",
							"object":  "chat.completion",
							"choices": []any{map[string]any{"index": 0, "message": map[string]any{"role": "assistant", "content": "hi"}, "finish_reason": "stop"}},
						}), nil
					})},
				})
				defer gw.Close()
				defer gw.bifrost.client.CloseIdleConnections()

				req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(tc.body))
				req.Header.Set("Content-Type", "application/json")
				if authHdr != "" {
					req.Header.Set("Authorization", authHdr)
				}
				rec := httptest.NewRecorder()
				NewRouter(gw).ServeHTTP(rec, req)

				if rec.Code != http.StatusOK {
					t.Fatalf("status = %d, want 200 (body: %s)", rec.Code, rec.Body.String())
				}
				if bifrostHits.Load() != 0 {
					t.Fatalf("expected 0 Bifrost hits for %s, got %d", tc.name, bifrostHits.Load())
				}
				if upstreamHits.Load() != 1 {
					t.Fatalf("expected 1 upstream hit for %s, got %d", tc.name, upstreamHits.Load())
				}
			})
		}
	})

	t.Run("resolveEffectiveServiceTier prefers upstream then request then standard", func(t *testing.T) {
		reqCtx := &chatRequestContext{body: map[string]any{"service_tier": "priority"}}
		if got := resolveEffectiveServiceTier(map[string]any{"service_tier": "flex"}, reqCtx); got != "flex" {
			t.Fatalf("got %q, want flex", got)
		}
		if got := resolveEffectiveServiceTier(map[string]any{}, reqCtx); got != "priority" {
			t.Fatalf("got %q, want priority", got)
		}
		if got := resolveEffectiveServiceTier(nil, &chatRequestContext{}); got != "standard" {
			t.Fatalf("got %q, want standard", got)
		}
	})

	t.Run("gemini buffered response converts candidates to OpenAI and Claude formats", func(t *testing.T) {
		gemResp := map[string]any{
			"modelVersion": "gemini-2.5-pro",
			"candidates": []any{
				map[string]any{
					"content": map[string]any{
						"parts": []any{
							map[string]any{"text": "thinking...", "thought": true},
							map[string]any{"text": "hello"},
							map[string]any{"functionCall": map[string]any{"name": "prefixed_lookup", "args": map[string]any{"q": "go"}}},
						},
					},
					"finishReason": "STOP",
				},
			},
			"usageMetadata": map[string]any{"promptTokenCount": 10, "candidatesTokenCount": 5, "thoughtsTokenCount": 3},
		}
		oai := translateNonStreamResponseWithToolMap(gemResp, translator.FormatGemini, translator.FormatOpenAI, "gemini-2.5-pro", map[string]string{"prefixed_lookup": "lookup"})
		choices, _ := oai["choices"].([]any)
		if len(choices) != 1 {
			t.Fatalf("expected 1 choice, got %#v", oai)
		}
		c0 := choices[0].(map[string]any)
		if c0["finish_reason"] != "tool_calls" {
			t.Fatalf("finish_reason = %#v, want tool_calls", c0["finish_reason"])
		}
		msg := c0["message"].(map[string]any)
		if msg["content"] != "hello" || msg["reasoning_content"] != "thinking..." {
			t.Fatalf("unexpected msg: %#v", msg)
		}
		tcs := msg["tool_calls"].([]any)
		if tcs[0].(map[string]any)["function"].(map[string]any)["name"] != "lookup" {
			t.Fatalf("expected restored tool name lookup, got %#v", tcs[0])
		}
	})

	t.Run("keepalive disabled when candidate pool contains expiring OAuth connection", func(t *testing.T) {
		db, _ := openGatewayTestDB(t)
		defer db.Close()
		insertNodeWithBaseURL(t, db, "node-oa", "openai-compatible", "noa", "chat", "https://mock.local/v1", "conn-1", "sk-1", 1)
		expSoon := time.Now().UTC().Add(30 * time.Second).Format(time.RFC3339)
		if _, err := db.ExecContext(t.Context(), `
			INSERT INTO provider_connections (id, provider, auth_type, name, access_token, token_expires_at, priority, is_active, created_at, updated_at)
			VALUES ('conn-2', 'node-oa', 'oauth', 'conn-2', 'tok', ?, 2, 1, '2026-01-01T00:00:00Z', '2026-01-01T00:00:00Z')
		`, expSoon); err != nil {
			t.Fatalf("insert oauth conn: %v", err)
		}
		gw := NewGateway(GatewayDeps{DB: db, Store: store.NewGatewayStore(db), DisableFallbackProxy: true, OwnsRateLimiter: true})
		defer gw.Close()
		req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", nil)
		reqCtx := &chatRequestContext{modelStr: "noa/gpt-4o", clientFormat: translator.FormatOpenAI}
		if !gw.mayDelegateOAuthFallback(req, reqCtx) {
			t.Fatal("expected mayDelegateOAuthFallback=true when expiring OAuth connection exists in pool")
		}
	})

	t.Run("in-band upstream SSE error skips RecordProviderSuccess and usage_history", func(t *testing.T) {
		db, _ := openGatewayTestDB(t)
		defer db.Close()
		writer := store.NewGatewayUsageWriter(db, store.WithFlushSize(10), store.WithFlushInterval(time.Hour))
		defer writer.Close()
		gw := NewGateway(GatewayDeps{DB: db, Store: store.NewGatewayStore(db), UsageWriter: writer, DisableFallbackProxy: true, OwnsRateLimiter: true})
		defer gw.Close()
		gw.cooldowns.RecordProviderCooldown("prov-inband", "conn-inband", nil)

		attempt := &upstreamAttempt{
			target: resolvedTarget{providerID: "prov-inband", model: "gpt-4o", format: translator.FormatOpenAI},
			conn:   &store.GatewayProviderConnection{ID: "conn-inband"},
			resp: &http.Response{
				StatusCode: http.StatusOK,
				Header:     http.Header{"Content-Type": []string{"text/event-stream"}},
				Body:       io.NopCloser(strings.NewReader("data: {\"error\":{\"message\":\"upstream boom\"}}\n\ndata: [DONE]\n\n")),
			},
		}
		req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", nil)
		reqCtx := &chatRequestContext{clientFormat: translator.FormatOpenAI, modelStr: "gpt-4o", stream: true, startTime: time.Now()}
		rec := httptest.NewRecorder()
		if err := gw.streamUpstreamAttempt(rec, req, reqCtx, attempt); err != nil {
			t.Fatalf("streamUpstreamAttempt: %v", err)
		}
		if !gw.cooldowns.IsProviderInCooldown("prov-inband", "conn-inband", nil) {
			t.Fatal("expected cooldown NOT cleared on in-band upstream SSE error")
		}
		if err := writer.Flush(t.Context()); err != nil {
			t.Fatalf("writer.Flush: %v", err)
		}
		var usageCount int
		if err := db.QueryRowContext(t.Context(), `SELECT COUNT(*) FROM usage_history`).Scan(&usageCount); err != nil {
			t.Fatalf("count usage_history: %v", err)
		}
		if usageCount != 0 {
			t.Fatalf("usage_history count = %d, want 0 after in-band SSE error", usageCount)
		}
	})

	t.Run("translateSSEToOpenAIText collects native Claude SSE for buffered response", func(t *testing.T) {
		claudeSSE := strings.Join([]string{
			"event: message_start",
			`data: {"type":"message_start","message":{"id":"msg_1","model":"claude-3-5-sonnet","usage":{"input_tokens":7,"output_tokens":0}}}`,
			"",
			"event: content_block_delta",
			`data: {"type":"content_block_delta","index":0,"delta":{"type":"text_delta","text":"hi from claude"}}`,
			"",
			"event: message_delta",
			`data: {"type":"message_delta","delta":{"stop_reason":"end_turn"},"usage":{"output_tokens":3}}`,
			"",
			"event: message_stop",
			`data: {"type":"message_stop"}`,
			"",
		}, "\n")
		oaiSSE, err := translateSSEToOpenAIText([]byte(claudeSSE), translator.FormatClaude, nil)
		if err != nil {
			t.Fatalf("translateSSEToOpenAIText unexpected error: %v", err)
		}
		parsed, err := sse.ParseSSEToOpenAIResponse(oaiSSE, "claude-3-5-sonnet")
		if err != nil || parsed == nil {
			t.Fatalf("ParseSSEToOpenAIResponse failed: err=%v parsed=%#v sse=%q", err, parsed, oaiSSE)
		}
		choices, _ := parsed["choices"].([]any)
		if len(choices) != 1 {
			t.Fatalf("expected 1 choice, got %#v", parsed)
		}
		content, _ := choices[0].(map[string]any)["message"].(map[string]any)["content"].(string)
		if content != "hi from claude" {
			t.Fatalf("content = %q, want %q", content, "hi from claude")
		}
	})

	t.Run("truncated non-OpenAI SSE omits DONE while completed SSE preserves DONE", func(t *testing.T) {
		truncated := "event: content_block_delta\ndata: {\"type\":\"content_block_delta\",\"index\":0,\"delta\":{\"type\":\"text_delta\",\"text\":\"partial\"}}\n\n"
		if out, err := translateSSEToOpenAIText([]byte(truncated), translator.FormatClaude, nil); err != nil || strings.Contains(out, "[DONE]") {
			t.Fatalf("truncated SSE must not emit [DONE] (err=%v): %q", err, out)
		}
		complete := truncated + "event: message_stop\ndata: {\"type\":\"message_stop\"}\n\n"
		if out, err := translateSSEToOpenAIText([]byte(complete), translator.FormatClaude, nil); err != nil || !strings.Contains(out, "data: [DONE]") {
			t.Fatalf("completed SSE must emit [DONE] (err=%v): %q", err, out)
		}
	})

	t.Run("buffered Gemini SSE error frame returns non-200 and skips success/usage/idempotency", func(t *testing.T) {
		db, _ := openGatewayTestDB(t)
		defer db.Close()
		writer := store.NewGatewayUsageWriter(db, store.WithFlushSize(10), store.WithFlushInterval(time.Hour))
		defer writer.Close()
		if _, err := db.ExecContext(t.Context(), `
			INSERT INTO provider_connections (id, provider, auth_type, name, api_key, priority, is_active, created_at, updated_at)
			VALUES ('conn-gerr', 'gemini', 'apikey', 'conn-gerr', 'sk-gerr', 1, 1, '2026-01-01T00:00:00Z', '2026-01-01T00:00:00Z')
		`); err != nil {
			t.Fatalf("insert gemini conn: %v", err)
		}
		gemErrSSE := strings.Join([]string{
			`data: {"candidates":[{"content":{"parts":[{"text":"partial"}]}}]}`,
			"",
			`data: {"error":{"code":503,"message":"overloaded","status":"UNAVAILABLE"}}`,
			"",
		}, "\n")
		gw := NewGateway(GatewayDeps{
			DB:                   db,
			Store:                store.NewGatewayStore(db),
			UsageWriter:          writer,
			DisableFallbackProxy: true,
			OwnsRateLimiter:      true,
			HTTPClient: &http.Client{Transport: roundTripFunc(func(r *http.Request) (*http.Response, error) {
				return &http.Response{
					StatusCode: http.StatusOK,
					Header:     http.Header{"Content-Type": []string{"text/event-stream"}},
					Body:       io.NopCloser(strings.NewReader(gemErrSSE)),
				}, nil
			})},
		})
		defer gw.Close()
		gw.cooldowns.RecordProviderCooldown("gemini", "conn-gerr", nil)
		gw.accountFallback.ClearModelLock("gemini", "conn-gerr", "gemini-2.5-pro")
		req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"gemini/gemini-2.5-pro","messages":[{"role":"user","content":"hi"}]}`))
		reqCtx := &chatRequestContext{
			clientFormat:   translator.FormatOpenAI,
			modelStr:       "gemini/gemini-2.5-pro",
			body:           map[string]any{"model": "gemini/gemini-2.5-pro", "messages": []any{map[string]any{"role": "user", "content": "hi"}}},
			idempotencyKey: "idem-gem-err",
			startTime:      time.Now(),
		}
		// Temporarily clear cooldown only so the attempt executes, then re-record via mock error check below.
		gw.cooldowns.RecordProviderSuccess("gemini", "conn-gerr")
		_, err := gw.dispatchNonStreamBuffered(req, reqCtx)
		if err == nil {
			t.Fatal("expected dispatchNonStreamBuffered to return error on Gemini SSE error frame")
		}
		if _, _, hit := gw.idempotency.Check("idem-gem-err"); hit {
			t.Fatal("must not cache idempotency entry on Gemini SSE error frame")
		}
		if err := writer.Flush(t.Context()); err != nil {
			t.Fatalf("writer.Flush: %v", err)
		}
		var usageCount int
		if err := db.QueryRowContext(t.Context(), `SELECT COUNT(*) FROM usage_history`).Scan(&usageCount); err != nil {
			t.Fatalf("count usage_history: %v", err)
		}
		if usageCount != 0 {
			t.Fatalf("usage_history count = %d, want 0", usageCount)
		}
	})

	t.Run("buffered Claude SSE exceeding retained budget maps to HTTP 502", func(t *testing.T) {
		t.Setenv("OMNIROUTE_MAX_STREAM_RETAINED_BYTES", "16")
		db, _ := openGatewayTestDB(t)
		defer db.Close()
		insertNodeWithBaseURL(t, db, "node-cl-buf", "anthropic-compatible", "nclb", "chat", "https://mock.local/v1", "conn-clb", "sk-clb", 1)
		bigArg := strings.Repeat("a", 64)
		claudeSSE := strings.Join([]string{
			"event: message_start",
			`data: {"type":"message_start","message":{"id":"msg_b","model":"claude-3-5-sonnet","usage":{"input_tokens":5,"output_tokens":0}}}`,
			"",
			"event: content_block_start",
			`data: {"type":"content_block_start","index":0,"content_block":{"type":"tool_use","id":"tu_1","name":"big_tool","input":{}}}`,
			"",
			"event: content_block_delta",
			fmt.Sprintf(`data: {"type":"content_block_delta","index":0,"delta":{"type":"input_json_delta","partial_json":"{\"x\":\"%s\"}"}}`, bigArg),
			"",
			"event: message_stop",
			`data: {"type":"message_stop"}`,
			"",
		}, "\n")
		gw := NewGateway(GatewayDeps{
			DB:                   db,
			Store:                store.NewGatewayStore(db),
			DisableFallbackProxy: true,
			OwnsRateLimiter:      true,
			HTTPClient: &http.Client{Transport: roundTripFunc(func(r *http.Request) (*http.Response, error) {
				return &http.Response{
					StatusCode: http.StatusOK,
					Header:     http.Header{"Content-Type": []string{"text/event-stream"}},
					Body:       io.NopCloser(strings.NewReader(claudeSSE)),
				}, nil
			})},
		})
		defer gw.Close()
		req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"nclb/claude-3-5-sonnet","messages":[{"role":"user","content":"hi"}]}`))
		reqCtx := &chatRequestContext{
			clientFormat: translator.FormatOpenAI,
			modelStr:     "nclb/claude-3-5-sonnet",
			body:         map[string]any{"model": "nclb/claude-3-5-sonnet", "messages": []any{map[string]any{"role": "user", "content": "hi"}}},
			startTime:    time.Now(),
		}
		_, err := gw.dispatchNonStreamBuffered(req, reqCtx)
		dErr, ok := errors.AsType[*httpDispatchError](err)
		if !ok || dErr.statusCode != http.StatusBadGateway {
			t.Fatalf("expected HTTP 502 httpDispatchError on ErrRetainedBudgetExceeded, got %T (%v)", err, err)
		}
	})

	t.Run("SSO-enabled JWT primary bearer delegates before secondary static key and under REQUIRE_API_KEY=true", func(t *testing.T) {
		db, _ := openGatewayTestDB(t)
		defer db.Close()
		addExtendedAPIKeyPolicyColumnsForTest(t, db)
		if _, err := db.ExecContext(t.Context(), `
			INSERT INTO api_keys (id, name, key, key_hash, is_active, created_at)
			VALUES ('ak-sec', 'Secondary', 'sk-sec', ?, 1, '2026-01-01T00:00:00Z')
		`, HashAPIKeySHA256("sk-sec")); err != nil {
			t.Fatalf("insert key: %v", err)
		}
		auth := NewGatewayAuth(store.NewGatewayStore(db), nil)
		reqTrue := true
		settings := &store.GatewaySettings{
			RequireAPIKey: &reqTrue,
			RawSettings:   map[string]any{"oidcInferenceEnabled": true},
		}

		// Primary JWT + valid secondary static key must still delegate to TS SSO.
		reqBoth := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", nil)
		reqBoth.Header.Set("Authorization", "Bearer eyJhbGciOi.eyJzdWIiOi.c2ln")
		reqBoth.Header.Set("x-api-key", "sk-sec")
		ctxBoth, rejBoth := auth.Authenticate(reqBoth, settings)
		if rejBoth != nil || ctxBoth == nil || !ctxBoth.DelegateFallback || ctxBoth.AuthKind != "sso_candidate" {
			t.Fatalf("expected sso_candidate delegation with secondary static key, got ctx=%+v rej=%+v", ctxBoth, rejBoth)
		}

		// SSO-only JWT under REQUIRE_API_KEY=true must delegate instead of returning 401.
		reqOnly := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", nil)
		reqOnly.Header.Set("Authorization", "Bearer eyJhbGciOi.eyJzdWIiOi.c2ln")
		ctxOnly, rejOnly := auth.Authenticate(reqOnly, settings)
		if rejOnly != nil || ctxOnly == nil || !ctxOnly.DelegateFallback || ctxOnly.AuthKind != "sso_candidate" {
			t.Fatalf("expected sso_candidate delegation under REQUIRE_API_KEY=true, got ctx=%+v rej=%+v", ctxOnly, rejOnly)
		}
	})

	t.Run("mayDelegateOAuthFallback caches resolved targets to avoid double round-robin advance", func(t *testing.T) {
		db, _ := openGatewayTestDB(t)
		defer db.Close()
		insertNodeWithBaseURL(t, db, "node-rr1", "openai-compatible", "nrr1", "chat", "https://mock.local/v1", "conn-r1", "sk-r1", 1)
		insertNodeWithBaseURL(t, db, "node-rr2", "openai-compatible", "nrr2", "chat", "https://mock.local/v1", "conn-r2", "sk-r2", 1)
		gw := NewGateway(GatewayDeps{DB: db, Store: store.NewGatewayStore(db), DisableFallbackProxy: true, OwnsRateLimiter: true})
		defer gw.Close()

		combo := &store.GatewayCombo{
			Name:     "rr-preflight",
			Strategy: "round-robin",
			Models:   []store.GatewayComboStep{{Model: "nrr1/gpt-4o"}, {Model: "nrr2/gpt-4o"}},
		}
		req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", nil)
		reqCtx := &chatRequestContext{modelStr: "rr-preflight", combo: combo, clientFormat: translator.FormatOpenAI}
		_ = gw.mayDelegateOAuthFallback(req, reqCtx)
		if !reqCtx.hasPreflightTargets || len(reqCtx.preflightTargets) != 2 {
			t.Fatalf("expected cached preflight targets, got has=%v len=%d", reqCtx.hasPreflightTargets, len(reqCtx.preflightTargets))
		}
		first := reqCtx.preflightTargets[0].providerID
		// Subsequent executeWithFailover must reuse cached targets without advancing rrIndex again.
		reqCtx2 := &chatRequestContext{modelStr: "rr-preflight", combo: combo, clientFormat: translator.FormatOpenAI}
		_ = gw.mayDelegateOAuthFallback(req, reqCtx2)
		if reqCtx2.preflightTargets[0].providerID == first {
			t.Fatalf("expected second sequential request to rotate past %q", first)
		}
	})

	t.Run("X-OmniRoute-No-Log skips Bifrost sidecar", func(t *testing.T) {
		var bifrostHits, upstreamHits atomic.Int32
		bifrostSrv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			bifrostHits.Add(1)
			w.WriteHeader(http.StatusOK)
		}))
		defer bifrostSrv.Close()

		db, _ := openGatewayTestDB(t)
		defer db.Close()
		insertNodeWithBaseURL(t, db, "node-nl", "openai-compatible", "nnl", "chat", "https://mock.local/v1", "conn-nl", "sk-nl", 1)
		gw := NewGateway(GatewayDeps{
			DB:                   db,
			Store:                store.NewGatewayStore(db),
			DisableFallbackProxy: true,
			OwnsRateLimiter:      true,
			Bifrost:              NewBifrostClient(BifrostConfig{BaseURL: bifrostSrv.URL, Enabled: true, Backend: "bifrost"}),
			HTTPClient: &http.Client{Transport: roundTripFunc(func(r *http.Request) (*http.Response, error) {
				upstreamHits.Add(1)
				return jsonHTTPResponse(200, map[string]any{
					"id":      "ok",
					"object":  "chat.completion",
					"choices": []any{map[string]any{"index": 0, "message": map[string]any{"role": "assistant", "content": "ok"}, "finish_reason": "stop"}},
				}), nil
			})},
		})
		defer gw.Close()
		defer gw.bifrost.client.CloseIdleConnections()

		req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"nnl/gpt-4o","messages":[{"role":"user","content":"hi"}]}`))
		req.Header.Set("Content-Type", "application/json")
		req.Header.Set(HeaderNoLog, "true")
		rec := httptest.NewRecorder()
		NewRouter(gw).ServeHTTP(rec, req)

		if rec.Code != http.StatusOK {
			t.Fatalf("status = %d, want 200 (body: %s)", rec.Code, rec.Body.String())
		}
		if bifrostHits.Load() != 0 {
			t.Fatalf("expected X-OmniRoute-No-Log request to skip Bifrost, got %d hits", bifrostHits.Load())
		}
		if upstreamHits.Load() != 1 {
			t.Fatalf("expected 1 upstream hit, got %d", upstreamHits.Load())
		}
	})
}

package gateway

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"net/http/httptest"
	"strings"
	"sync/atomic"
	"testing"

	"go.uber.org/goleak"

	"omniroute/internal/resilience"
	"omniroute/internal/store"
	"omniroute/internal/translator"
)

func TestRegression_BuildErrorBody_SanitizesLongUpstreamDetailsString(t *testing.T) {
	secretPrefix := "Bearer tok_abc123 x-api-key: sk-1234567890abcdef https://user:secret@host/path?api_key=abc&key=def "
	longDetail := secretPrefix + strings.Repeat("Z", 4200)

	body := BuildErrorBody(500, "Upstream failure", map[string]any{
		"detail": longDetail,
	}, nil)

	got, _ := body.UpstreamDetails["detail"].(string)
	for _, forbidden := range []string{"tok_abc123", "sk-1234567890abcdef", "user:secret", "api_key=abc", "key=def"} {
		if strings.Contains(got, forbidden) {
			t.Fatalf("UpstreamDetails leaked %q when string exceeded 4096 bytes: %q", forbidden, got[:min(200, len(got))])
		}
	}
}

func TestRegression_ErrorResponseWithComboDiagnostics_NilDiagnosticsSlicesNotNull(t *testing.T) {
	resp := ErrorResponseWithComboDiagnostics(503, "All providers exhausted", nil, nil)
	defer resp.Body.Close()

	raw, err := io.ReadAll(resp.Body)
	if err != nil {
		t.Fatalf("read response body: %v", err)
	}

	var decoded map[string]any
	if err := json.Unmarshal(raw, &decoded); err != nil {
		t.Fatalf("decode response JSON: %v", err)
	}
	diag, ok := decoded["diagnostics"].(map[string]any)
	if !ok {
		t.Fatalf("expected diagnostics object, got %T", decoded["diagnostics"])
	}
	if _, isSlice := diag["excluded"].([]any); !isSlice {
		t.Fatalf("diagnostics.excluded should serialize as [], got %#v (raw=%s)", diag["excluded"], string(raw))
	}
	if _, isSlice := diag["attemptOrder"].([]any); !isSlice {
		t.Fatalf("diagnostics.attemptOrder should serialize as [], got %#v (raw=%s)", diag["attemptOrder"], string(raw))
	}
}

func TestRegression_TranslateNonStreamResponse_ClaudeEmptyContentIsArrayNotNull(t *testing.T) {
	openAIEmpty := map[string]any{
		"id":      "chatcmpl-empty",
		"model":   "claude-3-5-sonnet",
		"choices": []any{map[string]any{"index": 0, "message": map[string]any{"role": "assistant", "content": ""}, "finish_reason": "stop"}},
		"usage":   map[string]any{"prompt_tokens": 5, "completion_tokens": 0},
	}

	out := translateNonStreamResponse(openAIEmpty, translator.FormatOpenAI, translator.FormatClaude, "claude-3-5-sonnet")
	encoded, err := json.Marshal(out)
	if err != nil {
		t.Fatalf("marshal translated response: %v", err)
	}

	var decoded map[string]any
	if err := json.Unmarshal(encoded, &decoded); err != nil {
		t.Fatalf("unmarshal translated response: %v", err)
	}
	if _, isSlice := decoded["content"].([]any); !isSlice {
		t.Fatalf("Claude response content should serialize as [], got %#v (raw=%s)", decoded["content"], string(encoded))
	}
}

func TestTranslateNonStreamResponse_FromOpenAIResponses(t *testing.T) {
	defer goleak.VerifyNone(t)

	responsesBody := map[string]any{
		"id":         "resp_123",
		"object":     "response",
		"created_at": float64(1700000100),
		"model":      "gpt-5",
		"status":     "completed",
		"output": []any{
			map[string]any{
				"type": "reasoning",
				"summary": []any{
					map[string]any{"type": "summary_text", "text": "Checking forecast."},
				},
			},
			map[string]any{
				"type": "message",
				"role": "assistant",
				"content": []any{
					map[string]any{"type": "output_text", "text": "One moment."},
				},
			},
			map[string]any{
				"type":      "function_call",
				"call_id":   "call_99",
				"name":      "get_weather",
				"arguments": `{"city":"NYC"}`,
			},
		},
		"usage": map[string]any{
			"input_tokens":  float64(14),
			"output_tokens": float64(9),
			"total_tokens":  float64(23),
		},
	}

	t.Run("to OpenAI chat completions includes choices, reasoning, tool_calls, and usage", func(t *testing.T) {
		out := translateNonStreamResponse(responsesBody, translator.FormatOpenAIResponses, translator.FormatOpenAI, "gpt-5")
		choices, ok := out["choices"].([]any)
		if !ok || len(choices) != 1 {
			t.Fatalf("expected 1 choice in OpenAI output, got %#v", out)
		}
		c0 := choices[0].(map[string]any)
		if c0["finish_reason"] != "tool_calls" {
			t.Fatalf("finish_reason = %v, want tool_calls", c0["finish_reason"])
		}
		msg := c0["message"].(map[string]any)
		if msg["content"] != "One moment." || msg["reasoning_content"] != "Checking forecast." {
			t.Fatalf("unexpected message fields: %#v", msg)
		}
		tcs, ok := msg["tool_calls"].([]any)
		if !ok || len(tcs) != 1 {
			t.Fatalf("expected 1 tool_call, got %#v", msg["tool_calls"])
		}
		usage := out["usage"].(map[string]any)
		if intFromAny(usage["prompt_tokens"]) != 14 || intFromAny(usage["completion_tokens"]) != 9 {
			t.Fatalf("unexpected usage: %#v", usage)
		}
	})

	t.Run("to Claude messages produces non-empty thinking, text, tool_use, and stop_reason", func(t *testing.T) {
		out := translateNonStreamResponse(responsesBody, translator.FormatOpenAIResponses, translator.FormatClaude, "gpt-5")
		content, ok := out["content"].([]any)
		if !ok || len(content) != 3 {
			t.Fatalf("expected 3 Claude content blocks (thinking, text, tool_use), got %#v", out)
		}
		if out["stop_reason"] != "tool_use" {
			t.Fatalf("stop_reason = %v, want tool_use", out["stop_reason"])
		}
		raw, _ := json.Marshal(content)
		for _, want := range []string{`"type":"thinking"`, `"Checking forecast."`, `"type":"text"`, `"One moment."`, `"type":"tool_use"`, `"id":"call_99"`, `"name":"get_weather"`, `"city":"NYC"`} {
			if !strings.Contains(string(raw), want) {
				t.Fatalf("Claude content missing %s: %s", want, string(raw))
			}
		}
		usage := out["usage"].(map[string]any)
		if intFromAny(usage["input_tokens"]) != 14 || intFromAny(usage["output_tokens"]) != 9 {
			t.Fatalf("unexpected Claude usage: %#v", usage)
		}
	})

	t.Run("incomplete status without tools maps to length / max_tokens", func(t *testing.T) {
		incBody := map[string]any{
			"id":     "resp_inc",
			"model":  "gpt-5",
			"status": "incomplete",
			"output": []any{
				map[string]any{
					"type":    "message",
					"content": []any{map[string]any{"type": "output_text", "text": "Partial"}},
				},
			},
		}
		oai := translateNonStreamResponse(incBody, translator.FormatOpenAIResponses, translator.FormatOpenAI, "gpt-5")
		if oai["choices"].([]any)[0].(map[string]any)["finish_reason"] != "length" {
			t.Fatalf("expected OpenAI finish_reason=length, got %#v", oai)
		}
		cl := translateNonStreamResponse(incBody, translator.FormatOpenAIResponses, translator.FormatClaude, "gpt-5")
		if cl["stop_reason"] != "max_tokens" {
			t.Fatalf("expected Claude stop_reason=max_tokens, got %#v", cl)
		}
	})
}

func TestProbe_JSONZeroValuesPreservedAndComputeRequestHashDeterministic(t *testing.T) {
	defer goleak.VerifyNone(t)

	// 1. Translator request preserves 0 / false wire values.
	for _, targetFmt := range []string{translator.FormatClaude, translator.FormatGemini, translator.FormatOpenAIResponses} {
		out, err := translator.TranslateRequest(translator.FormatOpenAI, targetFmt, "gpt-4o", map[string]any{
			"model":       "gpt-4o",
			"temperature": float64(0),
			"top_p":       float64(0),
			"max_tokens":  float64(1),
			"stream":      false,
			"messages":    []any{map[string]any{"role": "user", "content": "hi"}},
		}, false, map[string]any{})
		if err != nil {
			t.Fatalf("TranslateRequest(openai->%s) error: %v", targetFmt, err)
		}
		raw, err := json.Marshal(out)
		if err != nil {
			t.Fatalf("marshal translated request: %v", err)
		}
		var roundtrip map[string]any
		_ = json.Unmarshal(raw, &roundtrip)
		if targetFmt == translator.FormatGemini {
			gc := roundtrip["generationConfig"].(map[string]any)
			if v, ok := gc["temperature"]; !ok || v != float64(0) {
				t.Errorf("gemini temperature=0 dropped or altered: %v (ok=%v)", v, ok)
			}
			if v, ok := gc["topP"]; !ok || v != float64(0) {
				t.Errorf("gemini topP=0 dropped or altered: %v (ok=%v)", v, ok)
			}
		} else {
			if v, ok := roundtrip["stream"]; !ok || v != false {
				t.Errorf("%s stream=false dropped or altered: %v (ok=%v)", targetFmt, v, ok)
			}
			if v, ok := roundtrip["temperature"]; !ok || v != float64(0) {
				t.Errorf("%s temperature=0 dropped or altered: %v (ok=%v)", targetFmt, v, ok)
			}
			if targetFmt != translator.FormatClaude {
				if v, ok := roundtrip["top_p"]; !ok || v != float64(0) {
					t.Errorf("%s top_p=0 dropped or altered: %v (ok=%v)", targetFmt, v, ok)
				}
			}
		}
	}

	// Claude preserves top_p=0 when temperature is omitted (Anthropic rejects both together).
	claudeTopP, err := translator.TranslateRequest(translator.FormatOpenAI, translator.FormatClaude, "claude-3-5-sonnet", map[string]any{
		"model":      "claude-3-5-sonnet",
		"top_p":      float64(0),
		"max_tokens": float64(1),
		"messages":   []any{map[string]any{"role": "user", "content": "hi"}},
	}, false, map[string]any{})
	if err != nil {
		t.Fatalf("TranslateRequest(openai->claude top_p=0) error: %v", err)
	}
	if v, ok := claudeTopP["top_p"]; !ok || v != float64(0) {
		t.Errorf("claude top_p=0 (without temperature) dropped or altered: %v (ok=%v)", v, ok)
	}

	// 2. ComputeRequestHash is deterministic across key permutations and distinguishes temperature=0 from omitted.
	h1, err := resilience.ComputeRequestHash([]byte(`{"temperature":0,"model":"m","messages":[{"content":"hi","role":"user"}]}`), "t1")
	if err != nil {
		t.Fatal(err)
	}
	h2, err := resilience.ComputeRequestHash([]byte(`{"messages":[{"role":"user","content":"hi"}],"model":"m","temperature":0}`), "t1")
	if err != nil {
		t.Fatal(err)
	}
	if h1 != h2 {
		t.Fatalf("ComputeRequestHash not deterministic across key ordering: %s vs %s", h1, h2)
	}
	hDefault, err := resilience.ComputeRequestHash([]byte(`{"model":"m","messages":[{"role":"user","content":"hi"}]}`), "t1")
	if err != nil {
		t.Fatal(err)
	}
	if h1 == hDefault {
		t.Fatalf("ComputeRequestHash conflated temperature=0 with default temperature=1.0: %s", h1)
	}
}

func TestProbe_StreamResetAndClientDisconnectDoNotMarkSuccessOrLeak(t *testing.T) {
	defer goleak.VerifyNone(t)

	t.Run("non-EOF upstream reset does not mark cooldown success or clear model lock", func(t *testing.T) {
		pr, pw := io.Pipe()
		var gw *Gateway
		var db *store.DB
		gw, db = newTestGateway(t, func(r *http.Request) (*http.Response, error) {
			gw.accountFallback.RecordModelLockoutFailure("node-reset", "conn-reset", "m1", "rate_limit_exceeded", 429, 30_000, nil, nil)
			gw.cooldowns.RecordProviderCooldown("node-reset", "conn-reset", nil)
			return &http.Response{
				StatusCode: http.StatusOK,
				Header:     http.Header{"Content-Type": []string{"text/event-stream"}},
				Body:       pr,
			}, nil
		}, nil)
		defer gw.Close()

		insertTestNodeAndConn(t, db, "node-reset", "nr", "chat", "conn-reset", "sk-reset")

		done := make(chan struct{})
		go func() {
			defer close(done)
			req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"nr/m1","stream":true,"messages":[{"role":"user","content":"hi"}]}`))
			req.Header.Set("Content-Type", "application/json")
			rec := httptest.NewRecorder()
			NewRouter(gw).ServeHTTP(rec, req)
		}()

		_, _ = pw.Write([]byte("data: {\"id\":\"1\",\"choices\":[{\"index\":0,\"delta\":{\"content\":\"part\"}}]}\n\n"))
		_ = pw.CloseWithError(errors.New("upstream TCP reset"))
		<-done

		if !gw.accountFallback.IsModelLocked("node-reset", "conn-reset", "m1") {
			t.Fatal("model lock was unexpectedly cleared after non-EOF upstream reset")
		}
		if !gw.cooldowns.IsProviderInCooldown("node-reset", "conn-reset", nil) {
			t.Fatal("provider cooldown was unexpectedly cleared after non-EOF upstream reset")
		}
	})

	t.Run("client disconnect aborts stream without marking success or leaking", func(t *testing.T) {
		pr, pw := io.Pipe()
		defer pw.Close()

		var gw *Gateway
		var db *store.DB
		gw, db = newTestGateway(t, func(r *http.Request) (*http.Response, error) {
			gw.accountFallback.RecordModelLockoutFailure("node-dc", "conn-dc", "m1", "rate_limit_exceeded", 429, 30_000, nil, nil)
			return &http.Response{
				StatusCode: http.StatusOK,
				Header:     http.Header{"Content-Type": []string{"text/event-stream"}},
				Body:       pr,
			}, nil
		}, nil)
		defer gw.Close()

		insertTestNodeAndConn(t, db, "node-dc", "ndc", "chat", "conn-dc", "sk-dc")

		ctx, cancel := context.WithCancel(t.Context())
		defer cancel()

		done := make(chan struct{})
		go func() {
			defer close(done)
			req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"ndc/m1","stream":true,"messages":[{"role":"user","content":"hi"}]}`)).WithContext(ctx)
			req.Header.Set("Content-Type", "application/json")
			rec := httptest.NewRecorder()
			NewRouter(gw).ServeHTTP(rec, req)
		}()

		_, _ = pw.Write([]byte("data: {\"id\":\"1\",\"choices\":[{\"index\":0,\"delta\":{\"content\":\"chunk1\"}}]}\n\n"))
		cancel()
		<-done

		if !gw.accountFallback.IsModelLocked("node-dc", "conn-dc", "m1") {
			t.Fatal("model lock was unexpectedly cleared after client disconnect")
		}
	})

	t.Run("oversized >1MiB upstream error body drains boundedly and redacts secrets", func(t *testing.T) {
		oversizedMsg := "https://user:secret@host/path?api_key=abc&key=def x-api-key: sk-1234567890abcdef Bearer tok_xyz " + strings.Repeat("A", (1<<20)+1024)
		bodyBytes, _ := json.Marshal(map[string]any{"error": map[string]any{"message": oversizedMsg}})

		gw, db := newTestGateway(t, func(r *http.Request) (*http.Response, error) {
			return &http.Response{
				StatusCode: http.StatusBadGateway,
				Header:     http.Header{"Content-Type": []string{"application/json"}},
				Body:       io.NopCloser(bytes.NewReader(bodyBytes)),
			}, nil
		}, nil)
		defer gw.Close()

		insertTestNodeAndConn(t, db, "node-bigerr", "nbe", "chat", "conn-bigerr", "sk-bigerr")

		req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"nbe/m1","stream":false,"messages":[{"role":"user","content":"hi"}]}`))
		req.Header.Set("Content-Type", "application/json")
		rec := httptest.NewRecorder()
		NewRouter(gw).ServeHTTP(rec, req)

		if rec.Code != http.StatusBadGateway {
			t.Fatalf("status = %d, want 502", rec.Code)
		}
		respStr := rec.Body.String()
		for _, forbidden := range []string{"user:secret", "api_key=abc", "key=def", "sk-1234567890abcdef", "tok_xyz"} {
			if strings.Contains(respStr, forbidden) {
				t.Fatalf("error response leaked %q: %s", forbidden, respStr)
			}
		}
	})
}

func TestGateway_ClaudeToolNameMapStrippedAndRestored(t *testing.T) {
	defer goleak.VerifyNone(t)

	insertClaudeNode := func(t *testing.T, db *store.DB) {
		t.Helper()
		const ts = "2026-01-01T00:00:00Z"
		if _, err := db.ExecContext(t.Context(), `
			INSERT INTO provider_nodes (id, type, name, prefix, api_type, base_url, created_at, updated_at)
			VALUES ('node-cl-tools', 'anthropic-compatible', 'node-cl-tools', 'clt', 'messages', 'https://mock.local/v1', ?, ?)
		`, ts, ts); err != nil {
			t.Fatalf("insert provider_node: %v", err)
		}
		if _, err := db.ExecContext(t.Context(), `
			INSERT INTO provider_connections (id, provider, auth_type, name, is_active, api_key, provider_specific_data, created_at, updated_at)
			VALUES ('conn-cl-tools', 'node-cl-tools', 'apikey', 'conn-cl-tools', 1, 'sk-cl-tools', '{}', ?, ?)
		`, ts, ts); err != nil {
			t.Fatalf("insert provider_connection: %v", err)
		}
	}

	reqBody := `{"model":"clt/claude-sonnet-4-5","messages":[{"role":"user","content":"call lookup"}],"tools":[{"type":"function","function":{"name":"lookup","parameters":{"type":"object","properties":{}}}}]}`

	t.Run("non-stream strips _toolNameMap upstream and restores lookup", func(t *testing.T) {
		var captured map[string]any
		gw, db := newTestGateway(t, func(r *http.Request) (*http.Response, error) {
			raw, _ := io.ReadAll(r.Body)
			_ = json.Unmarshal(raw, &captured)
			body := `{"id":"msg_1","type":"message","role":"assistant","model":"claude-sonnet-4-5","content":[{"type":"tool_use","id":"toolu_1","name":"proxy_lookup","input":{"q":"hi"}}],"stop_reason":"tool_use","usage":{"input_tokens":5,"output_tokens":3}}`
			return &http.Response{
				StatusCode: http.StatusOK,
				Header:     http.Header{"Content-Type": []string{"application/json"}},
				Body:       io.NopCloser(strings.NewReader(body)),
			}, nil
		}, nil)
		defer gw.Close()
		insertClaudeNode(t, db)

		req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(reqBody))
		req.Header.Set("Content-Type", "application/json")
		rec := httptest.NewRecorder()
		NewRouter(gw).ServeHTTP(rec, req)

		if rec.Code != http.StatusOK {
			t.Fatalf("status = %d, want 200 (body=%s)", rec.Code, rec.Body.String())
		}
		if _, leaked := captured["_toolNameMap"]; leaked {
			t.Fatalf("_toolNameMap leaked into upstream payload: %#v", captured)
		}
		tools, _ := captured["tools"].([]any)
		if len(tools) != 1 || tools[0].(map[string]any)["name"] != "proxy_lookup" {
			t.Fatalf("expected upstream prefixed tool proxy_lookup, got %#v", captured["tools"])
		}

		var out map[string]any
		if err := json.Unmarshal(rec.Body.Bytes(), &out); err != nil {
			t.Fatalf("unmarshal response: %v", err)
		}
		msg := out["choices"].([]any)[0].(map[string]any)["message"].(map[string]any)
		tcs := msg["tool_calls"].([]any)
		fn := tcs[0].(map[string]any)["function"].(map[string]any)
		if fn["name"] != "lookup" {
			t.Fatalf("non-stream tool name = %#v, want %q", fn["name"], "lookup")
		}
	})

	t.Run("stream strips _toolNameMap upstream and restores lookup", func(t *testing.T) {
		var captured map[string]any
		gw, db := newTestGateway(t, func(r *http.Request) (*http.Response, error) {
			raw, _ := io.ReadAll(r.Body)
			_ = json.Unmarshal(raw, &captured)
			sseBody := strings.Join([]string{
				"event: message_start",
				`data: {"type":"message_start","message":{"id":"msg_1","model":"claude-sonnet-4-5","usage":{"input_tokens":5,"output_tokens":0}}}`,
				"",
				"event: content_block_start",
				`data: {"type":"content_block_start","index":0,"content_block":{"type":"tool_use","id":"toolu_1","name":"proxy_lookup"}}`,
				"",
				"event: content_block_delta",
				`data: {"type":"content_block_delta","index":0,"delta":{"type":"input_json_delta","partial_json":"{\"q\":\"hi\"}"}}`,
				"",
				"event: message_delta",
				`data: {"type":"message_delta","delta":{"stop_reason":"tool_use"},"usage":{"output_tokens":3}}`,
				"",
				"event: message_stop",
				`data: {"type":"message_stop"}`,
				"",
			}, "\n")
			return &http.Response{
				StatusCode: http.StatusOK,
				Header:     http.Header{"Content-Type": []string{"text/event-stream"}},
				Body:       io.NopCloser(strings.NewReader(sseBody)),
			}, nil
		}, nil)
		defer gw.Close()
		insertClaudeNode(t, db)

		streamBody := `{"model":"clt/claude-sonnet-4-5","stream":true,"messages":[{"role":"user","content":"call lookup"}],"tools":[{"type":"function","function":{"name":"lookup","parameters":{"type":"object","properties":{}}}}]}`
		req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(streamBody))
		req.Header.Set("Content-Type", "application/json")
		rec := httptest.NewRecorder()
		NewRouter(gw).ServeHTTP(rec, req)

		if rec.Code != http.StatusOK {
			t.Fatalf("status = %d, want 200 (body=%s)", rec.Code, rec.Body.String())
		}
		if _, leaked := captured["_toolNameMap"]; leaked {
			t.Fatalf("_toolNameMap leaked into upstream payload: %#v", captured)
		}
		if !strings.Contains(rec.Body.String(), `"name":"lookup"`) {
			t.Fatalf("expected restored tool name lookup in stream, got:\n%s", rec.Body.String())
		}
		if strings.Contains(rec.Body.String(), `"name":"proxy_lookup"`) {
			t.Fatalf("prefixed tool name proxy_lookup leaked in stream:\n%s", rec.Body.String())
		}
	})
}

type trackingCloseReader struct {
	io.Reader
	closed atomic.Bool
}

func (r *trackingCloseReader) Close() error {
	r.closed.Store(true)
	return nil
}

func TestGateway_StreamRetainedBudgetExceededClosesUpstream(t *testing.T) {
	defer goleak.VerifyNone(t)
	t.Setenv("OMNIROUTE_MAX_STREAM_RETAINED_BYTES", "10")

	sseBody := strings.Join([]string{
		"event: message_start",
		`data: {"type":"message_start","message":{"id":"msg_1","model":"claude-sonnet-4-5"}}`,
		"",
		"event: content_block_start",
		`data: {"type":"content_block_start","index":0,"content_block":{"type":"tool_use","id":"toolu_1","name":"lookup"}}`,
		"",
		"event: content_block_delta",
		`data: {"type":"content_block_delta","index":0,"delta":{"type":"input_json_delta","partial_json":"123456"}}`,
		"",
		"event: content_block_delta",
		`data: {"type":"content_block_delta","index":0,"delta":{"type":"input_json_delta","partial_json":"78901"}}`,
		"",
		"event: content_block_delta",
		`data: {"type":"content_block_delta","index":0,"delta":{"type":"text_delta","text":"SHOULD_NOT_EMIT"}}`,
		"",
		"event: message_stop",
		`data: {"type":"message_stop"}`,
		"",
	}, "\n")

	body := &trackingCloseReader{Reader: strings.NewReader(sseBody)}
	gw, db := newTestGateway(t, func(r *http.Request) (*http.Response, error) {
		return &http.Response{
			StatusCode: http.StatusOK,
			Header:     http.Header{"Content-Type": []string{"text/event-stream"}},
			Body:       body,
		}, nil
	}, nil)
	defer gw.Close()

	const ts = "2026-01-01T00:00:00Z"
	if _, err := db.ExecContext(t.Context(), `
		INSERT INTO provider_nodes (id, type, name, prefix, api_type, base_url, created_at, updated_at)
		VALUES ('node-rb', 'anthropic-compatible', 'node-rb', 'clrb', 'messages', 'https://mock.local/v1', ?, ?)
	`, ts, ts); err != nil {
		t.Fatalf("insert provider_node: %v", err)
	}
	if _, err := db.ExecContext(t.Context(), `
		INSERT INTO provider_connections (id, provider, auth_type, name, is_active, api_key, provider_specific_data, created_at, updated_at)
		VALUES ('conn-rb', 'node-rb', 'apikey', 'conn-rb', 1, 'sk-rb', '{}', ?, ?)
	`, ts, ts); err != nil {
		t.Fatalf("insert provider_connection: %v", err)
	}

	req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"clrb/claude-sonnet-4-5","stream":true,"messages":[{"role":"user","content":"hi"}]}`))
	req.Header.Set("Content-Type", "application/json")
	rec := httptest.NewRecorder()
	NewRouter(gw).ServeHTTP(rec, req)

	if !body.closed.Load() {
		t.Fatal("expected upstream response body to be closed on retained budget exhaustion")
	}
	out := rec.Body.String()
	if !strings.Contains(out, "Upstream stream exceeded the retained size limit") {
		t.Fatalf("expected retained budget error event in stream, got:\n%s", out)
	}
	if strings.Contains(out, "SHOULD_NOT_EMIT") {
		t.Fatalf("stream continued emitting after retained budget exceeded:\n%s", out)
	}
}

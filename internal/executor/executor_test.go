package executor

import (
	"bytes"
	"compress/gzip"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"

	"go.uber.org/goleak"
)

func TestExecuteBuildsJSONRequestAndFiltersClientHeaders(t *testing.T) {
	defer goleak.VerifyNone(t)
	defer func() {
		if sharedClient != nil {
			sharedClient.CloseIdleConnections()
		}
	}()

	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Path != "/v1/chat/completions" {
			t.Errorf("path = %q", r.URL.Path)
		}
		if got := r.Header.Get("Authorization"); got != "Bearer secret" {
			t.Errorf("authorization = %q", got)
		}
		if got := r.Header.Get("X-Request-Id"); got != "request-1" {
			t.Errorf("forwarded request id = %q", got)
		}
		if got := r.Header.Get("Cookie"); got != "" {
			t.Errorf("cookie unexpectedly forwarded: %q", got)
		}
		if got := r.Header.Get("X-Api-Key"); got != "" {
			t.Errorf("client credential unexpectedly forwarded: %q", got)
		}
		if got := r.Header.Get("X-Auth-Token"); got != "" {
			t.Errorf("client token unexpectedly forwarded: %q", got)
		}
		if got := r.Header.Get("Accept"); got != "application/json" {
			t.Errorf("accept = %q", got)
		}
		body, err := io.ReadAll(r.Body)
		if err != nil {
			t.Errorf("read request body: %v", err)
		}
		var requestBody map[string]any
		if err := json.Unmarshal(body, &requestBody); err != nil {
			t.Errorf("decode request body: %v", err)
		} else if requestBody["model"] != "test-model" || len(requestBody["messages"].([]any)) != 0 {
			t.Errorf("request body = %s", body)
		}
		w.Header().Set("Content-Type", "application/json")
		_, _ = io.WriteString(w, `{"ok":true}`)
	}))
	defer server.Close()

	executor, err := New("openai")
	if err != nil {
		t.Fatal(err)
	}
	response, err := executor.Execute(t.Context(), ExecuteInput{
		Model: "test-model",
		Body:  []byte(`{"model":"test-model","messages":[]}`),
		Credentials: Credentials{
			APIKey: "secret",
			ProviderSpecificData: map[string]any{
				"baseUrl": server.URL,
			},
		},
		ClientHeaders: http.Header{
			"X-Request-Id": {"request-1"},
			"Cookie":       {"private=value"},
			"X-Api-Key":    {"client-secret"},
			"X-Auth-Token": {"client-token"},
		},
	})
	if err != nil {
		t.Fatal(err)
	}
	defer response.Body.Close()
	if response.StatusCode != http.StatusOK {
		t.Fatalf("status = %d", response.StatusCode)
	}
}

func TestExecuteStreamsSSEWithoutBuffering(t *testing.T) {
	defer goleak.VerifyNone(t)
	defer func() {
		if sharedClient != nil {
			sharedClient.CloseIdleConnections()
		}
	}()

	started := make(chan struct{})
	release := make(chan struct{})
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "text/event-stream")
		_, _ = io.WriteString(w, "data: first\n\n")
		w.(http.Flusher).Flush()
		close(started)
		<-release
		_, _ = io.WriteString(w, "data: second\n\n")
	}))
	defer server.Close()
	defer close(release)

	executor, err := New("openai")
	if err != nil {
		t.Fatal(err)
	}
	response, err := executor.Execute(t.Context(), ExecuteInput{
		Model:  "test-model",
		Body:   []byte(`{"messages":[]}`),
		Stream: true,
		Credentials: Credentials{
			ProviderSpecificData: map[string]any{"baseUrl": server.URL},
		},
	})
	if err != nil {
		t.Fatal(err)
	}
	defer response.Body.Close()
	<-started
	chunk := make([]byte, len("data: first\n\n"))
	if _, err := io.ReadFull(response.Body, chunk); err != nil {
		t.Fatal(err)
	}
	if string(chunk) != "data: first\n\n" {
		t.Fatalf("first chunk = %q", chunk)
	}
}

func TestExecutePassesThroughRateLimitAndServerErrors(t *testing.T) {
	for _, status := range []int{http.StatusTooManyRequests, http.StatusBadGateway} {
		t.Run(http.StatusText(status), func(t *testing.T) {
			defer goleak.VerifyNone(t)
			defer func() {
				if sharedClient != nil {
					sharedClient.CloseIdleConnections()
				}
			}()

			server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, _ *http.Request) {
				w.WriteHeader(status)
				_, _ = io.WriteString(w, "upstream error")
			}))
			defer server.Close()

			executor, err := New("openai")
			if err != nil {
				t.Fatal(err)
			}
			response, err := executor.Execute(t.Context(), ExecuteInput{
				Model: "test-model",
				Body:  []byte(`{"messages":[]}`),
				Credentials: Credentials{
					ProviderSpecificData: map[string]any{"baseUrl": server.URL},
				},
			})
			if err != nil {
				t.Fatal(err)
			}
			defer response.Body.Close()
			body, err := io.ReadAll(response.Body)
			if err != nil {
				t.Fatal(err)
			}
			if response.StatusCode != status || string(body) != "upstream error" {
				t.Fatalf("response = %d %q", response.StatusCode, body)
			}
		})
	}
}

func TestExecuteRequestContextCancelsStreamingRead(t *testing.T) {
	defer goleak.VerifyNone(t)
	defer func() {
		if sharedClient != nil {
			sharedClient.CloseIdleConnections()
		}
	}()

	started := make(chan struct{})
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "text/event-stream")
		_, _ = io.WriteString(w, "data: first\n\n")
		w.(http.Flusher).Flush()
		close(started)
		<-r.Context().Done()
	}))
	defer server.Close()

	executor, err := New("openai")
	if err != nil {
		t.Fatal(err)
	}
	ctx, cancel := context.WithCancel(t.Context())
	response, err := executor.Execute(ctx, ExecuteInput{
		Model:  "test-model",
		Body:   []byte(`{"messages":[]}`),
		Stream: true,
		Credentials: Credentials{
			ProviderSpecificData: map[string]any{"baseUrl": server.URL},
		},
	})
	if err != nil {
		t.Fatal(err)
	}
	<-started
	cancel()
	_, readErr := io.ReadAll(response.Body)
	_ = response.Body.Close()
	if readErr == nil {
		t.Fatal("expected cancelled streaming read")
	}
	if !errors.Is(readErr, context.Canceled) && !strings.Contains(readErr.Error(), "canceled") {
		t.Fatalf("read error = %v", readErr)
	}
}

func TestSpecializedProviderURLsAndBodyTransforms(t *testing.T) {
	credentials := Credentials{ProviderSpecificData: map[string]any{"baseUrl": "https://example.test"}}
	muse, err := New("muse-code")
	if err != nil {
		t.Fatal(err)
	}
	if got := muse.BuildURL("muse-spark", nil, false, credentials); got != "https://example.test/v1/responses" {
		t.Fatalf("Muse Code URL = %q", got)
	}
	museBody, err := muse.TransformBody("muse-spark", []byte(`{"model":"muse-spark","input":[]}`), false, credentials)
	if err != nil {
		t.Fatal(err)
	}
	if !strings.Contains(string(museBody), `"prompt_cache_retention":"24h"`) {
		t.Fatalf("Muse Code body = %s", museBody)
	}
	museBody, err = muse.TransformBody("muse-spark", []byte(`{"model":"muse-spark","max_output_tokens":16,"input":[]}`), false, credentials)
	if err != nil {
		t.Fatal(err)
	}
	if !strings.Contains(string(museBody), `"max_output_tokens":512`) {
		t.Fatalf("Muse Code output limit was not floored: %s", museBody)
	}
	museHeaders := muse.BuildHeaders(credentials, true, http.Header{
		"X-OpenCode-Client": {"foreign-client"},
		"X-Session-Id":      {"foreign-session"},
	}, "muse-spark")
	if museHeaders.Get("X-OpenCode-Client") != "" || museHeaders.Get("X-Session-Id") != "" ||
		museHeaders.Get("X-Tbh-Session-Id") == "" || museHeaders.Get("X-Client-Id") != "tbh:exec" {
		t.Fatalf("unexpected Muse Code headers: %v", museHeaders)
	}

	digitalocean, err := New("digitalocean")
	if err != nil {
		t.Fatal(err)
	}
	if got := digitalocean.BuildURL("anthropic-claude-opus", nil, false, credentials); got != "https://example.test/v1/messages" {
		t.Fatalf("DigitalOcean Claude URL = %q", got)
	}

	ollama, err := New("ollama-cloud")
	if err != nil {
		t.Fatal(err)
	}
	ollamaCredentials := Credentials{}
	ollamaRequest := []byte(`{"model":"llama3","messages":[{"role":"user","content":"hi"}]}`)
	ollamaBody, err := ollama.TransformBody("llama3", ollamaRequest, true, ollamaCredentials)
	if err != nil {
		t.Fatal(err)
	}
	if !strings.Contains(string(ollamaBody), `"options"`) || !strings.Contains(string(ollamaBody), `"stream":true`) {
		t.Fatalf("Ollama Cloud body = %s", ollamaBody)
	}
	if got := ollama.BuildURL("llama3", ollamaRequest, true, ollamaCredentials); got != "https://ollama.com/api/chat" {
		t.Fatalf("Ollama Cloud URL = %q", got)
	}
	emptyOverride := Credentials{ProviderSpecificData: map[string]any{"baseUrl": ""}}
	if got := ollama.BuildURL("llama3", ollamaRequest, true, emptyOverride); got != "https://ollama.com/api/chat" {
		t.Fatalf("empty Ollama Cloud URL override selected %q", got)
	}
}

func TestDigitalOceanResponsesModelUsesResponsesWire(t *testing.T) {
	digitalocean, err := New("digitalocean")
	if err != nil {
		t.Fatal(err)
	}
	credentials := Credentials{ProviderSpecificData: map[string]any{
		"baseUrl": "https://gw.example/v1/chat/completions",
	}}
	if got := digitalocean.BuildURL("openai-gpt-5.5", nil, true, credentials); got != "https://gw.example/v1/responses" {
		t.Fatalf("Responses model URL = %q", got)
	}
	headers := digitalocean.BuildHeaders(credentials, false, http.Header{
		"anthropic-beta": {"client-beta"},
		"X-Api-Key":      {"client-key"},
	}, "anthropic-claude-opus")
	if headers.Get("anthropic-version") != "2023-06-01" ||
		headers.Get("Accept") != "application/json" || headers.Get("anthropic-beta") != "" ||
		headers.Get("X-Api-Key") != "" {
		t.Fatalf("DigitalOcean Messages headers = %v", headers)
	}
	body, err := digitalocean.TransformBody(
		"anthropic-claude-opus",
		[]byte(`{"model":"anthropic-claude-opus","system":"x-anthropic-billing-header: run-123\nkeep this","messages":[]}`),
		true,
		credentials,
	)
	if err != nil {
		t.Fatal(err)
	}
	if strings.Contains(string(body), "x-anthropic-billing-header") || !strings.Contains(string(body), "keep this") ||
		strings.Contains(string(body), "stream_options") {
		t.Fatalf("DigitalOcean Messages body = %s", body)
	}
}

func TestOllamaNativeRouteRejectsUnsupportedMultimodalMessages(t *testing.T) {
	ollama, err := New("ollama-cloud")
	if err != nil {
		t.Fatal(err)
	}
	body := []byte(`{"model":"llama3","messages":[{"role":"user","content":[{"type":"text","text":"hi"}]}]}`)
	if got := ollama.BuildURL("llama3", body, true, Credentials{}); got != ollama.config.BaseURL {
		t.Fatalf("unsupported request routed to %q", got)
	}
	transformed, err := ollama.TransformBody("llama3", body, true, Credentials{})
	if err != nil {
		t.Fatal(err)
	}
	var decoded map[string]any
	if err := json.Unmarshal(transformed, &decoded); err != nil {
		t.Fatal(err)
	}
	messages := decoded["messages"].([]any)
	content := messages[0].(map[string]any)["content"]
	if _, ok := content.([]any); !ok {
		t.Fatalf("multimodal content was lost: %s", transformed)
	}
}

func TestExecuteUsesPerRequestTimeout(t *testing.T) {
	defer goleak.VerifyNone(t)
	defer func() {
		if sharedClient != nil {
			sharedClient.CloseIdleConnections()
		}
	}()

	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		time.Sleep(100 * time.Millisecond)
		_, _ = io.WriteString(w, "late")
	}))
	defer server.Close()

	executor, err := New("openai")
	if err != nil {
		t.Fatal(err)
	}
	start := time.Now()
	_, err = executor.Execute(t.Context(), ExecuteInput{
		Model:   "test-model",
		Body:    []byte(`{"messages":[]}`),
		Timeout: 20 * time.Millisecond,
		Credentials: Credentials{
			ProviderSpecificData: map[string]any{"baseUrl": server.URL},
		},
	})
	if err == nil {
		t.Fatal("expected timeout error")
	}
	if time.Since(start) > time.Second {
		t.Fatal("request timeout was not applied promptly")
	}
}

func TestExecuteBlocksCloudMetadataTargets(t *testing.T) {
	executor, err := New("openai")
	if err != nil {
		t.Fatal(err)
	}
	_, err = executor.Execute(t.Context(), ExecuteInput{
		Model:   "test-model",
		Body:    []byte(`{"messages":[]}`),
		Timeout: 100 * time.Millisecond,
		Credentials: Credentials{
			APIKey: "secret",
			ProviderSpecificData: map[string]any{
				"baseUrl": "http://169.254.169.254",
			},
		},
	})
	if err == nil || !strings.Contains(strings.ToLower(err.Error()), "metadata") {
		t.Fatalf("metadata URL error = %v", err)
	}
}

func TestTransformBodyAppliesBaseExecutorCleanup(t *testing.T) {
	executor, err := New("openai")
	if err != nil {
		t.Fatal(err)
	}
	input := []byte(`{"model":"test-model","prompt_cache_retention":"24h","user":"","seed":"","_omnirouteMarker":true,"_client_field":"preserved","tools":[{"type":"function","function":{"name":"","description":""}}]}`)
	output, err := executor.TransformBody("test-model", input, false, Credentials{})
	if err != nil {
		t.Fatal(err)
	}
	var body map[string]any
	if err := json.Unmarshal(output, &body); err != nil {
		t.Fatal(err)
	}
	if _, ok := body["prompt_cache_retention"]; ok {
		t.Errorf("prompt_cache_retention was not stripped: %s", output)
	}
	if _, ok := body["user"]; ok {
		t.Errorf("empty user was not stripped: %s", output)
	}
	if _, ok := body["seed"]; ok {
		t.Errorf("empty seed was not stripped: %s", output)
	}
	if _, ok := body["_omnirouteMarker"]; ok {
		t.Errorf("OmniRoute marker was not stripped: %s", output)
	}
	if body["_client_field"] != "preserved" {
		t.Errorf("client field was stripped: %s", output)
	}
	function := body["tools"].([]any)[0].(map[string]any)["function"].(map[string]any)
	if function["name"] != "unnamed_tool" {
		t.Errorf("empty tool name = %v", function["name"])
	}
	if _, ok := function["description"]; ok {
		t.Errorf("empty tool description was not stripped: %s", output)
	}
}

func TestExecuteDoesNotForwardCredentialsAcrossRedirect(t *testing.T) {
	defer goleak.VerifyNone(t)
	defer func() {
		if sharedClient != nil {
			sharedClient.CloseIdleConnections()
		}
	}()

	destinationReceived := make(chan struct{}, 1)
	destination := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		destinationReceived <- struct{}{}
		if got := r.Header.Get("Authorization"); got != "" {
			t.Errorf("redirect forwarded authorization: %q", got)
		}
	}))
	defer destination.Close()
	source := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, _ *http.Request) {
		w.Header().Set("Location", destination.URL)
		w.WriteHeader(http.StatusTemporaryRedirect)
	}))
	defer source.Close()

	executor, err := New("openai")
	if err != nil {
		t.Fatal(err)
	}
	response, err := executor.Execute(t.Context(), ExecuteInput{
		Model: "test-model",
		Body:  []byte(`{"messages":[]}`),
		Credentials: Credentials{
			APIKey:               "secret",
			ProviderSpecificData: map[string]any{"baseUrl": source.URL},
		},
	})
	if err != nil {
		t.Fatal(err)
	}
	defer response.Body.Close()
	if response.StatusCode != http.StatusTemporaryRedirect {
		t.Fatalf("status = %d, want redirect passthrough", response.StatusCode)
	}
	select {
	case <-destinationReceived:
		t.Fatal("redirect target was contacted")
	default:
	}
}

func TestIsCloudMetadataIPAndHost(t *testing.T) {
	blocked := []string{
		"169.254.169.254",
		"100.100.100.200",
		"168.63.129.16",
		"192.0.0.192",
		"::ffff:169.254.169.254",
		"::ffff:100.100.100.200",
		"::ffff:168.63.129.16",
		"::ffff:192.0.0.192",
		"fd00:ec2::254",
	}
	for _, raw := range blocked {
		ip := net.ParseIP(raw)
		if ip == nil {
			t.Fatalf("failed to parse IP %q", raw)
		}
		if !isCloudMetadataIP(ip) {
			t.Errorf("isCloudMetadataIP(%q) = false, want true", raw)
		}
		if !isCloudMetadataHost(raw) {
			t.Errorf("isCloudMetadataHost(%q) = false, want true", raw)
		}
	}

	allowed := []string{
		"1.1.1.1",
		"8.8.8.8",
		"100.100.100.201",
		"168.63.129.17",
		"192.0.0.193",
		"2001:4860:4860::8888",
	}
	for _, raw := range allowed {
		ip := net.ParseIP(raw)
		if ip == nil {
			t.Fatalf("failed to parse IP %q", raw)
		}
		if isCloudMetadataIP(ip) {
			t.Errorf("isCloudMetadataIP(%q) = true, want false", raw)
		}
	}
}

func TestOllamaNativeEligibilityConsistentWhenCleanupRemovesFields(t *testing.T) {
	defer goleak.VerifyNone(t)
	ollama, err := New("ollama-cloud")
	if err != nil {
		t.Fatal(err)
	}
	reqBody := []byte(`{"model":"llama3","prompt_cache_retention":"24h","messages":[{"role":"user","content":"hi"}]}`)
	creds := Credentials{}

	gotURL := ollama.BuildURL("llama3", reqBody, true, creds)
	if gotURL == ollamaNativeChatURL {
		t.Fatalf("BuildURL unexpectedly chose native URL %q for body with prompt_cache_retention", gotURL)
	}

	transformed, err := ollama.TransformBody("llama3", reqBody, true, creds)
	if err != nil {
		t.Fatal(err)
	}
	var decoded map[string]any
	if err := json.Unmarshal(transformed, &decoded); err != nil {
		t.Fatal(err)
	}
	if _, hasOptions := decoded["options"]; hasOptions {
		t.Fatalf("TransformBody chose native Ollama format while BuildURL chose compat URL %q: %s", gotURL, transformed)
	}
	if _, hasRetention := decoded["prompt_cache_retention"]; hasRetention {
		t.Fatalf("expected prompt_cache_retention stripped by cleanup: %s", transformed)
	}
	if _, hasStreamOpts := decoded["stream_options"]; !hasStreamOpts {
		t.Fatalf("expected compat streaming payload with stream_options: %s", transformed)
	}
}

func TestOllamaStreamToolCallsAssignIncreasingIndices(t *testing.T) {
	state := &ollamaStreamState{id: "chatcmpl-test", created: 1, model: "llama3"}
	ev1, err := state.format([]byte(`{"model":"llama3","message":{"tool_calls":[{"function":{"name":"a","arguments":{"x":1}}},{"function":{"name":"b","arguments":{"y":2}}}]},"done":false}`))
	if err != nil {
		t.Fatalf("event 1 error: %v", err)
	}
	ev2, err := state.format([]byte(`{"model":"llama3","message":{"tool_calls":[{"function":{"name":"c","arguments":{}}}]},"done":true}`))
	if err != nil {
		t.Fatalf("event 2 error: %v", err)
	}

	parseToolCalls := func(sse []byte) []any {
		t.Helper()
		payload, ok := strings.CutPrefix(strings.TrimSpace(string(sse)), "data: ")
		if !ok {
			t.Fatalf("unexpected SSE output: %q", string(sse))
		}
		if idx := strings.IndexByte(payload, '\n'); idx >= 0 {
			payload = payload[:idx]
		}
		var chunk map[string]any
		if err := json.Unmarshal([]byte(payload), &chunk); err != nil {
			t.Fatalf("unmarshal chunk: %v (%q)", err, payload)
		}
		return chunk["choices"].([]any)[0].(map[string]any)["delta"].(map[string]any)["tool_calls"].([]any)
	}

	tcs1 := parseToolCalls(ev1)
	if len(tcs1) != 2 {
		t.Fatalf("event 1 tool_calls len = %d, want 2", len(tcs1))
	}
	if tcs1[0].(map[string]any)["index"] != float64(0) || tcs1[1].(map[string]any)["index"] != float64(1) {
		t.Fatalf("event 1 indices = %#v, %#v, want 0, 1", tcs1[0].(map[string]any)["index"], tcs1[1].(map[string]any)["index"])
	}

	tcs2 := parseToolCalls(ev2)
	if len(tcs2) != 1 {
		t.Fatalf("event 2 tool_calls len = %d, want 1", len(tcs2))
	}
	tc2 := tcs2[0].(map[string]any)
	if tc2["index"] != float64(2) || tc2["type"] != "function" || tc2["id"] == "" {
		t.Fatalf("unexpected event 2 tool_call: %#v", tc2)
	}
}

func TestOllamaStreamFinishReportsToolCallsFromEarlierChunk(t *testing.T) {
	state := &ollamaStreamState{id: "chatcmpl-test-finish", created: 1, model: "llama3"}
	if _, err := state.format([]byte(`{"model":"llama3","message":{"tool_calls":[{"function":{"name":"lookup","arguments":{"q":"x"}}}]},"done":false}`)); err != nil {
		t.Fatalf("event 1 error: %v", err)
	}
	ev2, err := state.format([]byte(`{"model":"llama3","message":{"content":""},"done":true,"done_reason":"stop"}`))
	if err != nil {
		t.Fatalf("event 2 error: %v", err)
	}
	payload, ok := strings.CutPrefix(strings.TrimSpace(string(ev2)), "data: ")
	if !ok {
		t.Fatalf("unexpected SSE output: %q", string(ev2))
	}
	if idx := strings.IndexByte(payload, '\n'); idx >= 0 {
		payload = payload[:idx]
	}
	var chunk map[string]any
	if err := json.Unmarshal([]byte(payload), &chunk); err != nil {
		t.Fatalf("unmarshal chunk: %v (%q)", err, payload)
	}
	got := chunk["choices"].([]any)[0].(map[string]any)["finish_reason"]
	if got != "tool_calls" {
		t.Fatalf("finish_reason = %#v, want %q", got, "tool_calls")
	}
}

type oversizedTrackingBody struct {
	remaining int
	read      int
	closed    bool
}

func (b *oversizedTrackingBody) Read(p []byte) (int, error) {
	if b.remaining <= 0 {
		return 0, io.EOF
	}
	n := min(len(p), b.remaining)
	for i := range n {
		p[i] = 'a'
	}
	b.remaining -= n
	b.read += n
	return n, nil
}

func (b *oversizedTrackingBody) Close() error {
	b.closed = true
	return nil
}

func TestOllamaResponseEnforcesBoundedReads(t *testing.T) {
	t.Run("non-NDJSON body stops at limit+1 and closes upstream", func(t *testing.T) {
		body := &oversizedTrackingBody{remaining: maxOllamaResponseLine + (4 << 20)}
		resp := &http.Response{
			StatusCode: http.StatusOK,
			Header:     http.Header{"Content-Type": []string{"application/json"}},
			Body:       body,
		}
		err := transformOllamaResponse(resp, "llama3")
		if err == nil || !strings.Contains(err.Error(), "exceeds") {
			t.Fatalf("expected exceeds error, got %v", err)
		}
		if !body.closed {
			t.Fatal("expected upstream body closed on oversized JSON response")
		}
		if body.read > maxOllamaResponseLine+1 {
			t.Fatalf("read %d bytes, want <= %d", body.read, maxOllamaResponseLine+1)
		}
	})

	t.Run("NDJSON line stops incrementally before reading full oversized line", func(t *testing.T) {
		body := &oversizedTrackingBody{remaining: maxOllamaResponseLine + (4 << 20)}
		resp := &http.Response{
			StatusCode: http.StatusOK,
			Header:     http.Header{"Content-Type": []string{"application/x-ndjson"}},
			Body:       body,
		}
		if err := transformOllamaResponse(resp, "llama3"); err != nil {
			t.Fatalf("unexpected setup error: %v", err)
		}
		_, err := io.ReadAll(resp.Body)
		_ = resp.Body.Close()
		if err == nil || !strings.Contains(err.Error(), "exceeds") {
			t.Fatalf("expected exceeds error from NDJSON pipe, got %v", err)
		}
		if !body.closed {
			t.Fatal("expected upstream body closed on oversized NDJSON line")
		}
		if body.read >= maxOllamaResponseLine+(1<<20) {
			t.Fatalf("NDJSON reader buffered too far past limit: read %d bytes (limit %d)", body.read, maxOllamaResponseLine)
		}
	})

	t.Run("multi-buffer valid NDJSON line under limit succeeds", func(t *testing.T) {
		bigContent := strings.Repeat("x", 128<<10)
		line := fmt.Sprintf(`{"model":"llama3","message":{"content":%q},"done":true,"done_reason":"stop"}`+"\n", bigContent)
		var out strings.Builder
		if err := ollamaNDJSONToSSE(strings.NewReader(line), &out, "llama3"); err != nil {
			t.Fatalf("unexpected error for valid 128 KiB NDJSON line: %v", err)
		}
		if !strings.Contains(out.String(), "data: [DONE]") {
			t.Fatalf("expected [DONE] in SSE output")
		}
	})
}

func TestBuildHeadersStripsAcceptEncoding(t *testing.T) {
	exec, err := New("openai")
	if err != nil {
		t.Fatal(err)
	}
	exec.config.ExtraHeaders = map[string]string{
		"Accept-Encoding": "br",
		"X-Custom":        "keep",
	}

	headers := exec.BuildHeaders(Credentials{APIKey: "secret"}, false, http.Header{
		"Accept-Encoding": {"gzip, deflate, br"},
		"X-Request-Id":    {"req-1"},
	}, "gpt-4o")

	if got := headers.Values("Accept-Encoding"); len(got) != 0 {
		t.Fatalf("Accept-Encoding = %v, want stripped", got)
	}
	if got := headers.Get("X-Custom"); got != "keep" {
		t.Fatalf("X-Custom = %q, want keep", got)
	}
	if got := headers.Get("X-Request-Id"); got != "req-1" {
		t.Fatalf("X-Request-Id = %q, want req-1", got)
	}
}

func TestExecuteAndCustomClientTransparentlyDecompressGzipWhenClientSendsAcceptEncoding(t *testing.T) {
	defer goleak.VerifyNone(t)
	defer func() {
		if sharedClient != nil {
			sharedClient.CloseIdleConnections()
		}
	}()

	const wantBody = `{"id":"chatcmpl-1","choices":[]}`
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if got := r.Header.Get("Accept-Encoding"); got != "gzip" {
			t.Errorf("upstream Accept-Encoding = %q, want %q from transport", got, "gzip")
		}
		var gzBuf bytes.Buffer
		gz := gzip.NewWriter(&gzBuf)
		if _, err := gz.Write([]byte(wantBody)); err != nil {
			t.Errorf("gzip write: %v", err)
			return
		}
		if err := gz.Close(); err != nil {
			t.Errorf("gzip close: %v", err)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		w.Header().Set("Content-Encoding", "gzip")
		_, _ = w.Write(gzBuf.Bytes())
	}))
	defer server.Close()

	exec, err := New("openai")
	if err != nil {
		t.Fatal(err)
	}
	clientHeaders := http.Header{
		"Accept-Encoding": {"gzip, deflate, br"},
	}

	t.Run("Execute path", func(t *testing.T) {
		resp, err := exec.Execute(t.Context(), ExecuteInput{
			Model: "gpt-4o",
			Body:  []byte(`{"model":"gpt-4o","messages":[]}`),
			Credentials: Credentials{
				APIKey:               "secret",
				ProviderSpecificData: map[string]any{"baseUrl": server.URL},
			},
			ClientHeaders: clientHeaders,
		})
		if err != nil {
			t.Fatal(err)
		}
		defer resp.Body.Close()

		got, err := io.ReadAll(resp.Body)
		if err != nil {
			t.Fatal(err)
		}
		if string(got) != wantBody {
			t.Fatalf("body = %q, want %q", string(got), wantBody)
		}
	})

	t.Run("custom httpClient.Do path", func(t *testing.T) {
		transport := NewHTTPTransport(HTTPTransportConfig{AllowPrivateIPs: true})
		defer transport.CloseIdleConnections()
		client := &http.Client{Transport: transport}

		req, err := http.NewRequestWithContext(t.Context(), http.MethodPost, server.URL+"/v1/chat/completions", strings.NewReader(`{"model":"gpt-4o","messages":[]}`))
		if err != nil {
			t.Fatal(err)
		}
		req.Header = exec.BuildHeaders(Credentials{APIKey: "secret"}, false, clientHeaders, "gpt-4o")

		resp, err := client.Do(req)
		if err != nil {
			t.Fatal(err)
		}
		defer resp.Body.Close()

		got, err := io.ReadAll(resp.Body)
		if err != nil {
			t.Fatal(err)
		}
		if string(got) != wantBody {
			t.Fatalf("body = %q, want %q", string(got), wantBody)
		}
	})
}

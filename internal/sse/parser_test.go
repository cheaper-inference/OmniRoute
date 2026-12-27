package sse

import (
	"github.com/google/go-cmp/cmp"
	"go.uber.org/goleak"

	"encoding/json"
	"io"
	"os"
	"reflect"
	"strings"
	"testing"
	"time"
)

type parserFixture struct {
	Input  string         `json:"input"`
	Output map[string]any `json:"output"`
}

func loadParserFixtures(t *testing.T) map[string]parserFixture {
	t.Helper()
	data, err := os.ReadFile("testdata/parser-fixtures.json")
	if err != nil {
		t.Fatalf("Failed to read parser fixtures: %v", err)
	}

	var fixtures map[string]parserFixture
	if err := json.Unmarshal(data, &fixtures); err != nil {
		t.Fatalf("Failed to parse parser fixtures: %v", err)
	}

	return fixtures
}

func TestParseSSEToOpenAIResponse(t *testing.T) {
	fixtures := loadParserFixtures(t)

	for name, fixture := range fixtures {
		t.Run(name, func(t *testing.T) {
			result, err := ParseSSEToOpenAIResponse(fixture.Input, "gpt-4o-mini")
			if err != nil {
				t.Fatalf("ParseSSEToOpenAIResponse failed: %v", err)
			}
			if diff := jsonDiff(t, fixture.Output, result); diff != "" {
				t.Errorf("complete response mismatch (-want +got):\n%s", diff)
			}
		})
	}
}

func TestParseSSEReturnsAfterClientDisconnect(t *testing.T) {
	defer goleak.VerifyNone(t)

	reader, writer := io.Pipe()
	defer reader.Close()
	done := make(chan error, 1)
	go func() {
		_, err := ParseSSE(reader)
		done <- err
	}()
	if err := writer.Close(); err != nil {
		t.Fatalf("close client pipe: %v", err)
	}

	select {
	case err := <-done:
		if err != nil {
			t.Fatalf("ParseSSE returned an error after disconnect: %v", err)
		}
	case <-time.After(2 * time.Second):
		t.Fatal("ParseSSE did not stop after the client disconnected")
	}
}

func TestDeepFixtureEqualityCoversNestedToolCalls(t *testing.T) {
	expected := map[string]any{
		"choices": []any{
			map[string]any{
				"message": map[string]any{
					"tool_calls": []any{
						map[string]any{
							"function": map[string]any{"arguments": `{"ok":true}`},
						},
					},
				},
			},
		},
	}
	actual := map[string]any{
		"choices": []map[string]any{
			{
				"message": map[string]any{
					"tool_calls": []map[string]any{
						{
							"function": map[string]any{"arguments": `{"ok":true}`},
						},
					},
				},
			},
		},
	}
	if !testInterfaceEqual(expected, actual) {
		t.Fatal("equal nested outputs using different slice representations should compare equal")
	}

	actualChoices := actual["choices"].([]map[string]any)
	actualMessage := actualChoices[0]["message"].(map[string]any)
	actualCalls := actualMessage["tool_calls"].([]map[string]any)
	actualFunction := actualCalls[0]["function"].(map[string]any)
	actualFunction["arguments"] = `{"ok":false}`
	if testInterfaceEqual(expected, actual) {
		t.Fatal("a nested tool-call argument mismatch should be detected")
	}
}

func TestParseSSEToOpenAIResponseAccumulatesToolCallFragments(t *testing.T) {
	input := `data: {"id":"tool-call","model":"gpt-4o-mini","choices":[{"index":0,"delta":{"tool_calls":[{"index":0,"id":"call-1","type":"function","function":{"name":"lookup","arguments":"{\"q\":"}}]},"finish_reason":null}]}

data: {"choices":[{"index":0,"delta":{"tool_calls":[{"index":0,"function":{"arguments":"\"x\"}"}}]},"finish_reason":null}]}

data: {"choices":[{"index":0,"delta":{},"finish_reason":"stop"}]}

data: [DONE]

`
	result, err := ParseSSEToOpenAIResponse(input, "gpt-4o-mini")
	if err != nil {
		t.Fatalf("ParseSSEToOpenAIResponse failed: %v", err)
	}
	choices := result["choices"].([]any)
	message := choices[0].(map[string]any)["message"].(map[string]any)
	toolCalls := message["tool_calls"].([]any)
	function := toolCalls[0].(map[string]any)["function"].(map[string]any)
	if function["name"] != "lookup" || function["arguments"] != `{"q":"x"}` {
		t.Fatalf("tool call was not accumulated: %v", toolCalls[0])
	}
}

func TestParseSSEToOpenAIResponseFastPathFallbackPreservesMultipleChoices(t *testing.T) {
	input := `data: {"id":"multi-choice","model":"gpt-4o-mini","choices":[{"index":1,"delta":{"content":"second"},"finish_reason":"stop"},{"index":0,"delta":{"content":"first"},"finish_reason":"stop"}]}

data: [DONE]

`
	result, err := ParseSSEToOpenAIResponse(input, "gpt-4o-mini")
	if err != nil {
		t.Fatalf("ParseSSEToOpenAIResponse failed: %v", err)
	}
	choices := result["choices"].([]any)
	if len(choices) != 2 {
		t.Fatalf("choice count = %d, want 2", len(choices))
	}
	for index, want := range []string{"first", "second"} {
		message := choices[index].(map[string]any)["message"].(map[string]any)
		if message["content"] != want {
			t.Errorf("choice %d content = %q, want %q", index, message["content"], want)
		}
	}
}

func TestParseSSEToOpenAIResponseFastPathDecodesEscapedContent(t *testing.T) {
	input := `data: {"id":"escaped","created":1,"model":"gpt-4o-mini","choices":[{"index":0,"delta":{"content":"quoted: \"text\" and \\\\path ☃"},"finish_reason":"stop"}]}

data: [DONE]

`
	result, err := ParseSSEToOpenAIResponse(input, "gpt-4o-mini")
	if err != nil {
		t.Fatalf("ParseSSEToOpenAIResponse failed: %v", err)
	}
	choices := result["choices"].([]any)
	message := choices[0].(map[string]any)["message"].(map[string]any)
	if got, want := message["content"], `quoted: "text" and \\path ☃`; got != want {
		t.Fatalf("content = %q, want %q", got, want)
	}
}

func TestParseSSEFastPathHandlesReorderedFieldsAndNestedUnknownData(t *testing.T) {
	input := `data: {"vendor":{"nested":[1,true,{"text":"}, \\\" ]"}]},"choices":[{"delta":{"content":"line\nquote \""},"finish_reason":"stop","index":0}],"model":"gpt-4o-mini","created":7,"id":"reordered"}

data: [DONE]

`
	result, err := ParseSSEToOpenAIResponse(input, "fallback")
	if err != nil {
		t.Fatalf("ParseSSEToOpenAIResponse failed: %v", err)
	}

	want := map[string]any{
		"id":      "reordered",
		"object":  "chat.completion",
		"created": float64(7),
		"model":   "gpt-4o-mini",
		"choices": []any{
			map[string]any{
				"index": 0,
				"message": map[string]any{
					"role":    "assistant",
					"content": "line\nquote \"",
				},
				"finish_reason": "stop",
			},
		},
	}
	if !testInterfaceEqual(want, result) {
		t.Fatalf("response mismatch:\n got: %#v\nwant: %#v", result, want)
	}
}

func TestParseSSEFastPathUsesLastDuplicateFields(t *testing.T) {
	input := `data: {"id":"old","created":7,"model":"old","choices":[{"delta":{"content":"stale"}}],"id":null,"created":null,"model":null,"choices":[{"delta":{"content":"fresh"},"finish_reason":"stop"}]}

data: [DONE]

`
	result, err := ParseSSEToOpenAIResponse(input, "fallback")
	if err != nil {
		t.Fatalf("ParseSSEToOpenAIResponse failed: %v", err)
	}
	created, ok := result["created"].(int64)
	if result["id"] != "chatcmpl-fallback" || !ok || created <= 1700000000 || result["model"] != "fallback" {
		t.Fatalf("duplicate metadata was not resolved using the last values: %#v", result)
	}
	choices := result["choices"].([]any)
	if len(choices) != 1 {
		t.Fatalf("duplicate choices produced %d entries, want 1", len(choices))
	}
	message := choices[0].(map[string]any)["message"].(map[string]any)
	if message["content"] != "fresh" {
		t.Fatalf("duplicate choices retained stale content: %#v", message)
	}
}

func TestParseSSEToOpenAIResponse_SanitizePreservesChoicesAndToolCalls(t *testing.T) {
	input := `data: {"id":"sse-san-1","model":"gpt-4o-mini","choices":[{"index":0,"delta":{"content":"hi","tool_calls":[{"index":0,"id":"call_1","type":"function","function":{"name":"lookup","arguments":"{\"q\":\"x\"}"}}]},"finish_reason":"tool_calls"}]}

data: [DONE]

`
	parsed, err := ParseSSEToOpenAIResponse(input, "gpt-4o-mini")
	if err != nil {
		t.Fatalf("ParseSSEToOpenAIResponse failed: %v", err)
	}

	choices, ok := parsed["choices"].([]any)
	if !ok || len(choices) != 1 {
		t.Fatalf("choices must be []any of length 1, got %T (%#v)", parsed["choices"], parsed["choices"])
	}
	msg := choices[0].(map[string]any)["message"].(map[string]any)
	tcs, ok := msg["tool_calls"].([]any)
	if !ok || len(tcs) != 1 {
		t.Fatalf("tool_calls must be []any of length 1, got %T (%#v)", msg["tool_calls"], msg["tool_calls"])
	}

	sanitized := NewSanitizer().SanitizeOpenAIResponse(parsed, SanitizeOptions{})
	sanChoices, _ := sanitized["choices"].([]map[string]any)
	if len(sanChoices) != 1 {
		t.Fatalf("SanitizeOpenAIResponse dropped choices: %#v", sanitized)
	}
	sanMsg := sanChoices[0]["message"].(map[string]any)
	sanTCs, _ := sanMsg["tool_calls"].([]map[string]any)
	if len(sanTCs) != 1 {
		t.Fatalf("SanitizeOpenAIResponse dropped tool_calls: %#v", sanMsg)
	}
	fn := sanTCs[0]["function"].(map[string]any)
	if fn["name"] != "lookup" || fn["arguments"] != `{"q":"x"}` {
		t.Fatalf("unexpected sanitized tool call: %#v", sanTCs[0])
	}
}

func TestParseSSE(t *testing.T) {
	input := `data: {"id":"test","object":"chat.completion.chunk","choices":[{"index":0,"delta":{"content":"hello"}}]}

data: {"id":"test","object":"chat.completion.chunk","choices":[{"index":0,"delta":{"content":" world"}}]}

data: [DONE]

`

	events, err := ParseSSE(strings.NewReader(input))
	if err != nil {
		t.Fatalf("ParseSSE failed: %v", err)
	}

	if len(events) != 2 {
		t.Errorf("Expected 2 events, got %d", len(events))
	}

	if events[0]["id"] != "test" {
		t.Errorf("First event id mismatch: %v", events[0]["id"])
	}
}

func TestParseSSEProcessesFinalEventAtEOF(t *testing.T) {
	input := `data: {"id":"chatcmpl-eof","model":"gpt-4o-mini","choices":[{"index":0,"delta":{"content":"hello"},"finish_reason":null}]}`

	events, err := ParseSSE(strings.NewReader(input))
	if err != nil {
		t.Fatalf("ParseSSE failed: %v", err)
	}
	if len(events) != 1 || events[0]["id"] != "chatcmpl-eof" {
		t.Fatalf("ParseSSE events = %#v, want the final event", events)
	}

	response, err := ParseSSEToOpenAIResponse(input, "fallback")
	if err != nil {
		t.Fatalf("ParseSSEToOpenAIResponse failed: %v", err)
	}
	if response["id"] != "chatcmpl-eof" {
		t.Fatalf("response id = %v, want chatcmpl-eof", response["id"])
	}
}

func TestParseSSEJoinsDataLinesAndTrimsUnicodeWhitespace(t *testing.T) {
	input := "event: completion \ndata:\u00a0{\"value\":\ndata: true}\n\n"
	events, err := ParseSSE(strings.NewReader(input))
	if err != nil {
		t.Fatalf("ParseSSE failed: %v", err)
	}
	if len(events) != 1 {
		t.Fatalf("Expected 1 event, got %d", len(events))
	}
	if events[0]["type"] != "completion" || events[0]["value"] != true {
		t.Fatalf("Unexpected parsed event: %v", events[0])
	}
}

func TestParseSSELargeLine(t *testing.T) {
	fixture := loadParserFixtures(t)["sse_parse_large_132kb_line"]
	events, err := ParseSSE(strings.NewReader(fixture.Input))
	if err != nil {
		t.Fatalf("ParseSSE failed: %v", err)
	}
	if len(events) != 2 {
		t.Fatalf("Expected 2 events, got %d", len(events))
	}
	choices, ok := events[0]["choices"].([]any)
	if !ok || len(choices) != 1 {
		t.Fatalf("Unexpected choices: %v", events[0]["choices"])
	}
	choice, ok := choices[0].(map[string]any)
	if !ok {
		t.Fatalf("Unexpected choice value: %v", choices[0])
	}
	delta, ok := choice["delta"].(map[string]any)
	if !ok {
		t.Fatalf("Unexpected delta value: %v", choice["delta"])
	}
	content, ok := delta["content"].(string)
	if !ok || len(content) < 128*1024 {
		t.Fatalf("Expected large content, got %d bytes", len(content))
	}
}

func TestParseSSEMultipleLargeDataLines(t *testing.T) {
	first := strings.Repeat("a", 70*1024)
	second := strings.Repeat("b", 70*1024)
	input := "data: {\"first\":\"" + first + "\"\n" +
		"data: ,\"second\":\"" + second + "\"}\n\n"

	events, err := ParseSSE(strings.NewReader(input))
	if err != nil {
		t.Fatalf("ParseSSE failed: %v", err)
	}
	if len(events) != 1 {
		t.Fatalf("Expected 1 event, got %d", len(events))
	}
	if events[0]["first"] != first || events[0]["second"] != second {
		t.Fatal("large data lines were corrupted while assembling the event")
	}
}

// testInterfaceEqual compares two any values for equality
func testInterfaceEqual(a, b any) bool {
	if a == nil && b == nil {
		return true
	}
	if a == nil || b == nil {
		return false
	}
	// Handle numeric types (int, float64, etc.)
	if isNumeric(a) && isNumeric(b) {
		return toFloat64(a) == toFloat64(b)
	}
	switch av := a.(type) {
	case string:
		bv, ok := b.(string)
		return ok && av == bv
	case bool:
		bv, ok := b.(bool)
		return ok && av == bv
	case map[string]any:
		bv, ok := b.(map[string]any)
		return ok && testMapsEqual(av, bv)
	case []any:
		bv := reflect.ValueOf(b)
		if !bv.IsValid() || bv.Kind() != reflect.Slice || bv.IsNil() || len(av) != bv.Len() {
			return false
		}
		for i := range av {
			if !testInterfaceEqual(av[i], bv.Index(i).Interface()) {
				return false
			}
		}
		return true
	default:
		return false
	}
}

func jsonDiff(t *testing.T, expected, actual any) string {
	t.Helper()
	normalize := func(value any) any {
		data, err := json.Marshal(value)
		if err != nil {
			t.Fatalf("marshal comparison value: %v", err)
		}
		var normalized any
		if err := json.Unmarshal(data, &normalized); err != nil {
			t.Fatalf("normalize comparison value: %v", err)
		}
		return normalized
	}
	return cmp.Diff(normalize(expected), normalize(actual))
}

func isNumeric(v any) bool {
	switch v.(type) {
	case int, int8, int16, int32, int64, uint, uint8, uint16, uint32, uint64, float32, float64:
		return true
	}
	return false
}

func toFloat64(v any) float64 {
	switch nv := v.(type) {
	case int:
		return float64(nv)
	case int8:
		return float64(nv)
	case int16:
		return float64(nv)
	case int32:
		return float64(nv)
	case int64:
		return float64(nv)
	case uint:
		return float64(nv)
	case uint8:
		return float64(nv)
	case uint16:
		return float64(nv)
	case uint32:
		return float64(nv)
	case uint64:
		return float64(nv)
	case float32:
		return float64(nv)
	case float64:
		return nv
	default:
		return 0
	}
}

func testMapsEqual(a, b map[string]any) bool {
	if a == nil && b == nil {
		return true
	}
	if a == nil || b == nil {
		return false
	}
	if len(a) != len(b) {
		return false
	}
	for k, v := range a {
		if bv, ok := b[k]; !ok {
			return false
		} else if !testInterfaceEqual(v, bv) {
			return false
		}
	}
	return true
}

// BenchmarkParseSSE20Chunks benchmarks full SSE-to-response conversion for the TS fixture.
func BenchmarkParseSSE20Chunks(b *testing.B) {
	fixtures := loadParserFixturesForBenchmark()
	input := fixtures["sse_parse_20_chunks"].Input
	b.ResetTimer()
	for i := 0; i < b.N; i++ {
		ParseSSEToOpenAIResponse(input, "gpt-4o-mini")
	}
}

// BenchmarkParseSSELarge132KBLine benchmarks full SSE-to-response conversion for the TS fixture.
func BenchmarkParseSSELarge132KBLine(b *testing.B) {
	fixtures := loadParserFixturesForBenchmark()
	input := fixtures["sse_parse_large_132kb_line"].Input
	b.ResetTimer()
	for i := 0; i < b.N; i++ {
		ParseSSEToOpenAIResponse(input, "gpt-4o")
	}
}

// BenchmarkParseSSEOnly20Chunks measures SSE event parsing without response conversion.
func BenchmarkParseSSEOnly20Chunks(b *testing.B) {
	fixtures := loadParserFixturesForBenchmark()
	input := fixtures["sse_parse_20_chunks"].Input
	b.ResetTimer()
	for i := 0; i < b.N; i++ {
		ParseSSE(strings.NewReader(input))
	}
}

// BenchmarkParseSSEOnlyLarge132KBLine measures raw SSE event parsing without response conversion.
func BenchmarkParseSSEOnlyLarge132KBLine(b *testing.B) {
	fixtures := loadParserFixturesForBenchmark()
	input := fixtures["sse_parse_large_132kb_line"].Input
	b.ResetTimer()
	for i := 0; i < b.N; i++ {
		ParseSSE(strings.NewReader(input))
	}
}

// loadParserFixturesForBenchmark loads fixtures without testing.T
func loadParserFixturesForBenchmark() map[string]parserFixture {
	data, err := os.ReadFile("testdata/parser-fixtures.json")
	if err != nil {
		panic("Failed to read parser fixtures: " + err.Error())
	}
	var fixtures map[string]parserFixture
	if err := json.Unmarshal(data, &fixtures); err != nil {
		panic("Failed to parse parser fixtures: " + err.Error())
	}
	return fixtures
}

func TestParseSSEToOpenAIResponse_ReviewRegressions(t *testing.T) {
	t.Run("DONE substring inside text does not mark stream complete", func(t *testing.T) {
		raw := "data: {\"id\":\"s1\",\"model\":\"m\",\"choices\":[{\"index\":0,\"delta\":{\"content\":\"literal [DONE] text\"}}]}\n\n"
		res, err := ParseSSEToOpenAIResponse(raw, "m")
		if err != nil {
			t.Fatal(err)
		}
		if res["_truncated"] != true {
			t.Fatalf("expected _truncated=true without data: [DONE], got %#v", res)
		}
	})

	t.Run("usage-only final chunk preserved on both fast and generic paths", func(t *testing.T) {
		raw := strings.Join([]string{
			`data: {"id":"u1","model":"m","choices":[{"index":0,"delta":{"content":"ok"},"finish_reason":"stop"}]}`,
			`data: {"choices":[],"usage":{"prompt_tokens":10,"completion_tokens":2,"total_tokens":12}}`,
			`data: [DONE]`,
			``,
		}, "\n\n")
		res, err := ParseSSEToOpenAIResponse(raw, "m")
		if err != nil {
			t.Fatal(err)
		}
		usage, ok := res["usage"].(map[string]any)
		if !ok || usage["total_tokens"] != float64(12) {
			t.Fatalf("expected usage total_tokens=12, got %#v", res["usage"])
		}
	})

	t.Run("withholds entire tool_calls plan when stream cut and any call incomplete", func(t *testing.T) {
		raw := strings.Join([]string{
			`data: {"id":"t1","model":"m","choices":[{"index":0,"delta":{"tool_calls":[{"index":0,"id":"c1","type":"function","function":{"name":"a","arguments":"{\"ok\":true}"}},{"index":1,"id":"c2","type":"function","function":{"name":"b","arguments":"{\"cut\":"}}]}}]}`,
			``,
		}, "\n\n")
		res, err := ParseSSEToOpenAIResponse(raw, "m")
		if err != nil {
			t.Fatal(err)
		}
		msg := res["choices"].([]any)[0].(map[string]any)["message"].(map[string]any)
		if _, has := msg["tool_calls"]; has {
			t.Fatalf("expected entire tool_calls plan withheld, got %#v", msg["tool_calls"])
		}
	})

	t.Run("preserves content_filter finish_reason with complete tool call", func(t *testing.T) {
		raw := strings.Join([]string{
			`data: {"id":"cf1","model":"m","choices":[{"index":0,"delta":{"tool_calls":[{"index":0,"id":"c1","type":"function","function":{"name":"a","arguments":"{\"ok\":true}"}}]},"finish_reason":"content_filter"}]}`,
			`data: [DONE]`,
			``,
		}, "\n\n")
		res, err := ParseSSEToOpenAIResponse(raw, "m")
		if err != nil {
			t.Fatal(err)
		}
		fr := res["choices"].([]any)[0].(map[string]any)["finish_reason"]
		if fr != "content_filter" {
			t.Fatalf("finish_reason = %#v, want content_filter", fr)
		}
	})

	t.Run("numeric id does not panic", func(t *testing.T) {
		raw := "data: {\"id\":10,\"model\":\"m\",\"choices\":[{\"index\":0,\"delta\":{\"content\":\"hi\"},\"finish_reason\":\"stop\"}]}\n\ndata: [DONE]\n\n"
		res, err := ParseSSEToOpenAIResponse(raw, "m")
		if err != nil {
			t.Fatal(err)
		}
		if _, ok := res["id"].(string); !ok {
			t.Fatalf("expected string id, got %T (%#v)", res["id"], res["id"])
		}
	})

	t.Run("metadata-only tool fragment without function object does not panic", func(t *testing.T) {
		raw := strings.Join([]string{
			`data: {"id":"m1","model":"m","choices":[{"index":0,"delta":{"tool_calls":[{"index":0,"id":"call-1","type":"function"}]}}]}`,
			`data: {"choices":[{"index":0,"delta":{"tool_calls":[{"index":0,"function":{"name":"lookup","arguments":"{\"q\":\"x\"}"}}]},"finish_reason":"tool_calls"}]}`,
			`data: [DONE]`,
			``,
		}, "\n\n")
		res, err := ParseSSEToOpenAIResponse(raw, "m")
		if err != nil {
			t.Fatal(err)
		}
		msg := res["choices"].([]any)[0].(map[string]any)["message"].(map[string]any)
		fn := msg["tool_calls"].([]any)[0].(map[string]any)["function"].(map[string]any)
		if fn["name"] != "lookup" || fn["arguments"] != `{"q":"x"}` {
			t.Fatalf("unexpected tool call: %#v", fn)
		}
	})

	t.Run("cumulative snapshot arguments replace without duplication", func(t *testing.T) {
		raw := strings.Join([]string{
			`data: {"id":"snap1","model":"m","choices":[{"index":0,"delta":{"tool_calls":[{"index":0,"id":"c1","type":"function","function":{"name":"a","arguments":"{\"q\":"}}]}}]}`,
			`data: {"choices":[{"index":0,"delta":{"tool_calls":[{"index":0,"function":{"arguments":"{\"q\":"}}]}}]}`,
			`data: {"choices":[{"index":0,"delta":{"tool_calls":[{"index":0,"function":{"arguments":"{\"q\":\"x\"}"}}]},"finish_reason":"tool_calls"}]}`,
			`data: [DONE]`,
			``,
		}, "\n\n")
		res, err := ParseSSEToOpenAIResponse(raw, "m")
		if err != nil {
			t.Fatal(err)
		}
		msg := res["choices"].([]any)[0].(map[string]any)["message"].(map[string]any)
		fn := msg["tool_calls"].([]any)[0].(map[string]any)["function"].(map[string]any)
		if fn["arguments"] != `{"q":"x"}` {
			t.Fatalf("arguments = %q, want %q", fn["arguments"], `{"q":"x"}`)
		}
	})
}

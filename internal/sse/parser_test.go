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
	Input  string                 `json:"input"`
	Output map[string]interface{} `json:"output"`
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
	expected := map[string]interface{}{
		"choices": []interface{}{
			map[string]interface{}{
				"message": map[string]interface{}{
					"tool_calls": []interface{}{
						map[string]interface{}{
							"function": map[string]interface{}{"arguments": `{"ok":true}`},
						},
					},
				},
			},
		},
	}
	actual := map[string]interface{}{
		"choices": []map[string]interface{}{
			{
				"message": map[string]interface{}{
					"tool_calls": []map[string]interface{}{
						{
							"function": map[string]interface{}{"arguments": `{"ok":true}`},
						},
					},
				},
			},
		},
	}
	if !testInterfaceEqual(expected, actual) {
		t.Fatal("equal nested outputs using different slice representations should compare equal")
	}

	actualChoices := actual["choices"].([]map[string]interface{})
	actualMessage := actualChoices[0]["message"].(map[string]interface{})
	actualCalls := actualMessage["tool_calls"].([]map[string]interface{})
	actualFunction := actualCalls[0]["function"].(map[string]interface{})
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
	choices := result["choices"].([]map[string]interface{})
	message := choices[0]["message"].(map[string]interface{})
	toolCalls := message["tool_calls"].([]map[string]interface{})
	function := toolCalls[0]["function"].(map[string]interface{})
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
	choices := result["choices"].([]map[string]interface{})
	if len(choices) != 2 {
		t.Fatalf("choice count = %d, want 2", len(choices))
	}
	for index, want := range []string{"first", "second"} {
		message := choices[index]["message"].(map[string]interface{})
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
	choices := result["choices"].([]map[string]interface{})
	message := choices[0]["message"].(map[string]interface{})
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

	want := map[string]interface{}{
		"id":      "reordered",
		"object":  "chat.completion",
		"created": float64(7),
		"model":   "gpt-4o-mini",
		"choices": []interface{}{
			map[string]interface{}{
				"index": 0,
				"message": map[string]interface{}{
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
	if result["id"] != "chatcmpl-fallback" || result["created"] != 1700000000 || result["model"] != "fallback" {
		t.Fatalf("duplicate metadata was not resolved using the last values: %#v", result)
	}
	choices := result["choices"].([]map[string]interface{})
	if len(choices) != 1 {
		t.Fatalf("duplicate choices produced %d entries, want 1", len(choices))
	}
	message := choices[0]["message"].(map[string]interface{})
	if message["content"] != "fresh" {
		t.Fatalf("duplicate choices retained stale content: %#v", message)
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
	choices, ok := events[0]["choices"].([]interface{})
	if !ok || len(choices) != 1 {
		t.Fatalf("Unexpected choices: %v", events[0]["choices"])
	}
	choice, ok := choices[0].(map[string]interface{})
	if !ok {
		t.Fatalf("Unexpected choice value: %v", choices[0])
	}
	delta, ok := choice["delta"].(map[string]interface{})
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

// testInterfaceEqual compares two interface{} values for equality
func testInterfaceEqual(a, b interface{}) bool {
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
	case map[string]interface{}:
		bv, ok := b.(map[string]interface{})
		return ok && testMapsEqual(av, bv)
	case []interface{}:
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

func jsonDiff(t *testing.T, expected, actual interface{}) string {
	t.Helper()
	normalize := func(value interface{}) interface{} {
		data, err := json.Marshal(value)
		if err != nil {
			t.Fatalf("marshal comparison value: %v", err)
		}
		var normalized interface{}
		if err := json.Unmarshal(data, &normalized); err != nil {
			t.Fatalf("normalize comparison value: %v", err)
		}
		return normalized
	}
	return cmp.Diff(normalize(expected), normalize(actual))
}

func isNumeric(v interface{}) bool {
	switch v.(type) {
	case int, int8, int16, int32, int64, uint, uint8, uint16, uint32, uint64, float32, float64:
		return true
	}
	return false
}

func toFloat64(v interface{}) float64 {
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

func testMapsEqual(a, b map[string]interface{}) bool {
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

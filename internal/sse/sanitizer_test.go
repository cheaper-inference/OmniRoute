package sse

import (
	"bytes"
	"encoding/json"
	"os"
	"testing"
)

func TestStripZeroWidthText(t *testing.T) {
	input := "o\u200Dpencode o\u200D 👨\u200D👩 ارائه\u200Cدهنده \u200B\uFEFF"
	want := "opencode o\u200D 👨\u200D👩 ارائه\u200Cدهنده "
	if got := stripZeroWidthText(input); got != want {
		t.Fatalf("stripZeroWidthText() = %q, want %q", got, want)
	}
	if got := stripZeroWidthText("o\u200D"); got != "o" {
		t.Fatalf("trailing obfuscation marker = %q, want %q", got, "o")
	}
	if got := stripZeroWidthText("\u200Dpencode"); got != "pencode" {
		t.Fatalf("leading obfuscation marker = %q, want %q", got, "pencode")
	}
}

func TestStripZeroWidthTextHandlesAdjacentMarkers(t *testing.T) {
	input := "a\u200C\u200D b\u200B\uFEFFc"
	if got, want := stripZeroWidthText(input), "a\u200C\u200D bc"; got != want {
		t.Fatalf("adjacent zero-width markers = %q, want %q", got, want)
	}
}

func TestSanitizeStreamingChunkFixturesMatchTypeScript(t *testing.T) {
	fixture := loadSanitizerFixturesForBenchmark()["sse_sanitize_20_thinking_chunks"]
	inputs, ok := fixture.Input.([]any)
	if !ok {
		t.Fatalf("unexpected fixture inputs: %T", fixture.Input)
	}
	expected, ok := fixture.Output.([]any)
	if !ok || len(expected) != len(inputs) {
		t.Fatalf("unexpected fixture outputs: %T (%d inputs)", fixture.Output, len(inputs))
	}

	sanitizer := NewSanitizer()
	for i, input := range inputs {
		chunk, ok := input.(map[string]any)
		if !ok {
			t.Fatalf("input %d has type %T", i, input)
		}
		before, err := json.Marshal(chunk)
		if err != nil {
			t.Fatalf("marshal input %d before sanitization: %v", i, err)
		}
		actual := sanitizer.SanitizeStreamingChunk(chunk)
		after, err := json.Marshal(chunk)
		if err != nil {
			t.Fatalf("marshal input %d after sanitization: %v", i, err)
		}
		if !bytes.Equal(before, after) {
			t.Errorf("sanitizing chunk %d mutated its input", i)
		}
		if diff := jsonDiff(t, expected[i], actual); diff != "" {
			t.Errorf("sanitized chunk %d differs from fixture (-want +got):\n%s", i, diff)
		}
	}
}

func TestSanitizeStreamingChunkJSONFixturesMatchTypeScript(t *testing.T) {
	fixture := loadSanitizerFixturesForBenchmark()["sse_sanitize_20_thinking_chunks"]
	inputs, ok := fixture.Input.([]any)
	if !ok {
		t.Fatalf("unexpected fixture inputs: %T", fixture.Input)
	}
	expected, ok := fixture.Output.([]any)
	if !ok || len(expected) != len(inputs) {
		t.Fatalf("unexpected fixture outputs: %T (%d inputs)", fixture.Output, len(expected))
	}

	sanitizer := NewSanitizer()
	for i, input := range inputs {
		chunk, ok := input.(map[string]any)
		if !ok {
			t.Fatalf("input %d has type %T", i, input)
		}
		raw, err := json.Marshal(chunk)
		if err != nil {
			t.Fatalf("marshal input %d: %v", i, err)
		}
		original := append([]byte(nil), raw...)
		actual, err := sanitizer.SanitizeStreamingChunkJSON(raw)
		if err != nil {
			t.Fatalf("sanitize input %d: %v", i, err)
		}
		if !bytes.Equal(raw, original) {
			t.Errorf("sanitizing chunk %d mutated its input", i)
		}
		var actualValue any
		if err := json.Unmarshal(actual, &actualValue); err != nil {
			t.Fatalf("unmarshal sanitized chunk %d: %v", i, err)
		}
		if diff := jsonDiff(t, expected[i], actualValue); diff != "" {
			t.Errorf("sanitized JSON chunk %d differs from fixture (-want +got):\n%s", i, diff)
		}
	}
}

func TestSanitizeStreamingChunkJSONReportsInvalidJSON(t *testing.T) {
	if _, err := NewSanitizer().SanitizeStreamingChunkJSON([]byte(`{"choices":`)); err == nil {
		t.Fatal("expected invalid JSON to return an error")
	}
}

func TestSanitizeStreamingChunkJSONNormalizesAndRemovesFields(t *testing.T) {
	raw := []byte(`{"id":10,"object":"chat.completion.chunk","created":null,"model":"test","usage":null,"system_fingerprint":null,"choices":[{"index":0,"delta":{"content":"a​b"},"finish_reason":"unknown","logprobs":null}]}`)
	original := append([]byte(nil), raw...)
	actual, err := NewSanitizer().SanitizeStreamingChunkJSON(raw)
	if err != nil {
		t.Fatalf("sanitize chunk: %v", err)
	}
	if !bytes.Equal(raw, original) {
		t.Fatal("sanitization mutated the input buffer")
	}
	var result map[string]any
	if err := json.Unmarshal(actual, &result); err != nil {
		t.Fatalf("unmarshal sanitized result: %v", err)
	}
	choices := result["choices"].([]any)
	choice := choices[0].(map[string]any)
	delta := choice["delta"].(map[string]any)
	if result["id"] != "10" || result["created"] != nil || result["usage"] != nil {
		t.Fatalf("top-level normalization failed: %#v", result)
	}
	if delta["content"] != "ab" || choice["finish_reason"] != "stop" {
		t.Fatalf("nested normalization failed: %#v", choice)
	}
	if _, exists := choice["logprobs"]; exists {
		t.Fatalf("null logprobs should be omitted: %#v", choice)
	}
}

func TestSanitizeStreamingChunkFormatsNumericIDsAsDecimalStrings(t *testing.T) {
	input := map[string]any{
		"id":     float64(10),
		"object": "chat.completion.chunk",
		"choices": []any{
			map[string]any{"index": float64(0), "delta": map[string]any{}},
		},
	}
	result := NewSanitizer().SanitizeStreamingChunk(input)
	if got := result["id"]; got != "10" {
		t.Fatalf("numeric ID = %v, want %q", got, "10")
	}
}

func TestSanitizeStreamingChunkOutputDoesNotAliasSimpleInput(t *testing.T) {
	input := map[string]any{
		"id":     float64(1),
		"object": "chat.completion.chunk",
		"choices": []any{
			map[string]any{
				"index": float64(0),
				"delta": map[string]any{"content": "original"},
			},
		},
	}
	output := NewSanitizer().SanitizeStreamingChunk(input)
	outputChoices := output["choices"].([]map[string]any)
	outputDelta := outputChoices[0]["delta"].(map[string]any)
	outputDelta["content"] = "changed"

	inputChoices := input["choices"].([]any)
	inputChoice := inputChoices[0].(map[string]any)
	inputDelta := inputChoice["delta"].(map[string]any)
	if inputDelta["content"] != "original" {
		t.Fatalf("mutating sanitized output also changed input: %#v", input)
	}
}

type sanitizerFixture struct {
	Input  any `json:"input"`
	Output any `json:"output"`
}

func loadSanitizerFixturesForBenchmark() map[string]sanitizerFixture {
	data, err := os.ReadFile("testdata/sanitizer-fixtures.json")
	if err != nil {
		panic("Failed to read sanitizer fixtures: " + err.Error())
	}
	var fixtures map[string]sanitizerFixture
	if err := json.Unmarshal(data, &fixtures); err != nil {
		panic("Failed to parse sanitizer fixtures: " + err.Error())
	}
	return fixtures
}

// BenchmarkSanitize20ThinkingChunks benchmarks sanitizing 20 thinking chunks
func BenchmarkSanitize20ThinkingChunks(b *testing.B) {
	fixtures := loadSanitizerFixturesForBenchmark()
	input := fixtures["sse_sanitize_20_thinking_chunks"].Input
	sanitizer := NewSanitizer()
	b.ResetTimer()
	for i := 0; i < b.N; i++ {
		chunks := input.([]any)
		for _, chunk := range chunks {
			sanitizer.SanitizeStreamingChunk(chunk.(map[string]any))
		}
	}
}

var benchmarkSanitizedChunkJSON []byte

func BenchmarkSanitize20ThinkingChunksJSON(b *testing.B) {
	fixture := loadSanitizerFixturesForBenchmark()["sse_sanitize_20_thinking_chunks"]
	inputs := fixture.Input.([]any)
	rawInputs := make([][]byte, len(inputs))
	for i, input := range inputs {
		raw, err := json.Marshal(input)
		if err != nil {
			b.Fatalf("marshal chunk %d: %v", i, err)
		}
		rawInputs[i] = raw
	}

	sanitizer := NewSanitizer()
	b.ReportAllocs()
	b.ResetTimer()
	for i := 0; i < b.N; i++ {
		for _, raw := range rawInputs {
			var err error
			benchmarkSanitizedChunkJSON, err = sanitizer.SanitizeStreamingChunkJSON(raw)
			if err != nil {
				b.Fatal(err)
			}
		}
	}
}

// BenchmarkSanitizeOpenAIResponse benchmarks sanitizing OpenAI response
func BenchmarkSanitizeOpenAIResponse(b *testing.B) {
	fixtures := loadSanitizerFixturesForBenchmark()
	input := fixtures["sanitize_openai_response"].Input.(map[string]any)
	body := input["body"].(map[string]any)
	options := input["options"].(map[string]any)
	parseTextualReasoningTags := false
	if v, ok := options["parseTextualReasoningTags"].(bool); ok {
		parseTextualReasoningTags = v
	}
	sanitizer := NewSanitizer()
	b.ResetTimer()
	for i := 0; i < b.N; i++ {
		sanitizer.SanitizeOpenAIResponse(body, SanitizeOptions{ParseTextualReasoningTags: parseTextualReasoningTags})
	}
}

func TestSanitizer_ReviewRegressions(t *testing.T) {
	s := NewSanitizer()

	t.Run("missing created uses current time instead of frozen 1700000000", func(t *testing.T) {
		out := s.SanitizeOpenAIResponse(map[string]any{
			"id":      "c1",
			"model":   "m",
			"choices": []any{},
		}, SanitizeOptions{})
		created, ok := out["created"].(int64)
		if !ok || created <= 1700000000 {
			t.Fatalf("expected current unix timestamp, got %T (%#v)", out["created"], out["created"])
		}
	})

	t.Run("normalizes finish_reason to tool_calls for []map[string]any output", func(t *testing.T) {
		out := s.SanitizeOpenAIResponse(map[string]any{
			"id":    "c2",
			"model": "m",
			"choices": []any{
				map[string]any{
					"index": 0,
					"message": map[string]any{
						"role":       "assistant",
						"content":    nil,
						"tool_calls": []any{map[string]any{"id": "call_1", "type": "function", "function": map[string]any{"name": "lookup", "arguments": "{}"}}},
					},
					"finish_reason": "stop",
				},
			},
		}, SanitizeOptions{})
		choices := out["choices"].([]map[string]any)
		if choices[0]["finish_reason"] != "tool_calls" {
			t.Fatalf("finish_reason = %#v, want tool_calls", choices[0]["finish_reason"])
		}
	})

	t.Run("normalizes array and numeric content deltas in streaming chunk", func(t *testing.T) {
		arrChunk := map[string]any{
			"id": "sc1", "model": "m",
			"choices": []any{map[string]any{
				"index": 0,
				"delta": map[string]any{
					"content": []any{
						map[string]any{"type": "thinking", "thinking": "hmm "},
						map[string]any{"type": "text", "text": "hello"},
					},
				},
			}},
		}
		out := s.SanitizeStreamingChunk(arrChunk)
		delta := out["choices"].([]map[string]any)[0]["delta"].(map[string]any)
		if delta["content"] != "hello" || delta["reasoning_content"] != "hmm " {
			t.Fatalf("unexpected normalized array delta: %#v", delta)
		}

		numChunk := map[string]any{
			"id": "sc2", "model": "m",
			"choices": []any{map[string]any{
				"index": 0,
				"delta": map[string]any{"content": float64(7)},
			}},
		}
		outNum := s.SanitizeStreamingChunk(numChunk)
		numDelta := outNum["choices"].([]map[string]any)[0]["delta"].(map[string]any)
		if numDelta["content"] != "7" {
			t.Fatalf("expected numeric content normalized to \"7\", got %#v", numDelta)
		}
	})
}

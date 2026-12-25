package response

import (
	"encoding/json"
	"maps"
	"os"
	"sync"
	"testing"

	"omniroute/internal/translator"
)

type responseFixtureCase struct {
	Name     string
	Input    translateResponseInput
	Expected []map[string]any
}

type translateResponseInput struct {
	SourceFormat string         `json:"sourceFormat"`
	TargetFormat string         `json:"targetFormat"`
	Chunk        map[string]any `json:"chunk"`
	State        any            `json:"state"`
}

func loadResponseFixtures(t *testing.T) map[string]responseFixtureCase {
	t.Helper()
	data, err := os.ReadFile("../testdata/response-fixtures.json")
	if err != nil {
		t.Fatalf("Failed to read fixtures: %v", err)
	}

	var raw map[string]json.RawMessage
	if err := json.Unmarshal(data, &raw); err != nil {
		t.Fatalf("Failed to unmarshal fixtures: %v", err)
	}

	fixtures := make(map[string]responseFixtureCase)
	for name, rawCase := range raw {
		var tc struct {
			Input struct {
				SourceFormat string         `json:"sourceFormat"`
				TargetFormat string         `json:"targetFormat"`
				Chunk        map[string]any `json:"chunk"`
				State        any            `json:"state"`
			} `json:"input"`
			Output []map[string]any `json:"output"`
		}
		if err := json.Unmarshal(rawCase, &tc); err != nil {
			t.Fatalf("Failed to unmarshal fixture %s: %v", name, err)
		}
		fixtures[name] = responseFixtureCase{
			Name: name,
			Input: translateResponseInput{
				SourceFormat: tc.Input.SourceFormat,
				TargetFormat: tc.Input.TargetFormat,
				Chunk:        tc.Input.Chunk,
				State:        tc.Input.State,
			},
			Expected: tc.Output,
		}
	}
	return fixtures
}

func TestResponseTranslators(t *testing.T) {
	fixtures := loadResponseFixtures(t)

	for name, tc := range fixtures {
		t.Run(name, func(t *testing.T) {
			stateMap := make(map[string]any)
			if tc.Input.State != nil {
				if stateMapVal, ok := tc.Input.State.(map[string]any); ok {
					maps.Copy(stateMap, stateMapVal)
				}
				// If state is a string like "initState(OPENAI)", use empty state
			}

			results, err := TranslateResponseEvents(
				tc.Input.SourceFormat, tc.Input.TargetFormat, tc.Input.Chunk, stateMap,
			)
			if err != nil {
				t.Fatalf("Translation failed: %v", err)
			}
			if len(results) != len(tc.Expected) {
				t.Fatalf("event count mismatch for %s: Go emitted %d, TS fixture expects %d",
					name, len(results), len(tc.Expected))
			}
			for i := range tc.Expected {
				got := deepCopyJSON(t, results[i])
				want := deepCopyJSON(t, tc.Expected[i])
				normalizeDynamicFields(got)
				normalizeDynamicFields(want)
				if !jsonEqual(got, want) {
					gotJSON, _ := json.Marshal(got)
					wantJSON, _ := json.Marshal(want)
					t.Errorf("event %d mismatch for %s\nGo: %s\nTS: %s", i, name, gotJSON, wantJSON)
				}
			}
		})
	}
}

func deepCopyJSON(t *testing.T, value any) any {
	t.Helper()
	encoded, err := json.Marshal(value)
	if err != nil {
		t.Fatal(err)
	}
	var result any
	if err := json.Unmarshal(encoded, &result); err != nil {
		t.Fatal(err)
	}
	return result
}

func TestOpenAIToClaudeResponseUsesRequestScopedState(t *testing.T) {
	translate := translator.GetResponseTranslator(translator.FormatOpenAI, translator.FormatClaude)
	if translate == nil {
		t.Fatal("No translator registered for openai -> claude")
	}

	const requests = 32
	var wg sync.WaitGroup
	errs := make(chan string, requests)
	for i := range requests {
		wg.Add(1)
		go func(i int) {
			defer wg.Done()
			id := "chatcmpl-request-" + string(rune('A'+i))
			state := make(map[string]any)
			result, err := translate(map[string]any{
				"id":    id,
				"model": "test-model",
				"choices": []any{
					map[string]any{
						"delta": map[string]any{"content": "hello"},
					},
				},
			}, state)
			if err != nil {
				errs <- err.Error()
				return
			}
			message, _ := result["message"].(map[string]any)
			if result["type"] != "message_start" || message["id"] != "request-"+string(rune('A'+i)) {
				errs <- "response state leaked between requests"
			}
		}(i)
	}
	wg.Wait()
	close(errs)
	for err := range errs {
		t.Error(err)
	}
}

func TestResponseFormatTranslatorsProduceFormatSpecificChunks(t *testing.T) {
	tests := []struct {
		name      string
		translate translator.ResponseTranslator
		chunk     map[string]any
		want      map[string]any
	}{
		{
			name:      "claude to openai",
			translate: claudeToOpenAIResponse,
			chunk: map[string]any{
				"type":    "message_start",
				"message": map[string]any{"id": "msg_direct_case", "model": "claude-test"},
			},
			want: map[string]any{
				"id": "chatcmpl-msg_direct_case", "object": "chat.completion.chunk", "model": "claude-test",
			},
		},
		{
			name:      "openai to claude",
			translate: openaiToClaudeResponse,
			chunk: map[string]any{"id": "chatcmpl-request-12345", "model": "test-model", "choices": []any{
				map[string]any{"delta": map[string]any{"content": "hello"}},
			}},
			want: map[string]any{"type": "message_start"},
		},
		{
			name:      "openai to gemini",
			translate: openaiToGeminiResponse,
			chunk: map[string]any{"choices": []any{
				map[string]any{"delta": map[string]any{"content": "hello"}},
			}},
			want: map[string]any{"candidates": []any{
				map[string]any{"content": map[string]any{
					"role": "model", "parts": []any{map[string]any{"text": "hello"}},
				}, "index": 0},
			}},
		},
		{
			name:      "gemini to claude",
			translate: geminiToClaudeResponse,
			chunk: map[string]any{"candidates": []any{
				map[string]any{"content": map[string]any{
					"parts": []any{map[string]any{"text": "hello"}},
				}},
			}},
			want: map[string]any{"type": "message_start"},
		},
		{
			name:      "openai to antigravity",
			translate: openaiToAntigravityResponse,
			chunk: map[string]any{"id": "chatcmpl-test", "model": "test-model", "choices": []any{
				map[string]any{"delta": map[string]any{"content": "hello"}},
			}},
			want: map[string]any{"response": map[string]any{
				"candidates": []any{map[string]any{
					"content": map[string]any{"role": "model", "parts": []any{map[string]any{"text": "hello"}}},
					"index":   0,
				}},
				"modelVersion": "test-model", "responseId": "chatcmpl-test",
			}},
		},
		{
			name:      "openai to responses",
			translate: openaiToOpenAIResponsesResponse,
			chunk: map[string]any{"id": "chatcmpl-test", "model": "test-model", "choices": []any{
				map[string]any{"delta": map[string]any{"content": "hello"}},
			}},
			want: map[string]any{"type": "response.created"},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got, err := tt.translate(tt.chunk, make(map[string]any))
			if err != nil {
				t.Fatal(err)
			}
			for key, value := range tt.want {
				if got == nil || !jsonEqual(got[key], value) {
					t.Errorf("field %q mismatch: got %#v, want %#v", key, got[key], value)
				}
			}
		})
	}
}

func TestOpenAIToGeminiSSEAccumulatesToolCallChunks(t *testing.T) {
	state := make(map[string]any)
	translate := openaiToGeminiSSEResponse
	first, err := translate(map[string]any{"choices": []any{map[string]any{
		"delta": map[string]any{"tool_calls": []any{map[string]any{
			"index": 0, "id": "call_1", "function": map[string]any{"name": "lookup", "arguments": `{"q":`},
		}}},
	}}}, state)
	if err != nil || first != nil {
		t.Fatalf("unexpected first tool fragment result=%v err=%v", first, err)
	}
	second, err := translate(map[string]any{"choices": []any{map[string]any{
		"delta": map[string]any{"tool_calls": []any{map[string]any{
			"index": 0, "function": map[string]any{"arguments": `"x"}`},
		}}},
	}}}, state)
	if err != nil || second != nil {
		t.Fatalf("unexpected second tool fragment result=%v err=%v", second, err)
	}
	result, err := translate(map[string]any{"choices": []any{map[string]any{
		"delta": map[string]any{}, "finish_reason": "tool_calls",
	}}}, state)
	if err != nil {
		t.Fatal(err)
	}
	candidate := result["candidates"].([]any)[0].(map[string]any)
	parts := candidate["content"].(map[string]any)["parts"].([]any)
	call := parts[0].(map[string]any)["functionCall"].(map[string]any)
	if call["name"] != "lookup" || !jsonEqual(call["args"], map[string]any{"q": "x"}) {
		t.Fatalf("unexpected SSE function call: %#v", call)
	}
}

func TestGeminiToClaudeStreamsTextAndFinish(t *testing.T) {
	state := make(map[string]any)
	start, err := geminiToClaudeResponseEvents(map[string]any{
		"candidates": []any{map[string]any{
			"content": map[string]any{"parts": []any{map[string]any{"text": "first"}}},
		}},
	}, state)
	if err != nil || len(start) != 3 || start[0]["type"] != "message_start" ||
		start[1]["type"] != "content_block_start" || start[2]["type"] != "content_block_delta" {
		t.Fatalf("message/text events=%#v err=%v", start, err)
	}
	text, err := geminiToClaudeResponseEvents(map[string]any{
		"candidates": []any{map[string]any{
			"content": map[string]any{"parts": []any{map[string]any{"text": "answer"}}},
		}},
	}, state)
	if err != nil || len(text) != 1 || text[0]["type"] != "content_block_delta" ||
		text[0]["delta"].(map[string]any)["text"] != "answer" {
		t.Fatalf("text event=%#v err=%v", text, err)
	}
	finish, err := geminiToClaudeResponseEvents(map[string]any{
		"candidates": []any{map[string]any{
			"content": map[string]any{"parts": []any{}}, "finishReason": "STOP",
		}},
	}, state)
	if err != nil || len(finish) != 3 || finish[0]["type"] != "content_block_stop" ||
		finish[1]["type"] != "message_delta" ||
		finish[1]["delta"].(map[string]any)["stop_reason"] != "end_turn" ||
		finish[2]["type"] != "message_stop" {
		t.Fatalf("finish event=%#v err=%v", finish, err)
	}
}

func TestOpenAIToAntigravityEmitsFinishAndUsage(t *testing.T) {
	state := make(map[string]any)
	_, err := openaiToAntigravityResponse(map[string]any{
		"id": "chatcmpl-ag", "model": "gemini-test",
		"choices": []any{map[string]any{"delta": map[string]any{"content": "answer"}}},
	}, state)
	if err != nil {
		t.Fatal(err)
	}
	result, err := openaiToAntigravityResponse(map[string]any{
		"choices": []any{map[string]any{
			"delta": map[string]any{}, "finish_reason": "stop",
		}},
		"usage": map[string]any{"prompt_tokens": 2, "completion_tokens": 1, "total_tokens": 3},
	}, state)
	if err != nil {
		t.Fatal(err)
	}
	response := result["response"].(map[string]any)
	candidate := response["candidates"].([]any)[0].(map[string]any)
	if response["responseId"] != "chatcmpl-ag" || candidate["finishReason"] != "STOP" {
		t.Fatalf("unexpected Antigravity terminal chunk: %#v", result)
	}
	if response["usageMetadata"].(map[string]any)["totalTokenCount"] != 3 {
		t.Fatalf("usage missing from terminal response: %#v", response)
	}
}

func TestResponsesTransformerTextStreamMatchesSourceEvents(t *testing.T) {
	input := map[string]any{
		"id": "chatcmpl-transformer-case",
		"choices": []any{map[string]any{
			"index":         0,
			"delta":         map[string]any{"content": "hello"},
			"finish_reason": "stop",
		}},
		"usage": map[string]any{"prompt_tokens": 2, "completion_tokens": 1, "total_tokens": 3},
	}
	state := map[string]any{"created": 123}
	got, err := responsesTransformerEvents(input, state)
	if err != nil {
		t.Fatal(err)
	}
	want := []map[string]any{
		{"type": "response.created", "sequence_number": 1, "response": map[string]any{
			"id": "resp_chatcmpl-transformer-case", "object": "response", "created_at": 123,
			"status": "in_progress", "background": false, "error": nil, "output": []any{},
		}},
		{"type": "response.in_progress", "sequence_number": 2, "response": map[string]any{
			"id": "resp_chatcmpl-transformer-case", "object": "response", "created_at": 123,
			"status": "in_progress", "background": false, "error": nil, "output": []any{},
		}},
		{"type": "response.output_item.added", "sequence_number": 3, "output_index": 0,
			"item": map[string]any{
				"id": "msg_resp_chatcmpl-transformer-case_0", "type": "message", "content": []any{},
				"role": "assistant", "status": "in_progress",
			}},
		{"type": "response.content_part.added", "sequence_number": 4,
			"item_id": "msg_resp_chatcmpl-transformer-case_0", "output_index": 0, "content_index": 0,
			"part": map[string]any{"type": "output_text", "annotations": []any{}, "logprobs": []any{}, "text": ""},
		},
		{"type": "response.output_text.delta", "sequence_number": 5,
			"item_id": "msg_resp_chatcmpl-transformer-case_0", "output_index": 0, "content_index": 0,
			"delta": "hello", "logprobs": []any{},
		},
		{"type": "response.output_text.done", "sequence_number": 6,
			"item_id": "msg_resp_chatcmpl-transformer-case_0", "output_index": 0, "content_index": 0,
			"text": "hello", "logprobs": []any{},
		},
		{"type": "response.content_part.done", "sequence_number": 7,
			"item_id": "msg_resp_chatcmpl-transformer-case_0", "output_index": 0, "content_index": 0,
			"part": map[string]any{"type": "output_text", "annotations": []any{}, "logprobs": []any{}, "text": "hello"},
		},
		{"type": "response.output_item.done", "sequence_number": 8, "output_index": 0,
			"item": map[string]any{
				"id": "msg_resp_chatcmpl-transformer-case_0", "type": "message",
				"content": []any{map[string]any{
					"type": "output_text", "annotations": []any{}, "logprobs": []any{}, "text": "hello",
				}},
				"role": "assistant", "status": "completed",
			}},
		{"type": "response.completed", "sequence_number": 9, "response": map[string]any{
			"id": "resp_chatcmpl-transformer-case", "object": "response", "created_at": 123,
			"status": "completed", "background": false, "error": nil,
			"output": []any{map[string]any{
				"id": "msg_resp_chatcmpl-transformer-case_0", "type": "message",
				"content": []any{map[string]any{
					"type": "output_text", "annotations": []any{}, "logprobs": []any{}, "text": "hello",
				}},
				"role": "assistant", "status": "completed",
			}},
			"usage": map[string]any{
				"input_tokens": 2, "input_tokens_details": map[string]any{"cached_tokens": 0},
				"output_tokens": 1, "output_tokens_details": map[string]any{"reasoning_tokens": 0},
				"total_tokens": 3,
			},
		}},
	}
	if len(got) != len(want) {
		t.Fatalf("event count mismatch: Go emitted %d, source expects %d", len(got), len(want))
	}
	for i := range want {
		if !jsonEqual(got[i], want[i]) {
			gotJSON, _ := json.Marshal(got[i])
			wantJSON, _ := json.Marshal(want[i])
			t.Errorf("event %d mismatch\nGo: %s\nsource: %s", i, gotJSON, wantJSON)
		}
	}
	routedEvents, err := TranslateResponseEvents(
		translator.FormatOpenAI, translator.FormatOpenAIResponses, input, map[string]any{"created": 123},
	)
	if err != nil {
		t.Fatal(err)
	}
	if len(routedEvents) != len(want) {
		t.Fatalf("streaming API event count=%d, want %d", len(routedEvents), len(want))
	}
	for i := range want {
		if !jsonEqual(routedEvents[i], want[i]) {
			t.Errorf("streaming API event %d differs from direct transformer output", i)
		}
	}
	firstEvent, err := responsesTransformerResponse(input, map[string]any{"created": 123})
	if err != nil {
		t.Fatal(err)
	}
	if !jsonEqual(firstEvent, want[0]) {
		t.Fatalf("direct compatibility event mismatch: got %#v, want %#v", firstEvent, want[0])
	}
}

func TestResponsesTransformerDefersCompletionForTrailingUsage(t *testing.T) {
	state := map[string]any{"created": 123}
	startEvents, err := responsesTransformerEvents(map[string]any{
		"id": "chatcmpl-deferred",
		"choices": []any{map[string]any{
			"delta": map[string]any{"content": "answer"},
		}},
	}, state)
	if err != nil || len(startEvents) != 5 {
		t.Fatalf("initial content events=%d err=%v, want 5 events", len(startEvents), err)
	}
	finishEvents, err := responsesTransformerEvents(map[string]any{
		"choices": []any{map[string]any{
			"delta": map[string]any{}, "finish_reason": "stop",
		}},
	}, state)
	if err != nil || len(finishEvents) != 3 {
		t.Fatalf("finish events=%d err=%v, want 3 text-close events", len(finishEvents), err)
	}
	trailingUsage, err := responsesTransformerEvents(map[string]any{
		"choices": []any{},
		"usage":   map[string]any{"prompt_tokens": 4, "completion_tokens": 2, "total_tokens": 6},
	}, state)
	if err != nil || len(trailingUsage) != 1 || trailingUsage[0]["type"] != "response.completed" {
		t.Fatalf("trailing usage result=%#v err=%v", trailingUsage, err)
	}
	if trailingUsage[0]["sequence_number"] != 9 {
		t.Fatalf("completion sequence=%v, want 9", trailingUsage[0]["sequence_number"])
	}
	if events, err := responsesTransformerEvents(nil, state); err != nil || len(events) != 0 {
		t.Fatalf("completion repeated after flush: events=%v err=%v", events, err)
	}
}

func TestOpenAIResponsesEmitsCompleteTextEventSequence(t *testing.T) {
	input := map[string]any{
		"id": "chatcmpl-native-responses", "model": "gpt-test",
		"choices": []any{map[string]any{
			"index": 0, "delta": map[string]any{"content": "hello"}, "finish_reason": "stop",
		}},
		"usage": map[string]any{"prompt_tokens": 2, "completion_tokens": 1, "total_tokens": 3},
	}
	events, err := openaiToOpenAIResponsesEvents(input, map[string]any{"created": 123})
	if err != nil {
		t.Fatal(err)
	}
	wantTypes := []string{
		"response.created", "response.in_progress", "response.output_item.added",
		"response.content_part.added", "response.output_text.delta",
		"response.output_text.done", "response.content_part.done", "response.output_item.done",
		"response.completed",
	}
	if len(events) != len(wantTypes) {
		t.Fatalf("event count=%d, want %d: %#v", len(events), len(wantTypes), events)
	}
	for i, eventType := range wantTypes {
		if events[i]["type"] != eventType || events[i]["sequence_number"] != i+1 {
			t.Errorf("event %d = type %v sequence %v; want %s sequence %d",
				i, events[i]["type"], events[i]["sequence_number"], eventType, i+1)
		}
	}
	if events[0]["response"].(map[string]any)["model"] != "gpt-test" {
		t.Errorf("model missing from response.created: %#v", events[0])
	}
	if events[4]["delta"] != "hello" {
		t.Errorf("text delta lost: %#v", events[4])
	}
	completed := events[8]["response"].(map[string]any)
	if completed["status"] != "completed" || completed["usage"].(map[string]any)["total_tokens"] != 3 {
		t.Errorf("unexpected terminal response: %#v", completed)
	}
}

func TestClaudeToOpenAIResponseRetainsMessageIdentityAcrossChunks(t *testing.T) {
	translate := translator.GetResponseTranslator(translator.FormatClaude, translator.FormatOpenAI)
	if translate == nil {
		t.Fatal("No translator registered for claude -> openai")
	}
	state := make(map[string]any)
	_, err := translate(map[string]any{
		"type":    "message_start",
		"message": map[string]any{"id": "msg_request", "model": "claude-test"},
	}, state)
	if err != nil {
		t.Fatal(err)
	}
	result, err := translate(map[string]any{
		"type": "content_block_delta", "index": 0,
		"delta": map[string]any{"type": "text_delta", "text": "hello"},
	}, state)
	if err != nil {
		t.Fatal(err)
	}
	if result["id"] != "chatcmpl-msg_request" || result["model"] != "claude-test" {
		t.Fatalf("state was not retained: got id=%v model=%v", result["id"], result["model"])
	}
}

func TestClaudeToOpenAIResumesToolArgumentDeltas(t *testing.T) {
	translate := translator.GetResponseTranslator(translator.FormatClaude, translator.FormatOpenAI)
	state := make(map[string]any)
	_, err := translate(map[string]any{
		"type": "content_block_start", "index": 0,
		"content_block": map[string]any{"type": "tool_use", "id": "call_1", "name": "lookup"},
	}, state)
	if err != nil {
		t.Fatal(err)
	}
	result, err := translate(map[string]any{
		"type": "content_block_delta", "index": 0,
		"delta": map[string]any{"type": "input_json_delta", "partial_json": `{"q":"x"}`},
	}, state)
	if err != nil {
		t.Fatal(err)
	}
	choices := result["choices"].([]any)
	choice := choices[0].(map[string]any)
	delta := choice["delta"].(map[string]any)
	calls := delta["tool_calls"].([]any)
	call := calls[0].(map[string]any)
	function := call["function"].(map[string]any)
	if function["arguments"] != `{"q":"x"}` {
		t.Fatalf("unexpected tool arguments: %v", function["arguments"])
	}
}

func TestClaudeToOpenAIRejectsMalformedEventObjectsWithoutPanicking(t *testing.T) {
	tests := []struct {
		name  string
		chunk map[string]any
	}{
		{
			name:  "message start",
			chunk: map[string]any{"type": "message_start", "message": "invalid"},
		},
		{
			name:  "content block start",
			chunk: map[string]any{"type": "content_block_start", "content_block": "invalid"},
		},
		{
			name:  "content block delta",
			chunk: map[string]any{"type": "content_block_delta", "delta": "invalid"},
		},
		{
			name: "message delta usage details",
			chunk: map[string]any{
				"type": "message_delta", "delta": map[string]any{},
				"usage": map[string]any{
					"input_tokens": 1, "output_tokens": 1, "output_tokens_details": "invalid",
				},
			},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			defer func() {
				if recovered := recover(); recovered != nil {
					t.Errorf("translator panicked: %v", recovered)
				}
			}()
			if _, err := claudeToOpenAIResponseEvents(tt.chunk, make(map[string]any)); err == nil {
				t.Fatal("expected malformed event error")
			}
		})
	}
}

func TestClaudeToOpenAIAcceptsUsageWithoutOptionalOutputDetails(t *testing.T) {
	_, err := claudeToOpenAIResponseEvents(map[string]any{
		"type": "message_delta", "delta": map[string]any{"stop_reason": "end_turn"},
		"usage": map[string]any{"input_tokens": 1, "output_tokens": 1},
	}, make(map[string]any))
	if err != nil {
		t.Fatalf("valid usage without optional output details failed: %v", err)
	}
}

func TestOpenAIToGeminiMapsUsageWithoutOptionalDetails(t *testing.T) {
	translate := translator.GetResponseTranslator(translator.FormatOpenAI, translator.FormatGemini)
	chunk := map[string]any{
		"model": "gemini-test",
		"choices": []any{map[string]any{
			"delta": map[string]any{}, "finish_reason": "stop",
		}},
		"usage": map[string]any{
			"prompt_tokens": 2, "completion_tokens": 3, "total_tokens": 5,
		},
	}
	result, err := translate(chunk, make(map[string]any))
	if err != nil {
		t.Fatal(err)
	}
	candidates := result["candidates"].([]any)
	candidate := candidates[0].(map[string]any)
	if candidate["finishReason"] != "STOP" {
		t.Fatalf("unexpected finish reason: %v", candidate["finishReason"])
	}
	if result["usageMetadata"].(map[string]any)["totalTokenCount"] != 5 {
		t.Fatalf("unexpected usage metadata: %#v", result["usageMetadata"])
	}
}

func TestOpenAIToClaudeStreamsToolCallBlocks(t *testing.T) {
	translate := translator.GetResponseTranslator(translator.FormatOpenAI, translator.FormatClaude)
	state := make(map[string]any)
	_, err := translate(map[string]any{
		"id": "chatcmpl-tool-request", "model": "test-model",
		"choices": []any{map[string]any{"delta": map[string]any{"role": "assistant"}}},
	}, state)
	if err != nil {
		t.Fatal(err)
	}
	result, err := translate(map[string]any{
		"choices": []any{map[string]any{
			"delta": map[string]any{"tool_calls": []any{map[string]any{
				"index": 0, "id": "call_1", "function": map[string]any{"name": "lookup", "arguments": ""},
			}}},
		}},
	}, state)
	if err != nil {
		t.Fatal(err)
	}
	if result == nil {
		t.Fatal("expected tool block event")
	}
	block, _ := result["content_block"].(map[string]any)
	if result["type"] != "content_block_start" || block["type"] != "tool_use" || block["name"] != "lookup" {
		t.Fatalf("unexpected tool block: %#v", result)
	}
}

func TestOpenAIToClaudeEventsPreserveFirstAndTerminalText(t *testing.T) {
	state := make(map[string]any)
	first, err := openaiToClaudeResponseEvents(map[string]any{
		"id": "chatcmpl-streaming-123", "model": "claude-test",
		"choices": []any{map[string]any{
			"delta": map[string]any{"content": "hello"},
		}},
	}, state)
	if err != nil || len(first) != 3 ||
		first[0]["type"] != "message_start" ||
		first[1]["type"] != "content_block_start" ||
		first[2]["type"] != "content_block_delta" {
		t.Fatalf("first text events=%#v err=%v", first, err)
	}
	delta, err := openaiToClaudeResponseEvents(map[string]any{
		"choices": []any{map[string]any{
			"delta": map[string]any{"content": " world"},
		}},
	}, state)
	if err != nil || len(delta) != 1 ||
		delta[0]["delta"].(map[string]any)["text"] != " world" {
		t.Fatalf("subsequent text event=%#v err=%v", delta, err)
	}
	finish, err := openaiToClaudeResponseEvents(map[string]any{
		"choices": []any{map[string]any{
			"delta": map[string]any{}, "finish_reason": "stop",
		}},
		"usage": map[string]any{"prompt_tokens": 2, "completion_tokens": 2},
	}, state)
	if err != nil || len(finish) != 3 ||
		finish[0]["type"] != "content_block_stop" ||
		finish[1]["type"] != "message_delta" || finish[2]["type"] != "message_stop" {
		t.Fatalf("terminal events=%#v err=%v", finish, err)
	}
}

func TestOpenAIToClaudeClosesToolBlocksAtFinish(t *testing.T) {
	state := make(map[string]any)
	start, err := openaiToClaudeResponseEvents(map[string]any{
		"choices": []any{map[string]any{"delta": map[string]any{
			"tool_calls": []any{map[string]any{
				"index": 0, "id": "call_1", "function": map[string]any{"name": "lookup"},
			}},
		}}},
	}, state)
	if err != nil || len(start) != 2 || start[1]["type"] != "content_block_start" {
		t.Fatalf("tool start events=%#v err=%v", start, err)
	}
	delta, err := openaiToClaudeResponseEvents(map[string]any{
		"choices": []any{map[string]any{"delta": map[string]any{
			"tool_calls": []any{map[string]any{
				"index": 0, "function": map[string]any{"arguments": `{"q":"x"}`},
			}},
		}}},
	}, state)
	if err != nil || len(delta) != 1 || delta[0]["type"] != "content_block_delta" {
		t.Fatalf("tool delta events=%#v err=%v", delta, err)
	}
	finish, err := openaiToClaudeResponseEvents(map[string]any{
		"choices": []any{map[string]any{
			"delta": map[string]any{}, "finish_reason": "tool_calls",
		}},
	}, state)
	if err != nil {
		t.Fatalf("tool finish error=%v", err)
	}
	eof, err := openaiToClaudeResponseEvents(nil, state)
	if err != nil {
		t.Fatalf("tool eof error=%v", err)
	}
	finish = append(finish, eof...)
	if len(finish) != 3 || finish[0]["type"] != "content_block_stop" ||
		finish[0]["index"] != start[1]["index"] || finish[1]["type"] != "message_delta" ||
		finish[2]["type"] != "message_stop" {
		t.Fatalf("tool finish events=%#v err=%v", finish, err)
	}
}

func jsonEqual(a, b any) bool {
	aBytes, _ := json.Marshal(a)
	bBytes, _ := json.Marshal(b)
	var aNorm, bNorm any
	json.Unmarshal(aBytes, &aNorm)
	json.Unmarshal(bBytes, &bNorm)
	return compareJSON(aNorm, bNorm)
}

func normalizeDynamicFields(v any) {
	if m, ok := v.(map[string]any); ok {
		// Remove or normalize dynamic fields
		delete(m, "created")
		// Normalize id field - if it starts with "chatcmpl-", normalize it
		if id, ok := m["id"].(string); ok {
			if len(id) > 9 && id[:9] == "chatcmpl-" {
				m["id"] = "chatcmpl-normalized"
			}
		}
		if model, ok := m["model"]; ok && model == nil {
			delete(m, "model")
		}
		if model, ok := m["model"]; ok && model == "" {
			delete(m, "model")
		}
		if choices, ok := m["choices"].([]any); ok {
			for _, choice := range choices {
				if cm, ok := choice.(map[string]any); ok {
					normalizeDynamicFields(cm)
				}
			}
		}
	}
}

func compareJSON(a, b any) bool {
	switch aVal := a.(type) {
	case map[string]any:
		bVal, ok := b.(map[string]any)
		if !ok {
			return false
		}
		if len(aVal) != len(bVal) {
			return false
		}
		for k, v := range aVal {
			bv, ok := bVal[k]
			if !ok || !compareJSON(v, bv) {
				return false
			}
		}
		return true
	case []any:
		bVal, ok := b.([]any)
		if !ok || len(aVal) != len(bVal) {
			return false
		}
		for i, v := range aVal {
			if !compareJSON(v, bVal[i]) {
				return false
			}
		}
		return true
	default:
		aBytes, _ := json.Marshal(a)
		bBytes, _ := json.Marshal(b)
		return string(aBytes) == string(bBytes)
	}
}

// Benchmarks matching BASELINE_BENCHMARKS.md §5.1
func BenchmarkClaudeToOpenAIResponseChunk(b *testing.B) {
	fixtures := loadResponseFixtures(&testing.T{})
	tc := fixtures["claude_to_openai_response_chunk"]
	b.ResetTimer()
	for i := 0; i < b.N; i++ {
		stateMap := make(map[string]any)
		_, _ = translator.GetResponseTranslator(tc.Input.SourceFormat, tc.Input.TargetFormat)(tc.Input.Chunk, stateMap)
	}
}

func BenchmarkGeminiToOpenAIResponseChunk(b *testing.B) {
	fixtures := loadResponseFixtures(&testing.T{})
	tc := fixtures["gemini_to_openai_response_chunk"]
	b.ResetTimer()
	for i := 0; i < b.N; i++ {
		stateMap := make(map[string]any)
		_, _ = translator.GetResponseTranslator(tc.Input.SourceFormat, tc.Input.TargetFormat)(tc.Input.Chunk, stateMap)
	}
}

func TestOpenAIToClaudeClosesThinkingBlock(t *testing.T) {
	t.Run("multi-chunk reasoning closes before text and finish", func(t *testing.T) {
		state := make(map[string]any)
		e1, err := openaiToClaudeResponseEvents(map[string]any{
			"id": "chatcmpl-think-1", "model": "claude-test",
			"choices": []any{map[string]any{"delta": map[string]any{"reasoning_content": "step 1"}}},
		}, state)
		if err != nil {
			t.Fatalf("chunk 1 error: %v", err)
		}
		if len(e1) != 3 || e1[0]["type"] != "message_start" || e1[1]["type"] != "content_block_start" || e1[2]["type"] != "content_block_delta" {
			t.Fatalf("unexpected chunk 1 events: %#v", e1)
		}
		if e1[1]["index"] != 0 || e1[2]["index"] != 0 {
			t.Fatalf("expected thinking block index 0, got %#v", e1)
		}

		e2, err := openaiToClaudeResponseEvents(map[string]any{
			"choices": []any{map[string]any{"delta": map[string]any{"reasoning_content": " step 2"}}},
		}, state)
		if err != nil {
			t.Fatalf("chunk 2 error: %v", err)
		}
		if len(e2) != 1 || e2[0]["type"] != "content_block_delta" || e2[0]["index"] != 0 {
			t.Fatalf("expected single thinking delta on index 0, got %#v", e2)
		}

		e3, err := openaiToClaudeResponseEvents(map[string]any{
			"choices": []any{map[string]any{"delta": map[string]any{"content": "answer"}}},
		}, state)
		if err != nil {
			t.Fatalf("chunk 3 error: %v", err)
		}
		if len(e3) != 3 || e3[0]["type"] != "content_block_stop" || e3[0]["index"] != 0 ||
			e3[1]["type"] != "content_block_start" || e3[1]["index"] != 1 ||
			e3[2]["type"] != "content_block_delta" || e3[2]["index"] != 1 {
			t.Fatalf("expected thinking stop(0) before text start/delta(1), got %#v", e3)
		}
	})

	t.Run("reasoning closes before tool_calls", func(t *testing.T) {
		state := make(map[string]any)
		if _, err := openaiToClaudeResponseEvents(map[string]any{
			"id": "chatcmpl-think-2", "model": "claude-test",
			"choices": []any{map[string]any{"delta": map[string]any{"reasoning_content": "need tool"}}},
		}, state); err != nil {
			t.Fatalf("chunk 1 error: %v", err)
		}
		e2, err := openaiToClaudeResponseEvents(map[string]any{
			"choices": []any{map[string]any{"delta": map[string]any{
				"tool_calls": []any{map[string]any{
					"index": 0, "id": "call_1", "function": map[string]any{"name": "lookup"},
				}},
			}}},
		}, state)
		if err != nil {
			t.Fatalf("chunk 2 error: %v", err)
		}
		if len(e2) != 2 || e2[0]["type"] != "content_block_stop" || e2[0]["index"] != 0 ||
			e2[1]["type"] != "content_block_start" || e2[1]["index"] != 1 {
			t.Fatalf("expected thinking stop(0) before tool_use start(1), got %#v", e2)
		}
	})

	t.Run("reasoning closes at finish_reason", func(t *testing.T) {
		state := make(map[string]any)
		if _, err := openaiToClaudeResponseEvents(map[string]any{
			"id": "chatcmpl-think-3", "model": "claude-test",
			"choices": []any{map[string]any{"delta": map[string]any{"reasoning_content": "done thinking"}}},
		}, state); err != nil {
			t.Fatalf("chunk 1 error: %v", err)
		}
		e2, err := openaiToClaudeResponseEvents(map[string]any{
			"choices": []any{map[string]any{"delta": map[string]any{}, "finish_reason": "stop"}},
		}, state)
		if err != nil {
			t.Fatalf("chunk 2 error: %v", err)
		}
		eof, err := openaiToClaudeResponseEvents(nil, state)
		if err != nil {
			t.Fatalf("eof error: %v", err)
		}
		e2 = append(e2, eof...)
		if len(e2) != 3 || e2[0]["type"] != "content_block_stop" || e2[0]["index"] != 0 ||
			e2[1]["type"] != "message_delta" || e2[2]["type"] != "message_stop" {
			t.Fatalf("expected thinking stop(0) before message_delta/message_stop, got %#v", e2)
		}
	})
}

func TestOpenAIToClaudeEmitsInitialToolArguments(t *testing.T) {
	collectPartialJSON := func(events []map[string]any) string {
		var out string
		for _, ev := range events {
			if ev["type"] == "content_block_delta" {
				if d, ok := ev["delta"].(map[string]any); ok && d["type"] == "input_json_delta" {
					if s, ok := d["partial_json"].(string); ok {
						out += s
					}
				}
			}
		}
		return out
	}

	t.Run("initial arguments emitted even when no later fragment arrives", func(t *testing.T) {
		state := make(map[string]any)
		var all []map[string]any
		e1, err := openaiToClaudeResponseEvents(map[string]any{
			"id": "chatcmpl-tool-init-1", "model": "claude-test",
			"choices": []any{map[string]any{"delta": map[string]any{
				"tool_calls": []any{map[string]any{
					"index": 0, "id": "call_1",
					"function": map[string]any{"name": "lookup", "arguments": `{"q":"x"}`},
				}},
			}}},
		}, state)
		if err != nil {
			t.Fatalf("chunk 1 error: %v", err)
		}
		all = append(all, e1...)

		e2, err := openaiToClaudeResponseEvents(map[string]any{
			"choices": []any{map[string]any{"delta": map[string]any{}, "finish_reason": "tool_calls"}},
		}, state)
		if err != nil {
			t.Fatalf("chunk 2 error: %v", err)
		}
		all = append(all, e2...)

		if got := collectPartialJSON(all); got != `{"q":"x"}` {
			t.Fatalf("partial_json = %q, want %q (events=%#v)", got, `{"q":"x"}`, all)
		}
		// Must appear before content_block_stop.
		deltaIdx, stopIdx := -1, -1
		for i, ev := range all {
			if ev["type"] == "content_block_delta" && deltaIdx < 0 {
				deltaIdx = i
			}
			if ev["type"] == "content_block_stop" && stopIdx < 0 {
				stopIdx = i
			}
		}
		if deltaIdx < 0 || stopIdx < 0 || deltaIdx >= stopIdx {
			t.Fatalf("expected input_json_delta before content_block_stop, deltaIdx=%d stopIdx=%d events=%#v", deltaIdx, stopIdx, all)
		}
	})

	t.Run("fragmented arguments are emitted exactly once without duplication", func(t *testing.T) {
		state := make(map[string]any)
		var all []map[string]any
		e1, err := openaiToClaudeResponseEvents(map[string]any{
			"id": "chatcmpl-tool-init-2", "model": "claude-test",
			"choices": []any{map[string]any{"delta": map[string]any{
				"tool_calls": []any{map[string]any{
					"index": 0, "id": "call_1",
					"function": map[string]any{"name": "lookup", "arguments": `{"q":`},
				}},
			}}},
		}, state)
		if err != nil {
			t.Fatalf("chunk 1 error: %v", err)
		}
		all = append(all, e1...)

		e2, err := openaiToClaudeResponseEvents(map[string]any{
			"choices": []any{map[string]any{"delta": map[string]any{
				"tool_calls": []any{map[string]any{
					"index": 0, "function": map[string]any{"arguments": `"x"}`},
				}},
			}}},
		}, state)
		if err != nil {
			t.Fatalf("chunk 2 error: %v", err)
		}
		all = append(all, e2...)

		e3, err := openaiToClaudeResponseEvents(map[string]any{
			"choices": []any{map[string]any{"delta": map[string]any{}, "finish_reason": "tool_calls"}},
		}, state)
		if err != nil {
			t.Fatalf("chunk 3 error: %v", err)
		}
		all = append(all, e3...)

		if got := collectPartialJSON(all); got != `{"q":"x"}` {
			t.Fatalf("partial_json = %q, want %q (events=%#v)", got, `{"q":"x"}`, all)
		}
	})

	t.Run("single chunk with initial arguments and finish_reason", func(t *testing.T) {
		state := make(map[string]any)
		events, err := openaiToClaudeResponseEvents(map[string]any{
			"id": "chatcmpl-tool-init-3", "model": "claude-test",
			"choices": []any{map[string]any{
				"delta": map[string]any{
					"tool_calls": []any{map[string]any{
						"index": 0, "id": "call_1",
						"function": map[string]any{"name": "lookup", "arguments": `{"q":"x"}`},
					}},
				},
				"finish_reason": "tool_calls",
			}},
		}, state)
		if err != nil {
			t.Fatalf("error: %v", err)
		}
		if got := collectPartialJSON(events); got != `{"q":"x"}` {
			t.Fatalf("partial_json = %q, want %q (events=%#v)", got, `{"q":"x"}`, events)
		}
	})
}

func TestOpenAIToClaudeRetainsIdOnlyToolCallUntilNameArrives(t *testing.T) {
	t.Run("id-only then name then arguments", func(t *testing.T) {
		state := make(map[string]any)
		e1, err := openaiToClaudeResponseEvents(map[string]any{
			"id": "chatcmpl-tool-idonly-1", "model": "claude-test",
			"choices": []any{map[string]any{"delta": map[string]any{
				"tool_calls": []any{map[string]any{
					"index": 0, "id": "call_retained",
				}},
			}}},
		}, state)
		if err != nil {
			t.Fatalf("chunk 1 error: %v", err)
		}
		for _, ev := range e1 {
			if ev["type"] == "content_block_start" {
				t.Fatalf("id-only fragment must not emit content_block_start, got %#v", e1)
			}
		}

		e2, err := openaiToClaudeResponseEvents(map[string]any{
			"choices": []any{map[string]any{"delta": map[string]any{
				"tool_calls": []any{map[string]any{
					"index": 0, "function": map[string]any{"name": "lookup"},
				}},
			}}},
		}, state)
		if err != nil {
			t.Fatalf("chunk 2 error: %v", err)
		}
		if len(e2) != 1 || e2[0]["type"] != "content_block_start" {
			t.Fatalf("expected content_block_start when name arrives, got %#v", e2)
		}
		cb := e2[0]["content_block"].(map[string]any)
		if cb["type"] != "tool_use" || cb["id"] != "call_retained" || cb["name"] != "lookup" {
			t.Fatalf("unexpected tool_use block: %#v", cb)
		}

		e3, err := openaiToClaudeResponseEvents(map[string]any{
			"choices": []any{map[string]any{"delta": map[string]any{
				"tool_calls": []any{map[string]any{
					"index": 0, "function": map[string]any{"arguments": `{"q":"x"}`},
				}},
			}}},
		}, state)
		if err != nil {
			t.Fatalf("chunk 3 error: %v", err)
		}
		if len(e3) != 1 || e3[0]["type"] != "content_block_delta" ||
			e3[0]["index"] != e2[0]["index"] ||
			e3[0]["delta"].(map[string]any)["partial_json"] != `{"q":"x"}` {
			t.Fatalf("unexpected argument delta: %#v", e3)
		}

		e4, err := openaiToClaudeResponseEvents(map[string]any{
			"choices": []any{map[string]any{"delta": map[string]any{}, "finish_reason": "tool_calls"}},
		}, state)
		if err != nil {
			t.Fatalf("chunk 4 error: %v", err)
		}
		eof, err := openaiToClaudeResponseEvents(nil, state)
		if err != nil {
			t.Fatalf("eof error: %v", err)
		}
		e4 = append(e4, eof...)
		if len(e4) != 3 || e4[0]["type"] != "content_block_stop" || e4[0]["index"] != e2[0]["index"] {
			t.Fatalf("unexpected finish events: %#v", e4)
		}
	})

	t.Run("id-only then arguments before name preserves arguments", func(t *testing.T) {
		state := make(map[string]any)
		if _, err := openaiToClaudeResponseEvents(map[string]any{
			"id": "chatcmpl-tool-idonly-2", "model": "claude-test",
			"choices": []any{map[string]any{"delta": map[string]any{
				"tool_calls": []any{map[string]any{"index": 0, "id": "call_early_args"}},
			}}},
		}, state); err != nil {
			t.Fatalf("chunk 1 error: %v", err)
		}
		e2, err := openaiToClaudeResponseEvents(map[string]any{
			"choices": []any{map[string]any{"delta": map[string]any{
				"tool_calls": []any{map[string]any{"index": 0, "function": map[string]any{"arguments": `{"q":`}}},
			}}},
		}, state)
		if err != nil {
			t.Fatalf("chunk 2 error: %v", err)
		}
		if len(e2) != 0 {
			t.Fatalf("must not emit delta before tool_use start, got %#v", e2)
		}
		e3, err := openaiToClaudeResponseEvents(map[string]any{
			"choices": []any{map[string]any{"delta": map[string]any{
				"tool_calls": []any{map[string]any{"index": 0, "function": map[string]any{"name": "lookup", "arguments": `"x"}`}}},
			}}},
		}, state)
		if err != nil {
			t.Fatalf("chunk 3 error: %v", err)
		}
		if len(e3) != 2 || e3[0]["type"] != "content_block_start" || e3[1]["type"] != "content_block_delta" {
			t.Fatalf("expected start then delta, got %#v", e3)
		}
		cb := e3[0]["content_block"].(map[string]any)
		if cb["id"] != "call_early_args" || cb["name"] != "lookup" {
			t.Fatalf("unexpected tool_use block: %#v", cb)
		}
		if e3[1]["delta"].(map[string]any)["partial_json"] != `{"q":"x"}` {
			t.Fatalf("unexpected partial_json: %#v", e3[1])
		}
	})

	t.Run("id-only without name does not emit orphaned content_block_stop", func(t *testing.T) {
		state := make(map[string]any)
		if _, err := openaiToClaudeResponseEvents(map[string]any{
			"id": "chatcmpl-tool-idonly-3", "model": "claude-test",
			"choices": []any{map[string]any{"delta": map[string]any{
				"tool_calls": []any{map[string]any{"index": 0, "id": "call_never_named"}},
			}}},
		}, state); err != nil {
			t.Fatalf("chunk 1 error: %v", err)
		}
		e2, err := openaiToClaudeResponseEvents(map[string]any{
			"choices": []any{map[string]any{"delta": map[string]any{}, "finish_reason": "tool_calls"}},
		}, state)
		if err != nil {
			t.Fatalf("chunk 2 error: %v", err)
		}
		for _, ev := range e2 {
			if ev["type"] == "content_block_stop" {
				t.Fatalf("must not emit orphaned content_block_stop, got %#v", e2)
			}
		}
	})
}

func TestOpenAIToClaudeDefersFinishUntilUsageOrEOF(t *testing.T) {
	t.Run("finish without usage waits for trailing usage chunk and emits one message_stop", func(t *testing.T) {
		state := make(map[string]any)
		if _, err := TranslateResponseEvents(translator.FormatOpenAI, translator.FormatClaude, map[string]any{
			"id": "chatcmpl-defer-1", "model": "claude-test",
			"choices": []any{map[string]any{"delta": map[string]any{"content": "hi"}}},
		}, state); err != nil {
			t.Fatalf("text chunk error: %v", err)
		}

		finish, err := TranslateResponseEvents(translator.FormatOpenAI, translator.FormatClaude, map[string]any{
			"choices": []any{map[string]any{"delta": map[string]any{}, "finish_reason": "stop"}},
		}, state)
		if err != nil {
			t.Fatalf("finish chunk error: %v", err)
		}
		if len(finish) != 1 || finish[0]["type"] != "content_block_stop" {
			t.Fatalf("expected only content_block_stop before usage arrives, got %#v", finish)
		}

		usageEvs, err := TranslateResponseEvents(translator.FormatOpenAI, translator.FormatClaude, map[string]any{
			"choices": []any{},
			"usage":   map[string]any{"prompt_tokens": 11, "completion_tokens": 7},
		}, state)
		if err != nil {
			t.Fatalf("usage chunk error: %v", err)
		}
		if len(usageEvs) != 2 || usageEvs[0]["type"] != "message_delta" || usageEvs[1]["type"] != "message_stop" {
			t.Fatalf("expected message_delta + message_stop on usage chunk, got %#v", usageEvs)
		}
		if usageEvs[0]["delta"].(map[string]any)["stop_reason"] != "end_turn" {
			t.Fatalf("stop_reason = %#v, want end_turn", usageEvs[0]["delta"])
		}
		u := usageEvs[0]["usage"].(map[string]any)
		if u["input_tokens"] != 11 || u["output_tokens"] != 7 {
			t.Fatalf("usage = %#v, want input=11 output=7", u)
		}

		eofEvs, err := TranslateResponseEvents(translator.FormatOpenAI, translator.FormatClaude, nil, state)
		if err != nil || len(eofEvs) != 0 {
			t.Fatalf("expected empty EOF flush after message_stop, got %#v err=%v", eofEvs, err)
		}
	})

	t.Run("finish without usage flushes on EOF and suppresses late usage delta", func(t *testing.T) {
		state := make(map[string]any)
		if _, err := TranslateResponseEvents(translator.FormatOpenAI, translator.FormatClaude, map[string]any{
			"id": "chatcmpl-defer-2", "model": "claude-test",
			"choices": []any{map[string]any{"delta": map[string]any{"content": "hi"}}},
		}, state); err != nil {
			t.Fatalf("text chunk error: %v", err)
		}
		if _, err := TranslateResponseEvents(translator.FormatOpenAI, translator.FormatClaude, map[string]any{
			"choices": []any{map[string]any{"delta": map[string]any{}, "finish_reason": "stop"}},
		}, state); err != nil {
			t.Fatalf("finish chunk error: %v", err)
		}

		eofEvs, err := TranslateResponseEvents(translator.FormatOpenAI, translator.FormatClaude, nil, state)
		if err != nil {
			t.Fatalf("EOF flush error: %v", err)
		}
		if len(eofEvs) != 2 || eofEvs[0]["type"] != "message_delta" || eofEvs[1]["type"] != "message_stop" {
			t.Fatalf("expected message_delta + message_stop on EOF flush, got %#v", eofEvs)
		}

		lateUsage, err := TranslateResponseEvents(translator.FormatOpenAI, translator.FormatClaude, map[string]any{
			"choices": []any{},
			"usage":   map[string]any{"prompt_tokens": 9, "completion_tokens": 4},
		}, state)
		if err != nil || len(lateUsage) != 0 {
			t.Fatalf("must not emit usage delta after message_stop, got %#v err=%v", lateUsage, err)
		}
	})

	t.Run("finish with usage stops immediately and suppresses late usage delta", func(t *testing.T) {
		state := make(map[string]any)
		if _, err := TranslateResponseEvents(translator.FormatOpenAI, translator.FormatClaude, map[string]any{
			"id": "chatcmpl-defer-3", "model": "claude-test",
			"choices": []any{map[string]any{"delta": map[string]any{"content": "hi"}}},
		}, state); err != nil {
			t.Fatalf("text chunk error: %v", err)
		}
		finish, err := TranslateResponseEvents(translator.FormatOpenAI, translator.FormatClaude, map[string]any{
			"choices": []any{map[string]any{"delta": map[string]any{}, "finish_reason": "stop"}},
			"usage":   map[string]any{"prompt_tokens": 3, "completion_tokens": 5},
		}, state)
		if err != nil {
			t.Fatalf("finish chunk error: %v", err)
		}
		if len(finish) != 3 || finish[0]["type"] != "content_block_stop" ||
			finish[1]["type"] != "message_delta" || finish[2]["type"] != "message_stop" {
			t.Fatalf("expected immediate stop+delta+stop when usage present, got %#v", finish)
		}
		lateUsage, err := TranslateResponseEvents(translator.FormatOpenAI, translator.FormatClaude, map[string]any{
			"choices": []any{},
			"usage":   map[string]any{"prompt_tokens": 3, "completion_tokens": 5},
		}, state)
		if err != nil || len(lateUsage) != 0 {
			t.Fatalf("must not emit usage delta after message_stop, got %#v err=%v", lateUsage, err)
		}
	})
}

func TestGeminiToClaude_StopReasonTracksToolUseWithRefusalPrecedence(t *testing.T) {
	for _, tc := range []struct {
		name         string
		withToolCall bool
		finishReason string
		wantStop     string
	}{
		{name: "tool call then STOP", withToolCall: true, finishReason: "STOP", wantStop: "tool_use"},
		{name: "tool call then MAX_TOKENS", withToolCall: true, finishReason: "MAX_TOKENS", wantStop: "tool_use"},
		{name: "tool call then SAFETY refusal wins", withToolCall: true, finishReason: "SAFETY", wantStop: "refusal"},
		{name: "text only then STOP", withToolCall: false, finishReason: "STOP", wantStop: "end_turn"},
	} {
		t.Run(tc.name, func(t *testing.T) {
			state := make(map[string]any)
			var part map[string]any
			if tc.withToolCall {
				part = map[string]any{"functionCall": map[string]any{"name": "lookup", "args": map[string]any{"q": "x"}}}
			} else {
				part = map[string]any{"text": "hello"}
			}
			if _, err := geminiToClaudeResponseEvents(map[string]any{
				"responseId":   "resp_1",
				"modelVersion": "gemini-2.5-pro",
				"candidates": []any{map[string]any{
					"content": map[string]any{"parts": []any{part}},
				}},
			}, state); err != nil {
				t.Fatalf("chunk 1 error: %v", err)
			}

			finish, err := geminiToClaudeResponseEvents(map[string]any{
				"candidates": []any{map[string]any{"finishReason": tc.finishReason}},
			}, state)
			if err != nil {
				t.Fatalf("chunk 2 error: %v", err)
			}
			var gotStop any
			for _, ev := range finish {
				if ev["type"] == "message_delta" {
					gotStop = ev["delta"].(map[string]any)["stop_reason"]
				}
			}
			if gotStop != tc.wantStop {
				t.Fatalf("stop_reason = %#v, want %q (events=%#v)", gotStop, tc.wantStop, finish)
			}
		})
	}
}

func TestGeminiToOpenAI_FunctionCallsEmitToolCallsAndFinishReason(t *testing.T) {
	t.Run("function-call-only emits tool_calls and tool_calls finish_reason", func(t *testing.T) {
		state := make(map[string]any)
		events, err := geminiToOpenAIResponseEvents(map[string]any{
			"candidates": []any{map[string]any{
				"content": map[string]any{
					"parts": []any{
						map[string]any{
							"functionCall": map[string]any{
								"id":   "fc_1",
								"name": "lookup",
								"args": map[string]any{"q": "hello"},
							},
						},
					},
				},
				"finishReason": "STOP",
			}},
		}, state)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		if len(events) != 3 {
			t.Fatalf("got %d events, want 3 (role + tool_call + finish): %#v", len(events), events)
		}
		delta := events[1]["choices"].([]any)[0].(map[string]any)["delta"].(map[string]any)
		tc := delta["tool_calls"].([]any)[0].(map[string]any)
		fn := tc["function"].(map[string]any)
		if tc["index"] != 0 || tc["id"] != "fc_1" || tc["type"] != "function" ||
			fn["name"] != "lookup" || fn["arguments"] != `{"q":"hello"}` {
			t.Fatalf("unexpected tool_call: %#v", tc)
		}
		finishReason := events[2]["choices"].([]any)[0].(map[string]any)["finish_reason"]
		if finishReason != "tool_calls" {
			t.Fatalf("finish_reason = %#v, want %q", finishReason, "tool_calls")
		}
	})

	t.Run("sequential functionCall chunks increment index and generate fallback id", func(t *testing.T) {
		state := make(map[string]any)
		e1, err := geminiToOpenAIResponseEvents(map[string]any{
			"candidates": []any{map[string]any{
				"content": map[string]any{"parts": []any{
					map[string]any{"functionCall": map[string]any{"id": "fc_1", "name": "a", "args": map[string]any{}}},
				}},
			}},
		}, state)
		if err != nil {
			t.Fatalf("chunk 1 error: %v", err)
		}
		e2, err := geminiToOpenAIResponseEvents(map[string]any{
			"candidates": []any{map[string]any{
				"content": map[string]any{"parts": []any{
					map[string]any{"functionCall": map[string]any{"name": "b"}},
				}},
				"finishReason": "STOP",
			}},
		}, state)
		if err != nil {
			t.Fatalf("chunk 2 error: %v", err)
		}
		tc1 := e1[1]["choices"].([]any)[0].(map[string]any)["delta"].(map[string]any)["tool_calls"].([]any)[0].(map[string]any)
		tc2 := e2[0]["choices"].([]any)[0].(map[string]any)["delta"].(map[string]any)["tool_calls"].([]any)[0].(map[string]any)
		if tc1["index"] != 0 || tc2["index"] != 1 {
			t.Fatalf("indices = %v, %v, want 0, 1", tc1["index"], tc2["index"])
		}
		if id2, _ := tc2["id"].(string); id2 == "" {
			t.Fatalf("expected generated fallback id for second call, got %#v", tc2)
		}
		if e2[1]["choices"].([]any)[0].(map[string]any)["finish_reason"] != "tool_calls" {
			t.Fatalf("expected finish_reason=tool_calls, got %#v", e2[1])
		}
	})
}

func TestGeminiToOpenAI_ThoughtTextMapsToReasoningContent(t *testing.T) {
	state := make(map[string]any)
	events, err := geminiToOpenAIResponseEvents(map[string]any{
		"candidates": []any{map[string]any{
			"content": map[string]any{
				"parts": []any{
					map[string]any{"text": "thinking step", "thought": true},
					map[string]any{"text": "final answer"},
				},
			},
		}},
	}, state)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if len(events) != 3 {
		t.Fatalf("got %d events, want 3 (role + thought + answer): %#v", len(events), events)
	}
	thoughtDelta := events[1]["choices"].([]any)[0].(map[string]any)["delta"].(map[string]any)
	if thoughtDelta["reasoning_content"] != "thinking step" {
		t.Fatalf("expected reasoning_content=%q, got %#v", "thinking step", thoughtDelta)
	}
	if _, hasContent := thoughtDelta["content"]; hasContent {
		t.Fatalf("thought delta must not set content: %#v", thoughtDelta)
	}
	answerDelta := events[2]["choices"].([]any)[0].(map[string]any)["delta"].(map[string]any)
	if answerDelta["content"] != "final answer" {
		t.Fatalf("expected content=%q, got %#v", "final answer", answerDelta)
	}
}

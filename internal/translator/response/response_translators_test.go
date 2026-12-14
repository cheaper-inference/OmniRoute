package response

import (
	"encoding/json"
	"os"
	"sync"
	"testing"

	"omniroute/internal/translator"
)

type responseFixtureCase struct {
	Name     string
	Input    translateResponseInput
	Expected []map[string]interface{}
}

type translateResponseInput struct {
	SourceFormat string                 `json:"sourceFormat"`
	TargetFormat string                 `json:"targetFormat"`
	Chunk        map[string]interface{} `json:"chunk"`
	State        interface{}            `json:"state"`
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
				SourceFormat string                 `json:"sourceFormat"`
				TargetFormat string                 `json:"targetFormat"`
				Chunk        map[string]interface{} `json:"chunk"`
				State        interface{}            `json:"state"`
			} `json:"input"`
			Output []map[string]interface{} `json:"output"`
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
			stateMap := make(map[string]interface{})
			if tc.Input.State != nil {
				if stateMapVal, ok := tc.Input.State.(map[string]interface{}); ok {
					for k, v := range stateMapVal {
						stateMap[k] = v
					}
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

func deepCopyJSON(t *testing.T, value interface{}) interface{} {
	t.Helper()
	encoded, err := json.Marshal(value)
	if err != nil {
		t.Fatal(err)
	}
	var result interface{}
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
	for i := 0; i < requests; i++ {
		wg.Add(1)
		go func(i int) {
			defer wg.Done()
			id := "chatcmpl-request-" + string(rune('A'+i))
			state := make(map[string]interface{})
			result, err := translate(map[string]interface{}{
				"id":    id,
				"model": "test-model",
				"choices": []interface{}{
					map[string]interface{}{
						"delta": map[string]interface{}{"content": "hello"},
					},
				},
			}, state)
			if err != nil {
				errs <- err.Error()
				return
			}
			message, _ := result["message"].(map[string]interface{})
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
		chunk     map[string]interface{}
		want      map[string]interface{}
	}{
		{
			name:      "claude to openai",
			translate: claudeToOpenAIResponse,
			chunk: map[string]interface{}{
				"type":    "message_start",
				"message": map[string]interface{}{"id": "msg_direct_case", "model": "claude-test"},
			},
			want: map[string]interface{}{
				"id": "chatcmpl-msg_direct_case", "object": "chat.completion.chunk", "model": "claude-test",
			},
		},
		{
			name:      "openai to claude",
			translate: openaiToClaudeResponse,
			chunk: map[string]interface{}{"id": "chatcmpl-request-12345", "model": "test-model", "choices": []interface{}{
				map[string]interface{}{"delta": map[string]interface{}{"content": "hello"}},
			}},
			want: map[string]interface{}{"type": "message_start"},
		},
		{
			name:      "openai to gemini",
			translate: openaiToGeminiResponse,
			chunk: map[string]interface{}{"choices": []interface{}{
				map[string]interface{}{"delta": map[string]interface{}{"content": "hello"}},
			}},
			want: map[string]interface{}{"candidates": []interface{}{
				map[string]interface{}{"content": map[string]interface{}{
					"role": "model", "parts": []interface{}{map[string]interface{}{"text": "hello"}},
				}, "index": 0},
			}},
		},
		{
			name:      "gemini to claude",
			translate: geminiToClaudeResponse,
			chunk: map[string]interface{}{"candidates": []interface{}{
				map[string]interface{}{"content": map[string]interface{}{
					"parts": []interface{}{map[string]interface{}{"text": "hello"}},
				}},
			}},
			want: map[string]interface{}{"type": "message_start"},
		},
		{
			name:      "openai to antigravity",
			translate: openaiToAntigravityResponse,
			chunk: map[string]interface{}{"id": "chatcmpl-test", "model": "test-model", "choices": []interface{}{
				map[string]interface{}{"delta": map[string]interface{}{"content": "hello"}},
			}},
			want: map[string]interface{}{"response": map[string]interface{}{
				"candidates": []interface{}{map[string]interface{}{
					"content": map[string]interface{}{"role": "model", "parts": []interface{}{map[string]interface{}{"text": "hello"}}},
					"index":   0,
				}},
				"modelVersion": "test-model", "responseId": "chatcmpl-test",
			}},
		},
		{
			name:      "openai to responses",
			translate: openaiToOpenAIResponsesResponse,
			chunk: map[string]interface{}{"id": "chatcmpl-test", "model": "test-model", "choices": []interface{}{
				map[string]interface{}{"delta": map[string]interface{}{"content": "hello"}},
			}},
			want: map[string]interface{}{"type": "response.created"},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got, err := tt.translate(tt.chunk, make(map[string]interface{}))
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
	state := make(map[string]interface{})
	translate := openaiToGeminiSSEResponse
	first, err := translate(map[string]interface{}{"choices": []interface{}{map[string]interface{}{
		"delta": map[string]interface{}{"tool_calls": []interface{}{map[string]interface{}{
			"index": 0, "id": "call_1", "function": map[string]interface{}{"name": "lookup", "arguments": `{"q":`},
		}}},
	}}}, state)
	if err != nil || first != nil {
		t.Fatalf("unexpected first tool fragment result=%v err=%v", first, err)
	}
	second, err := translate(map[string]interface{}{"choices": []interface{}{map[string]interface{}{
		"delta": map[string]interface{}{"tool_calls": []interface{}{map[string]interface{}{
			"index": 0, "function": map[string]interface{}{"arguments": `"x"}`},
		}}},
	}}}, state)
	if err != nil || second != nil {
		t.Fatalf("unexpected second tool fragment result=%v err=%v", second, err)
	}
	result, err := translate(map[string]interface{}{"choices": []interface{}{map[string]interface{}{
		"delta": map[string]interface{}{}, "finish_reason": "tool_calls",
	}}}, state)
	if err != nil {
		t.Fatal(err)
	}
	candidate := result["candidates"].([]interface{})[0].(map[string]interface{})
	parts := candidate["content"].(map[string]interface{})["parts"].([]interface{})
	call := parts[0].(map[string]interface{})["functionCall"].(map[string]interface{})
	if call["name"] != "lookup" || !jsonEqual(call["args"], map[string]interface{}{"q": "x"}) {
		t.Fatalf("unexpected SSE function call: %#v", call)
	}
}

func TestGeminiToClaudeStreamsTextAndFinish(t *testing.T) {
	state := make(map[string]interface{})
	start, err := geminiToClaudeResponseEvents(map[string]interface{}{
		"candidates": []interface{}{map[string]interface{}{
			"content": map[string]interface{}{"parts": []interface{}{map[string]interface{}{"text": "first"}}},
		}},
	}, state)
	if err != nil || len(start) != 3 || start[0]["type"] != "message_start" ||
		start[1]["type"] != "content_block_start" || start[2]["type"] != "content_block_delta" {
		t.Fatalf("message/text events=%#v err=%v", start, err)
	}
	text, err := geminiToClaudeResponseEvents(map[string]interface{}{
		"candidates": []interface{}{map[string]interface{}{
			"content": map[string]interface{}{"parts": []interface{}{map[string]interface{}{"text": "answer"}}},
		}},
	}, state)
	if err != nil || len(text) != 1 || text[0]["type"] != "content_block_delta" ||
		text[0]["delta"].(map[string]interface{})["text"] != "answer" {
		t.Fatalf("text event=%#v err=%v", text, err)
	}
	finish, err := geminiToClaudeResponseEvents(map[string]interface{}{
		"candidates": []interface{}{map[string]interface{}{
			"content": map[string]interface{}{"parts": []interface{}{}}, "finishReason": "STOP",
		}},
	}, state)
	if err != nil || len(finish) != 3 || finish[0]["type"] != "content_block_stop" ||
		finish[1]["type"] != "message_delta" ||
		finish[1]["delta"].(map[string]interface{})["stop_reason"] != "end_turn" ||
		finish[2]["type"] != "message_stop" {
		t.Fatalf("finish event=%#v err=%v", finish, err)
	}
}

func TestOpenAIToAntigravityEmitsFinishAndUsage(t *testing.T) {
	state := make(map[string]interface{})
	_, err := openaiToAntigravityResponse(map[string]interface{}{
		"id": "chatcmpl-ag", "model": "gemini-test",
		"choices": []interface{}{map[string]interface{}{"delta": map[string]interface{}{"content": "answer"}}},
	}, state)
	if err != nil {
		t.Fatal(err)
	}
	result, err := openaiToAntigravityResponse(map[string]interface{}{
		"choices": []interface{}{map[string]interface{}{
			"delta": map[string]interface{}{}, "finish_reason": "stop",
		}},
		"usage": map[string]interface{}{"prompt_tokens": 2, "completion_tokens": 1, "total_tokens": 3},
	}, state)
	if err != nil {
		t.Fatal(err)
	}
	response := result["response"].(map[string]interface{})
	candidate := response["candidates"].([]interface{})[0].(map[string]interface{})
	if response["responseId"] != "chatcmpl-ag" || candidate["finishReason"] != "STOP" {
		t.Fatalf("unexpected Antigravity terminal chunk: %#v", result)
	}
	if response["usageMetadata"].(map[string]interface{})["totalTokenCount"] != 3 {
		t.Fatalf("usage missing from terminal response: %#v", response)
	}
}

func TestResponsesTransformerTextStreamMatchesSourceEvents(t *testing.T) {
	input := map[string]interface{}{
		"id": "chatcmpl-transformer-case",
		"choices": []interface{}{map[string]interface{}{
			"index":         0,
			"delta":         map[string]interface{}{"content": "hello"},
			"finish_reason": "stop",
		}},
		"usage": map[string]interface{}{"prompt_tokens": 2, "completion_tokens": 1, "total_tokens": 3},
	}
	state := map[string]interface{}{"created": 123}
	got, err := responsesTransformerEvents(input, state)
	if err != nil {
		t.Fatal(err)
	}
	want := []map[string]interface{}{
		{"type": "response.created", "sequence_number": 1, "response": map[string]interface{}{
			"id": "resp_chatcmpl-transformer-case", "object": "response", "created_at": 123,
			"status": "in_progress", "background": false, "error": nil, "output": []interface{}{},
		}},
		{"type": "response.in_progress", "sequence_number": 2, "response": map[string]interface{}{
			"id": "resp_chatcmpl-transformer-case", "object": "response", "created_at": 123,
			"status": "in_progress", "background": false, "error": nil, "output": []interface{}{},
		}},
		{"type": "response.output_item.added", "sequence_number": 3, "output_index": 0,
			"item": map[string]interface{}{
				"id": "msg_resp_chatcmpl-transformer-case_0", "type": "message", "content": []interface{}{},
				"role": "assistant", "status": "in_progress",
			}},
		{"type": "response.content_part.added", "sequence_number": 4,
			"item_id": "msg_resp_chatcmpl-transformer-case_0", "output_index": 0, "content_index": 0,
			"part": map[string]interface{}{"type": "output_text", "annotations": []interface{}{}, "logprobs": []interface{}{}, "text": ""},
		},
		{"type": "response.output_text.delta", "sequence_number": 5,
			"item_id": "msg_resp_chatcmpl-transformer-case_0", "output_index": 0, "content_index": 0,
			"delta": "hello", "logprobs": []interface{}{},
		},
		{"type": "response.output_text.done", "sequence_number": 6,
			"item_id": "msg_resp_chatcmpl-transformer-case_0", "output_index": 0, "content_index": 0,
			"text": "hello", "logprobs": []interface{}{},
		},
		{"type": "response.content_part.done", "sequence_number": 7,
			"item_id": "msg_resp_chatcmpl-transformer-case_0", "output_index": 0, "content_index": 0,
			"part": map[string]interface{}{"type": "output_text", "annotations": []interface{}{}, "logprobs": []interface{}{}, "text": "hello"},
		},
		{"type": "response.output_item.done", "sequence_number": 8, "output_index": 0,
			"item": map[string]interface{}{
				"id": "msg_resp_chatcmpl-transformer-case_0", "type": "message",
				"content": []interface{}{map[string]interface{}{
					"type": "output_text", "annotations": []interface{}{}, "logprobs": []interface{}{}, "text": "hello",
				}},
				"role": "assistant", "status": "completed",
			}},
		{"type": "response.completed", "sequence_number": 9, "response": map[string]interface{}{
			"id": "resp_chatcmpl-transformer-case", "object": "response", "created_at": 123,
			"status": "completed", "background": false, "error": nil,
			"output": []interface{}{map[string]interface{}{
				"id": "msg_resp_chatcmpl-transformer-case_0", "type": "message",
				"content": []interface{}{map[string]interface{}{
					"type": "output_text", "annotations": []interface{}{}, "logprobs": []interface{}{}, "text": "hello",
				}},
				"role": "assistant", "status": "completed",
			}},
			"usage": map[string]interface{}{
				"input_tokens": 2, "input_tokens_details": map[string]interface{}{"cached_tokens": 0},
				"output_tokens": 1, "output_tokens_details": map[string]interface{}{"reasoning_tokens": 0},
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
		translator.FormatOpenAI, translator.FormatOpenAIResponses, input, map[string]interface{}{"created": 123},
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
	firstEvent, err := responsesTransformerResponse(input, map[string]interface{}{"created": 123})
	if err != nil {
		t.Fatal(err)
	}
	if !jsonEqual(firstEvent, want[0]) {
		t.Fatalf("direct compatibility event mismatch: got %#v, want %#v", firstEvent, want[0])
	}
}

func TestResponsesTransformerDefersCompletionForTrailingUsage(t *testing.T) {
	state := map[string]interface{}{"created": 123}
	startEvents, err := responsesTransformerEvents(map[string]interface{}{
		"id": "chatcmpl-deferred",
		"choices": []interface{}{map[string]interface{}{
			"delta": map[string]interface{}{"content": "answer"},
		}},
	}, state)
	if err != nil || len(startEvents) != 5 {
		t.Fatalf("initial content events=%d err=%v, want 5 events", len(startEvents), err)
	}
	finishEvents, err := responsesTransformerEvents(map[string]interface{}{
		"choices": []interface{}{map[string]interface{}{
			"delta": map[string]interface{}{}, "finish_reason": "stop",
		}},
	}, state)
	if err != nil || len(finishEvents) != 3 {
		t.Fatalf("finish events=%d err=%v, want 3 text-close events", len(finishEvents), err)
	}
	trailingUsage, err := responsesTransformerEvents(map[string]interface{}{
		"choices": []interface{}{},
		"usage":   map[string]interface{}{"prompt_tokens": 4, "completion_tokens": 2, "total_tokens": 6},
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
	input := map[string]interface{}{
		"id": "chatcmpl-native-responses", "model": "gpt-test",
		"choices": []interface{}{map[string]interface{}{
			"index": 0, "delta": map[string]interface{}{"content": "hello"}, "finish_reason": "stop",
		}},
		"usage": map[string]interface{}{"prompt_tokens": 2, "completion_tokens": 1, "total_tokens": 3},
	}
	events, err := openaiToOpenAIResponsesEvents(input, map[string]interface{}{"created": 123})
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
	if events[0]["response"].(map[string]interface{})["model"] != "gpt-test" {
		t.Errorf("model missing from response.created: %#v", events[0])
	}
	if events[4]["delta"] != "hello" {
		t.Errorf("text delta lost: %#v", events[4])
	}
	completed := events[8]["response"].(map[string]interface{})
	if completed["status"] != "completed" || completed["usage"].(map[string]interface{})["total_tokens"] != 3 {
		t.Errorf("unexpected terminal response: %#v", completed)
	}
}

func TestClaudeToOpenAIResponseRetainsMessageIdentityAcrossChunks(t *testing.T) {
	translate := translator.GetResponseTranslator(translator.FormatClaude, translator.FormatOpenAI)
	if translate == nil {
		t.Fatal("No translator registered for claude -> openai")
	}
	state := make(map[string]interface{})
	_, err := translate(map[string]interface{}{
		"type":    "message_start",
		"message": map[string]interface{}{"id": "msg_request", "model": "claude-test"},
	}, state)
	if err != nil {
		t.Fatal(err)
	}
	result, err := translate(map[string]interface{}{
		"type": "content_block_delta", "index": 0,
		"delta": map[string]interface{}{"type": "text_delta", "text": "hello"},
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
	state := make(map[string]interface{})
	_, err := translate(map[string]interface{}{
		"type": "content_block_start", "index": 0,
		"content_block": map[string]interface{}{"type": "tool_use", "id": "call_1", "name": "lookup"},
	}, state)
	if err != nil {
		t.Fatal(err)
	}
	result, err := translate(map[string]interface{}{
		"type": "content_block_delta", "index": 0,
		"delta": map[string]interface{}{"type": "input_json_delta", "partial_json": `{"q":"x"}`},
	}, state)
	if err != nil {
		t.Fatal(err)
	}
	choices := result["choices"].([]interface{})
	choice := choices[0].(map[string]interface{})
	delta := choice["delta"].(map[string]interface{})
	calls := delta["tool_calls"].([]interface{})
	call := calls[0].(map[string]interface{})
	function := call["function"].(map[string]interface{})
	if function["arguments"] != `{"q":"x"}` {
		t.Fatalf("unexpected tool arguments: %v", function["arguments"])
	}
}

func TestClaudeToOpenAIRejectsMalformedEventObjectsWithoutPanicking(t *testing.T) {
	tests := []struct {
		name  string
		chunk map[string]interface{}
	}{
		{
			name:  "message start",
			chunk: map[string]interface{}{"type": "message_start", "message": "invalid"},
		},
		{
			name:  "content block start",
			chunk: map[string]interface{}{"type": "content_block_start", "content_block": "invalid"},
		},
		{
			name:  "content block delta",
			chunk: map[string]interface{}{"type": "content_block_delta", "delta": "invalid"},
		},
		{
			name: "message delta usage details",
			chunk: map[string]interface{}{
				"type": "message_delta", "delta": map[string]interface{}{},
				"usage": map[string]interface{}{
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
			if _, err := claudeToOpenAIResponseEvents(tt.chunk, make(map[string]interface{})); err == nil {
				t.Fatal("expected malformed event error")
			}
		})
	}
}

func TestClaudeToOpenAIAcceptsUsageWithoutOptionalOutputDetails(t *testing.T) {
	_, err := claudeToOpenAIResponseEvents(map[string]interface{}{
		"type": "message_delta", "delta": map[string]interface{}{"stop_reason": "end_turn"},
		"usage": map[string]interface{}{"input_tokens": 1, "output_tokens": 1},
	}, make(map[string]interface{}))
	if err != nil {
		t.Fatalf("valid usage without optional output details failed: %v", err)
	}
}

func TestOpenAIToGeminiMapsUsageWithoutOptionalDetails(t *testing.T) {
	translate := translator.GetResponseTranslator(translator.FormatOpenAI, translator.FormatGemini)
	chunk := map[string]interface{}{
		"model": "gemini-test",
		"choices": []interface{}{map[string]interface{}{
			"delta": map[string]interface{}{}, "finish_reason": "stop",
		}},
		"usage": map[string]interface{}{
			"prompt_tokens": 2, "completion_tokens": 3, "total_tokens": 5,
		},
	}
	result, err := translate(chunk, make(map[string]interface{}))
	if err != nil {
		t.Fatal(err)
	}
	candidates := result["candidates"].([]interface{})
	candidate := candidates[0].(map[string]interface{})
	if candidate["finishReason"] != "STOP" {
		t.Fatalf("unexpected finish reason: %v", candidate["finishReason"])
	}
	if result["usageMetadata"].(map[string]interface{})["totalTokenCount"] != 5 {
		t.Fatalf("unexpected usage metadata: %#v", result["usageMetadata"])
	}
}

func TestOpenAIToClaudeStreamsToolCallBlocks(t *testing.T) {
	translate := translator.GetResponseTranslator(translator.FormatOpenAI, translator.FormatClaude)
	state := make(map[string]interface{})
	_, err := translate(map[string]interface{}{
		"id": "chatcmpl-tool-request", "model": "test-model",
		"choices": []interface{}{map[string]interface{}{"delta": map[string]interface{}{"role": "assistant"}}},
	}, state)
	if err != nil {
		t.Fatal(err)
	}
	result, err := translate(map[string]interface{}{
		"choices": []interface{}{map[string]interface{}{
			"delta": map[string]interface{}{"tool_calls": []interface{}{map[string]interface{}{
				"index": 0, "id": "call_1", "function": map[string]interface{}{"name": "lookup", "arguments": ""},
			}}},
		}},
	}, state)
	if err != nil {
		t.Fatal(err)
	}
	if result == nil {
		t.Fatal("expected tool block event")
	}
	block, _ := result["content_block"].(map[string]interface{})
	if result["type"] != "content_block_start" || block["type"] != "tool_use" || block["name"] != "lookup" {
		t.Fatalf("unexpected tool block: %#v", result)
	}
}

func TestOpenAIToClaudeEventsPreserveFirstAndTerminalText(t *testing.T) {
	state := make(map[string]interface{})
	first, err := openaiToClaudeResponseEvents(map[string]interface{}{
		"id": "chatcmpl-streaming-123", "model": "claude-test",
		"choices": []interface{}{map[string]interface{}{
			"delta": map[string]interface{}{"content": "hello"},
		}},
	}, state)
	if err != nil || len(first) != 3 ||
		first[0]["type"] != "message_start" ||
		first[1]["type"] != "content_block_start" ||
		first[2]["type"] != "content_block_delta" {
		t.Fatalf("first text events=%#v err=%v", first, err)
	}
	delta, err := openaiToClaudeResponseEvents(map[string]interface{}{
		"choices": []interface{}{map[string]interface{}{
			"delta": map[string]interface{}{"content": " world"},
		}},
	}, state)
	if err != nil || len(delta) != 1 ||
		delta[0]["delta"].(map[string]interface{})["text"] != " world" {
		t.Fatalf("subsequent text event=%#v err=%v", delta, err)
	}
	finish, err := openaiToClaudeResponseEvents(map[string]interface{}{
		"choices": []interface{}{map[string]interface{}{
			"delta": map[string]interface{}{}, "finish_reason": "stop",
		}},
		"usage": map[string]interface{}{"prompt_tokens": 2, "completion_tokens": 2},
	}, state)
	if err != nil || len(finish) != 3 ||
		finish[0]["type"] != "content_block_stop" ||
		finish[1]["type"] != "message_delta" || finish[2]["type"] != "message_stop" {
		t.Fatalf("terminal events=%#v err=%v", finish, err)
	}
}

func TestOpenAIToClaudeClosesToolBlocksAtFinish(t *testing.T) {
	state := make(map[string]interface{})
	start, err := openaiToClaudeResponseEvents(map[string]interface{}{
		"choices": []interface{}{map[string]interface{}{"delta": map[string]interface{}{
			"tool_calls": []interface{}{map[string]interface{}{
				"index": 0, "id": "call_1", "function": map[string]interface{}{"name": "lookup"},
			}},
		}}},
	}, state)
	if err != nil || len(start) != 2 || start[1]["type"] != "content_block_start" {
		t.Fatalf("tool start events=%#v err=%v", start, err)
	}
	delta, err := openaiToClaudeResponseEvents(map[string]interface{}{
		"choices": []interface{}{map[string]interface{}{"delta": map[string]interface{}{
			"tool_calls": []interface{}{map[string]interface{}{
				"index": 0, "function": map[string]interface{}{"arguments": `{"q":"x"}`},
			}},
		}}},
	}, state)
	if err != nil || len(delta) != 1 || delta[0]["type"] != "content_block_delta" {
		t.Fatalf("tool delta events=%#v err=%v", delta, err)
	}
	finish, err := openaiToClaudeResponseEvents(map[string]interface{}{
		"choices": []interface{}{map[string]interface{}{
			"delta": map[string]interface{}{}, "finish_reason": "tool_calls",
		}},
	}, state)
	if err != nil || len(finish) != 3 || finish[0]["type"] != "content_block_stop" ||
		finish[0]["index"] != start[1]["index"] || finish[1]["type"] != "message_delta" ||
		finish[2]["type"] != "message_stop" {
		t.Fatalf("tool finish events=%#v err=%v", finish, err)
	}
}

func jsonEqual(a, b interface{}) bool {
	aBytes, _ := json.Marshal(a)
	bBytes, _ := json.Marshal(b)
	var aNorm, bNorm interface{}
	json.Unmarshal(aBytes, &aNorm)
	json.Unmarshal(bBytes, &bNorm)
	return compareJSON(aNorm, bNorm)
}

func normalizeDynamicFields(v interface{}) {
	if m, ok := v.(map[string]interface{}); ok {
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
		if choices, ok := m["choices"].([]interface{}); ok {
			for _, choice := range choices {
				if cm, ok := choice.(map[string]interface{}); ok {
					normalizeDynamicFields(cm)
				}
			}
		}
	}
}

func compareJSON(a, b interface{}) bool {
	switch aVal := a.(type) {
	case map[string]interface{}:
		bVal, ok := b.(map[string]interface{})
		if !ok {
			return false
		}
		if len(aVal) != len(bVal) {
			return false
		}
		for k, v := range aVal {
			if !compareJSON(v, bVal[k]) {
				return false
			}
		}
		return true
	case []interface{}:
		bVal, ok := b.([]interface{})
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
		stateMap := make(map[string]interface{})
		_, _ = translator.GetResponseTranslator(tc.Input.SourceFormat, tc.Input.TargetFormat)(tc.Input.Chunk, stateMap)
	}
}

func BenchmarkGeminiToOpenAIResponseChunk(b *testing.B) {
	fixtures := loadResponseFixtures(&testing.T{})
	tc := fixtures["gemini_to_openai_response_chunk"]
	b.ResetTimer()
	for i := 0; i < b.N; i++ {
		stateMap := make(map[string]interface{})
		_, _ = translator.GetResponseTranslator(tc.Input.SourceFormat, tc.Input.TargetFormat)(tc.Input.Chunk, stateMap)
	}
}

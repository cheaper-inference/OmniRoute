package response

import (
	"errors"
	"strings"
	"testing"

	"omniroute/internal/translator"
	"omniroute/internal/translator/helpers"
)

func TestGeminiResponseTranslators_ThoughtsTokenCount(t *testing.T) {
	t.Run("gemini_to_claude includes thoughtsTokenCount in output_tokens", func(t *testing.T) {
		state := make(map[string]any)
		events, err := TranslateResponseEvents(translator.FormatGemini, translator.FormatClaude, map[string]any{
			"responseId":   "resp_thoughts_1",
			"modelVersion": "gemini-2.5-pro",
			"candidates": []any{
				map[string]any{
					"content": map[string]any{
						"parts": []any{
							map[string]any{"text": "reasoning", "thought": true},
							map[string]any{"text": "answer"},
						},
					},
					"finishReason": "STOP",
				},
			},
			"usageMetadata": map[string]any{
				"promptTokenCount":     20,
				"candidatesTokenCount": 12,
				"thoughtsTokenCount":   8,
				"totalTokenCount":      40,
			},
		}, state)
		if err != nil {
			t.Fatalf("TranslateResponseEvents error: %v", err)
		}
		var deltaUsage map[string]any
		for _, ev := range events {
			if ev["type"] == "message_delta" {
				deltaUsage, _ = ev["usage"].(map[string]any)
			}
		}
		if deltaUsage == nil {
			t.Fatalf("missing message_delta usage in events: %#v", events)
		}
		if deltaUsage["input_tokens"] != 20 || deltaUsage["output_tokens"] != 20 {
			t.Fatalf("usage = %#v, want input_tokens=20 output_tokens=20", deltaUsage)
		}
	})

	t.Run("gemini_to_openai includes thoughtsTokenCount and reasoning_tokens detail", func(t *testing.T) {
		state := make(map[string]any)
		events, err := TranslateResponseEvents(translator.FormatGemini, translator.FormatOpenAI, map[string]any{
			"responseId":   "resp_thoughts_2",
			"modelVersion": "gemini-2.5-pro",
			"candidates": []any{
				map[string]any{
					"content": map[string]any{
						"parts": []any{
							map[string]any{"text": "answer"},
						},
					},
					"finishReason": "STOP",
				},
			},
			"usageMetadata": map[string]any{
				"promptTokenCount":     20,
				"candidatesTokenCount": 12,
				"thoughtsTokenCount":   8,
			},
		}, state)
		if err != nil {
			t.Fatalf("TranslateResponseEvents error: %v", err)
		}
		last := events[len(events)-1]
		usage, _ := last["usage"].(map[string]any)
		if usage == nil {
			t.Fatalf("missing usage on terminal chunk: %#v", last)
		}
		if usage["prompt_tokens"] != 20 || usage["completion_tokens"] != 20 || usage["total_tokens"] != 40 {
			t.Fatalf("usage = %#v, want prompt=20 completion=20 total=40", usage)
		}
		details, _ := usage["completion_tokens_details"].(map[string]any)
		if details == nil || details["reasoning_tokens"] != 8 {
			t.Fatalf("completion_tokens_details = %#v, want reasoning_tokens=8", usage["completion_tokens_details"])
		}
	})

	t.Run("gemini_to_openai omits completion_tokens_details when thoughtsTokenCount is zero", func(t *testing.T) {
		state := make(map[string]any)
		events, err := TranslateResponseEvents(translator.FormatGemini, translator.FormatOpenAI, map[string]any{
			"candidates": []any{
				map[string]any{
					"content":      map[string]any{"parts": []any{map[string]any{"text": "ok"}}},
					"finishReason": "STOP",
				},
			},
			"usageMetadata": map[string]any{
				"promptTokenCount":     10,
				"candidatesTokenCount": 5,
				"thoughtsTokenCount":   0,
				"totalTokenCount":      15,
			},
		}, state)
		if err != nil {
			t.Fatalf("TranslateResponseEvents error: %v", err)
		}
		usage := events[len(events)-1]["usage"].(map[string]any)
		if _, exists := usage["completion_tokens_details"]; exists {
			t.Fatalf("unexpected completion_tokens_details when thoughts=0: %#v", usage)
		}
	})
}

func TestGeminiResponseTranslators_CandidateFreeErrorEnvelopes(t *testing.T) {
	type httpStreamErr interface {
		HTTPStatus() int
		Error() string
	}

	for _, targetFmt := range []string{translator.FormatOpenAI, translator.FormatClaude} {
		t.Run(targetFmt+"/unwrapped UNAVAILABLE", func(t *testing.T) {
			state := make(map[string]any)
			events, err := TranslateResponseEvents(translator.FormatGemini, targetFmt, map[string]any{
				"error": map[string]any{
					"code":    503,
					"message": "Model overloaded",
					"status":  "UNAVAILABLE",
				},
			}, state)
			if err == nil || len(events) != 0 {
				t.Fatalf("events=%#v err=%v, want non-nil UpstreamStreamError", events, err)
			}
			var streamErr *UpstreamStreamError
			if !errors.As(err, &streamErr) {
				t.Fatalf("err type = %T, want *UpstreamStreamError", err)
			}
			var ifaceErr httpStreamErr
			if !errors.As(err, &ifaceErr) {
				t.Fatalf("err does not implement HTTPStatus()/Error(): %T", err)
			}
			if ifaceErr.HTTPStatus() != 503 || ifaceErr.Error() != "Model overloaded" {
				t.Fatalf("status=%d msg=%q, want 503 / Model overloaded", ifaceErr.HTTPStatus(), ifaceErr.Error())
			}
		})

		t.Run(targetFmt+"/wrapped RESOURCE_EXHAUSTED sanitizes secrets", func(t *testing.T) {
			state := make(map[string]any)
			// Simulate partial content before mid-stream error.
			if _, err := TranslateResponseEvents(translator.FormatGemini, targetFmt, map[string]any{
				"response": map[string]any{
					"candidates": []any{
						map[string]any{"content": map[string]any{"parts": []any{map[string]any{"text": "partial"}}}},
					},
				},
			}, state); err != nil {
				t.Fatalf("initial chunk error: %v", err)
			}
			_, err := TranslateResponseEvents(translator.FormatGemini, targetFmt, map[string]any{
				"response": map[string]any{
					"error": map[string]any{
						"status":  "RESOURCE_EXHAUSTED",
						"message": "Quota exceeded for Bearer secretToken123 and sk-abcdefgh123456\nat foo.go:42",
					},
				},
			}, state)
			var ifaceErr httpStreamErr
			if !errors.As(err, &ifaceErr) {
				t.Fatalf("err = %v, want interface{ HTTPStatus() int; Error() string }", err)
			}
			if ifaceErr.HTTPStatus() != 429 {
				t.Fatalf("HTTPStatus() = %d, want 429", ifaceErr.HTTPStatus())
			}
			msg := ifaceErr.Error()
			if strings.Contains(msg, "secretToken123") || strings.Contains(msg, "sk-abcdefgh123456") || strings.Contains(msg, "foo.go:42") {
				t.Fatalf("error message leaked sensitive details: %q", msg)
			}
		})
	}
}

func TestGeminiResponseTranslators_CandidateFreePromptFeedbackRefusal(t *testing.T) {
	t.Run("gemini_to_openai emits content_filter", func(t *testing.T) {
		state := make(map[string]any)
		events, err := TranslateResponseEvents(translator.FormatGemini, translator.FormatOpenAI, map[string]any{
			"responseId":     "resp_refusal_oai",
			"modelVersion":   "gemini-2.5-flash",
			"promptFeedback": map[string]any{"blockReason": "SAFETY"},
			"usageMetadata": map[string]any{
				"promptTokenCount": 14,
			},
		}, state)
		if err != nil {
			t.Fatalf("TranslateResponseEvents error: %v", err)
		}
		if len(events) != 2 {
			t.Fatalf("got %d events, want 2: %#v", len(events), events)
		}
		finishChoice := events[1]["choices"].([]any)[0].(map[string]any)
		if finishChoice["finish_reason"] != "content_filter" {
			t.Fatalf("finish_reason = %#v, want content_filter", finishChoice["finish_reason"])
		}
		usage, _ := events[1]["usage"].(map[string]any)
		if usage["prompt_tokens"] != 14 {
			t.Fatalf("usage = %#v, want prompt_tokens=14", usage)
		}
		// Duplicate refusal does not re-emit finish.
		dup, err := TranslateResponseEvents(translator.FormatGemini, translator.FormatOpenAI, map[string]any{
			"promptFeedback": map[string]any{"blockReason": "SAFETY"},
		}, state)
		if err != nil || len(dup) != 0 {
			t.Fatalf("duplicate refusal events=%#v err=%v, want empty", dup, err)
		}
	})

	t.Run("gemini_to_claude emits complete refusal sequence", func(t *testing.T) {
		state := make(map[string]any)
		events, err := TranslateResponseEvents(translator.FormatGemini, translator.FormatClaude, map[string]any{
			"response": map[string]any{
				"responseId":     "resp_refusal_claude",
				"modelVersion":   "gemini-2.5-pro",
				"promptFeedback": map[string]any{"blockReason": "PROHIBITED_CONTENT"},
				"usageMetadata": map[string]any{
					"promptTokenCount": 9,
				},
			},
		}, state)
		if err != nil {
			t.Fatalf("TranslateResponseEvents error: %v", err)
		}
		if len(events) != 3 {
			t.Fatalf("got %d events, want 3 (message_start, message_delta, message_stop): %#v", len(events), events)
		}
		if events[0]["type"] != "message_start" {
			t.Fatalf("event[0] = %#v, want message_start", events[0])
		}
		if events[1]["type"] != "message_delta" ||
			events[1]["delta"].(map[string]any)["stop_reason"] != "refusal" {
			t.Fatalf("event[1] = %#v, want message_delta stop_reason=refusal", events[1])
		}
		if events[1]["usage"].(map[string]any)["input_tokens"] != 9 {
			t.Fatalf("event[1] usage = %#v, want input_tokens=9", events[1]["usage"])
		}
		if events[2]["type"] != "message_stop" {
			t.Fatalf("event[2] = %#v, want message_stop", events[2])
		}
		// Post-refusal chunks must be ignored once claudeFinished is set.
		after, err := TranslateResponseEvents(translator.FormatGemini, translator.FormatClaude, map[string]any{
			"candidates": []any{map[string]any{"content": map[string]any{"parts": []any{map[string]any{"text": "late"}}}}},
		}, state)
		if err != nil || len(after) != 0 {
			t.Fatalf("post-refusal events=%#v err=%v, want empty", after, err)
		}
	})

	t.Run("gemini_to_claude closes open text block before candidate-free refusal", func(t *testing.T) {
		state := make(map[string]any)
		if _, err := TranslateResponseEvents(translator.FormatGemini, translator.FormatClaude, map[string]any{
			"candidates": []any{map[string]any{
				"content": map[string]any{"parts": []any{map[string]any{"text": "hello"}}},
			}},
		}, state); err != nil {
			t.Fatalf("chunk 1 error: %v", err)
		}
		events, err := TranslateResponseEvents(translator.FormatGemini, translator.FormatClaude, map[string]any{
			"promptFeedback": map[string]any{"blockReason": "SAFETY"},
		}, state)
		if err != nil {
			t.Fatalf("chunk 2 error: %v", err)
		}
		if len(events) != 3 || events[0]["type"] != "content_block_stop" ||
			events[1]["type"] != "message_delta" || events[2]["type"] != "message_stop" {
			t.Fatalf("unexpected refusal sequence after open text: %#v", events)
		}
	})
}

func TestGeminiToOpenAI_RetainsUsageAcrossChunksAndCandidateFreeTails(t *testing.T) {
	t.Run("usage on earlier chunk is retained on finish chunk without usageMetadata", func(t *testing.T) {
		state := make(map[string]any)
		if _, err := TranslateResponseEvents(translator.FormatGemini, translator.FormatOpenAI, map[string]any{
			"candidates": []any{map[string]any{
				"content": map[string]any{"parts": []any{map[string]any{"text": "part 1"}}},
			}},
			"usageMetadata": map[string]any{
				"promptTokenCount":     15,
				"candidatesTokenCount": 4,
				"thoughtsTokenCount":   6,
			},
		}, state); err != nil {
			t.Fatalf("chunk 1 error: %v", err)
		}

		finish, err := TranslateResponseEvents(translator.FormatGemini, translator.FormatOpenAI, map[string]any{
			"candidates": []any{map[string]any{
				"content":      map[string]any{"parts": []any{}},
				"finishReason": "STOP",
			}},
		}, state)
		if err != nil {
			t.Fatalf("finish chunk error: %v", err)
		}
		usage, _ := finish[0]["usage"].(map[string]any)
		if usage["prompt_tokens"] != 15 || usage["completion_tokens"] != 10 || usage["total_tokens"] != 25 {
			t.Fatalf("finish usage = %#v, want prompt=15 completion=10 total=25", usage)
		}
		details, _ := usage["completion_tokens_details"].(map[string]any)
		if details["reasoning_tokens"] != 6 {
			t.Fatalf("reasoning_tokens = %#v, want 6", details)
		}
	})

	t.Run("candidate-free usage chunk before finish is retained", func(t *testing.T) {
		state := make(map[string]any)
		if _, err := TranslateResponseEvents(translator.FormatGemini, translator.FormatOpenAI, map[string]any{
			"candidates": []any{map[string]any{
				"content": map[string]any{"parts": []any{map[string]any{"text": "hi"}}},
			}},
		}, state); err != nil {
			t.Fatalf("chunk 1 error: %v", err)
		}
		tail, err := TranslateResponseEvents(translator.FormatGemini, translator.FormatOpenAI, map[string]any{
			"usageMetadata": map[string]any{
				"promptTokenCount":     11,
				"candidatesTokenCount": 5,
				"thoughtsTokenCount":   2,
				"totalTokenCount":      18,
			},
		}, state)
		if err != nil || len(tail) != 0 {
			t.Fatalf("candidate-free pre-finish usage tail returned events=%#v err=%v", tail, err)
		}
		finish, err := TranslateResponseEvents(translator.FormatGemini, translator.FormatOpenAI, map[string]any{
			"candidates": []any{map[string]any{"finishReason": "STOP"}},
		}, state)
		if err != nil {
			t.Fatalf("finish error: %v", err)
		}
		usage := finish[0]["usage"].(map[string]any)
		if usage["prompt_tokens"] != 11 || usage["completion_tokens"] != 7 || usage["total_tokens"] != 18 {
			t.Fatalf("retained usage = %#v, want prompt=11 completion=7 total=18", usage)
		}
	})

	t.Run("candidate-free usage tail after finish emits usage-only chunk", func(t *testing.T) {
		state := make(map[string]any)
		finish, err := TranslateResponseEvents(translator.FormatGemini, translator.FormatOpenAI, map[string]any{
			"responseId":   "resp_tail_1",
			"modelVersion": "gemini-2.5-pro",
			"candidates": []any{map[string]any{
				"content":      map[string]any{"parts": []any{map[string]any{"text": "done"}}},
				"finishReason": "STOP",
			}},
		}, state)
		if err != nil {
			t.Fatalf("finish chunk error: %v", err)
		}
		if _, hasUsage := finish[len(finish)-1]["usage"]; hasUsage {
			t.Fatalf("unexpected usage before usageMetadata arrived: %#v", finish[len(finish)-1])
		}

		tail, err := TranslateResponseEvents(translator.FormatGemini, translator.FormatOpenAI, map[string]any{
			"usageMetadata": map[string]any{
				"promptTokenCount":     30,
				"candidatesTokenCount": 10,
				"thoughtsTokenCount":   5,
				"totalTokenCount":      45,
			},
		}, state)
		if err != nil || len(tail) != 1 {
			t.Fatalf("post-finish usage tail events=%#v err=%v, want 1 usage-only chunk", tail, err)
		}
		if choices, _ := tail[0]["choices"].([]any); len(choices) != 0 {
			t.Fatalf("usage-only chunk must have empty choices, got %#v", tail[0])
		}
		usage := tail[0]["usage"].(map[string]any)
		if usage["prompt_tokens"] != 30 || usage["completion_tokens"] != 15 || usage["total_tokens"] != 45 {
			t.Fatalf("tail usage = %#v, want prompt=30 completion=15 total=45", usage)
		}
		if tail[0]["usage"].(map[string]any)["completion_tokens_details"].(map[string]any)["reasoning_tokens"] != 5 {
			t.Fatalf("tail reasoning_tokens missing: %#v", tail[0]["usage"])
		}
	})
}

func TestOpenAIToClaude_PendingArgumentsRetainedBudget(t *testing.T) {
	t.Run("overflowing pendingArguments returns ErrRetainedBudgetExceeded", func(t *testing.T) {
		t.Setenv("OMNIROUTE_MAX_STREAM_RETAINED_BYTES", "10")
		state := make(map[string]any)
		if _, err := TranslateResponseEvents(translator.FormatOpenAI, translator.FormatClaude, map[string]any{
			"id":    "chatcmpl-rb-1",
			"model": "claude-test",
			"choices": []any{map[string]any{
				"delta": map[string]any{
					"tool_calls": []any{map[string]any{"index": 0, "id": "call_1"}},
				},
			}},
		}, state); err != nil {
			t.Fatalf("id-only chunk failed: %v", err)
		}

		if _, err := TranslateResponseEvents(translator.FormatOpenAI, translator.FormatClaude, map[string]any{
			"choices": []any{map[string]any{
				"delta": map[string]any{
					"tool_calls": []any{map[string]any{
						"index":    0,
						"function": map[string]any{"arguments": "123456"},
					}},
				},
			}},
		}, state); err != nil {
			t.Fatalf("first fragment within cap failed: %v", err)
		}

		_, err := TranslateResponseEvents(translator.FormatOpenAI, translator.FormatClaude, map[string]any{
			"choices": []any{map[string]any{
				"delta": map[string]any{
					"tool_calls": []any{map[string]any{
						"index":    0,
						"function": map[string]any{"arguments": "78901"},
					}},
				},
			}},
		}, state)
		if !errors.Is(err, helpers.ErrRetainedBudgetExceeded) {
			t.Fatalf("err = %v, want ErrRetainedBudgetExceeded", err)
		}
	})

	t.Run("delayed-name buffering within cap emits complete arguments", func(t *testing.T) {
		t.Setenv("OMNIROUTE_MAX_STREAM_RETAINED_BYTES", "20")
		state := make(map[string]any)
		if _, err := TranslateResponseEvents(translator.FormatOpenAI, translator.FormatClaude, map[string]any{
			"id":    "chatcmpl-rb-2",
			"model": "claude-test",
			"choices": []any{map[string]any{
				"delta": map[string]any{
					"tool_calls": []any{map[string]any{
						"index":    0,
						"id":       "call_2",
						"function": map[string]any{"arguments": `{"q":`},
					}},
				},
			}},
		}, state); err != nil {
			t.Fatalf("chunk 1 failed: %v", err)
		}

		evs, err := TranslateResponseEvents(translator.FormatOpenAI, translator.FormatClaude, map[string]any{
			"choices": []any{map[string]any{
				"delta": map[string]any{
					"tool_calls": []any{map[string]any{
						"index":    0,
						"function": map[string]any{"name": "lookup", "arguments": `"ok"}`},
					}},
				},
			}},
		}, state)
		if err != nil {
			t.Fatalf("chunk 2 failed: %v", err)
		}
		if len(evs) != 2 || evs[0]["type"] != "content_block_start" || evs[1]["type"] != "content_block_delta" {
			t.Fatalf("unexpected events: %#v", evs)
		}
		if got := evs[1]["delta"].(map[string]any)["partial_json"]; got != `{"q":"ok"}` {
			t.Fatalf("partial_json = %#v, want %q", got, `{"q":"ok"}`)
		}
	})
}

func TestResponseTranslators_CacheExclusiveClaudeInputTokens(t *testing.T) {
	t.Run("openai_to_claude subtracts validated cached_tokens and emits cache_read_input_tokens", func(t *testing.T) {
		state := make(map[string]any)
		events, err := TranslateResponseEvents(translator.FormatOpenAI, translator.FormatClaude, map[string]any{
			"id":    "chatcmpl-cache-1",
			"model": "claude-test",
			"choices": []any{map[string]any{
				"delta":         map[string]any{"content": "ok"},
				"finish_reason": "stop",
			}},
			"usage": map[string]any{
				"prompt_tokens":     100,
				"completion_tokens": 25,
				"prompt_tokens_details": map[string]any{
					"cached_tokens": 40,
				},
			},
		}, state)
		if err != nil {
			t.Fatalf("TranslateResponseEvents error: %v", err)
		}
		var usage map[string]any
		for _, ev := range events {
			if ev["type"] == "message_delta" {
				usage, _ = ev["usage"].(map[string]any)
			}
		}
		if usage["input_tokens"] != 60 || usage["output_tokens"] != 25 || usage["cache_read_input_tokens"] != 40 {
			t.Fatalf("usage = %#v, want input=60 output=25 cache_read=40", usage)
		}
	})

	t.Run("openai_to_claude omits cache_read_input_tokens when cached_tokens is zero or out of range", func(t *testing.T) {
		for _, tc := range []struct {
			name   string
			cached any
		}{
			{name: "zero", cached: 0},
			{name: "negative", cached: -5},
			{name: "exceeds prompt", cached: 150},
			{name: "non-numeric", cached: "bad"},
		} {
			t.Run(tc.name, func(t *testing.T) {
				u := openAIClaudeUsage(map[string]any{
					"prompt_tokens":         100,
					"completion_tokens":     10,
					"prompt_tokens_details": map[string]any{"cached_tokens": tc.cached},
				})
				if u["input_tokens"] != 100 || u["output_tokens"] != 10 {
					t.Fatalf("usage = %#v, want input=100 output=10", u)
				}
				if _, exists := u["cache_read_input_tokens"]; exists {
					t.Fatalf("unexpected cache_read_input_tokens for %s: %#v", tc.name, u)
				}
			})
		}
	})

	t.Run("gemini_to_claude subtracts validated cachedContentTokenCount and emits cache_read_input_tokens", func(t *testing.T) {
		state := make(map[string]any)
		events, err := TranslateResponseEvents(translator.FormatGemini, translator.FormatClaude, map[string]any{
			"candidates": []any{map[string]any{
				"content":      map[string]any{"parts": []any{map[string]any{"text": "hi"}}},
				"finishReason": "STOP",
			}},
			"usageMetadata": map[string]any{
				"promptTokenCount":        100,
				"candidatesTokenCount":    20,
				"thoughtsTokenCount":      5,
				"cachedContentTokenCount": 35,
			},
		}, state)
		if err != nil {
			t.Fatalf("TranslateResponseEvents error: %v", err)
		}
		var usage map[string]any
		for _, ev := range events {
			if ev["type"] == "message_delta" {
				usage, _ = ev["usage"].(map[string]any)
			}
		}
		if usage["input_tokens"] != 65 || usage["output_tokens"] != 25 || usage["cache_read_input_tokens"] != 35 {
			t.Fatalf("usage = %#v, want input=65 output=25 cache_read=35", usage)
		}
	})

	t.Run("gemini_to_claude ignores invalid or out-of-range cachedContentTokenCount", func(t *testing.T) {
		for _, tc := range []struct {
			name   string
			cached any
		}{
			{name: "zero", cached: 0},
			{name: "negative", cached: -1},
			{name: "exceeds prompt", cached: 120},
			{name: "non-numeric", cached: "invalid"},
		} {
			t.Run(tc.name, func(t *testing.T) {
				state := make(map[string]any)
				events, err := TranslateResponseEvents(translator.FormatGemini, translator.FormatClaude, map[string]any{
					"candidates": []any{map[string]any{
						"content":      map[string]any{"parts": []any{map[string]any{"text": "hi"}}},
						"finishReason": "STOP",
					}},
					"usageMetadata": map[string]any{
						"promptTokenCount":        100,
						"candidatesTokenCount":    10,
						"cachedContentTokenCount": tc.cached,
					},
				}, state)
				if err != nil {
					t.Fatalf("TranslateResponseEvents error: %v", err)
				}
				var usage map[string]any
				for _, ev := range events {
					if ev["type"] == "message_delta" {
						usage, _ = ev["usage"].(map[string]any)
					}
				}
				if usage["input_tokens"] != 100 || usage["output_tokens"] != 10 {
					t.Fatalf("usage = %#v, want input=100 output=10", usage)
				}
				if _, exists := usage["cache_read_input_tokens"]; exists {
					t.Fatalf("unexpected cache_read_input_tokens for %s: %#v", tc.name, usage)
				}
			})
		}
	})
}

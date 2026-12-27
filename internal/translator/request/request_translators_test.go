package request

import (
	"encoding/json"
	"errors"
	"os"
	"strings"
	"testing"

	"omniroute/internal/translator"
)

type fixtureCase struct {
	Name     string
	Input    translateRequestInput
	Expected map[string]any
}

type translateRequestInput struct {
	SourceFormat string
	TargetFormat string
	Model        string
	Body         map[string]any
	Stream       bool
	Credentials  map[string]any
	Provider     string
}

func loadFixtures(t *testing.T) map[string]fixtureCase {
	t.Helper()
	data, err := os.ReadFile("../testdata/request-fixtures.json")
	if err != nil {
		t.Fatalf("Failed to read fixtures: %v", err)
	}

	var raw map[string]json.RawMessage
	if err := json.Unmarshal(data, &raw); err != nil {
		t.Fatalf("Failed to unmarshal fixtures: %v", err)
	}

	fixtures := make(map[string]fixtureCase)
	for name, rawCase := range raw {
		var tc struct {
			Input struct {
				SourceFormat string         `json:"sourceFormat"`
				TargetFormat string         `json:"targetFormat"`
				Model        string         `json:"model"`
				Body         map[string]any `json:"body"`
				Stream       bool           `json:"stream"`
				Credentials  map[string]any `json:"credentials"`
				Provider     string         `json:"provider"`
			} `json:"input"`
			Output map[string]any `json:"output"`
		}
		if err := json.Unmarshal(rawCase, &tc); err != nil {
			t.Fatalf("Failed to unmarshal fixture %s: %v", name, err)
		}
		fixtures[name] = fixtureCase{
			Name: name,
			Input: translateRequestInput{
				SourceFormat: tc.Input.SourceFormat,
				TargetFormat: tc.Input.TargetFormat,
				Model:        tc.Input.Model,
				Body:         tc.Input.Body,
				Stream:       tc.Input.Stream,
				Credentials:  tc.Input.Credentials,
			},
			Expected: tc.Output,
		}
	}
	return fixtures
}

func TestRequestTranslators(t *testing.T) {
	fixtures := loadFixtures(t)

	for name, tc := range fixtures {
		t.Run(name, func(t *testing.T) {
			result, err := translator.TranslateRequest(
				tc.Input.SourceFormat,
				tc.Input.TargetFormat,
				tc.Input.Model,
				tc.Input.Body,
				tc.Input.Stream,
				tc.Input.Credentials,
			)
			if err != nil {
				t.Fatalf("Translation failed: %v", err)
			}

			// Remove internal fields for comparison
			filterInternalFields(result)
			filterInternalFields(tc.Expected)

			// Normalize both for comparison
			resultJSON, _ := json.Marshal(result)
			expectedJSON, _ := json.Marshal(tc.Expected)

			var resultNorm, expectedNorm any
			json.Unmarshal(resultJSON, &resultNorm)
			json.Unmarshal(expectedJSON, &expectedNorm)

			if !jsonEqual(resultNorm, expectedNorm) {
				t.Errorf("Output mismatch for %s\ngot: %s\nwant: %s", name, string(resultJSON), string(expectedJSON))
			}
		})
	}
}

func filterInternalFields(obj map[string]any) {
	delete(obj, "_toolNameMap")
	if messages, ok := obj["messages"].([]any); ok {
		for _, msg := range messages {
			if msgMap, ok := msg.(map[string]any); ok {
				delete(msgMap, "_toolNameMap")
			}
		}
	}
	if tools, ok := obj["tools"].([]any); ok {
		for _, tool := range tools {
			if toolMap, ok := tool.(map[string]any); ok {
				delete(toolMap, "_toolNameMap")
			}
		}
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
			if !compareJSON(v, bVal[k]) {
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

func TestOpenAIToClaudeMergesAdjacentUserToolResults(t *testing.T) {
	body := map[string]any{
		"messages": []any{
			map[string]any{"role": "user", "content": "first"},
			map[string]any{
				"role":    "assistant",
				"content": nil,
				"tool_calls": []any{
					map[string]any{
						"id":   "call_1",
						"type": "function",
						"function": map[string]any{
							"name":      "lookup",
							"arguments": `{"query":"x"}`,
						},
					},
				},
			},
			map[string]any{"role": "tool", "tool_call_id": "call_1", "content": "result"},
			map[string]any{"role": "user", "content": "next"},
		},
	}

	got, err := translator.TranslateRequest("openai", "claude", "claude-3-5-sonnet", body, false, nil)
	if err != nil {
		t.Fatal(err)
	}
	messages := got["messages"].([]any)
	if len(messages) != 3 {
		t.Fatalf("messages length = %d, want 3", len(messages))
	}
	last := messages[2].(map[string]any)
	content := last["content"].([]any)
	if len(content) != 2 || content[0].(map[string]any)["type"] != "tool_result" || content[1].(map[string]any)["text"] != "next" {
		t.Fatalf("merged tool-result/user content = %#v", content)
	}
}

func TestOpenAIToGeminiHistoricalToolCallsBecomeMergedContext(t *testing.T) {
	body := map[string]any{
		"max_tokens": 2048,
		"messages": []any{
			map[string]any{"role": "user", "content": "first"},
			map[string]any{
				"role":    "assistant",
				"content": nil,
				"tool_calls": []any{
					map[string]any{
						"id":   "call_1",
						"type": "function",
						"function": map[string]any{
							"name":      "lookup",
							"arguments": `{"query":"x"}`,
						},
					},
				},
			},
			map[string]any{"role": "tool", "tool_call_id": "call_1", "content": `{"ok":true}`},
			map[string]any{"role": "user", "content": "next"},
		},
		"tools": []any{
			map[string]any{"type": "function", "function": map[string]any{"name": "lookup", "parameters": map[string]any{"type": "object"}}},
			map[string]any{"type": "function", "function": map[string]any{"name": "save", "parameters": map[string]any{"type": "object"}}},
		},
	}

	got, err := translator.TranslateRequest("openai", "gemini", "gemini-2.5-flash", body, false, nil)
	if err != nil {
		t.Fatal(err)
	}
	contents := got["contents"].([]any)
	if len(contents) != 1 {
		t.Fatalf("contents length = %d, want 1", len(contents))
	}
	parts := contents[0].(map[string]any)["parts"].([]any)
	if len(parts) != 3 || parts[1].(map[string]any)["text"] != "<previous_tool_result_context source=\"lookup\">\n{\"ok\":true}\n</previous_tool_result_context>" {
		t.Fatalf("merged history parts = %#v", parts)
	}
	generationConfig := got["generationConfig"].(map[string]any)
	thinkingConfig := generationConfig["thinkingConfig"].(map[string]any)
	if thinkingConfig["thinkingBudget"] != 1024 {
		t.Fatalf("thinkingBudget = %v, want 1024", thinkingConfig["thinkingBudget"])
	}
	tools := got["tools"].([]any)
	if len(tools) != 1 {
		t.Fatalf("Gemini tools length = %d, want 1", len(tools))
	}
	declarations := tools[0].(map[string]any)["functionDeclarations"].([]any)
	if len(declarations) != 2 {
		t.Fatalf("Gemini tools = %#v, want one declaration group with two functions", tools)
	}
	toolConfig := got["toolConfig"].(map[string]any)["functionCallingConfig"].(map[string]any)
	if toolConfig["mode"] != "VALIDATED" {
		t.Fatalf("function-calling mode = %v, want VALIDATED", toolConfig["mode"])
	}
}

func TestOpenAIToResponsesNullContentToolCallsBecomeFunctionCallItems(t *testing.T) {
	body := map[string]any{
		"messages": []any{
			map[string]any{
				"role":    "assistant",
				"content": nil,
				"tool_calls": []any{
					map[string]any{
						"id":   "call_1",
						"type": "function",
						"function": map[string]any{
							"name":      "lookup",
							"arguments": `{"query":"x"}`,
						},
					},
				},
			},
		},
		"tools": []any{
			map[string]any{
				"type": "function",
				"function": map[string]any{
					"name": "lookup",
					"parameters": map[string]any{
						"type": "object",
						"properties": map[string]any{
							"scope": map[string]any{
								"type":        "string",
								"description": "Search scope.",
							},
						},
						"required": []any{},
					},
				},
			},
		},
	}

	got, err := translator.TranslateRequest("openai", "openai-responses", "gpt-4o", body, false, nil)
	if err != nil {
		t.Fatal(err)
	}
	input := got["input"].([]any)
	if len(input) != 1 {
		t.Fatalf("input length = %d, want 1", len(input))
	}
	call := input[0].(map[string]any)
	if call["type"] != "function_call" || call["call_id"] != "call_1" || call["name"] != "lookup" || call["arguments"] != `{"query":"x"}` || call["status"] != "completed" {
		t.Fatalf("function call item = %#v", call)
	}
	tool := got["tools"].([]any)[0].(map[string]any)
	if tool["strict"] != false {
		t.Fatalf("tool strict = %v, want false", tool["strict"])
	}
	parameters := tool["parameters"].(map[string]any)
	scope := parameters["properties"].(map[string]any)["scope"].(map[string]any)
	if !jsonEqual(scope["type"], []any{"string", "null"}) || scope["description"] != "Search scope. (null = omit this parameter)" {
		t.Fatalf("optional string tool property = %#v", scope)
	}
}

// Benchmarks matching BASELINE_BENCHMARKS.md §5.1
func BenchmarkOpenAIToClaudeSmall(b *testing.B) {
	fixtures := loadFixtures(&testing.T{})
	tc := fixtures["openai_to_claude_small"]
	b.ResetTimer()
	for i := 0; i < b.N; i++ {
		_, _ = translator.TranslateRequest(
			tc.Input.SourceFormat,
			tc.Input.TargetFormat,
			tc.Input.Model,
			tc.Input.Body,
			tc.Input.Stream,
			tc.Input.Credentials,
		)
	}
}

func BenchmarkOpenAIToClaudeToolHeavy100KB(b *testing.B) {
	fixtures := loadFixtures(&testing.T{})
	tc := fixtures["openai_to_claude_tool_heavy_100kb"]
	b.ResetTimer()
	for i := 0; i < b.N; i++ {
		_, _ = translator.TranslateRequest(
			tc.Input.SourceFormat,
			tc.Input.TargetFormat,
			tc.Input.Model,
			tc.Input.Body,
			tc.Input.Stream,
			tc.Input.Credentials,
		)
	}
}

func BenchmarkClaudeToOpenAISmall(b *testing.B) {
	fixtures := loadFixtures(&testing.T{})
	tc := fixtures["claude_to_openai_small"]
	b.ResetTimer()
	for i := 0; i < b.N; i++ {
		_, _ = translator.TranslateRequest(
			tc.Input.SourceFormat,
			tc.Input.TargetFormat,
			tc.Input.Model,
			tc.Input.Body,
			tc.Input.Stream,
			tc.Input.Credentials,
		)
	}
}

func BenchmarkOpenAIToGeminiSmall(b *testing.B) {
	fixtures := loadFixtures(&testing.T{})
	tc := fixtures["openai_to_gemini_small"]
	b.ResetTimer()
	for i := 0; i < b.N; i++ {
		_, _ = translator.TranslateRequest(
			tc.Input.SourceFormat,
			tc.Input.TargetFormat,
			tc.Input.Model,
			tc.Input.Body,
			tc.Input.Stream,
			tc.Input.Credentials,
		)
	}
}

func BenchmarkOpenAIToGeminiToolHeavy100KB(b *testing.B) {
	fixtures := loadFixtures(&testing.T{})
	tc := fixtures["openai_to_gemini_tool_heavy_100kb"]
	b.ResetTimer()
	for i := 0; i < b.N; i++ {
		_, _ = translator.TranslateRequest(
			tc.Input.SourceFormat,
			tc.Input.TargetFormat,
			tc.Input.Model,
			tc.Input.Body,
			tc.Input.Stream,
			tc.Input.Credentials,
		)
	}
}

func BenchmarkOpenAIToResponsesSmall(b *testing.B) {
	fixtures := loadFixtures(&testing.T{})
	tc := fixtures["openai_to_responses_small"]
	b.ResetTimer()
	for i := 0; i < b.N; i++ {
		_, _ = translator.TranslateRequest(
			tc.Input.SourceFormat,
			tc.Input.TargetFormat,
			tc.Input.Model,
			tc.Input.Body,
			tc.Input.Stream,
			tc.Input.Credentials,
		)
	}
}

func BenchmarkOpenAIToResponsesToolHeavy100KB(b *testing.B) {
	fixtures := loadFixtures(&testing.T{})
	tc := fixtures["openai_to_responses_tool_heavy_100kb"]
	b.ResetTimer()
	for i := 0; i < b.N; i++ {
		_, _ = translator.TranslateRequest(
			tc.Input.SourceFormat,
			tc.Input.TargetFormat,
			tc.Input.Model,
			tc.Input.Body,
			tc.Input.Stream,
			tc.Input.Credentials,
		)
	}
}

func TestOpenAIToClaude_StubToolsWhenOmittedOrEmpty(t *testing.T) {
	history := []any{
		map[string]any{"role": "user", "content": "look it up"},
		map[string]any{
			"role": "assistant",
			"tool_calls": []any{
				map[string]any{
					"id":   "call_1",
					"type": "function",
					"function": map[string]any{
						"name":      "lookup",
						"arguments": `{"q":"x"}`,
					},
				},
			},
		},
		map[string]any{"role": "tool", "tool_call_id": "call_1", "content": "ok"},
	}

	for _, tc := range []struct {
		name string
		body map[string]any
	}{
		{
			name: "tools omitted",
			body: map[string]any{"messages": history},
		},
		{
			name: "tools empty slice",
			body: map[string]any{"messages": history, "tools": []any{}},
		},
	} {
		t.Run(tc.name, func(t *testing.T) {
			res, err := openaiToClaudeRequest("claude-sonnet-4-5", tc.body, false, nil)
			if err != nil {
				t.Fatalf("unexpected error: %v", err)
			}
			tools, ok := res["tools"].([]any)
			if !ok || len(tools) != 1 {
				t.Fatalf("expected 1 stub tool, got %#v", res["tools"])
			}
			stub := tools[0].(map[string]any)
			if stub["name"] != "proxy_lookup" {
				t.Fatalf("stub name = %#v, want %q", stub["name"], "proxy_lookup")
			}
			tcMap, ok := res["tool_choice"].(map[string]any)
			if !ok || tcMap["type"] != "none" {
				t.Fatalf("tool_choice = %#v, want {type: none}", res["tool_choice"])
			}
		})
	}
}

func TestClaudeToGemini_ToolResultUsesPairedFunctionName(t *testing.T) {
	body := map[string]any{
		"messages": []any{
			map[string]any{"role": "user", "content": "look it up"},
			map[string]any{
				"role": "assistant",
				"content": []any{
					map[string]any{
						"type":  "tool_use",
						"id":    "toolu_1",
						"name":  "lookup",
						"input": map[string]any{"q": "hello"},
					},
				},
			},
			map[string]any{
				"role": "user",
				"content": []any{
					map[string]any{
						"type":        "tool_result",
						"tool_use_id": "toolu_1",
						"content":     "found",
					},
					map[string]any{
						"type":        "tool_result",
						"tool_use_id": "toolu_unknown",
						"content":     "missing",
					},
				},
			},
		},
	}

	res, err := claudeToGeminiRequest("gemini-2.5-pro", body, false, nil)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	contents := res["contents"].([]any)
	userParts := contents[2].(map[string]any)["parts"].([]any)

	paired := userParts[0].(map[string]any)["functionResponse"].(map[string]any)
	if paired["name"] != "lookup" {
		t.Fatalf("paired functionResponse.name = %#v, want %q", paired["name"], "lookup")
	}

	fallback := userParts[1].(map[string]any)["functionResponse"].(map[string]any)
	if fallback["name"] != "toolu_unknown" {
		t.Fatalf("unmatched functionResponse.name = %#v, want %q", fallback["name"], "toolu_unknown")
	}
}

func TestClaudeToOpenAI_ToolResultsEmitSeparateToolMessages(t *testing.T) {
	body := map[string]any{
		"messages": []any{
			map[string]any{
				"role": "assistant",
				"content": []any{
					map[string]any{"type": "tool_use", "id": "toolu_1", "name": "lookup", "input": map[string]any{"q": "a"}},
					map[string]any{"type": "tool_use", "id": "toolu_2", "name": "noop", "input": map[string]any{}},
				},
			},
			map[string]any{
				"role": "user",
				"content": []any{
					map[string]any{"type": "tool_result", "tool_use_id": "toolu_1", "content": "found"},
					map[string]any{"type": "tool_result", "tool_use_id": "toolu_2", "content": ""},
					map[string]any{"type": "text", "text": "now summarize"},
				},
			},
		},
	}

	res, err := claudeToOpenAIRequest("gpt-4o", body, false, nil)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	msgs := res["messages"].([]any)
	if len(msgs) != 4 {
		t.Fatalf("got %d messages, want 4 (assistant + 2 tool + user): %#v", len(msgs), msgs)
	}

	tool1 := msgs[1].(map[string]any)
	if tool1["role"] != "tool" || tool1["tool_call_id"] != "toolu_1" || tool1["content"] != "found" {
		t.Fatalf("unexpected tool1 message: %#v", tool1)
	}

	tool2 := msgs[2].(map[string]any)
	if tool2["role"] != "tool" || tool2["tool_call_id"] != "toolu_2" || tool2["content"] != "" {
		t.Fatalf("expected empty tool_result to emit tool message, got %#v", tool2)
	}

	userMsg := msgs[3].(map[string]any)
	if userMsg["role"] != "user" {
		t.Fatalf("expected trailing user message, got %#v", userMsg)
	}
	userParts := userMsg["content"].([]any)
	if len(userParts) != 1 || userParts[0].(map[string]any)["text"] != "now summarize" {
		t.Fatalf("expected only user text in user message, got %#v", userParts)
	}
}

func TestRequestTranslators_MultipleTextPartsJoinToString(t *testing.T) {
	t.Run("claude_to_openai assistant", func(t *testing.T) {
		res, err := claudeToOpenAIRequest("gpt-4o", map[string]any{
			"messages": []any{
				map[string]any{
					"role": "assistant",
					"content": []any{
						map[string]any{"type": "text", "text": "only one"},
					},
				},
				map[string]any{
					"role": "assistant",
					"content": []any{
						map[string]any{"type": "text", "text": "first"},
						map[string]any{"type": "text", "text": "second"},
					},
				},
			},
		}, false, nil)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		msgs := res["messages"].([]any)
		if got := msgs[0].(map[string]any)["content"]; got != "only one" {
			t.Fatalf("single text = %#v, want %q", got, "only one")
		}
		if got := msgs[1].(map[string]any)["content"]; got != "first\nsecond" {
			t.Fatalf("multiple text = %T(%#v), want %q", got, got, "first\nsecond")
		}
	})

	t.Run("antigravity_to_openai assistant", func(t *testing.T) {
		res, err := antigravityToOpenAIRequest("gpt-4o", map[string]any{
			"request": map[string]any{
				"contents": []any{
					map[string]any{
						"role":  "model",
						"parts": []any{map[string]any{"text": "only one"}},
					},
					map[string]any{
						"role": "model",
						"parts": []any{
							map[string]any{"text": "first"},
							map[string]any{"text": "second"},
						},
					},
				},
			},
		}, false, nil)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		msgs := res["messages"].([]any)
		if got := msgs[0].(map[string]any)["content"]; got != "only one" {
			t.Fatalf("single text = %#v, want %q", got, "only one")
		}
		if got := msgs[1].(map[string]any)["content"]; got != "first\nsecond" {
			t.Fatalf("multiple text = %T(%#v), want %q", got, got, "first\nsecond")
		}
	})

	t.Run("gemini_to_openai assistant", func(t *testing.T) {
		res, err := geminiToOpenAIRequest("gpt-4o", map[string]any{
			"contents": []any{
				map[string]any{
					"role":  "model",
					"parts": []any{map[string]any{"text": "only one"}},
				},
				map[string]any{
					"role": "model",
					"parts": []any{
						map[string]any{"text": "first"},
						map[string]any{"text": "second"},
					},
				},
			},
		}, false, nil)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		msgs := res["messages"].([]any)
		if got := msgs[0].(map[string]any)["content"]; got != "only one" {
			t.Fatalf("single text = %#v, want %q", got, "only one")
		}
		if got := msgs[1].(map[string]any)["content"]; got != "first\nsecond" {
			t.Fatalf("multiple text = %T(%#v), want %q", got, got, "first\nsecond")
		}
	})
}

func TestOpenAIToResponses_AssistantToolCallsWithAnyContentShape(t *testing.T) {
	toolCalls := []any{
		map[string]any{
			"id":   "call_1",
			"type": "function",
			"function": map[string]any{
				"name":      "lookup",
				"arguments": `{"q":"x"}`,
			},
		},
	}

	for _, tc := range []struct {
		name        string
		content     any
		wantText    string
		wantEntries int
	}{
		{name: "nil content", content: nil, wantEntries: 1},
		{name: "string content", content: "checking now", wantText: "checking now", wantEntries: 2},
		{name: "array content", content: []any{map[string]any{"type": "text", "text": "checking array"}}, wantText: "checking array", wantEntries: 2},
	} {
		t.Run(tc.name, func(t *testing.T) {
			res, err := openaiToResponsesRequest("gpt-5", map[string]any{
				"messages": []any{
					map[string]any{
						"role":       "assistant",
						"content":    tc.content,
						"tool_calls": toolCalls,
					},
				},
			}, false, nil)
			if err != nil {
				t.Fatalf("unexpected error: %v", err)
			}
			input := res["input"].([]any)
			if len(input) != tc.wantEntries {
				t.Fatalf("got %d input items, want %d: %#v", len(input), tc.wantEntries, input)
			}
			fcIdx := 0
			if tc.wantText != "" {
				msg := input[0].(map[string]any)
				if msg["type"] != "message" || msg["role"] != "assistant" {
					t.Fatalf("expected assistant message first, got %#v", msg)
				}
				if got := msg["content"].([]any)[0].(map[string]any)["text"]; got != tc.wantText {
					t.Fatalf("text = %#v, want %q", got, tc.wantText)
				}
				fcIdx = 1
			}
			fc := input[fcIdx].(map[string]any)
			if fc["type"] != "function_call" || fc["call_id"] != "call_1" || fc["name"] != "lookup" || fc["arguments"] != `{"q":"x"}` {
				t.Fatalf("unexpected function_call item: %#v", fc)
			}
		})
	}
}

func TestOpenAIToResponses_EmptyToolMessageEmitsFunctionCallOutput(t *testing.T) {
	for _, tc := range []struct {
		name    string
		content any
		wantOut string
	}{
		{name: "empty string", content: "", wantOut: ""},
		{name: "nil content", content: nil, wantOut: ""},
		{name: "non-empty string", content: "ok", wantOut: "ok"},
	} {
		t.Run(tc.name, func(t *testing.T) {
			res, err := openaiToResponsesRequest("gpt-5", map[string]any{
				"messages": []any{
					map[string]any{
						"role":         "tool",
						"tool_call_id": "call_empty_1",
						"content":      tc.content,
					},
				},
			}, false, nil)
			if err != nil {
				t.Fatalf("unexpected error: %v", err)
			}
			input := res["input"].([]any)
			if len(input) != 1 {
				t.Fatalf("got %d input items, want 1: %#v", len(input), input)
			}
			item := input[0].(map[string]any)
			if item["type"] != "function_call_output" || item["call_id"] != "call_empty_1" || item["output"] != tc.wantOut {
				t.Fatalf("unexpected function_call_output: %#v", item)
			}
		})
	}
}

func TestOpenAIToResponses_ResponseFormatMapsToTextFormat(t *testing.T) {
	t.Run("json_object maps directly to text.format", func(t *testing.T) {
		res, err := openaiToResponsesRequest("gpt-5", map[string]any{
			"messages":        []any{map[string]any{"role": "user", "content": "hi"}},
			"response_format": map[string]any{"type": "json_object"},
		}, false, nil)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		if _, hasRF := res["response_format"]; hasRF {
			t.Fatalf("must not emit top-level response_format, got %#v", res["response_format"])
		}
		format := res["text"].(map[string]any)["format"].(map[string]any)
		if format["type"] != "json_object" || len(format) != 1 {
			t.Fatalf("unexpected text.format: %#v", format)
		}
	})

	t.Run("json_schema flattens envelope preserving name, schema, description, strict", func(t *testing.T) {
		schema := map[string]any{"type": "object", "properties": map[string]any{"ok": map[string]any{"type": "boolean"}}}
		res, err := openaiToResponsesRequest("gpt-5", map[string]any{
			"messages": []any{map[string]any{"role": "user", "content": "hi"}},
			"response_format": map[string]any{
				"type": "json_schema",
				"json_schema": map[string]any{
					"name":        "status_payload",
					"description": "Status response",
					"strict":      true,
					"schema":      schema,
				},
			},
		}, false, nil)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		if _, hasRF := res["response_format"]; hasRF {
			t.Fatalf("must not emit top-level response_format, got %#v", res["response_format"])
		}
		format := res["text"].(map[string]any)["format"].(map[string]any)
		if format["type"] != "json_schema" ||
			format["name"] != "status_payload" ||
			format["description"] != "Status response" ||
			format["strict"] != true ||
			!jsonEqual(format["schema"], schema) {
			t.Fatalf("unexpected text.format: %#v", format)
		}
	})

	t.Run("json_schema defaults missing name to response", func(t *testing.T) {
		schema := map[string]any{"type": "object"}
		res, err := openaiToResponsesRequest("gpt-5", map[string]any{
			"messages": []any{map[string]any{"role": "user", "content": "hi"}},
			"response_format": map[string]any{
				"type":        "json_schema",
				"json_schema": map[string]any{"schema": schema},
			},
		}, false, nil)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		format := res["text"].(map[string]any)["format"].(map[string]any)
		if format["name"] != "response" {
			t.Fatalf("name = %#v, want %q", format["name"], "response")
		}
	})
}

func TestOpenAIToClaude_SanitizesToolResultIDs(t *testing.T) {
	rawID := "call.1:a/b"
	res, err := openaiToClaudeRequest("claude-sonnet-4-5", map[string]any{
		"messages": []any{
			map[string]any{"role": "user", "content": "run both"},
			map[string]any{
				"role": "assistant",
				"tool_calls": []any{
					map[string]any{
						"id":       rawID,
						"type":     "function",
						"function": map[string]any{"name": "lookup", "arguments": `{}`},
					},
				},
			},
			map[string]any{"role": "tool", "tool_call_id": rawID, "content": "from tool role"},
			map[string]any{
				"role": "user",
				"content": []any{
					map[string]any{"type": "tool_result", "tool_use_id": rawID, "content": "from embedded"},
				},
			},
		},
	}, false, nil)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}

	msgs := res["messages"].([]any)
	assistantID := msgs[1].(map[string]any)["content"].([]any)[0].(map[string]any)["id"].(string)
	if assistantID == rawID {
		t.Fatalf("expected test rawID %q to be sanitized by SanitizeToolId", rawID)
	}

	toolRoleID := msgs[2].(map[string]any)["content"].([]any)[0].(map[string]any)["tool_use_id"].(string)
	if toolRoleID != assistantID {
		t.Fatalf("tool-role tool_use_id = %q, want %q", toolRoleID, assistantID)
	}

	embeddedID := msgs[2].(map[string]any)["content"].([]any)[1].(map[string]any)["tool_use_id"].(string)
	if embeddedID != assistantID {
		t.Fatalf("embedded tool_result tool_use_id = %q, want %q", embeddedID, assistantID)
	}

	pending := []string{assistantID}
	if got := resolveToolResultId("", &pending); got != assistantID {
		t.Fatalf("absent id fallback = %q, want %q", got, assistantID)
	}
	if len(pending) != 0 {
		t.Fatalf("expected pending id to be consumed, got %v", pending)
	}
	if got := resolveToolResultId("", nil); got != "" {
		t.Fatalf("absent id with no pending = %q, want empty", got)
	}
}

func TestOpenAIToGemini_RemoteImageMapsToFileData(t *testing.T) {
	res, err := openaiToGeminiRequest("gemini-2.5-pro", map[string]any{
		"messages": []any{
			map[string]any{
				"role": "user",
				"content": []any{
					map[string]any{"type": "text", "text": "describe these"},
					map[string]any{"type": "image_url", "image_url": map[string]any{"url": "https://example.com/cat.png?token=abc"}},
					map[string]any{"type": "image_url", "image_url": map[string]any{"url": "https://example.com/photo"}},
					map[string]any{"type": "image_url", "image_url": map[string]any{"url": "data:image/webp;base64,AAAA"}},
				},
			},
		},
	}, false, nil)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	contents := res["contents"].([]any)
	parts := contents[0].(map[string]any)["parts"].([]any)
	if len(parts) != 4 {
		t.Fatalf("got %d parts, want 4: %#v", len(parts), parts)
	}
	if parts[0].(map[string]any)["text"] != "describe these" {
		t.Fatalf("unexpected text part: %#v", parts[0])
	}
	pngFD := parts[1].(map[string]any)["fileData"].(map[string]any)
	if pngFD["fileUri"] != "https://example.com/cat.png?token=abc" || pngFD["mimeType"] != "image/png" {
		t.Fatalf("unexpected png fileData: %#v", pngFD)
	}
	fallbackFD := parts[2].(map[string]any)["fileData"].(map[string]any)
	if fallbackFD["fileUri"] != "https://example.com/photo" || fallbackFD["mimeType"] != "image/jpeg" {
		t.Fatalf("unexpected fallback fileData: %#v", fallbackFD)
	}
	inline := parts[3].(map[string]any)["inlineData"].(map[string]any)
	if inline["mimeType"] != "image/webp" || inline["data"] != "AAAA" {
		t.Fatalf("unexpected inlineData: %#v", inline)
	}
}

func TestOpenAIToGemini_ResponseFormat(t *testing.T) {
	baseMsgs := []any{map[string]any{"role": "user", "content": "hi"}}
	tools := []any{
		map[string]any{
			"type": "function",
			"function": map[string]any{
				"name":       "lookup",
				"parameters": map[string]any{"type": "object", "properties": map[string]any{}},
			},
		},
	}

	t.Run("json_object sets responseMimeType", func(t *testing.T) {
		res, err := openaiToGeminiRequest("gemini-2.5-pro", map[string]any{
			"messages":        baseMsgs,
			"response_format": map[string]any{"type": "json_object"},
		}, false, nil)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		gc := res["generationConfig"].(map[string]any)
		if gc["responseMimeType"] != "application/json" {
			t.Fatalf("responseMimeType = %#v, want application/json", gc["responseMimeType"])
		}
	})

	t.Run("json_schema sets responseMimeType and cleaned responseSchema", func(t *testing.T) {
		res, err := openaiToGeminiRequest("gemini-2.5-pro", map[string]any{
			"messages": baseMsgs,
			"response_format": map[string]any{
				"type": "json_schema",
				"json_schema": map[string]any{
					"name": "payload",
					"schema": map[string]any{
						"$schema": "https://json-schema.org/draft/2020-12/schema",
						"type":    "object",
						"properties": map[string]any{
							"ok": map[string]any{"type": "boolean", "nullable": true, "default": true},
						},
						"required": []any{"ok"},
					},
				},
			},
		}, false, nil)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		gc := res["generationConfig"].(map[string]any)
		if gc["responseMimeType"] != "application/json" {
			t.Fatalf("responseMimeType = %#v, want application/json", gc["responseMimeType"])
		}
		rs := gc["responseSchema"].(map[string]any)
		if _, hasDollar := rs["$schema"]; hasDollar {
			t.Fatalf("expected $schema stripped from responseSchema: %#v", rs)
		}
		okProp := rs["properties"].(map[string]any)["ok"].(map[string]any)
		if okProp["type"] != "boolean" || okProp["nullable"] != true {
			t.Fatalf("expected ok property preserved with nullable, got %#v", okProp)
		}
		if _, hasDefault := okProp["default"]; hasDefault {
			t.Fatalf("expected nested default stripped: %#v", okProp)
		}
	})

	t.Run("text sets text/plain", func(t *testing.T) {
		res, err := openaiToGeminiRequest("gemini-2.5-pro", map[string]any{
			"messages":        baseMsgs,
			"tools":           tools,
			"response_format": map[string]any{"type": "text"},
		}, false, nil)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		gc := res["generationConfig"].(map[string]any)
		if gc["responseMimeType"] != "text/plain" {
			t.Fatalf("responseMimeType = %#v, want text/plain", gc["responseMimeType"])
		}
	})

	t.Run("pre-gemini-3 with tools drops json mode", func(t *testing.T) {
		res, err := openaiToGeminiRequest("gemini-2.5-pro", map[string]any{
			"messages":        baseMsgs,
			"tools":           tools,
			"response_format": map[string]any{"type": "json_object"},
		}, false, nil)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		gc := res["generationConfig"].(map[string]any)
		if _, hasMime := gc["responseMimeType"]; hasMime {
			t.Fatalf("expected responseMimeType dropped on gemini-2.5-pro with tools, got %#v", gc)
		}
	})

	t.Run("gemini-3 with tools keeps json_schema", func(t *testing.T) {
		res, err := openaiToGeminiRequest("gemini-3-pro", map[string]any{
			"messages": baseMsgs,
			"tools":    tools,
			"response_format": map[string]any{
				"type": "json_schema",
				"json_schema": map[string]any{
					"schema": map[string]any{"type": "object"},
				},
			},
		}, false, nil)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		gc := res["generationConfig"].(map[string]any)
		if gc["responseMimeType"] != "application/json" || gc["responseSchema"] == nil {
			t.Fatalf("expected responseMimeType and responseSchema kept on gemini-3-pro, got %#v", gc)
		}
	})
}

func TestClaudeURLImageSourcesPreserved(t *testing.T) {
	body := map[string]any{
		"messages": []any{
			map[string]any{
				"role": "user",
				"content": []any{
					map[string]any{"type": "text", "text": "describe"},
					map[string]any{
						"type": "image",
						"source": map[string]any{
							"type":       "base64",
							"media_type": "image/png",
							"data":       "QUJD",
						},
					},
					map[string]any{
						"type": "image",
						"source": map[string]any{
							"type": "url",
							"url":  "https://cdn.example.com/photo.png?size=large",
						},
					},
					map[string]any{
						"type": "image",
						"source": map[string]any{
							"type": "url",
							"url":  "http://insecure.example.com/photo.png",
						},
					},
				},
			},
		},
	}

	t.Run("claude to gemini maps https url to fileData and keeps base64", func(t *testing.T) {
		res, err := claudeToGeminiRequest("gemini-2.5-pro", body, false, nil)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		parts := res["contents"].([]any)[0].(map[string]any)["parts"].([]any)
		if len(parts) != 3 {
			t.Fatalf("len(parts) = %d, want 3 (text + inlineData + https fileData; http dropped): %#v", len(parts), parts)
		}
		inlineData := parts[1].(map[string]any)["inlineData"].(map[string]any)
		if inlineData["mimeType"] != "image/png" || inlineData["data"] != "QUJD" {
			t.Fatalf("unexpected inlineData: %#v", inlineData)
		}
		fileData := parts[2].(map[string]any)["fileData"].(map[string]any)
		if fileData["fileUri"] != "https://cdn.example.com/photo.png?size=large" || fileData["mimeType"] != "image/png" {
			t.Fatalf("unexpected fileData: %#v", fileData)
		}
	})

	t.Run("claude to openai maps url source to image_url and keeps base64", func(t *testing.T) {
		res, err := claudeToOpenAIRequest("gpt-4o", body, false, nil)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		content := res["messages"].([]any)[0].(map[string]any)["content"].([]any)
		if len(content) != 4 {
			t.Fatalf("len(content) = %d, want 4: %#v", len(content), content)
		}
		base64URL := content[1].(map[string]any)["image_url"].(map[string]any)["url"]
		if base64URL != "data:image/png;base64,QUJD" {
			t.Fatalf("base64 image_url = %#v", base64URL)
		}
		httpsURL := content[2].(map[string]any)["image_url"].(map[string]any)["url"]
		if httpsURL != "https://cdn.example.com/photo.png?size=large" {
			t.Fatalf("https image_url = %#v", httpsURL)
		}
		httpURL := content[3].(map[string]any)["image_url"].(map[string]any)["url"]
		if httpURL != "http://insecure.example.com/photo.png" {
			t.Fatalf("http image_url = %#v", httpURL)
		}
	})
}

func TestAntigravityToOpenAI_InlineDataEmitsImageURLParts(t *testing.T) {
	body := map[string]any{
		"request": map[string]any{
			"contents": []any{
				map[string]any{
					"role": "user",
					"parts": []any{
						map[string]any{"text": "before"},
						map[string]any{
							"inlineData": map[string]any{
								"mimeType": "image/png",
								"data":     "QUJD",
							},
						},
						map[string]any{"text": "after"},
					},
				},
				map[string]any{
					"role": "user",
					"parts": []any{
						map[string]any{"text": "text only"},
					},
				},
			},
		},
	}

	res, err := antigravityToOpenAIRequest("gpt-4o", body, false, nil)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	msgs := res["messages"].([]any)
	if len(msgs) != 2 {
		t.Fatalf("len(messages) = %d, want 2: %#v", len(msgs), msgs)
	}
	content := msgs[0].(map[string]any)["content"].([]any)
	if len(content) != 3 {
		t.Fatalf("len(content) = %d, want 3 typed parts: %#v", len(content), content)
	}
	p0 := content[0].(map[string]any)
	p1 := content[1].(map[string]any)
	p2 := content[2].(map[string]any)
	if p0["type"] != "text" || p0["text"] != "before" {
		t.Fatalf("part[0] = %#v", p0)
	}
	if p1["type"] != "image_url" || p1["image_url"].(map[string]any)["url"] != "data:image/png;base64,QUJD" {
		t.Fatalf("part[1] = %#v", p1)
	}
	if p2["type"] != "text" || p2["text"] != "after" {
		t.Fatalf("part[2] = %#v", p2)
	}
	if textOnly := msgs[1].(map[string]any)["content"]; textOnly != "text only" {
		t.Fatalf("text-only content = %#v, want string %q", textOnly, "text only")
	}
}

func TestClaudeToGemini_PreservesTopKAndStopSequences(t *testing.T) {
	res, err := claudeToGeminiRequest("gemini-2.5-pro", map[string]any{
		"top_k":          float64(40),
		"stop_sequences": []any{"END", "", nil, "DONE"},
		"messages": []any{
			map[string]any{"role": "user", "content": "hi"},
		},
	}, false, nil)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	gc := res["generationConfig"].(map[string]any)
	if gc["topK"] != float64(40) {
		t.Fatalf("topK = %#v, want 40", gc["topK"])
	}
	stops, ok := gc["stopSequences"].([]string)
	if !ok || len(stops) != 2 || stops[0] != "END" || stops[1] != "DONE" {
		t.Fatalf("stopSequences = %#v, want [END DONE]", gc["stopSequences"])
	}
}

func TestAntigravityAndGeminiToOpenAI_CallIDPairingFIFO(t *testing.T) {
	t.Run("antigravity pairs fallback and explicit IDs in FIFO order", func(t *testing.T) {
		body := map[string]any{
			"request": map[string]any{
				"contents": []any{
					map[string]any{
						"role": "model",
						"parts": []any{
							map[string]any{"functionCall": map[string]any{"name": "lookup", "args": map[string]any{"q": "first"}}},
							map[string]any{"functionCall": map[string]any{"name": "lookup", "args": map[string]any{"q": "second"}}},
							map[string]any{"functionCall": map[string]any{"id": "explicit_1", "name": "lookup", "args": map[string]any{"q": "third"}}},
						},
					},
					map[string]any{
						"role": "user",
						"parts": []any{
							map[string]any{"functionResponse": map[string]any{"name": "lookup", "response": map[string]any{"result": "r1"}}},
							map[string]any{"functionResponse": map[string]any{"name": "lookup", "response": map[string]any{"result": "r2"}}},
							map[string]any{"functionResponse": map[string]any{"name": "lookup", "response": map[string]any{"result": "r3"}}},
						},
					},
				},
			},
		}

		res, err := antigravityToOpenAIRequest("gpt-4o", body, false, nil)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		msgs := res["messages"].([]any)
		if len(msgs) != 4 {
			t.Fatalf("len(messages) = %d, want 4: %#v", len(msgs), msgs)
		}
		toolCalls := msgs[0].(map[string]any)["tool_calls"].([]any)
		id0 := toolCalls[0].(map[string]any)["id"].(string)
		id1 := toolCalls[1].(map[string]any)["id"].(string)
		id2 := toolCalls[2].(map[string]any)["id"].(string)
		if id0 == "" || id1 == "" || id0 == id1 {
			t.Fatalf("expected distinct non-empty fallback IDs, got %q and %q", id0, id1)
		}
		if id2 != "explicit_1" {
			t.Fatalf("expected explicit ID preserved, got %q", id2)
		}
		if got := msgs[1].(map[string]any)["tool_call_id"]; got != id0 {
			t.Fatalf("tool[0].tool_call_id = %#v, want %q", got, id0)
		}
		if got := msgs[2].(map[string]any)["tool_call_id"]; got != id1 {
			t.Fatalf("tool[1].tool_call_id = %#v, want %q", got, id1)
		}
		if got := msgs[3].(map[string]any)["tool_call_id"]; got != "explicit_1" {
			t.Fatalf("tool[2].tool_call_id = %#v, want explicit_1", got)
		}
	})

	t.Run("gemini uses generated call ID instead of function name and pairs FIFO", func(t *testing.T) {
		body := map[string]any{
			"contents": []any{
				map[string]any{
					"role": "model",
					"parts": []any{
						map[string]any{"functionCall": map[string]any{"name": "lookup", "args": map[string]any{"q": "a"}}},
						map[string]any{"functionCall": map[string]any{"name": "lookup", "args": map[string]any{"q": "b"}}},
					},
				},
				map[string]any{
					"role": "user",
					"parts": []any{
						map[string]any{"functionResponse": map[string]any{"name": "lookup", "response": map[string]any{"result": "ra"}}},
						map[string]any{"functionResponse": map[string]any{"name": "lookup", "response": map[string]any{"result": "rb"}}},
					},
				},
			},
		}

		res, err := geminiToOpenAIRequest("gpt-4o", body, false, nil)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		msgs := res["messages"].([]any)
		if len(msgs) != 3 {
			t.Fatalf("len(messages) = %d, want 3 (1 assistant + 2 tool): %#v", len(msgs), msgs)
		}
		toolCalls := msgs[0].(map[string]any)["tool_calls"].([]any)
		id0 := toolCalls[0].(map[string]any)["id"].(string)
		id1 := toolCalls[1].(map[string]any)["id"].(string)
		if id0 == "lookup" || id1 == "lookup" || id0 == id1 {
			t.Fatalf("expected generated fallback IDs distinct from function name, got %q and %q", id0, id1)
		}
		if got := msgs[1].(map[string]any)["tool_call_id"]; got != id0 {
			t.Fatalf("tool[0].tool_call_id = %#v, want %q", got, id0)
		}
		if got := msgs[2].(map[string]any)["tool_call_id"]; got != id1 {
			t.Fatalf("tool[1].tool_call_id = %#v, want %q", got, id1)
		}
	})
}

func TestGeminiToOpenAI_InlineDataAndMixedParts(t *testing.T) {
	body := map[string]any{
		"contents": []any{
			map[string]any{
				"role": "user",
				"parts": []any{
					map[string]any{"text": "before"},
					map[string]any{
						"inlineData": map[string]any{
							"mimeType": "image/png",
							"data":     "QUJD",
						},
					},
					map[string]any{"text": "after"},
				},
			},
			map[string]any{
				"role": "user",
				"parts": []any{
					map[string]any{"text": "plain"},
				},
			},
		},
	}

	res, err := geminiToOpenAIRequest("gpt-4o", body, false, nil)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	msgs := res["messages"].([]any)
	if len(msgs) != 2 {
		t.Fatalf("len(messages) = %d, want 2: %#v", len(msgs), msgs)
	}
	content := msgs[0].(map[string]any)["content"].([]any)
	if len(content) != 3 {
		t.Fatalf("len(content) = %d, want 3 typed parts: %#v", len(content), content)
	}
	if content[0].(map[string]any)["type"] != "text" || content[0].(map[string]any)["text"] != "before" {
		t.Fatalf("part[0] = %#v", content[0])
	}
	if content[1].(map[string]any)["type"] != "image_url" || content[1].(map[string]any)["image_url"].(map[string]any)["url"] != "data:image/png;base64,QUJD" {
		t.Fatalf("part[1] = %#v", content[1])
	}
	if content[2].(map[string]any)["type"] != "text" || content[2].(map[string]any)["text"] != "after" {
		t.Fatalf("part[2] = %#v", content[2])
	}
	if got := msgs[1].(map[string]any)["content"]; got != "plain" {
		t.Fatalf("text-only content = %#v, want %q", got, "plain")
	}
}

func TestOpenAIToClaudeThinking_ReasoningEffortNoneAndOff(t *testing.T) {
	baseMsgs := []any{map[string]any{"role": "user", "content": "hi"}}

	for _, effort := range []string{"none", "off", "NONE", " off "} {
		for _, model := range []string{"claude-opus-4-6", "claude-opus-4-7", "claude-sonnet-4-5"} {
			res, err := openaiToClaudeRequest(model, map[string]any{
				"messages":         baseMsgs,
				"max_tokens":       float64(2000),
				"temperature":      float64(0.4),
				"reasoning_effort": effort,
			}, false, map[string]any{"_provider": "anthropic"})
			if err != nil {
				t.Fatalf("model=%s effort=%q error: %v", model, effort, err)
			}
			thinking, ok := res["thinking"].(map[string]any)
			if !ok || thinking["type"] != "disabled" {
				t.Fatalf("model=%s effort=%q thinking = %#v, want {type: disabled}", model, effort, res["thinking"])
			}
			if res["temperature"] != float64(0.4) {
				t.Fatalf("model=%s effort=%q expected temperature preserved, got %#v", model, effort, res["temperature"])
			}

			// Default provider (nil credentials) still emits thinking: {"type": "disabled"}.
			resDefault, err := openaiToClaudeRequest(model, map[string]any{
				"messages":         baseMsgs,
				"max_tokens":       float64(2000),
				"reasoning_effort": effort,
			}, false, nil)
			if err != nil {
				t.Fatalf("model=%s effort=%q default creds error: %v", model, effort, err)
			}
			thDefault, ok := resDefault["thinking"].(map[string]any)
			if !ok || thDefault["type"] != "disabled" {
				t.Fatalf("model=%s effort=%q default creds thinking = %#v, want {type: disabled}", model, effort, resDefault["thinking"])
			}
		}
	}

	// Explicit body.thinking still takes precedence over reasoning_effort="none".
	resExplicit, err := openaiToClaudeRequest("claude-opus-4-6", map[string]any{
		"messages":         baseMsgs,
		"max_tokens":       float64(2000),
		"thinking":         map[string]any{"type": "enabled", "budget_tokens": float64(2048)},
		"reasoning_effort": "none",
	}, false, nil)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	thinking, ok := resExplicit["thinking"].(map[string]any)
	if !ok || thinking["type"] != "enabled" || thinking["budget_tokens"] != 2048 {
		t.Fatalf("expected explicit thinking to win over reasoning_effort=none, got %#v", resExplicit["thinking"])
	}
}

func TestOpenAIToGemini_SchemaNormalizationToolsAndResponseSchema(t *testing.T) {
	baseMsgs := []any{map[string]any{"role": "user", "content": "hi"}}

	t.Run("normalizes tool parameters resolving refs, const, unions, and preserving property names", func(t *testing.T) {
		body := map[string]any{
			"messages": baseMsgs,
			"tools": []any{
				map[string]any{
					"type": "function",
					"function": map[string]any{
						"name": "search",
						"parameters": map[string]any{
							"$schema":              "https://json-schema.org/draft/2020-12/schema",
							"additionalProperties": false,
							"$defs": map[string]any{
								"Filter": map[string]any{
									"type":                 "object",
									"additionalProperties": false,
									"properties": map[string]any{
										"kind":  map[string]any{"const": "exact"},
										"limit": map[string]any{"anyOf": []any{map[string]any{"const": 1}, map[string]any{"const": 5}}},
										"definitions": map[string]any{
											"type":      "string",
											"minLength": 1,
											"pattern":   "^[a-z]+$",
										},
									},
									"required": []any{"kind", "kind", "nonexistent"},
								},
							},
							"type": "object",
							"properties": map[string]any{
								"filter": map[string]any{"$ref": "#/$defs/Filter"},
								"tags":   map[string]any{"type": []any{"array", "null"}},
							},
							"required": []any{"filter"},
						},
					},
				},
			},
		}

		res, err := openaiToGeminiRequest("gemini-2.5-pro", body, false, nil)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		decls := res["tools"].([]any)[0].(map[string]any)["functionDeclarations"].([]any)
		params := decls[0].(map[string]any)["parameters"].(map[string]any)

		for _, forbidden := range []string{"$schema", "$defs", "additionalProperties"} {
			if _, exists := params[forbidden]; exists {
				t.Fatalf("expected %s stripped from tool parameters: %#v", forbidden, params)
			}
		}

		props := params["properties"].(map[string]any)
		filter := props["filter"].(map[string]any)
		if _, hasRef := filter["$ref"]; hasRef {
			t.Fatalf("expected $ref resolved and removed: %#v", filter)
		}
		filterProps := filter["properties"].(map[string]any)
		kind := filterProps["kind"].(map[string]any)
		if kind["type"] != "string" || !jsonEqual(kind["enum"], []any{"exact"}) {
			t.Fatalf("expected const converted to enum, got %#v", kind)
		}
		limit := filterProps["limit"].(map[string]any)
		if limit["type"] != "integer" || limit["minimum"] != int64(1) || limit["maximum"] != int64(5) {
			t.Fatalf("expected numeric union converted to integer bounds, got %#v", limit)
		}
		defsProp, hasDefsProp := filterProps["definitions"].(map[string]any)
		if !hasDefsProp {
			t.Fatalf("expected property literally named 'definitions' preserved, got %#v", filterProps)
		}
		if _, hasMinLen := defsProp["minLength"]; hasMinLen {
			t.Fatalf("expected nested minLength stripped: %#v", defsProp)
		}
		if defsProp["pattern"] != "^[a-z]+$" {
			t.Fatalf("expected pattern preserved: %#v", defsProp)
		}
		if !jsonEqual(filter["required"], []any{"kind"}) {
			t.Fatalf("expected deduped/pruned required=[kind], got %#v", filter["required"])
		}

		tags := props["tags"].(map[string]any)
		if tags["type"] != "array" {
			t.Fatalf("expected array type union flattened to array, got %#v", tags)
		}
		if _, hasNullable := tags["nullable"]; hasNullable {
			t.Fatalf("tool parameters should not add nullable, got %#v", tags)
		}
		if items, ok := tags["items"].(map[string]any); !ok || items["type"] != "string" {
			t.Fatalf("expected array items defaulted to string, got %#v", tags["items"])
		}
	})

	t.Run("normalizes responseSchema preserving nullable and resolving refs/const/allOf", func(t *testing.T) {
		body := map[string]any{
			"messages": baseMsgs,
			"response_format": map[string]any{
				"type": "json_schema",
				"json_schema": map[string]any{
					"name": "resp",
					"schema": map[string]any{
						"$defs": map[string]any{
							"Note": map[string]any{"type": []any{"string", "null"}},
						},
						"type": "object",
						"allOf": []any{
							map[string]any{
								"properties": map[string]any{
									"status": map[string]any{"const": "ok"},
								},
								"required": []any{"status"},
							},
							map[string]any{
								"properties": map[string]any{
									"count": map[string]any{"anyOf": []any{map[string]any{"type": "integer"}, map[string]any{"type": "null"}}},
									"note":  map[string]any{"$ref": "#/$defs/Note"},
									"tag":   map[string]any{"enum": []any{"v1", nil}},
								},
							},
						},
					},
				},
			},
		}

		res, err := openaiToGeminiRequest("gemini-2.5-pro", body, false, nil)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		rs := res["generationConfig"].(map[string]any)["responseSchema"].(map[string]any)
		if _, hasAllOf := rs["allOf"]; hasAllOf {
			t.Fatalf("expected allOf merged and removed: %#v", rs)
		}
		props := rs["properties"].(map[string]any)
		if status := props["status"].(map[string]any); status["type"] != "string" || !jsonEqual(status["enum"], []any{"ok"}) {
			t.Fatalf("unexpected status schema: %#v", status)
		}
		if count := props["count"].(map[string]any); count["type"] != "integer" || count["nullable"] != true {
			t.Fatalf("expected count nullable:true preserved, got %#v", count)
		}
		if note := props["note"].(map[string]any); note["type"] != "string" || note["nullable"] != true {
			t.Fatalf("expected note nullable:true preserved through $ref, got %#v", note)
		}
		if tag := props["tag"].(map[string]any); tag["type"] != "string" || tag["nullable"] != true || !jsonEqual(tag["enum"], []any{"v1"}) {
			t.Fatalf("expected enum with null to preserve nullable:true, got %#v", tag)
		}
	})

	t.Run("rejects exponential $ref fan-out and deep nesting with SchemaPreparationError", func(t *testing.T) {
		fanOut := func(levels int) map[string]any {
			defs := map[string]any{}
			for i := 0; i < levels; i++ {
				defs[string(rune('A'+i))] = map[string]any{
					"type": "object",
					"properties": map[string]any{
						"left":  map[string]any{"$ref": "#/$defs/" + string(rune('A'+i+1))},
						"right": map[string]any{"$ref": "#/$defs/" + string(rune('A'+i+1))},
					},
				}
			}
			defs[string(rune('A'+levels))] = map[string]any{"type": "string"}
			return map[string]any{
				"$defs": defs,
				"type":  "object",
				"properties": map[string]any{
					"root": map[string]any{"$ref": "#/$defs/A"},
				},
			}
		}

		_, err := openaiToGeminiRequest("gemini-2.5-pro", map[string]any{
			"messages": baseMsgs,
			"tools": []any{
				map[string]any{
					"type": "function",
					"function": map[string]any{
						"name":       "boom",
						"parameters": fanOut(20),
					},
				},
			},
		}, false, nil)
		var prepErr *SchemaPreparationError
		if !errors.As(err, &prepErr) || prepErr.Code != "schema_size" {
			t.Fatalf("expected SchemaPreparationError(schema_size), got %T (%v)", err, err)
		}

		// Plain deep nesting (> 64 levels)
		deep := map[string]any{"type": "string"}
		for i := 0; i < 80; i++ {
			deep = map[string]any{"type": "object", "properties": map[string]any{"n": deep}}
		}
		_, err = openaiToGeminiRequest("gemini-2.5-pro", map[string]any{
			"messages": baseMsgs,
			"response_format": map[string]any{
				"type":        "json_schema",
				"json_schema": map[string]any{"schema": deep},
			},
		}, false, nil)
		if !errors.As(err, &prepErr) || prepErr.Code != "schema_depth" {
			t.Fatalf("expected SchemaPreparationError(schema_depth), got %T (%v)", err, err)
		}
	})

	t.Run("rejects unrepresentable constraints and unresolvable refs", func(t *testing.T) {
		cases := []struct {
			name   string
			schema map[string]any
		}{
			{
				name: "external ref",
				schema: map[string]any{
					"type": "object",
					"properties": map[string]any{
						"x": map[string]any{"$ref": "https://example.com/schema.json"},
					},
				},
			},
			{
				name: "missing local ref",
				schema: map[string]any{
					"type": "object",
					"properties": map[string]any{
						"x": map[string]any{"$ref": "#/$defs/Missing"},
					},
				},
			},
			{
				name: "non-primitive const",
				schema: map[string]any{
					"type": "object",
					"properties": map[string]any{
						"x": map[string]any{"const": map[string]any{"k": "v"}},
					},
				},
			},
			{
				name: "conflicting numeric union bounds",
				schema: map[string]any{
					"type": "object",
					"properties": map[string]any{
						"x": map[string]any{
							"minimum": 10,
							"anyOf":   []any{map[string]any{"const": 1}, map[string]any{"const": 2}},
						},
					},
				},
			},
			{
				name: "conflicting allOf types",
				schema: map[string]any{
					"type": "object",
					"properties": map[string]any{
						"x": map[string]any{
							"allOf": []any{map[string]any{"type": "string"}, map[string]any{"type": "number"}},
						},
					},
				},
			},
			{
				name: "standalone null type",
				schema: map[string]any{
					"type": "object",
					"properties": map[string]any{
						"x": map[string]any{"type": "null"},
					},
				},
			},
		}

		for _, tc := range cases {
			t.Run(tc.name, func(t *testing.T) {
				_, err := openaiToGeminiRequest("gemini-2.5-pro", map[string]any{
					"messages": baseMsgs,
					"response_format": map[string]any{
						"type":        "json_schema",
						"json_schema": map[string]any{"schema": tc.schema},
					},
				}, false, nil)
				var prepErr *SchemaPreparationError
				if !errors.As(err, &prepErr) {
					t.Fatalf("%s: expected SchemaPreparationError, got %T (%v)", tc.name, err, err)
				}
			})
		}
	})

	t.Run("allOf intersects repeated properties and preserves minimum-only bounds", func(t *testing.T) {
		res, err := openaiToGeminiRequest("gemini-2.5-pro", map[string]any{
			"messages": baseMsgs,
			"response_format": map[string]any{
				"type": "json_schema",
				"json_schema": map[string]any{
					"schema": map[string]any{
						"type": "object",
						"properties": map[string]any{
							"score": map[string]any{"type": "number", "minimum": 0},
						},
						"allOf": []any{
							map[string]any{
								"properties": map[string]any{
									"score": map[string]any{"maximum": 10},
									"floor": map[string]any{"type": "integer", "minimum": 1},
								},
							},
						},
					},
				},
			},
		}, false, nil)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		props := res["generationConfig"].(map[string]any)["responseSchema"].(map[string]any)["properties"].(map[string]any)
		score := props["score"].(map[string]any)
		minVal, minOK := toFloat64(score["minimum"])
		maxVal, maxOK := toFloat64(score["maximum"])
		if !minOK || !maxOK || minVal != 0 || maxVal != 10 {
			t.Fatalf("score bounds = %#v, want minimum=0 maximum=10", score)
		}
		floor := props["floor"].(map[string]any)
		floorMin, floorMinOK := toFloat64(floor["minimum"])
		if !floorMinOK || floorMin != 1 {
			t.Fatalf("floor.minimum = %#v, want 1", floor["minimum"])
		}
		if _, hasMax := floor["maximum"]; hasMax {
			t.Fatalf("minimum-only property unexpectedly gained maximum: %#v", floor)
		}

		// Conflicting repeated property bounds must fail with SchemaPreparationError.
		_, err = openaiToGeminiRequest("gemini-2.5-pro", map[string]any{
			"messages": baseMsgs,
			"response_format": map[string]any{
				"type": "json_schema",
				"json_schema": map[string]any{
					"schema": map[string]any{
						"type": "object",
						"properties": map[string]any{
							"score": map[string]any{"type": "number", "minimum": 20},
						},
						"allOf": []any{
							map[string]any{
								"properties": map[string]any{
									"score": map[string]any{"maximum": 10},
								},
							},
						},
					},
				},
			},
		}, false, nil)
		var prepErr *SchemaPreparationError
		if !errors.As(err, &prepErr) {
			t.Fatalf("expected SchemaPreparationError for conflicting allOf property bounds, got %T (%v)", err, err)
		}
	})

	t.Run("allOf top-level minimum and maximum bounds do not collapse to singleton", func(t *testing.T) {
		res, err := openaiToGeminiRequest("gemini-2.5-pro", map[string]any{
			"messages": baseMsgs,
			"response_format": map[string]any{
				"type": "json_schema",
				"json_schema": map[string]any{
					"schema": map[string]any{
						"type": "object",
						"properties": map[string]any{
							"bounded": map[string]any{
								"type":  "number",
								"allOf": []any{map[string]any{"minimum": 0}, map[string]any{"maximum": 10}},
							},
							"minOnly": map[string]any{
								"type":  "number",
								"allOf": []any{map[string]any{"minimum": 0}},
							},
						},
					},
				},
			},
		}, false, nil)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		props := res["generationConfig"].(map[string]any)["responseSchema"].(map[string]any)["properties"].(map[string]any)
		bounded := props["bounded"].(map[string]any)
		bMin, bMinOK := toFloat64(bounded["minimum"])
		bMax, bMaxOK := toFloat64(bounded["maximum"])
		if !bMinOK || !bMaxOK || bMin != 0 || bMax != 10 {
			t.Fatalf("bounded = %#v, want minimum=0 maximum=10", bounded)
		}
		minOnly := props["minOnly"].(map[string]any)
		mMin, mMinOK := toFloat64(minOnly["minimum"])
		if !mMinOK || mMin != 0 {
			t.Fatalf("minOnly.minimum = %#v, want 0", minOnly["minimum"])
		}
		if _, hasMax := minOnly["maximum"]; hasMax {
			t.Fatalf("minOnly unexpectedly gained maximum: %#v", minOnly)
		}
	})

	t.Run("claudeToGemini resolves $defs and $ref in tool input_schema", func(t *testing.T) {
		res, err := claudeToGeminiRequest("gemini-2.5-pro", map[string]any{
			"messages": []any{map[string]any{"role": "user", "content": "hi"}},
			"tools": []any{
				map[string]any{
					"name":        "lookup",
					"description": "Lookup item",
					"input_schema": map[string]any{
						"type": "object",
						"$defs": map[string]any{
							"ItemID": map[string]any{"type": "string", "description": "Opaque ID"},
						},
						"properties": map[string]any{
							"id": map[string]any{"$ref": "#/$defs/ItemID"},
						},
						"required": []any{"id"},
					},
				},
			},
		}, false, nil)
		if err != nil {
			t.Fatalf("claudeToGeminiRequest error: %v", err)
		}
		tools := res["tools"].([]any)
		params := tools[0].(map[string]any)["functionDeclarations"].([]any)[0].(map[string]any)["parameters"].(map[string]any)
		if _, has := params["$defs"]; has {
			t.Fatalf("expected $defs stripped from parameters: %#v", params)
		}
		idProp := params["properties"].(map[string]any)["id"].(map[string]any)
		if _, has := idProp["$ref"]; has {
			t.Fatalf("expected $ref resolved in id property: %#v", idProp)
		}
		if idProp["type"] != "string" {
			t.Fatalf("expected resolved id type=string, got %#v", idProp)
		}
	})

	t.Run("claudeToGemini retains thoughtSignature and tool_result is_error", func(t *testing.T) {
		res, err := claudeToGeminiRequest("gemini-2.5-pro", map[string]any{
			"messages": []any{
				map[string]any{
					"role": "assistant",
					"content": []any{
						map[string]any{
							"type":             "tool_use",
							"id":               "tu_1",
							"name":             "lookup",
							"input":            map[string]any{"q": "hi"},
							"thoughtSignature": "sig_abc",
						},
					},
				},
				map[string]any{
					"role": "user",
					"content": []any{
						map[string]any{"type": "tool_result", "tool_use_id": "tu_1", "content": "boom", "is_error": true},
					},
				},
			},
		}, false, nil)
		if err != nil {
			t.Fatalf("claudeToGeminiRequest error: %v", err)
		}
		contents := res["contents"].([]any)
		fnPart := contents[0].(map[string]any)["parts"].([]any)[0].(map[string]any)
		if fnPart["thoughtSignature"] != "sig_abc" {
			t.Fatalf("expected thoughtSignature preserved, got %#v", fnPart)
		}
		respObj := contents[1].(map[string]any)["parts"].([]any)[0].(map[string]any)["functionResponse"].(map[string]any)["response"].(map[string]any)
		if respObj["error"] != "boom" {
			t.Fatalf("expected response.error=boom, got %#v", respObj)
		}
		if _, has := respObj["result"]; has {
			t.Fatalf("did not expect response.result when is_error=true: %#v", respObj)
		}
	})

	t.Run("openaiToGemini skips unused $defs, intersects enums in order, keeps multimodal tool results and reused call IDs", func(t *testing.T) {
		// 1. Reused call_1 across turns + multimodal tool result (text + image_url).
		res, err := openaiToGeminiRequest("gemini-2.5-pro", map[string]any{
			"messages": []any{
				map[string]any{"role": "user", "content": "start"},
				map[string]any{
					"role": "assistant",
					"tool_calls": []any{
						map[string]any{"id": "call_1", "type": "function", "function": map[string]any{"name": "lookup", "arguments": "{}"}},
					},
				},
				map[string]any{"role": "tool", "tool_call_id": "call_1", "content": "first"},
				map[string]any{
					"role": "assistant",
					"tool_calls": []any{
						map[string]any{"id": "call_1", "type": "function", "function": map[string]any{"name": "save", "arguments": "{}"}},
					},
				},
				map[string]any{
					"role":         "tool",
					"tool_call_id": "call_1",
					"content": []any{
						map[string]any{"type": "text", "text": "second"},
						map[string]any{"type": "image_url", "image_url": map[string]any{"url": "data:image/png;base64,AAAA"}},
					},
				},
			},
		}, false, nil)
		if err != nil {
			t.Fatalf("openaiToGeminiRequest error: %v", err)
		}
		rawContents, _ := json.Marshal(res["contents"])
		s := string(rawContents)
		if !strings.Contains(s, `source=\"lookup\"`) || !strings.Contains(s, "first") ||
			!strings.Contains(s, `source=\"save\"`) || !strings.Contains(s, "second") ||
			!strings.Contains(s, `"inlineData"`) {
			t.Fatalf("expected both turns and image preserved, got %s", s)
		}

		// 2. Enum intersection preserves order + unused $defs with conflicting types does not fail.
		schemaRes, err := openaiToGeminiRequest("gemini-2.5-pro", map[string]any{
			"messages": baseMsgs,
			"response_format": map[string]any{
				"type": "json_schema",
				"json_schema": map[string]any{
					"schema": map[string]any{
						"type": "object",
						"$defs": map[string]any{
							"UnusedBad": map[string]any{
								"allOf": []any{map[string]any{"type": "string"}, map[string]any{"type": "number"}},
							},
						},
						"properties": map[string]any{
							"color": map[string]any{
								"type":  "string",
								"enum":  []any{"red", "green", "blue"},
								"allOf": []any{map[string]any{"enum": []any{"blue", "red", "yellow"}}},
							},
						},
					},
				},
			},
		}, false, nil)
		if err != nil {
			t.Fatalf("expected unused $defs skipped, got error: %v", err)
		}
		colorEnum := schemaRes["generationConfig"].(map[string]any)["responseSchema"].(map[string]any)["properties"].(map[string]any)["color"].(map[string]any)["enum"].([]any)
		if len(colorEnum) != 2 || colorEnum[0] != "red" || colorEnum[1] != "blue" {
			t.Fatalf("expected ordered enum [red blue], got %#v", colorEnum)
		}
	})
}

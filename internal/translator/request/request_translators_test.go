package request

import (
	"encoding/json"
	"os"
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

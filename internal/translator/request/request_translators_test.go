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
	Expected map[string]interface{}
}

type translateRequestInput struct {
	SourceFormat string
	TargetFormat string
	Model        string
	Body         map[string]interface{}
	Stream       bool
	Credentials  map[string]interface{}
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
				SourceFormat string                 `json:"sourceFormat"`
				TargetFormat string                 `json:"targetFormat"`
				Model        string                 `json:"model"`
				Body         map[string]interface{} `json:"body"`
				Stream       bool                   `json:"stream"`
				Credentials  map[string]interface{} `json:"credentials"`
				Provider     string                 `json:"provider"`
			} `json:"input"`
			Output map[string]interface{} `json:"output"`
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

			var resultNorm, expectedNorm interface{}
			json.Unmarshal(resultJSON, &resultNorm)
			json.Unmarshal(expectedJSON, &expectedNorm)

			if !jsonEqual(resultNorm, expectedNorm) {
				t.Errorf("Output mismatch for %s\ngot: %s\nwant: %s", name, string(resultJSON), string(expectedJSON))
			}
		})
	}
}

func filterInternalFields(obj map[string]interface{}) {
	delete(obj, "_toolNameMap")
	if messages, ok := obj["messages"].([]interface{}); ok {
		for _, msg := range messages {
			if msgMap, ok := msg.(map[string]interface{}); ok {
				delete(msgMap, "_toolNameMap")
			}
		}
	}
	if tools, ok := obj["tools"].([]interface{}); ok {
		for _, tool := range tools {
			if toolMap, ok := tool.(map[string]interface{}); ok {
				delete(toolMap, "_toolNameMap")
			}
		}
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

func TestOpenAIToClaudeMergesAdjacentUserToolResults(t *testing.T) {
	body := map[string]interface{}{
		"messages": []interface{}{
			map[string]interface{}{"role": "user", "content": "first"},
			map[string]interface{}{
				"role":    "assistant",
				"content": nil,
				"tool_calls": []interface{}{
					map[string]interface{}{
						"id":   "call_1",
						"type": "function",
						"function": map[string]interface{}{
							"name":      "lookup",
							"arguments": `{"query":"x"}`,
						},
					},
				},
			},
			map[string]interface{}{"role": "tool", "tool_call_id": "call_1", "content": "result"},
			map[string]interface{}{"role": "user", "content": "next"},
		},
	}

	got, err := translator.TranslateRequest("openai", "claude", "claude-3-5-sonnet", body, false, nil)
	if err != nil {
		t.Fatal(err)
	}
	messages := got["messages"].([]interface{})
	if len(messages) != 3 {
		t.Fatalf("messages length = %d, want 3", len(messages))
	}
	last := messages[2].(map[string]interface{})
	content := last["content"].([]interface{})
	if len(content) != 2 || content[0].(map[string]interface{})["type"] != "tool_result" || content[1].(map[string]interface{})["text"] != "next" {
		t.Fatalf("merged tool-result/user content = %#v", content)
	}
}

func TestOpenAIToGeminiHistoricalToolCallsBecomeMergedContext(t *testing.T) {
	body := map[string]interface{}{
		"max_tokens": 2048,
		"messages": []interface{}{
			map[string]interface{}{"role": "user", "content": "first"},
			map[string]interface{}{
				"role":    "assistant",
				"content": nil,
				"tool_calls": []interface{}{
					map[string]interface{}{
						"id":   "call_1",
						"type": "function",
						"function": map[string]interface{}{
							"name":      "lookup",
							"arguments": `{"query":"x"}`,
						},
					},
				},
			},
			map[string]interface{}{"role": "tool", "tool_call_id": "call_1", "content": `{"ok":true}`},
			map[string]interface{}{"role": "user", "content": "next"},
		},
		"tools": []interface{}{
			map[string]interface{}{"type": "function", "function": map[string]interface{}{"name": "lookup", "parameters": map[string]interface{}{"type": "object"}}},
			map[string]interface{}{"type": "function", "function": map[string]interface{}{"name": "save", "parameters": map[string]interface{}{"type": "object"}}},
		},
	}

	got, err := translator.TranslateRequest("openai", "gemini", "gemini-2.5-flash", body, false, nil)
	if err != nil {
		t.Fatal(err)
	}
	contents := got["contents"].([]interface{})
	if len(contents) != 1 {
		t.Fatalf("contents length = %d, want 1", len(contents))
	}
	parts := contents[0].(map[string]interface{})["parts"].([]interface{})
	if len(parts) != 3 || parts[1].(map[string]interface{})["text"] != "<previous_tool_result_context source=\"lookup\">\n{\"ok\":true}\n</previous_tool_result_context>" {
		t.Fatalf("merged history parts = %#v", parts)
	}
	generationConfig := got["generationConfig"].(map[string]interface{})
	thinkingConfig := generationConfig["thinkingConfig"].(map[string]interface{})
	if thinkingConfig["thinkingBudget"] != 1024 {
		t.Fatalf("thinkingBudget = %v, want 1024", thinkingConfig["thinkingBudget"])
	}
	tools := got["tools"].([]interface{})
	if len(tools) != 1 {
		t.Fatalf("Gemini tools length = %d, want 1", len(tools))
	}
	declarations := tools[0].(map[string]interface{})["functionDeclarations"].([]interface{})
	if len(declarations) != 2 {
		t.Fatalf("Gemini tools = %#v, want one declaration group with two functions", tools)
	}
	toolConfig := got["toolConfig"].(map[string]interface{})["functionCallingConfig"].(map[string]interface{})
	if toolConfig["mode"] != "VALIDATED" {
		t.Fatalf("function-calling mode = %v, want VALIDATED", toolConfig["mode"])
	}
}

func TestOpenAIToResponsesNullContentToolCallsBecomeFunctionCallItems(t *testing.T) {
	body := map[string]interface{}{
		"messages": []interface{}{
			map[string]interface{}{
				"role":    "assistant",
				"content": nil,
				"tool_calls": []interface{}{
					map[string]interface{}{
						"id":   "call_1",
						"type": "function",
						"function": map[string]interface{}{
							"name":      "lookup",
							"arguments": `{"query":"x"}`,
						},
					},
				},
			},
		},
		"tools": []interface{}{
			map[string]interface{}{
				"type": "function",
				"function": map[string]interface{}{
					"name": "lookup",
					"parameters": map[string]interface{}{
						"type": "object",
						"properties": map[string]interface{}{
							"scope": map[string]interface{}{
								"type":        "string",
								"description": "Search scope.",
							},
						},
						"required": []interface{}{},
					},
				},
			},
		},
	}

	got, err := translator.TranslateRequest("openai", "openai-responses", "gpt-4o", body, false, nil)
	if err != nil {
		t.Fatal(err)
	}
	input := got["input"].([]interface{})
	if len(input) != 1 {
		t.Fatalf("input length = %d, want 1", len(input))
	}
	call := input[0].(map[string]interface{})
	if call["type"] != "function_call" || call["call_id"] != "call_1" || call["name"] != "lookup" || call["arguments"] != `{"query":"x"}` || call["status"] != "completed" {
		t.Fatalf("function call item = %#v", call)
	}
	tool := got["tools"].([]interface{})[0].(map[string]interface{})
	if tool["strict"] != false {
		t.Fatalf("tool strict = %v, want false", tool["strict"])
	}
	parameters := tool["parameters"].(map[string]interface{})
	scope := parameters["properties"].(map[string]interface{})["scope"].(map[string]interface{})
	if !jsonEqual(scope["type"], []interface{}{"string", "null"}) || scope["description"] != "Search scope. (null = omit this parameter)" {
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

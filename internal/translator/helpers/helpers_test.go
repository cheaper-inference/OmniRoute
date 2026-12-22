package helpers

import (
	"encoding/json"
	"errors"
	"os"
	"path/filepath"
	"reflect"
	"regexp"
	"sync"
	"testing"
)

var timestamp13DigitsRe = regexp.MustCompile(`^[0-9]{13}$`)

func TestHelperFixtures(t *testing.T) {
	type fixture struct {
		Input  json.RawMessage `json:"input"`
		Output json.RawMessage `json:"output"`
	}

	data, err := os.ReadFile(filepath.Join("..", "testdata", "helper-fixtures.json"))
	if err != nil {
		t.Fatal(err)
	}
	var fixtures map[string]fixture
	if err := json.Unmarshal(data, &fixtures); err != nil {
		t.Fatal(err)
	}

	for name, testCase := range fixtures {
		t.Run(name, func(t *testing.T) {
			var input any
			if err := json.Unmarshal(testCase.Input, &input); err != nil {
				t.Fatal(err)
			}
			var want any
			if len(testCase.Output) > 0 {
				if err := json.Unmarshal(testCase.Output, &want); err != nil {
					t.Fatal(err)
				}
			}

			var got any
			switch name {
			case "maxTokensHelper_adjustMaxTokens", "maxTokensHelper_adjustMaxTokens_default":
				body, ok := input.(map[string]any)
				if !ok {
					t.Fatalf("fixture input has type %T, want object", input)
				}
				got = AdjustMaxTokens(body, AdjustMaxTokensOptions{})
			case "schemaCoercion_normalizeClaudeToolInputSchema":
				inputMap := input.(map[string]any)
				got = NormalizeClaudeToolInputSchema(inputMap["schema"])
			case "schemaCoercion_sanitizeToolId":
				got = SanitizeToolId(input.(string))
			case "jsonUtil_safeParseJSON_valid", "jsonUtil_safeParseJSON_invalid":
				got = SafeParseJSON[any](input, nil)
			default:
				t.Fatalf("no fixture adapter for %q", name)
			}
			assertJSONEqual(t, got, want)
		})
	}
}

func TestAdjustMaxTokensBoundaries(t *testing.T) {
	tests := []struct {
		name    string
		body    map[string]any
		options AdjustMaxTokensOptions
		want    int
	}{
		{"missing uses default", map[string]any{}, AdjustMaxTokensOptions{}, DefaultMaxTokens},
		{"nonpositive is clamped", map[string]any{"max_tokens": -8}, AdjustMaxTokensOptions{}, 1},
		{"completion cap is fallback", map[string]any{"max_completion_tokens": 2048}, AdjustMaxTokensOptions{}, 2048},
		{"tools receive minimum", map[string]any{"max_tokens": 10, "tools": []any{map[string]any{}}}, AdjustMaxTokensOptions{}, DefaultMinTokens},
		{"explicit cap can be honored", map[string]any{"max_tokens": 10, "tools": []any{map[string]any{}}}, AdjustMaxTokensOptions{HonorExplicitCap: true}, 10},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := AdjustMaxTokens(tt.body, tt.options); got != tt.want {
				t.Fatalf("AdjustMaxTokens() = %d, want %d", got, tt.want)
			}
		})
	}
}

func TestPrepareClaudeRequestConvertsSystemToolsAndToolResults(t *testing.T) {
	body := map[string]any{
		"messages": []any{
			map[string]any{"role": "system", "content": "ignored"},
			map[string]any{
				"role": "assistant",
				"tool_calls": []any{
					map[string]any{
						"id": "call-1",
						"function": map[string]any{
							"name":      "lookup",
							"arguments": `{"query":"x"}`,
						},
					},
				},
			},
			map[string]any{"role": "tool", "tool_call_id": "call-1", "content": "found"},
		},
	}

	got := PrepareClaudeRequest(body)
	messages := got["messages"].([]any)
	if len(messages) != 2 {
		t.Fatalf("got %d messages, want system removed and 2 retained", len(messages))
	}
	assistant := messages[0].(map[string]any)
	blocks := assistant["content"].([]any)
	toolUse := blocks[0].(map[string]any)
	if toolUse["type"] != "tool_use" || toolUse["id"] != "call-1" || toolUse["name"] != "lookup" {
		t.Fatalf("unexpected Claude tool_use block: %#v", toolUse)
	}
	assertJSONEqual(t, toolUse["input"], map[string]any{"query": "x"})
	toolResult := messages[1].(map[string]any)
	if toolResult["role"] != "user" {
		t.Fatalf("tool result role = %v, want user", toolResult["role"])
	}
	resultBlock := toolResult["content"].([]any)[0].(map[string]any)
	if resultBlock["type"] != "tool_result" || resultBlock["tool_use_id"] != "call-1" {
		t.Fatalf("unexpected tool result block: %#v", resultBlock)
	}
	if len(body["messages"].([]any)) != 3 {
		t.Fatal("PrepareClaudeRequest mutated the input message list")
	}
}

func TestDropUnsignedAnthropicThinkingKeepsSignedBlocks(t *testing.T) {
	body := ClaudeRequestBody{"messages": []any{
		map[string]any{"role": "assistant", "content": []any{
			map[string]any{"type": "thinking", "thinking": "unsigned"},
			map[string]any{"type": "thinking", "thinking": "signed", "signature": "sig"},
			map[string]any{"type": "text", "text": "answer"},
		}},
	}}

	DropUnsignedAnthropicThinking(body)
	content := body["messages"].([]any)[0].(map[string]any)["content"].([]any)
	if len(content) != 2 || content[0].(map[string]any)["signature"] != "sig" {
		t.Fatalf("unexpected assistant content after dropping unsigned thinking: %#v", content)
	}
}

func TestEnforceCacheControlBlockLimitRemovesOldestMarkers(t *testing.T) {
	first := map[string]any{"type": "text", "cache_control": map[string]any{"type": "ephemeral"}}
	second := map[string]any{"type": "text", "cache_control": map[string]any{"type": "ephemeral"}}
	body := map[string]any{"messages": []any{
		map[string]any{"role": "user", "content": []any{first, second}},
	}}

	EnforceCacheControlBlockLimit(body, 1)
	if _, exists := first["cache_control"]; exists {
		t.Fatal("oldest cache marker should be removed")
	}
	if _, exists := second["cache_control"]; !exists {
		t.Fatal("newest cache marker should be preserved")
	}
}

func TestGeminiSchemaCoercionAndToolConversion(t *testing.T) {
	schema := map[string]any{
		"type":     "array",
		"minItems": "3",
		"nullable": "false",
		"format":   "unsupported",
		"items":    map[string]any{"type": "string"},
	}
	tools := []any{map[string]any{
		"type": "function",
		"function": map[string]any{
			"name": "lookup", "description": "find", "parameters": schema,
		},
	}}
	got := BuildGeminiTools(tools).([]any)[0].(map[string]any)
	params := got["parameters"].(map[string]any)
	if _, exists := params["format"]; exists {
		t.Fatal("Gemini schema retained unsupported format")
	}
	EnsureArrayItems(map[string]any{"type": "array"})
	shaped := CoerceSchemaValueShapes(map[string]any{
		"minimum": "1.5", "minContains": "3items", "nullable": "false", "items": []any{map[string]any{"maxLength": "4"}},
	}).(map[string]any)
	if shaped["minimum"] != float64(1.5) || shaped["nullable"] != false {
		t.Fatalf("unexpected coerced Gemini schema: %#v", shaped)
	}
	if shaped["minContains"] != "3items" {
		t.Fatalf("malformed numeric constraint changed to %#v", shaped["minContains"])
	}
	nested := shaped["items"].([]any)[0].(map[string]any)
	if nested["maxLength"] != int64(4) {
		t.Fatalf("nested numeric field = %#v, want 4", nested["maxLength"])
	}
	if gotName := SanitizeGeminiToolName("naïve.tool"); gotName != "na_ve_tool" {
		t.Fatalf("SanitizeGeminiToolName() = %q", gotName)
	}
}

func TestFilterToOpenAIFormatDropsEmptyAndUnknownContent(t *testing.T) {
	body := map[string]any{
		"metadata": "remove",
		"messages": []any{
			map[string]any{"role": "developer", "content": []any{
				map[string]any{"type": "text", "text": ""},
				map[string]any{"type": "text", "text": "keep", "extra": true},
				map[string]any{"type": "unknown", "value": "drop"},
			}},
			map[string]any{"role": "assistant", "reasoning_content": "private", "tool_calls": []any{
				map[string]any{"id": "c1"},
			}, "content": []any{
				map[string]any{"type": "text", "text": "answer"},
			}},
		},
	}
	got := FilterToOpenAIFormat(body, FilterToOpenAIFormatOptions{})
	if _, exists := got["metadata"]; exists {
		t.Fatal("metadata should be removed")
	}
	messages := got["messages"].([]any)
	first := messages[0].(map[string]any)
	if first["role"] != "system" {
		t.Fatalf("developer role = %v, want system", first["role"])
	}
	content := first["content"].([]any)
	if len(content) != 1 || content[0].(map[string]any)["text"] != "keep" {
		t.Fatalf("unexpected filtered content: %#v", content)
	}
	second := messages[1].(map[string]any)
	if _, exists := second["reasoning_content"]; exists {
		t.Fatal("reasoning content should be dropped when assistant has tool calls")
	}
}

func TestResponseHelperParsingBoundaries(t *testing.T) {
	if got := CurrentTimestampString(); !timestamp13DigitsRe.MatchString(got) {
		t.Fatalf("CurrentTimestampString() = %q, want 13 decimal digits", got)
	}
	if got := ReadChatCacheReadCounter(map[string]any{
		"cache_read_input_tokens": "invalid", "prompt_cache_hit_tokens": float64(7),
	}); got != 7 {
		t.Fatalf("cache read fallback = %d, want 7", got)
	}
	if got := ResolveStreamErrorFrameStatus(map[string]any{"code": float64(399), "status": "UNAVAILABLE"}); got != 503 {
		t.Fatalf("status resolution = %d, want 503", got)
	}
	if got := ResolveStreamErrorFrameStatus(map[string]any{"code": float64(700)}); got != 502 {
		t.Fatalf("invalid upstream status = %d, want fallback 502", got)
	}
}

func TestConvertResponsesApiFormatHandlesNilAndPreservesBody(t *testing.T) {
	if ConvertResponsesApiFormat(nil, nil, nil, nil) != nil {
		t.Fatal("nil request should remain nil")
	}
	body := map[string]any{"model": "provider/model", "input": "hello"}
	got := ConvertResponsesApiFormat(body, nil, nil, nil)
	if !reflect.DeepEqual(got, body) {
		t.Fatalf("converted body = %#v, want pass-through %#v", got, body)
	}
}

func TestResponsesToolHistoryValidationEdges(t *testing.T) {
	tests := []struct {
		name string
		body map[string]any
		want string
	}{
		{
			name: "matched call and output",
			body: map[string]any{"input": []any{
				map[string]any{"type": "function_call", "call_id": "c1", "arguments": `{"x":1}`},
				map[string]any{"type": "function_call_output", "call_id": "c1", "output": "ok"},
			}},
		},
		{
			name: "orphan output",
			body: map[string]any{"input": []any{
				map[string]any{"type": "function_call_output", "call_id": "missing", "output": "x"},
			}},
			want: "Tool output does not match a local tool call",
		},
		{
			name: "output type must match call type",
			body: map[string]any{"input": []any{
				map[string]any{"type": "custom_tool_call", "call_id": "c1"},
				map[string]any{"type": "function_call_output", "call_id": "c1"},
			}},
			want: "Tool output does not match the tool call type",
		},
		{
			name: "prior response permits remote output",
			body: map[string]any{
				"previous_response_id": "resp-1",
				"input":                []any{map[string]any{"type": "function_call_output", "call_id": "old"}},
			},
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			err := ValidateResponsesToolHistory(tt.body)
			if tt.want == "" && err != nil {
				t.Fatalf("ValidateResponsesToolHistory() error = %v", err)
			}
			if tt.want != "" && (err == nil || err.Error() != tt.want) {
				t.Fatalf("ValidateResponsesToolHistory() error = %v, want %q", err, tt.want)
			}
		})
	}
	for _, value := range []any{"", " \t", "x\n", string(make([]byte, 65))} {
		if _, err := RequireResponsesCallId(value); err == nil {
			t.Errorf("RequireResponsesCallId(%q) unexpectedly succeeded", value)
		}
	}
	if got, err := RequireResponsesCallId(" call "); err != nil || got != " call " {
		t.Errorf("RequireResponsesCallId should preserve opaque whitespace: got %q, err %v", got, err)
	}
	if err := CoerceHistoricalToolCallArguments("{", "c1"); err == nil {
		t.Fatal("malformed historical arguments should be rejected")
	}
	err := ValidateResponsesToolHistory(map[string]any{"input": []any{
		map[string]any{"type": "function_call", "call_id": "c1", "arguments": "{"},
		map[string]any{"type": "function_call_output", "call_id": "c1"},
	}})
	if err == nil || err.Error() != "Failed to parse tool call arguments" {
		t.Fatalf("malformed historical tool arguments error = %v", err)
	}
}

func TestSchemaBudgetEnforcesDepthAndCumulativeLimits(t *testing.T) {
	budget := CreateSchemaBudget(SchemaLimits{MaxDepth: 1, MaxNodes: 1, MaxRequestNodes: 2})
	first := CreateSchemaMeter(budget, "tools[0]")
	if err := first.Value("ok", 1); err != nil {
		t.Fatalf("value at max depth should pass: %v", err)
	}
	err := first.Value("too-deep", 2)
	var prepErr *SchemaPreparationError
	if !errors.As(err, &prepErr) || prepErr.Code != "schema_depth" || prepErr.Location != "tools[0]" {
		t.Fatalf("depth error = %#v, want schema_depth at tools[0]", err)
	}
	second := CreateSchemaMeter(budget, "tools[1]")
	if err := second.Value(nil, 0); err != nil {
		t.Fatalf("second request node should fit the cumulative budget: %v", err)
	}
	third := CreateSchemaMeter(budget, "tools[2]")
	err = third.Value(nil, 0)
	if !errors.As(err, &prepErr) || prepErr.Code != "schema_size" {
		t.Fatalf("cumulative node error = %#v, want schema_size", err)
	}
}

func TestSchemaCoercionPreservesMalformedNumbersAndInput(t *testing.T) {
	input := map[string]any{
		"type":    "object",
		"default": "omit",
		"properties": map[string]any{
			"count": map[string]any{"type": "integer", "minimum": "4", "maxLength": "4items"},
			"name":  map[string]any{"type": "string", "pattern": `(?=bad)`},
		},
	}
	got := CoerceSchemaNumericFields(input).(map[string]any)
	props := got["properties"].(map[string]any)
	count := props["count"].(map[string]any)
	if count["minimum"] != int64(4) || count["maxLength"] != "4items" {
		t.Fatalf("unexpected numeric coercion: %#v", count)
	}
	name := props["name"].(map[string]any)
	if _, exists := name["pattern"]; exists {
		t.Fatal("unsupported lookaround pattern should be removed")
	}
	if _, exists := got["default"]; exists {
		t.Fatal("schema default should be removed")
	}
	if input["default"] != "omit" {
		t.Fatal("schema coercion mutated its input")
	}
	stats := &struct{ Removed int }{}
	StripInvalidRegexPatterns(map[string]any{"pattern": "["}, stats)
	if stats.Removed != 1 {
		t.Fatalf("invalid regex removal count = %d, want 1", stats.Removed)
	}
}

func TestNormalizeClaudeToolInputSchemaFlattensRootUnionsOnly(t *testing.T) {
	input := map[string]any{
		"type": "object",
		"properties": map[string]any{
			"existing": map[string]any{"type": "string"},
		},
		"required": []any{"existing"},
		"oneOf": []any{
			map[string]any{
				"type": "object",
				"properties": map[string]any{
					"existing": map[string]any{"type": "number"},
					"first":    map[string]any{"type": "boolean"},
				},
				"required": []any{"oneOfOnly"},
			},
			map[string]any{
				"type":       "array",
				"properties": map[string]any{"ignored": map[string]any{}},
			},
		},
		"allOf": []any{
			map[string]any{"properties": map[string]any{"second": map[string]any{}}, "required": []any{"second"}},
			map[string]any{"required": []any{"existing", "second"}},
		},
	}

	got := NormalizeClaudeToolInputSchema(input).(map[string]any)
	if got["type"] != "object" {
		t.Fatalf("normalized root type = %v, want object", got["type"])
	}
	if _, exists := got["oneOf"]; exists {
		t.Fatal("root oneOf should be removed")
	}
	if _, exists := got["allOf"]; exists {
		t.Fatal("root allOf should be removed")
	}
	props := got["properties"].(map[string]any)
	if _, exists := props["first"]; !exists {
		t.Fatal("object-compatible oneOf property was not merged")
	}
	if _, exists := props["second"]; !exists {
		t.Fatal("allOf property was not merged")
	}
	if _, exists := props["ignored"]; exists {
		t.Fatal("array branch should not contribute root properties")
	}
	assertJSONEqual(t, got["required"], []any{"existing", "second"})
	if len(input["oneOf"].([]any)) != 2 {
		t.Fatal("normalization mutated the input")
	}
}

func TestToolCallShimRepairsStructuredArgumentsAndValidatesPDFPages(t *testing.T) {
	schema := ToolSchema{"type": "object", "properties": map[string]any{
		"filters": map[string]any{
			"type": "array", "items": map[string]any{"type": "object"},
		},
	}}
	raw := `{"filters":"[{\"key\":\"x\"}]"}`
	got := RepairToolArguments(raw, schema)
	var repaired any
	if err := json.Unmarshal([]byte(got), &repaired); err != nil {
		t.Fatal(err)
	}
	assertJSONEqual(t, repaired, map[string]any{"filters": []any{map[string]any{"key": "x"}}})
	if got := RepairToolArguments("not json", schema); got != "not json" {
		t.Fatalf("invalid JSON changed to %q", got)
	}

	for _, pages := range []string{"1", "2-4"} {
		if !isValidPdfPagesArg("report.PDF", pages) {
			t.Errorf("valid PDF pages %q rejected", pages)
		}
	}
	for _, pages := range []string{"", "-2", "1-", "1--2", "2-x"} {
		if isValidPdfPagesArg("report.pdf", pages) {
			t.Errorf("invalid PDF pages %q accepted", pages)
		}
	}
}

func TestExtractXmlInvokeBlocksBuffersPartialAndPreservesMalformedTag(t *testing.T) {
	state := &XmlInvokeState{}
	cleaned, calls := ExtractXmlInvokeBlocks("prefix TOOL_CALL lookup: {\"query\":\"a", state)
	if cleaned != "prefix " || len(calls) != 0 || state.XmlInvokeBuffer == "" {
		t.Fatalf("partial extraction = (%q, %#v, %q)", cleaned, calls, state.XmlInvokeBuffer)
	}
	cleaned, calls = ExtractXmlInvokeBlocks(`b\"c\""}`, state)
	if cleaned != "" || len(calls) != 1 {
		t.Fatalf("completed extraction = (%q, %#v), remaining buffer %q", cleaned, calls, state.XmlInvokeBuffer)
	}
	if calls[0].Name != "lookup" || calls[0].Args["query"] != `ab"c"` {
		t.Fatalf("unexpected extracted tool call: %#v", calls[0])
	}

	cleaned, calls = ExtractXmlInvokeBlocks("<tool_call>{bad}</tool_call>", &XmlInvokeState{})
	if cleaned != "<tool_call>{bad}</tool_call>" || len(calls) != 0 {
		t.Fatalf("malformed tool tag should pass through: (%q, %#v)", cleaned, calls)
	}
}

func assertJSONEqual(t *testing.T, got, want any) {
	t.Helper()
	gotJSON, err := json.Marshal(got)
	if err != nil {
		t.Fatalf("marshal actual value: %v", err)
	}
	wantJSON, err := json.Marshal(want)
	if err != nil {
		t.Fatalf("marshal expected value: %v", err)
	}
	if string(gotJSON) != string(wantJSON) {
		t.Fatalf("JSON mismatch:\n got: %s\nwant: %s", gotJSON, wantJSON)
	}
}

func TestConcurrentToolIDGenerationAndSanitization(t *testing.T) {
	const goroutines = 16
	const perGoroutine = 25

	var wg sync.WaitGroup
	fallbackCh := make(chan string, goroutines*perGoroutine)
	xmlCh := make(chan string, goroutines*perGoroutine)

	for g := range goroutines {
		wg.Go(func() {
			for i := range perGoroutine {
				fallbackCh <- FallbackToolCallID()
				xmlCh <- nextXMLToolCallID("toolu_xml_", i)
				sanitized := SanitizeToolId("call." + string(rune('a'+g)) + "/x")
				if sanitized == "" {
					t.Errorf("SanitizeToolId returned empty string")
				}
			}
		})
	}
	wg.Wait()
	close(fallbackCh)
	close(xmlCh)

	fallbackSeen := make(map[string]struct{}, goroutines*perGoroutine)
	for id := range fallbackCh {
		if _, dup := fallbackSeen[id]; dup {
			t.Fatalf("duplicate FallbackToolCallID: %q", id)
		}
		fallbackSeen[id] = struct{}{}
	}
	if len(fallbackSeen) != goroutines*perGoroutine {
		t.Fatalf("got %d fallback IDs, want %d", len(fallbackSeen), goroutines*perGoroutine)
	}

	xmlSeen := make(map[string]struct{}, goroutines*perGoroutine)
	for id := range xmlCh {
		if _, dup := xmlSeen[id]; dup {
			t.Fatalf("duplicate nextXMLToolCallID: %q", id)
		}
		xmlSeen[id] = struct{}{}
	}
	if len(xmlSeen) != goroutines*perGoroutine {
		t.Fatalf("got %d xml IDs, want %d", len(xmlSeen), goroutines*perGoroutine)
	}
}

func TestAliasOpenAIToolName_LargeMaxLengthNoPanic(t *testing.T) {
	aliases := make(ToolNameAliases)
	got := aliasOpenAIToolName("a.b", 64, aliases)
	if got == "" || len(got) > 64 {
		t.Fatalf("unexpected alias %q for maxLength=64", got)
	}
	got13 := aliasOpenAIToolName("a.b", 13, aliases)
	if got13 == "" || len(got13) > 13 {
		t.Fatalf("unexpected alias %q for maxLength=13", got13)
	}
}

func TestExtractXmlInvokeBlocks_LengthAndSplitOpeningMarker(t *testing.T) {
	state := &XmlInvokeState{}
	cleaned, calls := ExtractXmlInvokeBlocks(`before <invoke name="x"></invoke> after`, state)
	if len(calls) != 1 || calls[0].Name != "x" {
		t.Fatalf("calls = %+v, want 1 invoke named x", calls)
	}
	if cleaned != "before  after" {
		t.Fatalf("cleaned = %q, want %q", cleaned, "before  after")
	}

	// Chunk-split "<tool_" + "call>" must buffer the prefix instead of emitting it verbatim.
	splitState := &XmlInvokeState{}
	c1, t1 := ExtractXmlInvokeBlocks("hello <tool_", splitState)
	if c1 != "hello " || len(t1) != 0 || splitState.XmlInvokeBuffer != "<tool_" {
		t.Fatalf("chunk 1 = (%q, %v, buf=%q)", c1, t1, splitState.XmlInvokeBuffer)
	}
	c2, t2 := ExtractXmlInvokeBlocks(`call>{"name":"ping","arguments":{"v":1}}</tool_call> done`, splitState)
	if c2 != " done" || len(t2) != 1 || t2[0].Name != "ping" {
		t.Fatalf("chunk 2 = (%q, %+v, buf=%q)", c2, t2, splitState.XmlInvokeBuffer)
	}
}

func TestEscapeJsonStringValues_PreservesMultibyteUTF8(t *testing.T) {
	state := CreateJsonStringEscapeState()
	in := `{"text":"é","escaped":"a\nb"}`
	got := EscapeJsonStringValues(in, state)
	if got != in {
		t.Fatalf("got %q, want %q", got, in)
	}
}

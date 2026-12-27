package request

import (
	"encoding/json"
	"fmt"
	"maps"
	"math"
	"net/http"
	"net/url"
	"regexp"
	"slices"
	"strconv"
	"strings"

	"omniroute/internal/translator"
	"omniroute/internal/translator/helpers"
)

// openaiToGeminiRequest translates an OpenAI-format request to Gemini format.
func openaiToGeminiRequest(
	model string,
	body map[string]any,
	stream bool,
	credentials map[string]any,
) (map[string]any, error) {
	result := map[string]any{
		"model":    model,
		"contents": []any{},
		"safetySettings": []any{
			map[string]any{"category": "HARM_CATEGORY_HATE_SPEECH", "threshold": "OFF"},
			map[string]any{"category": "HARM_CATEGORY_DANGEROUS_CONTENT", "threshold": "OFF"},
			map[string]any{"category": "HARM_CATEGORY_SEXUALLY_EXPLICIT", "threshold": "OFF"},
			map[string]any{"category": "HARM_CATEGORY_HARASSMENT", "threshold": "OFF"},
		},
	}

	// Generation config
	genConfig := map[string]any{}
	if temp, ok := body["temperature"]; ok {
		genConfig["temperature"] = temp
	}
	if topP, ok := body["top_p"]; ok {
		genConfig["topP"] = topP
	}
	if maxTokens, ok := body["max_tokens"]; ok {
		if mt, ok := maxTokens.(float64); ok {
			genConfig["maxOutputTokens"] = int(mt)
		} else if mt, ok := maxTokens.(int); ok {
			genConfig["maxOutputTokens"] = mt
		}
	} else if maxComp, ok := body["max_completion_tokens"]; ok {
		if mt, ok := maxComp.(float64); ok {
			genConfig["maxOutputTokens"] = int(mt)
		} else if mt, ok := maxComp.(int); ok {
			genConfig["maxOutputTokens"] = mt
		}
	}
	if stop, ok := body["stop"]; ok && stop != nil {
		var stops []string
		switch sv := stop.(type) {
		case string:
			if sv != "" {
				stops = append(stops, sv)
			}
		case []any:
			for _, item := range sv {
				if s, ok := item.(string); ok && s != "" {
					stops = append(stops, s)
				}
			}
		case []string:
			for _, s := range sv {
				if s != "" {
					stops = append(stops, s)
				}
			}
		}
		if len(stops) > 0 {
			genConfig["stopSequences"] = stops
		}
	}
	if thinkingConfig := resolveGeminiThinkingConfig(model, body, genConfig["maxOutputTokens"]); thinkingConfig != nil {
		genConfig["thinkingConfig"] = thinkingConfig
	}
	result["generationConfig"] = genConfig

	type toolCallTurnKey struct {
		msgIdx  int
		callIdx int
	}
	type pendingToolCall struct {
		key  toolCallTurnKey
		name string
	}
	pairedToolCallNames := map[toolCallTurnKey]string{}
	pairedToolResponses := map[toolCallTurnKey]any{}
	pendingByID := map[string][]pendingToolCall{}
	if messages, ok := body["messages"].([]any); ok {
		for msgIdx, value := range messages {
			msg, ok := value.(map[string]any)
			if !ok {
				continue
			}
			if msg["role"] == "assistant" {
				if calls, ok := msg["tool_calls"].([]any); ok {
					for callIdx, value := range calls {
						call, ok := value.(map[string]any)
						if !ok || call["type"] != "function" {
							continue
						}
						id, _ := call["id"].(string)
						function, _ := call["function"].(map[string]any)
						name, _ := function["name"].(string)
						key := toolCallTurnKey{msgIdx: msgIdx, callIdx: callIdx}
						if name != "" {
							pairedToolCallNames[key] = name
						}
						if id != "" {
							pendingByID[id] = append(pendingByID[id], pendingToolCall{key: key, name: name})
						}
					}
				}
			} else if msg["role"] == "tool" {
				if id, ok := msg["tool_call_id"].(string); ok && len(pendingByID[id]) > 0 {
					entry := pendingByID[id][0]
					pendingByID[id] = pendingByID[id][1:]
					pairedToolResponses[entry.key] = msg["content"]
				}
			}
		}
	}

	// Extract system messages from messages array for systemInstruction
	var systemTexts []string
	if msgs, ok := body["messages"].([]any); ok {
		for _, msg := range msgs {
			if msgMap, ok := msg.(map[string]any); ok {
				role := ""
				if r, ok := msgMap["role"].(string); ok {
					role = r
				}
				if role == "system" || role == "developer" {
					content := msgMap["content"]
					if s, ok := content.(string); ok && s != "" {
						systemTexts = append(systemTexts, s)
					} else if arr, ok := content.([]any); ok {
						for _, part := range arr {
							if partMap, ok := part.(map[string]any); ok {
								if partMap["type"] == "text" {
									if text, ok := partMap["text"].(string); ok && text != "" {
										systemTexts = append(systemTexts, text)
									}
								}
							}
						}
					}
				}
			}
		}
	}

	if len(systemTexts) > 0 {
		result["systemInstruction"] = map[string]any{
			"role": "system",
			"parts": []any{
				map[string]any{"text": strings.Join(systemTexts, "\n")},
			},
		}
	}

	// Process messages
	if msgs, ok := body["messages"].([]any); ok {
		for msgIdx, msg := range msgs {
			if msgMap, ok := msg.(map[string]any); ok {
				role := ""
				if r, ok := msgMap["role"].(string); ok {
					role = r
				}

				if role == "system" || role == "developer" {
					// Already handled in systemInstruction
					continue
				}
				if role == "tool" {
					continue
				}

				geminiRole := "user"
				if role == "assistant" {
					geminiRole = "model"
				}

				content := msgMap["content"]
				parts := []any{}

				if content == nil {
					// Empty content
				} else if s, ok := content.(string); ok {
					if s != "" {
						parts = append(parts, map[string]any{"text": s})
					}
				} else if arr, ok := content.([]any); ok {
					for _, part := range arr {
						if partMap, ok := part.(map[string]any); ok {
							partType := ""
							if t, ok := partMap["type"].(string); ok {
								partType = t
							}
							if partType == "text" {
								if text, ok := partMap["text"].(string); ok && text != "" {
									parts = append(parts, map[string]any{"text": text})
								}
							} else if partType == "image_url" || partType == "image" {
								if imgPart := openaiImagePartToGemini(partMap); imgPart != nil {
									parts = append(parts, imgPart)
								}
							} else if partType == "tool_result" {
								// Tool results are handled as functionResponse
								toolUseID := ""
								if id, ok := partMap["tool_use_id"].(string); ok {
									toolUseID = id
								} else if id, ok := partMap["tool_call_id"].(string); ok {
									toolUseID = id
								}
								resultContent := partMap["content"]
								resultData := map[string]any{}
								if s, ok := resultContent.(string); ok {
									resultData["result"] = s
								} else if m, ok := resultContent.(map[string]any); ok {
									resultData = m
								}
								parts = append(parts, map[string]any{
									"functionResponse": map[string]any{
										"name":     toolUseID,
										"response": resultData,
									},
								})
							}
						}
					}
				}

				// Handle tool_calls from assistant
				toolHistoryParts := []any{}
				if role == "assistant" {
					if toolCalls, ok := msgMap["tool_calls"].([]any); ok {
						for callIdx, tc := range toolCalls {
							if tcMap, ok := tc.(map[string]any); ok {
								if tcMap["type"] == "function" {
									fn := tcMap["function"]
									if fnMap, ok := fn.(map[string]any); ok {
										name := ""
										if n, ok := fnMap["name"].(string); ok {
											name = n
										}
										key := toolCallTurnKey{msgIdx: msgIdx, callIdx: callIdx}
										if response, hasResponse := pairedToolResponses[key]; hasResponse {
											callName := pairedToolCallNames[key]
											if callName == "" {
												callName = name
											}
											histParts, ok := buildGeminiToolHistoryParts(callName, response)
											if !ok {
												return nil, newSchemaPrepError("unsupported_tool_result", "messages", "Unsupported content part in tool result history")
											}
											toolHistoryParts = append(toolHistoryParts, histParts...)
											continue
										}
										args := fnMap["arguments"]
										argsMap := map[string]any{}
										if s, ok := args.(string); ok {
											parsed := helpers.SafeParseJSON(s, argsMap)
											if m, ok := parsed.(map[string]any); ok {
												argsMap = m
											}
										} else if m, ok := args.(map[string]any); ok {
											argsMap = m
										}
										parts = append(parts, map[string]any{
											"functionCall": map[string]any{
												"name": name,
												"args": argsMap,
											},
										})
									}
								}
							}
						}
					}
				}

				if len(parts) > 0 {
					result["contents"] = append(result["contents"].([]any), map[string]any{
						"role":  geminiRole,
						"parts": parts,
					})
				}
				if len(toolHistoryParts) > 0 {
					result["contents"] = append(result["contents"].([]any), map[string]any{
						"role":  "user",
						"parts": toolHistoryParts,
					})
				}
			}
		}
	}

	result["contents"] = mergeGeminiContents(result["contents"].([]any))

	schemaBudget := newGeminiSchemaBudget()

	// Tools
	if tools, ok := body["tools"].([]any); ok && len(tools) > 0 {
		declarations := []any{}
		for _, tool := range tools {
			if toolMap, ok := tool.(map[string]any); ok {
				if toolMap["type"] == "function" {
					fn := toolMap["function"]
					if fnMap, ok := fn.(map[string]any); ok {
						name := ""
						if n, ok := fnMap["name"].(string); ok {
							name = n
						}
						description := ""
						if d, ok := fnMap["description"].(string); ok {
							description = d
						}
						rawParams := toGeminiParametersSchema(fnMap["parameters"])
						cleanedParams, err := cleanGeminiSchema(rawParams, geminiSchemaOptions{
							preserveNullable: false,
							budget:           schemaBudget,
							location:         "tools",
						})
						if err != nil {
							return nil, err
						}
						declarations = append(declarations, map[string]any{
							"name":        name,
							"description": description,
							"parameters":  cleanedParams,
						})
					}
				}
			}
		}
		if len(declarations) > 0 {
			result["tools"] = []any{
				map[string]any{"functionDeclarations": declarations},
			}
		}
	}

	// Tool choice
	if toolChoice, ok := body["tool_choice"]; ok {
		if tcMap, ok := toolChoice.(map[string]any); ok {
			if tcMap["type"] == "function" {
				if fn, ok := tcMap["function"].(map[string]any); ok {
					if name, ok := fn["name"].(string); ok {
						result["toolConfig"] = map[string]any{
							"functionCallingConfig": map[string]any{
								"mode":                 "ANY",
								"allowedFunctionNames": []string{name},
							},
						}
					}
				}
			} else if tcMap["type"] == "none" {
				result["toolConfig"] = map[string]any{
					"functionCallingConfig": map[string]any{
						"mode": "NONE",
					},
				}
			} else {
				result["toolConfig"] = map[string]any{
					"functionCallingConfig": map[string]any{
						"mode": "VALIDATED",
					},
				}
			}
		} else if tcStr, ok := toolChoice.(string); ok {
			if tcStr == "none" {
				result["toolConfig"] = map[string]any{
					"functionCallingConfig": map[string]any{
						"mode": "NONE",
					},
				}
			} else if tcStr == "required" || tcStr == "any" {
				result["toolConfig"] = map[string]any{
					"functionCallingConfig": map[string]any{
						"mode": "ANY",
					},
				}
			} else {
				result["toolConfig"] = map[string]any{
					"functionCallingConfig": map[string]any{
						"mode": "VALIDATED",
					},
				}
			}
		}
	} else if _, ok := result["tools"]; ok {
		result["toolConfig"] = map[string]any{
			"functionCallingConfig": map[string]any{"mode": "VALIDATED"},
		}
	}

	if err := applyGeminiResponseFormat(result, body, model, schemaBudget); err != nil {
		return nil, err
	}

	return result, nil
}

// Mirrors open-sse/translator/request/openai-to-gemini/helpers.ts PRE_GEMINI_3_MODEL.
var preGemini3ModelPattern = regexp.MustCompile(`(?i)(?:^|/)gemini-[12](?:$|[-.])`)

func jsonModeBlockedByFunctionTools(model string, tools any) bool {
	if !preGemini3ModelPattern.MatchString(model) {
		return false
	}
	arr, ok := tools.([]any)
	if !ok {
		return false
	}
	for _, tool := range arr {
		if tm, ok := tool.(map[string]any); ok {
			if decls, ok := tm["functionDeclarations"].([]any); ok && len(decls) > 0 {
				return true
			}
		}
	}
	return false
}

func applyGeminiResponseFormat(result, body map[string]any, model string, budget *geminiSchemaBudget) error {
	rf, ok := body["response_format"].(map[string]any)
	if !ok {
		return nil
	}
	rfType, _ := rf["type"].(string)
	if rfType == "" {
		return nil
	}
	if jsonModeBlockedByFunctionTools(model, result["tools"]) && rfType != "text" {
		return nil
	}
	genCfg, ok := result["generationConfig"].(map[string]any)
	if !ok || genCfg == nil {
		genCfg = map[string]any{}
		result["generationConfig"] = genCfg
	}
	switch rfType {
	case "json_schema":
		if js, ok := rf["json_schema"].(map[string]any); ok {
			genCfg["responseMimeType"] = "application/json"
			schema := js["schema"]
			if schema == nil {
				schema = js
			}
			if schemaMap, ok := schema.(map[string]any); ok {
				cleaned, err := cleanGeminiSchema(schemaMap, geminiSchemaOptions{
					preserveNullable: true,
					budget:           budget,
					location:         "response_format",
				})
				if err != nil {
					return err
				}
				genCfg["responseSchema"] = cleaned
			}
		}
	case "json_object":
		genCfg["responseMimeType"] = "application/json"
	case "text":
		genCfg["responseMimeType"] = "text/plain"
	}
	return nil
}

const (
	geminiSchemaMaxDepth        = 64
	geminiSchemaMaxNodes        = 10_000
	geminiSchemaMaxBytes        = 256 * 1024
	geminiSchemaMaxRequestNodes = 50_000
	geminiSchemaMaxRequestBytes = 2 * 1024 * 1024
)

// SchemaPreparationError represents a client-schema validation/normalization failure
// when converting OpenAI tool or response_format schemas for Gemini.
type SchemaPreparationError struct {
	Code     string
	Location string
	Message  string
}

func (e *SchemaPreparationError) Error() string {
	return e.Message
}

func (e *SchemaPreparationError) HTTPStatus() int {
	return http.StatusBadRequest
}

func newSchemaPrepError(code, location, detail string) *SchemaPreparationError {
	if location == "" {
		location = "schema"
	}
	return &SchemaPreparationError{
		Code:     code,
		Location: location,
		Message:  fmt.Sprintf("%s (%s)", detail, location),
	}
}

type geminiSchemaBudget struct {
	maxDepth        int
	maxNodes        int
	maxBytes        int
	maxRequestNodes int
	maxRequestBytes int
	nodes           int
	bytes           int
}

func newGeminiSchemaBudget() *geminiSchemaBudget {
	return &geminiSchemaBudget{
		maxDepth:        geminiSchemaMaxDepth,
		maxNodes:        geminiSchemaMaxNodes,
		maxBytes:        geminiSchemaMaxBytes,
		maxRequestNodes: geminiSchemaMaxRequestNodes,
		maxRequestBytes: geminiSchemaMaxRequestBytes,
	}
}

type geminiSchemaMeter struct {
	budget   *geminiSchemaBudget
	location string
	nodes    int
	bytes    int
}

func (m *geminiSchemaMeter) charge(n, b int) error {
	m.nodes += n
	m.bytes += b
	m.budget.nodes += n
	m.budget.bytes += b
	if m.nodes > m.budget.maxNodes ||
		m.bytes > m.budget.maxBytes ||
		m.budget.nodes > m.budget.maxRequestNodes ||
		m.budget.bytes > m.budget.maxRequestBytes {
		return newSchemaPrepError("schema_size", m.location, "Schema exceeds the configured processing budget")
	}
	return nil
}

func (m *geminiSchemaMeter) chargeValue(v any, depth int) error {
	if depth > m.budget.maxDepth {
		return newSchemaPrepError("schema_depth", m.location, "Schema exceeds the configured nesting depth")
	}
	size := 1
	if s, ok := v.(string); ok {
		size = len(s)
	}
	return m.charge(1, size)
}

func (m *geminiSchemaMeter) chargeKey(key string) error {
	return m.charge(0, len(key))
}

type geminiSchemaOptions struct {
	preserveNullable bool
	budget           *geminiSchemaBudget
	location         string
}

var geminiSchemaMapKeys = map[string]bool{
	"properties":       true,
	"$defs":            true,
	"definitions":      true,
	"patternProperties": true,
	"dependentSchemas": true,
}

var geminiDataKeys = map[string]bool{
	"const":    true,
	"enum":     true,
	"default":  true,
	"examples": true,
	"example":  true,
	"required": true,
}

var geminiSchemaNodeKeys = map[string]bool{
	"additionalItems":       true,
	"additionalProperties":  true,
	"contentSchema":         true,
	"contains":              true,
	"default":               true,
	"dependencies":          true,
	"dependentRequired":     true,
	"dependentSchemas":      true,
	"discriminator":         true,
	"else":                  true,
	"example":               true,
	"examples":              true,
	"externalDocs":          true,
	"if":                    true,
	"patternProperties":     true,
	"propertyNames":         true,
	"then":                  true,
	"unevaluatedItems":      true,
	"unevaluatedProperties": true,
	"xml":                   true,
}

var extraGeminiUnsupportedSchemaKeys = map[string]bool{
	"additionalProperties":     true,
	"title":                    true,
	"if":                       true,
	"then":                     true,
	"else":                     true,
	"contentMediaType":         true,
	"contentEncoding":          true,
	"contentSchema":            true,
	"readOnly":                 true,
	"writeOnly":                true,
	"deprecated":               true,
	"optional":                 true,
	"errorMessages":            true,
	"doNotSuggest":             true,
	"suggestSortText":          true,
	"discriminator":            true,
	"xml":                      true,
	"externalDocs":             true,
	"enumDescriptions":         true,
	"markdownDescription":      true,
	"markdownEnumDescriptions": true,
	"enumItemLabels":           true,
	"tags":                     true,
	"cornerRadius":             true,
	"fillColor":                true,
	"fontFamily":               true,
	"fontSize":                 true,
	"fontWeight":               true,
	"gap":                      true,
	"padding":                  true,
	"strokeColor":              true,
	"strokeThickness":          true,
	"textColor":                true,
}

var geminiObjectValuedKeywords = map[string]bool{
	"$defs":                 true,
	"additionalItems":       true,
	"additionalProperties":  true,
	"contains":              true,
	"contentSchema":         true,
	"default":               true,
	"definitions":           true,
	"dependencies":          true,
	"dependentRequired":     true,
	"dependentSchemas":      true,
	"discriminator":         true,
	"else":                  true,
	"example":               true,
	"externalDocs":          true,
	"if":                    true,
	"items":                 true,
	"not":                   true,
	"patternProperties":     true,
	"propertyNames":         true,
	"then":                  true,
	"unevaluatedItems":      true,
	"unevaluatedProperties": true,
	"xml":                   true,
}

func toGeminiParametersSchema(raw any) map[string]any {
	rawMap, ok := raw.(map[string]any)
	if !ok || rawMap == nil {
		return map[string]any{"type": "object", "properties": map[string]any{}}
	}
	if rawMap["type"] == "object" {
		return rawMap
	}
	if _, ok := rawMap["properties"].(map[string]any); ok {
		out := maps.Clone(rawMap)
		out["type"] = "object"
		return out
	}
	if _, isArr := rawMap["properties"].([]any); isArr {
		out := maps.Clone(rawMap)
		out["type"] = "object"
		return out
	}
	if _, hasRef := rawMap["$ref"]; hasRef {
		return rawMap
	}
	if _, hasAllOf := rawMap["allOf"]; hasAllOf {
		return rawMap
	}
	if _, hasAnyOf := rawMap["anyOf"]; hasAnyOf {
		return rawMap
	}
	if _, hasOneOf := rawMap["oneOf"]; hasOneOf {
		return rawMap
	}
	out := map[string]any{"type": "object"}
	props := map[string]any{}
	for k, v := range rawMap {
		if _, isObj := v.(map[string]any); isObj && !geminiObjectValuedKeywords[k] && !strings.HasPrefix(k, "x-") {
			props[k] = v
		} else {
			out[k] = v
		}
	}
	out["properties"] = props
	return out
}

func cleanGeminiSchema(schema any, opts geminiSchemaOptions) (any, error) {
	if schema == nil {
		return schema, nil
	}
	location := opts.location
	if location == "" {
		location = "schema"
	}
	budget := opts.budget
	if budget == nil {
		budget = newGeminiSchemaBudget()
	}

	if err := assertGeminiSchemaDepth(schema, location, budget.maxDepth); err != nil {
		return nil, err
	}

	root := cloneGeminiSchemaValue(schema)
	meter := &geminiSchemaMeter{budget: budget, location: location}
	activeRefs := make(map[string]bool)
	cleaned, err := inlineLocalSchemaRefs(root, root, activeRefs, meter, 0, false)
	if err != nil {
		return nil, err
	}

	cleaned = coerceGeminiSchemaValueShapes(cleaned)
	normalizeMalformedGeminiSchemas(cleaned, "", false)

	if err := mergeGeminiLiteralUnions(cleaned, opts.preserveNullable, location); err != nil {
		return nil, err
	}
	if err := convertGeminiConst(cleaned, opts.preserveNullable, location); err != nil {
		return nil, err
	}
	if opts.preserveNullable {
		markGeminiNullableEnums(cleaned)
	}
	if err := convertGeminiEnumValues(cleaned, opts.preserveNullable, location); err != nil {
		return nil, err
	}
	if opts.preserveNullable {
		preserveGeminiNullable(cleaned)
	}

	if err := mergeGeminiAllOf(cleaned, opts.preserveNullable, location); err != nil {
		return nil, err
	}
	if err := flattenGeminiAnyOfOneOf(cleaned, opts.preserveNullable, location); err != nil {
		return nil, err
	}
	if err := flattenGeminiTypeArrays(cleaned, location); err != nil {
		return nil, err
	}

	sanitizeGeminiProtobufTypes(cleaned)
	removeUnsupportedGeminiSchemaKeys(cleaned)

	if err := coerceAndValidateGeminiNumericBounds(cleaned, location); err != nil {
		return nil, err
	}

	cleanupGeminiRequired(cleaned)
	addGeminiEmptyObjectPlaceholders(cleaned)
	injectGeminiTypes(cleaned)
	ensureGeminiArrayItems(cleaned)
	pruneGeminiKeywordsByType(cleaned)

	return cleaned, nil
}

func assertGeminiSchemaDepth(schema any, location string, maxDepth int) error {
	type frame struct {
		val   any
		depth int
	}
	stack := []frame{{val: schema, depth: 0}}
	for len(stack) > 0 {
		cur := stack[len(stack)-1]
		stack = stack[:len(stack)-1]
		switch v := cur.val.(type) {
		case map[string]any:
			if cur.depth > maxDepth {
				return newSchemaPrepError("schema_depth", location, "Schema exceeds the configured nesting depth")
			}
			for _, child := range v {
				if isCompositeSchemaValue(child) {
					stack = append(stack, frame{val: child, depth: cur.depth + 1})
				}
			}
		case []any:
			if cur.depth > maxDepth {
				return newSchemaPrepError("schema_depth", location, "Schema exceeds the configured nesting depth")
			}
			for _, child := range v {
				if isCompositeSchemaValue(child) {
					stack = append(stack, frame{val: child, depth: cur.depth + 1})
				}
			}
		case []map[string]any:
			if cur.depth > maxDepth {
				return newSchemaPrepError("schema_depth", location, "Schema exceeds the configured nesting depth")
			}
			for _, child := range v {
				stack = append(stack, frame{val: child, depth: cur.depth + 1})
			}
		}
	}
	return nil
}

func isCompositeSchemaValue(v any) bool {
	switch v.(type) {
	case map[string]any, []any, []map[string]any:
		return true
	default:
		return false
	}
}

func cloneGeminiSchemaValue(v any) any {
	switch typed := v.(type) {
	case map[string]any:
		out := make(map[string]any, len(typed))
		for k, val := range typed {
			out[k] = cloneGeminiSchemaValue(val)
		}
		return out
	case []any:
		out := make([]any, len(typed))
		for i, item := range typed {
			out[i] = cloneGeminiSchemaValue(item)
		}
		return out
	case []string:
		out := make([]any, len(typed))
		for i, item := range typed {
			out[i] = item
		}
		return out
	case []int:
		out := make([]any, len(typed))
		for i, item := range typed {
			out[i] = item
		}
		return out
	case []int64:
		out := make([]any, len(typed))
		for i, item := range typed {
			out[i] = item
		}
		return out
	case []float64:
		out := make([]any, len(typed))
		for i, item := range typed {
			out[i] = item
		}
		return out
	case []bool:
		out := make([]any, len(typed))
		for i, item := range typed {
			out[i] = item
		}
		return out
	case []map[string]any:
		out := make([]any, len(typed))
		for i, item := range typed {
			out[i] = cloneGeminiSchemaValue(item)
		}
		return out
	default:
		return v
	}
}

func decodeJSONPointerSegment(segment string) string {
	segment = strings.ReplaceAll(segment, "~1", "/")
	return strings.ReplaceAll(segment, "~0", "~")
}

func resolveLocalJSONPointer(root any, ref string) any {
	if !strings.HasPrefix(ref, "#/") {
		return nil
	}
	current := root
	rawSegments := strings.Split(ref[2:], "/")
	for _, seg := range rawSegments {
		if seg == "" {
			continue
		}
		key := decodeJSONPointerSegment(seg)
		rec, ok := current.(map[string]any)
		if !ok {
			return nil
		}
		next, exists := rec[key]
		if !exists {
			return nil
		}
		current = next
	}
	return current
}

func inlineLocalSchemaRefs(
	node any,
	root any,
	activeRefs map[string]bool,
	meter *geminiSchemaMeter,
	depth int,
	isNameMap bool,
) (any, error) {
	if len(activeRefs) > 0 {
		if err := meter.chargeValue(node, depth); err != nil {
			return nil, err
		}
	}

	if arr, ok := node.([]any); ok {
		out := make([]any, len(arr))
		for i, item := range arr {
			resolved, err := inlineLocalSchemaRefs(item, root, activeRefs, meter, depth+1, false)
			if err != nil {
				return nil, err
			}
			out[i] = resolved
		}
		return out, nil
	}

	record, ok := node.(map[string]any)
	if !ok {
		return node, nil
	}

	if !isNameMap {
		if rawRef, hasRef := record["$ref"]; hasRef {
			ref, ok := rawRef.(string)
			if !ok || !strings.HasPrefix(ref, "#/") {
				return nil, newSchemaPrepError("schema_unrepresentable", meter.location, "Unsupported or non-local $ref")
			}

			rest := make(map[string]any, len(record))
			for k, v := range record {
				if k != "$ref" {
					rest[k] = v
				}
			}

			if activeRefs[ref] {
				return inlineLocalSchemaRefs(rest, root, activeRefs, meter, depth, false)
			}

			resolved := resolveLocalJSONPointer(root, ref)
			resolvedMap, ok := resolved.(map[string]any)
			if !ok || resolvedMap == nil {
				return nil, newSchemaPrepError("schema_unrepresentable", meter.location, "Unresolvable local $ref")
			}

			activeRefs[ref] = true
			inlinedRaw, err := inlineLocalSchemaRefs(cloneGeminiSchemaValue(resolvedMap), root, activeRefs, meter, depth+1, false)
			delete(activeRefs, ref)
			if err != nil {
				return nil, err
			}
			restRaw, err := inlineLocalSchemaRefs(rest, root, activeRefs, meter, depth, false)
			if err != nil {
				return nil, err
			}

			merged := map[string]any{}
			if inlinedMap, ok := inlinedRaw.(map[string]any); ok {
				maps.Copy(merged, inlinedMap)
			}
			if restMap, ok := restRaw.(map[string]any); ok {
				maps.Copy(merged, restMap)
			}
			return merged, nil
		}
	}

	out := make(map[string]any, len(record))
	for k, v := range record {
		if !isNameMap && (k == "$defs" || k == "definitions") {
			out[k] = v
			continue
		}
		if len(activeRefs) > 0 {
			if err := meter.chargeKey(k); err != nil {
				return nil, err
			}
		}
		childIsNameMap := !isNameMap && geminiSchemaMapKeys[k]
		resolvedChild, err := inlineLocalSchemaRefs(v, root, activeRefs, meter, depth+1, childIsNameMap)
		if err != nil {
			return nil, err
		}
		out[k] = resolvedChild
	}
	return out, nil
}

func forEachGeminiSubschema(record map[string]any, fn func(any) error) error {
	for k, v := range record {
		if geminiDataKeys[k] || k == "$defs" || k == "definitions" || v == nil {
			continue
		}
		if geminiSchemaMapKeys[k] {
			if m, ok := v.(map[string]any); ok {
				for _, sub := range m {
					if err := fn(sub); err != nil {
						return err
					}
				}
				continue
			}
		}
		switch v.(type) {
		case map[string]any, []any:
			if err := fn(v); err != nil {
				return err
			}
		}
	}
	return nil
}

func selectBestGeminiSchema(variants []any) map[string]any {
	var best map[string]any
	bestScore := -1.0
	for _, raw := range variants {
		m, ok := raw.(map[string]any)
		if !ok {
			continue
		}
		score := 0.0
		t, _ := m["type"].(string)
		if t == "object" || m["properties"] != nil {
			score = 3
		} else if t == "array" || m["items"] != nil {
			score = 2
		} else if t != "" && t != "null" {
			score = 1
		}
		if m["properties"] != nil {
			score += 0.5
		}
		if score > bestScore {
			bestScore = score
			best = m
		}
	}
	if best == nil {
		return map[string]any{}
	}
	return best
}

func coerceGeminiSchemaValueShapes(node any) any {
	rec, ok := node.(map[string]any)
	if !ok {
		return node
	}
	out := make(map[string]any, len(rec))
	for k, v := range rec {
		if geminiDataKeys[k] || strings.HasPrefix(k, "x-") {
			out[k] = v
			continue
		}
		switch k {
		case "properties":
			if arr, ok := v.([]any); ok {
				m := make(map[string]any, len(arr))
				for _, item := range arr {
					if s, ok := item.(string); ok && strings.TrimSpace(s) != "" {
						m[strings.TrimSpace(s)] = map[string]any{"type": "string"}
					} else if obj, ok := item.(map[string]any); ok {
						if name, ok := obj["name"].(string); ok && strings.TrimSpace(name) != "" {
							cp := maps.Clone(obj)
							delete(cp, "name")
							m[strings.TrimSpace(name)] = coerceGeminiSchemaValueShapes(cp)
						}
					}
				}
				out[k] = m
			} else if m, ok := v.(map[string]any); ok {
				nextMap := make(map[string]any, len(m))
				for pk, pv := range m {
					nextMap[pk] = coerceGeminiSchemaPosition(pv, true)
				}
				out[k] = nextMap
			} else {
				out[k] = v
			}
		case "items":
			if arr, ok := v.([]any); ok {
				variants := make([]any, 0, len(arr))
				for _, entry := range arr {
					if s, ok := entry.(string); ok {
						variants = append(variants, map[string]any{"type": normalizeGeminiTypeHint(s)})
					} else if m, ok := entry.(map[string]any); ok {
						variants = append(variants, coerceGeminiSchemaValueShapes(m))
					}
				}
				if len(variants) > 0 {
					out[k] = selectBestGeminiSchema(variants)
				}
			} else {
				coerced := coerceGeminiSchemaPosition(v, false)
				if coerced != nil {
					out[k] = coerced
				}
			}
		case "$defs", "definitions", "patternProperties", "dependentSchemas":
			if m, ok := v.(map[string]any); ok {
				nextMap := make(map[string]any, len(m))
				for pk, pv := range m {
					nextMap[pk] = coerceGeminiSchemaPosition(pv, true)
				}
				out[k] = nextMap
			} else {
				out[k] = v
			}
		case "anyOf", "oneOf", "allOf", "prefixItems":
			if arr, ok := v.([]any); ok {
				nextArr := make([]any, len(arr))
				for i, entry := range arr {
					if s, ok := entry.(string); ok {
						nextArr[i] = map[string]any{"type": normalizeGeminiTypeHint(s)}
					} else if m, ok := entry.(map[string]any); ok {
						nextArr[i] = coerceGeminiSchemaValueShapes(m)
					} else {
						nextArr[i] = entry
					}
				}
				out[k] = nextArr
			} else {
				out[k] = v
			}
		case "additionalProperties", "unevaluatedProperties", "propertyNames", "contains",
			"not", "if", "then", "else", "additionalItems", "unevaluatedItems", "contentSchema":
			coerced := coerceGeminiSchemaPosition(v, false)
			if coerced != nil {
				out[k] = coerced
			}
		default:
			out[k] = v
		}
	}
	if out["items"] == nil {
		if prefix, ok := out["prefixItems"].([]any); ok {
			delete(out, "prefixItems")
			variants := make([]any, 0, len(prefix))
			for _, item := range prefix {
				if m, ok := item.(map[string]any); ok {
					variants = append(variants, m)
				}
			}
			if len(variants) > 0 {
				out["items"] = selectBestGeminiSchema(variants)
			}
		}
	}
	return out
}

func normalizeGeminiTypeHint(s string) string {
	trimmed := strings.TrimSpace(s)
	if trimmed == "" {
		return "string"
	}
	return trimmed
}

func coerceGeminiSchemaPosition(v any, inMap bool) any {
	if m, ok := v.(map[string]any); ok {
		return coerceGeminiSchemaValueShapes(m)
	}
	if s, ok := v.(string); ok {
		return map[string]any{"type": normalizeGeminiTypeHint(s)}
	}
	if inMap {
		return map[string]any{"type": "string"}
	}
	return nil
}

func isGeminiSchemaNodeRecord(rec map[string]any) bool {
	for k := range rec {
		if strings.HasPrefix(k, "x-") || geminiSchemaNodeKeys[k] {
			return true
		}
	}
	if _, ok := rec["type"].(string); ok {
		return true
	}
	if _, ok := rec["type"].([]any); ok {
		return true
	}
	if rec["properties"] != nil || rec["items"] != nil || rec["prefixItems"] != nil ||
		rec["anyOf"] != nil || rec["oneOf"] != nil || rec["allOf"] != nil ||
		rec["not"] != nil || rec["$ref"] != nil || rec["enum"] != nil || rec["const"] != nil {
		return true
	}
	if _, ok := rec["required"].([]any); ok {
		return true
	}
	return false
}

func normalizeMalformedGeminiSchemas(obj any, parentKey string, isNameMap bool) {
	if arr, ok := obj.([]any); ok {
		for _, item := range arr {
			normalizeMalformedGeminiSchemas(item, parentKey, isNameMap)
		}
		return
	}
	rec, ok := obj.(map[string]any)
	if !ok {
		return
	}
	if (parentKey == "" || !geminiSchemaMapKeys[parentKey]) && !isGeminiSchemaNodeRecord(rec) && len(rec) > 0 {
		allObj := true
		for _, v := range rec {
			if _, ok := v.(map[string]any); !ok {
				allObj = false
				break
			}
		}
		if allObj {
			props := make(map[string]any, len(rec))
			for k, v := range rec {
				props[k] = v
				delete(rec, k)
			}
			rec["type"] = "object"
			rec["properties"] = props
		}
	}
	if !isNameMap {
		if props, ok := rec["properties"].(map[string]any); ok && len(props) > 0 {
			var req []any
			if existing, ok := rec["required"].([]any); ok {
				for _, r := range existing {
					if s, ok := r.(string); ok {
						req = append(req, s)
					}
				}
			}
			for name, rawProp := range props {
				child, ok := rawProp.(map[string]any)
				if !ok {
					continue
				}
				if b, ok := child["required"].(bool); ok && b {
					if !slices.Contains(req, any(name)) {
						req = append(req, name)
					}
				}
				if _, hasReq := child["required"]; hasReq {
					if _, isArr := child["required"].([]any); !isArr {
						delete(child, "required")
					}
				}
			}
			if len(req) > 0 {
				rec["required"] = req
			} else if _, isArr := rec["required"].([]any); !isArr {
				delete(rec, "required")
			}
		}
	}
	for k, v := range rec {
		if isCompositeSchemaValue(v) {
			normalizeMalformedGeminiSchemas(v, k, !isNameMap && geminiSchemaMapKeys[k])
		}
	}
}

var geminiLiteralBranchKeys = map[string]bool{
	"const":       true,
	"enum":        true,
	"type":        true,
	"description": true,
	"title":       true,
	"$comment":    true,
}

func isGeminiNullBranch(branch map[string]any) bool {
	if t, _ := branch["type"].(string); t == "null" {
		for k := range branch {
			if k != "type" && k != "description" {
				return false
			}
		}
		return true
	}
	if val, hasConst := branch["const"]; hasConst && val == nil {
		return true
	}
	return false
}

func mergeGeminiLiteralUnions(obj any, preserveNullable bool, location string) error {
	if arr, ok := obj.([]any); ok {
		for _, item := range arr {
			if err := mergeGeminiLiteralUnions(item, preserveNullable, location); err != nil {
				return err
			}
		}
		return nil
	}
	rec, ok := obj.(map[string]any)
	if !ok {
		return nil
	}
	for _, key := range []string{"anyOf", "oneOf"} {
		if branches, ok := rec[key].([]any); ok {
			if err := mergeSingleLiteralUnion(rec, key, branches, preserveNullable, location); err != nil {
				return err
			}
		}
	}
	return forEachGeminiSubschema(rec, func(sub any) error {
		return mergeGeminiLiteralUnions(sub, preserveNullable, location)
	})
}

func mergeSingleLiteralUnion(
	rec map[string]any,
	key string,
	branches []any,
	preserveNullable bool,
	location string,
) error {
	if len(branches) == 0 {
		return newSchemaPrepError("schema_unrepresentable", location, "Empty union schema")
	}
	var values []any
	hasNull := false
	declaresString := rec["type"] == "string"
	for _, raw := range branches {
		branch, ok := raw.(map[string]any)
		if !ok {
			return nil
		}
		if isGeminiNullBranch(branch) {
			hasNull = true
			continue
		}
		for bk := range branch {
			if !geminiLiteralBranchKeys[bk] {
				return nil
			}
		}
		var branchVals []any
		if val, hasConst := branch["const"]; hasConst {
			branchVals = []any{val}
		} else if enumVals, ok := branch["enum"].([]any); ok {
			branchVals = enumVals
		} else {
			return nil
		}
		if branch["type"] == "string" {
			declaresString = true
		}
		for _, v := range branchVals {
			if v == nil {
				hasNull = true
			} else if isJSONPrimitive(v) {
				values = append(values, v)
			} else {
				return newSchemaPrepError("schema_unrepresentable", location, "Non-primitive literal in union")
			}
		}
	}
	if len(values) == 0 {
		if hasNull {
			return newSchemaPrepError("schema_unrepresentable", location, "Null-only union cannot be represented")
		}
		return nil
	}

	delete(rec, key)
	allBool := !declaresString
	allNum := !declaresString
	allInt := true
	var nums []float64
	for _, v := range values {
		switch tv := v.(type) {
		case bool:
			allNum = false
		case int:
			allBool = false
			nums = append(nums, float64(tv))
		case int64:
			allBool = false
			nums = append(nums, float64(tv))
		case float64:
			allBool = false
			if tv != math.Trunc(tv) {
				allInt = false
			}
			nums = append(nums, tv)
		default:
			allBool = false
			allNum = false
		}
	}

	if allBool {
		rec["type"] = "boolean"
	} else if allNum {
		if allInt {
			rec["type"] = "integer"
		} else {
			rec["type"] = "number"
		}
		if err := applyGeminiNumericBounds(rec, nums, location); err != nil {
			return err
		}
	} else {
		rec["type"] = "string"
		seen := make(map[string]bool, len(values))
		enums := make([]any, 0, len(values))
		for _, v := range values {
			s := fmt.Sprint(v)
			if s == "" || seen[s] {
				continue
			}
			seen[s] = true
			enums = append(enums, s)
		}
		if len(enums) > 0 {
			rec["enum"] = enums
		}
	}
	if hasNull && preserveNullable {
		rec["nullable"] = true
	}
	return nil
}

func isJSONPrimitive(v any) bool {
	switch v.(type) {
	case string, bool, int, int64, float64, float32:
		return true
	default:
		return false
	}
}

func toFloat64(v any) (float64, bool) {
	switch n := v.(type) {
	case float64:
		return n, !math.IsNaN(n) && !math.IsInf(n, 0)
	case float32:
		f := float64(n)
		return f, !math.IsNaN(f) && !math.IsInf(f, 0)
	case int:
		return float64(n), true
	case int64:
		return float64(n), true
	case string:
		trimmed := strings.TrimSpace(n)
		if trimmed == "" {
			return 0, false
		}
		f, err := strconv.ParseFloat(trimmed, 64)
		return f, err == nil && !math.IsNaN(f) && !math.IsInf(f, 0)
	default:
		return 0, false
	}
}

func numericValueForSchema(f float64) any {
	if f == math.Trunc(f) && f >= float64(math.MinInt64) && f <= float64(math.MaxInt64) {
		return int64(f)
	}
	return f
}

func applyGeminiNumericBounds(rec map[string]any, nums []float64, location string) error {
	if len(nums) == 0 {
		return nil
	}
	minVal := nums[0]
	maxVal := nums[0]
	for _, n := range nums[1:] {
		if n < minVal {
			minVal = n
		}
		if n > maxVal {
			maxVal = n
		}
	}
	if curMin, ok := toFloat64(rec["minimum"]); ok {
		if curMin > minVal {
			minVal = curMin
		}
	}
	if curMax, ok := toFloat64(rec["maximum"]); ok {
		if curMax < maxVal {
			maxVal = curMax
		}
	}
	if minVal > maxVal {
		return newSchemaPrepError("schema_conflict", location, "Schema constraints have an empty intersection")
	}
	rec["minimum"] = numericValueForSchema(minVal)
	rec["maximum"] = numericValueForSchema(maxVal)
	return nil
}

func applyGeminiMinimumBound(rec map[string]any, bound float64, location string) error {
	minVal := bound
	if curMin, ok := toFloat64(rec["minimum"]); ok && curMin > minVal {
		minVal = curMin
	}
	if curMax, ok := toFloat64(rec["maximum"]); ok && minVal > curMax {
		return newSchemaPrepError("schema_conflict", location, "Schema constraints have an empty intersection")
	}
	rec["minimum"] = numericValueForSchema(minVal)
	return nil
}

func applyGeminiMaximumBound(rec map[string]any, bound float64, location string) error {
	maxVal := bound
	if curMax, ok := toFloat64(rec["maximum"]); ok && curMax < maxVal {
		maxVal = curMax
	}
	if curMin, ok := toFloat64(rec["minimum"]); ok && curMin > maxVal {
		return newSchemaPrepError("schema_conflict", location, "Schema constraints have an empty intersection")
	}
	rec["maximum"] = numericValueForSchema(maxVal)
	return nil
}

func intersectGeminiPropertySchemas(existing, incoming map[string]any, preserveNullable bool, location string) (map[string]any, error) {
	out := maps.Clone(existing)
	if out == nil {
		out = map[string]any{}
	}
	if bt, ok := incoming["type"].(string); ok && bt != "" {
		if rt, ok := out["type"].(string); ok && rt != "" && rt != bt {
			if (rt == "number" && bt == "integer") || (rt == "integer" && bt == "number") {
				out["type"] = "integer"
			} else {
				return nil, newSchemaPrepError("schema_conflict", location, "Conflicting types in allOf")
			}
		} else if out["type"] == nil {
			out["type"] = bt
		}
	}
	if bMin, ok := toFloat64(incoming["minimum"]); ok {
		if err := applyGeminiMinimumBound(out, bMin, location); err != nil {
			return nil, err
		}
	}
	if bMax, ok := toFloat64(incoming["maximum"]); ok {
		if err := applyGeminiMaximumBound(out, bMax, location); err != nil {
			return nil, err
		}
	}
	if bEnum, ok := incoming["enum"].([]any); ok {
		if rEnum, ok := out["enum"].([]any); ok {
			intersected := intersectGeminiEnums(rEnum, bEnum)
			if len(intersected) == 0 {
				return nil, newSchemaPrepError("schema_conflict", location, "Conflicting enum constraints in allOf")
			}
			out["enum"] = intersected
		} else {
			out["enum"] = slices.Clone(bEnum)
		}
	}
	if inProps, ok := incoming["properties"].(map[string]any); ok {
		dstProps := map[string]any{}
		if exProps, ok := out["properties"].(map[string]any); ok {
			if err := mergeGeminiPropertyMaps(dstProps, exProps, preserveNullable, location); err != nil {
				return nil, err
			}
		}
		if err := mergeGeminiPropertyMaps(dstProps, inProps, preserveNullable, location); err != nil {
			return nil, err
		}
		out["properties"] = dstProps
	}
	if inReq, ok := incoming["required"].([]any); ok {
		var combinedReq []any
		if exReq, ok := out["required"].([]any); ok {
			for _, r := range exReq {
				if s, ok := r.(string); ok && !slices.Contains(combinedReq, any(s)) {
					combinedReq = append(combinedReq, s)
				}
			}
		}
		for _, r := range inReq {
			if s, ok := r.(string); ok && !slices.Contains(combinedReq, any(s)) {
				combinedReq = append(combinedReq, s)
			}
		}
		out["required"] = combinedReq
	}
	if preserveNullable && incoming["nullable"] == true {
		out["nullable"] = true
	}
	for k, v := range incoming {
		if k == "properties" || k == "required" || k == "type" || k == "minimum" || k == "maximum" || k == "enum" || k == "nullable" {
			continue
		}
		if _, exists := out[k]; !exists {
			out[k] = v
		}
	}
	return out, nil
}

func mergeGeminiPropertyMaps(dst, src map[string]any, preserveNullable bool, location string) error {
	for propName, inVal := range src {
		exVal, exists := dst[propName]
		if !exists {
			if inMap, ok := inVal.(map[string]any); ok {
				dst[propName] = maps.Clone(inMap)
			} else {
				dst[propName] = inVal
			}
			continue
		}
		exMap, exOK := exVal.(map[string]any)
		inMap, inOK := inVal.(map[string]any)
		if exOK && inOK {
			merged, err := intersectGeminiPropertySchemas(exMap, inMap, preserveNullable, location)
			if err != nil {
				return err
			}
			dst[propName] = merged
			continue
		}
		dst[propName] = inVal
	}
	return nil
}

func convertGeminiConst(obj any, preserveNullable bool, location string) error {
	if arr, ok := obj.([]any); ok {
		for _, item := range arr {
			if err := convertGeminiConst(item, preserveNullable, location); err != nil {
				return err
			}
		}
		return nil
	}
	rec, ok := obj.(map[string]any)
	if !ok {
		return nil
	}
	if constVal, hasConst := rec["const"]; hasConst {
		delete(rec, "const")
		if constVal == nil {
			if !geminiTypeAllowsNull(rec["type"]) {
				return newSchemaPrepError("schema_conflict", location, "Schema const null conflicts with declared type")
			}
			if preserveNullable {
				rec["nullable"] = true
			}
			if !geminiHasNonNullType(rec["type"]) {
				return newSchemaPrepError("schema_unrepresentable", location, "Null-only const cannot be represented")
			}
		} else if !isJSONPrimitive(constVal) {
			return newSchemaPrepError("schema_unrepresentable", location, "Non-primitive const cannot be represented")
		} else if rec["enum"] == nil {
			switch tv := constVal.(type) {
			case string:
				if !geminiTypeAllowsKind(rec["type"], "string") {
					return newSchemaPrepError("schema_conflict", location, "String const conflicts with declared type")
				}
				if rec["type"] == nil {
					rec["type"] = "string"
				}
				if tv != "" {
					rec["enum"] = []any{tv}
				}
			case bool:
				if rec["type"] == "string" {
					rec["enum"] = []any{strconv.FormatBool(tv)}
				} else if !geminiTypeAllowsKind(rec["type"], "boolean") {
					return newSchemaPrepError("schema_conflict", location, "Boolean const conflicts with declared type")
				} else if rec["type"] == nil {
					rec["type"] = "boolean"
				}
			default:
				f, _ := toFloat64(tv)
				if rec["type"] == "string" {
					rec["enum"] = []any{fmt.Sprint(tv)}
				} else if !geminiTypeAllowsNumeric(rec["type"]) {
					return newSchemaPrepError("schema_conflict", location, "Numeric const conflicts with declared type")
				} else {
					if rec["type"] == nil {
						if f == math.Trunc(f) {
							rec["type"] = "integer"
						} else {
							rec["type"] = "number"
						}
					}
					if err := applyGeminiNumericBounds(rec, []float64{f}, location); err != nil {
						return err
					}
				}
			}
		}
	}
	return forEachGeminiSubschema(rec, func(sub any) error {
		return convertGeminiConst(sub, preserveNullable, location)
	})
}

func geminiTypeAllowsNull(t any) bool {
	if t == nil {
		return true
	}
	if s, ok := t.(string); ok {
		return s == "null"
	}
	if arr, ok := t.([]any); ok {
		return slices.Contains(arr, any("null"))
	}
	return false
}

func geminiHasNonNullType(t any) bool {
	if s, ok := t.(string); ok {
		return s != "" && s != "null"
	}
	if arr, ok := t.([]any); ok {
		for _, item := range arr {
			if s, ok := item.(string); ok && s != "" && s != "null" {
				return true
			}
		}
	}
	return false
}

func geminiTypeAllowsKind(t any, want string) bool {
	if t == nil {
		return true
	}
	if s, ok := t.(string); ok {
		return s == want
	}
	if arr, ok := t.([]any); ok {
		return slices.Contains(arr, any(want))
	}
	return false
}

func geminiTypeAllowsNumeric(t any) bool {
	return geminiTypeAllowsKind(t, "number") || geminiTypeAllowsKind(t, "integer")
}

func markGeminiNullableEnums(obj any) {
	if arr, ok := obj.([]any); ok {
		for _, item := range arr {
			markGeminiNullableEnums(item)
		}
		return
	}
	rec, ok := obj.(map[string]any)
	if !ok {
		return
	}
	if enumArr, ok := rec["enum"].([]any); ok && geminiTypeAllowsNull(rec["type"]) {
		if slices.Contains(enumArr, any(nil)) {
			rec["nullable"] = true
		}
	}
	_ = forEachGeminiSubschema(rec, func(sub any) error {
		markGeminiNullableEnums(sub)
		return nil
	})
}

func convertGeminiEnumValues(obj any, preserveNullable bool, location string) error {
	if arr, ok := obj.([]any); ok {
		for _, item := range arr {
			if err := convertGeminiEnumValues(item, preserveNullable, location); err != nil {
				return err
			}
		}
		return nil
	}
	rec, ok := obj.(map[string]any)
	if !ok {
		return nil
	}
	if enumArr, ok := rec["enum"].([]any); ok {
		if len(enumArr) == 0 {
			return newSchemaPrepError("schema_unrepresentable", location, "Empty enum cannot be represented")
		}
		enumType, _ := rec["type"].(string)
		if typeArr, ok := rec["type"].([]any); ok {
			for _, item := range typeArr {
				if s, ok := item.(string); ok && s != "null" {
					enumType = s
					break
				}
			}
		}
		if enumType == "integer" || enumType == "number" {
			var nums []float64
			for _, v := range enumArr {
				if v == nil {
					continue
				}
				if f, ok := toFloat64(v); ok {
					nums = append(nums, f)
				}
			}
			if err := applyGeminiNumericBounds(rec, nums, location); err != nil {
				return err
			}
			delete(rec, "enum")
		} else {
			nonNullCount := 0
			vals := make([]any, 0, len(enumArr))
			for _, v := range enumArr {
				if v == nil {
					continue
				}
				nonNullCount++
				s := fmt.Sprint(v)
				if s != "" {
					vals = append(vals, s)
				}
			}
			if nonNullCount == 0 {
				return newSchemaPrepError("schema_unrepresentable", location, "Null-only enum cannot be represented")
			}
			if len(vals) > 0 {
				rec["enum"] = vals
			} else {
				delete(rec, "enum")
			}
			if rec["type"] == nil {
				rec["type"] = "string"
			}
		}
	}
	return forEachGeminiSubschema(rec, func(sub any) error {
		return convertGeminiEnumValues(sub, preserveNullable, location)
	})
}

func preserveGeminiNullable(obj any) {
	if arr, ok := obj.([]any); ok {
		for _, item := range arr {
			preserveGeminiNullable(item)
		}
		return
	}
	rec, ok := obj.(map[string]any)
	if !ok {
		return
	}
	hasNullBranch := func(raw any) bool {
		arr, ok := raw.([]any)
		if !ok {
			return false
		}
		for _, item := range arr {
			if m, ok := item.(map[string]any); ok {
				if m["type"] == "null" {
					return true
				}
			}
		}
		return false
	}
	if typeArr, ok := rec["type"].([]any); ok && slices.Contains(typeArr, any("null")) {
		rec["nullable"] = true
	} else if hasNullBranch(rec["anyOf"]) || hasNullBranch(rec["oneOf"]) {
		rec["nullable"] = true
	}
	_ = forEachGeminiSubschema(rec, func(sub any) error {
		preserveGeminiNullable(sub)
		return nil
	})
}

func mergeGeminiAllOf(obj any, preserveNullable bool, location string) error {
	if arr, ok := obj.([]any); ok {
		for _, item := range arr {
			if err := mergeGeminiAllOf(item, preserveNullable, location); err != nil {
				return err
			}
		}
		return nil
	}
	rec, ok := obj.(map[string]any)
	if !ok {
		return nil
	}
	if err := forEachGeminiSubschema(rec, func(sub any) error {
		return mergeGeminiAllOf(sub, preserveNullable, location)
	}); err != nil {
		return err
	}
	if allOf, ok := rec["allOf"].([]any); ok {
		mergedProps := map[string]any{}
		var mergedReq []any
		for _, item := range allOf {
			branch, ok := item.(map[string]any)
			if !ok {
				continue
			}
			if props, ok := branch["properties"].(map[string]any); ok {
				if err := mergeGeminiPropertyMaps(mergedProps, props, preserveNullable, location); err != nil {
					return err
				}
			}
			if req, ok := branch["required"].([]any); ok {
				for _, r := range req {
					if s, ok := r.(string); ok && !slices.Contains(mergedReq, any(s)) {
						mergedReq = append(mergedReq, s)
					}
				}
			}
			if bt, ok := branch["type"].(string); ok && bt != "" {
				if rt, ok := rec["type"].(string); ok && rt != "" && rt != bt {
					if (rt == "number" && bt == "integer") || (rt == "integer" && bt == "number") {
						rec["type"] = "integer"
					} else {
						return newSchemaPrepError("schema_conflict", location, "Conflicting types in allOf")
					}
				} else if rec["type"] == nil {
					rec["type"] = bt
				}
			}
			if bMin, ok := toFloat64(branch["minimum"]); ok {
				if err := applyGeminiMinimumBound(rec, bMin, location); err != nil {
					return err
				}
			}
			if bMax, ok := toFloat64(branch["maximum"]); ok {
				if err := applyGeminiMaximumBound(rec, bMax, location); err != nil {
					return err
				}
			}
			if bEnum, ok := branch["enum"].([]any); ok {
				if rEnum, ok := rec["enum"].([]any); ok {
					intersected := intersectGeminiEnums(rEnum, bEnum)
					if len(intersected) == 0 {
						return newSchemaPrepError("schema_conflict", location, "Conflicting enum constraints in allOf")
					}
					rec["enum"] = intersected
				} else {
					rec["enum"] = bEnum
				}
			}
			if preserveNullable && branch["nullable"] == true {
				rec["nullable"] = true
			}
			for bk, bv := range branch {
				if bk == "properties" || bk == "required" || bk == "type" || bk == "minimum" || bk == "maximum" || bk == "enum" || bk == "nullable" {
					continue
				}
				if _, exists := rec[bk]; !exists {
					rec[bk] = bv
				}
			}
		}
		delete(rec, "allOf")
		if len(mergedProps) > 0 {
			existingProps, _ := rec["properties"].(map[string]any)
			combined := map[string]any{}
			if existingProps != nil {
				if err := mergeGeminiPropertyMaps(combined, existingProps, preserveNullable, location); err != nil {
					return err
				}
			}
			if err := mergeGeminiPropertyMaps(combined, mergedProps, preserveNullable, location); err != nil {
				return err
			}
			rec["properties"] = combined
		}
		if len(mergedReq) > 0 {
			var combinedReq []any
			if existingReq, ok := rec["required"].([]any); ok {
				for _, r := range existingReq {
					if s, ok := r.(string); ok && !slices.Contains(combinedReq, any(s)) {
						combinedReq = append(combinedReq, s)
					}
				}
			}
			for _, r := range mergedReq {
				if !slices.Contains(combinedReq, r) {
					combinedReq = append(combinedReq, r)
				}
			}
			rec["required"] = combinedReq
		}
	}
	return nil
}

func flattenGeminiAnyOfOneOf(obj any, preserveNullable bool, location string) error {
	if arr, ok := obj.([]any); ok {
		for _, item := range arr {
			if err := flattenGeminiAnyOfOneOf(item, preserveNullable, location); err != nil {
				return err
			}
		}
		return nil
	}
	rec, ok := obj.(map[string]any)
	if !ok {
		return nil
	}
	if err := forEachGeminiSubschema(rec, func(sub any) error {
		return flattenGeminiAnyOfOneOf(sub, preserveNullable, location)
	}); err != nil {
		return err
	}
	for _, key := range []string{"anyOf", "oneOf"} {
		if branches, ok := rec[key].([]any); ok && len(branches) > 0 {
			nonNull := make([]any, 0, len(branches))
			for _, b := range branches {
				if bm, ok := b.(map[string]any); ok && bm["type"] != "null" {
					nonNull = append(nonNull, bm)
				}
			}
			if len(nonNull) == 0 {
				return newSchemaPrepError("schema_unrepresentable", location, "Union has only null branches")
			}
			selected := selectBestGeminiSchema(nonNull)
			delete(rec, key)
			mergeGeminiBranch(rec, selected)
		}
	}
	return nil
}

func mergeGeminiBranch(rec, branch map[string]any) {
	parentProps, hasParentProps := rec["properties"].(map[string]any)
	parentReq, hasParentReq := rec["required"].([]any)
	for k, v := range branch {
		if k == "properties" && hasParentProps {
			if bp, ok := v.(map[string]any); ok {
				combined := maps.Clone(parentProps)
				maps.Copy(combined, bp)
				rec["properties"] = combined
				continue
			}
		}
		if k == "required" && hasParentReq {
			if br, ok := v.([]any); ok {
				combined := slices.Clone(parentReq)
				for _, r := range br {
					if !slices.Contains(combined, r) {
						combined = append(combined, r)
					}
				}
				rec["required"] = combined
				continue
			}
		}
		rec[k] = v
	}
}

func flattenGeminiTypeArrays(obj any, location string) error {
	if arr, ok := obj.([]any); ok {
		for _, item := range arr {
			if err := flattenGeminiTypeArrays(item, location); err != nil {
				return err
			}
		}
		return nil
	}
	rec, ok := obj.(map[string]any)
	if !ok {
		return nil
	}
	if typeArr, ok := rec["type"].([]any); ok {
		nonNull := make([]string, 0, len(typeArr))
		for _, t := range typeArr {
			if s, ok := t.(string); ok && s != "" && s != "null" {
				nonNull = append(nonNull, s)
			}
		}
		if len(nonNull) == 0 {
			return newSchemaPrepError("schema_unrepresentable", location, "Type array contains only null")
		}
		if rec["items"] != nil && slices.Contains(nonNull, "array") {
			rec["type"] = "array"
		} else if rec["properties"] != nil && slices.Contains(nonNull, "object") {
			rec["type"] = "object"
		} else {
			rec["type"] = nonNull[0]
		}
	} else if t, ok := rec["type"].(string); ok && t == "null" {
		return newSchemaPrepError("schema_unrepresentable", location, "Standalone null type cannot be represented")
	}
	return forEachGeminiSubschema(rec, func(sub any) error {
		return flattenGeminiTypeArrays(sub, location)
	})
}

var geminiProtobufTypeAliases = map[string]string{
	"float":  "number",
	"double": "number",
	"int":    "integer",
	"int32":  "integer",
	"int64":  "integer",
	"uint":   "integer",
	"uint32": "integer",
	"uint64": "integer",
	"bool":   "boolean",
	"dict":   "object",
	"map":    "object",
	"list":   "array",
	"set":    "array",
}

var validGeminiSchemaTypes = map[string]bool{
	"string":  true,
	"number":  true,
	"integer": true,
	"boolean": true,
	"array":   true,
	"object":  true,
}

func sanitizeGeminiProtobufTypes(obj any) {
	if arr, ok := obj.([]any); ok {
		for _, item := range arr {
			sanitizeGeminiProtobufTypes(item)
		}
		return
	}
	rec, ok := obj.(map[string]any)
	if !ok {
		return
	}
	if t, ok := rec["type"].(string); ok {
		lower := strings.ToLower(t)
		if mapped, exists := geminiProtobufTypeAliases[lower]; exists {
			rec["type"] = mapped
		} else if validGeminiSchemaTypes[lower] {
			rec["type"] = lower
		} else if rec["properties"] != nil {
			rec["type"] = "object"
		} else if rec["items"] != nil {
			rec["type"] = "array"
		} else {
			rec["type"] = "string"
		}
	}
	_ = forEachGeminiSubschema(rec, func(sub any) error {
		sanitizeGeminiProtobufTypes(sub)
		return nil
	})
}

func removeUnsupportedGeminiSchemaKeys(obj any) {
	if arr, ok := obj.([]any); ok {
		for _, item := range arr {
			removeUnsupportedGeminiSchemaKeys(item)
		}
		return
	}
	rec, ok := obj.(map[string]any)
	if !ok {
		return
	}
	for k := range rec {
		if helpers.GeminiUnsupportedSchemaKeys[k] ||
			extraGeminiUnsupportedSchemaKeys[k] ||
			strings.HasPrefix(k, "x-") ||
			strings.HasPrefix(k, "~") {
			delete(rec, k)
		}
	}
	_ = forEachGeminiSubschema(rec, func(sub any) error {
		removeUnsupportedGeminiSchemaKeys(sub)
		return nil
	})
}

func coerceAndValidateGeminiNumericBounds(obj any, location string) error {
	if arr, ok := obj.([]any); ok {
		for _, item := range arr {
			if err := coerceAndValidateGeminiNumericBounds(item, location); err != nil {
				return err
			}
		}
		return nil
	}
	rec, ok := obj.(map[string]any)
	if !ok {
		return nil
	}
	for _, k := range []string{"minimum", "maximum", "minProperties", "maxProperties"} {
		if s, ok := rec[k].(string); ok {
			if f, ok := toFloat64(s); ok {
				rec[k] = numericValueForSchema(f)
			}
		}
	}
	if minVal, hasMin := toFloat64(rec["minimum"]); hasMin {
		if maxVal, hasMax := toFloat64(rec["maximum"]); hasMax && minVal > maxVal {
			return newSchemaPrepError("schema_conflict", location, "minimum exceeds maximum")
		}
	}
	if minP, hasMin := toFloat64(rec["minProperties"]); hasMin {
		if maxP, hasMax := toFloat64(rec["maxProperties"]); hasMax && minP > maxP {
			return newSchemaPrepError("schema_conflict", location, "minProperties exceeds maxProperties")
		}
	}
	return forEachGeminiSubschema(rec, func(sub any) error {
		return coerceAndValidateGeminiNumericBounds(sub, location)
	})
}

func cleanupGeminiRequired(obj any) {
	if arr, ok := obj.([]any); ok {
		for _, item := range arr {
			cleanupGeminiRequired(item)
		}
		return
	}
	rec, ok := obj.(map[string]any)
	if !ok {
		return
	}
	if req, ok := rec["required"].([]any); ok {
		if props, ok := rec["properties"].(map[string]any); ok {
			seen := make(map[string]bool, len(req))
			valid := make([]any, 0, len(req))
			for _, f := range req {
				s, ok := f.(string)
				if !ok || seen[s] {
					continue
				}
				seen[s] = true
				if _, exists := props[s]; exists {
					valid = append(valid, s)
				}
			}
			if len(valid) == 0 {
				delete(rec, "required")
			} else {
				rec["required"] = valid
			}
		}
	}
	_ = forEachGeminiSubschema(rec, func(sub any) error {
		cleanupGeminiRequired(sub)
		return nil
	})
}

func addGeminiEmptyObjectPlaceholders(obj any) {
	if arr, ok := obj.([]any); ok {
		for _, item := range arr {
			addGeminiEmptyObjectPlaceholders(item)
		}
		return
	}
	rec, ok := obj.(map[string]any)
	if !ok {
		return
	}
	if rec["type"] == "object" {
		props, _ := rec["properties"].(map[string]any)
		if len(props) == 0 {
			rec["properties"] = map[string]any{
				"reason": map[string]any{
					"type":        "string",
					"description": "Brief explanation of why you are calling this tool",
				},
			}
			rec["required"] = []any{"reason"}
		}
	}
	_ = forEachGeminiSubschema(rec, func(sub any) error {
		addGeminiEmptyObjectPlaceholders(sub)
		return nil
	})
}

func injectGeminiTypes(obj any) {
	if arr, ok := obj.([]any); ok {
		for _, item := range arr {
			injectGeminiTypes(item)
		}
		return
	}
	rec, ok := obj.(map[string]any)
	if !ok {
		return
	}
	if rec["type"] == nil {
		if rec["properties"] != nil || rec["required"] != nil {
			rec["type"] = "object"
		} else if rec["items"] != nil {
			rec["type"] = "array"
		}
	}
	_ = forEachGeminiSubschema(rec, func(sub any) error {
		injectGeminiTypes(sub)
		return nil
	})
}

func ensureGeminiArrayItems(obj any) {
	if arr, ok := obj.([]any); ok {
		for _, item := range arr {
			ensureGeminiArrayItems(item)
		}
		return
	}
	rec, ok := obj.(map[string]any)
	if !ok {
		return
	}
	if rec["type"] == "array" {
		if rec["items"] == nil {
			rec["items"] = map[string]any{"type": "string"}
		} else if itemsMap, ok := rec["items"].(map[string]any); ok {
			if itemsMap["type"] == nil && itemsMap["anyOf"] == nil && itemsMap["enum"] == nil {
				itemsMap["type"] = "string"
			}
		}
	}
	_ = forEachGeminiSubschema(rec, func(sub any) error {
		ensureGeminiArrayItems(sub)
		return nil
	})
}

func pruneGeminiKeywordsByType(obj any) {
	if arr, ok := obj.([]any); ok {
		for _, item := range arr {
			pruneGeminiKeywordsByType(item)
		}
		return
	}
	rec, ok := obj.(map[string]any)
	if !ok {
		return
	}
	if t, ok := rec["type"].(string); ok {
		if t != "array" {
			delete(rec, "items")
		}
		if t != "object" {
			delete(rec, "properties")
			delete(rec, "required")
		}
	}
	_ = forEachGeminiSubschema(rec, func(sub any) error {
		pruneGeminiKeywordsByType(sub)
		return nil
	})
}

func resolveGeminiThinkingConfig(model string, body map[string]any, maxOutputTokens any) map[string]any {
	modelLower := strings.ToLower(model)
	if strings.HasPrefix(modelLower, "no-think/") {
		return nil
	}
	if effort, ok := body["reasoning_effort"].(string); ok {
		e := strings.ToLower(strings.TrimSpace(effort))
		if e == "none" {
			return map[string]any{"thinkingBudget": 0, "includeThoughts": false}
		}
		switch e {
		case "low", "minimal":
			return map[string]any{"thinkingBudget": 1024, "includeThoughts": true}
		case "medium":
			return map[string]any{"thinkingBudget": 8192, "includeThoughts": true}
		case "high", "xhigh":
			return map[string]any{"thinkingBudget": 24576, "includeThoughts": true}
		}
	}
	if thinking, ok := body["thinking"].(map[string]any); ok {
		if tType, _ := thinking["type"].(string); strings.EqualFold(tType, "disabled") {
			return map[string]any{"thinkingBudget": 0, "includeThoughts": false}
		}
		if rawBudget, ok := thinking["budget_tokens"]; ok {
			budget := 0
			switch v := rawBudget.(type) {
			case float64:
				budget = int(v)
			case int:
				budget = v
			}
			return map[string]any{"thinkingBudget": max(budget, 0), "includeThoughts": budget > 0}
		}
		if level, ok := thinking["level"].(string); ok && strings.TrimSpace(level) != "" {
			return map[string]any{"thinkingLevel": strings.TrimSpace(level), "includeThoughts": true}
		}
	}
	return defaultGeminiThinkingConfig(model, maxOutputTokens)
}

func defaultGeminiThinkingConfig(model string, maxOutputTokens any) map[string]any {
	modelLower := strings.ToLower(model)
	if !strings.Contains(modelLower, "gemini") ||
		strings.Contains(modelLower, "gemini-1") ||
		(strings.Contains(modelLower, "gemini-2.0") && !strings.Contains(modelLower, "thinking")) {
		return nil
	}

	budget := 24576
	outputCap := 0
	switch value := maxOutputTokens.(type) {
	case float64:
		outputCap = int(value)
	case int:
		outputCap = value
	}
	if outputCap > 0 && budget >= outputCap {
		budget = outputCap / 2
		if strings.Contains(modelLower, "flash-lite") && budget < 512 {
			budget = 512
		} else if strings.Contains(modelLower, "pro") && budget < 128 {
			budget = 128
		}
	}
	return map[string]any{"thinkingBudget": budget, "includeThoughts": true}
}

func intersectGeminiEnums(existing, incoming []any) []any {
	index := make(map[string]struct{}, len(incoming))
	for _, iv := range incoming {
		if b, err := json.Marshal(iv); err == nil {
			index[string(b)] = struct{}{}
		}
	}
	intersected := make([]any, 0, len(existing))
	for _, rv := range existing {
		if b, err := json.Marshal(rv); err == nil {
			if _, ok := index[string(b)]; ok {
				intersected = append(intersected, rv)
			}
		}
	}
	return intersected
}

func openaiImagePartToGemini(partMap map[string]any) map[string]any {
	partType, _ := partMap["type"].(string)
	imageURL := ""
	if iu, ok := partMap["image_url"].(map[string]any); ok {
		if url, ok := iu["url"].(string); ok {
			imageURL = url
		}
	} else if partType == "image" {
		if source, ok := partMap["source"].(map[string]any); ok {
			if source["type"] == "base64" {
				mediaType := "image/jpeg"
				if mt, ok := source["media_type"].(string); ok && mt != "" {
					mediaType = mt
				}
				data, _ := source["data"].(string)
				imageURL = "data:" + mediaType + ";base64," + data
			}
		}
	}
	if imageURL == "" {
		return nil
	}
	if strings.HasPrefix(imageURL, "data:") {
		if idx := strings.Index(imageURL, ";base64,"); idx > 0 {
			return map[string]any{
				"inlineData": map[string]any{
					"mimeType": imageURL[5:idx],
					"data":     imageURL[idx+8:],
				},
			}
		}
		return nil
	}
	if lowerURL := strings.ToLower(imageURL); strings.HasPrefix(lowerURL, "https://") || strings.HasPrefix(lowerURL, "http://") {
		return map[string]any{
			"fileData": map[string]any{
				"fileUri":  imageURL,
				"mimeType": inferMediaMimeTypeFromURL(imageURL),
			},
		}
	}
	return nil
}

func buildGeminiToolHistoryParts(name string, response any) ([]any, bool) {
	if responseText, ok := geminiToolResponseText(response); ok {
		return []any{map[string]any{
			"text": buildGeminiHistoricalToolResultContext(name, responseText),
		}}, true
	}
	arr, ok := response.([]any)
	if !ok {
		return nil, false
	}
	var texts []string
	var mediaParts []any
	for _, raw := range arr {
		pm, ok := raw.(map[string]any)
		if !ok {
			return nil, false
		}
		switch pm["type"] {
		case "text":
			txt, ok := pm["text"].(string)
			if !ok {
				return nil, false
			}
			texts = append(texts, txt)
		case "image_url", "image":
			img := openaiImagePartToGemini(pm)
			if img == nil {
				return nil, false
			}
			mediaParts = append(mediaParts, img)
		default:
			return nil, false
		}
	}
	var out []any
	if len(texts) > 0 {
		out = append(out, map[string]any{
			"text": buildGeminiHistoricalToolResultContext(name, strings.Join(texts, "\n")),
		})
	} else if len(mediaParts) > 0 {
		out = append(out, map[string]any{
			"text": buildGeminiHistoricalToolResultContext(name, "[tool returned an image; see attached]"),
		})
	}
	out = append(out, mediaParts...)
	return out, len(out) > 0
}

func geminiToolResponseText(value any) (string, bool) {
	if text, ok := value.(string); ok {
		return text, true
	}
	if parts, ok := value.([]any); ok {
		texts := make([]string, 0, len(parts))
		for _, value := range parts {
			part, ok := value.(map[string]any)
			if !ok || part["type"] != "text" {
				return "", false
			}
			text, ok := part["text"].(string)
			if !ok {
				return "", false
			}
			texts = append(texts, text)
		}
		return strings.Join(texts, "\n"), true
	}
	encoded, err := json.Marshal(value)
	if err != nil {
		return "", false
	}
	return string(encoded), true
}

func buildGeminiHistoricalToolResultContext(name, response string) string {
	name = strings.NewReplacer("&", "&amp;", `"`, "&quot;", "<", "&lt;", ">", "&gt;").Replace(name)
	response = strings.NewReplacer("<", "&lt;", ">", "&gt;").Replace(response)
	return "<previous_tool_result_context source=\"" + name + "\">\n" + response + "\n</previous_tool_result_context>"
}

func mergeGeminiContents(contents []any) []any {
	merged := make([]any, 0, len(contents))
	for _, value := range contents {
		content, ok := value.(map[string]any)
		if !ok {
			continue
		}
		if len(merged) > 0 {
			last := merged[len(merged)-1].(map[string]any)
			if last["role"] == content["role"] {
				lastParts, _ := last["parts"].([]any)
				parts, _ := content["parts"].([]any)
				last["parts"] = append(lastParts, parts...)
				continue
			}
		}
		copy := make(map[string]any, len(content))
		maps.Copy(copy, content)
		merged = append(merged, copy)
	}
	return merged
}

// Mirrors open-sse/translator/helpers/mediaMime.ts.
var mediaMimeByExtension = map[string]string{
	"png":  "image/png",
	"jpg":  "image/jpeg",
	"jpeg": "image/jpeg",
	"webp": "image/webp",
	"gif":  "image/gif",
	"heic": "image/heic",
	"heif": "image/heif",
	"avif": "image/avif",
	"pdf":  "application/pdf",
	"mp4":  "video/mp4",
	"webm": "video/webm",
	"mov":  "video/quicktime",
	"m4v":  "video/x-m4v",
	"mp3":  "audio/mpeg",
	"wav":  "audio/wav",
	"m4a":  "audio/mp4",
	"ogg":  "audio/ogg",
	"flac": "audio/flac",
}

func inferMediaMimeTypeFromURL(rawURL string) string {
	const fallback = "image/jpeg"
	if rawURL == "" {
		return fallback
	}
	pathname := rawURL
	if parsed, err := url.Parse(rawURL); err == nil {
		pathname = parsed.Path
	} else {
		if idx := strings.IndexAny(pathname, "?#"); idx >= 0 {
			pathname = pathname[:idx]
		}
	}
	if slash := strings.LastIndexByte(pathname, '/'); slash >= 0 {
		pathname = pathname[slash+1:]
	}
	dot := strings.LastIndexByte(pathname, '.')
	if dot <= 0 || dot == len(pathname)-1 {
		return fallback
	}
	ext := pathname[dot+1:]
	if decoded, err := url.PathUnescape(ext); err == nil {
		ext = decoded
	}
	if mime, ok := mediaMimeByExtension[strings.ToLower(ext)]; ok {
		return mime
	}
	return fallback
}

// Register the translator
func init() {
	translator.Register(translator.FormatOpenAI, translator.FormatGemini, openaiToGeminiRequest, nil)
}

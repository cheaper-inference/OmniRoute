package request

import (
	"encoding/json"
	"fmt"
	"strings"

	"omniroute/internal/translator"
)

// antigravityToOpenAIRequest translates an Antigravity-format request to OpenAI format.
func antigravityToOpenAIRequest(
	model string,
	body map[string]any,
	stream bool,
	credentials map[string]any,
) (map[string]any, error) {
	// Antigravity body can have the request nested under "request" key
	req := body
	if r, ok := body["request"].(map[string]any); ok {
		req = r
	}

	result := map[string]any{
		"model":    model,
		"messages": []any{},
		"stream":   stream,
	}

	// Generation config
	if genConfig, ok := req["generationConfig"].(map[string]any); ok {
		if maxTokens, ok := genConfig["maxOutputTokens"]; ok {
			if mt, ok := maxTokens.(float64); ok {
				result["max_tokens"] = int(mt)
			} else if mt, ok := maxTokens.(int); ok {
				result["max_tokens"] = mt
			}
		}
		if temp, ok := genConfig["temperature"]; ok {
			result["temperature"] = temp
		}
		if topP, ok := genConfig["topP"]; ok {
			result["top_p"] = topP
		}
		if topK, ok := genConfig["topK"]; ok {
			result["top_k"] = topK
		}

		// Thinking config -> reasoning_effort
		if thinkingConfig, ok := genConfig["thinkingConfig"].(map[string]any); ok {
			if budget, ok := thinkingConfig["thinkingBudget"]; ok {
				if b, ok := budget.(float64); ok {
					if b > 0 {
						if b <= 2048 {
							result["reasoning_effort"] = "low"
						} else if b <= 16384 {
							result["reasoning_effort"] = "medium"
						} else {
							result["reasoning_effort"] = "high"
						}
					}
				} else if b, ok := budget.(int); ok {
					if b > 0 {
						if b <= 2048 {
							result["reasoning_effort"] = "low"
						} else if b <= 16384 {
							result["reasoning_effort"] = "medium"
						} else {
							result["reasoning_effort"] = "high"
						}
					}
				}
			}
		}
	}

	// System instruction
	if sysInstr, ok := req["systemInstruction"]; ok {
		systemText := ""
		if sysMap, ok := sysInstr.(map[string]any); ok {
			if parts, ok := sysMap["parts"].([]any); ok {
				texts := []string{}
				for _, part := range parts {
					if partMap, ok := part.(map[string]any); ok {
						if text, ok := partMap["text"].(string); ok {
							texts = append(texts, text)
						}
					}
				}
				systemText = strings.Join(texts, "\n")
			}
		} else if sysStr, ok := sysInstr.(string); ok {
			systemText = sysStr
		}
		if systemText != "" {
			result["messages"] = append(result["messages"].([]any), map[string]any{
				"role":    "system",
				"content": systemText,
			})
		}
	}

	// Process contents
	callTracker := newGeminiCallIDTracker()
	if contents, ok := req["contents"].([]any); ok {
		for _, content := range contents {
			if contentMap, ok := content.(map[string]any); ok {
				role := "user"
				if r, ok := contentMap["role"].(string); ok {
					if r == "model" {
						role = "assistant"
					} else if r == "user" {
						role = "user"
					}
				}

				openAIMsg := map[string]any{
					"role": role,
				}

				if parts, ok := contentMap["parts"].([]any); ok {
					textParts := []string{}
					contentParts := []any{}
					hasImages := false
					toolCalls := []any{}
					toolResults := []any{}
					var reasoningContent strings.Builder

					for _, part := range parts {
						if partMap, ok := part.(map[string]any); ok {
							// Thinking content
							if partMap["thought"] == true {
								if text, ok := partMap["text"].(string); ok {
									reasoningContent.WriteString(text)
								}
								continue
							}

							// Text with thoughtSignature = regular text after thinking; signed functionCall parts fall through.
							if _, hasThoughtSig := partMap["thoughtSignature"]; hasThoughtSig {
								if text, ok := partMap["text"].(string); ok {
									if text != "" {
										textParts = append(textParts, text)
										contentParts = append(contentParts, map[string]any{"type": "text", "text": text})
									}
									continue
								}
							}

							// Regular text
							if text, ok := partMap["text"].(string); ok && text != "" {
								textParts = append(textParts, text)
								contentParts = append(contentParts, map[string]any{"type": "text", "text": text})
							}

							// Inline data (images)
							if inlineData, ok := partMap["inlineData"].(map[string]any); ok {
								mediaType := "image/jpeg"
								if mt, ok := inlineData["mimeType"].(string); ok && mt != "" {
									mediaType = mt
								}
								data := ""
								if d, ok := inlineData["data"].(string); ok {
									data = d
								}
								hasImages = true
								contentParts = append(contentParts, map[string]any{
									"type": "image_url",
									"image_url": map[string]any{
										"url": "data:" + mediaType + ";base64," + data,
									},
								})
							}

							// Function call
							if funcCall, ok := partMap["functionCall"].(map[string]any); ok {
								name := ""
								if n, ok := funcCall["name"].(string); ok {
									name = n
								}
								explicitID, _ := funcCall["id"].(string)
								callID := callTracker.registerCall(name, explicitID)
								args := funcCall["args"]
								argsStr := ""
								if m, ok := args.(map[string]any); ok {
									argsBytes, _ := json.Marshal(m)
									argsStr = string(argsBytes)
								} else if s, ok := args.(string); ok {
									argsStr = s
								}
								toolCalls = append(toolCalls, map[string]any{
									"id":   callID,
									"type": "function",
									"function": map[string]any{
										"name":      name,
										"arguments": argsStr,
									},
								})
							}

							// Function response
							if funcResp, ok := partMap["functionResponse"].(map[string]any); ok {
								name := ""
								if n, ok := funcResp["name"].(string); ok {
									name = n
								}
								explicitID, _ := funcResp["id"].(string)
								callID := callTracker.resolveResponse(name, explicitID)
								resp := funcResp["response"]
								resultData := map[string]any{}
								if m, ok := resp.(map[string]any); ok {
									if result, ok := m["result"]; ok {
										resultData = map[string]any{"result": result}
									} else {
										resultData = m
									}
								}
								resultStr := ""
								if s, ok := resp.(string); ok {
									resultStr = s
								} else {
									resultBytes, _ := json.Marshal(resultData)
									resultStr = string(resultBytes)
								}
								toolResults = append(toolResults, map[string]any{
									"role":         "tool",
									"tool_call_id": callID,
									"content":      resultStr,
								})
							}
						}
					}

					// Emit tool results first, then assistant message
					if len(toolResults) > 0 {
						for _, tr := range toolResults {
							result["messages"] = append(result["messages"].([]any), tr)
						}
					}

					if hasImages || len(textParts) > 0 || len(toolCalls) > 0 || reasoningContent.String() != "" {
						if hasImages {
							openAIMsg["content"] = contentParts
						} else if len(textParts) > 0 {
							openAIMsg["content"] = strings.Join(textParts, "\n")
						}
						if reasoningContent.String() != "" {
							openAIMsg["reasoning_content"] = reasoningContent.String()
						}
						if len(toolCalls) > 0 {
							openAIMsg["tool_calls"] = toolCalls
						}
						result["messages"] = append(result["messages"].([]any), openAIMsg)
					} else if len(toolResults) == 0 {
						// No content at all
						openAIMsg["content"] = ""
						result["messages"] = append(result["messages"].([]any), openAIMsg)
					}
				}
			}
		}
	}

	// Tools
	if tools, ok := req["tools"].([]any); ok && len(tools) > 0 {
		openAITools := []any{}
		for _, tool := range tools {
			if toolMap, ok := tool.(map[string]any); ok {
				if funcDecls, ok := toolMap["functionDeclarations"].([]any); ok {
					for _, decl := range funcDecls {
						if declMap, ok := decl.(map[string]any); ok {
							name := ""
							if n, ok := declMap["name"].(string); ok {
								name = n
							}
							description := ""
							if d, ok := declMap["description"].(string); ok {
								description = d
							}
							parameters := declMap["parameters"]
							if parameters == nil {
								parameters = map[string]any{"type": "object", "properties": map[string]any{}}
							}
							// Clean schema for Antigravity
							cleanParams := cleanSchemaPreservingRequired(parameters)
							openAITools = append(openAITools, map[string]any{
								"type": "function",
								"function": map[string]any{
									"name":        name,
									"description": description,
									"parameters":  cleanParams,
								},
							})
						}
					}
				}
			}
		}
		if len(openAITools) > 0 {
			result["tools"] = openAITools
		}
	}

	// Fix tool pairs (remove orphan tool results)
	if messages, ok := result["messages"].([]any); ok {
		result["messages"] = fixToolPairs(messages)
	}

	return result, nil
}

func cleanSchemaPreservingRequired(schema any) any {
	if schema == nil {
		return schema
	}

	// Deep copy
	schemaBytes, _ := json.Marshal(schema)
	var normalized any
	json.Unmarshal(schemaBytes, &normalized)

	normalizeSchema(normalized)
	stripDraftMeta(normalized)
	preserveRequired(normalized)
	return normalized
}

func normalizeSchema(obj any) {
	if obj == nil {
		return
	}

	if arr, ok := obj.([]any); ok {
		for _, child := range arr {
			normalizeSchema(child)
		}
		return
	}

	record, ok := obj.(map[string]any)
	if !ok {
		return
	}

	if t, ok := record["type"].(string); ok {
		record["type"] = strings.ToLower(t)
	}
	delete(record, "enumDescriptions")

	// Coerce numeric string fields
	numericFields := []string{"minimum", "maximum", "exclusiveMinimum", "exclusiveMaximum", "minLength", "maxLength", "minItems", "maxItems", "minProperties", "maxProperties", "minContains", "maxContains", "multipleOf"}
	for _, field := range numericFields {
		if v, ok := record[field]; ok {
			if s, ok := v.(string); ok {
				var parsed float64
				if _, err := fmt.Sscanf(s, "%f", &parsed); err == nil {
					if parsed == float64(int64(parsed)) {
						record[field] = int64(parsed)
					} else {
						record[field] = parsed
					}
				}
			}
		}
	}

	// Recursively process subschemas
	nestedSchemaKeys := []string{"items", "additionalItems", "prefixItems", "contains", "allOf", "anyOf", "oneOf", "not", "if", "then", "else", "unevaluatedItems", "unevaluatedProperties", "contentSchema"}
	for _, key := range nestedSchemaKeys {
		if v, ok := record[key]; ok {
			normalizeSchema(v)
		}
	}

	objectMapKeys := []string{"properties", "dependentSchemas", "dependencies"}
	for _, key := range objectMapKeys {
		if m, ok := record[key].(map[string]any); ok {
			for _, child := range m {
				normalizeSchema(child)
			}
		}
	}
}

var draftMetaKeySet = map[string]bool{
	"$schema":              true,
	"$defs":                true,
	"definitions":          true,
	"$ref":                 true,
	"$comment":             true,
	"const":                true,
	"additionalProperties": true,
	"propertyNames":        true,
	"patternProperties":    true,
	"title":                true,
}

func stripDraftMeta(obj any) {
	if obj == nil {
		return
	}

	if arr, ok := obj.([]any); ok {
		for _, item := range arr {
			stripDraftMeta(item)
		}
		return
	}

	record, ok := obj.(map[string]any)
	if !ok {
		return
	}

	// Remove draft meta keys and x-* keys
	for key := range record {
		if strings.HasPrefix(key, "x-") || draftMetaKeySet[key] {
			delete(record, key)
		}
	}

	for key, value := range record {
		if key == "properties" {
			stripPropertiesMap(value)
		} else {
			stripDraftMeta(value)
		}
	}
}

func stripPropertiesMap(value any) {
	if value == nil {
		return
	}
	if arr, ok := value.([]any); ok {
		for _, item := range arr {
			stripDraftMeta(item)
		}
		return
	}
	if m, ok := value.(map[string]any); ok {
		for _, child := range m {
			stripDraftMeta(child)
		}
	}
}

func preserveRequired(obj any) {
	if obj == nil {
		return
	}

	if arr, ok := obj.([]any); ok {
		for _, item := range arr {
			preserveRequired(item)
		}
		return
	}

	record, ok := obj.(map[string]any)
	if !ok {
		return
	}

	if required, ok := record["required"].([]any); ok {
		if props, ok := record["properties"].(map[string]any); ok {
			valid := []any{}
			for _, field := range required {
				if fieldStr, ok := field.(string); ok {
					if _, exists := props[fieldStr]; exists {
						valid = append(valid, field)
					}
				}
			}
			if len(valid) == 0 {
				delete(record, "required")
			} else {
				record["required"] = valid
			}
		}
	}

	for _, value := range record {
		if value != nil {
			preserveRequired(value)
		}
	}
}

func fixToolPairs(messages []any) []any {
	// Remove orphan tool results (tool messages without preceding tool calls)
	seenToolCalls := make(map[string]bool)
	result := []any{}

	for _, msg := range messages {
		if msgMap, ok := msg.(map[string]any); ok {
			role := ""
			if r, ok := msgMap["role"].(string); ok {
				role = r
			}

			if role == "assistant" {
				if toolCalls, ok := msgMap["tool_calls"].([]any); ok {
					for _, tc := range toolCalls {
						if tcMap, ok := tc.(map[string]any); ok {
							if id, ok := tcMap["id"].(string); ok {
								seenToolCalls[id] = true
							}
						}
					}
				}
				result = append(result, msg)
			} else if role == "tool" {
				toolCallID := ""
				if id, ok := msgMap["tool_call_id"].(string); ok {
					toolCallID = id
				}
				if toolCallID != "" && seenToolCalls[toolCallID] {
					result = append(result, msg)
				}
				// Orphan tool result - skip
			} else {
				result = append(result, msg)
			}
		}
	}

	return result
}

// Register the translator
func init() {
	translator.Register(translator.FormatAntigravity, translator.FormatOpenAI, antigravityToOpenAIRequest, nil)
}

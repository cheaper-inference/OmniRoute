package request

import (
	"encoding/json"
	"fmt"
	"strings"

	"omniroute/internal/translator"
	"omniroute/internal/translator/helpers"
)

// antigravityToOpenAIRequest translates an Antigravity-format request to OpenAI format.
func antigravityToOpenAIRequest(
	model string,
	body map[string]interface{},
	stream bool,
	credentials map[string]interface{},
) (map[string]interface{}, error) {
	// Antigravity body can have the request nested under "request" key
	req := body
	if r, ok := body["request"].(map[string]interface{}); ok {
		req = r
	}

	result := map[string]interface{}{
		"model":    model,
		"messages": []interface{}{},
		"stream":   stream,
	}

	// Generation config
	if genConfig, ok := req["generationConfig"].(map[string]interface{}); ok {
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
		if thinkingConfig, ok := genConfig["thinkingConfig"].(map[string]interface{}); ok {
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
		if sysMap, ok := sysInstr.(map[string]interface{}); ok {
			if parts, ok := sysMap["parts"].([]interface{}); ok {
				texts := []string{}
				for _, part := range parts {
					if partMap, ok := part.(map[string]interface{}); ok {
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
			result["messages"] = append(result["messages"].([]interface{}), map[string]interface{}{
				"role":    "system",
				"content": systemText,
			})
		}
	}

	// Process contents
	if contents, ok := req["contents"].([]interface{}); ok {
		for _, content := range contents {
			if contentMap, ok := content.(map[string]interface{}); ok {
				role := "user"
				if r, ok := contentMap["role"].(string); ok {
					if r == "model" {
						role = "assistant"
					} else if r == "user" {
						role = "user"
					}
				}

				openAIMsg := map[string]interface{}{
					"role": role,
				}

				if parts, ok := contentMap["parts"].([]interface{}); ok {
					textParts := []string{}
					toolCalls := []interface{}{}
					toolResults := []interface{}{}
					reasoningContent := ""

					for _, part := range parts {
						if partMap, ok := part.(map[string]interface{}); ok {
							// Thinking content
							if partMap["thought"] == true {
								if text, ok := partMap["text"].(string); ok {
									reasoningContent += text
								}
								continue
							}

							// Text with thoughtSignature = regular text after thinking
							if _, hasThoughtSig := partMap["thoughtSignature"]; hasThoughtSig {
								if text, ok := partMap["text"].(string); ok && text != "" {
									textParts = append(textParts, text)
								}
								continue
							}

							// Regular text
							if text, ok := partMap["text"].(string); ok && text != "" {
								textParts = append(textParts, text)
							}

							// Inline data (images)
							if inlineData, ok := partMap["inlineData"].(map[string]interface{}); ok {
								mediaType := ""
								if mt, ok := inlineData["mimeType"].(string); ok {
									mediaType = mt
								}
								textParts = append(textParts, "[Image: "+mediaType+"]")
								// Note: OpenAI format would need image_url, but we're keeping as text for simplicity
							}

							// Function call
							if funcCall, ok := partMap["functionCall"].(map[string]interface{}); ok {
								name := ""
								if n, ok := funcCall["name"].(string); ok {
									name = n
								}
								args := funcCall["args"]
								argsStr := ""
								if m, ok := args.(map[string]interface{}); ok {
									argsBytes, _ := json.Marshal(m)
									argsStr = string(argsBytes)
								} else if s, ok := args.(string); ok {
									argsStr = s
								}
								toolCalls = append(toolCalls, map[string]interface{}{
									"id":   helpers.FallbackToolCallID(),
									"type": "function",
									"function": map[string]interface{}{
										"name":      name,
										"arguments": argsStr,
									},
								})
							}

							// Function response
							if funcResp, ok := partMap["functionResponse"].(map[string]interface{}); ok {
								resp := funcResp["response"]
								resultData := map[string]interface{}{}
								if m, ok := resp.(map[string]interface{}); ok {
									if result, ok := m["result"]; ok {
										resultData = map[string]interface{}{"result": result}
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
								toolResults = append(toolResults, map[string]interface{}{
									"role":         "tool",
									"tool_call_id": helpers.FallbackToolCallID(),
									"content":      resultStr,
								})
							}
						}
					}

					// Emit tool results first, then assistant message
					if len(toolResults) > 0 {
						for _, tr := range toolResults {
							result["messages"] = append(result["messages"].([]interface{}), tr)
						}
					}

					if len(textParts) > 0 || len(toolCalls) > 0 || reasoningContent != "" {
						if len(textParts) == 1 {
							openAIMsg["content"] = textParts[0]
						} else if len(textParts) > 1 {
							openAIMsg["content"] = textParts
						}
						if reasoningContent != "" {
							openAIMsg["reasoning_content"] = reasoningContent
						}
						if len(toolCalls) > 0 {
							openAIMsg["tool_calls"] = toolCalls
						}
						result["messages"] = append(result["messages"].([]interface{}), openAIMsg)
					} else if len(toolResults) == 0 {
						// No content at all
						openAIMsg["content"] = ""
						result["messages"] = append(result["messages"].([]interface{}), openAIMsg)
					}
				}
			}
		}
	}

	// Tools
	if tools, ok := req["tools"].([]interface{}); ok && len(tools) > 0 {
		openAITools := []interface{}{}
		for _, tool := range tools {
			if toolMap, ok := tool.(map[string]interface{}); ok {
				if funcDecls, ok := toolMap["functionDeclarations"].([]interface{}); ok {
					for _, decl := range funcDecls {
						if declMap, ok := decl.(map[string]interface{}); ok {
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
								parameters = map[string]interface{}{"type": "object", "properties": map[string]interface{}{}}
							}
							// Clean schema for Antigravity
							cleanParams := cleanSchemaPreservingRequired(parameters)
							openAITools = append(openAITools, map[string]interface{}{
								"type": "function",
								"function": map[string]interface{}{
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
	if messages, ok := result["messages"].([]interface{}); ok {
		result["messages"] = fixToolPairs(messages)
	}

	return result, nil
}

func cleanSchemaPreservingRequired(schema interface{}) interface{} {
	if schema == nil {
		return schema
	}

	// Deep copy
	schemaBytes, _ := json.Marshal(schema)
	var normalized interface{}
	json.Unmarshal(schemaBytes, &normalized)

	normalizeSchema(normalized)
	stripDraftMeta(normalized)
	preserveRequired(normalized)
	return normalized
}

func normalizeSchema(obj interface{}) {
	if obj == nil {
		return
	}

	if arr, ok := obj.([]interface{}); ok {
		for _, child := range arr {
			normalizeSchema(child)
		}
		return
	}

	record, ok := obj.(map[string]interface{})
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
		if m, ok := record[key].(map[string]interface{}); ok {
			for _, child := range m {
				normalizeSchema(child)
			}
		}
	}
}

const (
	draftMetaKeys = "$schema,$defs,definitions,$ref,$comment,const,additionalProperties,propertyNames,patternProperties,title"
)

func stripDraftMeta(obj interface{}) {
	if obj == nil {
		return
	}

	if arr, ok := obj.([]interface{}); ok {
		for _, item := range arr {
			stripDraftMeta(item)
		}
		return
	}

	record, ok := obj.(map[string]interface{})
	if !ok {
		return
	}

	// Remove draft meta keys and x-* keys
	for key := range record {
		if strings.HasPrefix(key, "x-") || strings.Contains(draftMetaKeys, key) {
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

func stripPropertiesMap(value interface{}) {
	if value == nil {
		return
	}
	if arr, ok := value.([]interface{}); ok {
		for _, item := range arr {
			stripDraftMeta(item)
		}
		return
	}
	if m, ok := value.(map[string]interface{}); ok {
		for _, child := range m {
			stripDraftMeta(child)
		}
	}
}

func preserveRequired(obj interface{}) {
	if obj == nil {
		return
	}

	if arr, ok := obj.([]interface{}); ok {
		for _, item := range arr {
			preserveRequired(item)
		}
		return
	}

	record, ok := obj.(map[string]interface{})
	if !ok {
		return
	}

	if required, ok := record["required"].([]interface{}); ok {
		if props, ok := record["properties"].(map[string]interface{}); ok {
			valid := []interface{}{}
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

func fixToolPairs(messages []interface{}) []interface{} {
	// Remove orphan tool results (tool messages without preceding tool calls)
	seenToolCalls := make(map[string]bool)
	result := []interface{}{}

	for _, msg := range messages {
		if msgMap, ok := msg.(map[string]interface{}); ok {
			role := ""
			if r, ok := msgMap["role"].(string); ok {
				role = r
			}

			if role == "assistant" {
				if toolCalls, ok := msgMap["tool_calls"].([]interface{}); ok {
					for _, tc := range toolCalls {
						if tcMap, ok := tc.(map[string]interface{}); ok {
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

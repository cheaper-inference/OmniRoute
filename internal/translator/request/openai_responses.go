package request

import (
	"encoding/json"
	"maps"
	"strings"

	"omniroute/internal/translator"
	"omniroute/internal/translator/helpers"
)

// openaiToResponsesRequest translates an OpenAI Chat Completions request to OpenAI Responses API format.
func openaiToResponsesRequest(
	model string,
	body map[string]any,
	stream bool,
	credentials map[string]any,
) (map[string]any, error) {
	result := map[string]any{
		"model":  model,
		"input":  []any{},
		"stream": stream,
		"store":  false,
	}

	// Temperature
	if temp, ok := body["temperature"]; ok {
		result["temperature"] = temp
	}

	// Top p
	if topP, ok := body["top_p"]; ok {
		result["top_p"] = topP
	}

	// Max tokens -> max_output_tokens
	if maxTokens, ok := body["max_tokens"]; ok {
		result["max_output_tokens"] = maxTokens
	}

	// Stop sequences
	if stop, ok := body["stop"]; ok {
		if arr, ok := stop.([]any); ok {
			stops := []string{}
			for _, s := range arr {
				if str, ok := s.(string); ok {
					stops = append(stops, str)
				}
			}
			result["stop"] = stops
		} else if s, ok := stop.(string); ok {
			result["stop"] = []string{s}
		}
	}

	// System/instructions
	instructions := ""
	if sys, ok := body["system"]; ok {
		if sysArr, ok := sys.([]any); ok {
			texts := []string{}
			for _, block := range sysArr {
				if blockMap, ok := block.(map[string]any); ok {
					if blockMap["type"] == "text" {
						if text, ok := blockMap["text"].(string); ok {
							texts = append(texts, text)
						}
					}
				}
			}
			instructions = strings.Join(texts, "\n")
		} else if sysStr, ok := sys.(string); ok {
			instructions = sysStr
		}
	}

	// Also check messages for system/developer role
	if msgs, ok := body["messages"].([]any); ok {
		for _, msg := range msgs {
			if msgMap, ok := msg.(map[string]any); ok {
				role := ""
				if r, ok := msgMap["role"].(string); ok {
					role = r
				}
				if role == "system" || role == "developer" {
					text := normalizeContentToString(msgMap["content"])
					if text != "" {
						if instructions != "" {
							instructions += "\n"
						}
						instructions += text
					}
				}
			}
		}
	}

	if instructions != "" {
		result["instructions"] = instructions
	}

	// Process messages
	if msgs, ok := body["messages"].([]any); ok {
		for _, msg := range msgs {
			if msgMap, ok := msg.(map[string]any); ok {
				role := ""
				if r, ok := msgMap["role"].(string); ok {
					role = r
				}

				if role == "system" || role == "developer" {
					continue // Already handled
				}

				content := msgMap["content"]

				// Handle assistant messages with null content but tool_calls
				if content == nil && role == "assistant" {
					if toolCallsArr, ok := msgMap["tool_calls"].([]any); ok {
						for _, tc := range toolCallsArr {
							if tcMap, ok := tc.(map[string]any); ok {
								if tcMap["type"] == "function" {
									fn := tcMap["function"]
									if fnMap, ok := fn.(map[string]any); ok {
										name := ""
										if n, ok := fnMap["name"].(string); ok {
											name = strings.TrimSpace(n)
										}
										if name == "" {
											continue
										}
										args := fnMap["arguments"]
										argsStr := ""
										if s, ok := args.(string); ok {
											argsStr = s
										} else {
											argsBytes, _ := json.Marshal(args)
											argsStr = string(argsBytes)
										}
										id := ""
										if i, ok := tcMap["id"].(string); ok {
											id = i
										}
										result["input"] = append(result["input"].([]any), map[string]any{
											"type":      "function_call",
											"call_id":   id,
											"name":      name,
											"arguments": argsStr,
											"status":    "completed",
										})
									}
								}
							}
						}
					}
					continue
				}

				if content == nil {
					continue
				}

				if s, ok := content.(string); ok {
					if s != "" {
						if role == "user" {
							result["input"] = append(result["input"].([]any), map[string]any{
								"type": "message",
								"role": "user",
								"content": []any{
									map[string]any{
										"type": "input_text",
										"text": s,
									},
								},
								"status": "completed",
							})
						} else if role == "assistant" {
							result["input"] = append(result["input"].([]any), map[string]any{
								"type": "message",
								"role": "assistant",
								"content": []any{
									map[string]any{
										"type": "output_text",
										"text": s,
									},
								},
								"status": "completed",
							})
						} else if role == "tool" {
							toolCallID := ""
							if id, ok := msgMap["tool_call_id"].(string); ok {
								toolCallID = id
							}
							result["input"] = append(result["input"].([]any), map[string]any{
								"type":    "function_call_output",
								"call_id": toolCallID,
								"output":  s,
								"status":  "completed",
							})
						}
					}
				} else if arr, ok := content.([]any); ok {
					if role == "user" {
						inputParts := []any{}
						for _, part := range arr {
							if partMap, ok := part.(map[string]any); ok {
								partType := ""
								if t, ok := partMap["type"].(string); ok {
									partType = t
								}
								if partType == "text" {
									if text, ok := partMap["text"].(string); ok && text != "" {
										inputParts = append(inputParts, map[string]any{
											"type": "input_text",
											"text": text,
										})
									}
								} else if partType == "image_url" {
									imageURL := ""
									if iu, ok := partMap["image_url"].(map[string]any); ok {
										if url, ok := iu["url"].(string); ok {
											imageURL = url
										}
									}
									if imageURL != "" {
										inputParts = append(inputParts, map[string]any{
											"type":      "input_image",
											"image_url": imageURL,
										})
									}
								} else if partType == "file" {
									// File handling
									fileData := partMap["file"]
									if fileMap, ok := fileData.(map[string]any); ok {
										fileDataStr := ""
										if fd, ok := fileMap["file_data"].(string); ok {
											fileDataStr = fd
										}
										if fileDataStr != "" {
											inputParts = append(inputParts, map[string]any{
												"type":      "input_file",
												"file_data": fileDataStr,
												"filename":  fileMap["filename"],
											})
										}
									}
								}
							}
						}
						if len(inputParts) > 0 {
							result["input"] = append(result["input"].([]any), map[string]any{
								"type":    "message",
								"role":    "user",
								"content": inputParts,
								"status":  "completed",
							})
						}
					} else if role == "assistant" {
						// Assistant with tool calls - in Responses API, each tool call is a separate function_call entry
						hasText := false
						textContent := ""

						for _, part := range arr {
							if partMap, ok := part.(map[string]any); ok {
								partType := ""
								if t, ok := partMap["type"].(string); ok {
									partType = t
								}
								if partType == "text" {
									if text, ok := partMap["text"].(string); ok && text != "" {
										textContent = text
										hasText = true
									}
								}
							}
						}

						// First, add the assistant message with text content if present
						if hasText {
							assistantMsg := map[string]any{
								"type": "message",
								"role": "assistant",
								"content": []any{
									map[string]any{
										"type": "output_text",
										"text": textContent,
									},
								},
								"status": "completed",
							}
							result["input"] = append(result["input"].([]any), assistantMsg)
						}

						// Then, add each tool call as a separate function_call entry
						if toolCallsArr, ok := msgMap["tool_calls"].([]any); ok {
							for _, tc := range toolCallsArr {
								if tcMap, ok := tc.(map[string]any); ok {
									if tcMap["type"] == "function" {
										fn := tcMap["function"]
										if fnMap, ok := fn.(map[string]any); ok {
											name := ""
											if n, ok := fnMap["name"].(string); ok {
												name = n
											}
											args := fnMap["arguments"]
											argsStr := ""
											if s, ok := args.(string); ok {
												argsStr = s
											} else {
												argsBytes, _ := json.Marshal(args)
												argsStr = string(argsBytes)
											}
											id := ""
											if i, ok := tcMap["id"].(string); ok {
												id = i
											}
											result["input"] = append(result["input"].([]any), map[string]any{
												"type":      "function_call",
												"call_id":   id,
												"name":      name,
												"arguments": argsStr,
												"status":    "completed",
											})
										}
									}
								}
							}
						}
					} else if role == "tool" {
						toolCallID := ""
						if id, ok := msgMap["tool_call_id"].(string); ok {
							toolCallID = id
						}
						// Tool result content
						output := ""
						if s, ok := content.(string); ok {
							output = s
						} else if arr, ok := content.([]any); ok {
							texts := []string{}
							for _, c := range arr {
								if cm, ok := c.(map[string]any); ok {
									if cm["type"] == "text" {
										if t, ok := cm["text"].(string); ok {
											texts = append(texts, t)
										}
									}
								}
							}
							output = strings.Join(texts, "\n")
						}
						result["input"] = append(result["input"].([]any), map[string]any{
							"type":    "function_call_output",
							"call_id": toolCallID,
							"output":  output,
							"status":  "completed",
						})
					}
				}
			}
		}
	}

	// Tools
	if tools, ok := body["tools"].([]any); ok && len(tools) > 0 {
		responsesTools := []any{}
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
						parameters := fnMap["parameters"]
						if parameters == nil {
							parameters = map[string]any{"type": "object", "properties": map[string]any{}}
						}
						parameters = injectResponsesToolOmissionSentinels(helpers.CoerceSchemaNumericFields(parameters))
						strict, _ := fnMap["strict"].(bool)
						responsesTools = append(responsesTools, map[string]any{
							"type":        "function",
							"name":        name,
							"description": description,
							"parameters":  parameters,
							"strict":      strict,
						})
					}
				}
			}
		}
		if len(responsesTools) > 0 {
			result["tools"] = responsesTools
		}
	}

	// Tool choice
	if toolChoice, ok := body["tool_choice"]; ok {
		if tcMap, ok := toolChoice.(map[string]any); ok {
			if tcMap["type"] == "function" {
				if fn, ok := tcMap["function"].(map[string]any); ok {
					if name, ok := fn["name"].(string); ok {
						result["tool_choice"] = map[string]any{
							"type": "function",
							"name": name,
						}
					}
				}
			} else if tcMap["type"] == "auto" {
				result["tool_choice"] = "auto"
			} else if tcMap["type"] == "none" {
				result["tool_choice"] = "none"
			} else if tcMap["type"] == "required" {
				result["tool_choice"] = "required"
			}
		} else if tcStr, ok := toolChoice.(string); ok {
			result["tool_choice"] = tcStr
		}
	}

	// Parallel tool calls
	if parallel, ok := body["parallel_tool_calls"]; ok {
		result["parallel_tool_calls"] = parallel
	}

	// Response format
	if rf, ok := body["response_format"]; ok {
		result["response_format"] = rf
	}

	return result, nil
}

func injectResponsesToolOmissionSentinels(value any) any {
	schema, ok := value.(map[string]any)
	if !ok {
		return value
	}
	properties, ok := schema["properties"].(map[string]any)
	if !ok {
		return value
	}

	required := map[string]bool{}
	if fields, ok := schema["required"].([]any); ok {
		for _, field := range fields {
			if name, ok := field.(string); ok {
				required[name] = true
			}
		}
	}

	updatedProperties := make(map[string]any, len(properties))
	changed := false
	for name, value := range properties {
		property, ok := value.(map[string]any)
		if !ok || required[name] {
			updatedProperties[name] = value
			continue
		}
		if _, hasDefault := property["default"]; hasDefault {
			updatedProperties[name] = value
			continue
		}

		updatedProperty := make(map[string]any, len(property)+1)
		maps.Copy(updatedProperty, property)
		if values, isEnum := property["enum"].([]any); isEnum {
			if !containsNull(values) {
				updatedProperty["enum"] = append(append([]any{}, values...), nil)
			}
			updatedProperty["type"] = widenResponsesSchemaType(property["type"])
			updatedProperty["description"] = appendNullOmissionNote(property["description"])
			changed = true
		} else if isOptionalStringSchema(property["type"]) {
			updatedProperty["type"] = widenResponsesSchemaType(property["type"])
			updatedProperty["description"] = appendNullOmissionNote(property["description"])
			changed = true
		}
		updatedProperties[name] = updatedProperty
	}
	if !changed {
		return value
	}

	updatedSchema := make(map[string]any, len(schema))
	maps.Copy(updatedSchema, schema)
	updatedSchema["properties"] = updatedProperties
	return updatedSchema
}

func isOptionalStringSchema(value any) bool {
	if value == "string" {
		return true
	}
	types, ok := value.([]any)
	return ok && len(types) == 1 && types[0] == "string"
}

func widenResponsesSchemaType(value any) any {
	if typeName, ok := value.(string); ok {
		return []any{typeName, "null"}
	}
	types, ok := value.([]any)
	if !ok || containsNull(types) {
		return value
	}
	return append(append([]any{}, types...), "null")
}

func containsNull(values []any) bool {
	for _, value := range values {
		if value == nil || value == "null" {
			return true
		}
	}
	return false
}

func appendNullOmissionNote(value any) string {
	const note = "null = omit this parameter"
	description, _ := value.(string)
	if description == "" {
		return note
	}
	if strings.Contains(description, note) {
		return description
	}
	return description + " (" + note + ")"
}

// Register the translator
func init() {
	translator.Register(translator.FormatOpenAI, translator.FormatOpenAIResponses, openaiToResponsesRequest, nil)
}

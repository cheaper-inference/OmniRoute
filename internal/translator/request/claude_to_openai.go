package request

import (
	"encoding/json"
	"strings"

	"omniroute/internal/translator"
	"omniroute/internal/translator/helpers"
)

// claudeToOpenAIRequest translates a Claude-format request to OpenAI format.
func claudeToOpenAIRequest(
	model string,
	body map[string]interface{},
	stream bool,
	credentials map[string]interface{},
) (map[string]interface{}, error) {
	result := map[string]interface{}{
		"model":    model,
		"messages": []interface{}{},
		"stream":   stream,
	}

	// Max tokens
	if maxTokens, ok := body["max_tokens"].(float64); ok {
		result["max_tokens"] = int(maxTokens)
	} else if maxTokens, ok := body["max_tokens"].(int); ok {
		result["max_tokens"] = maxTokens
	} else {
		result["max_tokens"] = helpers.DefaultMaxTokens
	}

	// Temperature
	if temp, ok := body["temperature"]; ok {
		result["temperature"] = temp
	}

	// Top p
	if topP, ok := body["top_p"]; ok {
		result["top_p"] = topP
	}

	// Stop sequences
	if stopSeq, ok := body["stop_sequences"].([]interface{}); ok {
		stops := []string{}
		for _, s := range stopSeq {
			if str, ok := s.(string); ok {
				stops = append(stops, str)
			}
		}
		if len(stops) == 1 {
			result["stop"] = stops[0]
		} else if len(stops) > 1 {
			result["stop"] = stops
		}
	}

	// System prompt
	systemContent := ""
	if sys, ok := body["system"]; ok {
		if sysArr, ok := sys.([]interface{}); ok {
			texts := []string{}
			for _, block := range sysArr {
				if blockMap, ok := block.(map[string]interface{}); ok {
					if blockMap["type"] == "text" {
						if text, ok := blockMap["text"].(string); ok {
							texts = append(texts, text)
						}
					}
				}
			}
			systemContent = strings.Join(texts, "\n")
		} else if sysStr, ok := sys.(string); ok {
			systemContent = sysStr
		}
	}

	// Process messages
	messages := []interface{}{}
	if msgs, ok := body["messages"].([]interface{}); ok {
		for _, msg := range msgs {
			if msgMap, ok := msg.(map[string]interface{}); ok {
				role := ""
				if r, ok := msgMap["role"].(string); ok {
					role = r
				}

				if role == "user" {
					content := msgMap["content"]
					if content == nil {
						continue
					}
					if s, ok := content.(string); ok {
						if s != "" {
							messages = append(messages, map[string]interface{}{
								"role":    "user",
								"content": s,
							})
						}
					} else if arr, ok := content.([]interface{}); ok {
						// Check if it's a single text block - if so, extract as string for OpenAI
						if len(arr) == 1 {
							if partMap, ok := arr[0].(map[string]interface{}); ok {
								if partMap["type"] == "text" {
									if text, ok := partMap["text"].(string); ok && text != "" {
										messages = append(messages, map[string]interface{}{
											"role":    "user",
											"content": text,
										})
										continue
									}
								}
							}
						}
						openAIContent := []interface{}{}
						for _, part := range arr {
							if partMap, ok := part.(map[string]interface{}); ok {
								partType := ""
								if t, ok := partMap["type"].(string); ok {
									partType = t
								}
								if partType == "text" {
									if text, ok := partMap["text"].(string); ok && text != "" {
										openAIContent = append(openAIContent, map[string]interface{}{
											"type": "text",
											"text": text,
										})
									}
								} else if partType == "tool_result" {
									toolUseID := ""
									if id, ok := partMap["tool_use_id"].(string); ok {
										toolUseID = id
									}
									resultContent := partMap["content"]
									resultText := ""
									if s, ok := resultContent.(string); ok {
										resultText = s
									} else if arr, ok := resultContent.([]interface{}); ok {
										texts := []string{}
										for _, c := range arr {
											if cm, ok := c.(map[string]interface{}); ok {
												if cm["type"] == "text" {
													if t, ok := cm["text"].(string); ok {
														texts = append(texts, t)
													}
												}
											}
										}
										resultText = strings.Join(texts, "\n")
									}
									if resultText != "" {
										openAIContent = append(openAIContent, map[string]interface{}{
											"type":         "tool_result",
											"tool_call_id": toolUseID,
											"content":      resultText,
										})
									}
								} else if partType == "image" {
									if source, ok := partMap["source"].(map[string]interface{}); ok {
										if source["type"] == "base64" {
											mediaType := ""
											if mt, ok := source["media_type"].(string); ok {
												mediaType = mt
											} else {
												mediaType = "image/jpeg"
											}
											data := ""
											if d, ok := source["data"].(string); ok {
												data = d
											}
											openAIContent = append(openAIContent, map[string]interface{}{
												"type": "image_url",
												"image_url": map[string]interface{}{
													"url": "data:" + mediaType + ";base64," + data,
												},
											})
										}
									}
								} else if partType == "document" {
									// Convert document to text description
									if source, ok := partMap["source"].(map[string]interface{}); ok {
										if source["type"] == "base64" {
											openAIContent = append(openAIContent, map[string]interface{}{
												"type": "text",
												"text": "[Document: base64 encoded]",
											})
										} else if source["type"] == "url" {
											if url, ok := source["url"].(string); ok {
												openAIContent = append(openAIContent, map[string]interface{}{
													"type": "text",
													"text": "[Document: " + url + "]",
												})
											}
										}
									}
								}
							}
						}
						if len(openAIContent) > 0 {
							messages = append(messages, map[string]interface{}{
								"role":    "user",
								"content": openAIContent,
							})
						}
					}
				} else if role == "assistant" {
					content := msgMap["content"]
					openAIMsg := map[string]interface{}{
						"role": "assistant",
					}
					toolCalls := []interface{}{}
					hasText := false

					if arr, ok := content.([]interface{}); ok {
						textParts := []string{}
						for _, part := range arr {
							if partMap, ok := part.(map[string]interface{}); ok {
								partType := ""
								if t, ok := partMap["type"].(string); ok {
									partType = t
								}
								if partType == "text" {
									if text, ok := partMap["text"].(string); ok && text != "" {
										textParts = append(textParts, text)
										hasText = true
									}
								} else if partType == "tool_use" {
									name := ""
									if n, ok := partMap["name"].(string); ok {
										name = n
									}
									input := partMap["input"]
									inputStr := ""
									if s, ok := input.(string); ok {
										inputStr = s
									} else {
										inputBytes, _ := json.Marshal(input)
										inputStr = string(inputBytes)
									}
									id := ""
									if i, ok := partMap["id"].(string); ok {
										id = i
									}
									toolCalls = append(toolCalls, map[string]interface{}{
										"id":   id,
										"type": "function",
										"function": map[string]interface{}{
											"name":      name,
											"arguments": inputStr,
										},
									})
								}
							}
						}
						if hasText {
							if len(textParts) == 1 {
								openAIMsg["content"] = textParts[0]
							} else {
								openAIMsg["content"] = textParts
							}
						}
					} else if content != nil {
						if s, ok := content.(string); ok && s != "" {
							openAIMsg["content"] = s
							hasText = true
						}
					}

					if len(toolCalls) > 0 {
						openAIMsg["tool_calls"] = toolCalls
						if !hasText {
							openAIMsg["content"] = nil
						}
					}

					messages = append(messages, openAIMsg)
				}
			}
		}
	}

	// Prepend system message if present
	if systemContent != "" {
		messages = append([]interface{}{map[string]interface{}{
			"role":    "system",
			"content": systemContent,
		}}, messages...)
	}

	result["messages"] = messages

	// Tools
	if tools, ok := body["tools"].([]interface{}); ok && len(tools) > 0 {
		openAITools := []interface{}{}
		for _, tool := range tools {
			if toolMap, ok := tool.(map[string]interface{}); ok {
				name := ""
				if n, ok := toolMap["name"].(string); ok {
					name = n
				}
				description := ""
				if d, ok := toolMap["description"].(string); ok {
					description = d
				}
				inputSchema := toolMap["input_schema"]
				if inputSchema == nil {
					inputSchema = map[string]interface{}{"type": "object", "properties": map[string]interface{}{}}
				}

				openAITools = append(openAITools, map[string]interface{}{
					"type": "function",
					"function": map[string]interface{}{
						"name":        name,
						"description": description,
						"parameters":  inputSchema,
					},
				})
			}
		}
		result["tools"] = openAITools
	}

	// Tool choice
	if toolChoice, ok := body["tool_choice"]; ok {
		if tcMap, ok := toolChoice.(map[string]interface{}); ok {
			if tcMap["type"] == "tool" {
				if name, ok := tcMap["name"].(string); ok {
					result["tool_choice"] = map[string]interface{}{
						"type": "function",
						"function": map[string]interface{}{
							"name": name,
						},
					}
				}
			} else if tcMap["type"] == "any" {
				result["tool_choice"] = "required"
			} else if tcMap["type"] == "auto" {
				result["tool_choice"] = "auto"
			} else if tcMap["type"] == "none" {
				result["tool_choice"] = "none"
			}
		}
	}

	return result, nil
}

// Register the translator
func init() {
	translator.Register(translator.FormatClaude, translator.FormatOpenAI, claudeToOpenAIRequest, nil)
}

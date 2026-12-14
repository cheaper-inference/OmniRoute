package request

import (
	"encoding/json"
	"strings"

	"omniroute/internal/translator"
	"omniroute/internal/translator/helpers"
)

// geminiToOpenAIRequest translates a Gemini-format request to OpenAI format.
func geminiToOpenAIRequest(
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

	// Generation config
	if genConfig, ok := body["generationConfig"].(map[string]interface{}); ok {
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
	}

	// System instruction
	if sysInstr, ok := body["systemInstruction"]; ok {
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
		}
		if systemText != "" {
			result["messages"] = append(result["messages"].([]interface{}), map[string]interface{}{
				"role":    "system",
				"content": systemText,
			})
		}
	}

	// Process contents
	if contents, ok := body["contents"].([]interface{}); ok {
		for _, content := range contents {
			if contentMap, ok := content.(map[string]interface{}); ok {
				role := "user"
				if r, ok := contentMap["role"].(string); ok {
					if r == "model" {
						role = "assistant"
					}
				}

				openAIMsg := map[string]interface{}{
					"role": role,
				}

				if parts, ok := contentMap["parts"].([]interface{}); ok {
					textParts := []string{}
					toolCalls := []interface{}{}

					for _, part := range parts {
						if partMap, ok := part.(map[string]interface{}); ok {
							if text, ok := partMap["text"].(string); ok && text != "" {
								textParts = append(textParts, text)
							} else if inlineData, ok := partMap["inlineData"].(map[string]interface{}); ok {
								mediaType := ""
								if mt, ok := inlineData["mimeType"].(string); ok {
									mediaType = mt
								}
								data := ""
								if d, ok := inlineData["data"].(string); ok {
									data = d
								}
								openAIMsg["content"] = append(openAIMsg["content"].([]interface{}), map[string]interface{}{
									"type": "image_url",
									"image_url": map[string]interface{}{
										"url": "data:" + mediaType + ";base64," + data,
									},
								})
							} else if funcCall, ok := partMap["functionCall"].(map[string]interface{}); ok {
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
							} else if funcResp, ok := partMap["functionResponse"].(map[string]interface{}); ok {
								name := ""
								if n, ok := funcResp["name"].(string); ok {
									name = n
								}
								response := funcResp["response"]
								responseStr := ""
								if m, ok := response.(map[string]interface{}); ok {
									if result, ok := m["result"]; ok {
										responseBytes, _ := json.Marshal(result)
										responseStr = string(responseBytes)
									} else {
										responseBytes, _ := json.Marshal(m)
										responseStr = string(responseBytes)
									}
								} else if s, ok := response.(string); ok {
									responseStr = s
								}
								openAIMsg["content"] = responseStr
								openAIMsg["role"] = "tool"
								openAIMsg["tool_call_id"] = name
							}
						}
					}

					if len(textParts) > 0 {
						if len(textParts) == 1 {
							openAIMsg["content"] = textParts[0]
						} else {
							openAIMsg["content"] = textParts
						}
					}

					if len(toolCalls) > 0 {
						openAIMsg["tool_calls"] = toolCalls
					}

					result["messages"] = append(result["messages"].([]interface{}), openAIMsg)
				}
			}
		}
	}

	// Tools
	if tools, ok := body["tools"].([]interface{}); ok && len(tools) > 0 {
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
							openAITools = append(openAITools, map[string]interface{}{
								"type": "function",
								"function": map[string]interface{}{
									"name":        name,
									"description": description,
									"parameters":  parameters,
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

	// Tool config
	if toolConfig, ok := body["toolConfig"].(map[string]interface{}); ok {
		if funcCallConfig, ok := toolConfig["functionCallingConfig"].(map[string]interface{}); ok {
			mode := ""
			if m, ok := funcCallConfig["mode"].(string); ok {
				mode = m
			}
			if mode == "any" {
				if allowedNames, ok := funcCallConfig["allowedFunctionNames"].([]interface{}); ok && len(allowedNames) > 0 {
					if name, ok := allowedNames[0].(string); ok {
						result["tool_choice"] = map[string]interface{}{
							"type":     "function",
							"function": map[string]interface{}{"name": name},
						}
					}
				} else {
					result["tool_choice"] = "required"
				}
			} else if mode == "none" {
				result["tool_choice"] = "none"
			} else {
				result["tool_choice"] = "auto"
			}
		}
	}

	return result, nil
}

// Register the translator
func init() {
	translator.Register(translator.FormatGemini, translator.FormatOpenAI, geminiToOpenAIRequest, nil)
}

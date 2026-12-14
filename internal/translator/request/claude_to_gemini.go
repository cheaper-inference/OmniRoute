package request

import (
	"strings"

	"omniroute/internal/translator"
	"omniroute/internal/translator/helpers"
)

// claudeToGeminiRequest translates a Claude-format request to Gemini format.
func claudeToGeminiRequest(
	model string,
	body map[string]interface{},
	stream bool,
	credentials map[string]interface{},
) (map[string]interface{}, error) {
	result := map[string]interface{}{
		"model":    model,
		"contents": []interface{}{},
		"stream":   stream,
		"safetySettings": []interface{}{
			map[string]interface{}{"category": "HARM_CATEGORY_HATE_SPEECH", "threshold": "OFF"},
			map[string]interface{}{"category": "HARM_CATEGORY_DANGEROUS_CONTENT", "threshold": "OFF"},
			map[string]interface{}{"category": "HARM_CATEGORY_SEXUALLY_EXPLICIT", "threshold": "OFF"},
			map[string]interface{}{"category": "HARM_CATEGORY_HARASSMENT", "threshold": "OFF"},
		},
	}

	// Max tokens
	if maxTokens, ok := body["max_tokens"]; ok {
		if mt, ok := maxTokens.(float64); ok {
			result["generationConfig"] = map[string]interface{}{"maxOutputTokens": int(mt)}
		} else if mt, ok := maxTokens.(int); ok {
			result["generationConfig"] = map[string]interface{}{"maxOutputTokens": mt}
		}
	}

	// Temperature
	if temp, ok := body["temperature"]; ok {
		if genConfig, ok := result["generationConfig"].(map[string]interface{}); ok {
			genConfig["temperature"] = temp
		} else {
			result["generationConfig"] = map[string]interface{}{"temperature": temp}
		}
	}

	// Top p
	if topP, ok := body["top_p"]; ok {
		if genConfig, ok := result["generationConfig"].(map[string]interface{}); ok {
			genConfig["topP"] = topP
		} else {
			result["generationConfig"] = map[string]interface{}{"topP": topP}
		}
	}

	// System prompt
	if sys, ok := body["system"]; ok {
		systemText := ""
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
			systemText = strings.Join(texts, "\n")
		} else if sysStr, ok := sys.(string); ok {
			systemText = sysStr
		}
		if systemText != "" {
			result["systemInstruction"] = map[string]interface{}{
				"role": "system",
				"parts": []interface{}{
					map[string]interface{}{"text": systemText},
				},
			}
		}
	}

	// Process messages
	if msgs, ok := body["messages"].([]interface{}); ok {
		for _, msg := range msgs {
			if msgMap, ok := msg.(map[string]interface{}); ok {
				role := ""
				if r, ok := msgMap["role"].(string); ok {
					role = r
				}

				geminiRole := "user"
				if role == "assistant" {
					geminiRole = "model"
				}

				content := msgMap["content"]
				parts := []interface{}{}

				if content == nil {
					// Empty content
				} else if s, ok := content.(string); ok {
					if s != "" {
						parts = append(parts, map[string]interface{}{"text": s})
					}
				} else if arr, ok := content.([]interface{}); ok {
					for _, part := range arr {
						if partMap, ok := part.(map[string]interface{}); ok {
							partType := ""
							if t, ok := partMap["type"].(string); ok {
								partType = t
							}
							if partType == "text" {
								if text, ok := partMap["text"].(string); ok && text != "" {
									parts = append(parts, map[string]interface{}{"text": text})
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
										parts = append(parts, map[string]interface{}{
											"inlineData": map[string]interface{}{
												"mimeType": mediaType,
												"data":     data,
											},
										})
									}
								}
							} else if partType == "tool_use" {
								name := ""
								if n, ok := partMap["name"].(string); ok {
									name = n
								}
								input := partMap["input"]
								argsMap := map[string]interface{}{}
								if m, ok := input.(map[string]interface{}); ok {
									argsMap = m
								} else if s, ok := input.(string); ok {
									helpers.SafeParseJSON(s, &argsMap)
								}
								parts = append(parts, map[string]interface{}{
									"functionCall": map[string]interface{}{
										"name": name,
										"args": argsMap,
									},
								})
							} else if partType == "tool_result" {
								toolUseID := ""
								if id, ok := partMap["tool_use_id"].(string); ok {
									toolUseID = id
								}
								resultContent := partMap["content"]
								resultData := map[string]interface{}{}
								if s, ok := resultContent.(string); ok {
									resultData["result"] = s
								} else if m, ok := resultContent.(map[string]interface{}); ok {
									resultData = m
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
									resultData["result"] = strings.Join(texts, "\n")
								}
								parts = append(parts, map[string]interface{}{
									"functionResponse": map[string]interface{}{
										"name":     toolUseID,
										"response": resultData,
									},
								})
							}
						}
					}
				}

				if len(parts) > 0 {
					result["contents"] = append(result["contents"].([]interface{}), map[string]interface{}{
						"role":  geminiRole,
						"parts": parts,
					})
				}
			}
		}
	}

	// Tools
	if tools, ok := body["tools"].([]interface{}); ok && len(tools) > 0 {
		geminiTools := []interface{}{}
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
				geminiTools = append(geminiTools, map[string]interface{}{
					"functionDeclarations": []interface{}{
						map[string]interface{}{
							"name":        name,
							"description": description,
							"parameters":  inputSchema,
						},
					},
				})
			}
		}
		if len(geminiTools) > 0 {
			result["tools"] = geminiTools
		}
	}

	// Tool choice
	if toolChoice, ok := body["tool_choice"]; ok {
		if tcMap, ok := toolChoice.(map[string]interface{}); ok {
			if tcMap["type"] == "tool" {
				if name, ok := tcMap["name"].(string); ok {
					result["toolConfig"] = map[string]interface{}{
						"functionCallingConfig": map[string]interface{}{
							"mode":                 "any",
							"allowedFunctionNames": []string{name},
						},
					}
				}
			} else if tcMap["type"] == "any" {
				result["toolConfig"] = map[string]interface{}{
					"functionCallingConfig": map[string]interface{}{
						"mode": "any",
					},
				}
			} else if tcMap["type"] == "none" {
				result["toolConfig"] = map[string]interface{}{
					"functionCallingConfig": map[string]interface{}{
						"mode": "none",
					},
				}
			} else {
				result["toolConfig"] = map[string]interface{}{
					"functionCallingConfig": map[string]interface{}{
						"mode": "auto",
					},
				}
			}
		}
	}

	return result, nil
}

// Register the translator
func init() {
	translator.Register(translator.FormatClaude, translator.FormatGemini, claudeToGeminiRequest, nil)
}

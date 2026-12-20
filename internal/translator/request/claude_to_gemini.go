package request

import (
	"strings"

	"omniroute/internal/translator"
	"omniroute/internal/translator/helpers"
)

// claudeToGeminiRequest translates a Claude-format request to Gemini format.
func claudeToGeminiRequest(
	model string,
	body map[string]any,
	stream bool,
	credentials map[string]any,
) (map[string]any, error) {
	result := map[string]any{
		"model":    model,
		"contents": []any{},
		"stream":   stream,
		"safetySettings": []any{
			map[string]any{"category": "HARM_CATEGORY_HATE_SPEECH", "threshold": "OFF"},
			map[string]any{"category": "HARM_CATEGORY_DANGEROUS_CONTENT", "threshold": "OFF"},
			map[string]any{"category": "HARM_CATEGORY_SEXUALLY_EXPLICIT", "threshold": "OFF"},
			map[string]any{"category": "HARM_CATEGORY_HARASSMENT", "threshold": "OFF"},
		},
	}

	// Max tokens
	if maxTokens, ok := body["max_tokens"]; ok {
		if mt, ok := maxTokens.(float64); ok {
			result["generationConfig"] = map[string]any{"maxOutputTokens": int(mt)}
		} else if mt, ok := maxTokens.(int); ok {
			result["generationConfig"] = map[string]any{"maxOutputTokens": mt}
		}
	}

	// Temperature
	if temp, ok := body["temperature"]; ok {
		if genConfig, ok := result["generationConfig"].(map[string]any); ok {
			genConfig["temperature"] = temp
		} else {
			result["generationConfig"] = map[string]any{"temperature": temp}
		}
	}

	// Top p
	if topP, ok := body["top_p"]; ok {
		if genConfig, ok := result["generationConfig"].(map[string]any); ok {
			genConfig["topP"] = topP
		} else {
			result["generationConfig"] = map[string]any{"topP": topP}
		}
	}

	// System prompt
	if sys, ok := body["system"]; ok {
		systemText := ""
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
			systemText = strings.Join(texts, "\n")
		} else if sysStr, ok := sys.(string); ok {
			systemText = sysStr
		}
		if systemText != "" {
			result["systemInstruction"] = map[string]any{
				"role": "system",
				"parts": []any{
					map[string]any{"text": systemText},
				},
			}
		}
	}

	// Process messages
	toolUseNames := make(map[string]string)
	if msgs, ok := body["messages"].([]any); ok {
		for _, msg := range msgs {
			if msgMap, ok := msg.(map[string]any); ok {
				role := ""
				if r, ok := msgMap["role"].(string); ok {
					role = r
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
							} else if partType == "image" {
								if source, ok := partMap["source"].(map[string]any); ok {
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
										parts = append(parts, map[string]any{
											"inlineData": map[string]any{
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
								// Record tool_use names by id so tool_result can reuse the function name.
								if id, ok := partMap["id"].(string); ok && id != "" && name != "" {
									toolUseNames[id] = name
								}
								input := partMap["input"]
								argsMap := map[string]any{}
								if m, ok := input.(map[string]any); ok {
									argsMap = m
								} else if s, ok := input.(string); ok {
									helpers.SafeParseJSON(s, &argsMap)
								}
								parts = append(parts, map[string]any{
									"functionCall": map[string]any{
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
								resultData := map[string]any{}
								if s, ok := resultContent.(string); ok {
									resultData["result"] = s
								} else if m, ok := resultContent.(map[string]any); ok {
									resultData = m
								} else if arr, ok := resultContent.([]any); ok {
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
									resultData["result"] = strings.Join(texts, "\n")
								}
								parts = append(parts, map[string]any{
									"functionResponse": map[string]any{
										"name":     resolvedToolName(toolUseNames, toolUseID),
										"response": resultData,
									},
								})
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
			}
		}
	}

	// Tools
	if tools, ok := body["tools"].([]any); ok && len(tools) > 0 {
		geminiTools := []any{}
		for _, tool := range tools {
			if toolMap, ok := tool.(map[string]any); ok {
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
					inputSchema = map[string]any{"type": "object", "properties": map[string]any{}}
				}
				geminiTools = append(geminiTools, map[string]any{
					"functionDeclarations": []any{
						map[string]any{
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
		if tcMap, ok := toolChoice.(map[string]any); ok {
			if tcMap["type"] == "tool" {
				if name, ok := tcMap["name"].(string); ok {
					result["toolConfig"] = map[string]any{
						"functionCallingConfig": map[string]any{
							"mode":                 "any",
							"allowedFunctionNames": []string{name},
						},
					}
				}
			} else if tcMap["type"] == "any" {
				result["toolConfig"] = map[string]any{
					"functionCallingConfig": map[string]any{
						"mode": "any",
					},
				}
			} else if tcMap["type"] == "none" {
				result["toolConfig"] = map[string]any{
					"functionCallingConfig": map[string]any{
						"mode": "none",
					},
				}
			} else {
				result["toolConfig"] = map[string]any{
					"functionCallingConfig": map[string]any{
						"mode": "auto",
					},
				}
			}
		}
	}

	return result, nil
}

// resolvedToolName returns the paired tool_use function name, falling back to the ID when unknown.
func resolvedToolName(toolUseNames map[string]string, toolUseID string) string {
	if name := toolUseNames[toolUseID]; name != "" {
		return name
	}
	return toolUseID
}

// Register the translator
func init() {
	translator.Register(translator.FormatClaude, translator.FormatGemini, claudeToGeminiRequest, nil)
}

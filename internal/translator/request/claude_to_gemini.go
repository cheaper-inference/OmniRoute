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

	// Top k
	if topK, ok := body["top_k"]; ok && topK != nil {
		if genConfig, ok := result["generationConfig"].(map[string]any); ok {
			genConfig["topK"] = topK
		} else {
			result["generationConfig"] = map[string]any{"topK": topK}
		}
	}

	// Stop sequences (matching open-sse/translator/request/claude-to-gemini.ts:265-271)
	rawStop := body["stop_sequences"]
	if rawStop == nil {
		rawStop = body["stop"]
	}
	var stopSequences []string
	switch v := rawStop.(type) {
	case []any:
		for _, item := range v {
			if s, ok := item.(string); ok && s != "" {
				stopSequences = append(stopSequences, s)
			}
		}
	case []string:
		for _, s := range v {
			if s != "" {
				stopSequences = append(stopSequences, s)
			}
		}
	case string:
		if v != "" {
			stopSequences = append(stopSequences, v)
		}
	}
	if len(stopSequences) > 0 {
		if genConfig, ok := result["generationConfig"].(map[string]any); ok {
			genConfig["stopSequences"] = stopSequences
		} else {
			result["generationConfig"] = map[string]any{"stopSequences": stopSequences}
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
								if imgPart := claudeImagePartToGemini(partMap); imgPart != nil {
									parts = append(parts, imgPart)
								}
							} else if partType == "document" {
								if docPart := claudeDocumentPartToGemini(partMap); docPart != nil {
									parts = append(parts, docPart)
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
								fnCallPart := map[string]any{
									"functionCall": map[string]any{
										"name": name,
										"args": argsMap,
									},
								}
								sig, _ := partMap["thoughtSignature"].(string)
								if sig == "" {
									sig, _ = partMap["thought_signature"].(string)
								}
								if sig != "" {
									fnCallPart["thoughtSignature"] = sig
								}
								parts = append(parts, fnCallPart)
							} else if partType == "tool_result" {
								toolUseID := ""
								if id, ok := partMap["tool_use_id"].(string); ok {
									toolUseID = id
								}
								isErr, _ := partMap["is_error"].(bool)
								resultKey := "result"
								if isErr {
									resultKey = "error"
								}
								resultContent := partMap["content"]
								resultData := map[string]any{}
								mediaParts := []any{}
								if s, ok := resultContent.(string); ok {
									resultData[resultKey] = s
								} else if m, ok := resultContent.(map[string]any); ok {
									resultData = m
								} else if arr, ok := resultContent.([]any); ok {
									texts := []string{}
									hasImage := false
									hasDocument := false
									for _, c := range arr {
										cm, ok := c.(map[string]any)
										if !ok {
											continue
										}
										switch cm["type"] {
										case "text":
											if t, ok := cm["text"].(string); ok {
												texts = append(texts, t)
											}
										case "image":
											if imgPart := claudeImagePartToGemini(cm); imgPart != nil {
												mediaParts = append(mediaParts, imgPart)
												hasImage = true
											}
										case "document":
											if docPart := claudeDocumentPartToGemini(cm); docPart != nil {
												if text, isText := docPart["text"].(string); isText && len(docPart) == 1 {
													texts = append(texts, text)
												} else {
													mediaParts = append(mediaParts, docPart)
													hasDocument = true
												}
											}
										}
									}
									if len(texts) > 0 {
										resultData[resultKey] = strings.Join(texts, "\n")
									} else if hasImage {
										resultData[resultKey] = "[tool returned an image; see attached]"
									} else if hasDocument {
										resultData[resultKey] = "[tool returned a document; see attached]"
									} else {
										resultData[resultKey] = ""
									}
								}
								parts = append(parts, map[string]any{
									"functionResponse": map[string]any{
										"name":     resolvedToolName(toolUseNames, toolUseID),
										"response": resultData,
									},
								})
								if len(mediaParts) > 0 {
									parts = append(parts, mediaParts...)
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
			}
		}
	}

	// Tools
	if tools, ok := body["tools"].([]any); ok && len(tools) > 0 {
		schemaBudget := newGeminiSchemaBudget()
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
				rawParams := toGeminiParametersSchema(toolMap["input_schema"])
				cleanedParams, err := cleanGeminiSchema(rawParams, geminiSchemaOptions{
					preserveNullable: false,
					budget:           schemaBudget,
					location:         "tools",
				})
				if err != nil {
					return nil, err
				}
				geminiTools = append(geminiTools, map[string]any{
					"functionDeclarations": []any{
						map[string]any{
							"name":        name,
							"description": description,
							"parameters":  cleanedParams,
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

func claudeImagePartToGemini(block map[string]any) map[string]any {
	source, ok := block["source"].(map[string]any)
	if !ok {
		return nil
	}
	switch source["type"] {
	case "base64":
		mediaType, _ := source["media_type"].(string)
		if mediaType == "" {
			mediaType = "image/jpeg"
		}
		data, _ := source["data"].(string)
		return map[string]any{
			"inlineData": map[string]any{
				"mimeType": mediaType,
				"data":     data,
			},
		}
	case "url":
		if urlStr, ok := source["url"].(string); ok && strings.HasPrefix(strings.ToLower(urlStr), "https://") {
			return map[string]any{
				"fileData": map[string]any{
					"fileUri":  urlStr,
					"mimeType": inferMediaMimeTypeFromURL(urlStr),
				},
			}
		}
	}
	return nil
}

func claudeDocumentPartToGemini(block map[string]any) map[string]any {
	source, ok := block["source"].(map[string]any)
	if !ok {
		return nil
	}
	switch source["type"] {
	case "base64":
		data, _ := source["data"].(string)
		if data == "" {
			return nil
		}
		mediaType, _ := source["media_type"].(string)
		if mediaType == "" {
			mediaType = "application/pdf"
		}
		return map[string]any{
			"inlineData": map[string]any{
				"mimeType": mediaType,
				"data":     data,
			},
		}
	case "url":
		urlStr, _ := source["url"].(string)
		if urlStr == "" || !strings.HasPrefix(strings.ToLower(urlStr), "https://") {
			return nil
		}
		mediaType, _ := source["media_type"].(string)
		if mediaType == "" {
			mediaType = "application/pdf"
		}
		return map[string]any{
			"fileData": map[string]any{
				"fileUri":  urlStr,
				"mimeType": mediaType,
			},
		}
	case "text":
		data, _ := source["data"].(string)
		if data == "" {
			return nil
		}
		return map[string]any{
			"text": data,
		}
	}
	return nil
}

// Register the translator
func init() {
	translator.Register(translator.FormatClaude, translator.FormatGemini, claudeToGeminiRequest, nil)
}

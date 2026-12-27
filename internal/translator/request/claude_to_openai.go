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
	body map[string]any,
	stream bool,
	credentials map[string]any,
) (map[string]any, error) {
	routedProvider, _ := credentials["_provider"].(string)
	preserveDocumentUrls := routedProvider == "cheaperinference" || routedProvider == "cinf"

	result := map[string]any{
		"model":    model,
		"messages": []any{},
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
	if stopSeq, ok := body["stop_sequences"].([]any); ok {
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
			systemContent = strings.Join(texts, "\n")
		} else if sysStr, ok := sys.(string); ok {
			systemContent = sysStr
		}
	}

	// Process messages
	messages := []any{}
	if msgs, ok := body["messages"].([]any); ok {
		for _, msg := range msgs {
			if msgMap, ok := msg.(map[string]any); ok {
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
							messages = append(messages, map[string]any{
								"role":    "user",
								"content": s,
							})
						}
					} else if arr, ok := content.([]any); ok {
						// Check if it's a single text block - if so, extract as string for OpenAI
						if len(arr) == 1 {
							if partMap, ok := arr[0].(map[string]any); ok {
								if partMap["type"] == "text" {
									if text, ok := partMap["text"].(string); ok && text != "" {
										messages = append(messages, map[string]any{
											"role":    "user",
											"content": text,
										})
										continue
									}
								}
							}
						}
						openAIContent := []any{}
						toolMessages := []any{}
						for _, part := range arr {
							if partMap, ok := part.(map[string]any); ok {
								partType := ""
								if t, ok := partMap["type"].(string); ok {
									partType = t
								}
								if partType == "text" {
									if text, ok := partMap["text"].(string); ok && text != "" {
										openAIContent = append(openAIContent, map[string]any{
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
												if imgPart := claudeImageBlockToOpenAI(cm); imgPart != nil {
													openAIContent = append(openAIContent, imgPart)
													hasImage = true
												}
											case "document":
												if docPart := convertClaudeDocumentBlock(cm, preserveDocumentUrls); docPart != nil {
													if docPart["type"] == "text" {
														if t, ok := docPart["text"].(string); ok {
															texts = append(texts, t)
														}
													} else {
														openAIContent = append(openAIContent, docPart)
														hasDocument = true
													}
												}
											}
										}
										if len(texts) > 0 {
											resultText = strings.Join(texts, "\n")
										} else if hasImage {
											resultText = "[tool returned an image; see attached]"
										} else if hasDocument {
											resultText = "[tool returned a document; see attached]"
										} else if len(arr) > 0 {
											if raw, err := json.Marshal(arr); err == nil {
												resultText = string(raw)
											}
										}
									}
									toolMessages = append(toolMessages, map[string]any{
										"role":         "tool",
										"tool_call_id": toolUseID,
										"content":      resultText,
									})
								} else if partType == "image" {
									if imgPart := claudeImageBlockToOpenAI(partMap); imgPart != nil {
										openAIContent = append(openAIContent, imgPart)
									}
								} else if partType == "document" {
									if docPart := convertClaudeDocumentBlock(partMap, preserveDocumentUrls); docPart != nil {
										openAIContent = append(openAIContent, docPart)
									}
								}
							}
						}
						if len(toolMessages) > 0 {
							messages = append(messages, toolMessages...)
						}
						if len(openAIContent) > 0 {
							messages = append(messages, map[string]any{
								"role":    "user",
								"content": openAIContent,
							})
						}
					}
				} else if role == "assistant" {
					content := msgMap["content"]
					openAIMsg := map[string]any{
						"role": "assistant",
					}
					toolCalls := []any{}
					hasText := false

					if arr, ok := content.([]any); ok {
						textParts := []string{}
						for _, part := range arr {
							if partMap, ok := part.(map[string]any); ok {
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
									toolCalls = append(toolCalls, map[string]any{
										"id":   id,
										"type": "function",
										"function": map[string]any{
											"name":      name,
											"arguments": inputStr,
										},
									})
								}
							}
						}
						if hasText {
							openAIMsg["content"] = strings.Join(textParts, "\n")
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
		messages = append([]any{map[string]any{
			"role":    "system",
			"content": systemContent,
		}}, messages...)
	}

	result["messages"] = messages

	// Tools
	if tools, ok := body["tools"].([]any); ok && len(tools) > 0 {
		openAITools := []any{}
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

				openAITools = append(openAITools, map[string]any{
					"type": "function",
					"function": map[string]any{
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
		if tcMap, ok := toolChoice.(map[string]any); ok {
			if tcMap["type"] == "tool" {
				if name, ok := tcMap["name"].(string); ok {
					result["tool_choice"] = map[string]any{
						"type": "function",
						"function": map[string]any{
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

func claudeImageBlockToOpenAI(block map[string]any) map[string]any {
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
			"type": "image_url",
			"image_url": map[string]any{
				"url": "data:" + mediaType + ";base64," + data,
			},
		}
	case "url":
		if urlStr, ok := source["url"].(string); ok && urlStr != "" {
			return map[string]any{
				"type": "image_url",
				"image_url": map[string]any{
					"url": urlStr,
				},
			}
		}
	}
	return nil
}

func convertClaudeDocumentBlock(block map[string]any, preserveDocumentUrls bool) map[string]any {
	source, ok := block["source"].(map[string]any)
	if !ok {
		return nil
	}
	title, _ := block["title"].(string)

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
		file := map[string]any{
			"file_data": "data:" + mediaType + ";base64," + data,
		}
		if title != "" {
			file["filename"] = title
		}
		return map[string]any{
			"type": "file",
			"file": file,
		}
	case "text":
		data, _ := source["data"].(string)
		if data == "" {
			return nil
		}
		text := data
		if title != "" {
			text = "[" + title + "]\n" + data
		}
		return map[string]any{
			"type": "text",
			"text": text,
		}
	case "url":
		urlStr, _ := source["url"].(string)
		if urlStr == "" {
			return nil
		}
		if preserveDocumentUrls {
			filename := "attachment.pdf"
			if title != "" {
				if strings.HasSuffix(strings.ToLower(title), ".pdf") {
					filename = title
				} else {
					filename = title + ".pdf"
				}
			}
			return map[string]any{
				"type": "file",
				"file": map[string]any{
					"file_data": urlStr,
					"filename":  filename,
				},
			}
		}
		label := "[Document]"
		if title != "" {
			label = "[Document: " + title + "]"
		}
		return map[string]any{
			"type": "text",
			"text": label + " " + urlStr,
		}
	}
	return nil
}

// Register the translator
func init() {
	translator.Register(translator.FormatClaude, translator.FormatOpenAI, claudeToOpenAIRequest, nil)
}

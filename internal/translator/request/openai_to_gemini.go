package request

import (
	"encoding/json"
	"maps"
	"net/url"
	"regexp"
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

	toolCallNames := map[string]string{}
	toolResponses := map[string]any{}
	if messages, ok := body["messages"].([]any); ok {
		for _, value := range messages {
			msg, ok := value.(map[string]any)
			if !ok {
				continue
			}
			if msg["role"] == "assistant" {
				if calls, ok := msg["tool_calls"].([]any); ok {
					for _, value := range calls {
						call, ok := value.(map[string]any)
						if !ok || call["type"] != "function" {
							continue
						}
						id, _ := call["id"].(string)
						function, _ := call["function"].(map[string]any)
						name, _ := function["name"].(string)
						if id != "" && name != "" {
							toolCallNames[id] = name
						}
					}
				}
			} else if msg["role"] == "tool" {
				if id, ok := msg["tool_call_id"].(string); ok {
					toolResponses[id] = msg["content"]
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
		for _, msg := range msgs {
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
								imageURL := ""
								if iu, ok := partMap["image_url"].(map[string]any); ok {
									if url, ok := iu["url"].(string); ok {
										imageURL = url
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
											imageURL = "data:" + mediaType + ";base64," + data
										}
									}
								}
								if imageURL != "" {
									if strings.HasPrefix(imageURL, "data:") {
										// Parse data URL
										if idx := strings.Index(imageURL, ";base64,"); idx > 0 {
											mediaType := imageURL[5:idx]
											data := imageURL[idx+8:]
											parts = append(parts, map[string]any{
												"inlineData": map[string]any{
													"mimeType": mediaType,
													"data":     data,
												},
											})
										}
									} else if lowerURL := strings.ToLower(imageURL); strings.HasPrefix(lowerURL, "https://") || strings.HasPrefix(lowerURL, "http://") {
										// Gemini accepts remote HTTP/HTTPS images via fileData with a concrete MIME type.
										parts = append(parts, map[string]any{
											"fileData": map[string]any{
												"fileUri":  imageURL,
												"mimeType": inferMediaMimeTypeFromURL(imageURL),
											},
										})
									}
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
						for _, tc := range toolCalls {
							if tcMap, ok := tc.(map[string]any); ok {
								if tcMap["type"] == "function" {
									fn := tcMap["function"]
									if fnMap, ok := fn.(map[string]any); ok {
										name := ""
										if n, ok := fnMap["name"].(string); ok {
											name = n
										}
										id, _ := tcMap["id"].(string)
										if response, hasResponse := toolResponses[id]; hasResponse && id != "" {
											if responseText, ok := geminiToolResponseText(response); ok {
												toolHistoryParts = append(toolHistoryParts, map[string]any{
													"text": buildGeminiHistoricalToolResultContext(toolCallNames[id], responseText),
												})
											}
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
						parameters := fnMap["parameters"]
						if parameters == nil {
							parameters = map[string]any{"type": "object", "properties": map[string]any{}}
						}
						declarations = append(declarations, map[string]any{
							"name":        name,
							"description": description,
							"parameters":  parameters,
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

	applyGeminiResponseFormat(result, body, model)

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

func applyGeminiResponseFormat(result, body map[string]any, model string) {
	rf, ok := body["response_format"].(map[string]any)
	if !ok {
		return
	}
	rfType, _ := rf["type"].(string)
	if rfType == "" {
		return
	}
	if jsonModeBlockedByFunctionTools(model, result["tools"]) && rfType != "text" {
		return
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
				genCfg["responseSchema"] = cleanGeminiResponseSchema(schemaMap)
			}
		}
	case "json_object":
		genCfg["responseMimeType"] = "application/json"
	case "text":
		genCfg["responseMimeType"] = "text/plain"
	}
}

func cleanGeminiResponseSchema(value any) any {
	switch v := value.(type) {
	case []any:
		out := make([]any, len(v))
		for i, entry := range v {
			out[i] = cleanGeminiResponseSchema(entry)
		}
		return out
	case map[string]any:
		out := make(map[string]any, len(v))
		for k, entry := range v {
			if helpers.GeminiUnsupportedSchemaKeys[k] {
				continue
			}
			if k == "properties" {
				if props, ok := entry.(map[string]any); ok {
					cleanProps := make(map[string]any, len(props))
					for pk, pv := range props {
						cleanProps[pk] = cleanGeminiResponseSchema(pv)
					}
					out[k] = cleanProps
					continue
				}
			}
			out[k] = cleanGeminiResponseSchema(entry)
		}
		return out
	default:
		return value
	}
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

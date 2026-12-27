package request

import (
	"encoding/json"
	"strings"

	"omniroute/internal/translator"
	"omniroute/internal/translator/helpers"
)

type geminiCallIDTracker struct {
	pendingByName map[string][]string
}

func newGeminiCallIDTracker() *geminiCallIDTracker {
	return &geminiCallIDTracker{
		pendingByName: make(map[string][]string),
	}
}

func (t *geminiCallIDTracker) registerCall(name, explicitID string) string {
	id := explicitID
	if id == "" {
		id = helpers.FallbackToolCallID()
	}
	t.pendingByName[name] = append(t.pendingByName[name], id)
	return id
}

func (t *geminiCallIDTracker) resolveResponse(name, explicitID string) string {
	if explicitID != "" {
		if queue := t.pendingByName[name]; len(queue) > 0 {
			for i, qid := range queue {
				if qid == explicitID {
					t.pendingByName[name] = append(queue[:i], queue[i+1:]...)
					break
				}
			}
		}
		return explicitID
	}
	if queue := t.pendingByName[name]; len(queue) > 0 {
		id := queue[0]
		t.pendingByName[name] = queue[1:]
		return id
	}
	return helpers.FallbackToolCallID()
}

// geminiToOpenAIRequest translates a Gemini-format request to OpenAI format.
func geminiToOpenAIRequest(
	model string,
	body map[string]any,
	stream bool,
	credentials map[string]any,
) (map[string]any, error) {
	result := map[string]any{
		"model":    model,
		"messages": []any{},
		"stream":   stream,
	}

	// Generation config
	if genConfig, ok := body["generationConfig"].(map[string]any); ok {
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
	if contents, ok := body["contents"].([]any); ok {
		for _, content := range contents {
			if contentMap, ok := content.(map[string]any); ok {
				role := "user"
				if r, ok := contentMap["role"].(string); ok {
					if r == "model" {
						role = "assistant"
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

					for _, part := range parts {
						if partMap, ok := part.(map[string]any); ok {
							if text, ok := partMap["text"].(string); ok && text != "" {
								textParts = append(textParts, text)
								contentParts = append(contentParts, map[string]any{
									"type": "text",
									"text": text,
								})
							} else if inlineData, ok := partMap["inlineData"].(map[string]any); ok {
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
							} else if funcCall, ok := partMap["functionCall"].(map[string]any); ok {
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
							} else if funcResp, ok := partMap["functionResponse"].(map[string]any); ok {
								name := ""
								if n, ok := funcResp["name"].(string); ok {
									name = n
								}
								explicitID, _ := funcResp["id"].(string)
								callID := callTracker.resolveResponse(name, explicitID)
								response := funcResp["response"]
								responseStr := ""
								if m, ok := response.(map[string]any); ok {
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
								toolResults = append(toolResults, map[string]any{
									"role":         "tool",
									"tool_call_id": callID,
									"content":      responseStr,
								})
							}
						}
					}

					if len(toolResults) > 0 {
						result["messages"] = append(result["messages"].([]any), toolResults...)
					}

					if hasImages || len(textParts) > 0 || len(toolCalls) > 0 {
						if hasImages {
							openAIMsg["content"] = contentParts
						} else if len(textParts) > 0 {
							openAIMsg["content"] = strings.Join(textParts, "\n")
						}
						if len(toolCalls) > 0 {
							openAIMsg["tool_calls"] = toolCalls
						}
						result["messages"] = append(result["messages"].([]any), openAIMsg)
					} else if len(toolResults) == 0 {
						result["messages"] = append(result["messages"].([]any), openAIMsg)
					}
				}
			}
		}
	}

	// Tools
	if tools, ok := body["tools"].([]any); ok && len(tools) > 0 {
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
							openAITools = append(openAITools, map[string]any{
								"type": "function",
								"function": map[string]any{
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
	if toolConfig, ok := body["toolConfig"].(map[string]any); ok {
		if funcCallConfig, ok := toolConfig["functionCallingConfig"].(map[string]any); ok {
			mode := ""
			if m, ok := funcCallConfig["mode"].(string); ok {
				mode = m
			}
			if mode == "any" {
				if allowedNames, ok := funcCallConfig["allowedFunctionNames"].([]any); ok && len(allowedNames) > 0 {
					if name, ok := allowedNames[0].(string); ok {
						result["tool_choice"] = map[string]any{
							"type":     "function",
							"function": map[string]any{"name": name},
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

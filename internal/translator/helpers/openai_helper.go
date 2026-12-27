package helpers

import (
	"maps"
	"slices"
	"strings"
)

// OpenAIHelper provides functions for filtering and normalizing requests to OpenAI format.
// Kept in sync with open-sse/translator/helpers/openaiHelper.ts

// ValidOpenAIContentTypes are the content block types accepted by OpenAI.
var ValidOpenAIContentTypes = []string{
	"text",
	"image_url",
	"image",
	"file_url",
	"file",
	"document",
	"input_audio",
	"audio_url",
}

// ValidOpenAIMessageTypes are the message content types accepted by OpenAI.
var ValidOpenAIMessageTypes = []string{
	"text",
	"image_url",
	"image",
	"file_url",
	"file",
	"document",
	"image",
	"input_audio",
	"audio_url",
	"tool_calls",
	"tool_result",
}

// OpenAIContentPartFields maps content types to their allowed fields.
var OpenAIContentPartFields = map[string][]string{
	"text":        {"text"},
	"image_url":   {"image_url"},
	"image":       {"image", "image_url"},
	"file_url":    {"file_url"},
	"file":        {"file", "file_url", "name", "content", "text"},
	"document":    {"document", "file", "file_url", "name", "content", "text"},
	"input_audio": {"input_audio"},
	"audio_url":   {"audio_url"},
	"video_url":   {"video_url"},
	"fallback":    {},
}

// FilterToOpenAIFormatOptions configures filterToOpenAIFormat behavior.
type FilterToOpenAIFormatOptions struct {
	PreserveCacheControl          bool
	PreservePromptCacheBreakpoint bool
	PreserveVideoUrl              bool
	NormalizeFileUrls             bool
	PreserveReasoningContent      bool
	PreserveDeveloperRole         bool
}

// FilterToOpenAIFormat filters messages to OpenAI standard format.
func FilterToOpenAIFormat(body map[string]any, opts FilterToOpenAIFormatOptions) map[string]any {
	if body == nil {
		return body
	}

	result := make(map[string]any, len(body))
	maps.Copy(result, body)

	messages, ok := result["messages"].([]any)
	if !ok {
		return result
	}

	preserveCacheControl := opts.PreserveCacheControl
	preserveVideoUrl := opts.PreserveVideoUrl
	preservePromptCacheBreakpoint := opts.PreservePromptCacheBreakpoint
	preserveReasoningContent := opts.PreserveReasoningContent
	preserveDeveloperRole := opts.PreserveDeveloperRole
	normalizeFileUrls := opts.NormalizeFileUrls

	filteredMessages := make([]any, 0, len(messages))

	for _, msg := range messages {
		msgMap, ok := msg.(map[string]any)
		if !ok {
			continue
		}

		newMsg := make(map[string]any, len(msgMap))
		maps.Copy(newMsg, msgMap)

		role, _ := newMsg["role"].(string)

		if role == "developer" && !preserveDeveloperRole {
			newMsg["role"] = "system"
			role = "system"
		}

		if role == "tool" {
			if content, ok := newMsg["content"].([]any); ok {
				var hoisted any
				found := false
				newContent := make([]any, 0, len(content))
				for _, block := range content {
					if blockMap, ok := block.(map[string]any); ok {
						if _, hasCacheControl := blockMap["cache_control"]; hasCacheControl {
							found = true
							if hoisted == nil {
								hoisted = blockMap["cache_control"]
							}
							newBlock := make(map[string]any, len(blockMap))
							for k, v := range blockMap {
								if k != "cache_control" {
									newBlock[k] = v
								}
							}
							newContent = append(newContent, newBlock)
							continue
						}
					}
					newContent = append(newContent, block)
				}
				if found {
					newMsg["content"] = newContent
					if preserveCacheControl && newMsg["cache_control"] == nil {
						newMsg["cache_control"] = hoisted
					}
				}
			}
		}

		if role == "assistant" {
			if toolCalls, ok := newMsg["tool_calls"].([]any); ok && len(toolCalls) == 0 {
				delete(newMsg, "tool_calls")
			}
		}

		if role == "assistant" {
			if toolCalls, ok := newMsg["tool_calls"].([]any); ok && len(toolCalls) > 0 {
				if !preserveReasoningContent {
					delete(newMsg, "reasoning_content")
				}
			}
		}

		if content, ok := newMsg["content"].([]any); ok {
			filteredContent := make([]any, 0, len(content))
			var thinkingText string

			for _, block := range content {
				blockMap, ok := block.(map[string]any)
				if !ok {
					continue
				}

				blockType, _ := blockMap["type"].(string)

				if normalizeFileUrls && blockType == "file_url" {
					raw := blockMap["file_url"]
					url := ""
					if s, ok := raw.(string); ok {
						url = s
					} else if m, ok := raw.(map[string]any); ok {
						if u, ok := m["url"].(string); ok {
							url = u
						}
					}
					filteredContent = append(filteredContent, map[string]any{
						"type": "file",
						"file": map[string]any{
							"file_data": url,
							"filename":  getStringOrDefault(blockMap["filename"], "attachment.pdf"),
						},
					})
					continue
				}

				if normalizeFileUrls && blockType == "file" {
					if file, ok := blockMap["file"].(map[string]any); ok {
						if _, hasFileData := file["file_data"]; !hasFileData {
							if fileUrl, ok := file["file_url"].(string); ok {
								newFile := make(map[string]any, len(file))
								maps.Copy(newFile, file)
								newFile["file_data"] = fileUrl
								filteredContent = append(filteredContent, map[string]any{
									"type": "file",
									"file": newFile,
								})
								continue
							}
						}
					}
				}

				if preserveVideoUrl && blockType == "input_video" {
					raw := blockMap["video_url"]
					if raw == nil {
						raw = blockMap["input_video"]
					}
					if raw == nil {
						raw = blockMap["url"]
					}
					url := ""
					if s, ok := raw.(string); ok {
						url = s
					} else if m, ok := raw.(map[string]any); ok {
						if u, ok := m["url"].(string); ok {
							url = u
						}
					}
					filteredContent = append(filteredContent, map[string]any{
						"type":      "video_url",
						"video_url": map[string]any{"url": url},
					})
					continue
				}

				if blockType == "thinking" {
					if thinking, ok := blockMap["thinking"].(string); ok {
						thinkingText = thinking
					} else if text, ok := blockMap["text"].(string); ok {
						thinkingText = text
					}
					continue
				}

				if blockType == "redacted_thinking" {
					continue
				}

				isValidType := slices.Contains(ValidOpenAIContentTypes, blockType)
				if preserveVideoUrl && blockType == "video_url" {
					isValidType = true
				}

				if isValidType {
					allowedFields := OpenAIContentPartFields[blockType]
					if allowedFields == nil {
						allowedFields = OpenAIContentPartFields["fallback"]
					}

					cacheControl := blockMap["cache_control"]
					cleanBlock := map[string]any{"type": blockType}

					if preserveCacheControl && cacheControl != nil {
						cleanBlock["cache_control"] = cacheControl
					}
					if preservePromptCacheBreakpoint {
						if bp, ok := blockMap["prompt_cache_breakpoint"]; ok {
							cleanBlock["prompt_cache_breakpoint"] = bp
						}
					}

					for _, field := range allowedFields {
						if v, ok := blockMap[field]; ok {
							cleanBlock[field] = v
						}
					}

					if blockType == "text" {
						if text, ok := cleanBlock["text"].(string); ok && text == "" {
							continue
						}
					}

					if blockType == "file" || blockType == "document" {
						fileData := cleanBlock["file_url"]
						if fileData == nil {
							fileData = cleanBlock["file"]
						}
						if fileData == nil {
							fileData = cleanBlock["document"]
						}
						if fileMap, ok := fileData.(map[string]any); ok {
							if _, hasURL := fileMap["url"]; !hasURL {
								if _, hasData := fileMap["data"]; !hasData {
									file := fileMap
									fileContent := ""
									if c, ok := file["content"].(string); ok {
										fileContent = c
									} else if t, ok := file["text"].(string); ok {
										fileContent = t
									} else if c, ok := blockMap["content"].(string); ok {
										fileContent = c
									} else if t, ok := blockMap["text"].(string); ok {
										fileContent = t
									}
									fileName := "attachment"
									if n, ok := file["name"].(string); ok {
										fileName = n
									} else if n, ok := blockMap["name"].(string); ok {
										fileName = n
									}
									if fileContent != "" {
										filteredContent = append(filteredContent, map[string]any{
											"type": "text",
											"text": "[" + fileName + "]\n" + fileContent,
										})
										continue
									}
								}
							}
						}
					}

					filteredContent = append(filteredContent, cleanBlock)
				} else if blockType == "tool_use" {
					continue
				} else if blockType == "tool_result" {
					resultContent := blockMap["content"]
					if resultContent == nil {
						resultContent = blockMap["text"]
					}
					if resultContent == nil {
						resultContent = blockMap["output"]
					}

					resultText := ""
					if s, ok := resultContent.(string); ok {
						resultText = s
					} else if arr, ok := resultContent.([]any); ok {
						var texts []string
						for _, c := range arr {
							if cm, ok := c.(map[string]any); ok {
								if t, ok := cm["text"].(string); ok {
									texts = append(texts, t)
								}
							}
						}
						resultText = strings.Join(texts, "\n")
					} else {
						resultText = toJSON(resultContent)
					}

					if resultText != "" {
						toolUseID := "unknown"
						if id, ok := blockMap["tool_use_id"].(string); ok {
							toolUseID = id
						} else if id, ok := blockMap["id"].(string); ok {
							toolUseID = id
						}
						filteredContent = append(filteredContent, map[string]any{
							"type": "text",
							"text": "[Tool Result: " + toolUseID + "]\n" + resultText,
						})
					}
				}
			}

			if len(filteredContent) == 0 {
				filteredContent = append(filteredContent, map[string]any{
					"type": "text",
					"text": "",
				})
			}

			newMsg["content"] = filteredContent

			if thinkingText != "" && role == "assistant" {
				toolCalls, _ := newMsg["tool_calls"].([]any)
				if len(toolCalls) == 0 || preserveReasoningContent {
					newMsg["reasoning_content"] = thinkingText
				}
			}
		}

		shouldKeep := true
		if role != "tool" {
			if role == "assistant" {
				if toolCalls, ok := newMsg["tool_calls"].([]any); ok && len(toolCalls) > 0 {
					shouldKeep = true
				} else if partial, ok := newMsg["partial"].(bool); ok && partial {
					shouldKeep = true
				} else if content, ok := newMsg["content"].(string); ok && strings.TrimSpace(content) == "" {
					shouldKeep = false
				} else if contentArr, ok := newMsg["content"].([]any); ok {
					hasContent := false
					for _, c := range contentArr {
						if cm, ok := c.(map[string]any); ok {
							if t, ok := cm["type"].(string); ok {
								if t == "text" {
									if text, ok := cm["text"].(string); ok && strings.TrimSpace(text) != "" {
										hasContent = true
										break
									}
								} else {
									hasContent = true
									break
								}
							}
						}
					}
					shouldKeep = hasContent
				}
			}
		}
		if shouldKeep {
			filteredMessages = append(filteredMessages, newMsg)
		}
	}

	result["messages"] = filteredMessages

	if tools, ok := result["tools"].([]any); ok && len(tools) == 0 {
		delete(result, "tools")
	}

	delete(result, "metadata")
	delete(result, "anthropic_version")
	delete(result, "client_metadata")
	delete(result, "effort")

	if maxOutputTokens, ok := result["max_output_tokens"]; ok {
		if _, hasMaxTokens := result["max_tokens"]; !hasMaxTokens {
			result["max_tokens"] = maxOutputTokens
		}
		delete(result, "max_output_tokens")
	}

	if tools, ok := result["tools"].([]any); ok && len(tools) > 0 {
		newTools := make([]any, 0, len(tools))
		for _, tool := range tools {
			toolMap, ok := tool.(map[string]any)
			if !ok {
				newTools = append(newTools, tool)
				continue
			}

			if toolMap["type"] == "function" && toolMap["function"] != nil {
				newTools = append(newTools, tool)
				continue
			}

			if name, ok := toolMap["name"].(string); ok && (toolMap["input_schema"] != nil || toolMap["description"] != nil) {
				newTools = append(newTools, map[string]any{
					"type": "function",
					"function": map[string]any{
						"name":        name,
						"description": toString(toolMap["description"]),
						"parameters":  getOrDefaultMap(toolMap["input_schema"], map[string]any{"type": "object", "properties": map[string]any{}}),
					},
				})
				continue
			}

			if decls, ok := toolMap["functionDeclarations"].([]any); ok {
				for _, decl := range decls {
					if declMap, ok := decl.(map[string]any); ok {
						newTools = append(newTools, map[string]any{
							"type": "function",
							"function": map[string]any{
								"name":        getStringOrDefault(declMap["name"], ""),
								"description": toString(declMap["description"]),
								"parameters":  getOrDefaultMap(declMap["parameters"], map[string]any{"type": "object", "properties": map[string]any{}}),
							},
						})
					}
				}
				continue
			}

			newTools = append(newTools, tool)
		}
		result["tools"] = newTools
	}

	if toolChoice, ok := result["tool_choice"].(map[string]any); ok {
		if choiceType, ok := toolChoice["type"].(string); ok {
			if choiceType == "auto" {
				result["tool_choice"] = "auto"
			} else if choiceType == "any" {
				result["tool_choice"] = "required"
			} else if choiceType == "tool" {
				if name, ok := toolChoice["name"].(string); ok {
					result["tool_choice"] = map[string]any{
						"type":     "function",
						"function": map[string]any{"name": name},
					}
				}
			}
		}
	}

	return result
}

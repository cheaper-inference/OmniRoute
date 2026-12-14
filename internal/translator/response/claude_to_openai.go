package response

import (
	"fmt"
	"strconv"
	"strings"

	"omniroute/internal/translator"
	"omniroute/internal/translator/helpers"
	"omniroute/internal/translator/response/shared"
)

// claudeToOpenAIState holds per-request state for claude-to-openai translation.
type claudeToOpenAIState struct {
	MessageID             string
	Model                 string
	ToolCallIndex         int
	ToolCalls             map[int]map[string]interface{}
	ClaudeThinkingBlocks  map[int]map[string]string
	ClaudeThinkingFlushed bool
	InThinkingBlock       bool
	CurrentBlockIndex     int
	TextBlockStarted      bool
	ThinkingBlockStarted  bool
	PendingThinkClose     bool
	SuppressThinkClose    bool
	FinishReason          string
	FinishReasonSent      bool
	Usage                 map[string]interface{}
	Provider              string
	ConnectionID          string
	ThinkState            *helpers.ThinkTagState
	ToolNameMap           map[string]string
}

// newClaudeToOpenAIState creates a new state for claude-to-openai translation.
func newClaudeToOpenAIState() *claudeToOpenAIState {
	return &claudeToOpenAIState{
		ToolCalls:            make(map[int]map[string]interface{}),
		ClaudeThinkingBlocks: make(map[int]map[string]string),
		ToolNameMap:          make(map[string]string),
	}
}

// claudeToOpenAICreateChunk creates an OpenAI-format chunk.
func claudeToOpenAICreateChunk(state *claudeToOpenAIState, delta map[string]interface{}, finishReason *string) map[string]interface{} {
	msgID := state.MessageID
	if msgID == "" {
		msgID = "null"
	}
	chunk := map[string]interface{}{
		"id":      "chatcmpl-" + msgID,
		"object":  "chat.completion.chunk",
		"created": helpers.CurrentUnixTimestamp(),
		"model":   state.Model,
		"choices": []interface{}{
			map[string]interface{}{
				"index": 0,
				"delta": delta,
			},
		},
	}
	if finishReason != nil {
		chunk["choices"].([]interface{})[0].(map[string]interface{})["finish_reason"] = *finishReason
	} else {
		chunk["choices"].([]interface{})[0].(map[string]interface{})["finish_reason"] = nil
	}
	return chunk
}

// claudeToOpenAIResponse translates a Claude response chunk to OpenAI format.
func claudeToOpenAIResponse(chunk map[string]interface{}, stateMap map[string]interface{}) (map[string]interface{}, error) {
	results, err := claudeToOpenAIResponseEvents(chunk, stateMap)
	if err != nil || len(results) == 0 {
		return nil, err
	}
	return results[0], nil
}

func claudeToOpenAIResponseEvents(chunk map[string]interface{}, stateMap map[string]interface{}) ([]map[string]interface{}, error) {
	if chunk == nil {
		return nil, nil
	}
	if stateMap == nil {
		stateMap = make(map[string]interface{})
	}

	state := claudeToOpenAIStateFromMap(stateMap)
	if state == nil {
		state = newClaudeToOpenAIState()
	}
	defer func() {
		for key, value := range claudeToOpenAIStateToMap(state) {
			stateMap[key] = value
		}
	}()

	results := []map[string]interface{}{}
	eventType, _ := chunk["type"].(string)

	switch eventType {
	case "message_start":
		message, ok := chunk["message"].(map[string]interface{})
		if !ok {
			return nil, fmt.Errorf("Claude message_start event requires a message object")
		}
		state.MessageID = shared.GetString(message, "id", "msg_"+helpers.CurrentTimestampString())
		state.Model = shared.GetString(message, "model", "")
		state.ToolCallIndex = 0
		state.ClaudeThinkingBlocks = make(map[int]map[string]string)
		state.ClaudeThinkingFlushed = false
		state.ThinkState = helpers.InitThinkState(true, state.Provider, state.Model)

		usage := message["usage"]
		if usage != nil {
			if usageMap, ok := usage.(map[string]interface{}); ok {
				inputTokens := shared.GetInt(usageMap, "input_tokens", 0)
				outputTokens := shared.GetInt(usageMap, "output_tokens", 0)
				cacheRead := shared.GetInt(usageMap, "cache_read_input_tokens", 0)
				cacheCreation := shared.GetInt(usageMap, "cache_creation_input_tokens", 0)
				if inputTokens > 0 || outputTokens > 0 || cacheRead > 0 || cacheCreation > 0 {
					billableInputTokens := inputTokens + cacheRead
					state.Usage = helpers.MergeCacheCreationFields(state.Usage, usageMap)
					state.Usage["prompt_tokens"] = billableInputTokens
					state.Usage["completion_tokens"] = outputTokens
					state.Usage["input_tokens"] = billableInputTokens
					state.Usage["output_tokens"] = outputTokens
					if cacheRead > 0 {
						state.Usage["cache_read_input_tokens"] = cacheRead
					}
					if cacheCreation > 0 {
						state.Usage["cache_creation_input_tokens"] = cacheCreation
					}
				}
			}
		}
		if state.MessageID == "" {
			state.MessageID = "null"
		}
		results = append(results, claudeToOpenAICreateChunk(state, map[string]interface{}{"role": "assistant"}, nil))

	case "content_block_start":
		block, ok := chunk["content_block"].(map[string]interface{})
		if !ok {
			return nil, fmt.Errorf("Claude content_block_start event requires a content_block object")
		}
		blockType := getString(block, "type", "")
		index := getInt(chunk, "index", 0)

		if blockType == "text" {
			state.TextBlockStarted = true
		} else if blockType == "thinking" {
			state.ClaudeThinkingBlocks[index] = map[string]string{
				"type":      "thinking",
				"thinking":  getString(block, "thinking", ""),
				"signature": getString(block, "signature", ""),
			}
			state.InThinkingBlock = true
			state.CurrentBlockIndex = index
			results = append(results, claudeToOpenAICreateChunk(state, map[string]interface{}{"reasoning_content": ""}, nil))
		} else if blockType == "redacted_thinking" {
			state.ClaudeThinkingBlocks[index] = map[string]string{
				"type": "redacted_thinking",
				"data": getString(block, "data", ""),
			}
		} else if blockType == "tool_use" {
			toolCallIndex := state.ToolCallIndex
			state.ToolCallIndex++
			toolName := getString(block, "name", "")
			if mappedName, ok := state.ToolNameMap[toolName]; ok {
				toolName = mappedName
			}
			toolCall := map[string]interface{}{
				"index": toolCallIndex,
				"id":    getString(block, "id", ""),
				"type":  "function",
				"function": map[string]interface{}{
					"name":      toolName,
					"arguments": "",
				},
			}
			state.ToolCalls[index] = toolCall
			results = append(results, claudeToOpenAICreateChunk(state, map[string]interface{}{
				"tool_calls": []interface{}{toolCall},
			}, nil))
		}

	case "content_block_delta":
		delta, ok := chunk["delta"].(map[string]interface{})
		if !ok {
			return nil, fmt.Errorf("Claude content_block_delta event requires a delta object")
		}
		deltaType := getString(delta, "type", "")
		index := getInt(chunk, "index", 0)

		if deltaType == "text_delta" {
			text := getString(delta, "text", "")
			if text != "" {
				if state.PendingThinkClose {
					if !state.SuppressThinkClose {
						results = append(results, claudeToOpenAICreateChunk(state, map[string]interface{}{"content": "</think>"}, nil))
					}
					state.PendingThinkClose = false
				}

				textDelta := map[string]interface{}{"content": text}
				if state.ThinkState != nil {
					result := helpers.ProcessStreamingThinkDelta(text, state.ThinkState)
					if result.ReasoningDelta != "" {
						textDelta["reasoning_content"] = result.ReasoningDelta
					}
					if result.ContentDelta != "" {
						textDelta["content"] = result.ContentDelta
					}
				}
				if reasoning, ok := textDelta["reasoning_content"].(string); ok && reasoning != "" {
					results = append(results, claudeToOpenAICreateChunk(state, map[string]interface{}{"reasoning_content": reasoning}, nil))
				}
				if content, ok := textDelta["content"].(string); ok && content != "" {
					results = append(results, claudeToOpenAICreateChunk(state, map[string]interface{}{"content": content}, nil))
				}
			}
		} else if deltaType == "thinking_delta" {
			thinking := getString(delta, "thinking", "")
			if thinking != "" {
				if tracked, ok := state.ClaudeThinkingBlocks[index]; ok && tracked["type"] == "thinking" {
					if helpers.ChargeRetained(state, len(thinking)) {
						tracked["thinking"] += thinking
					}
				}
				results = append(results, claudeToOpenAICreateChunk(state, map[string]interface{}{"reasoning_content": thinking}, nil))
			}
		} else if deltaType == "signature_delta" {
			signature := getString(delta, "signature", "")
			if signature != "" {
				if tracked, ok := state.ClaudeThinkingBlocks[index]; ok && tracked["type"] == "thinking" {
					if helpers.ChargeRetained(state, len(signature)) {
						tracked["signature"] += signature
					}
				}
			}
		} else if deltaType == "input_json_delta" {
			partialJSON := getString(delta, "partial_json", "")
			if partialJSON != "" {
				if toolCall, ok := state.ToolCalls[index]; ok {
					if helpers.ChargeRetained(state, len(partialJSON)) {
						existingArgs := getString(toolCall["function"].(map[string]interface{}), "arguments", "")
						toolCall["function"].(map[string]interface{})["arguments"] = existingArgs + partialJSON
						results = append(results, claudeToOpenAICreateChunk(state, map[string]interface{}{
							"tool_calls": []interface{}{
								map[string]interface{}{
									"index": toolCall["index"],
									"function": map[string]interface{}{
										"arguments": partialJSON,
									},
								},
							},
						}, nil))
					}
				}
			}
		}

	case "content_block_stop":
		index := getInt(chunk, "index", 0)

		if state.ThinkState != nil && state.ThinkState.Active {
			flushed := helpers.FlushThinkBuffer(state.ThinkState)
			if flushed.ReasoningDelta != "" {
				results = append(results, claudeToOpenAICreateChunk(state, map[string]interface{}{"reasoning_content": flushed.ReasoningDelta}, nil))
			}
			if flushed.ContentDelta != "" {
				results = append(results, claudeToOpenAICreateChunk(state, map[string]interface{}{"content": flushed.ContentDelta}, nil))
			}
		}

		if state.InThinkingBlock && index == state.CurrentBlockIndex {
			state.PendingThinkClose = true
			state.InThinkingBlock = false
		}

		if toolCall, ok := state.ToolCalls[index]; ok {
			args := getString(toolCall["function"].(map[string]interface{}), "arguments", "")
			if args == "" {
				toolCall["function"].(map[string]interface{})["arguments"] = "{}"
				results = append(results, claudeToOpenAICreateChunk(state, map[string]interface{}{
					"tool_calls": []interface{}{
						map[string]interface{}{
							"index": toolCall["index"],
							"function": map[string]interface{}{
								"arguments": "{}",
							},
						},
					},
				}, nil))
			}
		}

		state.TextBlockStarted = false
		state.ThinkingBlockStarted = false

	case "message_delta":
		delta, ok := chunk["delta"].(map[string]interface{})
		if !ok {
			return nil, fmt.Errorf("Claude message_delta event requires a delta object")
		}
		usage := chunk["usage"]
		if usage != nil {
			if usageMap, ok := usage.(map[string]interface{}); ok {
				previousUsage := state.Usage
				if previousUsage == nil {
					previousUsage = map[string]interface{}{}
				}

				inputTokens := getInt(usageMap, "input_tokens", 0)
				outputTokens := getInt(usageMap, "output_tokens", 0)
				thinkingTokens := 0
				if rawDetails, exists := usageMap["output_tokens_details"]; exists {
					details, ok := rawDetails.(map[string]interface{})
					if !ok {
						return nil, fmt.Errorf("Claude message_delta usage.output_tokens_details must be an object")
					}
					thinkingTokens = getInt(details, "thinking_tokens", 0)
				}
				cacheReadTokens := getInt(usageMap, "cache_read_input_tokens", 0)
				cacheCreationTokens := getInt(usageMap, "cache_creation_input_tokens", 0)

				previousInputTokens := getInt(previousUsage, "input_tokens", 0)
				previousCacheReadTokens := getInt(previousUsage, "cache_read_input_tokens", 0)
				previousCacheCreationTokens := getInt(previousUsage, "cache_creation_input_tokens", 0)

				billableInputTokens := inputTokens + cacheReadTokens
				if billableInputTokens == 0 {
					billableInputTokens = previousInputTokens
				}

				state.Usage = helpers.MergeCacheCreationFields(previousUsage, usageMap)
				state.Usage["prompt_tokens"] = billableInputTokens
				state.Usage["completion_tokens"] = outputTokens
				state.Usage["input_tokens"] = billableInputTokens
				state.Usage["output_tokens"] = outputTokens

				if thinkingTokens > 0 {
					state.Usage["reasoning_tokens"] = thinkingTokens
					state.Usage["completion_tokens_details"] = map[string]interface{}{
						"reasoning_tokens": thinkingTokens,
					}
				}

				effectiveCacheReadTokens := cacheReadTokens
				if effectiveCacheReadTokens == 0 {
					effectiveCacheReadTokens = previousCacheReadTokens
				}
				effectiveCacheCreationTokens := cacheCreationTokens
				if effectiveCacheCreationTokens == 0 {
					effectiveCacheCreationTokens = previousCacheCreationTokens
				}

				if effectiveCacheReadTokens > 0 {
					state.Usage["cache_read_input_tokens"] = effectiveCacheReadTokens
				}
				if effectiveCacheCreationTokens > 0 && state.Usage["cache_creation_input_tokens"] == nil {
					state.Usage["cache_creation_input_tokens"] = effectiveCacheCreationTokens
				}
			}
		}

		stopReason := getString(delta, "stop_reason", "")
		if stopReason != "" {
			claudeToOpenAIFlushThinkingContinuity(state, &results)
			if state.PendingThinkClose && len(state.ToolCalls) == 0 {
				if !state.SuppressThinkClose {
					results = append(results, claudeToOpenAICreateChunk(state, map[string]interface{}{"content": "</think>"}, nil))
				}
				state.PendingThinkClose = false
			}
			state.FinishReason = claudeToOpenAIConvertStopReason(stopReason)

			finalChunk := map[string]interface{}{
				"id":      "chatcmpl-" + state.MessageID,
				"object":  "chat.completion.chunk",
				"created": helpers.CurrentUnixTimestamp(),
				"model":   state.Model,
				"choices": []interface{}{
					map[string]interface{}{
						"index":         0,
						"delta":         map[string]interface{}{},
						"finish_reason": state.FinishReason,
					},
				},
			}

			if state.Usage != nil {
				inputTokens := getInt(state.Usage, "input_tokens", 0)
				outputTokens := getInt(state.Usage, "output_tokens", 0)
				cachedTokens := getInt(state.Usage, "cache_read_input_tokens", 0)
				cacheCreationTokens := getInt(state.Usage, "cache_creation_input_tokens", 0)

				promptTokens := inputTokens
				completionTokens := outputTokens
				totalTokens := promptTokens + completionTokens

				usageObj := helpers.CacheCreationFields(state.Usage)
				usageObj["prompt_tokens"] = promptTokens
				usageObj["completion_tokens"] = completionTokens
				usageObj["total_tokens"] = totalTokens

				if reasoningTokens, ok := state.Usage["reasoning_tokens"].(int); ok {
					usageObj["reasoning_tokens"] = reasoningTokens
					usageObj["completion_tokens_details"] = map[string]interface{}{
						"reasoning_tokens": reasoningTokens,
					}
				}

				if cachedTokens > 0 || cacheCreationTokens > 0 {
					usageObj["prompt_tokens_details"] = helpers.CacheCreationFields(state.Usage)
					if cachedTokens > 0 {
						usageObj["prompt_tokens_details"].(map[string]interface{})["cached_tokens"] = cachedTokens
					}
					if cacheCreationTokens > 0 {
						usageObj["prompt_tokens_details"].(map[string]interface{})["cache_creation_tokens"] = cacheCreationTokens
						usageObj["prompt_tokens_details"].(map[string]interface{})["cache_creation_in_prompt"] = false
					}
				}

				finalChunk["usage"] = usageObj
			}

			results = append(results, finalChunk)
			state.FinishReasonSent = true
		}

	case "message_stop":
		claudeToOpenAIFlushThinkingContinuity(state, &results)
		if !state.FinishReasonSent {
			finishReason := state.FinishReason
			if finishReason == "" {
				if len(state.ToolCalls) > 0 {
					finishReason = "tool_calls"
				} else {
					finishReason = "stop"
				}
			}

			cachedTokens := getInt(state.Usage, "cache_read_input_tokens", 0)
			cacheCreationTokens := getInt(state.Usage, "cache_creation_input_tokens", 0)

			var usageObj map[string]interface{}
			if state.Usage != nil {
				inputTokens := getInt(state.Usage, "input_tokens", 0)
				outputTokens := getInt(state.Usage, "output_tokens", 0)

				usageObj = map[string]interface{}{
					"usage": map[string]interface{}{
						"prompt_tokens":     inputTokens,
						"completion_tokens": outputTokens,
						"total_tokens":      inputTokens + outputTokens,
					},
				}
				usageObj["usage"] = helpers.MergeCacheCreationFields(usageObj["usage"].(map[string]interface{}), state.Usage)

				if reasoningTokens, ok := state.Usage["reasoning_tokens"].(int); ok {
					usageObj["usage"].(map[string]interface{})["reasoning_tokens"] = reasoningTokens
					usageObj["usage"].(map[string]interface{})["completion_tokens_details"] = map[string]interface{}{
						"reasoning_tokens": reasoningTokens,
					}
				}

				if cachedTokens > 0 || cacheCreationTokens > 0 {
					usageObj["usage"].(map[string]interface{})["prompt_tokens_details"] = helpers.CacheCreationFields(state.Usage)
					if cachedTokens > 0 {
						usageObj["usage"].(map[string]interface{})["prompt_tokens_details"].(map[string]interface{})["cached_tokens"] = cachedTokens
					}
					if cacheCreationTokens > 0 {
						usageObj["usage"].(map[string]interface{})["prompt_tokens_details"].(map[string]interface{})["cache_creation_tokens"] = cacheCreationTokens
						usageObj["usage"].(map[string]interface{})["prompt_tokens_details"].(map[string]interface{})["cache_creation_in_prompt"] = false
					}
				}
			}

			finalChunk := map[string]interface{}{
				"id":      "chatcmpl-" + state.MessageID,
				"object":  "chat.completion.chunk",
				"created": helpers.CurrentUnixTimestamp(),
				"model":   state.Model,
				"choices": []interface{}{
					map[string]interface{}{
						"index":         0,
						"delta":         map[string]interface{}{},
						"finish_reason": finishReason,
					},
				},
			}

			if usageObj != nil {
				for k, v := range usageObj {
					finalChunk[k] = v
				}
			}

			results = append(results, finalChunk)
			state.FinishReasonSent = true
		}
	}

	if len(results) == 0 {
		return nil, nil
	}

	return results, nil
}

func claudeToOpenAIConvertStopReason(reason string) string {
	switch reason {
	case "end_turn":
		return "stop"
	case "max_tokens":
		return "length"
	case "tool_use":
		return "tool_calls"
	case "stop_sequence":
		return "stop"
	case "refusal":
		return "content_filter"
	case "model_context_window_exceeded":
		return "length"
	default:
		return "stop"
	}
}

func claudeToOpenAIFlushThinkingContinuity(state *claudeToOpenAIState, results *[]map[string]interface{}) {
	if state.ClaudeThinkingFlushed {
		return
	}
	state.ClaudeThinkingFlushed = true

	if len(state.ClaudeThinkingBlocks) == 0 || len(state.ToolCalls) == 0 {
		return
	}
}

func claudeToOpenAIStateFromMap(stateMap map[string]interface{}) *claudeToOpenAIState {
	if stateMap == nil {
		return nil
	}
	state := newClaudeToOpenAIState()

	if v, ok := stateMap["messageId"].(string); ok {
		state.MessageID = v
	}
	if v, ok := stateMap["model"].(string); ok {
		state.Model = v
	}
	state.ToolCallIndex = getInt(stateMap, "toolCallIndex", 0)
	if v, ok := stateMap["finishReason"].(string); ok {
		state.FinishReason = v
	}
	if v, ok := stateMap["finishReasonSent"].(bool); ok {
		state.FinishReasonSent = v
	}
	if v, ok := stateMap["provider"].(string); ok {
		state.Provider = v
	}
	if v, ok := stateMap["connectionId"].(string); ok {
		state.ConnectionID = v
	}
	if v, ok := stateMap["pendingThinkClose"].(bool); ok {
		state.PendingThinkClose = v
	}
	if v, ok := stateMap["suppressThinkClose"].(bool); ok {
		state.SuppressThinkClose = v
	}
	if v, ok := stateMap["inThinkingBlock"].(bool); ok {
		state.InThinkingBlock = v
	}
	if v, ok := stateMap["currentBlockIndex"].(float64); ok {
		state.CurrentBlockIndex = int(v)
	}
	if v, ok := stateMap["currentBlockIndex"].(int); ok {
		state.CurrentBlockIndex = v
	}
	if v, ok := stateMap["textBlockStarted"].(bool); ok {
		state.TextBlockStarted = v
	}
	if v, ok := stateMap["thinkingBlockStarted"].(bool); ok {
		state.ThinkingBlockStarted = v
	}
	if v, ok := stateMap["claudeThinkingFlushed"].(bool); ok {
		state.ClaudeThinkingFlushed = v
	}

	if v, ok := stateMap["toolCalls"].(map[string]interface{}); ok {
		for k, tc := range v {
			if tcMap, ok := tc.(map[string]interface{}); ok {
				if !strings.HasPrefix(k, "idx_") {
					continue
				}
				idx, err := strconv.Atoi(strings.TrimPrefix(k, "idx_"))
				if err != nil {
					continue
				}
				state.ToolCalls[idx] = tcMap
			}
		}
	}

	if v, ok := stateMap["usage"].(map[string]interface{}); ok {
		state.Usage = v
	}

	if v, ok := stateMap["toolNameMap"].(map[string]interface{}); ok {
		for k, val := range v {
			if s, ok := val.(string); ok {
				state.ToolNameMap[k] = s
			}
		}
	}

	return state
}

func claudeToOpenAIStateToMap(state *claudeToOpenAIState) map[string]interface{} {
	if state == nil {
		return nil
	}
	m := map[string]interface{}{
		"messageId":             state.MessageID,
		"model":                 state.Model,
		"toolCallIndex":         state.ToolCallIndex,
		"finishReason":          state.FinishReason,
		"finishReasonSent":      state.FinishReasonSent,
		"provider":              state.Provider,
		"connectionId":          state.ConnectionID,
		"pendingThinkClose":     state.PendingThinkClose,
		"suppressThinkClose":    state.SuppressThinkClose,
		"inThinkingBlock":       state.InThinkingBlock,
		"currentBlockIndex":     state.CurrentBlockIndex,
		"textBlockStarted":      state.TextBlockStarted,
		"thinkingBlockStarted":  state.ThinkingBlockStarted,
		"claudeThinkingFlushed": state.ClaudeThinkingFlushed,
		"usage":                 state.Usage,
		"toolNameMap":           state.ToolNameMap,
	}

	toolCallsMap := map[string]interface{}{}
	for idx, tc := range state.ToolCalls {
		toolCallsMap["idx_"+strconv.Itoa(idx)] = tc
	}
	m["toolCalls"] = toolCallsMap

	return m
}

func init() {
	translator.Register(translator.FormatClaude, translator.FormatOpenAI, nil, claudeToOpenAIResponse)
}

func getString(m map[string]interface{}, key, defaultVal string) string {
	if v, ok := m[key].(string); ok {
		return v
	}
	return defaultVal
}

func getInt(m map[string]interface{}, key string, defaultVal int) int {
	if v, ok := m[key].(float64); ok {
		return int(v)
	}
	if v, ok := m[key].(int); ok {
		return v
	}
	return defaultVal
}

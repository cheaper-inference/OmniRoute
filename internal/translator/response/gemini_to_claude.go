package response

import (
	"encoding/json"
	"strconv"

	"omniroute/internal/translator"
	"omniroute/internal/translator/helpers"
	"omniroute/internal/translator/response/shared"
)

func geminiToClaudeResponse(chunk map[string]any, state map[string]any) (map[string]any, error) {
	events, err := geminiToClaudeResponseEvents(chunk, state)
	if err != nil || len(events) == 0 {
		return nil, err
	}
	return events[0], nil
}

func geminiToClaudeResponseEvents(chunk, state map[string]any) ([]map[string]any, error) {
	if chunk == nil {
		return nil, nil
	}
	if state == nil {
		state = make(map[string]any)
	}
	response := chunk
	if wrapped, ok := chunk["response"].(map[string]any); ok {
		response = wrapped
	}
	if response == nil || state["claudeFinished"] == true {
		return nil, nil
	}

	usageMeta, _ := response["usageMetadata"].(map[string]any)
	if usageMeta == nil {
		usageMeta, _ = chunk["usageMetadata"].(map[string]any)
	}

	candidates, _ := response["candidates"].([]any)
	var candidate map[string]any
	if len(candidates) > 0 {
		candidate, _ = candidates[0].(map[string]any)
	}
	if candidate == nil {
		errObj, _ := response["error"].(map[string]any)
		if errObj == nil {
			errObj, _ = chunk["error"].(map[string]any)
		}
		if errObj != nil {
			return nil, parseGeminiUpstreamError(errObj)
		}
		if usageMeta != nil {
			recordGeminiClaudeUsage(state, usageMeta)
		}
		promptFeedback, _ := response["promptFeedback"].(map[string]any)
		if promptFeedback == nil {
			promptFeedback, _ = chunk["promptFeedback"].(map[string]any)
		}
		if promptFeedback != nil {
			events := make([]map[string]any, 0, 4)
			if state["messageId"] == nil {
				messageID := shared.GetString(response, "responseId", "msg_"+helpers.CurrentTimestampString())
				model := shared.GetString(response, "modelVersion", "gemini")
				state["messageId"] = messageID
				state["model"] = model
				state["nextBlockIndex"] = 0
				state["openTextBlock"] = false
				events = append(events, map[string]any{
					"type": "message_start",
					"message": map[string]any{
						"id": messageID, "type": "message", "role": "assistant", "model": model,
						"content": []any{}, "stop_reason": nil, "stop_sequence": nil,
						"usage": map[string]any{"input_tokens": 0, "output_tokens": 0},
					},
				})
			}
			if state["openTextBlock"] == true {
				events = append(events, map[string]any{
					"type": "content_block_stop", "index": state["textBlockIndex"],
				})
				state["openTextBlock"] = false
			}
			events = append(events,
				map[string]any{
					"type": "message_delta", "delta": map[string]any{"stop_reason": "refusal"}, "usage": buildGeminiClaudeUsage(state),
				},
				map[string]any{"type": "message_stop"},
			)
			state["claudeFinished"] = true
			return events, nil
		}
		return nil, nil
	}

	if usageMeta != nil {
		recordGeminiClaudeUsage(state, usageMeta)
	}

	events := make([]map[string]any, 0, 8)
	if state["messageId"] == nil {
		messageID := shared.GetString(response, "responseId", "msg_"+helpers.CurrentTimestampString())
		model := shared.GetString(response, "modelVersion", "gemini")
		state["messageId"] = messageID
		state["model"] = model
		state["nextBlockIndex"] = 0
		state["openTextBlock"] = false
		events = append(events, map[string]any{
			"type": "message_start",
			"message": map[string]any{
				"id": messageID, "type": "message", "role": "assistant", "model": model,
				"content": []any{}, "stop_reason": nil, "stop_sequence": nil,
				"usage": map[string]any{"input_tokens": 0, "output_tokens": 0},
			},
		})
	}

	content, _ := candidate["content"].(map[string]any)
	if parts, ok := content["parts"].([]any); ok {
		for _, raw := range parts {
			part, ok := raw.(map[string]any)
			if !ok {
				continue
			}
			if text, ok := part["text"].(string); ok && text != "" {
				if part["thought"] == true {
					if state["openTextBlock"] == true {
						events = append(events, map[string]any{
							"type": "content_block_stop", "index": state["textBlockIndex"],
						})
						state["openTextBlock"] = false
					}
					index := nextGeminiClaudeBlockIndex(state)
					events = append(events,
						map[string]any{
							"type": "content_block_start", "index": index,
							"content_block": map[string]any{"type": "thinking", "thinking": "", "signature": ""},
						},
						map[string]any{
							"type": "content_block_delta", "index": index,
							"delta": map[string]any{"type": "thinking_delta", "thinking": text},
						},
						map[string]any{"type": "content_block_stop", "index": index},
					)
					continue
				}
				index := 0
				if state["openTextBlock"] != true {
					index = nextGeminiClaudeBlockIndex(state)
					state["openTextBlock"] = true
					state["textBlockIndex"] = index
					events = append(events, map[string]any{
						"type": "content_block_start", "index": index,
						"content_block": map[string]any{"type": "text", "text": ""},
					})
				} else {
					index = shared.GetInt(state, "textBlockIndex", 0)
				}
				events = append(events, map[string]any{
					"type": "content_block_delta", "index": index,
					"delta": map[string]any{"type": "text_delta", "text": text},
				})
				continue
			}
			call, ok := part["functionCall"].(map[string]any)
			if !ok {
				continue
			}
			if state["openTextBlock"] == true {
				events = append(events, map[string]any{
					"type": "content_block_stop", "index": state["textBlockIndex"],
				})
				state["openTextBlock"] = false
			}
			index := nextGeminiClaudeBlockIndex(state)
			toolID := shared.GetString(call, "id", "")
			if toolID == "" {
				toolID = "toolu_" + helpers.CurrentTimestampString() + "_" + strconv.Itoa(index)
			}
			args := call["args"]
			if args == nil {
				args = map[string]any{}
			}
			encoded, err := json.Marshal(args)
			if err != nil {
				return nil, err
			}
			events = append(events,
				map[string]any{
					"type": "content_block_start", "index": index,
					"content_block": map[string]any{
						"type": "tool_use", "id": toolID,
						"name": shared.GetString(call, "name", ""), "input": map[string]any{},
					},
				},
				map[string]any{
					"type": "content_block_delta", "index": index,
					"delta": map[string]any{"type": "input_json_delta", "partial_json": string(encoded)},
				},
				map[string]any{"type": "content_block_stop", "index": index},
			)
			state["hasToolUse"] = true
		}
	}

	if finish, ok := candidate["finishReason"].(string); ok && finish != "" {
		if state["openTextBlock"] == true {
			events = append(events, map[string]any{
				"type": "content_block_stop", "index": state["textBlockIndex"],
			})
			state["openTextBlock"] = false
		}
		stopReason := "end_turn"
		switch finish {
		case "SAFETY", "RECITATION", "BLOCKLIST", "PROHIBITED_CONTENT", "SPII":
			stopReason = "refusal"
		default:
			if state["hasToolUse"] == true {
				stopReason = "tool_use"
			} else if finish == "MAX_TOKENS" {
				stopReason = "max_tokens"
			}
		}
		events = append(events,
			map[string]any{
				"type": "message_delta", "delta": map[string]any{"stop_reason": stopReason}, "usage": buildGeminiClaudeUsage(state),
			},
			map[string]any{"type": "message_stop"},
		)
		state["claudeFinished"] = true
	}
	return events, nil
}

func recordGeminiClaudeUsage(state, raw map[string]any) {
	if state == nil || raw == nil {
		return
	}
	if v, ok := parseNonNegativeTokenCount(raw["promptTokenCount"]); ok {
		state["_geminiPromptTokens"] = v
	}
	if v, ok := parseNonNegativeTokenCount(raw["candidatesTokenCount"]); ok {
		state["_geminiCandidatesTokens"] = v
	}
	if v, ok := parseNonNegativeTokenCount(raw["thoughtsTokenCount"]); ok {
		state["_geminiThoughtsTokens"] = v
	}
	if v, ok := parseNonNegativeTokenCount(raw["totalTokenCount"]); ok {
		state["_geminiTotalTokens"] = v
	}
	if rawCached, hasCached := raw["cachedContentTokenCount"]; hasCached {
		if v, ok := parseNonNegativeTokenCount(rawCached); ok {
			state["_geminiCachedTokens"] = v
		} else {
			delete(state, "_geminiCachedTokens")
		}
	}
}

func buildGeminiClaudeUsage(state map[string]any) map[string]any {
	promptTokens := shared.GetInt(state, "_geminiPromptTokens", 0)
	candidatesTokens := shared.GetInt(state, "_geminiCandidatesTokens", 0)
	thoughtsTokens := shared.GetInt(state, "_geminiThoughtsTokens", 0)
	totalTokens := shared.GetInt(state, "_geminiTotalTokens", 0)
	if candidatesTokens == 0 && totalTokens > 0 {
		if _, hasCand := state["_geminiCandidatesTokens"]; !hasCand {
			candidatesTokens = max(0, totalTokens-promptTokens-thoughtsTokens)
		}
	}
	outputTokens := candidatesTokens + thoughtsTokens
	inputTokens := promptTokens

	usage := map[string]any{
		"input_tokens":  inputTokens,
		"output_tokens": outputTokens,
	}
	if cached, ok := parseNonNegativeTokenCount(state["_geminiCachedTokens"]); ok && cached >= 0 && cached <= promptTokens {
		usage["input_tokens"] = promptTokens - cached
		if cached > 0 {
			usage["cache_read_input_tokens"] = cached
		}
	}
	return usage
}

func nextGeminiClaudeBlockIndex(state map[string]any) int {
	index := shared.GetInt(state, "nextBlockIndex", 0)
	state["nextBlockIndex"] = index + 1
	return index
}

func init() {
	translator.Register(translator.FormatGemini, translator.FormatClaude, nil, geminiToClaudeResponse)
}

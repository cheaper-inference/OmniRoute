package response

import (
	"slices"
	"strings"

	"omniroute/internal/translator"
	"omniroute/internal/translator/helpers"
	"omniroute/internal/translator/response/shared"
)

func openaiToClaudeResponse(chunk map[string]any, state map[string]any) (map[string]any, error) {
	events, err := openaiToClaudeResponseEvents(chunk, state)
	if err != nil || len(events) == 0 {
		return nil, err
	}
	return events[0], nil
}

func openaiToClaudeResponseEvents(chunk, state map[string]any) ([]map[string]any, error) {
	if state == nil {
		state = make(map[string]any)
	}
	if state["claudeFinished"] == true {
		return nil, nil
	}
	if chunk == nil {
		if pendingStop := shared.GetString(state, "pendingStopReason", ""); pendingStop != "" {
			events := make([]map[string]any, 0, 4)
			closeOpenAIClaudeBlocks(state, &events)
			events = append(events,
				map[string]any{
					"type":  "message_delta",
					"delta": map[string]any{"stop_reason": pendingStop},
					"usage": openAIClaudeUsage(nil),
				},
				map[string]any{"type": "message_stop"},
			)
			delete(state, "pendingStopReason")
			state["claudeFinished"] = true
			return events, nil
		}
		return nil, nil
	}

	choices, _ := chunk["choices"].([]any)
	var choice map[string]any
	if len(choices) > 0 {
		choice, _ = choices[0].(map[string]any)
	}
	if choice == nil && chunk["usage"] == nil {
		return nil, nil
	}

	events := make([]map[string]any, 0, 8)
	id := shared.GetString(chunk, "id", "")
	if len(id) >= len("chatcmpl-") && id[:len("chatcmpl-")] == "chatcmpl-" {
		id = id[len("chatcmpl-"):]
	}
	if id == "" || id == "chat" || len(id) < 8 {
		id = shared.GetString(state, "messageId", "msg_"+translatorRequestID(chunk))
	}
	model := shared.GetString(chunk, "model", shared.GetString(state, "model", "unknown"))
	if state["messageStarted"] != true {
		state["messageStarted"] = true
		state["messageId"] = id
		state["model"] = model
		state["nextBlockIndex"] = 0
		state["textBlockIndex"] = -1
		events = append(events, map[string]any{
			"type": "message_start",
			"message": map[string]any{
				"id": id, "type": "message", "role": "assistant", "model": model,
				"content": []any{}, "stop_reason": nil, "stop_sequence": nil,
				"usage": map[string]any{"input_tokens": 0, "output_tokens": 0},
			},
		})
	}

	if choice == nil {
		if pendingStop := shared.GetString(state, "pendingStopReason", ""); pendingStop != "" {
			closeOpenAIClaudeBlocks(state, &events)
			events = append(events,
				map[string]any{
					"type":  "message_delta",
					"delta": map[string]any{"stop_reason": pendingStop},
					"usage": openAIClaudeUsage(chunk["usage"]),
				},
				map[string]any{"type": "message_stop"},
			)
			delete(state, "pendingStopReason")
			state["claudeFinished"] = true
			return events, nil
		}
		events = append(events, map[string]any{
			"type":  "message_delta",
			"delta": map[string]any{"stop_reason": nil},
			"usage": openAIClaudeUsage(chunk["usage"]),
		})
		return events, nil
	}

	delta, _ := choice["delta"].(map[string]any)
	if delta == nil {
		delta = map[string]any{}
	}
	if reasoning := readReasoningText(delta); reasoning != "" {
		index := shared.GetInt(state, "thinkingBlockIndex", -1)
		if state["thinkingBlockStarted"] != true || index < 0 {
			index = shared.GetInt(state, "nextBlockIndex", 0)
			state["thinkingBlockIndex"] = index
			state["thinkingBlockStarted"] = true
			state["nextBlockIndex"] = index + 1
			events = append(events, map[string]any{
				"type": "content_block_start", "index": index,
				"content_block": map[string]any{"type": "thinking", "thinking": "", "signature": ""},
			})
		}
		events = append(events, map[string]any{
			"type": "content_block_delta", "index": index,
			"delta": map[string]any{"type": "thinking_delta", "thinking": reasoning},
		})
	}
	if calls, ok := delta["tool_calls"].([]any); ok {
		if len(calls) > 0 {
			stopOpenAIThinkingBlock(state, &events)
		}
		accum := getClaudeToolCallAccum(state)
		for _, raw := range calls {
			call, ok := raw.(map[string]any)
			if !ok {
				continue
			}
			index := resolveClaudeToolIndex(accum, call)
			entry, exists := accum[index]
			function, _ := call["function"].(map[string]any)
			name := shared.GetString(function, "name", "")
			id := shared.GetString(call, "id", "")
			args := shared.GetString(function, "arguments", "")
			if !exists {
				entry = map[string]any{
					"id":      id,
					"name":    name,
					"started": false,
				}
				accum[index] = entry
				state["_claudeToolCalls"] = accum
			} else {
				if id != "" && shared.GetString(entry, "id", "") == "" {
					entry["id"] = id
				}
				if name != "" && entry["started"] != true && shared.GetString(entry, "name", "") == "" {
					entry["name"] = name
				}
			}

			if entry["started"] != true {
				// Retain id-only fragments until function.name arrives so we never emit an empty tool_use name.
				if shared.GetString(entry, "name", "") == "" {
					if args != "" {
						if !helpers.ChargeRetained(helpers.GetOrCreateRetainedBudget(state), len(args)) {
							return nil, helpers.ErrRetainedBudgetExceeded
						}
						entry["pendingArguments"] = shared.GetString(entry, "pendingArguments", "") + args
					}
					continue
				}
				blockIndex := shared.GetInt(state, "nextBlockIndex", 0)
				state["nextBlockIndex"] = blockIndex + 1
				entry["blockIndex"] = blockIndex
				entry["started"] = true
				events = append(events, map[string]any{
					"type": "content_block_start", "index": blockIndex,
					"content_block": map[string]any{
						"type": "tool_use", "id": entry["id"], "name": entry["name"], "input": map[string]any{},
					},
				})
				if pending := shared.GetString(entry, "pendingArguments", ""); pending != "" {
					args = pending + args
					delete(entry, "pendingArguments")
				}
			}

			if args != "" {
				events = append(events, map[string]any{
					"type": "content_block_delta", "index": entry["blockIndex"],
					"delta": map[string]any{"type": "input_json_delta", "partial_json": args},
				})
			}
		}
		state["_claudeToolCalls"] = accum
	}
	if content, ok := delta["content"].(string); ok && content != "" {
		stopOpenAIThinkingBlock(state, &events)
		index := shared.GetInt(state, "textBlockIndex", -1)
		if index < 0 {
			index = shared.GetInt(state, "nextBlockIndex", 0)
			state["textBlockIndex"] = index
			state["nextBlockIndex"] = index + 1
			events = append(events, map[string]any{
				"type": "content_block_start", "index": index,
				"content_block": map[string]any{"type": "text", "text": ""},
			})
		}
		events = append(events, map[string]any{
			"type": "content_block_delta", "index": index,
			"delta": map[string]any{"type": "text_delta", "text": content},
		})
	}
	if reason, ok := choice["finish_reason"].(string); ok && reason != "" {
		stopReason := "end_turn"
		switch reason {
		case "length":
			stopReason = "max_tokens"
		case "content_filter":
			stopReason = "refusal"
		}
		if _, ok := state["_claudeToolCalls"].(map[int]map[string]any); ok && reason == "tool_calls" {
			stopReason = "tool_use"
		}
		closeOpenAIClaudeBlocks(state, &events)
		if chunk["usage"] != nil {
			events = append(events,
				map[string]any{
					"type":  "message_delta",
					"delta": map[string]any{"stop_reason": stopReason},
					"usage": openAIClaudeUsage(chunk["usage"]),
				},
				map[string]any{"type": "message_stop"},
			)
			delete(state, "pendingStopReason")
			state["claudeFinished"] = true
		} else {
			// Hold message_delta/message_stop so a trailing usage chunk lands before message_stop.
			state["pendingStopReason"] = stopReason
		}
	}
	return events, nil
}

func closeOpenAIClaudeBlocks(state map[string]any, events *[]map[string]any) {
	stopOpenAIThinkingBlock(state, events)
	if index := shared.GetInt(state, "textBlockIndex", -1); index >= 0 && state["textBlockClosed"] != true {
		*events = append(*events, map[string]any{"type": "content_block_stop", "index": index})
		state["textBlockClosed"] = true
	}
	accum := getClaudeToolCallAccum(state)
	toolIndices := make([]int, 0, len(accum))
	for toolIndex, entry := range accum {
		if entry["started"] == true && entry["closed"] != true {
			toolIndices = append(toolIndices, toolIndex)
		}
	}
	slices.Sort(toolIndices)
	for _, toolIndex := range toolIndices {
		entry := accum[toolIndex]
		*events = append(*events, map[string]any{
			"type": "content_block_stop", "index": entry["blockIndex"],
		})
		entry["closed"] = true
	}
}

func stopOpenAIThinkingBlock(state map[string]any, events *[]map[string]any) {
	if state["thinkingBlockStarted"] != true {
		return
	}
	index := shared.GetInt(state, "thinkingBlockIndex", -1)
	if index >= 0 {
		*events = append(*events, map[string]any{
			"type":  "content_block_stop",
			"index": index,
		})
	}
	state["thinkingBlockStarted"] = false
}

func getClaudeToolCallAccum(state map[string]any) map[int]map[string]any {
	if accum, ok := state["_claudeToolCalls"].(map[int]map[string]any); ok {
		return accum
	}
	return map[int]map[string]any{}
}

func resolveClaudeToolIndex(accum map[int]map[string]any, call map[string]any) int {
	if index, ok := call["index"].(float64); ok {
		return int(index)
	}
	if index, ok := call["index"].(int); ok {
		return index
	}
	latest := -1
	for index := range accum {
		if index > latest {
			latest = index
		}
	}
	if latest < 0 {
		return 0
	}
	if id := shared.GetString(call, "id", ""); id != "" && id != shared.GetString(accum[latest], "id", "") {
		return latest + 1
	}
	return latest
}

func translatorRequestID(chunk map[string]any) string {
	if fields, ok := chunk["extend_fields"].(map[string]any); ok {
		if id := shared.GetString(fields, "requestId", ""); id != "" {
			return id
		}
		return shared.GetString(fields, "traceId", "")
	}
	return ""
}

func readReasoningText(delta map[string]any) string {
	for _, key := range []string{"reasoning_content", "reasoning"} {
		if text, ok := delta[key].(string); ok && text != "" {
			return text
		}
	}
	if details, ok := delta["reasoning_details"].([]any); ok {
		var result strings.Builder
		for _, raw := range details {
			if detail, ok := raw.(map[string]any); ok {
				result.WriteString(shared.GetString(detail, "text", shared.GetString(detail, "content", "")))
			}
		}
		return result.String()
	}
	return ""
}

func openAIClaudeUsage(raw any) map[string]any {
	usage, _ := raw.(map[string]any)
	if usage == nil {
		return map[string]any{
			"input_tokens":  0,
			"output_tokens": 0,
		}
	}
	promptTokens := shared.NormalizeTokenCount(usage["prompt_tokens"])
	if _, hasPrompt := usage["prompt_tokens"]; !hasPrompt {
		promptTokens = shared.NormalizeTokenCount(usage["input_tokens"])
	}
	outputTokens := shared.NormalizeTokenCount(usage["completion_tokens"])
	if _, hasComp := usage["completion_tokens"]; !hasComp {
		outputTokens = shared.NormalizeTokenCount(usage["output_tokens"])
	}

	result := map[string]any{
		"input_tokens":  promptTokens,
		"output_tokens": outputTokens,
	}
	var rawCached any
	hasCached := false
	if details, ok := usage["prompt_tokens_details"].(map[string]any); ok {
		rawCached, hasCached = details["cached_tokens"]
	} else if details, ok := usage["input_tokens_details"].(map[string]any); ok {
		rawCached, hasCached = details["cached_tokens"]
	}
	if hasCached {
		if cached, ok := parseNonNegativeTokenCount(rawCached); ok && cached >= 0 && cached <= promptTokens {
			result["input_tokens"] = promptTokens - cached
			if cached > 0 {
				result["cache_read_input_tokens"] = cached
			}
		}
	}
	return result
}

func init() {
	translator.Register(translator.FormatOpenAI, translator.FormatClaude, nil, openaiToClaudeResponse)
}

package response

import (
	"sort"

	"omniroute/internal/translator"
	"omniroute/internal/translator/response/shared"
)

func openaiToClaudeResponse(chunk map[string]interface{}, state map[string]interface{}) (map[string]interface{}, error) {
	events, err := openaiToClaudeResponseEvents(chunk, state)
	if err != nil || len(events) == 0 {
		return nil, err
	}
	return events[0], nil
}

func openaiToClaudeResponseEvents(chunk, state map[string]interface{}) ([]map[string]interface{}, error) {
	if chunk == nil {
		return nil, nil
	}
	if state == nil {
		state = make(map[string]interface{})
	}

	choices, _ := chunk["choices"].([]interface{})
	var choice map[string]interface{}
	if len(choices) > 0 {
		choice, _ = choices[0].(map[string]interface{})
	}
	if choice == nil && chunk["usage"] == nil {
		return nil, nil
	}

	events := make([]map[string]interface{}, 0, 8)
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
		events = append(events, map[string]interface{}{
			"type": "message_start",
			"message": map[string]interface{}{
				"id": id, "type": "message", "role": "assistant", "model": model,
				"content": []interface{}{}, "stop_reason": nil, "stop_sequence": nil,
				"usage": map[string]interface{}{"input_tokens": 0, "output_tokens": 0},
			},
		})
	}

	if choice == nil {
		events = append(events, map[string]interface{}{
			"type":  "message_delta",
			"delta": map[string]interface{}{"stop_reason": nil},
			"usage": openAIClaudeUsage(chunk["usage"]),
		})
		return events, nil
	}

	delta, _ := choice["delta"].(map[string]interface{})
	if delta == nil {
		delta = map[string]interface{}{}
	}
	if reasoning := readReasoningText(delta); reasoning != "" {
		index := shared.GetInt(state, "nextBlockIndex", 0)
		state["nextBlockIndex"] = index + 1
		events = append(events, map[string]interface{}{
			"type": "content_block_start", "index": index,
			"content_block": map[string]interface{}{"type": "thinking", "thinking": reasoning, "signature": ""},
		})
	}
	if calls, ok := delta["tool_calls"].([]interface{}); ok {
		accum := getClaudeToolCallAccum(state)
		for _, raw := range calls {
			call, ok := raw.(map[string]interface{})
			if !ok {
				continue
			}
			index := resolveClaudeToolIndex(accum, call)
			entry, exists := accum[index]
			function, _ := call["function"].(map[string]interface{})
			name := shared.GetString(function, "name", "")
			if !exists {
				blockIndex := shared.GetInt(state, "nextBlockIndex", 0)
				state["nextBlockIndex"] = blockIndex + 1
				entry = map[string]interface{}{
					"blockIndex": blockIndex,
					"id":         shared.GetString(call, "id", ""),
					"name":       name,
					"started":    true,
				}
				accum[index] = entry
				state["_claudeToolCalls"] = accum
				if args := shared.GetString(function, "arguments", ""); args != "" {
					entry["pendingArguments"] = args
				}
				events = append(events, map[string]interface{}{
					"type": "content_block_start", "index": blockIndex,
					"content_block": map[string]interface{}{
						"type": "tool_use", "id": entry["id"], "name": name, "input": map[string]interface{}{},
					},
				})
				continue
			}
			if args := shared.GetString(function, "arguments", ""); args != "" {
				if pending := shared.GetString(entry, "pendingArguments", ""); pending != "" {
					args = pending + args
					delete(entry, "pendingArguments")
				}
				events = append(events, map[string]interface{}{
					"type": "content_block_delta", "index": entry["blockIndex"],
					"delta": map[string]interface{}{"type": "input_json_delta", "partial_json": args},
				})
			}
		}
		state["_claudeToolCalls"] = accum
	}
	if content, ok := delta["content"].(string); ok && content != "" {
		index := shared.GetInt(state, "textBlockIndex", -1)
		if index < 0 {
			index = shared.GetInt(state, "nextBlockIndex", 0)
			state["textBlockIndex"] = index
			state["nextBlockIndex"] = index + 1
			events = append(events, map[string]interface{}{
				"type": "content_block_start", "index": index,
				"content_block": map[string]interface{}{"type": "text", "text": ""},
			})
		}
		events = append(events, map[string]interface{}{
			"type": "content_block_delta", "index": index,
			"delta": map[string]interface{}{"type": "text_delta", "text": content},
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
		if _, ok := state["_claudeToolCalls"].(map[int]map[string]interface{}); ok && reason == "tool_calls" {
			stopReason = "tool_use"
		}
		if index := shared.GetInt(state, "textBlockIndex", -1); index >= 0 && state["textBlockClosed"] != true {
			events = append(events, map[string]interface{}{"type": "content_block_stop", "index": index})
			state["textBlockClosed"] = true
		}
		accum := getClaudeToolCallAccum(state)
		toolIndices := make([]int, 0, len(accum))
		for toolIndex, entry := range accum {
			if entry["closed"] != true {
				toolIndices = append(toolIndices, toolIndex)
			}
		}
		sort.Ints(toolIndices)
		for _, toolIndex := range toolIndices {
			entry := accum[toolIndex]
			events = append(events, map[string]interface{}{
				"type": "content_block_stop", "index": entry["blockIndex"],
			})
			entry["closed"] = true
		}
		events = append(events,
			map[string]interface{}{
				"type":  "message_delta",
				"delta": map[string]interface{}{"stop_reason": stopReason},
				"usage": openAIClaudeUsage(chunk["usage"]),
			},
			map[string]interface{}{"type": "message_stop"},
		)
		state["claudeFinished"] = true
	}
	return events, nil
}

func getClaudeToolCallAccum(state map[string]interface{}) map[int]map[string]interface{} {
	if accum, ok := state["_claudeToolCalls"].(map[int]map[string]interface{}); ok {
		return accum
	}
	return map[int]map[string]interface{}{}
}

func resolveClaudeToolIndex(accum map[int]map[string]interface{}, call map[string]interface{}) int {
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

func translatorRequestID(chunk map[string]interface{}) string {
	if fields, ok := chunk["extend_fields"].(map[string]interface{}); ok {
		if id := shared.GetString(fields, "requestId", ""); id != "" {
			return id
		}
		return shared.GetString(fields, "traceId", "")
	}
	return ""
}

func readReasoningText(delta map[string]interface{}) string {
	for _, key := range []string{"reasoning_content", "reasoning"} {
		if text, ok := delta[key].(string); ok && text != "" {
			return text
		}
	}
	if details, ok := delta["reasoning_details"].([]interface{}); ok {
		result := ""
		for _, raw := range details {
			if detail, ok := raw.(map[string]interface{}); ok {
				result += shared.GetString(detail, "text", shared.GetString(detail, "content", ""))
			}
		}
		return result
	}
	return ""
}

func openAIClaudeUsage(raw interface{}) map[string]interface{} {
	usage, _ := raw.(map[string]interface{})
	result := map[string]interface{}{
		"input_tokens":  shared.NormalizeTokenCount(usage["prompt_tokens"]),
		"output_tokens": shared.NormalizeTokenCount(usage["completion_tokens"]),
	}
	if usage == nil {
		return result
	}
	if details, ok := usage["prompt_tokens_details"].(map[string]interface{}); ok {
		result["cache_read_input_tokens"] = shared.NormalizeTokenCount(details["cached_tokens"])
	}
	return result
}

func init() {
	translator.Register(translator.FormatOpenAI, translator.FormatClaude, nil, openaiToClaudeResponse)
}

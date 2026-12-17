package response

import (
	"slices"
	"strings"

	"omniroute/internal/translator"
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
	if chunk == nil {
		return nil, nil
	}
	if state == nil {
		state = make(map[string]any)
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
		index := shared.GetInt(state, "nextBlockIndex", 0)
		state["nextBlockIndex"] = index + 1
		events = append(events, map[string]any{
			"type": "content_block_start", "index": index,
			"content_block": map[string]any{"type": "thinking", "thinking": reasoning, "signature": ""},
		})
	}
	if calls, ok := delta["tool_calls"].([]any); ok {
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
			if !exists {
				blockIndex := shared.GetInt(state, "nextBlockIndex", 0)
				state["nextBlockIndex"] = blockIndex + 1
				entry = map[string]any{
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
				events = append(events, map[string]any{
					"type": "content_block_start", "index": blockIndex,
					"content_block": map[string]any{
						"type": "tool_use", "id": entry["id"], "name": name, "input": map[string]any{},
					},
				})
				continue
			}
			if args := shared.GetString(function, "arguments", ""); args != "" {
				if pending := shared.GetString(entry, "pendingArguments", ""); pending != "" {
					args = pending + args
					delete(entry, "pendingArguments")
				}
				events = append(events, map[string]any{
					"type": "content_block_delta", "index": entry["blockIndex"],
					"delta": map[string]any{"type": "input_json_delta", "partial_json": args},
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
		if index := shared.GetInt(state, "textBlockIndex", -1); index >= 0 && state["textBlockClosed"] != true {
			events = append(events, map[string]any{"type": "content_block_stop", "index": index})
			state["textBlockClosed"] = true
		}
		accum := getClaudeToolCallAccum(state)
		toolIndices := make([]int, 0, len(accum))
		for toolIndex, entry := range accum {
			if entry["closed"] != true {
				toolIndices = append(toolIndices, toolIndex)
			}
		}
		slices.Sort(toolIndices)
		for _, toolIndex := range toolIndices {
			entry := accum[toolIndex]
			events = append(events, map[string]any{
				"type": "content_block_stop", "index": entry["blockIndex"],
			})
			entry["closed"] = true
		}
		events = append(events,
			map[string]any{
				"type":  "message_delta",
				"delta": map[string]any{"stop_reason": stopReason},
				"usage": openAIClaudeUsage(chunk["usage"]),
			},
			map[string]any{"type": "message_stop"},
		)
		state["claudeFinished"] = true
	}
	return events, nil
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
	result := map[string]any{
		"input_tokens":  shared.NormalizeTokenCount(usage["prompt_tokens"]),
		"output_tokens": shared.NormalizeTokenCount(usage["completion_tokens"]),
	}
	if usage == nil {
		return result
	}
	if details, ok := usage["prompt_tokens_details"].(map[string]any); ok {
		result["cache_read_input_tokens"] = shared.NormalizeTokenCount(details["cached_tokens"])
	}
	return result
}

func init() {
	translator.Register(translator.FormatOpenAI, translator.FormatClaude, nil, openaiToClaudeResponse)
}

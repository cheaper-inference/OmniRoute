package response

import (
	"encoding/json"
	"strconv"

	"omniroute/internal/translator"
	"omniroute/internal/translator/helpers"
	"omniroute/internal/translator/response/shared"
)

func geminiToClaudeResponse(chunk map[string]interface{}, state map[string]interface{}) (map[string]interface{}, error) {
	events, err := geminiToClaudeResponseEvents(chunk, state)
	if err != nil || len(events) == 0 {
		return nil, err
	}
	return events[0], nil
}

func geminiToClaudeResponseEvents(chunk, state map[string]interface{}) ([]map[string]interface{}, error) {
	if chunk == nil {
		return nil, nil
	}
	if state == nil {
		state = make(map[string]interface{})
	}
	response := chunk
	if wrapped, ok := chunk["response"].(map[string]interface{}); ok {
		response = wrapped
	}
	candidates, _ := response["candidates"].([]interface{})
	if len(candidates) == 0 || state["claudeFinished"] == true {
		return nil, nil
	}
	candidate, _ := candidates[0].(map[string]interface{})
	if candidate == nil {
		return nil, nil
	}

	events := make([]map[string]interface{}, 0, 8)
	if state["messageId"] == nil {
		messageID := shared.GetString(response, "responseId", "msg_"+helpers.CurrentTimestampString())
		model := shared.GetString(response, "modelVersion", "gemini")
		state["messageId"] = messageID
		state["model"] = model
		state["nextBlockIndex"] = 0
		state["openTextBlock"] = false
		events = append(events, map[string]interface{}{
			"type": "message_start",
			"message": map[string]interface{}{
				"id": messageID, "type": "message", "role": "assistant", "model": model,
				"content": []interface{}{}, "stop_reason": nil, "stop_sequence": nil,
				"usage": map[string]interface{}{"input_tokens": 0, "output_tokens": 0},
			},
		})
	}

	content, _ := candidate["content"].(map[string]interface{})
	if parts, ok := content["parts"].([]interface{}); ok {
		for _, raw := range parts {
			part, ok := raw.(map[string]interface{})
			if !ok {
				continue
			}
			if text, ok := part["text"].(string); ok && text != "" {
				if part["thought"] == true {
					if state["openTextBlock"] == true {
						events = append(events, map[string]interface{}{
							"type": "content_block_stop", "index": state["textBlockIndex"],
						})
						state["openTextBlock"] = false
					}
					index := nextGeminiClaudeBlockIndex(state)
					events = append(events,
						map[string]interface{}{
							"type": "content_block_start", "index": index,
							"content_block": map[string]interface{}{"type": "thinking", "thinking": "", "signature": ""},
						},
						map[string]interface{}{
							"type": "content_block_delta", "index": index,
							"delta": map[string]interface{}{"type": "thinking_delta", "thinking": text},
						},
						map[string]interface{}{"type": "content_block_stop", "index": index},
					)
					continue
				}
				index := 0
				if state["openTextBlock"] != true {
					index = nextGeminiClaudeBlockIndex(state)
					state["openTextBlock"] = true
					state["textBlockIndex"] = index
					events = append(events, map[string]interface{}{
						"type": "content_block_start", "index": index,
						"content_block": map[string]interface{}{"type": "text", "text": ""},
					})
				} else {
					index = shared.GetInt(state, "textBlockIndex", 0)
				}
				events = append(events, map[string]interface{}{
					"type": "content_block_delta", "index": index,
					"delta": map[string]interface{}{"type": "text_delta", "text": text},
				})
				continue
			}
			call, ok := part["functionCall"].(map[string]interface{})
			if !ok {
				continue
			}
			if state["openTextBlock"] == true {
				events = append(events, map[string]interface{}{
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
				args = map[string]interface{}{}
			}
			encoded, err := json.Marshal(args)
			if err != nil {
				return nil, err
			}
			events = append(events,
				map[string]interface{}{
					"type": "content_block_start", "index": index,
					"content_block": map[string]interface{}{
						"type": "tool_use", "id": toolID,
						"name": shared.GetString(call, "name", ""), "input": map[string]interface{}{},
					},
				},
				map[string]interface{}{
					"type": "content_block_delta", "index": index,
					"delta": map[string]interface{}{"type": "input_json_delta", "partial_json": string(encoded)},
				},
				map[string]interface{}{"type": "content_block_stop", "index": index},
			)
		}
	}

	if finish, ok := candidate["finishReason"].(string); ok && finish != "" {
		if state["openTextBlock"] == true {
			events = append(events, map[string]interface{}{
				"type": "content_block_stop", "index": state["textBlockIndex"],
			})
			state["openTextBlock"] = false
		}
		stopReason := "end_turn"
		switch finish {
		case "MAX_TOKENS":
			stopReason = "max_tokens"
		case "SAFETY", "BLOCKLIST", "PROHIBITED_CONTENT", "SPII":
			stopReason = "refusal"
		}
		usage := map[string]interface{}{"input_tokens": 0, "output_tokens": 0}
		if raw, ok := response["usageMetadata"].(map[string]interface{}); ok {
			usage["input_tokens"] = shared.NormalizeTokenCount(raw["promptTokenCount"])
			usage["output_tokens"] = shared.NormalizeTokenCount(raw["candidatesTokenCount"])
		}
		events = append(events,
			map[string]interface{}{
				"type": "message_delta", "delta": map[string]interface{}{"stop_reason": stopReason}, "usage": usage,
			},
			map[string]interface{}{"type": "message_stop"},
		)
		state["claudeFinished"] = true
	}
	return events, nil
}

func nextGeminiClaudeBlockIndex(state map[string]interface{}) int {
	index := shared.GetInt(state, "nextBlockIndex", 0)
	state["nextBlockIndex"] = index + 1
	return index
}

func init() {
	translator.Register(translator.FormatGemini, translator.FormatClaude, nil, geminiToClaudeResponse)
}

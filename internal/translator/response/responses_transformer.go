package response

import (
	"strconv"
	"strings"

	"omniroute/internal/translator"
	"omniroute/internal/translator/helpers"
	"omniroute/internal/translator/response/shared"
)

func responsesTransformerResponse(chunk map[string]any, stateMap map[string]any) (map[string]any, error) {
	events, err := responsesTransformerEvents(chunk, stateMap)
	if err != nil || len(events) == 0 {
		return nil, err
	}
	return events[0], nil
}

func responsesTransformerEvents(chunk, state map[string]any) ([]map[string]any, error) {
	if state == nil {
		state = make(map[string]any)
	}
	if chunk == nil {
		return responsesTransformerComplete(state), nil
	}
	if state["created"] == nil {
		state["created"] = helpers.CurrentUnixTimestamp()
	}
	if rawUsage, ok := chunk["usage"].(map[string]any); ok {
		state["usage"] = responsesTransformerNormalizeUsage(rawUsage)
	}

	choices, _ := chunk["choices"].([]any)
	if len(choices) == 0 {
		if state["awaitingTrailingUsage"] == true && state["completedSent"] != true {
			return responsesTransformerComplete(state), nil
		}
		return nil, nil
	}
	choice, _ := choices[0].(map[string]any)
	if choice == nil || state["completedSent"] == true {
		return nil, nil
	}

	events := make([]map[string]any, 0, 10)
	if state["started"] != true {
		state["started"] = true
		responseID := shared.GetString(chunk, "id", "")
		if responseID != "" {
			state["responseId"] = "resp_" + responseID
		}
		if state["responseId"] == nil {
			state["responseId"] = "resp_" + helpers.CurrentTimestampString()
		}
		for _, eventType := range []string{"response.created", "response.in_progress"} {
			events = append(events, responsesTransformerEvent(state, eventType, map[string]any{
				"response": responsesTransformerResponseState(state, "in_progress", []any{}),
			}))
		}
	}

	delta, _ := choice["delta"].(map[string]any)
	if content, ok := delta["content"].(string); ok && content != "" {
		textState := responsesTransformerStringMap(state, "text")
		outputIndex := 0
		if index, ok := choice["index"]; ok {
			outputIndex = shared.GetInt(map[string]any{"index": index}, "index", 0)
		}
		text := content
		if textState["itemAdded"] != true &&
			state["reasoningId"] == nil &&
			state["preserveLeadingWhitespace"] != true {
			text = strings.TrimLeft(text, " \t\r\n")
		}
		if text != "" {
			itemID := "msg_" + shared.GetString(state, "responseId", "") + "_" + strconv.Itoa(outputIndex)
			if textState["itemAdded"] != true {
				textState["itemAdded"] = true
				events = append(events, responsesTransformerEvent(state, "response.output_item.added", map[string]any{
					"output_index": outputIndex,
					"item": map[string]any{
						"id": itemID, "type": "message", "content": []any{},
						"role": "assistant", "status": "in_progress",
					},
				}))
			}
			if textState["contentAdded"] != true {
				textState["contentAdded"] = true
				events = append(events, responsesTransformerEvent(state, "response.content_part.added", map[string]any{
					"item_id": itemID, "output_index": outputIndex, "content_index": 0,
					"part": map[string]any{
						"type": "output_text", "annotations": []any{}, "logprobs": []any{}, "text": "",
					},
				}))
			}
			events = append(events, responsesTransformerEvent(state, "response.output_text.delta", map[string]any{
				"item_id": itemID, "output_index": outputIndex, "content_index": 0,
				"delta": text, "logprobs": []any{},
			}))
			textState["text"] = shared.GetString(textState, "text", "") + text
			textState["outputIndex"] = outputIndex
			state["_responsesText"] = textState
		}
	}

	if finishReason, ok := choice["finish_reason"].(string); ok && finishReason != "" {
		state["finishReason"] = finishReason
		if textState, ok := state["_responsesText"].(map[string]any); ok && textState["itemAdded"] == true && textState["itemDone"] != true {
			events = append(events, responsesTransformerCloseText(state, textState)...)
		}
		if state["usage"] != nil || state["upstreamError"] != nil {
			events = append(events, responsesTransformerComplete(state)...)
		} else {
			state["awaitingTrailingUsage"] = true
		}
	}
	return events, nil
}

func responsesTransformerEvent(state map[string]any, eventType string, data map[string]any) map[string]any {
	data["type"] = eventType
	sequence := shared.GetInt(state, "seq", 0) + 1
	state["seq"] = sequence
	data["sequence_number"] = sequence
	return data
}

func responsesTransformerResponseState(state map[string]any, status string, output []any) map[string]any {
	return map[string]any{
		"id": shared.GetString(state, "responseId", ""), "object": "response",
		"created_at": shared.GetInt(state, "created", 0), "status": status,
		"background": false, "error": nil, "output": output,
	}
}

func responsesTransformerStringMap(state map[string]any, key string) map[string]any {
	if value, ok := state[key].(map[string]any); ok {
		return value
	}
	value := make(map[string]any)
	state[key] = value
	return value
}

func responsesTransformerCloseText(state, textState map[string]any) []map[string]any {
	outputIndex := shared.GetInt(textState, "outputIndex", 0)
	text := shared.GetString(textState, "text", "")
	itemID := "msg_" + shared.GetString(state, "responseId", "") + "_" + strconv.Itoa(outputIndex)
	part := map[string]any{
		"type": "output_text", "annotations": []any{}, "logprobs": []any{}, "text": text,
	}
	item := map[string]any{
		"id": itemID, "type": "message", "content": []any{part},
		"role": "assistant", "status": "completed",
	}
	textState["itemDone"] = true
	return []map[string]any{
		responsesTransformerEvent(state, "response.output_text.done", map[string]any{
			"item_id": itemID, "output_index": outputIndex, "content_index": 0, "text": text, "logprobs": []any{},
		}),
		responsesTransformerEvent(state, "response.content_part.done", map[string]any{
			"item_id": itemID, "output_index": outputIndex, "content_index": 0, "part": part,
		}),
		responsesTransformerEvent(state, "response.output_item.done", map[string]any{
			"output_index": outputIndex, "item": item,
		}),
	}
}

func responsesTransformerComplete(state map[string]any) []map[string]any {
	if state["completedSent"] == true {
		return nil
	}
	state["completedSent"] = true
	output := []any{}
	if textState, ok := state["_responsesText"].(map[string]any); ok && textState["itemDone"] == true {
		outputIndex := shared.GetInt(textState, "outputIndex", 0)
		itemID := "msg_" + shared.GetString(state, "responseId", "") + "_" + strconv.Itoa(outputIndex)
		text := shared.GetString(textState, "text", "")
		output = append(output, map[string]any{
			"id": itemID, "type": "message",
			"content": []any{map[string]any{
				"type": "output_text", "annotations": []any{}, "logprobs": []any{}, "text": text,
			}},
			"role": "assistant", "status": "completed",
		})
	}
	response := responsesTransformerResponseState(state, "completed", output)
	response["usage"] = state["usage"]
	return []map[string]any{
		responsesTransformerEvent(state, "response.completed", map[string]any{"response": response}),
	}
}

func responsesTransformerNormalizeUsage(raw map[string]any) map[string]any {
	input := shared.NormalizeTokenCount(raw["input_tokens"])
	if input == 0 {
		input = shared.NormalizeTokenCount(raw["prompt_tokens"])
	}
	output := shared.NormalizeTokenCount(raw["output_tokens"])
	if output == 0 {
		output = shared.NormalizeTokenCount(raw["completion_tokens"])
	}
	total := shared.NormalizeTokenCount(raw["total_tokens"])
	if total == 0 {
		total = input + output
	}
	inputDetails := map[string]any{"cached_tokens": 0}
	if details, ok := raw["input_tokens_details"].(map[string]any); ok {
		inputDetails["cached_tokens"] = shared.NormalizeTokenCount(details["cached_tokens"])
	} else if details, ok := raw["prompt_tokens_details"].(map[string]any); ok {
		inputDetails["cached_tokens"] = shared.NormalizeTokenCount(details["cached_tokens"])
	}
	outputDetails := map[string]any{"reasoning_tokens": 0}
	if details, ok := raw["output_tokens_details"].(map[string]any); ok {
		outputDetails["reasoning_tokens"] = shared.NormalizeTokenCount(details["reasoning_tokens"])
	} else if details, ok := raw["completion_tokens_details"].(map[string]any); ok {
		outputDetails["reasoning_tokens"] = shared.NormalizeTokenCount(details["reasoning_tokens"])
	}
	return map[string]any{
		"input_tokens": input, "input_tokens_details": inputDetails,
		"output_tokens": output, "output_tokens_details": outputDetails, "total_tokens": total,
	}
}

func init() {
	translator.Register(translator.FormatOpenAI, translator.FormatOpenAIResponses, nil, responsesTransformerResponse)
}

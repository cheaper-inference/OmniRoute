package response

import (
	"strconv"
	"strings"

	"omniroute/internal/translator"
	"omniroute/internal/translator/helpers"
	"omniroute/internal/translator/response/shared"
)

func responsesTransformerResponse(chunk map[string]interface{}, stateMap map[string]interface{}) (map[string]interface{}, error) {
	events, err := responsesTransformerEvents(chunk, stateMap)
	if err != nil || len(events) == 0 {
		return nil, err
	}
	return events[0], nil
}

func responsesTransformerEvents(chunk, state map[string]interface{}) ([]map[string]interface{}, error) {
	if state == nil {
		state = make(map[string]interface{})
	}
	if chunk == nil {
		return responsesTransformerComplete(state), nil
	}
	if state["created"] == nil {
		state["created"] = helpers.CurrentUnixTimestamp()
	}
	if rawUsage, ok := chunk["usage"].(map[string]interface{}); ok {
		state["usage"] = responsesTransformerNormalizeUsage(rawUsage)
	}

	choices, _ := chunk["choices"].([]interface{})
	if len(choices) == 0 {
		if state["awaitingTrailingUsage"] == true && state["completedSent"] != true {
			return responsesTransformerComplete(state), nil
		}
		return nil, nil
	}
	choice, _ := choices[0].(map[string]interface{})
	if choice == nil || state["completedSent"] == true {
		return nil, nil
	}

	events := make([]map[string]interface{}, 0, 10)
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
			events = append(events, responsesTransformerEvent(state, eventType, map[string]interface{}{
				"response": responsesTransformerResponseState(state, "in_progress", []interface{}{}),
			}))
		}
	}

	delta, _ := choice["delta"].(map[string]interface{})
	if content, ok := delta["content"].(string); ok && content != "" {
		textState := responsesTransformerStringMap(state, "text")
		outputIndex := 0
		if index, ok := choice["index"]; ok {
			outputIndex = shared.GetInt(map[string]interface{}{"index": index}, "index", 0)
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
				events = append(events, responsesTransformerEvent(state, "response.output_item.added", map[string]interface{}{
					"output_index": outputIndex,
					"item": map[string]interface{}{
						"id": itemID, "type": "message", "content": []interface{}{},
						"role": "assistant", "status": "in_progress",
					},
				}))
			}
			if textState["contentAdded"] != true {
				textState["contentAdded"] = true
				events = append(events, responsesTransformerEvent(state, "response.content_part.added", map[string]interface{}{
					"item_id": itemID, "output_index": outputIndex, "content_index": 0,
					"part": map[string]interface{}{
						"type": "output_text", "annotations": []interface{}{}, "logprobs": []interface{}{}, "text": "",
					},
				}))
			}
			events = append(events, responsesTransformerEvent(state, "response.output_text.delta", map[string]interface{}{
				"item_id": itemID, "output_index": outputIndex, "content_index": 0,
				"delta": text, "logprobs": []interface{}{},
			}))
			textState["text"] = shared.GetString(textState, "text", "") + text
			textState["outputIndex"] = outputIndex
			state["_responsesText"] = textState
		}
	}

	if finishReason, ok := choice["finish_reason"].(string); ok && finishReason != "" {
		state["finishReason"] = finishReason
		if textState, ok := state["_responsesText"].(map[string]interface{}); ok && textState["itemAdded"] == true && textState["itemDone"] != true {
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

func responsesTransformerEvent(state map[string]interface{}, eventType string, data map[string]interface{}) map[string]interface{} {
	data["type"] = eventType
	sequence := shared.GetInt(state, "seq", 0) + 1
	state["seq"] = sequence
	data["sequence_number"] = sequence
	return data
}

func responsesTransformerResponseState(state map[string]interface{}, status string, output []interface{}) map[string]interface{} {
	return map[string]interface{}{
		"id": shared.GetString(state, "responseId", ""), "object": "response",
		"created_at": shared.GetInt(state, "created", 0), "status": status,
		"background": false, "error": nil, "output": output,
	}
}

func responsesTransformerStringMap(state map[string]interface{}, key string) map[string]interface{} {
	if value, ok := state[key].(map[string]interface{}); ok {
		return value
	}
	value := make(map[string]interface{})
	state[key] = value
	return value
}

func responsesTransformerCloseText(state, textState map[string]interface{}) []map[string]interface{} {
	outputIndex := shared.GetInt(textState, "outputIndex", 0)
	text := shared.GetString(textState, "text", "")
	itemID := "msg_" + shared.GetString(state, "responseId", "") + "_" + strconv.Itoa(outputIndex)
	part := map[string]interface{}{
		"type": "output_text", "annotations": []interface{}{}, "logprobs": []interface{}{}, "text": text,
	}
	item := map[string]interface{}{
		"id": itemID, "type": "message", "content": []interface{}{part},
		"role": "assistant", "status": "completed",
	}
	textState["itemDone"] = true
	return []map[string]interface{}{
		responsesTransformerEvent(state, "response.output_text.done", map[string]interface{}{
			"item_id": itemID, "output_index": outputIndex, "content_index": 0, "text": text, "logprobs": []interface{}{},
		}),
		responsesTransformerEvent(state, "response.content_part.done", map[string]interface{}{
			"item_id": itemID, "output_index": outputIndex, "content_index": 0, "part": part,
		}),
		responsesTransformerEvent(state, "response.output_item.done", map[string]interface{}{
			"output_index": outputIndex, "item": item,
		}),
	}
}

func responsesTransformerComplete(state map[string]interface{}) []map[string]interface{} {
	if state["completedSent"] == true {
		return nil
	}
	state["completedSent"] = true
	output := []interface{}{}
	if textState, ok := state["_responsesText"].(map[string]interface{}); ok && textState["itemDone"] == true {
		outputIndex := shared.GetInt(textState, "outputIndex", 0)
		itemID := "msg_" + shared.GetString(state, "responseId", "") + "_" + strconv.Itoa(outputIndex)
		text := shared.GetString(textState, "text", "")
		output = append(output, map[string]interface{}{
			"id": itemID, "type": "message",
			"content": []interface{}{map[string]interface{}{
				"type": "output_text", "annotations": []interface{}{}, "logprobs": []interface{}{}, "text": text,
			}},
			"role": "assistant", "status": "completed",
		})
	}
	response := responsesTransformerResponseState(state, "completed", output)
	response["usage"] = state["usage"]
	return []map[string]interface{}{
		responsesTransformerEvent(state, "response.completed", map[string]interface{}{"response": response}),
	}
}

func responsesTransformerNormalizeUsage(raw map[string]interface{}) map[string]interface{} {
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
	inputDetails := map[string]interface{}{"cached_tokens": 0}
	if details, ok := raw["input_tokens_details"].(map[string]interface{}); ok {
		inputDetails["cached_tokens"] = shared.NormalizeTokenCount(details["cached_tokens"])
	} else if details, ok := raw["prompt_tokens_details"].(map[string]interface{}); ok {
		inputDetails["cached_tokens"] = shared.NormalizeTokenCount(details["cached_tokens"])
	}
	outputDetails := map[string]interface{}{"reasoning_tokens": 0}
	if details, ok := raw["output_tokens_details"].(map[string]interface{}); ok {
		outputDetails["reasoning_tokens"] = shared.NormalizeTokenCount(details["reasoning_tokens"])
	} else if details, ok := raw["completion_tokens_details"].(map[string]interface{}); ok {
		outputDetails["reasoning_tokens"] = shared.NormalizeTokenCount(details["reasoning_tokens"])
	}
	return map[string]interface{}{
		"input_tokens": input, "input_tokens_details": inputDetails,
		"output_tokens": output, "output_tokens_details": outputDetails, "total_tokens": total,
	}
}

func init() {
	translator.Register(translator.FormatOpenAI, translator.FormatOpenAIResponses, nil, responsesTransformerResponse)
}

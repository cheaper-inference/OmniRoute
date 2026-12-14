package response

import (
	"encoding/json"

	"omniroute/internal/translator"
	"omniroute/internal/translator/response/shared"
)

func openaiToGeminiResponse(chunk map[string]interface{}, stateMap map[string]interface{}) (map[string]interface{}, error) {
	return openAIToGeminiChunk(chunk, stateMap, false), nil
}

func init() {
	translator.Register(translator.FormatOpenAI, translator.FormatGemini, nil, openaiToGeminiResponse)
}

func openAIToGeminiChunk(chunk, state map[string]interface{}, antigravity bool) map[string]interface{} {
	if chunk == nil {
		return nil
	}
	if state == nil {
		state = make(map[string]interface{})
	}
	choices, _ := chunk["choices"].([]interface{})
	if len(choices) == 0 {
		return nil
	}
	choice, _ := choices[0].(map[string]interface{})
	if choice == nil {
		return nil
	}
	delta, _ := choice["delta"].(map[string]interface{})
	if delta == nil {
		delta = map[string]interface{}{}
	}
	parts := make([]interface{}, 0, 3)
	if reasoning := readReasoningText(delta); reasoning != "" {
		parts = append(parts, map[string]interface{}{"text": reasoning, "thought": true})
	}
	if content, ok := delta["content"].(string); ok && content != "" {
		parts = append(parts, map[string]interface{}{"text": content})
	}
	if calls, ok := delta["tool_calls"].([]interface{}); ok {
		accum := getOpenAIToolCallAccum(state)
		for _, raw := range calls {
			call, ok := raw.(map[string]interface{})
			if !ok {
				continue
			}
			index := resolveOpenAIToolCallIndex(accum, call)
			entry, ok := accum[index]
			if !ok {
				entry = map[string]interface{}{}
				accum[index] = entry
			}
			if id, ok := call["id"].(string); ok {
				entry["id"] = id
			}
			if function, ok := call["function"].(map[string]interface{}); ok {
				entry["name"] = shared.GetString(entry, "name", "") + shared.GetString(function, "name", "")
				entry["arguments"] = shared.GetString(entry, "arguments", "") + shared.GetString(function, "arguments", "")
			}
		}
		state["_geminiToolCalls"] = accum
	}
	finishReason, _ := choice["finish_reason"].(string)
	if finishReason != "" {
		for _, entry := range getOpenAIToolCallAccum(state) {
			args := map[string]interface{}{}
			if raw := shared.GetString(entry, "arguments", ""); raw != "" {
				_ = json.Unmarshal([]byte(raw), &args)
			}
			parts = append(parts, map[string]interface{}{
				"functionCall": map[string]interface{}{
					"name": shared.GetString(entry, "name", ""),
					"args": args,
				},
			})
		}
		state["_geminiToolCalls"] = map[int]map[string]interface{}{}
	}
	if len(parts) == 0 && finishReason == "" {
		return nil
	}
	if len(parts) == 0 {
		parts = append(parts, map[string]interface{}{"text": ""})
	}

	candidate := map[string]interface{}{
		"content": map[string]interface{}{"role": "model", "parts": parts},
		"index":   0,
	}
	if finishReason != "" {
		candidate["finishReason"] = shared.OpenAIToGeminiFinishReason(finishReason)
	}
	body := map[string]interface{}{"candidates": []interface{}{candidate}}
	if usage, ok := chunk["usage"].(map[string]interface{}); ok && finishReason != "" {
		body["usageMetadata"] = shared.BuildGeminiUsageMetadata(usage)
		body["modelVersion"] = shared.GetString(chunk, "model", "")
	}
	if !antigravity {
		return body
	}
	if state["_antigravityResponseId"] == nil {
		state["_antigravityResponseId"] = shared.GetString(chunk, "id", "")
	}
	if state["_antigravityModel"] == nil {
		state["_antigravityModel"] = shared.GetString(chunk, "model", "")
	}
	response := map[string]interface{}{
		"candidates":   body["candidates"],
		"modelVersion": state["_antigravityModel"],
		"responseId":   state["_antigravityResponseId"],
	}
	if usage := body["usageMetadata"]; usage != nil {
		response["usageMetadata"] = usage
	}
	return map[string]interface{}{"response": response}
}

func getOpenAIToolCallAccum(state map[string]interface{}) map[int]map[string]interface{} {
	if accum, ok := state["_geminiToolCalls"].(map[int]map[string]interface{}); ok {
		return accum
	}
	accum := map[int]map[string]interface{}{}
	state["_geminiToolCalls"] = accum
	return accum
}

func resolveOpenAIToolCallIndex(accum map[int]map[string]interface{}, call map[string]interface{}) int {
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

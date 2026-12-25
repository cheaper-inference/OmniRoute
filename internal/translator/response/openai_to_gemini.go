package response

import (
	"encoding/json"

	"omniroute/internal/translator"
	"omniroute/internal/translator/response/shared"
)

func openaiToGeminiResponse(chunk map[string]any, stateMap map[string]any) (map[string]any, error) {
	return openAIToGeminiChunk(chunk, stateMap, false), nil
}

func init() {
	translator.Register(translator.FormatOpenAI, translator.FormatGemini, nil, openaiToGeminiResponse)
}

func openAIToGeminiChunk(chunk, state map[string]any, antigravity bool) map[string]any {
	if chunk == nil {
		return nil
	}
	if state == nil {
		state = make(map[string]any)
	}
	choices, _ := chunk["choices"].([]any)
	if len(choices) == 0 {
		return nil
	}
	choice, _ := choices[0].(map[string]any)
	if choice == nil {
		return nil
	}
	delta, _ := choice["delta"].(map[string]any)
	if delta == nil {
		delta = map[string]any{}
	}
	parts := make([]any, 0, 3)
	if reasoning := readReasoningText(delta); reasoning != "" {
		parts = append(parts, map[string]any{"text": reasoning, "thought": true})
	}
	if content, ok := delta["content"].(string); ok && content != "" {
		parts = append(parts, map[string]any{"text": content})
	}
	if calls, ok := delta["tool_calls"].([]any); ok {
		accum := getOpenAIToolCallAccum(state)
		for _, raw := range calls {
			call, ok := raw.(map[string]any)
			if !ok {
				continue
			}
			index := resolveOpenAIToolCallIndex(accum, call)
			entry, ok := accum[index]
			if !ok {
				entry = map[string]any{}
				accum[index] = entry
			}
			if id, ok := call["id"].(string); ok {
				entry["id"] = id
			}
			if function, ok := call["function"].(map[string]any); ok {
				entry["name"] = shared.GetString(entry, "name", "") + shared.GetString(function, "name", "")
				entry["arguments"] = shared.GetString(entry, "arguments", "") + shared.GetString(function, "arguments", "")
			}
		}
		state["_geminiToolCalls"] = accum
	}
	finishReason, _ := choice["finish_reason"].(string)
	if finishReason != "" {
		for _, entry := range getOpenAIToolCallAccum(state) {
			args := map[string]any{}
			if raw := shared.GetString(entry, "arguments", ""); raw != "" {
				_ = json.Unmarshal([]byte(raw), &args)
			}
			parts = append(parts, map[string]any{
				"functionCall": map[string]any{
					"name": shared.GetString(entry, "name", ""),
					"args": args,
				},
			})
		}
		state["_geminiToolCalls"] = map[int]map[string]any{}
	}
	if len(parts) == 0 && finishReason == "" {
		return nil
	}
	if len(parts) == 0 {
		parts = append(parts, map[string]any{"text": ""})
	}

	candidate := map[string]any{
		"content": map[string]any{"role": "model", "parts": parts},
		"index":   0,
	}
	if finishReason != "" {
		candidate["finishReason"] = shared.OpenAIToGeminiFinishReason(finishReason)
	}
	body := map[string]any{"candidates": []any{candidate}}
	if usage, ok := chunk["usage"].(map[string]any); ok && finishReason != "" {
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
	response := map[string]any{
		"candidates":   body["candidates"],
		"modelVersion": state["_antigravityModel"],
		"responseId":   state["_antigravityResponseId"],
	}
	if usage := body["usageMetadata"]; usage != nil {
		response["usageMetadata"] = usage
	}
	return map[string]any{"response": response}
}

func getOpenAIToolCallAccum(state map[string]any) map[int]map[string]any {
	if accum, ok := state["_geminiToolCalls"].(map[int]map[string]any); ok {
		return accum
	}
	accum := map[int]map[string]any{}
	state["_geminiToolCalls"] = accum
	return accum
}

func resolveOpenAIToolCallIndex(accum map[int]map[string]any, call map[string]any) int {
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

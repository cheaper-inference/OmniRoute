package response

import (
	"omniroute/internal/translator"
	"omniroute/internal/translator/helpers"
	"omniroute/internal/translator/response/shared"
)

// geminiToOpenAIState holds per-request state for gemini-to-openai translation.
type geminiToOpenAIState struct {
	MessageID     string
	Model         string
	FunctionIndex int
}

// newGeminiToOpenAIState creates a new state for gemini-to-openai translation.
func newGeminiToOpenAIState() *geminiToOpenAIState {
	return &geminiToOpenAIState{}
}

// geminiToOpenAIResponse translates a Gemini response chunk to OpenAI format.
func geminiToOpenAIResponse(chunk map[string]interface{}, stateMap map[string]interface{}) (map[string]interface{}, error) {
	results, err := geminiToOpenAIResponseEvents(chunk, stateMap)
	if err != nil || len(results) == 0 {
		return nil, err
	}
	return results[0], nil
}

func geminiToOpenAIResponseEvents(chunk map[string]interface{}, stateMap map[string]interface{}) ([]map[string]interface{}, error) {
	if chunk == nil {
		return nil, nil
	}
	if stateMap == nil {
		stateMap = make(map[string]interface{})
	}

	state := geminiToOpenAIStateFromMap(stateMap)
	if state == nil {
		state = newGeminiToOpenAIState()
	}

	response := chunk
	if wrapper, ok := chunk["response"].(map[string]interface{}); ok {
		response = wrapper
	}
	if response == nil {
		return nil, nil
	}

	candidate := geminiToOpenAIGetFirstCandidate(response)
	if candidate == nil {
		return nil, nil
	}

	results := []map[string]interface{}{}

	if state.MessageID == "" {
		state.MessageID = "msg_" + helpers.CurrentTimestampString()
		state.Model = "gemini"
		state.FunctionIndex = 0
		results = append(results, map[string]interface{}{
			"id":      "chatcmpl-" + state.MessageID,
			"object":  "chat.completion.chunk",
			"created": helpers.CurrentUnixTimestamp(),
			"model":   state.Model,
			"choices": []interface{}{
				map[string]interface{}{
					"index":         0,
					"delta":         map[string]interface{}{"role": "assistant"},
					"finish_reason": nil,
				},
			},
		})
	}

	content, _ := candidate["content"].(map[string]interface{})
	if parts, ok := content["parts"].([]interface{}); ok {
		for _, part := range parts {
			if partMap, ok := part.(map[string]interface{}); ok {
				if text := partMap["text"]; text != nil {
					results = append(results, map[string]interface{}{
						"id":      "chatcmpl-" + state.MessageID,
						"object":  "chat.completion.chunk",
						"created": helpers.CurrentUnixTimestamp(),
						"model":   state.Model,
						"choices": []interface{}{
							map[string]interface{}{
								"index":         0,
								"delta":         map[string]interface{}{"content": text},
								"finish_reason": nil,
							},
						},
					})
				}
			}
		}
	}

	if finishReason, ok := candidate["finishReason"].(string); ok && finishReason != "" {
		usage := map[string]interface{}{}
		if metadata, ok := response["usageMetadata"].(map[string]interface{}); ok {
			usage["prompt_tokens"] = shared.NormalizeTokenCount(metadata["promptTokenCount"])
			usage["completion_tokens"] = shared.NormalizeTokenCount(metadata["candidatesTokenCount"])
			usage["total_tokens"] = shared.NormalizeTokenCount(metadata["totalTokenCount"])
		}
		results = append(results, map[string]interface{}{
			"id":      "chatcmpl-" + state.MessageID,
			"object":  "chat.completion.chunk",
			"created": helpers.CurrentUnixTimestamp(),
			"model":   state.Model,
			"choices": []interface{}{
				map[string]interface{}{
					"index":         0,
					"delta":         map[string]interface{}{},
					"finish_reason": "stop",
				},
			},
			"usage": usage,
		})
	}

	for key, value := range geminiToOpenAIStateToMap(state) {
		stateMap[key] = value
	}
	return results, nil
}

func geminiToOpenAIGetFirstCandidate(response map[string]interface{}) map[string]interface{} {
	if candidates, ok := response["candidates"].([]interface{}); ok && len(candidates) > 0 {
		if candidate, ok := candidates[0].(map[string]interface{}); ok {
			return candidate
		}
	}
	return nil
}

func geminiToOpenAIStateFromMap(stateMap map[string]interface{}) *geminiToOpenAIState {
	if stateMap == nil {
		return nil
	}
	state := newGeminiToOpenAIState()
	if v, ok := stateMap["messageId"].(string); ok {
		state.MessageID = v
	}
	if v, ok := stateMap["model"].(string); ok {
		state.Model = v
	}
	if v, ok := stateMap["functionIndex"].(float64); ok {
		state.FunctionIndex = int(v)
	}
	return state
}

func geminiToOpenAIStateToMap(state *geminiToOpenAIState) map[string]interface{} {
	if state == nil {
		return nil
	}
	return map[string]interface{}{
		"messageId":     state.MessageID,
		"model":         state.Model,
		"functionIndex": state.FunctionIndex,
	}
}

func init() {
	translator.Register(translator.FormatGemini, translator.FormatOpenAI, nil, geminiToOpenAIResponse)
}

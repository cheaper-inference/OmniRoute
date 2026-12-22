package response

import (
	"encoding/json"
	"maps"
	"strconv"

	"omniroute/internal/translator"
	"omniroute/internal/translator/helpers"
	"omniroute/internal/translator/response/shared"
)

// geminiToOpenAIState holds per-request state for gemini-to-openai translation.
type geminiToOpenAIState struct {
	MessageID     string
	Model         string
	FunctionIndex int
	HasToolCalls  bool
}

// newGeminiToOpenAIState creates a new state for gemini-to-openai translation.
func newGeminiToOpenAIState() *geminiToOpenAIState {
	return &geminiToOpenAIState{}
}

// geminiToOpenAIResponse translates a Gemini response chunk to OpenAI format.
func geminiToOpenAIResponse(chunk map[string]any, stateMap map[string]any) (map[string]any, error) {
	results, err := geminiToOpenAIResponseEvents(chunk, stateMap)
	if err != nil || len(results) == 0 {
		return nil, err
	}
	return results[0], nil
}

func geminiToOpenAIResponseEvents(chunk map[string]any, stateMap map[string]any) ([]map[string]any, error) {
	if chunk == nil {
		return nil, nil
	}
	if stateMap == nil {
		stateMap = make(map[string]any)
	}

	state := geminiToOpenAIStateFromMap(stateMap)
	if state == nil {
		state = newGeminiToOpenAIState()
	}

	response := chunk
	if wrapper, ok := chunk["response"].(map[string]any); ok {
		response = wrapper
	}
	if response == nil {
		return nil, nil
	}

	candidate := geminiToOpenAIGetFirstCandidate(response)
	if candidate == nil {
		return nil, nil
	}

	results := []map[string]any{}

	if state.MessageID == "" {
		state.MessageID = "msg_" + helpers.CurrentTimestampString()
		state.Model = "gemini"
		state.FunctionIndex = 0
		results = append(results, map[string]any{
			"id":      "chatcmpl-" + state.MessageID,
			"object":  "chat.completion.chunk",
			"created": helpers.CurrentUnixTimestamp(),
			"model":   state.Model,
			"choices": []any{
				map[string]any{
					"index":         0,
					"delta":         map[string]any{"role": "assistant"},
					"finish_reason": nil,
				},
			},
		})
	}

	content, _ := candidate["content"].(map[string]any)
	if parts, ok := content["parts"].([]any); ok {
		for _, part := range parts {
			if partMap, ok := part.(map[string]any); ok {
				if text := partMap["text"]; text != nil {
					deltaKey := "content"
					if partMap["thought"] == true {
						deltaKey = "reasoning_content"
					}
					results = append(results, map[string]any{
						"id":      "chatcmpl-" + state.MessageID,
						"object":  "chat.completion.chunk",
						"created": helpers.CurrentUnixTimestamp(),
						"model":   state.Model,
						"choices": []any{
							map[string]any{
								"index":         0,
								"delta":         map[string]any{deltaKey: text},
								"finish_reason": nil,
							},
						},
					})
				}
				if call, ok := partMap["functionCall"].(map[string]any); ok {
					idx := state.FunctionIndex
					state.FunctionIndex++
					state.HasToolCalls = true
					callID := shared.GetString(call, "id", "")
					if callID == "" {
						callID = "call_" + helpers.CurrentTimestampString() + "_" + strconv.Itoa(idx)
					}
					args := call["args"]
					if args == nil {
						args = map[string]any{}
					}
					encoded, err := json.Marshal(args)
					if err != nil {
						return nil, err
					}
					results = append(results, map[string]any{
						"id":      "chatcmpl-" + state.MessageID,
						"object":  "chat.completion.chunk",
						"created": helpers.CurrentUnixTimestamp(),
						"model":   state.Model,
						"choices": []any{
							map[string]any{
								"index": 0,
								"delta": map[string]any{
									"tool_calls": []any{
										map[string]any{
											"index": idx,
											"id":    callID,
											"type":  "function",
											"function": map[string]any{
												"name":      shared.GetString(call, "name", ""),
												"arguments": string(encoded),
											},
										},
									},
								},
								"finish_reason": nil,
							},
						},
					})
				}
			}
		}
	}

	if finishReason, ok := candidate["finishReason"].(string); ok && finishReason != "" {
		usage := map[string]any{}
		if metadata, ok := response["usageMetadata"].(map[string]any); ok {
			usage["prompt_tokens"] = shared.NormalizeTokenCount(metadata["promptTokenCount"])
			usage["completion_tokens"] = shared.NormalizeTokenCount(metadata["candidatesTokenCount"])
			usage["total_tokens"] = shared.NormalizeTokenCount(metadata["totalTokenCount"])
		}
		outFinish := "stop"
		switch finishReason {
		case "SAFETY", "RECITATION", "BLOCKLIST", "PROHIBITED_CONTENT", "SPII":
			outFinish = "content_filter"
		default:
			if state.HasToolCalls {
				outFinish = "tool_calls"
			} else if finishReason == "MAX_TOKENS" {
				outFinish = "length"
			}
		}
		results = append(results, map[string]any{
			"id":      "chatcmpl-" + state.MessageID,
			"object":  "chat.completion.chunk",
			"created": helpers.CurrentUnixTimestamp(),
			"model":   state.Model,
			"choices": []any{
				map[string]any{
					"index":         0,
					"delta":         map[string]any{},
					"finish_reason": outFinish,
				},
			},
			"usage": usage,
		})
	}

	maps.Copy(stateMap, geminiToOpenAIStateToMap(state))
	return results, nil
}

func geminiToOpenAIGetFirstCandidate(response map[string]any) map[string]any {
	if candidates, ok := response["candidates"].([]any); ok && len(candidates) > 0 {
		if candidate, ok := candidates[0].(map[string]any); ok {
			return candidate
		}
	}
	return nil
}

func geminiToOpenAIStateFromMap(stateMap map[string]any) *geminiToOpenAIState {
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
	state.FunctionIndex = shared.GetInt(stateMap, "functionIndex", 0)
	if v, ok := stateMap["hasToolCalls"].(bool); ok {
		state.HasToolCalls = v
	}
	return state
}

func geminiToOpenAIStateToMap(state *geminiToOpenAIState) map[string]any {
	if state == nil {
		return nil
	}
	return map[string]any{
		"messageId":     state.MessageID,
		"model":         state.Model,
		"functionIndex": state.FunctionIndex,
		"hasToolCalls":  state.HasToolCalls,
	}
}

func init() {
	translator.Register(translator.FormatGemini, translator.FormatOpenAI, nil, geminiToOpenAIResponse)
}

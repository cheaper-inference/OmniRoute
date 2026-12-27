package response

import (
	"encoding/json"
	"maps"
	"math"
	"regexp"
	"strconv"
	"strings"

	"omniroute/internal/translator"
	"omniroute/internal/translator/helpers"
	"omniroute/internal/translator/response/shared"
)

var (
	upstreamErrBearerRe     = regexp.MustCompile(`(?i)\b(Bearer)\s+[A-Za-z0-9._~+/=-]+`)
	upstreamErrSkTokenRe    = regexp.MustCompile(`\bsk-[A-Za-z0-9_-]{8,}\b`)
	upstreamErrUrlInfoRe    = regexp.MustCompile(`(https?://)([^:/@\s]+):([^@/\s]+)@`)
	upstreamErrQueryKeyRe   = regexp.MustCompile(`(?i)([?&](?:key|api_key|token|access_token|secret)=)[^&\s]+`)
)

// UpstreamStreamError represents a structured upstream error envelope received
// mid-stream during response translation.
type UpstreamStreamError struct {
	StatusCode int
	Code       string
	Status     string
	Message    string
}

func (e *UpstreamStreamError) Error() string {
	if e == nil || e.Message == "" {
		return "Upstream failure"
	}
	return e.Message
}

func (e *UpstreamStreamError) HTTPStatus() int {
	if e == nil || e.StatusCode < 400 || e.StatusCode > 599 {
		return 502
	}
	return e.StatusCode
}

func sanitizeUpstreamErrorMessage(msg any) string {
	raw := strings.TrimSpace(helpers.SanitizeErrorMessage(msg))
	if raw == "" {
		return "Gemini upstream failure"
	}
	if len(raw) > 4096 {
		raw = raw[:4096]
	}
	lines := strings.Split(raw, "\n")
	clean := make([]string, 0, len(lines))
	for _, line := range lines {
		trimmed := strings.TrimSpace(line)
		if strings.HasPrefix(trimmed, "at ") ||
			strings.HasPrefix(trimmed, "goroutine ") ||
			strings.Contains(trimmed, ".go:") ||
			strings.Contains(trimmed, ".ts:") ||
			strings.Contains(trimmed, ".js:") {
			continue
		}
		clean = append(clean, line)
	}
	cleaned := strings.TrimSpace(strings.Join(clean, "\n"))
	cleaned = upstreamErrUrlInfoRe.ReplaceAllString(cleaned, "${1}[REDACTED]:[REDACTED]@")
	cleaned = upstreamErrQueryKeyRe.ReplaceAllString(cleaned, "${1}[REDACTED]")
	cleaned = upstreamErrBearerRe.ReplaceAllString(cleaned, "${1} [REDACTED]")
	cleaned = upstreamErrSkTokenRe.ReplaceAllString(cleaned, "[REDACTED]")
	if cleaned == "" {
		return "Gemini upstream failure"
	}
	return cleaned
}

func parseGeminiUpstreamError(errMap map[string]any) *UpstreamStreamError {
	statusCode := helpers.ResolveStreamErrorFrameStatus(errMap)
	rpcStatus := shared.GetString(errMap, "status", "")
	if statusCode == 502 && rpcStatus != "" {
		switch rpcStatus {
		case "INVALID_ARGUMENT", "FAILED_PRECONDITION", "OUT_OF_RANGE":
			statusCode = 400
		case "ALREADY_EXISTS", "ABORTED":
			statusCode = 409
		case "UNIMPLEMENTED":
			statusCode = 501
		}
	}
	code := rpcStatus
	if code == "" {
		if rawCode, ok := parseNonNegativeTokenCount(errMap["code"]); ok && rawCode > 0 {
			code = strconv.Itoa(rawCode)
		} else if statusCode == 429 {
			code = "rate_limit_exceeded"
		} else {
			code = "bad_gateway"
		}
	}
	return &UpstreamStreamError{
		StatusCode: statusCode,
		Code:       code,
		Status:     rpcStatus,
		Message:    sanitizeUpstreamErrorMessage(errMap["message"]),
	}
}

func parseNonNegativeTokenCount(value any) (int, bool) {
	switch v := value.(type) {
	case int:
		if v >= 0 {
			return v, true
		}
	case int64:
		if v >= 0 {
			return int(v), true
		}
	case float64:
		if !math.IsNaN(v) && !math.IsInf(v, 0) && v >= 0 {
			return int(v), true
		}
	case json.Number:
		if i, err := v.Int64(); err == nil && i >= 0 {
			return int(i), true
		}
		if f, err := v.Float64(); err == nil && !math.IsNaN(f) && !math.IsInf(f, 0) && f >= 0 {
			return int(f), true
		}
	case string:
		s := strings.TrimSpace(v)
		if s == "" {
			return 0, false
		}
		if i, err := strconv.Atoi(s); err == nil && i >= 0 {
			return i, true
		}
		if f, err := strconv.ParseFloat(s, 64); err == nil && !math.IsNaN(f) && !math.IsInf(f, 0) && f >= 0 {
			return int(f), true
		}
	}
	return 0, false
}

// geminiToOpenAIState holds per-request state for gemini-to-openai translation.
type geminiToOpenAIState struct {
	MessageID        string
	Model            string
	FunctionIndex    int
	HasToolCalls     bool
	FinishReason     string
	HasUsage         bool
	PromptTokens     int
	CandidatesTokens int
	ThoughtsTokens   int
	TotalTokens      int
	CachedTokens     int
}

// newGeminiToOpenAIState creates a new state for gemini-to-openai translation.
func newGeminiToOpenAIState() *geminiToOpenAIState {
	return &geminiToOpenAIState{
		PromptTokens:     -1,
		CandidatesTokens: -1,
		ThoughtsTokens:   -1,
		TotalTokens:      -1,
		CachedTokens:     -1,
	}
}

func (s *geminiToOpenAIState) recordUsage(metadata map[string]any) {
	if s == nil || metadata == nil {
		return
	}
	s.HasUsage = true
	if v, ok := parseNonNegativeTokenCount(metadata["promptTokenCount"]); ok {
		s.PromptTokens = v
	}
	if v, ok := parseNonNegativeTokenCount(metadata["candidatesTokenCount"]); ok {
		s.CandidatesTokens = v
	}
	if v, ok := parseNonNegativeTokenCount(metadata["thoughtsTokenCount"]); ok {
		s.ThoughtsTokens = v
	}
	if v, ok := parseNonNegativeTokenCount(metadata["totalTokenCount"]); ok {
		s.TotalTokens = v
	}
	if rawCached, hasCached := metadata["cachedContentTokenCount"]; hasCached {
		if v, ok := parseNonNegativeTokenCount(rawCached); ok {
			s.CachedTokens = v
		} else {
			s.CachedTokens = -1
		}
	}
}

func (s *geminiToOpenAIState) buildUsageMap() map[string]any {
	if s == nil || !s.HasUsage {
		return map[string]any{}
	}
	prompt := max(0, s.PromptTokens)
	thoughts := max(0, s.ThoughtsTokens)
	total := max(0, s.TotalTokens)
	candidates := max(0, s.CandidatesTokens)
	if s.CandidatesTokens < 0 && total > 0 {
		candidates = max(0, total-prompt-thoughts)
	}
	completion := candidates + thoughts
	outTotal := total
	if outTotal == 0 {
		outTotal = prompt + completion
	}
	usage := map[string]any{
		"prompt_tokens":     prompt,
		"completion_tokens": completion,
		"total_tokens":      outTotal,
	}
	if thoughts > 0 {
		usage["completion_tokens_details"] = map[string]any{
			"reasoning_tokens": thoughts,
		}
	}
	if s.CachedTokens >= 0 && s.CachedTokens <= prompt {
		if s.CachedTokens > 0 {
			usage["prompt_tokens_details"] = map[string]any{
				"cached_tokens": s.CachedTokens,
			}
		}
	}
	return usage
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
	defer func() {
		maps.Copy(stateMap, geminiToOpenAIStateToMap(state))
	}()

	response := chunk
	if wrapper, ok := chunk["response"].(map[string]any); ok {
		response = wrapper
	}
	if response == nil {
		return nil, nil
	}

	usageMeta, _ := response["usageMetadata"].(map[string]any)
	if usageMeta == nil {
		usageMeta, _ = chunk["usageMetadata"].(map[string]any)
	}

	candidate := geminiToOpenAIGetFirstCandidate(response)
	if candidate == nil {
		errObj, _ := response["error"].(map[string]any)
		if errObj == nil {
			errObj, _ = chunk["error"].(map[string]any)
		}
		if errObj != nil {
			return nil, parseGeminiUpstreamError(errObj)
		}

		if usageMeta != nil {
			state.recordUsage(usageMeta)
		}

		promptFeedback, _ := response["promptFeedback"].(map[string]any)
		if promptFeedback == nil {
			promptFeedback, _ = chunk["promptFeedback"].(map[string]any)
		}
		if promptFeedback != nil {
			if state.FinishReason != "" {
				return nil, nil
			}
			results := make([]map[string]any, 0, 2)
			if state.MessageID == "" {
				state.MessageID = shared.GetString(response, "responseId", "msg_"+helpers.CurrentTimestampString())
				state.Model = shared.GetString(response, "modelVersion", "gemini")
				state.FunctionIndex = 0
				results = append(results, map[string]any{
					"id":      "chatcmpl-" + state.MessageID,
					"object":  "chat.completion.chunk",
					"created": helpers.CurrentUnixTimestamp(),
					"model":   state.Model,
					"choices": []any{
						map[string]any{
							"index":         0,
							"delta":         map[string]any{"role": "assistant", "content": ""},
							"finish_reason": nil,
						},
					},
				})
			}
			finishChunk := map[string]any{
				"id":      "chatcmpl-" + state.MessageID,
				"object":  "chat.completion.chunk",
				"created": helpers.CurrentUnixTimestamp(),
				"model":   state.Model,
				"choices": []any{
					map[string]any{
						"index":         0,
						"delta":         map[string]any{},
						"finish_reason": "content_filter",
					},
				},
			}
			if state.HasUsage {
				finishChunk["usage"] = state.buildUsageMap()
			}
			results = append(results, finishChunk)
			state.FinishReason = "content_filter"
			return results, nil
		}

		if usageMeta != nil && state.FinishReason != "" && state.MessageID != "" {
			return []map[string]any{
				{
					"id":      "chatcmpl-" + state.MessageID,
					"object":  "chat.completion.chunk",
					"created": helpers.CurrentUnixTimestamp(),
					"model":   state.Model,
					"choices": []any{},
					"usage":   state.buildUsageMap(),
				},
			}, nil
		}
		return nil, nil
	}

	if usageMeta != nil {
		state.recordUsage(usageMeta)
	}

	results := []map[string]any{}

	if state.MessageID == "" {
		state.MessageID = shared.GetString(response, "responseId", "msg_"+helpers.CurrentTimestampString())
		state.Model = shared.GetString(response, "modelVersion", "gemini")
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
		if state.FinishReason != "" {
			if usageMeta != nil {
				results = append(results, map[string]any{
					"id":      "chatcmpl-" + state.MessageID,
					"object":  "chat.completion.chunk",
					"created": helpers.CurrentUnixTimestamp(),
					"model":   state.Model,
					"choices": []any{},
					"usage":   state.buildUsageMap(),
				})
			}
			return results, nil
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
		finishChunk := map[string]any{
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
		}
		if state.HasUsage {
			finishChunk["usage"] = state.buildUsageMap()
		}
		results = append(results, finishChunk)
		state.FinishReason = outFinish
	}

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
	if v, ok := stateMap["finishReason"].(string); ok {
		state.FinishReason = v
	}
	if v, ok := stateMap["hasUsage"].(bool); ok {
		state.HasUsage = v
	}
	state.PromptTokens = shared.GetInt(stateMap, "geminiPromptTokens", -1)
	state.CandidatesTokens = shared.GetInt(stateMap, "geminiCandidatesTokens", -1)
	state.ThoughtsTokens = shared.GetInt(stateMap, "geminiThoughtsTokens", -1)
	state.TotalTokens = shared.GetInt(stateMap, "geminiTotalTokens", -1)
	state.CachedTokens = shared.GetInt(stateMap, "geminiCachedTokens", -1)
	return state
}

func geminiToOpenAIStateToMap(state *geminiToOpenAIState) map[string]any {
	if state == nil {
		return nil
	}
	return map[string]any{
		"messageId":              state.MessageID,
		"model":                  state.Model,
		"functionIndex":          state.FunctionIndex,
		"hasToolCalls":           state.HasToolCalls,
		"finishReason":           state.FinishReason,
		"hasUsage":               state.HasUsage,
		"geminiPromptTokens":     state.PromptTokens,
		"geminiCandidatesTokens": state.CandidatesTokens,
		"geminiThoughtsTokens":   state.ThoughtsTokens,
		"geminiTotalTokens":      state.TotalTokens,
		"geminiCachedTokens":     state.CachedTokens,
	}
}

func init() {
	translator.Register(translator.FormatGemini, translator.FormatOpenAI, nil, geminiToOpenAIResponse)
}

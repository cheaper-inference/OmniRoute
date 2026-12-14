package shared

import (
	"encoding/json"
	"strings"
)

// GetString safely gets a string from a map.
func GetString(m map[string]interface{}, key, defaultVal string) string {
	if v, ok := m[key].(string); ok {
		return v
	}
	return defaultVal
}

func GeminiExtraCount(extra map[string]interface{}, key string) int {
	if count, ok := extra[key].(int); ok {
		return count
	}
	return 0
}

// GetInt safely gets an int from a map.
func GetInt(m map[string]interface{}, key string, defaultVal int) int {
	if v, ok := m[key].(float64); ok {
		return int(v)
	}
	if v, ok := m[key].(int); ok {
		return v
	}
	return defaultVal
}

// GetBool safely gets a bool from a map.
func GetBool(m map[string]interface{}, key string, defaultVal bool) bool {
	if v, ok := m[key].(bool); ok {
		return v
	}
	return defaultVal
}

// GetFirstChoice gets the first choice from a chunk.
func GetFirstChoice(chunk map[string]interface{}) map[string]interface{} {
	if choices, ok := chunk["choices"].([]interface{}); ok && len(choices) > 0 {
		if choice, ok := choices[0].(map[string]interface{}); ok {
			return choice
		}
	}
	return nil
}

// GetFirstCandidate gets the first candidate from a response.
func GetFirstCandidate(response map[string]interface{}) map[string]interface{} {
	if candidates, ok := response["candidates"].([]interface{}); ok && len(candidates) > 0 {
		if candidate, ok := candidates[0].(map[string]interface{}); ok {
			return candidate
		}
	}
	return nil
}

// NormalizeToolCallArgs normalizes tool call arguments to JSON string.
func NormalizeToolCallArgs(args interface{}) string {
	if args == nil {
		return "{}"
	}
	if s, ok := args.(string); ok {
		trimmed := strings.TrimSpace(s)
		if trimmed == "" || (!strings.HasPrefix(trimmed, "{") && !strings.HasPrefix(trimmed, "[")) {
			return s
		}
		var parsed interface{}
		if err := json.Unmarshal([]byte(trimmed), &parsed); err == nil {
			if data, err := json.Marshal(parsed); err == nil {
				return string(data)
			}
		}
		return s
	}
	if data, err := json.Marshal(args); err == nil {
		return string(data)
	}
	return "{}"
}

// GeminiCount extracts a non-negative int from a value.
func GeminiCount(value interface{}) int {
	if f, ok := value.(float64); ok && f >= 0 {
		return int(f)
	}
	if i, ok := value.(int); ok && i >= 0 {
		return i
	}
	return -1
}

// ResolveToolCallIndex resolves the tool call index for accumulation.
func ResolveToolCallIndex(accum map[int]map[string]string, tc map[string]interface{}) int {
	if idx, ok := tc["index"].(float64); ok {
		return int(idx)
	}
	if idx, ok := tc["index"].(int); ok {
		return idx
	}
	keys := make([]int, 0, len(accum))
	for k := range accum {
		keys = append(keys, k)
	}
	if len(keys) == 0 {
		return 0
	}
	latest := keys[0]
	for _, k := range keys {
		if k > latest {
			latest = k
		}
	}
	if id, ok := tc["id"].(string); ok && id != "" {
		if entry, ok := accum[latest]; ok && entry["id"] != "" && entry["id"] != id {
			return latest + 1
		}
	}
	return latest
}

// OpenAIErrorToGeminiError converts OpenAI error to Gemini error format.
func OpenAIErrorToGeminiError(error map[string]interface{}) map[string]interface{} {
	httpCode := 502 // Simplified
	rpcStatus := map[int]string{
		400: "INVALID_ARGUMENT",
		401: "UNAUTHENTICATED",
		403: "PERMISSION_DENIED",
		404: "NOT_FOUND",
		429: "RESOURCE_EXHAUSTED",
		500: "INTERNAL",
		503: "UNAVAILABLE",
		504: "DEADLINE_EXCEEDED",
	}[httpCode]
	if rpcStatus == "" {
		if httpCode >= 500 {
			rpcStatus = "UNAVAILABLE"
		} else {
			rpcStatus = "UNKNOWN"
		}
	}
	return map[string]interface{}{
		"error": map[string]interface{}{
			"code":    httpCode,
			"message": GetString(error, "message", "Upstream failure"),
			"status":  rpcStatus,
		},
	}
}

// BuildGeminiUsageMetadata builds Gemini usage metadata from OpenAI usage.
func BuildGeminiUsageMetadata(usage map[string]interface{}) map[string]interface{} {
	extra := GeminiExtraUsageCounts(usage)
	promptTokenCount := NormalizeTokenCount(usage["prompt_tokens"])
	if promptTokenCount == 0 {
		promptTokenCount = NormalizeTokenCount(usage["input_tokens"])
	}
	completionTokens := NormalizeTokenCount(usage["completion_tokens"])
	if completionTokens == 0 {
		completionTokens = NormalizeTokenCount(usage["output_tokens"])
	}

	return map[string]interface{}{
		"promptTokenCount":        promptTokenCount,
		"candidatesTokenCount":    GeminiCandidatesTokenCount(completionTokens, GeminiExtraCount(extra, "thoughtsTokenCount")),
		"totalTokenCount":         NormalizeTokenCount(usage["total_tokens"]),
		"thoughtsTokenCount":      extra["thoughtsTokenCount"],
		"cachedContentTokenCount": extra["cachedContentTokenCount"],
	}
}

func GeminiExtraUsageCounts(usage map[string]interface{}) map[string]interface{} {
	out := map[string]interface{}{}
	completionDetails, _ := usage["completion_tokens_details"].(map[string]interface{})
	reasoningTokens := GetInt(completionDetails, "reasoning_tokens", 0)
	if reasoningTokens == 0 {
		outputDetails, _ := usage["output_tokens_details"].(map[string]interface{})
		reasoningTokens = GetInt(outputDetails, "reasoning_tokens", 0)
	}
	if reasoningTokens > 0 {
		out["thoughtsTokenCount"] = reasoningTokens
	}
	promptDetails, _ := usage["prompt_tokens_details"].(map[string]interface{})
	cachedTokens := GetInt(promptDetails, "cached_tokens", 0)
	if cachedTokens == 0 {
		inputDetails, _ := usage["input_tokens_details"].(map[string]interface{})
		cachedTokens = GetInt(inputDetails, "cached_tokens", 0)
	}
	if cachedTokens > 0 {
		out["cachedContentTokenCount"] = cachedTokens
	}
	return out
}

func GeminiCandidatesTokenCount(completionTokens, thoughtsTokenCount int) int {
	result := completionTokens - thoughtsTokenCount
	if result < 0 {
		return 0
	}
	return result
}

func NormalizeTokenCount(value interface{}) int {
	if f, ok := value.(float64); ok && f >= 0 {
		return int(f)
	}
	if i, ok := value.(int); ok && i >= 0 {
		return i
	}
	if s, ok := value.(string); ok && s != "" {
		var parsed float64
		if err := json.Unmarshal([]byte(s), &parsed); err == nil && parsed >= 0 {
			return int(parsed)
		}
	}
	return 0
}

// OpenAIToGeminiFinishReason converts OpenAI finish_reason to Gemini finishReason.
func OpenAIToGeminiFinishReason(reason string) string {
	switch reason {
	case "stop":
		return "STOP"
	case "length":
		return "MAX_TOKENS"
	case "tool_calls":
		return "STOP"
	case "content_filter":
		return "SAFETY"
	case "error":
		return "OTHER"
	default:
		return "STOP"
	}
}

// ConvertStopReason converts Claude stop_reason to OpenAI finish_reason.
func ConvertStopReason(reason string) string {
	switch reason {
	case "end_turn":
		return "stop"
	case "max_tokens":
		return "length"
	case "tool_use":
		return "tool_calls"
	case "stop_sequence":
		return "stop"
	case "refusal":
		return "content_filter"
	case "model_context_window_exceeded":
		return "length"
	default:
		return "stop"
	}
}

// ToClaudeClientUsage converts usage to Claude client format.
func ToClaudeClientUsage(usage map[string]interface{}) map[string]interface{} {
	if usage == nil {
		return map[string]interface{}{"input_tokens": 0, "output_tokens": 0}
	}
	if usage["reasoning_tokens"] == nil {
		return usage
	}
	clientUsage := map[string]interface{}{}
	for k, v := range usage {
		if k != "reasoning_tokens" {
			clientUsage[k] = v
		}
	}
	return clientUsage
}

package sse

import (
	"math"
	"strings"

	json "github.com/goccy/go-json"
	"github.com/tidwall/gjson"
)

// UsageExtractor extracts usage information from various provider response formats
type UsageExtractor struct{}

// NewUsageExtractor creates a new UsageExtractor
func NewUsageExtractor() *UsageExtractor {
	return &UsageExtractor{}
}

// ExtractUsageFromResponse extracts usage from a response body based on provider format.
// Matches the behavior of extractUsageFromResponse in usageExtractor.ts
func (e *UsageExtractor) ExtractUsageFromResponse(responseBody map[string]interface{}, provider string) map[string]interface{} {
	if responseBody == nil {
		return nil
	}

	providerID := strings.ToLower(provider)
	isClaudeProvider := providerID == "claude" ||
		providerID == "anthropic" ||
		providerID == "vertex" ||
		providerID == "vertex-partner" ||
		strings.HasPrefix(providerID, "anthropic-compatible")

	// OpenAI format (has prompt_tokens / completion_tokens)
	if usage, ok := responseBody["usage"].(map[string]interface{}); ok {
		if _, hasPromptTokens := usage["prompt_tokens"]; hasPromptTokens {
			return e.extractOpenAIUsage(usage, responseBody, providerID)
		}
	}

	// Claude format: known Anthropic provider ids, or any Anthropic Messages body
	if usage, ok := responseBody["usage"].(map[string]interface{}); ok {
		hasInputTokens := usage["input_tokens"] != nil
		hasOutputTokens := usage["output_tokens"] != nil

		isAnthropicMessage := responseBody["type"] == "message" &&
			usage["input_tokens_details"] == nil &&
			usage["prompt_tokens_details"] == nil

		if (hasInputTokens || hasOutputTokens) && (isClaudeProvider || isAnthropicMessage) {
			return e.extractClaudeUsage(usage, isClaudeProvider)
		}
	}

	// OpenAI Responses API format (input_tokens / output_tokens)
	responsesUsage := e.getResponsesUsage(responseBody)
	if responsesUsage != nil {
		if _, hasInputTokens := responsesUsage["input_tokens"]; hasInputTokens {
			return e.extractResponsesUsage(responsesUsage)
		}
		if _, hasOutputTokens := responsesUsage["output_tokens"]; hasOutputTokens {
			return e.extractResponsesUsage(responsesUsage)
		}
	}

	// Gemini format
	usageMetadata := e.getGeminiUsageMetadata(responseBody)
	if usageMetadata != nil {
		return e.extractGeminiUsage(usageMetadata)
	}

	return nil
}

func (e *UsageExtractor) getResponsesUsage(responseBody map[string]interface{}) map[string]interface{} {
	// Check response.usage first (Responses API envelope)
	if resp, ok := responseBody["response"].(map[string]interface{}); ok {
		if usage, ok := resp["usage"].(map[string]interface{}); ok {
			return usage
		}
	}
	// Check top-level usage
	if usage, ok := responseBody["usage"].(map[string]interface{}); ok {
		return usage
	}
	return nil
}

func (e *UsageExtractor) getGeminiUsageMetadata(responseBody map[string]interface{}) map[string]interface{} {
	// Check top-level usageMetadata
	if usage, ok := responseBody["usageMetadata"].(map[string]interface{}); ok {
		return usage
	}
	// Check response.usageMetadata (Antigravity/gemini-cli envelope)
	if resp, ok := responseBody["response"].(map[string]interface{}); ok {
		if usage, ok := resp["usageMetadata"].(map[string]interface{}); ok {
			return usage
		}
	}
	return nil
}

func (e *UsageExtractor) extractOpenAIUsage(usage, responseBody map[string]interface{}, providerID string) map[string]interface{} {
	result := make(map[string]interface{})
	cacheCreation := e.readCacheWriteUsage(usage)

	// Cache creation tokens
	if cacheCreation != nil {
		for k, v := range cacheCreation {
			if k != "total" {
				result[k] = v
			}
		}
	}

	// Basic tokens
	result["prompt_tokens"] = e.toInt(usage["prompt_tokens"])
	result["completion_tokens"] = e.toInt(usage["completion_tokens"])

	// Cached tokens - multiple possible fields
	cachedTokens := e.getFirstNonNil(
		e.getNested(usage, "prompt_tokens_details", "cached_tokens"),
		e.getNested(usage, "input_tokens_details", "cached_tokens"),
		usage["prompt_cache_hit_tokens"],
		usage["cached_tokens"],
		usage["cache_read_input_tokens"],
	)
	if cachedTokens != nil {
		result["cached_tokens"] = cachedTokens
	}

	// Cache creation tokens (only emit when reported)
	if cacheCreation != nil {
		if total, ok := cacheCreation["total"].(float64); ok {
			result["cache_creation_input_tokens"] = total
		}
	}

	// Reasoning tokens
	reasoningTokens := e.getFirstNonNil(
		e.getNested(usage, "completion_tokens_details", "reasoning_tokens"),
		e.getNested(usage, "output_tokens_details", "reasoning_tokens"),
		usage["reasoning_tokens"],
	)
	if reasoningTokens != nil {
		result["reasoning_tokens"] = reasoningTokens
	}

	// xAI cost_in_usd_ticks
	if costTicks, ok := usage["cost_in_usd_ticks"].(float64); ok && costTicks >= 0 {
		result["cost_in_usd_ticks"] = costTicks
	}

	// Provider credits (credit-metered providers)
	if credits, ok := usage["provider_credits"].(float64); ok && credits >= 0 {
		result["provider_credits"] = credits
	}

	// OpenRouter cost
	if cost, ok := usage["cost"].(float64); ok && cost >= 0 {
		result["cost_usd"] = cost
	}

	// Estimated marker
	if estimated, ok := usage["estimated"].(bool); ok && estimated {
		result["estimated"] = true
	}

	result["usage_evidence"] = map[string]interface{}{
		"input":         tokenEvidence(isUsableTokenCounter(usage["prompt_tokens"])),
		"output":        tokenEvidence(isUsableTokenCounter(usage["completion_tokens"])),
		"cacheRead":     tokenEvidence(isUsableTokenCounter(cachedTokens)),
		"cacheCreation": tokenEvidence(cacheCreation != nil),
	}

	return result
}

func (e *UsageExtractor) extractClaudeUsage(usage map[string]interface{}, isClaudeProvider bool) map[string]interface{} {
	result := make(map[string]interface{})

	inputTokens := e.toInt(usage["input_tokens"])
	cacheRead := e.toInt(usage["cache_read_input_tokens"])
	cacheCreation := e.readCacheWriteUsage(usage)
	cacheCreationTotal := 0
	if cacheCreation != nil {
		if total, ok := cacheCreation["total"].(float64); ok {
			cacheCreationTotal = int(total)
		}
	}

	// Total prompt tokens = input + cache_read + cache_creation (per Claude API docs)
	promptTokens := inputTokens + cacheRead + cacheCreationTotal
	result["prompt_tokens"] = promptTokens
	result["completion_tokens"] = e.toInt(usage["output_tokens"])

	// Cache read tokens (only emit when reported for native Claude providers)
	if isClaudeProvider || usage["cache_read_input_tokens"] != nil {
		result["cache_read_input_tokens"] = cacheRead
	}

	// Cache creation tokens (only emit when reported)
	if isClaudeProvider || usage["cache_creation_input_tokens"] != nil {
		result["cache_creation_input_tokens"] = cacheCreationTotal
	}

	// Reasoning tokens (thinking_tokens for Anthropic, reasoning_tokens for others)
	reasoningTokens := e.getFirstNonNil(
		e.getNested(usage, "output_tokens_details", "thinking_tokens"),
		e.getNested(usage, "output_tokens_details", "reasoning_tokens"),
		usage["reasoning_tokens"],
	)
	if reasoningTokens != nil {
		result["reasoning_tokens"] = reasoningTokens
	}

	// Cache creation fields
	if cacheCreation != nil {
		for k, v := range cacheCreation {
			if k != "total" { // total already handled
				result[k] = v
			}
		}
	}

	return result
}

func (e *UsageExtractor) extractResponsesUsage(usage map[string]interface{}) map[string]interface{} {
	result := make(map[string]interface{})

	// Cache creation fields
	if cacheCreation := e.readCacheWriteUsage(usage); cacheCreation != nil {
		for k, v := range cacheCreation {
			result[k] = v
		}
	}

	// Provider credits
	if credits, ok := usage["provider_credits"].(float64); ok && credits >= 0 {
		result["provider_credits"] = credits
	}

	// Cost ticks
	if costTicks, ok := usage["cost_in_usd_ticks"].(float64); ok && costTicks >= 0 {
		result["cost_in_usd_ticks"] = costTicks
	}

	// Basic tokens
	result["prompt_tokens"] = e.toInt(usage["input_tokens"])
	result["completion_tokens"] = e.toInt(usage["output_tokens"])

	// Cache read tokens
	if cacheRead, ok := usage["cache_read_input_tokens"].(float64); ok {
		result["cache_read_input_tokens"] = cacheRead
	}

	// Cached tokens (multiple possible fields)
	cachedTokens := e.getFirstNonNil(
		e.getNested(usage, "input_tokens_details", "cached_tokens"),
		e.getNested(usage, "prompt_tokens_details", "cached_tokens"),
		usage["cache_read_input_tokens"],
	)
	if cachedTokens != nil {
		result["cached_tokens"] = cachedTokens
	}

	// Cache creation input tokens
	if cacheCreation := e.readCacheWriteUsage(usage); cacheCreation != nil {
		if total, ok := cacheCreation["total"].(float64); ok {
			result["cache_creation_input_tokens"] = total
		}
	}

	// Reasoning tokens
	reasoningTokens := e.getFirstNonNil(
		e.getNested(usage, "output_tokens_details", "reasoning_tokens"),
		e.getNested(usage, "completion_tokens_details", "reasoning_tokens"),
		usage["reasoning_tokens"],
	)
	if reasoningTokens != nil {
		result["reasoning_tokens"] = reasoningTokens
	}

	return result
}

func (e *UsageExtractor) extractGeminiUsage(usageMetadata map[string]interface{}) map[string]interface{} {
	result := make(map[string]interface{})

	promptTokens := e.toInt(usageMetadata["promptTokenCount"])
	candidatesTokens := e.toInt(usageMetadata["candidatesTokenCount"])
	thoughts := e.toInt(usageMetadata["thoughtsTokenCount"])

	// Gemini reports thoughts outside candidates. Fold them into completion.
	result["prompt_tokens"] = promptTokens
	result["completion_tokens"] = candidatesTokens + thoughts
	result["reasoning_tokens"] = thoughts

	// Cached tokens
	reportedCachedTokens := usageMetadata["cachedContentTokenCount"]
	hasCachedCount := false
	if _, ok := usageMetadata["cachedContentTokenCount"]; ok {
		hasCachedCount = true
	}

	hasValidCachedTokens := false
	if cachedTokens, ok := reportedCachedTokens.(float64); ok && cachedTokens >= 0 && cachedTokens <= float64(promptTokens) {
		hasValidCachedTokens = true
		result["cached_tokens"] = cachedTokens
	}

	// Cache evidence
	if !hasCachedCount {
		result["cache_evidence"] = "unreported"
	} else if hasValidCachedTokens {
		if reportedCachedTokens.(float64) > 0 {
			result["cache_evidence"] = "hit"
		} else {
			result["cache_evidence"] = "miss"
		}
	} else {
		result["cache_evidence"] = "invalid"
	}

	return result
}

func (e *UsageExtractor) readCacheWriteUsage(usage map[string]interface{}) map[string]interface{} {
	// Check cache_creation_input_tokens (standard)
	if val, ok := usage["cache_creation_input_tokens"].(float64); ok && val >= 0 {
		return map[string]interface{}{"total": val}
	}

	// Check prompt_tokens_details.cache_creation_tokens (OpenAI style cache write)
	if details, ok := usage["prompt_tokens_details"].(map[string]interface{}); ok {
		if created, ok := details["cache_creation_tokens"].(float64); ok && created >= 0 {
			return map[string]interface{}{"total": created}
		}
	}

	// Check input_tokens_details.cache_creation_tokens
	if details, ok := usage["input_tokens_details"].(map[string]interface{}); ok {
		if created, ok := details["cache_creation_tokens"].(float64); ok && created >= 0 {
			return map[string]interface{}{"total": created}
		}
	}

	// Check cache_write_tokens alias (OpenRouter/Devin/codex)
	if val, ok := usage["cache_write_tokens"].(float64); ok && val >= 0 {
		return map[string]interface{}{"total": val}
	}

	return nil
}

func tokenEvidence(reported bool) map[string]interface{} {
	source := "unknown"
	if reported {
		source = "reported"
	}
	return map[string]interface{}{"source": source}
}

func isUsableTokenCounter(value interface{}) bool {
	switch count := value.(type) {
	case float64:
		return count >= 0 && !math.IsNaN(count) && !math.IsInf(count, 0)
	case float32:
		return count >= 0 && !math.IsNaN(float64(count)) && !math.IsInf(float64(count), 0)
	case int:
		return count >= 0
	case int8:
		return count >= 0
	case int16:
		return count >= 0
	case int32:
		return count >= 0
	case int64:
		return count >= 0
	case uint, uint8, uint16, uint32, uint64:
		return true
	default:
		return false
	}
}

func (e *UsageExtractor) toInt(val interface{}) int {
	if val == nil {
		return 0
	}
	switch v := val.(type) {
	case float64:
		return int(v)
	case int:
		return v
	case int64:
		return int(v)
	default:
		return 0
	}
}

func (e *UsageExtractor) getFirstNonNil(values ...interface{}) interface{} {
	for _, v := range values {
		if v != nil {
			return v
		}
	}
	return nil
}

// getNested safely retrieves a nested value from a map
func (e *UsageExtractor) getNested(m map[string]interface{}, keys ...string) interface{} {
	current := m
	for i, key := range keys {
		if current == nil {
			return nil
		}
		val, ok := current[key]
		if !ok {
			return nil
		}
		if i == len(keys)-1 {
			return val
		}
		current, ok = val.(map[string]interface{})
		if !ok {
			return nil
		}
	}
	return nil
}

// ExtractUsageFromJSON extracts usage from a JSON byte slice
func (e *UsageExtractor) ExtractUsageFromJSON(data []byte, provider string) (map[string]interface{}, error) {
	if !json.Valid(data) || !gjson.GetBytes(data, "@this").IsObject() ||
		hasDuplicateUsageKeys(data, "@keys", "type", "usage", "usageMetadata", "response") ||
		hasDuplicateUsageKeys(data, "response.@keys", "usage", "usageMetadata") {
		var body map[string]interface{}
		if err := json.Unmarshal(data, &body); err != nil {
			return nil, err
		}
		return e.ExtractUsageFromResponse(body, provider), nil
	}

	body := make(map[string]interface{}, 4)
	for _, field := range []string{"type", "usage", "usageMetadata"} {
		if value := gjson.GetBytes(data, field); value.Exists() {
			body[field] = value.Value()
		}
	}
	responseValue := gjson.GetBytes(data, "response")
	if responseValue.Exists() {
		if responseValue.IsObject() {
			response := make(map[string]interface{}, 2)
			for _, field := range []string{"usage", "usageMetadata"} {
				if value := gjson.GetBytes(data, "response."+field); value.Exists() {
					response[field] = value.Value()
				}
			}
			body["response"] = response
		} else {
			body["response"] = responseValue.Value()
		}
	}
	return e.ExtractUsageFromResponse(body, provider), nil
}

func hasDuplicateUsageKeys(data []byte, path string, fields ...string) bool {
	keys := gjson.GetBytes(data, path)
	if !keys.IsArray() {
		return false
	}
	var seen uint8
	duplicate := false
	keys.ForEach(func(_, key gjson.Result) bool {
		name := key.String()
		for i, field := range fields {
			if name == field {
				bit := uint8(1) << i
				duplicate = duplicate || seen&bit != 0
				seen |= bit
				break
			}
		}
		return !duplicate
	})
	return duplicate
}

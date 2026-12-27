package sse

import (
	"encoding/json"
	"maps"
	"math"
	"strings"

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
func (e *UsageExtractor) ExtractUsageFromResponse(responseBody map[string]any, provider string) map[string]any {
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
	if usage, ok := responseBody["usage"].(map[string]any); ok {
		if _, hasPromptTokens := usage["prompt_tokens"]; hasPromptTokens {
			return e.extractOpenAIUsage(usage, responseBody, providerID)
		}
	}

	// Claude format: known Anthropic provider ids, or any Anthropic Messages body
	// (including streaming message_start.message.usage and message_delta.usage).
	var claudeUsage map[string]any
	eventType, _ := responseBody["type"].(string)
	if msg, ok := responseBody["message"].(map[string]any); ok {
		if u, ok := msg["usage"].(map[string]any); ok && (isClaudeProvider || eventType == "message_start" || msg["type"] == "message") {
			claudeUsage = u
		}
	}
	if claudeUsage == nil {
		if u, ok := responseBody["usage"].(map[string]any); ok {
			isAnthropicMessage := (eventType == "message" || eventType == "message_delta") &&
				u["input_tokens_details"] == nil &&
				u["prompt_tokens_details"] == nil
			if isClaudeProvider || isAnthropicMessage {
				claudeUsage = u
			}
		}
	}
	if claudeUsage != nil {
		hasInputTokens := claudeUsage["input_tokens"] != nil
		hasOutputTokens := claudeUsage["output_tokens"] != nil
		hasCacheRead := claudeUsage["cache_read_input_tokens"] != nil
		hasCacheCreation := claudeUsage["cache_creation_input_tokens"] != nil
		if hasInputTokens || hasOutputTokens || hasCacheRead || hasCacheCreation {
			return e.extractClaudeUsage(claudeUsage, isClaudeProvider)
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

func (e *UsageExtractor) getResponsesUsage(responseBody map[string]any) map[string]any {
	// Check response.usage first (Responses API envelope)
	if resp, ok := responseBody["response"].(map[string]any); ok {
		if usage, ok := resp["usage"].(map[string]any); ok {
			return usage
		}
	}
	// Check top-level usage
	if usage, ok := responseBody["usage"].(map[string]any); ok {
		return usage
	}
	return nil
}

func (e *UsageExtractor) getGeminiUsageMetadata(responseBody map[string]any) map[string]any {
	// Check top-level usageMetadata
	if usage, ok := responseBody["usageMetadata"].(map[string]any); ok {
		return usage
	}
	// Check response.usageMetadata (Antigravity/gemini-cli envelope)
	if resp, ok := responseBody["response"].(map[string]any); ok {
		if usage, ok := resp["usageMetadata"].(map[string]any); ok {
			return usage
		}
	}
	return nil
}

func (e *UsageExtractor) extractOpenAIUsage(usage, responseBody map[string]any, providerID string) map[string]any {
	result := make(map[string]any)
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

	result["usage_evidence"] = map[string]any{
		"input":         tokenEvidence(isUsableTokenCounter(usage["prompt_tokens"])),
		"output":        tokenEvidence(isUsableTokenCounter(usage["completion_tokens"])),
		"cacheRead":     tokenEvidence(isUsableTokenCounter(cachedTokens)),
		"cacheCreation": tokenEvidence(cacheCreation != nil),
	}

	return result
}

func (e *UsageExtractor) extractClaudeUsage(usage map[string]any, isClaudeProvider bool) map[string]any {
	result := make(map[string]any)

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

// MergeUsageFromRaw extracts usage from rawEvent and merges it into prev so
// Claude streaming events (such as message_delta reporting only output_tokens)
// never overwrite previously reported input/cache counts with absent-field defaults.
func (e *UsageExtractor) MergeUsageFromRaw(prev, rawEvent map[string]any, provider string) map[string]any {
	next := e.ExtractUsageFromResponse(rawEvent, provider)
	if next == nil {
		return prev
	}
	if prev == nil {
		return next
	}

	providerID := strings.ToLower(provider)
	isClaudeProvider := providerID == "claude" ||
		providerID == "anthropic" ||
		providerID == "vertex" ||
		providerID == "vertex-partner" ||
		strings.HasPrefix(providerID, "anthropic-compatible")
	eventType, _ := rawEvent["type"].(string)

	var claudeUsage map[string]any
	if msg, ok := rawEvent["message"].(map[string]any); ok {
		if u, ok := msg["usage"].(map[string]any); ok && (isClaudeProvider || eventType == "message_start" || msg["type"] == "message") {
			claudeUsage = u
		}
	}
	if claudeUsage == nil {
		if u, ok := rawEvent["usage"].(map[string]any); ok {
			isAnthropicMessage := (eventType == "message" || eventType == "message_delta") &&
				u["input_tokens_details"] == nil &&
				u["prompt_tokens_details"] == nil
			if isClaudeProvider || isAnthropicMessage {
				claudeUsage = u
			}
		}
	}
	if claudeUsage == nil {
		return next
	}

	hasInput := isUsableTokenCounter(claudeUsage["input_tokens"])
	hasOutput := isUsableTokenCounter(claudeUsage["output_tokens"])
	hasCacheRead := isUsableTokenCounter(claudeUsage["cache_read_input_tokens"])
	hasCacheCreation := e.readCacheWriteUsage(claudeUsage) != nil
	hasReasoning := isUsableTokenCounter(e.getFirstNonNil(
		e.getNested(claudeUsage, "output_tokens_details", "thinking_tokens"),
		e.getNested(claudeUsage, "output_tokens_details", "reasoning_tokens"),
		claudeUsage["reasoning_tokens"],
	))

	merged := maps.Clone(prev)
	prevIn, _ := toIntAny(merged["prompt_tokens"])
	prevCR, _ := toIntAny(merged["cache_read_input_tokens"])
	prevCC, _ := toIntAny(merged["cache_creation_input_tokens"])
	baseIn := max(prevIn-prevCR-prevCC, 0)
	if hasInput {
		baseIn, _ = toIntAny(claudeUsage["input_tokens"])
	}
	newCR := prevCR
	if hasCacheRead {
		newCR, _ = toIntAny(next["cache_read_input_tokens"])
	}
	newCC := prevCC
	if hasCacheCreation {
		if v, ok := toIntAny(next["cache_creation_input_tokens"]); ok {
			newCC = v
		} else if cw := e.readCacheWriteUsage(claudeUsage); cw != nil {
			newCC, _ = toIntAny(cw["total"])
		}
	}
	if hasInput || hasCacheRead || hasCacheCreation {
		merged["prompt_tokens"] = baseIn + newCR + newCC
	}
	if hasOutput || merged["completion_tokens"] == nil {
		merged["completion_tokens"] = next["completion_tokens"]
	}
	if hasCacheRead {
		if v, ok := next["cache_read_input_tokens"]; ok {
			merged["cache_read_input_tokens"] = v
		}
	}
	if hasCacheCreation {
		for _, k := range []string{"cache_creation_input_tokens", "cache_write_5m_tokens", "cache_write_1h_tokens"} {
			if v, ok := next[k]; ok {
				merged[k] = v
			}
		}
	}
	if hasReasoning {
		if v, ok := next["reasoning_tokens"]; ok {
			merged["reasoning_tokens"] = v
		}
	}
	return merged
}

func toIntAny(v any) (int, bool) {
	switch n := v.(type) {
	case int:
		return n, true
	case int8:
		return int(n), true
	case int16:
		return int(n), true
	case int32:
		return int(n), true
	case int64:
		return int(n), true
	case uint:
		return int(n), true
	case uint8:
		return int(n), true
	case uint16:
		return int(n), true
	case uint32:
		return int(n), true
	case uint64:
		return int(n), true
	case float32:
		return int(n), true
	case float64:
		return int(n), true
	default:
		return 0, false
	}
}

func (e *UsageExtractor) extractResponsesUsage(usage map[string]any) map[string]any {
	result := make(map[string]any)

	// Cache creation fields
	if cacheCreation := e.readCacheWriteUsage(usage); cacheCreation != nil {
		maps.Copy(result, cacheCreation)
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

func (e *UsageExtractor) extractGeminiUsage(usageMetadata map[string]any) map[string]any {
	result := make(map[string]any)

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

func (e *UsageExtractor) readCacheWriteUsage(usage map[string]any) map[string]any {
	// Check cache_creation_input_tokens (standard)
	if val, ok := usage["cache_creation_input_tokens"].(float64); ok && val >= 0 {
		return map[string]any{"total": val}
	}

	// Check cache_created_input_tokens (DigitalOcean alias)
	if val, ok := usage["cache_created_input_tokens"].(float64); ok && val >= 0 {
		return map[string]any{"total": val}
	}

	// Check prompt_tokens_details.cache_creation_tokens (OpenAI style cache write)
	if details, ok := usage["prompt_tokens_details"].(map[string]any); ok {
		if created, ok := details["cache_creation_tokens"].(float64); ok && created >= 0 {
			return map[string]any{"total": created}
		}
	}

	// Check input_tokens_details.cache_creation_tokens
	if details, ok := usage["input_tokens_details"].(map[string]any); ok {
		if created, ok := details["cache_creation_tokens"].(float64); ok && created >= 0 {
			return map[string]any{"total": created}
		}
	}

	// Check cache_write_tokens alias (OpenRouter/Devin/codex)
	if val, ok := usage["cache_write_tokens"].(float64); ok && val >= 0 {
		return map[string]any{"total": val}
	}

	return nil
}

func tokenEvidence(reported bool) map[string]any {
	source := "unknown"
	if reported {
		source = "reported"
	}
	return map[string]any{"source": source}
}

func isUsableTokenCounter(value any) bool {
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

func (e *UsageExtractor) toInt(val any) int {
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

func (e *UsageExtractor) getFirstNonNil(values ...any) any {
	for _, v := range values {
		if v != nil {
			return v
		}
	}
	return nil
}

// getNested safely retrieves a nested value from a map
func (e *UsageExtractor) getNested(m map[string]any, keys ...string) any {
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
		current, ok = val.(map[string]any)
		if !ok {
			return nil
		}
	}
	return nil
}

// ExtractUsageFromJSON extracts usage from a JSON byte slice
func (e *UsageExtractor) ExtractUsageFromJSON(data []byte, provider string) (map[string]any, error) {
	if !json.Valid(data) || !gjson.GetBytes(data, "@this").IsObject() ||
		hasDuplicateUsageKeys(data, "@keys", "type", "usage", "usageMetadata", "response", "message") ||
		hasDuplicateUsageKeys(data, "response.@keys", "usage", "usageMetadata") ||
		hasDuplicateUsageKeys(data, "message.@keys", "type", "usage") {
		var body map[string]any
		if err := json.Unmarshal(data, &body); err != nil {
			return nil, err
		}
		return e.ExtractUsageFromResponse(body, provider), nil
	}

	body := make(map[string]any, 5)
	for _, field := range []string{"type", "usage", "usageMetadata"} {
		if value := gjson.GetBytes(data, field); value.Exists() {
			body[field] = value.Value()
		}
	}
	responseValue := gjson.GetBytes(data, "response")
	if responseValue.Exists() {
		if responseValue.IsObject() {
			response := make(map[string]any, 2)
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
	messageValue := gjson.GetBytes(data, "message")
	if messageValue.Exists() {
		if messageValue.IsObject() {
			message := make(map[string]any, 2)
			for _, field := range []string{"type", "usage"} {
				if value := gjson.GetBytes(data, "message."+field); value.Exists() {
					message[field] = value.Value()
				}
			}
			body["message"] = message
		} else {
			body["message"] = messageValue.Value()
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

package helpers

// MaxTokensHelper provides functions for adjusting max_tokens in requests.
// Kept in sync with open-sse/translator/helpers/maxTokensHelper.ts

const (
	// DefaultMaxTokens is the default max tokens for requests.
	DefaultMaxTokens = 64000
	// DefaultMinTokens is the minimum max tokens for tool calling.
	DefaultMinTokens = 32000
)

// AdjustMaxTokensOptions configures adjustMaxTokens behavior.
type AdjustMaxTokensOptions struct {
	// HonorExplicitCap keeps a positive explicit client cap (max_tokens / max_completion_tokens)
	// instead of raising it to the tool floor, so e.g. a 1-token prompt-cache warm request stays 1 token.
	HonorExplicitCap bool
}

// AdjustMaxTokens adjusts max_tokens based on request context.
// Kept in sync with open-sse/translator/helpers/maxTokensHelper.ts adjustMaxTokens.
func AdjustMaxTokens(body map[string]interface{}, options AdjustMaxTokensOptions) int {
	requestedMaxTokens := getIntOrZero(body["max_tokens"])
	if requestedMaxTokens == 0 {
		requestedMaxTokens = getIntOrZero(body["max_completion_tokens"])
	}

	maxTokens := requestedMaxTokens
	if maxTokens == 0 {
		maxTokens = DefaultMaxTokens
	}

	hasExplicitCap := requestedMaxTokens > 0

	// Auto-increase for tool calling to prevent truncated arguments.
	// Tool calls with large content (like writing files) need more tokens.
	if !(options.HonorExplicitCap && hasExplicitCap) {
		if tools, ok := body["tools"].([]interface{}); ok && len(tools) > 0 {
			if maxTokens < DefaultMinTokens {
				maxTokens = DefaultMinTokens
			}
		}
	}

	if maxTokens < 1 {
		return 1
	}
	return maxTokens
}

func getIntOrZero(v interface{}) int {
	switch val := v.(type) {
	case int:
		return val
	case int64:
		return int(val)
	case float64:
		return int(val)
	default:
		return 0
	}
}

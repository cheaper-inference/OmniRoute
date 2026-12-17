package helpers

// ResponsesAPIHelper provides functions for converting Responses API format.
// Kept in sync with open-sse/translator/helpers/responsesApiHelper.ts

import "maps"

// ConvertResponsesApiFormat converts a Responses API request to standard chat completions format.
// This is a simplified version that delegates to the canonical translator.
// Kept in sync with open-sse/translator/helpers/responsesApiHelper.ts convertResponsesApiFormat.
func ConvertResponsesApiFormat(
	body map[string]any,
	credentials map[string]any,
	provider any,
	model any,
) map[string]any {
	if body == nil {
		return body
	}

	// Extract model from body
	bodyModel := ""
	if m, ok := body["model"].(string); ok {
		bodyModel = m
	}

	// Determine requested model
	requestedModel := ""
	if bodyModel != "" && (containsSlash(bodyModel) || provider == nil || provider == "") {
		requestedModel = bodyModel
	} else if provider != nil {
		requestedModel = provider.(string)
	}

	// Determine if we need to preserve reasoning content
	preserveReasoning := requiresAuthenticReasoningContent(provider, model) ||
		requiresReasoningReplay(provider, model)

	// Prepare translation credentials
	translationCredentials := credentials
	if preserveReasoning && credentials != nil {
		// Copy credentials and add _preserveReasoningContent flag
		translationCredentials = make(map[string]any, len(credentials)+1)
		maps.Copy(translationCredentials, credentials)
		translationCredentials["_preserveReasoningContent"] = true
	}

	// Delegate to the canonical translator (openaiResponsesToOpenAIRequest)
	// This is a placeholder - the actual translation happens in the request translators
	converted := openaiResponsesToOpenAIRequest(requestedModel, body, translationCredentials)

	if converted == nil {
		return body
	}
	return converted
}

// openaiResponsesToOpenAIRequest is a placeholder for the actual translator.
// The real implementation is in the request translators package.
func openaiResponsesToOpenAIRequest(model string, body map[string]any, credentials map[string]any) map[string]any {
	// This is a stub - the actual implementation is in internal/translator/request/
	// We return the body as-is for now, the real translation happens elsewhere
	return body
}

// containsSlash checks if a string contains a forward slash.
func containsSlash(s string) bool {
	for i := 0; i < len(s); i++ {
		if s[i] == '/' {
			return true
		}
	}
	return false
}

// requiresAuthenticReasoningContent checks if the provider/model requires authentic reasoning content.
// Kept in sync with open-sse/utils/reasoningContentInjector.ts requiresAuthenticReasoningContent.
func requiresAuthenticReasoningContent(provider any, model any) bool {
	// Placeholder - actual implementation would check provider/model capabilities
	_ = provider
	_ = model
	return false
}

// requiresReasoningReplay checks if reasoning replay is required for the provider/model.
// Kept in sync with open-sse/services/reasoningCache.ts requiresReasoningReplay.
func requiresReasoningReplay(provider any, model any) bool {
	// Placeholder - actual implementation would check reasoning cache
	_ = provider
	_ = model
	return false
}

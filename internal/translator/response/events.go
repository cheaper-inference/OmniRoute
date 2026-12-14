package response

import (
	"omniroute/internal/translator"
)

// TranslateResponseEvents returns every output event produced by one input chunk.
// The registry's compatibility translator returns only the first event; callers
// that need the complete streaming projection should use this function.
func TranslateResponseEvents(
	sourceFormat, targetFormat string,
	chunk, state map[string]interface{},
) ([]map[string]interface{}, error) {
	if chunk == nil {
		if sourceFormat == translator.FormatOpenAI && targetFormat == translator.FormatOpenAIResponses {
			if state == nil {
				state = make(map[string]interface{})
			}
			return openaiToOpenAIResponsesEvents(nil, state)
		}
		return nil, nil
	}
	if sourceFormat == targetFormat {
		return []map[string]interface{}{chunk}, nil
	}
	if state == nil {
		state = make(map[string]interface{})
	}
	switch {
	case sourceFormat == translator.FormatGemini && targetFormat == translator.FormatOpenAI:
		return geminiToOpenAIResponseEvents(chunk, state)
	case sourceFormat == translator.FormatGemini && targetFormat == translator.FormatClaude:
		return geminiToClaudeResponseEvents(chunk, state)
	case sourceFormat == translator.FormatOpenAI && targetFormat == translator.FormatClaude:
		return openaiToClaudeResponseEvents(chunk, state)
	case sourceFormat == translator.FormatClaude && targetFormat == translator.FormatOpenAI:
		return claudeToOpenAIResponseEvents(chunk, state)
	case sourceFormat == translator.FormatOpenAI && targetFormat == translator.FormatOpenAIResponses:
		return openaiToOpenAIResponsesEvents(chunk, state)
	}

	translate := translator.GetResponseTranslator(sourceFormat, targetFormat)
	if translate == nil {
		return nil, translator.ErrNoTranslator{From: sourceFormat, To: targetFormat}
	}
	result, err := translate(chunk, state)
	if err != nil || result == nil {
		return nil, err
	}
	if rawEvents, ok := result["events"].([]interface{}); ok {
		events := make([]map[string]interface{}, 0, len(rawEvents))
		for _, raw := range rawEvents {
			if event, ok := raw.(map[string]interface{}); ok {
				events = append(events, event)
			}
		}
		return events, nil
	}
	if rawEvents, ok := result["events"].([]map[string]interface{}); ok {
		return rawEvents, nil
	}
	return []map[string]interface{}{result}, nil
}

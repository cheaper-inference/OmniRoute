package response

import (
	"strings"

	"omniroute/internal/translator"
	"omniroute/internal/translator/response/shared"
)

func openaiToOpenAIResponsesResponse(chunk map[string]any, stateMap map[string]any) (map[string]any, error) {
	events, err := openaiToOpenAIResponsesEvents(chunk, stateMap)
	if err != nil || len(events) == 0 {
		return nil, err
	}
	return events[0], nil
}

func openaiToOpenAIResponsesEvents(chunk, state map[string]any) ([]map[string]any, error) {
	if state == nil {
		state = make(map[string]any)
	}
	state["preserveLeadingWhitespace"] = true
	events, err := responsesTransformerEvents(chunk, state)
	delete(state, "preserveLeadingWhitespace")
	if err != nil {
		return nil, err
	}
	model := ""
	if chunk != nil {
		model = strings.TrimSpace(shared.GetString(chunk, "model", ""))
	}
	if model == "" {
		model = shared.GetString(state, "model", "")
	}
	if model != "" {
		state["model"] = model
		for _, event := range events {
			if response, ok := event["response"].(map[string]any); ok {
				response["model"] = model
			}
		}
	}
	return events, nil
}

func init() {
	translator.Register(translator.FormatOpenAI, translator.FormatOpenAIResponses, nil, openaiToOpenAIResponsesResponse)
}

package response

import (
	"omniroute/internal/translator"
)

func openaiToGeminiSSEResponse(chunk map[string]any, stateMap map[string]any) (map[string]any, error) {
	return openAIToGeminiChunk(chunk, stateMap, false), nil
}

func init() {
	translator.Register(translator.FormatOpenAI, translator.FormatGemini, nil, openaiToGeminiSSEResponse)
}

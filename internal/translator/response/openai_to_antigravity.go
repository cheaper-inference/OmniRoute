package response

import (
	"omniroute/internal/translator"
)

func openaiToAntigravityResponse(chunk map[string]any, stateMap map[string]any) (map[string]any, error) {
	return openAIToGeminiChunk(chunk, stateMap, true), nil
}

func init() {
	translator.Register(translator.FormatOpenAI, translator.FormatAntigravity, nil, openaiToAntigravityResponse)
}

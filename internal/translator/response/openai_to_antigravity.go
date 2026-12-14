package response

import (
	"omniroute/internal/translator"
)

func openaiToAntigravityResponse(chunk map[string]interface{}, stateMap map[string]interface{}) (map[string]interface{}, error) {
	return openAIToGeminiChunk(chunk, stateMap, true), nil
}

func init() {
	translator.Register(translator.FormatOpenAI, translator.FormatAntigravity, nil, openaiToAntigravityResponse)
}

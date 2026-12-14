package response

import (
	"omniroute/internal/translator"
)

func openaiToGeminiSSEResponse(chunk map[string]interface{}, stateMap map[string]interface{}) (map[string]interface{}, error) {
	return openAIToGeminiChunk(chunk, stateMap, false), nil
}

func init() {
	translator.Register(translator.FormatOpenAI, translator.FormatGemini, nil, openaiToGeminiSSEResponse)
}

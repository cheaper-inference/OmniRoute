package sse

import json "github.com/goccy/go-json"

type fastResponseEnvelope struct {
	ID      *string              `json:"id"`
	Created *float64             `json:"created"`
	Model   *string              `json:"model"`
	Choices []fastResponseChoice `json:"choices"`
	Usage   json.RawMessage      `json:"usage"`
}

type fastResponseContinuation struct {
	Choices []fastResponseChoice `json:"choices"`
	Usage   json.RawMessage      `json:"usage"`
}

func parseFastResponseChunk(data []byte, includeMetadata bool) (fastResponseChunk, bool) {
	var chunk fastResponseChunk
	if includeMetadata {
		var envelope fastResponseEnvelope
		if err := json.Unmarshal(data, &envelope); err != nil {
			return chunk, false
		}
		chunk.ID = envelope.ID
		chunk.Created = envelope.Created
		chunk.Model = envelope.Model
		chunk.Usage = envelope.Usage
		chunk.HasChoice = len(envelope.Choices) > 0
		if len(envelope.Choices) > 1 {
			return fastResponseChunk{}, false
		}
		if chunk.HasChoice {
			chunk.Choice = envelope.Choices[0]
		}
		return chunk, true
	}

	var envelope fastResponseContinuation
	if err := json.Unmarshal(data, &envelope); err != nil {
		return chunk, false
	}
	chunk.Usage = envelope.Usage
	chunk.HasChoice = len(envelope.Choices) > 0
	if len(envelope.Choices) > 1 {
		return fastResponseChunk{}, false
	}
	if chunk.HasChoice {
		chunk.Choice = envelope.Choices[0]
	}
	return chunk, true
}

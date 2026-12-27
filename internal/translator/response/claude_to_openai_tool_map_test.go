package response

import (
	"testing"
)

func TestClaudeToOpenAIResponse_RestoresToolNameAcrossEvents(t *testing.T) {
	for _, tc := range []struct {
		name     string
		stateMap map[string]any
	}{
		{
			name:     "seeded with map[string]string",
			stateMap: map[string]any{"toolNameMap": map[string]string{"proxy_lookup": "lookup"}},
		},
		{
			name:     "seeded with map[string]any",
			stateMap: map[string]any{"toolNameMap": map[string]any{"proxy_lookup": "lookup"}},
		},
	} {
		t.Run(tc.name, func(t *testing.T) {
			// First event (message_start) triggers state serialization via claudeToOpenAIStateToMap.
			if _, err := claudeToOpenAIResponseEvents(map[string]any{
				"type": "message_start",
				"message": map[string]any{
					"id":    "msg_1",
					"model": "claude-sonnet-4-5",
				},
			}, tc.stateMap); err != nil {
				t.Fatalf("message_start failed: %v", err)
			}

			// Second event (content_block_start tool_use) must still restore proxy_lookup -> lookup.
			events, err := claudeToOpenAIResponseEvents(map[string]any{
				"type":  "content_block_start",
				"index": float64(0),
				"content_block": map[string]any{
					"type": "tool_use",
					"id":   "toolu_1",
					"name": "proxy_lookup",
				},
			}, tc.stateMap)
			if err != nil {
				t.Fatalf("content_block_start failed: %v", err)
			}
			if len(events) != 1 {
				t.Fatalf("got %d events, want 1", len(events))
			}
			choices := events[0]["choices"].([]any)
			delta := choices[0].(map[string]any)["delta"].(map[string]any)
			tcs := delta["tool_calls"].([]any)
			fn := tcs[0].(map[string]any)["function"].(map[string]any)
			if fn["name"] != "lookup" {
				t.Fatalf("tool name = %#v, want %q", fn["name"], "lookup")
			}
		})
	}
}

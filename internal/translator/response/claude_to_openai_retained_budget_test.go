package response

import (
	"errors"
	"testing"

	"omniroute/internal/translator"
	"omniroute/internal/translator/helpers"
)

func TestClaudeToOpenAI_RetainedBudgetEnforcedAcrossStateRestorations(t *testing.T) {
	t.Run("exceeding cap across input_json_delta returns ErrRetainedBudgetExceeded", func(t *testing.T) {
		t.Setenv("OMNIROUTE_MAX_STREAM_RETAINED_BYTES", "10")
		state := make(map[string]any)
		for _, chunk := range []map[string]any{
			{"type": "message_start", "message": map[string]any{"id": "msg_1", "model": "claude-sonnet-4-5"}},
			{"type": "content_block_start", "index": float64(0), "content_block": map[string]any{"type": "tool_use", "id": "toolu_1", "name": "lookup"}},
		} {
			if _, err := TranslateResponseEvents(translator.FormatClaude, translator.FormatOpenAI, chunk, state); err != nil {
				t.Fatalf("setup chunk failed: %v", err)
			}
		}

		if _, err := TranslateResponseEvents(translator.FormatClaude, translator.FormatOpenAI, map[string]any{
			"type":  "content_block_delta",
			"index": float64(0),
			"delta": map[string]any{"type": "input_json_delta", "partial_json": "123456"},
		}, state); err != nil {
			t.Fatalf("first fragment within cap failed: %v", err)
		}

		_, err := TranslateResponseEvents(translator.FormatClaude, translator.FormatOpenAI, map[string]any{
			"type":  "content_block_delta",
			"index": float64(0),
			"delta": map[string]any{"type": "input_json_delta", "partial_json": "78901"},
		}, state)
		if !errors.Is(err, helpers.ErrRetainedBudgetExceeded) {
			t.Fatalf("err = %v, want ErrRetainedBudgetExceeded", err)
		}
	})

	t.Run("zero cap allows retained tool-call arguments", func(t *testing.T) {
		t.Setenv("OMNIROUTE_MAX_STREAM_RETAINED_BYTES", "0")
		state := make(map[string]any)
		for _, chunk := range []map[string]any{
			{"type": "message_start", "message": map[string]any{"id": "msg_2", "model": "claude-sonnet-4-5"}},
			{"type": "content_block_start", "index": float64(0), "content_block": map[string]any{"type": "tool_use", "id": "toolu_1", "name": "lookup"}},
			{"type": "content_block_delta", "index": float64(0), "delta": map[string]any{"type": "input_json_delta", "partial_json": "12345678901234567890"}},
		} {
			if _, err := TranslateResponseEvents(translator.FormatClaude, translator.FormatOpenAI, chunk, state); err != nil {
				t.Fatalf("unexpected error with cap=0: %v", err)
			}
		}
	})
}

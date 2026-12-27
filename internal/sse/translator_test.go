package sse

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"io"
	"strings"
	"testing"
	"time"

	"go.uber.org/goleak"
)

func TestTranslateResponseSSETransformsEventsAndPreservesDone(t *testing.T) {
	defer goleak.VerifyNone(t)

	input := "event: content_block_delta\n" +
		`data: {"type":"content_block_delta","index":0,"delta":{"type":"text_delta","text":"hello"}}` + "\n\n" +
		"data: [DONE]\n\n"
	var output bytes.Buffer
	if err := TranslateResponseSSE(t.Context(), strings.NewReader(input), &output, "claude", "openai"); err != nil {
		t.Fatal(err)
	}
	if !strings.HasSuffix(output.String(), "data: [DONE]\n\n") {
		t.Fatalf("DONE marker not preserved: %q", output.String())
	}
	events, err := ParseSSE(strings.NewReader(output.String()))
	if err != nil {
		t.Fatal(err)
	}
	if len(events) != 1 {
		t.Fatalf("translated event count = %d, want 1", len(events))
	}
	choices := events[0]["choices"].([]any)
	delta := choices[0].(map[string]any)["delta"].(map[string]any)
	if delta["content"] != "hello" {
		t.Fatalf("translated delta = %s", mustJSON(t, delta))
	}
}

func TestTranslateResponseSSEReturnsMalformedChunkError(t *testing.T) {
	defer goleak.VerifyNone(t)

	input := "data: {not-json}\n\n"
	err := TranslateResponseSSE(t.Context(), strings.NewReader(input), &bytes.Buffer{}, "claude", "openai")
	if err == nil {
		t.Fatal("expected malformed SSE chunk error")
	}
}

func TestTranslateResponseSSEExitsWhenCanceledUpstreamCloses(t *testing.T) {
	defer goleak.VerifyNone(t)

	reader, upstream := io.Pipe()
	defer reader.Close()
	ctx, cancel := context.WithCancel(t.Context())
	defer cancel()
	done := make(chan error, 1)
	go func() {
		done <- TranslateResponseSSE(ctx, reader, &bytes.Buffer{}, "claude", "openai")
	}()

	if _, err := upstream.Write([]byte("data: ")); err != nil {
		t.Fatalf("write partial upstream event: %v", err)
	}
	cancel()
	if err := upstream.CloseWithError(context.Canceled); err != nil {
		t.Fatalf("close upstream: %v", err)
	}

	select {
	case err := <-done:
		if !errors.Is(err, context.Canceled) {
			t.Fatalf("TranslateResponseSSE error = %v, want context.Canceled", err)
		}
	case <-time.After(time.Second):
		t.Fatal("TranslateResponseSSE did not exit after upstream cancellation")
	}
}

func TestTranslateResponseSSEFlushesTranslatedEventsAndDone(t *testing.T) {
	defer goleak.VerifyNone(t)

	input := "event: content_block_delta\n" +
		`data: {"type":"content_block_delta","index":0,"delta":{"type":"text_delta","text":"hello"}}` + "\n\n" +
		"data: [DONE]\n\n"
	writer := &flushCountingWriter{}
	if err := TranslateResponseSSE(t.Context(), strings.NewReader(input), writer, "claude", "openai"); err != nil {
		t.Fatal(err)
	}
	if writer.flushes != 2 {
		t.Fatalf("flush count = %d, want one flush for the translated chunk and DONE", writer.flushes)
	}
}

func TestTranslateResponseSSEOpenAIToResponsesPrematureEOFReturnsError(t *testing.T) {
	defer goleak.VerifyNone(t)

	input := `data: {"id":"chatcmpl-1","model":"gpt-4o","choices":[{"index":0,"delta":{"content":"hel"}}]}` + "\n\n"
	var output bytes.Buffer
	err := TranslateResponseSSE(t.Context(), strings.NewReader(input), &output, "openai", "openai-responses")
	if !errors.Is(err, ErrIncompleteStream) {
		t.Fatalf("TranslateResponseSSE error = %v, want ErrIncompleteStream", err)
	}
	if strings.Contains(output.String(), "response.completed") {
		t.Fatalf("unexpected response.completed on premature EOF: %s", output.String())
	}
}

func TestTranslateResponseSSEOpenAIToResponsesEmptyEOFReturnsError(t *testing.T) {
	defer goleak.VerifyNone(t)

	var output bytes.Buffer
	err := TranslateResponseSSE(t.Context(), strings.NewReader(": keepalive\n\n"), &output, "openai", "openai-responses")
	if !errors.Is(err, ErrIncompleteStream) {
		t.Fatalf("TranslateResponseSSE error = %v, want ErrIncompleteStream", err)
	}
	if strings.Contains(output.String(), "response.completed") {
		t.Fatalf("unexpected response.completed on empty EOF: %s", output.String())
	}
}

func TestTranslateResponseSSEOpenAIToResponsesEOFAfterFinishReasonFinalizes(t *testing.T) {
	defer goleak.VerifyNone(t)

	input := `data: {"id":"chatcmpl-1","model":"gpt-4o","choices":[{"index":0,"delta":{"content":"hello"}}]}` + "\n\n" +
		`data: {"id":"chatcmpl-1","model":"gpt-4o","choices":[{"index":0,"delta":{},"finish_reason":"stop"}]}` + "\n\n"
	var output bytes.Buffer
	if err := TranslateResponseSSE(t.Context(), strings.NewReader(input), &output, "openai", "openai-responses"); err != nil {
		t.Fatalf("TranslateResponseSSE failed after finish_reason: %v", err)
	}
	events, err := ParseSSE(strings.NewReader(output.String()))
	if err != nil {
		t.Fatalf("ParseSSE failed: %v", err)
	}
	completedCount := 0
	for _, ev := range events {
		if ev["type"] == "response.completed" {
			completedCount++
		}
	}
	if completedCount != 1 {
		t.Fatalf("response.completed count = %d, want 1; output=%s", completedCount, output.String())
	}
}

func TestTranslateResponseSSEOpenAIToResponsesEOFAfterCompletedWithUsage(t *testing.T) {
	defer goleak.VerifyNone(t)

	input := `data: {"id":"chatcmpl-1","model":"gpt-4o","choices":[{"index":0,"delta":{"content":"hello"}}]}` + "\n\n" +
		`data: {"id":"chatcmpl-1","model":"gpt-4o","choices":[{"index":0,"delta":{},"finish_reason":"stop"}],"usage":{"prompt_tokens":10,"completion_tokens":5,"total_tokens":15}}` + "\n\n"
	var output bytes.Buffer
	if err := TranslateResponseSSE(t.Context(), strings.NewReader(input), &output, "openai", "openai-responses"); err != nil {
		t.Fatalf("TranslateResponseSSE failed after completed chunk: %v", err)
	}
	events, err := ParseSSE(strings.NewReader(output.String()))
	if err != nil {
		t.Fatalf("ParseSSE failed: %v", err)
	}
	completedCount := 0
	for _, ev := range events {
		if ev["type"] == "response.completed" {
			completedCount++
		}
	}
	if completedCount != 1 {
		t.Fatalf("response.completed count = %d, want 1; output=%s", completedCount, output.String())
	}
}

func TestTranslateResponseSSEOtherFormatsEOFPreservesFlushTrailing(t *testing.T) {
	defer goleak.VerifyNone(t)

	input := `data: {"id":"chatcmpl-12345678","model":"claude-3-5-sonnet","choices":[{"index":0,"delta":{"content":"hello"}}]}` + "\n\n" +
		`data: {"id":"chatcmpl-12345678","model":"claude-3-5-sonnet","choices":[{"index":0,"delta":{},"finish_reason":"stop"}]}` + "\n\n"
	var output bytes.Buffer
	if err := TranslateResponseSSE(t.Context(), strings.NewReader(input), &output, "openai", "claude"); err != nil {
		t.Fatalf("TranslateResponseSSE failed for openai->claude: %v", err)
	}
	if !strings.Contains(output.String(), `"type":"message_stop"`) {
		t.Fatalf("expected message_stop on flushTrailing at EOF, got: %s", output.String())
	}
}

type flushCountingWriter struct {
	bytes.Buffer
	flushes int
}

func (w *flushCountingWriter) Flush() {
	w.flushes++
}

func mustJSON(t *testing.T, value any) string {
	t.Helper()
	encoded, err := json.Marshal(value)
	if err != nil {
		t.Fatal(err)
	}
	return string(encoded)
}

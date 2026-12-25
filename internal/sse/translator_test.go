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

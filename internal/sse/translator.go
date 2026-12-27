package sse

import (
	"bufio"
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"time"

	"omniroute/internal/translator"
	"omniroute/internal/translator/response"
)

const maxTranslatedEventBytes = 16 << 20

// ErrIncompleteStream is returned when an upstream SSE stream ends at EOF
// before signaling completion.
var ErrIncompleteStream = errors.New("upstream SSE stream ended prematurely without completion signal")

func hasResponsesCompletionSignal(state map[string]any) bool {
	if completed, _ := state["completedSent"].(bool); completed {
		return true
	}
	if awaiting, _ := state["awaitingTrailingUsage"].(bool); awaiting {
		return true
	}
	if finishReason, ok := state["finishReason"].(string); ok && finishReason != "" {
		return true
	}
	return false
}

// TranslateResponseSSE parses an upstream SSE stream, translates each response
// event with request-scoped state, and writes translated events as SSE data frames.
func TranslateResponseSSE(
	ctx context.Context,
	reader io.Reader,
	writer io.Writer,
	sourceFormat string,
	targetFormat string,
) error {
	if ctx == nil {
		ctx = context.Background()
	}
	buffered := bufio.NewReaderSize(reader, 64*1024)
	state := make(map[string]any)
	var eventType string
	var eventData []byte
	done := false

	var rc *http.ResponseController
	var flusher interface{ Flush() }
	if rw, ok := writer.(http.ResponseWriter); ok {
		rc = http.NewResponseController(rw)
	} else if f, ok := writer.(interface{ Flush() }); ok {
		flusher = f
	}

	flushWriter := func() error {
		if rc != nil {
			if err := rc.SetWriteDeadline(time.Time{}); err != nil && !errors.Is(err, http.ErrNotSupported) {
				return err
			}
			if err := rc.Flush(); err != nil && !errors.Is(err, http.ErrNotSupported) {
				return err
			}
			return nil
		}
		if flusher != nil {
			flusher.Flush()
		}
		return nil
	}

	flushTrailing := func() error {
		trailing, err := response.TranslateResponseEvents(sourceFormat, targetFormat, nil, state)
		if err != nil {
			return fmt.Errorf("finalize response translation: %w", err)
		}
		for _, output := range trailing {
			if err := ctx.Err(); err != nil {
				return err
			}
			encoded, err := json.Marshal(output)
			if err != nil {
				return fmt.Errorf("encode translated response event: %w", err)
			}
			if _, err := fmt.Fprintf(writer, "data: %s\n\n", encoded); err != nil {
				return err
			}
			if err := flushWriter(); err != nil {
				return err
			}
		}
		return nil
	}

	flush := func() error {
		payload := bytes.TrimSpace(eventData)
		eventData = eventData[:0]
		if len(payload) == 0 {
			eventType = ""
			return nil
		}
		if bytes.Equal(payload, []byte("[DONE]")) {
			if err := flushTrailing(); err != nil {
				return err
			}
			if _, err := io.WriteString(writer, "data: [DONE]\n\n"); err != nil {
				return err
			}
			if err := flushWriter(); err != nil {
				return err
			}
			done = true
			return nil
		}
		var chunk map[string]any
		if err := json.Unmarshal(payload, &chunk); err != nil {
			return fmt.Errorf("decode upstream response event: %w", err)
		}
		if chunk == nil {
			return errors.New("upstream response event must be a JSON object")
		}
		if eventType != "" {
			if _, exists := chunk["type"]; !exists {
				chunk["type"] = eventType
			}
		}
		translated, err := response.TranslateResponseEvents(sourceFormat, targetFormat, chunk, state)
		if err != nil {
			return fmt.Errorf("translate response event: %w", err)
		}
		for _, output := range translated {
			if err := ctx.Err(); err != nil {
				return err
			}
			encoded, err := json.Marshal(output)
			if err != nil {
				return fmt.Errorf("encode translated response event: %w", err)
			}
			if _, err := fmt.Fprintf(writer, "data: %s\n\n", encoded); err != nil {
				return err
			}
			if err := flushWriter(); err != nil {
				return err
			}
		}
		eventType = ""
		return nil
	}

	for {
		if err := ctx.Err(); err != nil {
			return err
		}
		line, err := buffered.ReadBytes('\n')
		if len(line) > maxTranslatedEventBytes || len(eventData)+len(line) > maxTranslatedEventBytes {
			return fmt.Errorf("upstream SSE event exceeds %d bytes", maxTranslatedEventBytes)
		}
		if len(line) > 0 {
			line = bytes.TrimSuffix(line, []byte{'\n'})
			line = bytes.TrimSuffix(line, []byte{'\r'})
			switch {
			case len(bytes.TrimSpace(line)) == 0:
				if err := flush(); err != nil {
					return err
				}
				if done {
					return nil
				}
			case bytes.HasPrefix(line, []byte(":")):
				continue
			default:
				field, value, found := bytes.Cut(line, []byte(":"))
				if found && len(value) > 0 && value[0] == ' ' {
					value = value[1:]
				}
				if !found {
					value = nil
				}
				switch string(field) {
				case "event":
					eventType = string(value)
				case "data":
					if len(eventData) > 0 {
						eventData = append(eventData, '\n')
					}
					eventData = append(eventData, value...)
				}
			}
		}
		if err != nil {
			if !errors.Is(err, io.EOF) {
				if ctxErr := ctx.Err(); ctxErr != nil {
					return ctxErr
				}
				return err
			}
			if err := flush(); err != nil {
				return err
			}
			if done {
				return nil
			}
			if err := ctx.Err(); err != nil {
				return err
			}
			if sourceFormat == translator.FormatOpenAI &&
				targetFormat == translator.FormatOpenAIResponses &&
				!hasResponsesCompletionSignal(state) {
				return ErrIncompleteStream
			}
			return flushTrailing()
		}
	}
}

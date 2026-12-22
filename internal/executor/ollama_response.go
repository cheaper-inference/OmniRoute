package executor

import (
	"bufio"
	"bytes"
	"crypto/rand"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"strings"
	"sync"
	"time"
)

const maxOllamaResponseLine = 16 << 20

type ollamaNativeMessage struct {
	Content   string `json:"content"`
	Thinking  string `json:"thinking"`
	ToolCalls []struct {
		Function struct {
			Name      string          `json:"name"`
			Arguments json.RawMessage `json:"arguments"`
		} `json:"function"`
	} `json:"tool_calls"`
}

type ollamaNativeResponse struct {
	Model                 string               `json:"model"`
	Error                 string               `json:"error"`
	Message               *ollamaNativeMessage `json:"message"`
	Done                  bool                 `json:"done"`
	DoneReason            string               `json:"done_reason"`
	PromptEvalCount       int                  `json:"prompt_eval_count"`
	PromptEvalCachedCount int                  `json:"prompt_eval_cached_count"`
	EvalCount             int                  `json:"eval_count"`
}

func ollamaJSONToOpenAI(raw []byte, model string) ([]byte, error) {
	var native ollamaNativeResponse
	if err := json.Unmarshal(raw, &native); err != nil {
		return nil, fmt.Errorf("decode Ollama Cloud response: %w", err)
	}
	if !native.Done || native.Message == nil {
		return nil, fmt.Errorf("incomplete Ollama Cloud response")
	}
	if native.Model != "" {
		model = native.Model
	}
	message := map[string]any{
		"role": "assistant", "content": native.Message.Content,
	}
	if native.Message.Thinking != "" {
		message["reasoning_content"] = native.Message.Thinking
	}
	finish := "stop"
	if native.DoneReason == "length" {
		finish = "length"
	}
	if len(native.Message.ToolCalls) > 0 {
		message["tool_calls"] = convertOllamaToolCalls(native.Message.ToolCalls)
		if native.Message.Content == "" {
			message["content"] = nil
		}
		finish = "tool_calls"
	}
	response := map[string]any{
		"id": "chatcmpl-" + randomHex(16), "object": "chat.completion",
		"created": time.Now().Unix(), "model": model,
		"choices": []any{map[string]any{
			"index": 0, "message": message, "finish_reason": finish,
		}},
		"usage": map[string]any{
			"prompt_tokens":     native.PromptEvalCount,
			"completion_tokens": native.EvalCount,
			"total_tokens":      native.PromptEvalCount + native.EvalCount,
		},
	}
	if native.PromptEvalCachedCount > 0 && native.PromptEvalCachedCount <= native.PromptEvalCount {
		response["usage"].(map[string]any)["prompt_tokens_details"] = map[string]int{
			"cached_tokens": native.PromptEvalCachedCount,
		}
	}
	return json.Marshal(response)
}

func convertOllamaToolCalls(calls []struct {
	Function struct {
		Name      string          `json:"name"`
		Arguments json.RawMessage `json:"arguments"`
	} `json:"function"`
}) []any {
	converted := make([]any, 0, len(calls))
	for _, call := range calls {
		arguments := string(call.Function.Arguments)
		if len(call.Function.Arguments) == 0 || bytes.Equal(call.Function.Arguments, []byte("null")) {
			arguments = "{}"
		} else if call.Function.Arguments[0] != '"' {
			var compact bytes.Buffer
			if json.Compact(&compact, call.Function.Arguments) == nil {
				arguments = compact.String()
			}
		} else {
			_ = json.Unmarshal(call.Function.Arguments, &arguments)
		}
		converted = append(converted, map[string]any{
			"id": "call_" + randomHex(16), "type": "function",
			"function": map[string]string{"name": call.Function.Name, "arguments": arguments},
		})
	}
	return converted
}

func randomHex(bytesCount int) string {
	buffer := make([]byte, bytesCount)
	if _, err := rand.Read(buffer); err != nil {
		return fmt.Sprintf("%x", time.Now().UnixNano())
	}
	return hex.EncodeToString(buffer)
}

type ollamaStreamState struct {
	id       string
	created  int64
	model    string
	started  bool
	done     bool
	nextTool int
}

func (s *ollamaStreamState) format(raw []byte) ([]byte, error) {
	if s.done || len(bytes.TrimSpace(raw)) == 0 {
		return nil, nil
	}
	var native ollamaNativeResponse
	if err := json.Unmarshal(raw, &native); err != nil {
		return nil, fmt.Errorf("decode Ollama Cloud stream event: %w", err)
	}
	if strings.TrimSpace(native.Error) != "" {
		errPayload, mErr := json.Marshal(map[string]any{
			"error": map[string]any{
				"message": native.Error,
				"type":    "server_error",
			},
		})
		if mErr != nil {
			return nil, mErr
		}
		s.done = true
		return fmt.Appendf(nil, "data: %s\n\ndata: [DONE]\n\n", errPayload), nil
	}
	model := s.model
	if native.Model != "" {
		model = native.Model
	}
	delta := map[string]any{}
	if !s.started {
		delta["role"] = "assistant"
	}
	if native.Message != nil {
		if native.Message.Content != "" {
			delta["content"] = native.Message.Content
		}
		if native.Message.Thinking != "" {
			delta["reasoning_content"] = native.Message.Thinking
		}
		if len(native.Message.ToolCalls) != 0 {
			toolCalls := convertOllamaToolCalls(native.Message.ToolCalls)
			for _, rawTC := range toolCalls {
				if tc, ok := rawTC.(map[string]any); ok {
					tc["index"] = s.nextTool
					s.nextTool++
				}
			}
			delta["tool_calls"] = toolCalls
		}
	}
	finish := any(nil)
	if native.Done {
		finish = "stop"
		if native.DoneReason == "length" {
			finish = "length"
		}
		if s.nextTool > 0 {
			finish = "tool_calls"
		}
		s.done = true
	}
	chunk := map[string]any{
		"id": s.id, "created": s.created, "object": "chat.completion.chunk", "model": model,
		"choices": []any{map[string]any{"index": 0, "delta": delta, "finish_reason": finish}},
	}
	encoded, err := json.Marshal(chunk)
	if err != nil {
		return nil, err
	}
	s.started = true
	var output bytes.Buffer
	fmt.Fprintf(&output, "data: %s\n\n", encoded)
	if native.Done {
		if native.PromptEvalCount > 0 || native.EvalCount > 0 {
			usageObj := map[string]any{
				"prompt_tokens":     native.PromptEvalCount,
				"completion_tokens": native.EvalCount,
				"total_tokens":      native.PromptEvalCount + native.EvalCount,
			}
			if native.PromptEvalCachedCount > 0 && native.PromptEvalCachedCount <= native.PromptEvalCount {
				usageObj["prompt_tokens_details"] = map[string]int{
					"cached_tokens": native.PromptEvalCachedCount,
				}
			}
			usage := map[string]any{
				"id": s.id, "created": s.created, "object": "chat.completion.chunk", "model": model,
				"choices": []any{}, "usage": usageObj,
			}
			usageJSON, marshalErr := json.Marshal(usage)
			if marshalErr != nil {
				return nil, marshalErr
			}
			fmt.Fprintf(&output, "data: %s\n\n", usageJSON)
		}
		output.WriteString("data: [DONE]\n\n")
	}
	return output.Bytes(), nil
}

func readBoundedOllamaLine(r *bufio.Reader, limit int) ([]byte, error) {
	var buf []byte
	for {
		frag, err := r.ReadSlice('\n')
		if len(buf)+len(frag) > limit {
			return nil, fmt.Errorf("Ollama Cloud stream line exceeds %d bytes", limit)
		}
		if !errors.Is(err, bufio.ErrBufferFull) {
			if len(buf) == 0 {
				return frag, err
			}
			buf = append(buf, frag...)
			return buf, err
		}
		buf = append(buf, frag...)
	}
}

func ollamaNDJSONToSSE(reader io.Reader, writer io.Writer, model string) error {
	buffered := bufio.NewReaderSize(reader, 64*1024)
	state := &ollamaStreamState{
		id: "chatcmpl-" + randomHex(16), created: time.Now().Unix(), model: model,
	}
	for {
		line, err := readBoundedOllamaLine(buffered, maxOllamaResponseLine)
		if errors.Is(err, io.EOF) && len(line) == 0 {
			if state.done {
				return nil
			}
			return fmt.Errorf("Ollama Cloud closed stream before final event")
		}
		if len(line) != 0 {
			output, formatErr := state.format(line)
			if formatErr != nil {
				return formatErr
			}
			if len(output) != 0 {
				if _, writeErr := writer.Write(output); writeErr != nil {
					return writeErr
				}
			}
		}
		if err != nil {
			if err == io.EOF && state.done {
				return nil
			}
			if err == io.EOF {
				return fmt.Errorf("Ollama Cloud closed stream before final event")
			}
			return err
		}
	}
}

func transformOllamaResponse(response *http.Response, model string) error {
	if !strings.Contains(strings.ToLower(response.Header.Get("Content-Type")), "ndjson") {
		raw, err := io.ReadAll(io.LimitReader(response.Body, maxOllamaResponseLine+1))
		if err != nil {
			_ = response.Body.Close()
			return err
		}
		if len(raw) > maxOllamaResponseLine {
			_ = response.Body.Close()
			return fmt.Errorf("Ollama Cloud response exceeds %d bytes", maxOllamaResponseLine)
		}
		if err := response.Body.Close(); err != nil {
			return err
		}
		converted, err := ollamaJSONToOpenAI(raw, model)
		if err != nil {
			return err
		}
		response.Body = io.NopCloser(bytes.NewReader(converted))
		response.ContentLength = int64(len(converted))
		response.Header.Del("Content-Encoding")
		response.Header.Set("Content-Type", "application/json")
		response.Header.Set("Content-Length", fmt.Sprint(len(converted)))
		return nil
	}

	reader, writer := io.Pipe()
	source := response.Body
	response.Body = &ollamaPipeBody{PipeReader: reader, source: source}
	response.ContentLength = -1
	response.Header.Del("Content-Length")
	response.Header.Del("Content-Encoding")
	response.Header.Set("Content-Type", "text/event-stream")
	go func() {
		err := ollamaNDJSONToSSE(source, writer, model)
		if closeErr := source.Close(); closeErr != nil && err == nil {
			err = closeErr
		}
		_ = writer.CloseWithError(err) // PipeWriter.CloseWithError always returns nil
	}()
	return nil
}

type ollamaPipeBody struct {
	*io.PipeReader
	source io.Closer
	once   sync.Once
}

func (body *ollamaPipeBody) Close() error {
	readerErr := body.PipeReader.Close()
	var sourceErr error
	body.once.Do(func() { sourceErr = body.source.Close() })
	return errors.Join(readerErr, sourceErr)
}

func isOllamaNativeResponse(response *http.Response) bool {
	return response != nil && response.StatusCode >= 200 && response.StatusCode < 300 &&
		strings.Contains(strings.ToLower(response.Header.Get("Content-Type")), "json")
}

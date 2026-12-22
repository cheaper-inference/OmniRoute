package executor

import (
	"bytes"
	"encoding/json"
	"strings"
	"testing"
)

func TestOllamaNativeJSONResponseMapsToOpenAICompletion(t *testing.T) {
	got, err := ollamaJSONToOpenAI([]byte(`{"model":"llama3","done":true,"done_reason":"stop","message":{"content":"hello","thinking":"reason"},"prompt_eval_count":3,"eval_count":2}`), "llama3")
	if err != nil {
		t.Fatal(err)
	}
	var response struct {
		Object  string `json:"object"`
		Model   string `json:"model"`
		Choices []struct {
			Message struct {
				Content          string `json:"content"`
				ReasoningContent string `json:"reasoning_content"`
			} `json:"message"`
			FinishReason string `json:"finish_reason"`
		} `json:"choices"`
		Usage struct {
			PromptTokens     int `json:"prompt_tokens"`
			CompletionTokens int `json:"completion_tokens"`
		} `json:"usage"`
	}
	if err := json.Unmarshal(got, &response); err != nil {
		t.Fatal(err)
	}
	if response.Object != "chat.completion" || response.Model != "llama3" ||
		len(response.Choices) != 1 || response.Choices[0].Message.Content != "hello" ||
		response.Choices[0].Message.ReasoningContent != "reason" ||
		response.Choices[0].FinishReason != "stop" ||
		response.Usage.PromptTokens != 3 || response.Usage.CompletionTokens != 2 {
		t.Fatalf("unexpected OpenAI completion: %s", got)
	}
}

func TestOllamaNativeNDJSONResponseStreamsOpenAISSE(t *testing.T) {
	input := strings.NewReader("{\"model\":\"llama3\",\"message\":{\"content\":\"hello\"},\"done\":false}\n" +
		"{\"model\":\"llama3\",\"done\":true,\"done_reason\":\"stop\",\"prompt_eval_count\":1,\"eval_count\":1}\n")
	var output bytes.Buffer
	if err := ollamaNDJSONToSSE(input, &output, "llama3"); err != nil {
		t.Fatal(err)
	}
	text := output.String()
	if !strings.Contains(text, `"content":"hello"`) ||
		!strings.Contains(text, `"finish_reason":"stop"`) ||
		!strings.HasSuffix(text, "data: [DONE]\n\n") {
		t.Fatalf("unexpected SSE output: %s", text)
	}
}

func TestOllamaResponse_ErrorEventContentAndCachedTokens(t *testing.T) {
	t.Run("preserves nonempty content alongside tool calls", func(t *testing.T) {
		raw := []byte(`{"model":"llama3","done":true,"done_reason":"stop","message":{"content":"thinking out loud","tool_calls":[{"function":{"name":"ping","arguments":{"a":1}}}]}}`)
		out, err := ollamaJSONToOpenAI(raw, "llama3")
		if err != nil {
			t.Fatal(err)
		}
		if !strings.Contains(string(out), `"content":"thinking out loud"`) {
			t.Fatalf("expected content preserved with tool calls, got %s", string(out))
		}
	})

	t.Run("emits error event on native error field", func(t *testing.T) {
		input := strings.NewReader(`{"error":"model overloaded"}` + "\n")
		var out bytes.Buffer
		if err := ollamaNDJSONToSSE(input, &out, "llama3"); err != nil {
			t.Fatal(err)
		}
		if !strings.Contains(out.String(), `"error":{"message":"model overloaded"`) {
			t.Fatalf("expected error SSE event, got %s", out.String())
		}
	})

	t.Run("includes prompt_tokens_details.cached_tokens in streaming usage frame", func(t *testing.T) {
		input := strings.NewReader(`{"model":"llama3","done":true,"done_reason":"stop","prompt_eval_count":20,"prompt_eval_cached_count":8,"eval_count":5}` + "\n")
		var out bytes.Buffer
		if err := ollamaNDJSONToSSE(input, &out, "llama3"); err != nil {
			t.Fatal(err)
		}
		if !strings.Contains(out.String(), `"prompt_tokens_details":{"cached_tokens":8}`) {
			t.Fatalf("expected cached_tokens in streaming usage frame, got %s", out.String())
		}
	})
}

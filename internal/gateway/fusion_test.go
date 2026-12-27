package gateway

import (
	"context"
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"net/http/httptest"
	"slices"
	"strings"
	"sync"
	"sync/atomic"
	"testing"
	"time"

	"go.uber.org/goleak"

	"omniroute/internal/store"
	"omniroute/internal/translator"
)

func TestFusionHandler_BasicPanel(t *testing.T) {
	defer goleak.VerifyNone(t)

	var callCount atomic.Int32
	var callOrderMu sync.Mutex
	var callOrder []string
	handleSingle := func(ctx context.Context, target *ComboTarget, body []byte) ([]byte, error) {
		callCount.Add(1)
		callOrderMu.Lock()
		callOrder = append(callOrder, target.Model)
		callOrderMu.Unlock()
		// Simulate successful response
		resp := map[string]any{
			"choices": []any{
				map[string]any{
					"message": map[string]any{
						"content": "Answer from " + target.Model,
					},
				},
			},
		}
		data, _ := json.Marshal(resp)
		return data, nil
	}

	config := DefaultFusionConfig()
	logger := &mockFusionLogger{}
	handler := NewFusionHandler(config, handleSingle, logger)

	models := []FusionModel{
		{ModelString: "model-1", Target: &ComboTarget{Model: "model-1"}},
		{ModelString: "model-2", Target: &ComboTarget{Model: "model-2"}},
		{ModelString: "model-3", Target: &ComboTarget{Model: "model-3"}},
	}

	body := []byte(`{"messages":[{"role":"user","content":"test"}]}`)
	result, err := handler.HandleFusionChat(t.Context(), body, models, "test-combo", "", nil, nil)
	if err != nil {
		t.Fatalf("HandleFusionChat failed: %v", err)
	}

	// Should have called all 3 panel models + 1 judge = 4 calls
	if callCount.Load() != 4 {
		t.Errorf("expected 4 calls (3 panel + 1 judge), got %d", callCount.Load())
	}

	// Verify result is valid JSON
	var resultObj map[string]any
	if err := json.Unmarshal(result, &resultObj); err != nil {
		t.Errorf("result is not valid JSON: %v", err)
	}
}

func TestFusionHandler_SingleModel(t *testing.T) {
	defer goleak.VerifyNone(t)

	callCount := 0
	handleSingle := func(ctx context.Context, target *ComboTarget, body []byte) ([]byte, error) {
		callCount++
		resp := map[string]any{
			"choices": []any{
				map[string]any{"message": map[string]any{"content": "Single model answer"}},
			},
		}
		data, _ := json.Marshal(resp)
		return data, nil
	}

	config := DefaultFusionConfig()
	logger := &mockFusionLogger{}
	handler := NewFusionHandler(config, handleSingle, logger)

	models := []FusionModel{
		{ModelString: "model-1", Target: &ComboTarget{Model: "model-1"}},
	}

	body := []byte(`{"messages":[{"role":"user","content":"test"}]}`)
	result, err := handler.HandleFusionChat(t.Context(), body, models, "test-combo", "", nil, nil)
	if err != nil {
		t.Fatalf("HandleFusionChat failed: %v", err)
	}

	// Should only call once (no fusion needed)
	if callCount != 1 {
		t.Errorf("expected 1 call for single model, got %d", callCount)
	}

	var resultObj map[string]any
	if err := json.Unmarshal(result, &resultObj); err != nil {
		t.Errorf("result is not valid JSON: %v", err)
	}
}

func TestFusionHandler_MaxPanelLimit(t *testing.T) {
	defer goleak.VerifyNone(t)

	var callCount atomic.Int32
	handleSingle := func(ctx context.Context, target *ComboTarget, body []byte) ([]byte, error) {
		callCount.Add(1)
		resp := map[string]any{"choices": []any{map[string]any{"message": map[string]any{"content": "ok"}}}}
		data, _ := json.Marshal(resp)
		return data, nil
	}

	config := &FusionConfig{MaxPanel: 2}
	logger := &mockFusionLogger{}
	handler := NewFusionHandler(config, handleSingle, logger)

	// Create 5 models (exceeds maxPanel=2)
	models := make([]FusionModel, 5)
	for i := range 5 {
		models[i] = FusionModel{ModelString: "model-" + string(rune('1'+i)), Target: &ComboTarget{Model: "model-" + string(rune('1'+i))}}
	}

	body := []byte(`{"messages":[{"role":"user","content":"test"}]}`)
	_, err := handler.HandleFusionChat(t.Context(), body, models, "test-combo", "", nil, nil)
	if err == nil {
		t.Fatal("expected error for oversized panel")
	}
	if err.Error() != "fusion panel too large (5 models, max 2)" {
		t.Errorf("unexpected error: %v", err)
	}
}

func TestFusionHandler_ToolBearingRequest(t *testing.T) {
	defer goleak.VerifyNone(t)

	callOrder := []string{}
	handleSingle := func(ctx context.Context, target *ComboTarget, body []byte) ([]byte, error) {
		callOrder = append(callOrder, target.Model)
		resp := map[string]any{"choices": []any{map[string]any{"message": map[string]any{"content": "Tool response"}}}}
		data, _ := json.Marshal(resp)
		return data, nil
	}

	config := DefaultFusionConfig()
	logger := &mockFusionLogger{}
	handler := NewFusionHandler(config, handleSingle, logger)

	models := []FusionModel{
		{ModelString: "model-1", Target: &ComboTarget{Model: "model-1"}},
		{ModelString: "model-2", Target: &ComboTarget{Model: "model-2"}},
		{ModelString: "model-3", Target: &ComboTarget{Model: "model-3"}},
	}

	// Request with tools and tool_choice not "none"
	body := []byte(`{"messages":[{"role":"user","content":"test"}],"tools":[{"type":"function","function":{"name":"test"}}],"tool_choice":"auto"}`)

	_, err := handler.HandleFusionChat(t.Context(), body, models, "test-combo", "judge-model", nil, nil)
	if err != nil {
		t.Fatalf("HandleFusionChat failed: %v", err)
	}

	// Should bypass panel and go directly to judge
	if len(callOrder) != 1 || callOrder[0] != "judge-model" {
		t.Errorf("expected direct call to judge-model, got %v", callOrder)
	}
}

func TestFusionHandler_ToolChoiceNone(t *testing.T) {
	defer goleak.VerifyNone(t)

	var callCount atomic.Int32
	handleSingle := func(ctx context.Context, target *ComboTarget, body []byte) ([]byte, error) {
		callCount.Add(1)
		resp := map[string]any{"choices": []any{map[string]any{"message": map[string]any{"content": "Response"}}}}
		data, _ := json.Marshal(resp)
		return data, nil
	}

	config := DefaultFusionConfig()
	logger := &mockFusionLogger{}
	handler := NewFusionHandler(config, handleSingle, logger)

	models := []FusionModel{
		{ModelString: "model-1", Target: &ComboTarget{Model: "model-1"}},
		{ModelString: "model-2", Target: &ComboTarget{Model: "model-2"}},
	}

	// Request with tools but tool_choice: "none" - should NOT be tool-bearing
	body := []byte(`{"messages":[{"role":"user","content":"test"}],"tools":[{"type":"function","function":{"name":"test"}}],"tool_choice":"none"}`)

	_, err := handler.HandleFusionChat(t.Context(), body, models, "test-combo", "", nil, nil)
	if err != nil {
		t.Fatalf("HandleFusionChat failed: %v", err)
	}

	// Should run full fusion (panel + judge) = 3 calls
	if callCount.Load() != 3 {
		t.Errorf("expected 3 calls (2 panel + 1 judge), got %d", callCount.Load())
	}
}

func TestFusionHandler_PanelTimeout(t *testing.T) {
	defer goleak.VerifyNone(t)

	var callCount atomic.Int32
	handleSingle := func(ctx context.Context, target *ComboTarget, body []byte) ([]byte, error) {
		callCount.Add(1)
		// Slow model - longer than panel hard timeout
		select {
		case <-time.After(500 * time.Millisecond):
			resp := map[string]any{"choices": []any{map[string]any{"message": map[string]any{"content": "Slow response"}}}}
			data, _ := json.Marshal(resp)
			return data, nil
		case <-ctx.Done():
			return nil, ctx.Err()
		}
	}

	config := &FusionConfig{PanelHardTimeoutMs: 50, MaxPanel: 40} // 50ms timeout
	logger := &mockFusionLogger{}
	handler := NewFusionHandler(config, handleSingle, logger)

	models := []FusionModel{
		{ModelString: "model-1", Target: &ComboTarget{Model: "model-1"}},
		{ModelString: "model-2", Target: &ComboTarget{Model: "model-2"}},
	}

	body := []byte(`{"messages":[{"role":"user","content":"test"}]}`)
	_, err := handler.HandleFusionChat(t.Context(), body, models, "test-combo", "", nil, nil)
	if err == nil {
		t.Fatal("expected error due to timeout")
	}

	// At least one model should have been attempted (timeout may fire before all start)
	attempts := callCount.Load()
	if attempts < 1 {
		t.Errorf("expected at least 1 panel attempt, got %d", attempts)
	}
}

func TestFusionHandler_QuorumGrace(t *testing.T) {
	defer goleak.VerifyNone(t)

	var callOrderMu sync.Mutex
	var callOrder []string
	handleSingle := func(ctx context.Context, target *ComboTarget, body []byte) ([]byte, error) {
		callOrderMu.Lock()
		callOrder = append(callOrder, target.Model)
		callOrderMu.Unlock()
		// First model is fast, second is slow
		if target.Model == "model-1" {
			resp := map[string]any{"choices": []any{map[string]any{"message": map[string]any{"content": "Fast answer"}}}}
			data, _ := json.Marshal(resp)
			return data, nil
		}
		// Slow model
		select {
		case <-time.After(200 * time.Millisecond):
			resp := map[string]any{"choices": []any{map[string]any{"message": map[string]any{"content": "Slow answer"}}}}
			data, _ := json.Marshal(resp)
			return data, nil
		case <-ctx.Done():
			return nil, ctx.Err()
		}
	}

	config := &FusionConfig{
		MinPanel:           1,  // Quorum of 1
		StragglerGraceMs:   50, // 50ms grace
		PanelHardTimeoutMs: 5000,
		MaxPanel:           40,
	}
	logger := &mockFusionLogger{}
	handler := NewFusionHandler(config, handleSingle, logger)

	models := []FusionModel{
		{ModelString: "model-1", Target: &ComboTarget{Model: "model-1"}},
		{ModelString: "model-2", Target: &ComboTarget{Model: "model-2"}},
	}

	body := []byte(`{"messages":[{"role":"user","content":"test"}]}`)
	result, err := handler.HandleFusionChat(t.Context(), body, models, "test-combo", "", nil, nil)
	if err != nil {
		t.Fatalf("HandleFusionChat failed: %v", err)
	}

	// Should get result from fast model, slow model may or may not complete
	callOrderMu.Lock()
	if len(callOrder) < 1 {
		t.Errorf("expected at least 1 call, got %v", callOrder)
	}
	// model-1 should be called at least once (it's the faster model)
	// but due to random ordering in collectPanel, model-2 might be called first
	model1Called := false
	for _, m := range callOrder {
		if m == "model-1" {
			model1Called = true
		}
	}
	callOrderMu.Unlock()
	if !model1Called {
		t.Errorf("expected model-1 to be called, but it was not called. Call order: %v", callOrder)
	}

	// Result should be valid
	var resultObj map[string]any
	if err := json.Unmarshal(result, &resultObj); err != nil {
		t.Errorf("result is not valid JSON: %v", err)
	}
}

func TestFusionHandler_AllPanelFail(t *testing.T) {
	defer goleak.VerifyNone(t)

	handleSingle := func(ctx context.Context, target *ComboTarget, body []byte) ([]byte, error) {
		return nil, errors.New("model failed")
	}

	config := DefaultFusionConfig()
	logger := &mockFusionLogger{}
	handler := NewFusionHandler(config, handleSingle, logger)

	models := []FusionModel{
		{ModelString: "model-1", Target: &ComboTarget{Model: "model-1"}},
		{ModelString: "model-2", Target: &ComboTarget{Model: "model-2"}},
	}

	body := []byte(`{"messages":[{"role":"user","content":"test"}]}`)
	_, err := handler.HandleFusionChat(t.Context(), body, models, "test-combo", "", nil, nil)
	if err == nil {
		t.Fatal("expected error when all panel models fail")
	}
	// Error message format: "all fusion panel models failed: [model-1=threw model-2=threw]"
	if !strings.Contains(err.Error(), "all fusion panel models failed:") {
		t.Errorf("unexpected error: %v", err)
	}
}

func TestFusionHandler_ExplicitJudge(t *testing.T) {
	defer goleak.VerifyNone(t)

	var callOrderMu sync.Mutex
	var callOrder []string
	handleSingle := func(ctx context.Context, target *ComboTarget, body []byte) ([]byte, error) {
		callOrderMu.Lock()
		callOrder = append(callOrder, target.Model)
		callOrderMu.Unlock()
		resp := map[string]any{"choices": []any{map[string]any{"message": map[string]any{"content": "Answer from " + target.Model}}}}
		data, _ := json.Marshal(resp)
		return data, nil
	}

	config := DefaultFusionConfig()
	logger := &mockFusionLogger{}
	handler := NewFusionHandler(config, handleSingle, logger)

	models := []FusionModel{
		{ModelString: "model-1", Target: &ComboTarget{Model: "model-1"}},
		{ModelString: "model-2", Target: &ComboTarget{Model: "model-2"}},
	}

	body := []byte(`{"messages":[{"role":"user","content":"test"}]}`)
	_, err := handler.HandleFusionChat(t.Context(), body, models, "test-combo", "explicit-judge", nil, nil)
	if err != nil {
		t.Fatalf("HandleFusionChat failed: %v", err)
	}

	// Should call panel models + explicit judge
	// Panel: model-1, model-2; Judge: explicit-judge
	callOrderMu.Lock()
	if len(callOrder) != 3 {
		t.Errorf("expected 3 calls (2 panel + 1 judge), got %d: %v", len(callOrder), callOrder)
	}
	// Judge should be called last
	if callOrder[2] != "explicit-judge" {
		t.Errorf("expected explicit-judge to be called last, got %v", callOrder)
	}
	callOrderMu.Unlock()
}

func TestFusionHandler_SingleSurvivorWithExplicitJudge(t *testing.T) {
	defer goleak.VerifyNone(t)

	var callOrderMu sync.Mutex
	var callOrder []string
	handleSingle := func(ctx context.Context, target *ComboTarget, body []byte) ([]byte, error) {
		callOrderMu.Lock()
		callOrder = append(callOrder, target.Model)
		callOrderMu.Unlock()
		if target.Model == "model-1" {
			return nil, errors.New("model-1 failed")
		}
		resp := map[string]any{"choices": []any{map[string]any{"message": map[string]any{"content": "Answer from " + target.Model}}}}
		data, _ := json.Marshal(resp)
		return data, nil
	}

	config := DefaultFusionConfig()
	logger := &mockFusionLogger{}
	handler := NewFusionHandler(config, handleSingle, logger)

	models := []FusionModel{
		{ModelString: "model-1", Target: &ComboTarget{Model: "model-1"}},
		{ModelString: "model-2", Target: &ComboTarget{Model: "model-2"}},
	}

	body := []byte(`{"messages":[{"role":"user","content":"test"}]}`)
	_, err := handler.HandleFusionChat(t.Context(), body, models, "test-combo", "explicit-judge", nil, nil)
	if err != nil {
		t.Fatalf("HandleFusionChat failed: %v", err)
	}

	// model-1 fails, model-2 succeeds, explicit judge synthesizes
	// Should call model-1 (fail), model-2 (success), explicit-judge (synthesize)
	callOrderMu.Lock()
	if len(callOrder) != 3 {
		t.Errorf("expected 3 calls, got %d: %v", len(callOrder), callOrder)
	}
	callOrderMu.Unlock()
}

func TestFusionHandler_AdmissionCheck(t *testing.T) {
	defer goleak.VerifyNone(t)

	var callOrderMu sync.Mutex
	var callOrder []string
	handleSingle := func(ctx context.Context, target *ComboTarget, body []byte) ([]byte, error) {
		callOrderMu.Lock()
		callOrder = append(callOrder, target.Model)
		callOrderMu.Unlock()
		resp := map[string]any{"choices": []any{map[string]any{"message": map[string]any{"content": "Answer from " + target.Model}}}}
		data, _ := json.Marshal(resp)
		return data, nil
	}

	config := DefaultFusionConfig()
	logger := &mockFusionLogger{}
	handler := NewFusionHandler(config, handleSingle, logger)

	models := []FusionModel{
		{ModelString: "model-1", Target: &ComboTarget{Model: "model-1", ConnectionID: "c1"}},
		{ModelString: "model-2", Target: &ComboTarget{Model: "model-2", ConnectionID: "c2"}},
		{ModelString: "model-3", Target: &ComboTarget{Model: "model-3", ConnectionID: "c3"}},
	}

	// Admission check rejects model-2
	admissionCheck := func(ctx context.Context, target *ComboTarget, body []byte) (bool, error) {
		return target.ConnectionID != "c2", nil
	}

	body := []byte(`{"messages":[{"role":"user","content":"test"}]}`)
	_, err := handler.HandleFusionChat(t.Context(), body, models, "test-combo", "", nil, admissionCheck)
	if err != nil {
		t.Fatalf("HandleFusionChat failed: %v", err)
	}

	// Should only call model-1, model-3 (panel) + judge = 3 calls
	// model-2 should be skipped
	callOrderMu.Lock()
	foundModel2 := slices.Contains(callOrder, "model-2")
	callOrderMu.Unlock()
	if foundModel2 {
		t.Errorf("model-2 should have been skipped by admission check, but was called: %v", callOrder)
	}
}

func TestFusionHandler_ConcurrentAccess(t *testing.T) {
	defer goleak.VerifyNone(t)

	callCount := atomic.Int32{}
	handleSingle := func(ctx context.Context, target *ComboTarget, body []byte) ([]byte, error) {
		callCount.Add(1)
		resp := map[string]any{"choices": []any{map[string]any{"message": map[string]any{"content": "Answer"}}}}
		data, _ := json.Marshal(resp)
		return data, nil
	}

	config := DefaultFusionConfig()
	logger := &mockFusionLogger{}
	handler := NewFusionHandler(config, handleSingle, logger)

	models := []FusionModel{
		{ModelString: "model-1", Target: &ComboTarget{Model: "model-1"}},
		{ModelString: "model-2", Target: &ComboTarget{Model: "model-2"}},
	}

	ctx := t.Context()
	body := []byte(`{"messages":[{"role":"user","content":"test"}]}`)

	start := make(chan struct{})
	var wg sync.WaitGroup
	for range 10 {
		wg.Go(func() {
			<-start
			_, _ = handler.HandleFusionChat(ctx, body, models, "test-combo", "", nil, nil)
		})
	}
	close(start)

	wg.Wait()
	// 10 concurrent requests * 3 calls each (2 panel + 1 judge) = 30
	// But due to concurrency, may vary slightly
	if callCount.Load() < 25 || callCount.Load() > 35 {
		t.Errorf("expected ~30 calls, got %d", callCount.Load())
	}
}

func TestFusionHandler_JudgePromptBuilding(t *testing.T) {
	defer goleak.VerifyNone(t)

	config := DefaultFusionConfig()
	logger := &mockFusionLogger{}
	handler := NewFusionHandler(config, nil, logger)

	answers := []FusionPanelResult{
		{Model: "model-1", Text: "Answer 1"},
		{Model: "model-2", Text: "Answer 2"},
	}

	prompt := handler.buildJudgePrompt(answers)

	// Check prompt contains expected elements
	expected := []string{
		"JUDGE",
		"model-fusion panel",
		"[Source 1]",
		"Answer 1",
		"[Source 2]",
		"Answer 2",
		"consensus",
		"contradictions",
		"blind spots",
		"final answer",
	}

	for _, exp := range expected {
		if !contains(prompt, exp) {
			t.Errorf("prompt missing expected text: %q", exp)
		}
	}
}

func TestFusionHandler_ExtractPanelText(t *testing.T) {
	defer goleak.VerifyNone(t)

	config := DefaultFusionConfig()
	logger := &mockFusionLogger{}
	handler := NewFusionHandler(config, nil, logger)

	tests := []struct {
		name     string
		response []byte
		expected string
	}{
		{
			name:     "OpenAI chat completion",
			response: []byte(`{"choices":[{"message":{"content":"Hello world"}}]}`),
			expected: "Hello world",
		},
		{
			name:     "OpenAI chat completion with delta",
			response: []byte(`{"choices":[{"delta":{"content":"Streaming content"}}]}`),
			expected: "Streaming content",
		},
		{
			name:     "Claude messages",
			response: []byte(`{"content":[{"type":"text","text":"Claude response"}]}`),
			expected: "Claude response",
		},
		{
			name:     "Gemini",
			response: []byte(`{"candidates":[{"content":{"parts":[{"text":"Gemini answer"}]}}]}`),
			expected: "Gemini answer",
		},
		{
			name:     "OpenAI Responses API",
			response: []byte(`{"output":[{"content":[{"text":"Responses API answer"}]}]}`),
			expected: "Responses API answer",
		},
		{
			name:     "Empty response",
			response: []byte(`{}`),
			expected: "",
		},
	}

	for _, tc := range tests {
		result := handler.extractPanelText(tc.response)
		if result != tc.expected {
			t.Errorf("%s: expected %q, got %q", tc.name, tc.expected, result)
		}
	}
}

func TestFusionHandler_BuildJudgeRequest(t *testing.T) {
	defer goleak.VerifyNone(t)

	config := DefaultFusionConfig()
	logger := &mockFusionLogger{}
	handler := NewFusionHandler(config, nil, logger)

	originalBody := []byte(`{"messages":[{"role":"user","content":"Original question"}]}`)
	answers := []FusionPanelResult{
		{Model: "model-1", Text: "Answer 1"},
		{Model: "model-2", Text: "Answer 2"},
	}

	judgeBody := handler.buildJudgeRequest(originalBody, answers)

	var req map[string]any
	if err := json.Unmarshal(judgeBody, &req); err != nil {
		t.Fatalf("judge body not valid JSON: %v", err)
	}

	// Should have messages array with original + judge prompt
	messages, ok := req["messages"].([]any)
	if !ok {
		t.Fatal("messages not found in judge request")
	}
	if len(messages) != 2 {
		t.Errorf("expected 2 messages (original + judge), got %d", len(messages))
	}
	if len(messages) >= 2 {
		lastMsg := messages[len(messages)-1].(map[string]any)
		if lastMsg["role"] != "user" {
			t.Errorf("last message role should be 'user', got %v", lastMsg["role"])
		}
		content := lastMsg["content"].(string)
		if !contains(content, "JUDGE") || !contains(content, "Answer 1") || !contains(content, "Answer 2") {
			t.Errorf("judge prompt not properly included in request")
		}
	}
}

func TestFusionHandler_AppendUserTurn(t *testing.T) {
	defer goleak.VerifyNone(t)

	config := DefaultFusionConfig()
	logger := &mockFusionLogger{}
	handler := NewFusionHandler(config, nil, logger)

	tests := []struct {
		name     string
		body     map[string]any
		expected int // expected number of messages/turns after append
	}{
		{
			name:     "messages array",
			body:     map[string]any{"messages": []any{map[string]any{"role": "user", "content": "Hello"}}},
			expected: 2,
		},
		{
			name:     "input array",
			body:     map[string]any{"input": []any{map[string]any{"role": "user", "content": "Hello"}}},
			expected: 2,
		},
		{
			name:     "contents array",
			body:     map[string]any{"contents": []any{map[string]any{"role": "user", "parts": []any{map[string]any{"text": "Hello"}}}}},
			expected: 2,
		},
		{
			name:     "input string",
			body:     map[string]any{"input": "Hello"},
			expected: 2,
		},
		{
			name:     "empty body",
			body:     map[string]any{},
			expected: 1,
		},
	}

	for _, tc := range tests {
		result := handler.appendUserTurn(tc.body, "New turn")
		var count int
		if msgs, ok := result["messages"].([]any); ok {
			count = len(msgs)
		} else if input, ok := result["input"].([]any); ok {
			count = len(input)
		} else if contents, ok := result["contents"].([]any); ok {
			count = len(contents)
		}
		if count != tc.expected {
			t.Errorf("%s: expected %d turns, got %d", tc.name, tc.expected, count)
		}
	}
}

// mockFusionLogger implements FusionLogger for testing.
type mockFusionLogger struct{}

func (mockFusionLogger) Info(category, message string, fields map[string]any)  {}
func (mockFusionLogger) Warn(category, message string, fields map[string]any)  {}
func (mockFusionLogger) Error(category, message string, fields map[string]any) {}

func TestFusionSingleModelFunc_PreservesClaudeCacheUsageBeforeTranslation(t *testing.T) {
	defer goleak.VerifyNone(t)

	db, _ := openGatewayTestDB(t)
	defer db.Close()
	writer := store.NewGatewayUsageWriter(db, store.WithFlushSize(10), store.WithFlushInterval(50*time.Millisecond))
	defer writer.Close()

	gw := NewGateway(GatewayDeps{
		DB:                   db,
		Store:                store.NewGatewayStore(db),
		UsageWriter:          writer,
		DisableFallbackProxy: true,
		OwnsRateLimiter:      true,
		HTTPClient: &http.Client{
			Transport: roundTripFunc(func(r *http.Request) (*http.Response, error) {
				claudeResp := map[string]any{
					"id":          "msg_fusion_1",
					"type":        "message",
					"role":        "assistant",
					"model":       "claude-sonnet-4",
					"stop_reason": "end_turn",
					"content": []any{
						map[string]any{"type": "text", "text": "hello from claude"},
					},
					"usage": map[string]any{
						"input_tokens":                100,
						"output_tokens":               25,
						"cache_read_input_tokens":     60,
						"cache_creation_input_tokens": 15,
					},
				}
				b, _ := json.Marshal(claudeResp)
				return &http.Response{
					StatusCode: http.StatusOK,
					Header:     http.Header{"Content-Type": {"application/json"}},
					Body:       io.NopCloser(strings.NewReader(string(b))),
				}, nil
			}),
		},
	})
	defer gw.Close()

	insertNodeWithBaseURL(t, db, "node-claude-f", "claude-compatible", "ncf", "chat", "https://claude.local/v1", "conn-cf", "sk-cf", 1)

	req := httptest.NewRequest(http.MethodPost, "/api/v1/chat/completions", strings.NewReader(`{"model":"fusion-combo","messages":[{"role":"user","content":"hi"}]}`))
	reqCtx := &chatRequestContext{
		clientFormat:  translator.FormatOpenAI,
		endpointSub:   "chat/completions",
		correlationID: "corr-fusion-cache",
		body:          map[string]any{"messages": []any{map[string]any{"role": "user", "content": "hi"}}},
		startTime:     time.Now(),
	}
	rt := resolvedTarget{
		providerID: "node-claude-f",
		model:      "claude-sonnet-4",
		format:     translator.FormatClaude,
		execName:   "anthropic",
		node: &store.GatewayProviderNode{
			ID:      "node-claude-f",
			Type:    "claude-compatible",
			Prefix:  "ncf",
			APIType: "chat",
			BaseURL: "https://claude.local/v1",
		},
	}
	targetByKey := map[string]resolvedTarget{"k1": rt}
	var attemptMu sync.Mutex
	var lastAttempt *upstreamAttempt

	fn := gw.newFusionSingleModelFunc(req, reqCtx, nil, targetByKey, &attemptMu, &lastAttempt)
	outBytes, err := fn(t.Context(), &ComboTarget{Provider: "node-claude-f", Model: "claude-sonnet-4", ExecutionKey: "k1"}, []byte(`{"messages":[{"role":"user","content":"hi"}]}`))
	if err != nil {
		t.Fatalf("newFusionSingleModelFunc failed: %v", err)
	}

	var clientObj map[string]any
	if err := json.Unmarshal(outBytes, &clientObj); err != nil {
		t.Fatalf("unmarshal client response: %v", err)
	}
	if clientObj["object"] != "chat.completion" {
		t.Fatalf("expected OpenAI translated response for client, got %v", clientObj)
	}

	if err := writer.Flush(t.Context()); err != nil {
		t.Fatalf("writer.Flush: %v", err)
	}

	var tokensIn, tokensOut, cacheRead, cacheCreate int64
	if err := db.QueryRowContext(t.Context(), `
		SELECT tokens_input, tokens_output, tokens_cache_read, tokens_cache_creation
		FROM usage_history LIMIT 1
	`).Scan(&tokensIn, &tokensOut, &cacheRead, &cacheCreate); err != nil {
		t.Fatalf("query usage_history: %v", err)
	}
	if tokensIn != 175 || tokensOut != 25 || cacheRead != 60 || cacheCreate != 15 {
		t.Fatalf("persisted fusion usage = (in=%d, out=%d, cr=%d, cc=%d), want (175, 25, 60, 15)", tokensIn, tokensOut, cacheRead, cacheCreate)
	}
}

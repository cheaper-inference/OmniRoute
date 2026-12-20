package resilience

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"sync"
	"testing"
	"time"

	"go.uber.org/goleak"
)

func TestComputeRequestHash_Basic(t *testing.T) {
	defer goleak.VerifyNone(t)

	body := map[string]any{
		"model":       "gpt-4",
		"messages":    []any{map[string]string{"role": "user", "content": "hello"}},
		"temperature": 0.7,
	}
	bodyBytes, _ := json.Marshal(body)

	hash1, err := ComputeRequestHash(bodyBytes, "tenant1")
	if err != nil {
		t.Fatalf("ComputeRequestHash error: %v", err)
	}

	hash2, err := ComputeRequestHash(bodyBytes, "tenant1")
	if err != nil {
		t.Fatalf("ComputeRequestHash error: %v", err)
	}

	if hash1 != hash2 {
		t.Errorf("Same request should produce same hash: %s != %s", hash1, hash2)
	}

	// Different tenant should produce different hash
	hash3, err := ComputeRequestHash(bodyBytes, "tenant2")
	if err != nil {
		t.Fatalf("ComputeRequestHash error: %v", err)
	}
	if hash1 == hash3 {
		t.Error("Different tenants should produce different hashes")
	}
}

func TestComputeRequestHash_DifferentBodies(t *testing.T) {
	defer goleak.VerifyNone(t)

	body1 := map[string]any{
		"model":    "gpt-4",
		"messages": []any{map[string]string{"role": "user", "content": "hello"}},
	}
	body2 := map[string]any{
		"model":    "gpt-4",
		"messages": []any{map[string]string{"role": "user", "content": "world"}},
	}

	body1Bytes, _ := json.Marshal(body1)
	body2Bytes, _ := json.Marshal(body2)

	hash1, _ := ComputeRequestHash(body1Bytes, "tenant1")
	hash2, _ := ComputeRequestHash(body2Bytes, "tenant1")

	if hash1 == hash2 {
		t.Error("Different messages should produce different hashes")
	}
}

func TestComputeRequestHash_VariousFormats(t *testing.T) {
	defer goleak.VerifyNone(t)

	tests := []struct {
		name     string
		body     map[string]any
		expected string // content field that should be extracted
	}{
		{
			name: "OpenAI format",
			body: map[string]any{
				"messages": []any{map[string]string{"role": "user", "content": "hello"}},
			},
			expected: "messages",
		},
		{
			name: "Gemini format",
			body: map[string]any{
				"contents": []any{map[string]any{"role": "user", "parts": []string{"hello"}}},
			},
			expected: "contents",
		},
		{
			name: "Responses API format",
			body: map[string]any{
				"input": "hello",
			},
			expected: "input",
		},
		{
			name: "Antigravity format",
			body: map[string]any{
				"request": map[string]any{
					"contents": []any{map[string]any{"role": "user", "parts": []string{"hello"}}},
				},
			},
			expected: "request.contents",
		},
		{
			name: "Kiro format",
			body: map[string]any{
				"conversationState": map[string]any{
					"currentMessage": map[string]any{
						"userInputMessage": map[string]any{
							"content": "hello",
						},
					},
					"history": []any{},
				},
			},
			expected: "conversationState",
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			bodyBytes, _ := json.Marshal(tt.body)
			hash, err := ComputeRequestHash(bodyBytes, "tenant1")
			if err != nil {
				t.Fatalf("ComputeRequestHash error: %v", err)
			}
			if hash == "" {
				t.Error("Hash should not be empty")
			}
			if len(hash) != 16 {
				t.Errorf("Hash should be 16 chars, got %d", len(hash))
			}
		})
	}
}

func TestComputeRequestHash_SystemContent(t *testing.T) {
	defer goleak.VerifyNone(t)

	body1 := map[string]any{
		"model":    "gpt-4",
		"messages": []any{map[string]string{"role": "user", "content": "hello"}},
		"system":   "You are a helpful assistant",
	}
	body2 := map[string]any{
		"model":    "gpt-4",
		"messages": []any{map[string]string{"role": "user", "content": "hello"}},
		"system":   "You are a rude assistant",
	}

	body1Bytes, _ := json.Marshal(body1)
	body2Bytes, _ := json.Marshal(body2)

	hash1, _ := ComputeRequestHash(body1Bytes, "tenant1")
	hash2, _ := ComputeRequestHash(body2Bytes, "tenant1")

	if hash1 == hash2 {
		t.Error("Different system prompts should produce different hashes")
	}
}

func TestComputeRequestHash_OutputTokens(t *testing.T) {
	defer goleak.VerifyNone(t)

	body1 := map[string]any{
		"model":      "gpt-4",
		"messages":   []any{map[string]string{"role": "user", "content": "hello"}},
		"max_tokens": 100,
	}
	body2 := map[string]any{
		"model":                 "gpt-4",
		"messages":              []any{map[string]string{"role": "user", "content": "hello"}},
		"max_completion_tokens": 100,
	}
	body3 := map[string]any{
		"model":             "gpt-4",
		"messages":          []any{map[string]string{"role": "user", "content": "hello"}},
		"max_output_tokens": 100,
	}

	hash1, _ := ComputeRequestHash(mustMarshal(body1), "tenant1")
	hash2, _ := ComputeRequestHash(mustMarshal(body2), "tenant1")
	hash3, _ := ComputeRequestHash(mustMarshal(body3), "tenant1")

	// All three should be different since they're hashed under different keys
	if hash1 == hash2 || hash2 == hash3 || hash1 == hash3 {
		t.Error("Different output token fields should produce different hashes")
	}
}

func TestShouldDeduplicate(t *testing.T) {
	defer goleak.VerifyNone(t)

	config := DefaultDedupConfig()

	// Should deduplicate: non-streaming, low temperature
	body1 := map[string]any{
		"model":       "gpt-4",
		"messages":    []any{},
		"temperature": 0.0,
		"stream":      false,
	}
	should, err := ShouldDeduplicate(mustMarshal(body1), config)
	if err != nil {
		t.Fatalf("ShouldDeduplicate error: %v", err)
	}
	if !should {
		t.Error("Low temp non-streaming request should be deduplicated")
	}

	// Should not deduplicate: streaming
	body2 := map[string]any{
		"model":    "gpt-4",
		"messages": []any{},
		"stream":   true,
	}
	should, err = ShouldDeduplicate(mustMarshal(body2), config)
	if err != nil {
		t.Fatalf("ShouldDeduplicate error: %v", err)
	}
	if should {
		t.Error("Streaming request should not be deduplicated")
	}

	// Should not deduplicate: high temperature
	body3 := map[string]any{
		"model":       "gpt-4",
		"messages":    []any{},
		"temperature": 1.0,
		"stream":      false,
	}
	should, err = ShouldDeduplicate(mustMarshal(body3), config)
	if err != nil {
		t.Fatalf("ShouldDeduplicate error: %v", err)
	}
	if should {
		t.Error("High temperature request should not be deduplicated")
	}

	// Should not deduplicate: disabled
	config.Enabled = false
	should, err = ShouldDeduplicate(mustMarshal(body1), config)
	if err != nil {
		t.Fatalf("ShouldDeduplicate error: %v", err)
	}
	if should {
		t.Error("Deduplication disabled should return false")
	}
}

func TestRequestDeduplicator_Basic(t *testing.T) {
	defer goleak.VerifyNone(t)

	config := DefaultDedupConfig()
	config.MaxInFlight = 100
	config.ReplayCacheSize = 100
	config.ReplayCacheTTL = 100 * time.Millisecond

	dedup := NewRequestDeduplicator(config)
	ctx := t.Context()

	callCount := 0
	fn := func() ([]byte, int, error) {
		callCount++
		return []byte(`{"result": "ok"}`), 200, nil
	}

	// First call
	result1, err := dedup.Deduplicate(ctx, "hash1", fn)
	if err != nil {
		t.Fatalf("Deduplicate error: %v", err)
	}
	if result1.WasDeduplicated {
		t.Error("First call should not be deduplicated")
	}
	if callCount != 1 {
		t.Errorf("Call count should be 1, got %d", callCount)
	}

	// Second call with same hash - should be deduplicated
	result2, err := dedup.Deduplicate(ctx, "hash1", fn)
	if err != nil {
		t.Fatalf("Deduplicate error: %v", err)
	}
	if !result2.WasDeduplicated {
		t.Error("Second call should be deduplicated")
	}
	if callCount != 1 {
		t.Errorf("Call count should still be 1, got %d", callCount)
	}

	// Different hash - should not be deduplicated
	result3, err := dedup.Deduplicate(ctx, "hash2", fn)
	if err != nil {
		t.Fatalf("Deduplicate error: %v", err)
	}
	if result3.WasDeduplicated {
		t.Error("Different hash should not be deduplicated")
	}
	if callCount != 2 {
		t.Errorf("Call count should be 2, got %d", callCount)
	}
}

func TestRequestDeduplicator_ReplayCache(t *testing.T) {
	defer goleak.VerifyNone(t)

	config := DefaultDedupConfig()
	config.ReplayCacheTTL = 50 * time.Millisecond

	dedup := NewRequestDeduplicator(config)
	ctx := t.Context()

	callCount := 0
	fn := func() ([]byte, int, error) {
		callCount++
		return []byte(`{"result": "ok"}`), 200, nil
	}

	// First call
	result1, _ := dedup.Deduplicate(ctx, "cache-hash", fn)
	if result1.WasDeduplicated {
		t.Error("First call should not be deduplicated")
	}
	if callCount != 1 {
		t.Errorf("Call count should be 1, got %d", callCount)
	}

	// Wait for in-flight to complete, then check replay cache
	time.Sleep(10 * time.Millisecond)

	// Second call - should hit replay cache
	result2, _ := dedup.Deduplicate(ctx, "cache-hash", fn)
	if !result2.WasDeduplicated {
		t.Error("Second call should be deduplicated from replay cache")
	}
	if callCount != 1 {
		t.Errorf("Call count should still be 1, got %d", callCount)
	}

	// Wait for replay cache to expire
	time.Sleep(100 * time.Millisecond)

	// Third call - should execute again
	result3, _ := dedup.Deduplicate(ctx, "cache-hash", fn)
	if result3.WasDeduplicated {
		t.Error("Third call after cache expiry should not be deduplicated")
	}
	if callCount != 2 {
		t.Errorf("Call count should be 2, got %d", callCount)
	}
}

func TestRequestDeduplicator_Concurrent(t *testing.T) {
	defer goleak.VerifyNone(t)

	config := DefaultDedupConfig()
	config.MaxInFlight = 1000

	dedup := NewRequestDeduplicator(config)
	ctx := t.Context()

	callCount := 0
	var mu sync.Mutex
	fn := func() ([]byte, int, error) {
		mu.Lock()
		callCount++
		mu.Unlock()
		time.Sleep(10 * time.Millisecond) // Simulate upstream call
		return []byte(`{"result": "ok"}`), 200, nil
	}

	var wg sync.WaitGroup
	results := make([]DedupResult[[]byte], 10)

	for i := range 10 {
		wg.Add(1)
		go func(idx int) {
			defer wg.Done()
			result, _ := dedup.Deduplicate(ctx, "concurrent-hash", fn)
			results[idx] = result
		}(i)
	}

	wg.Wait()

	// Only one actual call should have been made
	mu.Lock()
	if callCount != 1 {
		t.Errorf("Expected 1 call, got %d", callCount)
	}
	mu.Unlock()

	// With singleflight, exactly 1 caller (the leader) executes the upstream call
	// and gets WasDeduplicated=false. The other N-1 callers (followers) share the result
	// and get WasDeduplicated=true.
	leaderCount := 0
	followerCount := 0
	for _, r := range results {
		if r.WasDeduplicated {
			followerCount++
		} else {
			leaderCount++
		}
	}
	if leaderCount != 1 {
		t.Errorf("Expected exactly 1 leader (WasDeduplicated=false), got %d", leaderCount)
	}
	if followerCount != 9 {
		t.Errorf("Expected exactly 9 followers (WasDeduplicated=true), got %d", followerCount)
	}
}

func TestRequestDeduplicator_MaxInFlight(t *testing.T) {
	defer goleak.VerifyNone(t)

	config := DefaultDedupConfig()
	config.MaxInFlight = 3
	config.ReplayCacheSize = 100

	dedup := NewRequestDeduplicator(config)
	ctx := t.Context()

	fn := func() ([]byte, int, error) {
		time.Sleep(50 * time.Millisecond)
		return []byte(`{"result": "ok"}`), 200, nil
	}

	// Fill up in-flight
	for i := range 3 {
		_, _ = dedup.Deduplicate(ctx, "hash"+string(rune('a'+i)), fn)
	}

	// Wait a bit for them to be registered
	time.Sleep(10 * time.Millisecond)

	// 4th should evict oldest
	_, _ = dedup.Deduplicate(ctx, "hashd", fn)

	// The in-flight count should not exceed max
	if dedup.GetInflightCount() > config.MaxInFlight {
		t.Errorf("In-flight count %d should not exceed max %d", dedup.GetInflightCount(), config.MaxInFlight)
	}
}

func TestRequestDeduplicator_Clear(t *testing.T) {
	defer goleak.VerifyNone(t)

	config := DefaultDedupConfig()
	dedup := NewRequestDeduplicator(config)
	ctx := t.Context()

	fn := func() ([]byte, int, error) {
		return []byte(`{"result": "ok"}`), 200, nil
	}

	_, _ = dedup.Deduplicate(ctx, "hash1", fn)
	_, _ = dedup.Deduplicate(ctx, "hash2", fn)

	if dedup.GetInflightCount() != 0 {
		t.Errorf("In-flight count should be 0 after completion, got %d", dedup.GetInflightCount())
	}

	// Add to replay cache
	time.Sleep(10 * time.Millisecond)
	_, _ = dedup.Deduplicate(ctx, "hash3", fn)

	dedup.Clear()

	if dedup.GetInflightCount() != 0 {
		t.Error("In-flight should be cleared")
	}
	size, _ := dedup.GetReplayCacheStats()
	if size != 0 {
		t.Errorf("Replay cache should be cleared, size: %d", size)
	}
}

func TestIdempotencyLayer_Basic(t *testing.T) {
	defer goleak.VerifyNone(t)

	layer := NewIdempotencyLayer(100, 100*time.Millisecond)

	// Check non-existent key
	data, status, found := layer.Check("key1")
	if found {
		t.Error("Non-existent key should not be found")
	}
	if data != nil || status != 0 {
		t.Error("Non-existent key should return nil/0")
	}

	// Save a response
	layer.Save("key1", []byte(`{"result": "ok"}`), 200, 100*time.Millisecond)

	// Check again - should find it
	data, status, found = layer.Check("key1")
	if !found {
		t.Error("Saved key should be found")
	}
	if string(data) != `{"result": "ok"}` {
		t.Errorf("Wrong response data: %s", string(data))
	}
	if status != 200 {
		t.Errorf("Wrong status: %d", status)
	}
}

func TestIdempotencyLayer_Expiry(t *testing.T) {
	defer goleak.VerifyNone(t)

	layer := NewIdempotencyLayer(100, 50*time.Millisecond)

	layer.Save("key1", []byte(`{"result": "ok"}`), 200, 50*time.Millisecond)

	// Should be found immediately
	_, _, found := layer.Check("key1")
	if !found {
		t.Error("Key should be found immediately")
	}

	// Wait for expiry
	time.Sleep(100 * time.Millisecond)

	// Should not be found
	_, _, found = layer.Check("key1")
	if found {
		t.Error("Expired key should not be found")
	}
}

func TestIdempotencyLayer_SHA256Hash(t *testing.T) {
	defer goleak.VerifyNone(t)

	layer := NewIdempotencyLayer(100, time.Second)

	// Save with one key
	layer.Save("my-idempotency-key", []byte(`{"result": "ok"}`), 200, time.Second)

	// Check with same key - should find it
	_, _, found := layer.Check("my-idempotency-key")
	if !found {
		t.Error("Same idempotency key should be found")
	}

	// Check with different key - should not find it
	_, _, found = layer.Check("different-key")
	if found {
		t.Error("Different idempotency key should not be found")
	}
}

func TestIdempotencyLayer_Clear(t *testing.T) {
	defer goleak.VerifyNone(t)

	layer := NewIdempotencyLayer(100, time.Second)

	layer.Save("key1", []byte(`{"result": "ok"}`), 200, time.Second)
	layer.Save("key2", []byte(`{"result": "ok"}`), 200, time.Second)

	layer.Clear()

	_, _, found := layer.Check("key1")
	if found {
		t.Error("Cleared key should not be found")
	}

	size, _ := layer.Stats()
	if size != 0 {
		t.Errorf("Stats size should be 0 after clear, got %d", size)
	}
}

func TestIdempotencyLayer_Concurrent(t *testing.T) {
	defer goleak.VerifyNone(t)

	layer := NewIdempotencyLayer(1000, time.Second)

	var wg sync.WaitGroup
	for i := range 100 {
		wg.Add(1)
		go func(idx int) {
			defer wg.Done()
			key := "key" + string(rune(idx))
			layer.Save(key, []byte(`{"idx":`+string(rune(idx))+`}`), 200, time.Second)
			_, _, found := layer.Check(key)
			if !found {
				t.Errorf("Key %s should be found", key)
			}
		}(i)
	}
	wg.Wait()

	size, _ := layer.Stats()
	if size != 100 {
		t.Errorf("Expected 100 entries, got %d", size)
	}
}

func TestRequestDeduplicator_DeduplicateContext_LeaderCancelAndClonedBytes(t *testing.T) {
	defer goleak.VerifyNone(t)

	cfg := DefaultDedupConfig()
	cfg.Timeout = 2 * time.Second
	cfg.ReplayCacheTTL = time.Second
	dedup := NewRequestDeduplicator(cfg)

	started := make(chan struct{})
	proceed := make(chan struct{})
	fnErrCh := make(chan error, 1)

	leaderCtx, leaderCancel := context.WithCancel(t.Context())
	defer leaderCancel()

	type outcome struct {
		res DedupResult[[]byte]
		err error
	}
	leaderCh := make(chan outcome, 1)
	followerCh := make(chan outcome, 1)

	fn := func(execCtx context.Context) ([]byte, int, error) {
		close(started)
		<-proceed
		fnErrCh <- execCtx.Err()
		return []byte(`{"ok":true}`), 200, nil
	}

	go func() {
		res, err := dedup.DeduplicateContext(leaderCtx, "shared-ctx-hash", fn)
		leaderCh <- outcome{res: res, err: err}
	}()

	<-started

	go func() {
		res, err := dedup.DeduplicateContext(t.Context(), "shared-ctx-hash", fn)
		followerCh <- outcome{res: res, err: err}
	}()

	// Give follower a brief moment to join singleflight, then cancel leader.
	time.Sleep(15 * time.Millisecond)
	leaderCancel()

	leaderOut := <-leaderCh
	if !errors.Is(leaderOut.err, context.Canceled) {
		t.Fatalf("leader err = %v, want context.Canceled", leaderOut.err)
	}

	close(proceed)
	if execErr := <-fnErrCh; execErr != nil {
		t.Fatalf("detached leaderCtx was unexpectedly canceled: %v", execErr)
	}

	followerOut := <-followerCh
	if followerOut.err != nil {
		t.Fatalf("follower err = %v, want nil", followerOut.err)
	}
	if !followerOut.res.WasDeduplicated {
		t.Error("follower should have WasDeduplicated=true")
	}
	if string(followerOut.res.Result) != `{"ok":true}` {
		t.Fatalf("follower result = %q, want {\"ok\":true}", followerOut.res.Result)
	}

	// Mutate follower's slice and verify replay cache hit returns an isolated clone.
	followerOut.res.Result[0] = 'X'
	replayOut, err := dedup.DeduplicateContext(t.Context(), "shared-ctx-hash", fn)
	if err != nil {
		t.Fatalf("replay err = %v", err)
	}
	if !replayOut.WasDeduplicated || string(replayOut.Result) != `{"ok":true}` {
		t.Fatalf("replay result mutated or unexpected: (%v, %q)", replayOut.WasDeduplicated, replayOut.Result)
	}

	// Verify IdempotencyLayer.Check returns isolated clones as well.
	layer := NewIdempotencyLayer(10, time.Second)
	src := []byte(`{"idem":1}`)
	layer.Save("k1", src, 200, time.Second)
	src[0] = 'Z'
	got1, _, ok := layer.Check("k1")
	if !ok || !bytes.Equal(got1, []byte(`{"idem":1}`)) {
		t.Fatalf("IdempotencyLayer leaked input mutation: %q", got1)
	}
	got1[0] = 'Y'
	got2, _, ok := layer.Check("k1")
	if !ok || !bytes.Equal(got2, []byte(`{"idem":1}`)) {
		t.Fatalf("IdempotencyLayer leaked output mutation: %q", got2)
	}
}

func mustMarshal(v any) []byte {
	data, _ := json.Marshal(v)
	return data
}

func TestComputeRequestHash_OutputAndReasoningParamsDistinct(t *testing.T) {
	defer goleak.VerifyNone(t)

	base := map[string]any{
		"model":    "gpt-5",
		"messages": []any{map[string]any{"role": "user", "content": "hi"}},
	}
	baseHash, err := ComputeRequestHash(mustMarshal(base), "tenant1")
	if err != nil {
		t.Fatalf("base hash error: %v", err)
	}

	variants := []struct {
		name  string
		key   string
		value any
	}{
		{name: "n", key: "n", value: 2},
		{name: "stop", key: "stop", value: []string{"END"}},
		{name: "stop_sequences", key: "stop_sequences", value: []string{"DONE"}},
		{name: "seed", key: "seed", value: 42},
		{name: "logprobs", key: "logprobs", value: true},
		{name: "top_logprobs", key: "top_logprobs", value: 5},
		{name: "reasoning", key: "reasoning", value: map[string]any{"effort": "high"}},
		{name: "reasoning_effort", key: "reasoning_effort", value: "high"},
		{name: "thinking", key: "thinking", value: map[string]any{"type": "enabled", "budget_tokens": 2048}},
		{name: "output_config", key: "output_config", value: map[string]any{"effort": "max"}},
	}
	for _, tc := range variants {
		t.Run(tc.name, func(t *testing.T) {
			mut := map[string]any{
				"model":    base["model"],
				"messages": base["messages"],
				tc.key:     tc.value,
			}
			got, err := ComputeRequestHash(mustMarshal(mut), "tenant1")
			if err != nil {
				t.Fatalf("hash error: %v", err)
			}
			if got == baseHash {
				t.Fatalf("changing %s did not alter hash (both %s)", tc.key, got)
			}
		})
	}

	// Unrelated excluded fields (user, metadata) still share the base hash.
	withExcluded := map[string]any{
		"model":    base["model"],
		"messages": base["messages"],
		"user":     "u-123",
		"metadata": map[string]any{"trace": "abc"},
	}
	excludedHash, err := ComputeRequestHash(mustMarshal(withExcluded), "tenant1")
	if err != nil {
		t.Fatalf("excluded hash error: %v", err)
	}
	if excludedHash != baseHash {
		t.Fatalf("excluded fields changed hash: %s != %s", excludedHash, baseHash)
	}
}

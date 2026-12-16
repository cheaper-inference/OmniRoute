package resilience

import (
	"context"
	"crypto/sha256"
	"database/sql"
	"encoding/hex"
	"encoding/json"
	"errors"
	"net/http"
	"testing"
	"time"

	_ "modernc.org/sqlite"
)

// BenchmarkCircuitBreakerCanExecute benchmarks the circuit breaker can execute function.
func BenchmarkCircuitBreakerCanExecute(b *testing.B) {
	// Initialize circuit breaker with default config
	db, _ := sql.Open("sqlite", ":memory:")
	if db != nil {
		defer db.Close()
	}
	cb := NewCircuitBreaker("test-model", CircuitBreakerOptions{
		FailureThreshold:       5,
		ResetTimeout:           10000,
		HalfOpenRequests:       3,
		OnStateChange:          nil,
		IsFailure:              nil,
		CooldownByKind:         nil,
		ClassifyError:          nil,
		KindThresholds:         nil,
		DegradationThreshold:   0,
		MaxBackoffMultiplier:   1,
		BackoffEscalationCount: 0,
	}, db)

	b.ResetTimer()
	for i := 0; i < b.N; i++ {
		_ = cb.CanExecute()
	}
}

// BenchmarkCircuitBreakerExecuteClosed benchmarks circuit breaker execute when closed.
func BenchmarkCircuitBreakerExecuteClosed(b *testing.B) {
	// Initialize circuit breaker in CLOSED state
	db, _ := sql.Open("sqlite", ":memory:")
	if db != nil {
		defer db.Close()
	}
	cb := NewCircuitBreaker("test-model", CircuitBreakerOptions{
		FailureThreshold:       5,
		ResetTimeout:           10000,
		HalfOpenRequests:       3,
		OnStateChange:          nil,
		IsFailure:              func(err error) bool { return false },
		CooldownByKind:         nil,
		ClassifyError:          nil,
		KindThresholds:         nil,
		DegradationThreshold:   0,
		MaxBackoffMultiplier:   1,
		BackoffEscalationCount: 0,
	}, db)

	ctx := context.Background()

	b.ResetTimer()
	for i := 0; i < b.N; i++ {
		result, _ := cb.Execute(ctx, func() (any, error) {
			return nil, nil
		}, nil)
		if result != OutcomeSuccess {
			_ = errors.New("unexpected outcome")
		}
	}
}

// BenchmarkRateLimiterInMemory benchmarks the in-memory rate limiter.
func BenchmarkRateLimiterInMemory(b *testing.B) {
	rl := NewInMemoryRateLimiter(1000, 1000)
	defer rl.Close()

	ctx := context.Background()
	rules := []RateLimitRule{{Limit: 100, Window: time.Second}}

	b.ResetTimer()
	for i := 0; i < b.N; i++ {
		_, _ = rl.Check(ctx, "bench-key", rules)
	}
}

// BenchmarkClassify429 benchmarks the 429 classification function.
func BenchmarkClassify429(b *testing.B) {
	headers := make(http.Header)
	headers.Set("Retry-After", "60")
	body := map[string]interface{}{"error": "rate limit exceeded"}

	b.ResetTimer()
	for i := 0; i < b.N; i++ {
		_ = Classify429(429, headers, body)
	}
}

// BenchmarkRequestDedupHash benchmarks the request hash computation.
func BenchmarkRequestDedupHash(b *testing.B) {
	body := map[string]interface{}{
		"model":       "gpt-4",
		"messages":    []interface{}{map[string]string{"role": "user", "content": "hello"}},
		"temperature": 0.7,
	}
	bodyBytes, _ := json.Marshal(body)

	b.ResetTimer()
	for i := 0; i < b.N; i++ {
		_, _ = ComputeRequestHash(bodyBytes, "tenant1")
	}
}

// BenchmarkIdempotencyCheck benchmarks idempotency layer check.
func BenchmarkIdempotencyCheck(b *testing.B) {
	layer := NewIdempotencyLayer(100, 5*time.Second)

	// Pre-populate cache
	layer.Save("test-key", []byte(`{"result":"ok"}`), 200, 5*time.Second)

	b.ResetTimer()
	for i := 0; i < b.N; i++ {
		_, _, _ = layer.Check("test-key")
	}
}

// BenchmarkIdempotencySave benchmarks idempotency layer save.
func BenchmarkIdempotencySave(b *testing.B) {
	layer := NewIdempotencyLayer(100, 5*time.Second)

	b.ResetTimer()
	for i := 0; i < b.N; i++ {
		layer.Save("test-key", []byte(`{"result":"ok"}`), 200, 5*time.Second)
	}
}

// BenchmarkSemaphoreAcquire benchmarks semaphore acquire.
func BenchmarkSemaphoreAcquire(b *testing.B) {
	sem := NewSemaphore(5)
	ctx := context.Background()

	b.ResetTimer()
	for i := 0; i < b.N; i++ {
		release, _ := sem.Acquire(ctx)
		release()
	}
}

// BenchmarkSemaphoreManagerGet benchmarks semaphore manager get.
func BenchmarkSemaphoreManagerGet(b *testing.B) {
	mgr := NewSemaphoreManager(3)

	b.ResetTimer()
	for i := 0; i < b.N; i++ {
		_ = mgr.GetSemaphore("model1", 3)
	}
}

// BenchmarkParseRateLimitRules benchmarks rate limit rules parsing.
func BenchmarkParseRateLimitRules(b *testing.B) {
	rules := "60:60s,1000:3600s,10:1s"

	b.ResetTimer()
	for i := 0; i < b.N; i++ {
		_, _ = ParseRateLimitRules(rules)
	}
}

// BenchmarkCompositeRateLimiter benchmarks composite rate limiter.
func BenchmarkCompositeRateLimiter(b *testing.B) {
	ctx := context.Background()
	rl, _ := NewCompositeRateLimiter(ctx)
	defer rl.Close()

	rules := []RateLimitRule{{Limit: 100, Window: time.Second}}

	b.ResetTimer()
	for i := 0; i < b.N; i++ {
		_, _ = rl.Check(ctx, "bench-key", rules)
	}
}

// BenchmarkSHA256Hash benchmarks SHA-256 hash computation.
func BenchmarkSHA256Hash(b *testing.B) {
	input := "test input for hashing"

	b.ResetTimer()
	for i := 0; i < b.N; i++ {
		hash := sha256.Sum256([]byte(input))
		_ = hex.EncodeToString(hash[:])
	}
}
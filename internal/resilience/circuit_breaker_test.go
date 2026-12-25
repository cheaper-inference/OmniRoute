package resilience

import (
	"context"
	"database/sql"
	"errors"
	"path/filepath"
	"strconv"
	"sync"
	"testing"
	"time"

	"go.uber.org/goleak"
	_ "modernc.org/sqlite"
)

func TestCircuitBreaker_BasicStates(t *testing.T) {
	defer goleak.VerifyNone(t)

	cb := NewCircuitBreaker("test", CircuitBreakerOptions{
		FailureThreshold: 3,
		ResetTimeout:     1000,
		HalfOpenRequests: 1,
	}, nil)

	// Initial state should be CLOSED
	status := cb.GetStatus()
	if status.State != StateClosed {
		t.Errorf("initial state = %v, want CLOSED", status.State)
	}

	// CanExecute should be true
	if !cb.CanExecute() {
		t.Error("CLOSED breaker should allow execution")
	}
}

func TestCircuitBreaker_OpenAfterThreshold(t *testing.T) {
	defer goleak.VerifyNone(t)

	// Use threshold=5 so that 2 failures is still CLOSED (degradation at 3)
	cb := NewCircuitBreaker("test", CircuitBreakerOptions{
		FailureThreshold: 5,
		ResetTimeout:     1000,
		HalfOpenRequests: 1,
	}, nil)

	// Record 2 failures - should still be CLOSED
	cb.onFailure("", false)
	cb.onFailure("", false)
	status := cb.GetStatus()
	if status.State != StateClosed {
		t.Errorf("after 2 failures state = %v, want CLOSED", status.State)
	}
	if status.FailureCount != 2 {
		t.Errorf("failure count = %d, want 2", status.FailureCount)
	}

	// 3rd failure - should be DEGRADED (60% of 5 = 3)
	cb.onFailure("", false)
	status = cb.GetStatus()
	if status.State != StateDegraded {
		t.Errorf("after 3 failures state = %v, want DEGRADED", status.State)
	}

	// 5th failure - should OPEN
	cb.onFailure("", false)
	cb.onFailure("", false)
	status = cb.GetStatus()
	if status.State != StateOpen {
		t.Errorf("after 5 failures state = %v, want OPEN", status.State)
	}

	// CanExecute should be false
	if cb.CanExecute() {
		t.Error("OPEN breaker should not allow execution")
	}
}

func TestCircuitBreaker_DegradedState(t *testing.T) {
	defer goleak.VerifyNone(t)

	cb := NewCircuitBreaker("test", CircuitBreakerOptions{
		FailureThreshold:     5,
		DegradationThreshold: 3,
		ResetTimeout:         1000,
		HalfOpenRequests:     1,
	}, nil)

	// 2 failures - CLOSED
	cb.onFailure("", false)
	cb.onFailure("", false)
	if cb.GetStatus().State != StateClosed {
		t.Error("2 failures should be CLOSED")
	}

	// 3 failures - DEGRADED
	cb.onFailure("", false)
	if cb.GetStatus().State != StateDegraded {
		t.Error("3 failures should be DEGRADED")
	}

	// 5 failures - OPEN
	cb.onFailure("", false)
	cb.onFailure("", false)
	if cb.GetStatus().State != StateOpen {
		t.Error("5 failures should be OPEN")
	}
}

func TestCircuitBreaker_HalfOpenTransition(t *testing.T) {
	defer goleak.VerifyNone(t)

	cb := NewCircuitBreaker("test", CircuitBreakerOptions{
		FailureThreshold: 2,
		ResetTimeout:     100, // 100ms
		HalfOpenRequests: 1,
	}, nil)

	// Open the breaker
	cb.onFailure("", false)
	cb.onFailure("", false)
	if cb.GetStatus().State != StateOpen {
		t.Error("should be OPEN")
	}

	// Wait for reset timeout
	time.Sleep(150 * time.Millisecond)

	// refreshOpenState should transition to HALF_OPEN
	cb.refreshOpenState()
	status := cb.GetStatus()
	if status.State != StateHalfOpen {
		t.Errorf("after timeout state = %v, want HALF_OPEN", status.State)
	}

	// CanExecute should be true (one probe allowed)
	if !cb.CanExecute() {
		t.Error("HALF_OPEN should allow one probe")
	}
}

func TestCircuitBreaker_ProbeSuccessCloses(t *testing.T) {
	defer goleak.VerifyNone(t)

	cb := NewCircuitBreaker("test", CircuitBreakerOptions{
		FailureThreshold: 2,
		ResetTimeout:     100,
		HalfOpenRequests: 2, // Need 2 successful probes
	}, nil)

	// Open the breaker
	cb.onFailure("", false)
	cb.onFailure("", false)
	time.Sleep(150 * time.Millisecond)
	cb.refreshOpenState()

	// First probe success
	cb.onSuccess()
	if cb.GetStatus().State != StateHalfOpen {
		t.Error("after 1 probe success should still be HALF_OPEN")
	}

	// Second probe success
	cb.onSuccess()
	if cb.GetStatus().State != StateClosed {
		t.Error("after 2 probe successes should be CLOSED")
	}
	if cb.GetStatus().FailureCount != 0 {
		t.Error("failure count should be reset")
	}
}

func TestCircuitBreaker_ProbeFailureReopens(t *testing.T) {
	defer goleak.VerifyNone(t)

	cb := NewCircuitBreaker("test", CircuitBreakerOptions{
		FailureThreshold: 2,
		ResetTimeout:     100,
		HalfOpenRequests: 1,
	}, nil)

	// Open the breaker
	cb.onFailure("", false)
	cb.onFailure("", false)
	time.Sleep(150 * time.Millisecond)
	cb.refreshOpenState()

	// Probe fails
	cb.onFailure("", false)
	if cb.GetStatus().State != StateOpen {
		t.Error("probe failure should reopen circuit")
	}
	if cb.GetStatus().OpenCycleCount != 1 {
		t.Errorf("openCycleCount = %d, want 1", cb.GetStatus().OpenCycleCount)
	}
}

func TestCircuitBreaker_SuccessInClosedDecrementsFailure(t *testing.T) {
	defer goleak.VerifyNone(t)

	cb := NewCircuitBreaker("test", CircuitBreakerOptions{
		FailureThreshold: 5,
		ResetTimeout:     1000,
		HalfOpenRequests: 1,
	}, nil)

	// 3 failures
	cb.onFailure("", false)
	cb.onFailure("", false)
	cb.onFailure("", false)
	if cb.GetStatus().FailureCount != 3 {
		t.Error("failure count should be 3")
	}

	// Success should decrement
	cb.onSuccess()
	if cb.GetStatus().FailureCount != 2 {
		t.Errorf("failure count after success = %d, want 2", cb.GetStatus().FailureCount)
	}
}

func TestCircuitBreaker_KindSpecificThresholds(t *testing.T) {
	defer goleak.VerifyNone(t)

	cb := NewCircuitBreaker("test", CircuitBreakerOptions{
		FailureThreshold: 5,
		ResetTimeout:     1000,
		HalfOpenRequests: 1,
		KindThresholds: map[FailureKind]KindThresholdConfig{
			FailureKindQuotaExhausted: {
				Threshold:     2,
				ImmediateOpen: true,
			},
		},
	}, nil)

	// 1 quota_exhausted failure - should not open yet (threshold=2)
	cb.onFailure(FailureKindQuotaExhausted, true)
	if cb.GetStatus().State != StateClosed {
		t.Error("1 quota_exhausted should not open (threshold=2)")
	}

	// 2nd quota_exhausted - should immediate open
	cb.onFailure(FailureKindQuotaExhausted, true)
	if cb.GetStatus().State != StateOpen {
		t.Error("2 quota_exhausted should immediate open")
	}
}

func TestCircuitBreaker_KindCooldownOverride(t *testing.T) {
	defer goleak.VerifyNone(t)

	cb := NewCircuitBreaker("test", CircuitBreakerOptions{
		FailureThreshold: 2,
		ResetTimeout:     5000, // 5s base
		HalfOpenRequests: 1,
		CooldownByKind: map[FailureKind]int64{
			FailureKindQuotaExhausted: 60000, // 60s for quota
		},
	}, nil)

	// Fail with quota_exhausted
	cb.onFailure(FailureKindQuotaExhausted, true)
	cb.onFailure(FailureKindQuotaExhausted, true)

	status := cb.GetStatus()
	if status.State != StateOpen {
		t.Error("should be OPEN")
	}

	// Retry after should be ~60s (quota cooldown), not 5s
	retryAfter := status.RetryAfterMs
	if retryAfter < 55000 || retryAfter > 65000 {
		t.Errorf("retryAfter = %d, want ~60000 (quota cooldown)", retryAfter)
	}
}

func TestCircuitBreaker_BackoffEscalation(t *testing.T) {
	defer goleak.VerifyNone(t)

	cb := NewCircuitBreaker("test", CircuitBreakerOptions{
		FailureThreshold:       2,
		ResetTimeout:           1000,
		HalfOpenRequests:       1,
		MaxBackoffMultiplier:   4,
		BackoffEscalationCount: 2,
	}, nil)

	// Cycle 1: open -> half_open -> open
	cb.onFailure("", false)
	cb.onFailure("", false)
	time.Sleep(1100 * time.Millisecond)
	cb.refreshOpenState()   // -> HALF_OPEN
	cb.onFailure("", false) // probe fails -> OPEN, cycle=1

	// Cycle 2: open -> half_open -> open
	time.Sleep(1100 * time.Millisecond)
	cb.refreshOpenState()   // -> HALF_OPEN
	cb.onFailure("", false) // probe fails -> OPEN, cycle=2

	// Cycle 3: open -> half_open -> open (escalation starts after 2)
	time.Sleep(1100 * time.Millisecond)
	cb.refreshOpenState()   // -> HALF_OPEN
	cb.onFailure("", false) // probe fails -> OPEN, cycle=3

	status := cb.GetStatus()
	if status.OpenCycleCount != 3 {
		t.Errorf("openCycleCount = %d, want 3", status.OpenCycleCount)
	}

	// Effective reset timeout should be escalated: 1000 * 2^(3-2) = 2000
	effective := status.EffectiveResetTimeout
	if effective != 2000 {
		t.Errorf("effectiveResetTimeout = %d, want 2000", effective)
	}
}

func TestCircuitBreaker_ExecuteSuccess(t *testing.T) {
	defer goleak.VerifyNone(t)

	cb := NewCircuitBreaker("test", CircuitBreakerOptions{
		FailureThreshold: 3,
		ResetTimeout:     1000,
		HalfOpenRequests: 1,
	}, nil)

	ctx := t.Context()
	result, err := cb.Execute(ctx, func() (any, error) {
		return "success", nil
	}, nil)

	if err != nil {
		t.Errorf("Execute error: %v", err)
	}
	if result != "success" {
		t.Errorf("result = %v, want success", result)
	}
}

func TestCircuitBreaker_ExecuteFailure(t *testing.T) {
	defer goleak.VerifyNone(t)

	cb := NewCircuitBreaker("test", CircuitBreakerOptions{
		FailureThreshold: 2,
		ResetTimeout:     1000,
		HalfOpenRequests: 1,
	}, nil)

	ctx := t.Context()
	_, err := cb.Execute(ctx, func() (any, error) {
		return nil, errors.New("upstream error")
	}, nil)

	if err == nil {
		t.Error("Execute should return error")
	}

	// Second failure should open
	_, err = cb.Execute(ctx, func() (any, error) {
		return nil, errors.New("upstream error")
	}, nil)

	if err == nil {
		t.Error("Second Execute should return error")
	}

	if cb.GetStatus().State != StateOpen {
		t.Errorf("state = %v, want OPEN", cb.GetStatus().State)
	}
}

func TestCircuitBreaker_ExecuteOpenRejects(t *testing.T) {
	defer goleak.VerifyNone(t)

	cb := NewCircuitBreaker("test", CircuitBreakerOptions{
		FailureThreshold: 1,
		ResetTimeout:     5000,
		HalfOpenRequests: 1,
	}, nil)

	ctx := t.Context()
	// Open the breaker
	cb.Execute(ctx, func() (any, error) {
		return nil, errors.New("error")
	}, nil)

	// Next execute should be rejected immediately
	_, err := cb.Execute(ctx, func() (any, error) {
		return "should not run", nil
	}, nil)

	var cboe *CircuitBreakerOpenError
	if !errors.As(err, &cboe) {
		t.Errorf("expected CircuitBreakerOpenError, got %T: %v", err, err)
	}
	if cboe.CircuitName != "test" {
		t.Errorf("circuit name = %s, want test", cboe.CircuitName)
	}
}

func TestCircuitBreaker_ExecuteWithClassifyResult(t *testing.T) {
	defer goleak.VerifyNone(t)

	cb := NewCircuitBreaker("test", CircuitBreakerOptions{
		FailureThreshold: 2,
		ResetTimeout:     1000,
		HalfOpenRequests: 1,
	}, nil)

	ctx := t.Context()

	// Return resolved failure (success: false)
	_, err := cb.Execute(ctx, func() (any, error) {
		return map[string]any{"success": false, "status": 500}, nil
	}, &CircuitBreakerExecuteOptions[any]{
		ClassifyResult: func(r any) CircuitBreakerResultOutcome {
			m, ok := r.(map[string]any)
			if !ok {
				return OutcomeIgnore
			}
			if success, ok := m["success"].(bool); ok && !success {
				return OutcomeFailure
			}
			return OutcomeSuccess
		},
	})

	if err != nil {
		t.Errorf("Execute error: %v", err)
	}

	if cb.GetStatus().FailureCount != 1 {
		t.Errorf("failure count = %d, want 1", cb.GetStatus().FailureCount)
	}

	// Second resolved failure
	_, err = cb.Execute(ctx, func() (any, error) {
		return map[string]any{"success": false, "status": 500}, nil
	}, &CircuitBreakerExecuteOptions[any]{
		ClassifyResult: func(r any) CircuitBreakerResultOutcome {
			m, ok := r.(map[string]any)
			if !ok {
				return OutcomeIgnore
			}
			if success, ok := m["success"].(bool); ok && !success {
				return OutcomeFailure
			}
			return OutcomeSuccess
		},
	})

	if cb.GetStatus().State != StateOpen {
		t.Errorf("state = %v, want OPEN", cb.GetStatus().State)
	}
}

func TestCircuitBreaker_CloseDegraded(t *testing.T) {
	defer goleak.VerifyNone(t)

	cb := NewCircuitBreaker("test", CircuitBreakerOptions{
		FailureThreshold:     5,
		DegradationThreshold: 3,
		ResetTimeout:         1000,
		HalfOpenRequests:     1,
	}, nil)

	// Reach DEGRADED
	cb.onFailure("", false)
	cb.onFailure("", false)
	cb.onFailure("", false)
	if cb.GetStatus().State != StateDegraded {
		t.Error("should be DEGRADED")
	}

	// Close degraded
	closed := cb.CloseDegraded("test-reason")
	if !closed {
		t.Error("CloseDegraded should return true")
	}
	if cb.GetStatus().State != StateClosed {
		t.Errorf("state = %v, want CLOSED", cb.GetStatus().State)
	}
	if cb.GetStatus().FailureCount != 0 {
		t.Error("failure count should be 0")
	}

	// CloseDegraded on CLOSED should return false
	closed = cb.CloseDegraded("test-reason")
	if closed {
		t.Error("CloseDegraded on CLOSED should return false")
	}
}

func TestCircuitBreaker_Reset(t *testing.T) {
	defer goleak.VerifyNone(t)

	cb := NewCircuitBreaker("test", CircuitBreakerOptions{
		FailureThreshold: 2,
		ResetTimeout:     1000,
		HalfOpenRequests: 1,
	}, nil)

	cb.onFailure("", false)
	cb.onFailure("", false)
	if cb.GetStatus().State != StateOpen {
		t.Error("should be OPEN")
	}

	cb.Reset()
	status := cb.GetStatus()
	if status.State != StateClosed {
		t.Errorf("state = %v, want CLOSED", status.State)
	}
	if status.FailureCount != 0 {
		t.Error("failure count should be 0")
	}
	if status.OpenCycleCount != 0 {
		t.Error("openCycleCount should be 0")
	}
	if len(status.KindFailureCounts) != 0 {
		t.Error("kindFailureCounts should be empty")
	}
}

func TestCircuitBreaker_TransitionHistory(t *testing.T) {
	defer goleak.VerifyNone(t)

	cb := NewCircuitBreaker("test", CircuitBreakerOptions{
		FailureThreshold: 2,
		ResetTimeout:     100,
		HalfOpenRequests: 1,
	}, nil)

	cb.onFailure("", false)
	cb.onFailure("", false) // CLOSED -> DEGRADED -> OPEN (threshold=2)
	time.Sleep(150 * time.Millisecond)
	cb.refreshOpenState()   // OPEN -> HALF_OPEN
	cb.onFailure("", false) // HALF_OPEN -> OPEN

	history := cb.GetStatus().TransitionHistory
	if len(history) < 3 {
		t.Errorf("history length = %d, want >= 3", len(history))
	}

	// Check transitions: CLOSED -> DEGRADED -> OPEN -> HALF_OPEN -> OPEN
	foundClosedToDegraded := false
	foundDegradedToOpen := false
	foundOpenToHalfOpen := false
	foundHalfOpenToOpen := false
	for _, tr := range history {
		if tr.From == StateClosed && tr.To == StateDegraded {
			foundClosedToDegraded = true
		}
		if tr.From == StateDegraded && tr.To == StateOpen {
			foundDegradedToOpen = true
		}
		if tr.From == StateOpen && tr.To == StateHalfOpen {
			foundOpenToHalfOpen = true
		}
		if tr.From == StateHalfOpen && tr.To == StateOpen {
			foundHalfOpenToOpen = true
		}
	}

	if !foundClosedToDegraded {
		t.Error("missing CLOSED -> DEGRADED transition")
	}
	if !foundDegradedToOpen {
		t.Error("missing DEGRADED -> OPEN transition")
	}
	if !foundOpenToHalfOpen {
		t.Error("missing OPEN -> HALF_OPEN transition")
	}
	if !foundHalfOpenToOpen {
		t.Error("missing HALF_OPEN -> OPEN transition")
	}
}

func TestCircuitBreakerRegistry_Basic(t *testing.T) {
	defer goleak.VerifyNone(t)

	reg := NewCircuitBreakerRegistry(nil)
	defer reg.Stop()

	cb1 := reg.GetOrCreate("breaker1", CircuitBreakerOptions{FailureThreshold: 3})
	cb2 := reg.GetOrCreate("breaker2", CircuitBreakerOptions{FailureThreshold: 5})

	if cb1 == nil || cb2 == nil {
		t.Error("GetOrCreate should return breakers")
	}
	if cb1 == cb2 {
		t.Error("different names should return different breakers")
	}

	// Get existing
	cb1Again := reg.GetOrCreate("breaker1", CircuitBreakerOptions{})
	if cb1Again != cb1 {
		t.Error("GetOrCreate should return same breaker for same name")
	}
}

func TestCircuitBreakerRegistry_Eviction(t *testing.T) {
	defer goleak.VerifyNone(t)

	reg := NewCircuitBreakerRegistry(nil)
	defer reg.Stop()

	// Fill registry to max
	for i := range MaxRegistrySize {
		reg.GetOrCreate("breaker-"+string(rune(i)), CircuitBreakerOptions{})
	}

	// Add one more - should trigger eviction
	newBreaker := reg.GetOrCreate("new-breaker", CircuitBreakerOptions{})
	if newBreaker == nil {
		t.Error("should create new breaker after eviction")
	}

	// Registry size should be at eviction low water + 1
	if len(reg.breakers) > MaxRegistrySize {
		t.Errorf("registry size = %d, should be <= %d", len(reg.breakers), MaxRegistrySize)
	}
}

func TestCircuitBreakerRegistry_GetAllStatuses(t *testing.T) {
	defer goleak.VerifyNone(t)

	reg := NewCircuitBreakerRegistry(nil)
	defer reg.Stop()

	reg.GetOrCreate("breaker1", CircuitBreakerOptions{FailureThreshold: 2})
	reg.GetOrCreate("breaker2", CircuitBreakerOptions{FailureThreshold: 3})

	cb1 := reg.Get("breaker1")
	cb1.onFailure("", false)
	cb1.onFailure("", false) // OPEN

	statuses := reg.GetAllStatuses()
	if len(statuses) != 2 {
		t.Errorf("statuses count = %d, want 2", len(statuses))
	}

	foundOpen := false
	for _, s := range statuses {
		if s.Name == "breaker1" && s.State == StateOpen {
			foundOpen = true
		}
	}
	if !foundOpen {
		t.Error("breaker1 should be OPEN in statuses")
	}
}

func TestCircuitBreakerRegistry_ResetAll(t *testing.T) {
	defer goleak.VerifyNone(t)

	reg := NewCircuitBreakerRegistry(nil)
	defer reg.Stop()

	reg.GetOrCreate("breaker1", CircuitBreakerOptions{FailureThreshold: 2})
	reg.GetOrCreate("breaker2", CircuitBreakerOptions{FailureThreshold: 2})

	cb1 := reg.Get("breaker1")
	cb1.onFailure("", false)
	cb1.onFailure("", false)

	reg.ResetAll()

	if len(reg.breakers) != 0 {
		t.Errorf("registry should be empty after ResetAll, got %d", len(reg.breakers))
	}
}

func TestCircuitBreaker_Concurrent(t *testing.T) {
	defer goleak.VerifyNone(t)

	cb := NewCircuitBreaker("test", CircuitBreakerOptions{
		FailureThreshold: 100,
		ResetTimeout:     1000,
		HalfOpenRequests: 1,
	}, nil)

	var wg sync.WaitGroup
	const goroutines = 100
	const iterations = 100

	for range goroutines {
		wg.Go(func() {
			ctx := t.Context()
			for j := range iterations {
				_, _ = cb.Execute(ctx, func() (any, error) {
					if j%10 == 0 {
						return nil, errors.New("error")
					}
					return "ok", nil
				}, nil)
			}
		})
	}

	wg.Wait()
	// Just verify no panic/race
	status := cb.GetStatus()
	_ = status
}

func TestCircuitBreaker_ErrorHelpers(t *testing.T) {
	defer goleak.VerifyNone(t)

	// IsLocalStreamLifecycleError
	if !IsLocalStreamLifecycleError(errors.New("controller is already closed")) {
		t.Error("should detect controller closed")
	}
	if !IsLocalStreamLifecycleError(errors.New("request_signal_aborted")) {
		t.Error("should detect request_signal_aborted")
	}
	if !IsLocalStreamLifecycleError(errors.New("client disconnected")) {
		t.Error("should detect client disconnected")
	}
	if !IsLocalStreamLifecycleError(context.Canceled) {
		t.Error("should detect context.Canceled")
	}
	if IsLocalStreamLifecycleError(errors.New("upstream error")) {
		t.Error("upstream error should not be local")
	}

	// IsLocalExecutionError
	if !IsLocalExecutionError(errors.New("ENOENT: no such file")) {
		t.Error("should detect ENOENT")
	}
	if !IsLocalExecutionError(errors.New("command not found")) {
		t.Error("should detect command not found")
	}
	if !IsLocalExecutionError(errors.New("child process exited with code 1")) {
		t.Error("should detect child process exit")
	}
	if IsLocalExecutionError(errors.New("upstream timeout")) {
		t.Error("upstream timeout should not be local")
	}

	// IsModelCapacityOverloadError
	if !IsModelCapacityOverloadError(529) {
		t.Error("status 529 should be overload")
	}
	if !IsModelCapacityOverloadError(errors.New("model overloaded")) {
		t.Error("overloaded message should be overload")
	}
	if IsModelCapacityOverloadError(errors.New("rate limit")) {
		t.Error("rate limit should not be overload")
	}
}

func TestCircuitBreaker_GetRetryAfterMs(t *testing.T) {
	defer goleak.VerifyNone(t)

	cb := NewCircuitBreaker("test", CircuitBreakerOptions{
		FailureThreshold: 2,
		ResetTimeout:     5000,
		HalfOpenRequests: 1,
	}, nil)

	// CLOSED - should be 0
	if cb.GetRetryAfterMs() != 0 {
		t.Errorf("CLOSED retryAfter = %d, want 0", cb.GetRetryAfterMs())
	}

	// Open the breaker
	cb.onFailure("", false)
	cb.onFailure("", false)

	retryAfter := cb.GetRetryAfterMs()
	if retryAfter <= 0 || retryAfter > 6000 {
		t.Errorf("OPEN retryAfter = %d, want ~5000", retryAfter)
	}
}

func TestCircuitBreaker_CanExecute(t *testing.T) {
	defer goleak.VerifyNone(t)

	cb := NewCircuitBreaker("test", CircuitBreakerOptions{
		FailureThreshold: 2,
		ResetTimeout:     100,
		HalfOpenRequests: 1,
	}, nil)

	// CLOSED
	if !cb.CanExecute() {
		t.Error("CLOSED should allow execute")
	}

	// OPEN
	cb.onFailure("", false)
	cb.onFailure("", false)
	if cb.CanExecute() {
		t.Error("OPEN should not allow execute")
	}

	// HALF_OPEN (after timeout)
	time.Sleep(150 * time.Millisecond)
	cb.refreshOpenState()
	if !cb.CanExecute() {
		t.Error("HALF_OPEN should allow one probe")
	}

	// Exhaust probe
	cb.mu.Lock()
	cb.halfOpenAllowed = 0
	cb.mu.Unlock()
	if cb.CanExecute() {
		t.Error("HALF_OPEN with no probes should not allow execute")
	}
}

func TestCircuitBreakerRegistry_ConcurrentWithDB(t *testing.T) {
	defer goleak.VerifyNone(t)

	dir := t.TempDir()
	dbPath := filepath.Join(dir, "cb.sqlite")
	db, err := sql.Open("sqlite", dbPath+"?_pragma=journal_mode(WAL)&_pragma=busy_timeout(5000)")
	if err != nil {
		t.Fatalf("sql.Open: %v", err)
	}
	defer func() { _ = db.Close() }()

	if _, err := db.ExecContext(t.Context(), `
		CREATE TABLE domain_circuit_breakers (
			name TEXT PRIMARY KEY,
			state TEXT NOT NULL,
			failure_count INTEGER NOT NULL DEFAULT 0,
			last_failure_time INTEGER NOT NULL DEFAULT 0,
			options TEXT
		)
	`); err != nil {
		t.Fatalf("CREATE TABLE: %v", err)
	}

	reg := NewCircuitBreakerRegistry(db)
	defer reg.Stop()
	reg.mu.Lock()
	reg.maxSize = 8
	reg.evictionLowWater = 4
	reg.mu.Unlock()

	var wg sync.WaitGroup
	for g := range 12 {
		wg.Go(func() {
			for i := range 20 {
				name := "breaker-" + strconv.Itoa((g*5+i)%12)
				cb := reg.GetOrCreate(name, CircuitBreakerOptions{
					FailureThreshold: 3,
					ResetTimeout:     200,
					HalfOpenRequests: 1,
				})
				_, _ = cb.Execute(t.Context(), func() (any, error) {
					if i%3 == 0 {
						return nil, errors.New("boom")
					}
					return "ok", nil
				}, nil)
				if i%4 == 0 {
					_ = reg.GetAllStatuses()
				}
				if i%7 == 0 {
					cb.Reset()
				}
			}
		})
	}
	wg.Wait()

	reg.ResetAll()
	if statuses := reg.GetAllStatuses(); len(statuses) != 0 {
		t.Errorf("GetAllStatuses after ResetAll = %d, want 0", len(statuses))
	}
}

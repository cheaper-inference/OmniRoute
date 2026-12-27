package gateway

import (
	"context"
	"errors"
	"slices"
	"sync"
	"sync/atomic"
	"testing"
	"time"

	"go.uber.org/goleak"
)

func TestNormalizeRoutingStrategy(t *testing.T) {
	defer goleak.VerifyNone(t)

	tests := []struct {
		input    string
		expected RoutingStrategy
	}{
		{"", StrategyPriority},
		{"priority", StrategyPriority},
		{"weighted", StrategyWeighted},
		{"round-robin", StrategyRoundRobin},
		{"context-relay", StrategyContextRelay},
		{"fill-first", StrategyFillFirst},
		{"p2c", StrategyP2C},
		{"random", StrategyRandom},
		{"least-used", StrategyLeastUsed},
		{"cost-optimized", StrategyCostOptimized},
		{"reset-aware", StrategyResetAware},
		{"reset-window", StrategyResetWindow},
		{"expiry-first", StrategyExpiryFirst},
		{"headroom", StrategyHeadroom},
		{"quota-weighted", StrategyQuotaWeighted},
		{"strict-random", StrategyStrictRandom},
		{"auto", StrategyAuto},
		{"lkgp", StrategyLKGP},
		{"context-optimized", StrategyContextOptimized},
		{"cache-optimized", StrategyCacheOptimized},
		{"fusion", StrategyFusion},
		{"pipeline", StrategyPipeline},
		{"jev", StrategyJEV},
		{"quota-share", StrategyQuotaShare},
		{"usage", StrategyLeastUsed},
		{"context", StrategyContextOptimized},
		{"weekly-reset", StrategyResetWindow},
		{"unknown", StrategyPriority},
	}

	for _, tc := range tests {
		result := NormalizeRoutingStrategy(tc.input)
		if result != tc.expected {
			t.Errorf("NormalizeRoutingStrategy(%q) = %q, want %q", tc.input, result, tc.expected)
		}
	}
}

func TestNormalizeAutoRoutingStrategy(t *testing.T) {
	defer goleak.VerifyNone(t)

	tests := []struct {
		input    string
		expected AutoRoutingStrategy
	}{
		{"", AutoStrategyRules},
		{"rules", AutoStrategyRules},
		{"score", AutoStrategyScore},
		{"cost", AutoStrategyCost},
		{"eco", AutoStrategyEco},
		{"latency", AutoStrategyLatency},
		{"fast", AutoStrategyFast},
		{"sla-aware", AutoStrategySLAAware},
		{"sla", AutoStrategySLA},
		{"lkgp", AutoStrategyLKGP},
		{"nadir", AutoStrategyNadir},
		{"decision", AutoStrategyDecision},
		{"unknown", AutoStrategyRules},
	}

	for _, tc := range tests {
		result := NormalizeAutoRoutingStrategy(tc.input)
		if result != tc.expected {
			t.Errorf("NormalizeAutoRoutingStrategy(%q) = %q, want %q", tc.input, result, tc.expected)
		}
	}
}

func TestNormalizeAccountFallbackStrategy(t *testing.T) {
	defer goleak.VerifyNone(t)

	tests := []struct {
		input    string
		expected AccountFallbackStrategy
	}{
		{"", AccountFallbackPriority},
		{"priority", AccountFallbackPriority},
		{"fill-first", AccountFallbackFillFirst},
		{"round-robin", AccountFallbackRoundRobin},
		{"p2c", AccountFallbackP2C},
		{"random", AccountFallbackRandom},
		{"least-used", AccountFallbackLeastUsed},
		{"cost-optimized", AccountFallbackCostOptimized},
		{"expiry-first", AccountFallbackExpiryFirst},
		{"strict-random", AccountFallbackStrictRandom},
		{"unknown", AccountFallbackPriority},
	}

	for _, tc := range tests {
		result := NormalizeAccountFallbackStrategy(tc.input)
		if result != tc.expected {
			t.Errorf("NormalizeAccountFallbackStrategy(%q) = %q, want %q", tc.input, result, tc.expected)
		}
	}
}

func TestComboRouter_PriorityStrategy(t *testing.T) {
	defer goleak.VerifyNone(t)

	targets := []ComboTarget{
		{Provider: "p1", Model: "m1", Priority: 1, Weight: 1.0},
		{Provider: "p2", Model: "m2", Priority: 3, Weight: 1.0},
		{Provider: "p3", Model: "m3", Priority: 2, Weight: 1.0},
	}

	config := &ComboConfig{
		Strategy: StrategyPriority,
		Targets:  targets,
	}
	router := NewComboRouter(config)

	callOrder := []string{}
	handleSingle := func(ctx context.Context, target *ComboTarget, body []byte) ([]byte, error) {
		callOrder = append(callOrder, target.Provider)
		if target.Provider == "p2" {
			return []byte(`{"result": "success"}`), nil
		}
		return nil, &TargetError{Code: "server_error", Message: "failed"}
	}

	result, err := router.Route(t.Context(), []byte(`{}`), handleSingle)
	if err != nil {
		t.Fatalf("Route failed: %v", err)
	}
	if string(result) != `{"result": "success"}` {
		t.Errorf("unexpected result: %s", string(result))
	}
	// Should try p2 (priority 3) first, then p3 (priority 2), then p1 (priority 1)
	// But p2 succeeds, so only p2 should be called
	if len(callOrder) != 1 || callOrder[0] != "p2" {
		t.Errorf("expected call order [p2], got %v", callOrder)
	}
}

func TestComboRouter_RoundRobinStrategy(t *testing.T) {
	defer goleak.VerifyNone(t)

	targets := []ComboTarget{
		{Provider: "p1", Model: "m1", Priority: 1},
		{Provider: "p2", Model: "m2", Priority: 1},
		{Provider: "p3", Model: "m3", Priority: 1},
	}

	config := &ComboConfig{
		Strategy: StrategyRoundRobin,
		Targets:  targets,
	}
	router := NewComboRouter(config)

	handleSingle := func(ctx context.Context, target *ComboTarget, body []byte) ([]byte, error) {
		return []byte(`{"result": "success"}`), nil
	}

	// First call should use p1
	_, err := router.Route(t.Context(), []byte(`{}`), handleSingle)
	if err != nil {
		t.Fatalf("first route failed: %v", err)
	}
	// Second call should use p2
	_, err = router.Route(t.Context(), []byte(`{}`), handleSingle)
	if err != nil {
		t.Fatalf("second route failed: %v", err)
	}
	// Third call should use p3
	_, err = router.Route(t.Context(), []byte(`{}`), handleSingle)
	if err != nil {
		t.Fatalf("third route failed: %v", err)
	}
	// Fourth call should wrap to p1
	_, err = router.Route(t.Context(), []byte(`{}`), handleSingle)
	if err != nil {
		t.Fatalf("fourth route failed: %v", err)
	}
}

func TestComboRouter_LeastUsedStrategy(t *testing.T) {
	defer goleak.VerifyNone(t)

	targets := []ComboTarget{
		{Provider: "p1", Model: "m1", ConnectionID: "c1"},
		{Provider: "p2", Model: "m2", ConnectionID: "c2"},
		{Provider: "p3", Model: "m3", ConnectionID: "c3"},
	}

	config := &ComboConfig{
		Strategy: StrategyLeastUsed,
		Targets:  targets,
	}
	router := NewComboRouter(config)

	callCounts := map[string]int{}
	handleSingle := func(ctx context.Context, target *ComboTarget, body []byte) ([]byte, error) {
		callCounts[target.Provider]++
		return []byte(`{"result": "success"}`), nil
	}

	// Make several calls - should distribute to least used
	for i := range 6 {
		_, err := router.Route(t.Context(), []byte(`{}`), handleSingle)
		if err != nil {
			t.Fatalf("route %d failed: %v", i, err)
		}
	}

	// All should be called roughly equally (2 each)
	for provider, count := range callCounts {
		if count < 1 || count > 3 {
			t.Errorf("provider %s called %d times, expected ~2", provider, count)
		}
	}
}

func TestComboRouter_P2CStrategy(t *testing.T) {
	defer goleak.VerifyNone(t)

	targets := []ComboTarget{
		{Provider: "p1", Model: "m1", CircuitBreakerState: "CLOSED", CostPer1MTokens: 10, ErrorRate: 0.0},
		{Provider: "p2", Model: "m2", CircuitBreakerState: "CLOSED", CostPer1MTokens: 5, ErrorRate: 0.0},
		{Provider: "p3", Model: "m3", CircuitBreakerState: "OPEN", CostPer1MTokens: 1, ErrorRate: 0.0},
	}

	config := &ComboConfig{
		Strategy: StrategyP2C,
		Targets:  targets,
	}
	router := NewComboRouter(config)

	handleSingle := func(ctx context.Context, target *ComboTarget, body []byte) ([]byte, error) {
		return []byte(`{"result": "success"}`), nil
	}

	// Run multiple times - should prefer healthier/cheaper targets
	successCount := 0
	for range 20 {
		_, err := router.Route(t.Context(), []byte(`{}`), handleSingle)
		if err == nil {
			successCount++
		}
	}
	if successCount != 20 {
		t.Errorf("expected 20 successes, got %d", successCount)
	}
}

func TestComboRouter_FillFirstStrategy(t *testing.T) {
	defer goleak.VerifyNone(t)

	targets := []ComboTarget{
		{Provider: "p1", Model: "m1", QuotaRemaining: 100, QuotaTotal: 1000},
		{Provider: "p2", Model: "m2", QuotaRemaining: 500, QuotaTotal: 1000},
		{Provider: "p3", Model: "m3", QuotaRemaining: 50, QuotaTotal: 1000},
	}

	config := &ComboConfig{
		Strategy: StrategyFillFirst,
		Targets:  targets,
	}
	router := NewComboRouter(config)

	callOrder := []string{}
	handleSingle := func(ctx context.Context, target *ComboTarget, body []byte) ([]byte, error) {
		callOrder = append(callOrder, target.Provider)
		if target.Provider == "p2" {
			return []byte(`{"result": "success"}`), nil
		}
		return nil, &TargetError{Code: "server_error", Message: "failed"}
	}

	_, err := router.Route(t.Context(), []byte(`{}`), handleSingle)
	if err != nil {
		t.Fatalf("Route failed: %v", err)
	}
	// Should try p2 first (highest quota remaining)
	if len(callOrder) != 1 || callOrder[0] != "p2" {
		t.Errorf("expected call order [p2], got %v", callOrder)
	}
}

func TestComboRouter_CostOptimizedStrategy(t *testing.T) {
	defer goleak.VerifyNone(t)

	targets := []ComboTarget{
		{Provider: "p1", Model: "m1", CostPer1MTokens: 100},
		{Provider: "p2", Model: "m2", CostPer1MTokens: 10},
		{Provider: "p3", Model: "m3", CostPer1MTokens: 50},
	}

	config := &ComboConfig{
		Strategy: StrategyCostOptimized,
		Targets:  targets,
	}
	router := NewComboRouter(config)

	callOrder := []string{}
	handleSingle := func(ctx context.Context, target *ComboTarget, body []byte) ([]byte, error) {
		callOrder = append(callOrder, target.Provider)
		if target.Provider == "p2" {
			return []byte(`{"result": "success"}`), nil
		}
		return nil, &TargetError{Code: "server_error", Message: "failed"}
	}

	_, err := router.Route(t.Context(), []byte(`{}`), handleSingle)
	if err != nil {
		t.Fatalf("Route failed: %v", err)
	}
	// Should try p2 first (cheapest)
	if len(callOrder) != 1 || callOrder[0] != "p2" {
		t.Errorf("expected call order [p2], got %v", callOrder)
	}
}

func TestComboRouter_CircuitBreakerRespected(t *testing.T) {
	defer goleak.VerifyNone(t)

	targets := []ComboTarget{
		{Provider: "p1", Model: "m1", CircuitBreakerState: "OPEN"},
		{Provider: "p2", Model: "m2", CircuitBreakerState: "CLOSED"},
	}

	config := &ComboConfig{
		Strategy: StrategyPriority,
		Targets:  targets,
	}
	router := NewComboRouter(config)

	callOrder := []string{}
	handleSingle := func(ctx context.Context, target *ComboTarget, body []byte) ([]byte, error) {
		callOrder = append(callOrder, target.Provider)
		return []byte(`{"result": "success"}`), nil
	}

	_, err := router.Route(t.Context(), []byte(`{}`), handleSingle)
	if err != nil {
		t.Fatalf("Route failed: %v", err)
	}
	// Should skip p1 (OPEN) and go directly to p2
	if len(callOrder) != 1 || callOrder[0] != "p2" {
		t.Errorf("expected call order [p2], got %v", callOrder)
	}
}

func TestComboRouter_MaxAttempts(t *testing.T) {
	defer goleak.VerifyNone(t)

	targets := []ComboTarget{
		{Provider: "p1", Model: "m1"},
		{Provider: "p2", Model: "m2"},
		{Provider: "p3", Model: "m3"},
		{Provider: "p4", Model: "m4"},
		{Provider: "p5", Model: "m5"},
	}

	config := &ComboConfig{
		Strategy:    StrategyPriority,
		Targets:     targets,
		MaxAttempts: 2,
	}
	router := NewComboRouter(config)

	callCount := 0
	handleSingle := func(ctx context.Context, target *ComboTarget, body []byte) ([]byte, error) {
		callCount++
		return nil, &TargetError{Code: "server_error", Message: "failed"}
	}

	_, err := router.Route(t.Context(), []byte(`{}`), handleSingle)
	if err == nil {
		t.Fatal("expected error")
	}
	// Should only try 2 targets (MaxAttempts)
	if callCount != 2 {
		t.Errorf("expected 2 attempts, got %d", callCount)
	}
}

func TestComboRouter_ContextCancellation(t *testing.T) {
	defer goleak.VerifyNone(t)

	targets := []ComboTarget{
		{Provider: "p1", Model: "m1"},
		{Provider: "p2", Model: "m2"},
	}

	config := &ComboConfig{
		Strategy: StrategyPriority,
		Targets:  targets,
	}
	router := NewComboRouter(config)

	handleSingle := func(ctx context.Context, target *ComboTarget, body []byte) ([]byte, error) {
		// Slow handler
		select {
		case <-time.After(100 * time.Millisecond):
			return []byte(`{"result": "success"}`), nil
		case <-ctx.Done():
			return nil, ctx.Err()
		}
	}

	ctx, cancel := context.WithTimeout(t.Context(), 10*time.Millisecond)
	defer cancel()

	_, err := router.Route(ctx, []byte(`{}`), handleSingle)
	if err == nil {
		t.Fatal("expected error")
	}
	if !errors.Is(err, context.DeadlineExceeded) && !errors.Is(err, context.Canceled) {
		t.Errorf("expected context error, got %v", err)
	}
}

func TestComboRouter_TargetTimeout(t *testing.T) {
	defer goleak.VerifyNone(t)

	targets := []ComboTarget{
		{Provider: "p1", Model: "m1"},
		{Provider: "p2", Model: "m2"},
	}

	config := &ComboConfig{
		Strategy:        StrategyPriority,
		Targets:         targets,
		TargetTimeoutMs: 50, // 50ms timeout per target
	}
	router := NewComboRouter(config)

	handleSingle := func(ctx context.Context, target *ComboTarget, body []byte) ([]byte, error) {
		// Slow handler - longer than target timeout
		select {
		case <-time.After(200 * time.Millisecond):
			return []byte(`{"result": "success"}`), nil
		case <-ctx.Done():
			return nil, ctx.Err()
		}
	}

	_, err := router.Route(t.Context(), []byte(`{}`), handleSingle)
	if err == nil {
		t.Fatal("expected error")
	}
	// Should timeout on p1 and try p2, then timeout on p2 and fail
	// The error should be a timeout or "all targets failed"
}

func TestAccountFallback_Priority(t *testing.T) {
	defer goleak.VerifyNone(t)

	targets := []ComboTarget{
		{Provider: "p1", Model: "m1", ConnectionID: "c1", Priority: 1},
		{Provider: "p1", Model: "m1", ConnectionID: "c2", Priority: 3},
		{Provider: "p1", Model: "m1", ConnectionID: "c3", Priority: 2},
	}

	fallback := NewAccountFallback(AccountFallbackPriority, targets)

	selected := fallback.SelectNextAccount(t.Context(), map[string]bool{})
	if selected == nil {
		t.Fatal("expected target")
	}
	if selected.ConnectionID != "c2" {
		t.Errorf("expected c2 (highest priority), got %s", selected.ConnectionID)
	}
}

func TestAccountFallback_FillFirst(t *testing.T) {
	defer goleak.VerifyNone(t)

	targets := []ComboTarget{
		{Provider: "p1", Model: "m1", ConnectionID: "c1", QuotaRemaining: 100, QuotaTotal: 1000},
		{Provider: "p1", Model: "m1", ConnectionID: "c2", QuotaRemaining: 500, QuotaTotal: 1000},
		{Provider: "p1", Model: "m1", ConnectionID: "c3", QuotaRemaining: 50, QuotaTotal: 1000},
	}

	fallback := NewAccountFallback(AccountFallbackFillFirst, targets)

	selected := fallback.SelectNextAccount(t.Context(), map[string]bool{})
	if selected == nil {
		t.Fatal("expected target")
	}
	if selected.ConnectionID != "c2" {
		t.Errorf("expected c2 (most quota remaining), got %s", selected.ConnectionID)
	}
}

func TestAccountFallback_RoundRobin(t *testing.T) {
	defer goleak.VerifyNone(t)

	targets := []ComboTarget{
		{Provider: "p1", Model: "m1", ConnectionID: "c1"},
		{Provider: "p1", Model: "m1", ConnectionID: "c2"},
		{Provider: "p1", Model: "m1", ConnectionID: "c3"},
	}

	fallback := NewAccountFallback(AccountFallbackRoundRobin, targets)

	seen := map[string]bool{}
	for range 6 {
		selected := fallback.SelectNextAccount(t.Context(), map[string]bool{})
		if selected == nil {
			t.Fatal("expected target")
		}
		seen[selected.ConnectionID] = true
	}
	if len(seen) != 3 {
		t.Errorf("expected all 3 connections to be selected, got %v", seen)
	}
}

func TestAccountFallback_SkipsFailed(t *testing.T) {
	defer goleak.VerifyNone(t)

	targets := []ComboTarget{
		{Provider: "p1", Model: "m1", ConnectionID: "c1", Priority: 3},
		{Provider: "p1", Model: "m1", ConnectionID: "c2", Priority: 2},
		{Provider: "p1", Model: "m1", ConnectionID: "c3", Priority: 1},
	}

	fallback := NewAccountFallback(AccountFallbackPriority, targets)

	// Mark c1 as failed
	failed := map[string]bool{"p1:m1:c1": true}
	selected := fallback.SelectNextAccount(t.Context(), failed)
	if selected == nil {
		t.Fatal("expected target")
	}
	if selected.ConnectionID != "c2" {
		t.Errorf("expected c2 (next highest priority), got %s", selected.ConnectionID)
	}
}

func TestAccountFallback_SkipsOpenCircuitBreaker(t *testing.T) {
	defer goleak.VerifyNone(t)

	targets := []ComboTarget{
		{Provider: "p1", Model: "m1", ConnectionID: "c1", CircuitBreakerState: "OPEN", Priority: 3},
		{Provider: "p1", Model: "m1", ConnectionID: "c2", CircuitBreakerState: "CLOSED", Priority: 2},
	}

	fallback := NewAccountFallback(AccountFallbackPriority, targets)

	selected := fallback.SelectNextAccount(t.Context(), map[string]bool{})
	if selected == nil {
		t.Fatal("expected target")
	}
	if selected.ConnectionID != "c2" {
		t.Errorf("expected c2 (c1 has OPEN circuit breaker), got %s", selected.ConnectionID)
	}
}

func TestAccountFallback_RecordSuccess(t *testing.T) {
	defer goleak.VerifyNone(t)

	targets := []ComboTarget{
		{Provider: "p1", Model: "m1", ConnectionID: "c1"},
		{Provider: "p1", Model: "m1", ConnectionID: "c2"},
	}

	fallback := NewAccountFallback(AccountFallbackLeastUsed, targets)

	// Record success for c1 multiple times
	for range 5 {
		fallback.RecordSuccess(&targets[0])
	}

	// c2 should now be least used
	selected := fallback.SelectNextAccount(t.Context(), map[string]bool{})
	if selected == nil {
		t.Fatal("expected target")
	}
	if selected.ConnectionID != "c2" {
		t.Errorf("expected c2 (least used), got %s", selected.ConnectionID)
	}
}

func TestComboRouter_ConcurrentAccess(t *testing.T) {
	defer goleak.VerifyNone(t)

	targets := []ComboTarget{
		{Provider: "p1", Model: "m1", Priority: 1},
		{Provider: "p2", Model: "m2", Priority: 2},
		{Provider: "p3", Model: "m3", Priority: 3},
	}

	config := &ComboConfig{
		Strategy: StrategyRoundRobin,
		Targets:  targets,
	}
	router := NewComboRouter(config)

	start := make(chan struct{})
	handleSingle := func(ctx context.Context, target *ComboTarget, body []byte) ([]byte, error) {
		return []byte(`{"result": "success"}`), nil
	}

	var wg sync.WaitGroup
	var successCount atomic.Int32
	var errorCount atomic.Int32

	ctx := t.Context()
	for range 100 {
		wg.Go(func() {
			<-start
			_, err := router.Route(ctx, []byte(`{}`), handleSingle)
			if err != nil {
				errorCount.Add(1)
			} else {
				successCount.Add(1)
			}
		})
	}
	close(start)

	wg.Wait()
	if successCount.Load() != 100 {
		t.Errorf("expected 100 successes, got %d (errors: %d)", successCount.Load(), errorCount.Load())
	}
}

func TestComboRouter_AutoStrategy(t *testing.T) {
	defer goleak.VerifyNone(t)

	targets := []ComboTarget{
		{Provider: "p1", Model: "m1", CircuitBreakerState: "CLOSED", CostPer1MTokens: 10, P95LatencyMs: 100, ErrorRate: 0.01, ContextAffinity: 0.8},
		{Provider: "p2", Model: "m2", CircuitBreakerState: "CLOSED", CostPer1MTokens: 50, P95LatencyMs: 500, ErrorRate: 0.05, ContextAffinity: 0.5},
		{Provider: "p3", Model: "m3", CircuitBreakerState: "OPEN", CostPer1MTokens: 1, P95LatencyMs: 50, ErrorRate: 0.0, ContextAffinity: 0.9},
	}

	config := &ComboConfig{
		Strategy: StrategyAuto,
		Targets:  targets,
	}
	router := NewComboRouter(config)

	callOrder := []string{}
	handleSingle := func(ctx context.Context, target *ComboTarget, body []byte) ([]byte, error) {
		callOrder = append(callOrder, target.Provider)
		if target.Provider == "p1" {
			return []byte(`{"result": "success"}`), nil
		}
		return nil, &TargetError{Code: "server_error", Message: "failed"}
	}

	_, err := router.Route(t.Context(), []byte(`{}`), handleSingle)
	if err != nil {
		t.Fatalf("Route failed: %v", err)
	}
	// p3 has OPEN circuit breaker, so should not be tried first
	// p1 has best score (healthy, low cost, low latency, high context affinity)
	if len(callOrder) != 1 || callOrder[0] != "p1" {
		t.Errorf("expected call order [p1], got %v", callOrder)
	}
}

func TestAccountFallback_ConcurrentSelectionRace(t *testing.T) {
	defer goleak.VerifyNone(t)

	targets := []ComboTarget{
		{Provider: "p1", Model: "m1", ConnectionID: "c1", Priority: 1, Weight: 1.0, CostPer1MTokens: 10},
		{Provider: "p1", Model: "m1", ConnectionID: "c2", Priority: 2, Weight: 2.0, CostPer1MTokens: 5},
		{Provider: "p1", Model: "m1", ConnectionID: "c3", Priority: 3, Weight: 1.5, CostPer1MTokens: 20},
	}

	strategies := []AccountFallbackStrategy{
		AccountFallbackRandom,
		AccountFallbackStrictRandom,
		AccountFallbackP2C,
		AccountFallbackRoundRobin,
		AccountFallbackLeastUsed,
	}

	for _, strat := range strategies {
		t.Run(string(strat), func(t *testing.T) {
			fallback := NewAccountFallback(strat, targets)
			start := make(chan struct{})
			var wg sync.WaitGroup
			var nilCount atomic.Int32

			for i := range 32 {
				wg.Go(func() {
					<-start
					for j := range 25 {
						sel := fallback.SelectNextAccount(t.Context(), map[string]bool{})
						if sel == nil {
							nilCount.Add(1)
							continue
						}
						if (i+j)%3 == 0 {
							fallback.RecordSuccess(sel)
						}
					}
				})
			}
			close(start)
			wg.Wait()

			if got := nilCount.Load(); got != 0 {
				t.Fatalf("strategy %s returned nil target %d times", strat, got)
			}
		})
	}
}

func TestComboRouter_SortByWeight_CumulativeSelection(t *testing.T) {
	defer goleak.VerifyNone(t)

	router := NewComboRouter(&ComboConfig{Strategy: StrategyWeighted})
	targets := []ComboTarget{
		{Provider: "p", Model: "low", Weight: 1},
		{Provider: "p", Model: "high", Weight: 3},
		{Provider: "p", Model: "zero", Weight: 0},
	}

	const trials = 2000
	counts := make(map[string]int, len(targets))
	for range trials {
		ordered := router.sortByWeight(targets)
		if len(ordered) != 3 {
			t.Fatalf("expected 3 targets in ordered slice, got %d", len(ordered))
		}
		seen := make(map[string]bool, 3)
		for _, tgt := range ordered {
			seen[tgt.Model] = true
		}
		if !seen["low"] || !seen["high"] || !seen["zero"] {
			t.Fatalf("missing fallback target(s): %+v", ordered)
		}
		counts[ordered[0].Model]++
		// Remaining fallback targets stay ordered by weight descending.
		if ordered[1].Weight < ordered[2].Weight {
			t.Fatalf("fallback targets not ordered by descending weight: %+v", ordered[1:])
		}
	}

	if counts["zero"] != 0 {
		t.Fatalf("zero-weight target selected first %d times, want 0", counts["zero"])
	}
	if counts["low"] == 0 || counts["high"] == 0 {
		t.Fatalf("expected both positive-weight targets to be selected first, got %v", counts)
	}
	if counts["high"] <= counts["low"] {
		t.Fatalf("expected higher-weight target to win more often, got %v", counts)
	}

	// All-zero weights remain safe and preserve every target.
	allZero := []ComboTarget{
		{Provider: "p", Model: "a", Weight: 0},
		{Provider: "p", Model: "b", Weight: 0},
	}
	if got := router.sortByWeight(allZero); len(got) != 2 {
		t.Fatalf("expected 2 targets for all-zero weights, got %d", len(got))
	}
}

func TestComboRouter_StrictRandomDeckAndLKGP(t *testing.T) {
	defer goleak.VerifyNone(t)

	targets := []ComboTarget{
		{Provider: "p", Model: "m1", ConnectionID: "c1", Priority: 10, CircuitBreakerState: "CLOSED"},
		{Provider: "p", Model: "m2", ConnectionID: "c2", Priority: 5, CircuitBreakerState: "CLOSED"},
		{Provider: "p", Model: "m3", ConnectionID: "c3", Priority: 1, CircuitBreakerState: "CLOSED"},
	}

	t.Run("StrictRandom selects every target once per cycle with no boundary repeat", func(t *testing.T) {
		router := NewComboRouter(&ComboConfig{Strategy: StrategyStrictRandom, Targets: targets})
		var prev string
		for cycle := range 10 {
			seen := make(map[string]bool, len(targets))
			for range len(targets) {
				ordered := router.OrderTargets(StrategyStrictRandom, targets)
				if len(ordered) != len(targets) {
					t.Fatalf("cycle %d ordered len = %d, want %d", cycle, len(ordered), len(targets))
				}
				picked := ordered[0].Model
				if seen[picked] {
					t.Fatalf("cycle %d repeated target %q before cycle completed: %v", cycle, picked, seen)
				}
				if prev != "" && picked == prev {
					t.Fatalf("cycle %d repeated boundary target %q", cycle, picked)
				}
				seen[picked] = true
				prev = picked
			}
			if len(seen) != len(targets) {
				t.Fatalf("cycle %d saw %d targets, want %d", cycle, len(seen), len(targets))
			}
		}
	})

	t.Run("routeStrictRandom uses persistent deck", func(t *testing.T) {
		router := NewComboRouter(&ComboConfig{Strategy: StrategyStrictRandom, Targets: targets})
		seen := make(map[string]bool, len(targets))
		for range len(targets) {
			res, err := router.Route(t.Context(), nil, func(_ context.Context, target *ComboTarget, _ []byte) ([]byte, error) {
				return []byte(target.Model), nil
			})
			if err != nil {
				t.Fatalf("routeStrictRandom error: %v", err)
			}
			if seen[string(res)] {
				t.Fatalf("routeStrictRandom repeated %q within cycle", string(res))
			}
			seen[string(res)] = true
		}
	})

	t.Run("LKGP places last known good healthy target first", func(t *testing.T) {
		router := NewComboRouter(&ComboConfig{Strategy: StrategyLKGP, Targets: targets})
		// Before any success, priority order places m1 first.
		if got := router.OrderTargets(StrategyLKGP, targets)[0].Model; got != "m1" {
			t.Fatalf("initial LKGP first = %q, want m1", got)
		}
		router.RecordSuccess(targets[2]) // m3
		if got := router.OrderTargets(StrategyLKGP, targets)[0].Model; got != "m3" {
			t.Fatalf("LKGP first after success = %q, want m3", got)
		}
		// If m3 circuit breaker opens, fall back to health+priority (m1).
		openTargets := slices.Clone(targets)
		openTargets[2].CircuitBreakerState = "OPEN"
		if got := router.OrderTargets(StrategyLKGP, openTargets)[0].Model; got != "m1" {
			t.Fatalf("LKGP first with OPEN breaker = %q, want m1", got)
		}
	})

	t.Run("strictRandom preserves distinct ExecutionKey entries sharing provider/model/connection", func(t *testing.T) {
		dupTargets := []ComboTarget{
			{Provider: "openai", Model: "gpt-4o", ConnectionID: "c1", ExecutionKey: "step-0"},
			{Provider: "openai", Model: "gpt-4o", ConnectionID: "c1", ExecutionKey: "step-1"},
			{Provider: "openai", Model: "gpt-4o", ConnectionID: "c1", ExecutionKey: "step-2"},
		}
		router := NewComboRouter(&ComboConfig{Strategy: StrategyStrictRandom, Targets: dupTargets})
		seen := make(map[string]bool)
		for range 3 {
			ordered := router.OrderTargets(StrategyStrictRandom, dupTargets)
			if len(ordered) != 3 {
				t.Fatalf("expected 3 targets ordered, got %d", len(ordered))
			}
			key := ordered[0].ExecutionKey
			if seen[key] {
				t.Fatalf("strictRandom repeated ExecutionKey %q within cycle", key)
			}
			seen[key] = true
		}
	})
}

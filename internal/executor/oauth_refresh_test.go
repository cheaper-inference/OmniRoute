package executor

import (
	"context"
	"errors"
	"sync"
	"sync/atomic"
	"testing"
	"time"

	"go.uber.org/goleak"
)

// mockRefresher is a test implementation of TokenRefresher.
type mockRefresher struct {
	provider     string
	refreshCount *atomic.Int32
	refreshDelay time.Duration
	shouldFail   bool
	failError    error
	result       *TokenRefreshResult
	supportsAll  bool
}

func newMockRefresher(provider string) *mockRefresher {
	return &mockRefresher{
		provider:     provider,
		refreshCount: &atomic.Int32{},
		result: &TokenRefreshResult{
			AccessToken:  "new-access-token",
			RefreshToken: "new-refresh-token",
			ExpiresIn:    3600,
		},
		supportsAll: true,
	}
}

func (m *mockRefresher) Refresh(ctx context.Context, credentials *TokenCredentials) (*TokenRefreshResult, error) {
	m.refreshCount.Add(1)
	if m.refreshDelay > 0 {
		select {
		case <-time.After(m.refreshDelay):
		case <-ctx.Done():
			return nil, ctx.Err()
		}
	}
	if m.shouldFail && m.failError != nil {
		return nil, m.failError
	}
	return m.result, nil
}

func (m *mockRefresher) SupportsProvider(provider string) bool {
	return m.supportsAll || provider == m.provider
}

// mockLogger implements RefreshLogger for testing.
type mockLogger struct {
	mu      sync.Mutex
	entries []logEntry
}

type logEntry struct {
	level    string
	category string
	message  string
	fields   map[string]any
}

func (m *mockLogger) Info(category, message string, fields map[string]any) {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.entries = append(m.entries, logEntry{"INFO", category, message, fields})
}

func (m *mockLogger) Warn(category, message string, fields map[string]any) {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.entries = append(m.entries, logEntry{"WARN", category, message, fields})
}

func (m *mockLogger) Error(category, message string, fields map[string]any) {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.entries = append(m.entries, logEntry{"ERROR", category, message, fields})
}

func TestOAuthTokenManager_BasicRefresh(t *testing.T) {
	defer goleak.VerifyNone(t)

	refresher := newMockRefresher("test")
	logger := &mockLogger{}
	config := DefaultTokenRefreshConfig()
	manager := NewOAuthTokenManager(config, logger)
	manager.RegisterProviderRefresher("test", refresher)

	ctx := t.Context()
	credentials := &TokenCredentials{
		Provider:     "test",
		ConnectionID: "conn-1",
		RefreshToken: "refresh-token-1",
	}

	result, err := manager.RefreshToken(ctx, credentials, nil)
	if err != nil {
		t.Fatalf("RefreshToken failed: %v", err)
	}
	if result == nil {
		t.Fatal("expected result, got nil")
	}
	if result.AccessToken != "new-access-token" {
		t.Errorf("expected access token 'new-access-token', got %q", result.AccessToken)
	}
	if refresher.refreshCount.Load() != 1 {
		t.Errorf("expected refresh count 1, got %d", refresher.refreshCount.Load())
	}
}

func TestOAuthTokenManager_ConnectionMutexDeduplication(t *testing.T) {
	defer goleak.VerifyNone(t)

	refresher := newMockRefresher("test")
	refresher.refreshDelay = 100 * time.Millisecond
	logger := &mockLogger{}
	config := DefaultTokenRefreshConfig()
	manager := NewOAuthTokenManager(config, logger)
	manager.RegisterProviderRefresher("test", refresher)

	ctx := t.Context()
	credentials := &TokenCredentials{
		Provider:     "test",
		ConnectionID: "conn-1",
		RefreshToken: "refresh-token-1",
	}

	const numCallers = 50
	var wg sync.WaitGroup
	results := make(chan *TokenRefreshResult, numCallers)
	errs := make(chan error, numCallers)

	for range numCallers {
		wg.Go(func() {
			result, err := manager.RefreshToken(ctx, credentials, nil)
			if err != nil {
				errs <- err
				return
			}
			results <- result
		})
	}

	wg.Wait()
	close(results)
	close(errs)

	// Check that only 1 refresh actually happened
	if refresher.refreshCount.Load() != 1 {
		t.Errorf("expected exactly 1 refresh, got %d", refresher.refreshCount.Load())
	}

	// All callers should get the same result
	resultCount := 0
	for r := range results {
		resultCount++
		if r.AccessToken != "new-access-token" {
			t.Errorf("unexpected access token: %q", r.AccessToken)
		}
	}
	if resultCount != numCallers {
		t.Errorf("expected %d results, got %d", numCallers, resultCount)
	}

	// No errors should have occurred
	errCount := 0
	for range errs {
		errCount++
	}
	if errCount > 0 {
		t.Errorf("unexpected errors: %d", errCount)
	}
}

func TestOAuthTokenManager_CancelContextDoesNotAbortOthers(t *testing.T) {
	defer goleak.VerifyNone(t)

	refresher := newMockRefresher("test")
	refresher.refreshDelay = 200 * time.Millisecond
	logger := &mockLogger{}
	config := DefaultTokenRefreshConfig()
	manager := NewOAuthTokenManager(config, logger)
	manager.RegisterProviderRefresher("test", refresher)

	credentials := &TokenCredentials{
		Provider:     "test",
		ConnectionID: "conn-1",
		RefreshToken: "refresh-token-1",
	}

	const numCallers = 50
	var wg sync.WaitGroup
	results := make(chan *TokenRefreshResult, numCallers)
	errs := make(chan error, numCallers)

	// Start all callers
	for i := range numCallers {
		wg.Add(1)
		go func(id int) {
			defer wg.Done()
			// First caller gets a cancelled context after 50ms
			var ctx context.Context
			var cancel context.CancelFunc
			if id == 0 {
				ctx, cancel = context.WithTimeout(t.Context(), 50*time.Millisecond)
				defer cancel()
			} else {
				ctx = t.Context()
			}
			result, err := manager.RefreshToken(ctx, credentials, nil)
			if err != nil {
				errs <- err
				return
			}
			results <- result
		}(i)
	}

	wg.Wait()
	close(results)
	close(errs)

	// The refresh should still complete (only 1 actual refresh)
	if refresher.refreshCount.Load() != 1 {
		t.Errorf("expected exactly 1 refresh, got %d", refresher.refreshCount.Load())
	}

	// 49 callers should succeed (the one with cancelled context may fail)
	successCount := 0
	for r := range results {
		if r != nil && r.AccessToken == "new-access-token" {
			successCount++
		}
	}
	if successCount != numCallers-1 {
		t.Errorf("expected %d successful results, got %d", numCallers-1, successCount)
	}

	// The cancelled caller should get a context error
	cancelledErrors := 0
	for err := range errs {
		if errors.Is(err, context.DeadlineExceeded) || errors.Is(err, context.Canceled) {
			cancelledErrors++
		} else {
			t.Errorf("unexpected error: %v", err)
		}
	}
	if cancelledErrors != 1 {
		t.Errorf("expected 1 cancelled error, got %d", cancelledErrors)
	}
}

func TestOAuthTokenManager_TokenCacheDeduplication(t *testing.T) {
	defer goleak.VerifyNone(t)

	refresher := newMockRefresher("test")
	refresher.refreshDelay = 100 * time.Millisecond
	logger := &mockLogger{}
	config := DefaultTokenRefreshConfig()
	manager := NewOAuthTokenManager(config, logger)
	manager.RegisterProviderRefresher("test", refresher)

	ctx := t.Context()
	credentials := &TokenCredentials{
		Provider:     "test",
		RefreshToken: "refresh-token-1",
		// No ConnectionID - uses token-hash fallback
	}

	const numCallers = 10
	var wg sync.WaitGroup
	results := make(chan *TokenRefreshResult, numCallers)

	for range numCallers {
		wg.Go(func() {
			result, err := manager.RefreshToken(ctx, credentials, nil)
			if err != nil {
				t.Errorf("RefreshToken failed: %v", err)
				return
			}
			results <- result
		})
	}

	wg.Wait()
	close(results)

	// Only 1 refresh should happen
	if refresher.refreshCount.Load() != 1 {
		t.Errorf("expected exactly 1 refresh, got %d", refresher.refreshCount.Load())
	}

	// All callers should get results
	resultCount := 0
	for r := range results {
		resultCount++
		if r.AccessToken != "new-access-token" {
			t.Errorf("unexpected access token: %q", r.AccessToken)
		}
	}
	if resultCount != numCallers {
		t.Errorf("expected %d results, got %d", numCallers, resultCount)
	}
}

func TestOAuthTokenManager_RejectedTokenCache(t *testing.T) {
	defer goleak.VerifyNone(t)

	refresher := newMockRefresher("test")
	// Mock returns unrecoverable error on first call, then cached rejection on second
	refresher.result = &TokenRefreshResult{
		Error:        "unrecoverable_refresh_error",
		Code:         "invalid_grant",
		AccessToken:  "",
		RefreshToken: "",
	}
	logger := &mockLogger{}
	config := DefaultTokenRefreshConfig()
	manager := NewOAuthTokenManager(config, logger)
	manager.RegisterProviderRefresher("test", refresher)

	ctx := t.Context()
	credentials := &TokenCredentials{
		Provider:     "test",
		RefreshToken: "bad-refresh-token",
	}

	// First call - should attempt refresh and get unrecoverable error
	result1, err := manager.RefreshToken(ctx, credentials, nil)
	if err != nil {
		t.Fatalf("first refresh failed: %v", err)
	}
	if result1 == nil || !result1.IsUnrecoverableError() {
		t.Fatalf("expected unrecoverable error, got %v", result1)
	}
	if refresher.refreshCount.Load() != 1 {
		t.Errorf("expected 1 refresh, got %d", refresher.refreshCount.Load())
	}

	// Second call with same token - should be rejected from cache
	result2, err := manager.RefreshToken(ctx, credentials, nil)
	if err != nil {
		t.Fatalf("second refresh failed: %v", err)
	}
	if result2 == nil || !result2.IsUnrecoverableError() {
		t.Fatalf("expected unrecoverable error from cache, got %v", result2)
	}
	// Refresh count should still be 1 (cached rejection)
	if refresher.refreshCount.Load() != 1 {
		t.Errorf("expected still 1 refresh (cached rejection), got %d", refresher.refreshCount.Load())
	}
}

func TestOAuthTokenManager_GetRefreshLeadMs(t *testing.T) {
	defer goleak.VerifyNone(t)

	logger := &mockLogger{}
	config := DefaultTokenRefreshConfig()
	manager := NewOAuthTokenManager(config, logger)

	// Test provider-specific lead times
	tests := []struct {
		provider             string
		providerSpecificData map[string]any
		expected             int64
	}{
		{"chatgpt", nil, 60_000},
		{"codex", nil, 5 * 60 * 1000},
		{"antigravity", nil, 15 * 60 * 1000},
		{"unknown", nil, 5 * 60 * 1000},                                         // default
		{"chatgpt", map[string]any{"refreshLeadMs": float64(120_000)}, 120_000}, // override
		{"chatgpt", map[string]any{"refreshLeadMs": int64(120_000)}, 120_000},   // override int64
		{"chatgpt", map[string]any{"refreshLeadMs": 120000}, 120_000},           // override int
	}

	for _, tc := range tests {
		lead := manager.GetRefreshLeadMs(tc.provider, tc.providerSpecificData)
		if lead != tc.expected {
			t.Errorf("GetRefreshLeadMs(%q, %v) = %d, want %d", tc.provider, tc.providerSpecificData, lead, tc.expected)
		}
	}
}

func TestOAuthTokenManager_DeprecatedProvider(t *testing.T) {
	defer goleak.VerifyNone(t)

	logger := &mockLogger{}
	config := DefaultTokenRefreshConfig()
	manager := NewOAuthTokenManager(config, logger)

	ctx := t.Context()
	credentials := &TokenCredentials{
		Provider:     "gemini-cli",
		RefreshToken: "refresh-token-1",
	}

	result, err := manager.RefreshToken(ctx, credentials, nil)
	if err != nil {
		t.Fatalf("RefreshToken failed: %v", err)
	}
	if result == nil {
		t.Fatal("expected result")
	}
	if !result.IsUnrecoverableError() {
		t.Fatal("expected unrecoverable error")
	}
	if result.Code != "provider_deprecated" {
		t.Errorf("expected code 'provider_deprecated', got %q", result.Code)
	}
	if result.MigrateTo != "gemini" {
		t.Errorf("expected migrateTo 'gemini', got %q", result.MigrateTo)
	}
}

func TestOAuthTokenManager_NoRefreshToken(t *testing.T) {
	defer goleak.VerifyNone(t)

	logger := &mockLogger{}
	config := DefaultTokenRefreshConfig()
	manager := NewOAuthTokenManager(config, logger)

	ctx := t.Context()
	credentials := &TokenCredentials{
		Provider:     "test",
		RefreshToken: "",
	}

	result, err := manager.RefreshToken(ctx, credentials, nil)
	if err != nil {
		t.Fatalf("RefreshToken failed: %v", err)
	}
	if result != nil {
		t.Errorf("expected nil result, got %v", result)
	}
}

func TestOAuthTokenManager_ClearCaches(t *testing.T) {
	defer goleak.VerifyNone(t)

	refresher := newMockRefresher("test")
	refresher.refreshDelay = 100 * time.Millisecond
	logger := &mockLogger{}
	config := DefaultTokenRefreshConfig()
	manager := NewOAuthTokenManager(config, logger)
	manager.RegisterProviderRefresher("test", refresher)

	ctx := t.Context()
	credentials := &TokenCredentials{
		Provider:     "test",
		ConnectionID: "conn-1",
		RefreshToken: "refresh-token-1",
	}

	// First refresh
	_, err := manager.RefreshToken(ctx, credentials, nil)
	if err != nil {
		t.Fatalf("first refresh failed: %v", err)
	}
	if refresher.refreshCount.Load() != 1 {
		t.Errorf("expected 1 refresh, got %d", refresher.refreshCount.Load())
	}

	// Clear caches
	manager.ClearCaches()

	// Second refresh after clear - should execute again
	_, err = manager.RefreshToken(ctx, credentials, nil)
	if err != nil {
		t.Fatalf("second refresh failed: %v", err)
	}
	if refresher.refreshCount.Load() != 2 {
		t.Errorf("expected 2 refreshes after cache clear, got %d", refresher.refreshCount.Load())
	}
}

func TestOAuthTokenManager_ConcurrentDifferentConnections(t *testing.T) {
	defer goleak.VerifyNone(t)

	refresher := newMockRefresher("test")
	refresher.refreshDelay = 50 * time.Millisecond
	logger := &mockLogger{}
	config := DefaultTokenRefreshConfig()
	manager := NewOAuthTokenManager(config, logger)
	manager.RegisterProviderRefresher("test", refresher)

	ctx := t.Context()

	const numConnections = 10
	const callersPerConnection = 5
	var wg sync.WaitGroup
	results := make(chan *TokenRefreshResult, numConnections*callersPerConnection)

	for conn := range numConnections {
		connID := "conn-" + string(rune('0'+conn))
		for range callersPerConnection {
			wg.Add(1)
			go func(cID string) {
				defer wg.Done()
				creds := &TokenCredentials{
					Provider:     "test",
					ConnectionID: cID,
					RefreshToken: "refresh-token-" + cID,
				}
				result, err := manager.RefreshToken(ctx, creds, nil)
				if err != nil {
					t.Errorf("RefreshToken failed for %s: %v", cID, err)
					return
				}
				results <- result
			}(connID)
		}
	}

	wg.Wait()
	close(results)

	// Each connection should trigger its own refresh
	if refresher.refreshCount.Load() != numConnections {
		t.Errorf("expected %d refreshes (one per connection), got %d", numConnections, refresher.refreshCount.Load())
	}

	resultCount := 0
	for range results {
		resultCount++
	}
	if resultCount != numConnections*callersPerConnection {
		t.Errorf("expected %d results, got %d", numConnections*callersPerConnection, resultCount)
	}
}

func TestOAuthTokenManager_OnPersistCalled(t *testing.T) {
	defer goleak.VerifyNone(t)

	refresher := newMockRefresher("test")
	logger := &mockLogger{}
	config := DefaultTokenRefreshConfig()
	manager := NewOAuthTokenManager(config, logger)
	manager.RegisterProviderRefresher("test", refresher)

	ctx := t.Context()
	credentials := &TokenCredentials{
		Provider:     "test",
		ConnectionID: "conn-1",
		RefreshToken: "refresh-token-1",
	}

	persistCalled := false
	var persistResult *TokenRefreshResult
	onPersist := func(result *TokenRefreshResult) error {
		persistCalled = true
		persistResult = result
		return nil
	}

	result, err := manager.RefreshToken(ctx, credentials, onPersist)
	if err != nil {
		t.Fatalf("RefreshToken failed: %v", err)
	}
	if !persistCalled {
		t.Fatal("onPersist was not called")
	}
	if persistResult == nil || result == nil {
		t.Fatalf("expected non-nil results: persist=%+v, result=%+v", persistResult, result)
	}
	if persistResult == result {
		t.Error("leader result must be cloned instead of aliasing onPersist argument")
	}
	if persistResult.AccessToken != result.AccessToken || persistResult.RefreshToken != result.RefreshToken {
		t.Errorf("onPersist received mismatched tokens: persist=%+v, result=%+v", persistResult, result)
	}
}

func TestOAuthTokenManager_OnPersistError(t *testing.T) {
	defer goleak.VerifyNone(t)

	refresher := newMockRefresher("test")
	logger := &mockLogger{}
	config := DefaultTokenRefreshConfig()
	manager := NewOAuthTokenManager(config, logger)
	manager.RegisterProviderRefresher("test", refresher)

	ctx := t.Context()
	credentials := &TokenCredentials{
		Provider:     "test",
		ConnectionID: "conn-1",
		RefreshToken: "refresh-token-1",
	}

	onPersist := func(result *TokenRefreshResult) error {
		return errors.New("persist failed")
	}

	_, err := manager.RefreshToken(ctx, credentials, onPersist)
	if err == nil {
		t.Fatal("expected error from onPersist")
	}
	if err.Error() != "persist failed" {
		t.Errorf("expected 'persist failed', got %v", err)
	}
}

type hookRefresher struct {
	*mockRefresher
	onFinish func()
}

func (h *hookRefresher) Refresh(ctx context.Context, credentials *TokenCredentials) (*TokenRefreshResult, error) {
	defer func() {
		if h.onFinish != nil {
			h.onFinish()
		}
	}()
	return h.mockRefresher.Refresh(ctx, credentials)
}

func TestOAuthTokenManager_ContextWithoutCancel(t *testing.T) {
	defer goleak.VerifyNone(t)

	refreshDone := make(chan struct{})
	var closeOnce sync.Once
	refresher := &hookRefresher{
		mockRefresher: newMockRefresher("test"),
		onFinish: func() {
			closeOnce.Do(func() { close(refreshDone) })
		},
	}
	refresher.refreshDelay = 120 * time.Millisecond
	logger := &mockLogger{}
	config := DefaultTokenRefreshConfig()
	manager := NewOAuthTokenManager(config, logger)
	manager.RegisterProviderRefresher("test", refresher)

	credentials := &TokenCredentials{
		Provider:     "test",
		ConnectionID: "conn-1",
		RefreshToken: "refresh-token-1",
	}

	// Create a context that will be cancelled quickly
	ctx, cancel := context.WithTimeout(t.Context(), 30*time.Millisecond)
	defer cancel()

	// Start refresh in background
	resultCh := make(chan *TokenRefreshResult, 1)
	errCh := make(chan error, 1)
	go func() {
		result, err := manager.RefreshToken(ctx, credentials, nil)
		if err != nil {
			errCh <- err
			return
		}
		resultCh <- result
	}()

	// Wait for context to cancel
	select {
	case <-ctx.Done():
		// Context cancelled, but refresh should continue
	case <-time.After(500 * time.Millisecond):
		t.Fatal("context did not cancel in time")
	}

	// Wait for refresh to complete (it should succeed despite cancelled context)
	select {
	case result := <-resultCh:
		if result == nil || result.AccessToken != "new-access-token" {
			t.Errorf("expected successful result, got %v", result)
		}
	case err := <-errCh:
		// The caller gets context cancelled error, but refresh continues in background
		if !errors.Is(err, context.DeadlineExceeded) && !errors.Is(err, context.Canceled) {
			t.Errorf("unexpected error: %v", err)
		}
		select {
		case <-refreshDone:
		case <-time.After(time.Second):
			t.Fatal("background refresh did not complete in time")
		}
		if refresher.refreshCount.Load() != 1 {
			t.Errorf("expected 1 refresh completed in background, got %d", refresher.refreshCount.Load())
		}
	case <-time.After(1 * time.Second):
		t.Fatal("refresh did not complete in time")
	}
}

func TestOAuthTokenManager_NilCredentialsGuard(t *testing.T) {
	defer goleak.VerifyNone(t)

	logger := &mockLogger{}
	manager := NewOAuthTokenManager(DefaultTokenRefreshConfig(), logger)

	res, err := manager.RefreshToken(t.Context(), nil, nil)
	if err != nil {
		t.Fatalf("RefreshToken(nil) error = %v, want nil", err)
	}
	if res != nil {
		t.Fatalf("RefreshToken(nil) = %v, want nil", res)
	}
}

func TestOAuthTokenManager_LeaderOnlyOnPersistAndIsolatedClones(t *testing.T) {
	defer goleak.VerifyNone(t)

	for _, tc := range []struct {
		name   string
		connID string
	}{
		{name: "layer1_connection_mutex", connID: "conn-coalesce"},
		{name: "layer2_token_cache", connID: ""},
	} {
		t.Run(tc.name, func(t *testing.T) {
			refresher := newMockRefresher("test")
			refresher.refreshDelay = 50 * time.Millisecond
			refresher.result = &TokenRefreshResult{
				AccessToken:          "shared-access",
				RefreshToken:         "shared-refresh",
				ExpiresIn:            3600,
				ProviderSpecificData: map[string]any{"scope": "read"},
			}
			manager := NewOAuthTokenManager(DefaultTokenRefreshConfig(), &mockLogger{})
			manager.RegisterProviderRefresher("test", refresher)

			var persistCalls atomic.Int32
			onPersist := func(r *TokenRefreshResult) error {
				persistCalls.Add(1)
				return nil
			}

			const callers = 20
			results := make([]*TokenRefreshResult, callers)
			var wg sync.WaitGroup
			for i := range callers {
				wg.Go(func() {
					creds := &TokenCredentials{
						Provider:     "test",
						ConnectionID: tc.connID,
						RefreshToken: "rt-coalesce",
					}
					res, err := manager.RefreshToken(t.Context(), creds, onPersist)
					if err != nil {
						t.Errorf("caller %d RefreshToken failed: %v", i, err)
						return
					}
					results[i] = res
				})
			}
			wg.Wait()

			if got := refresher.refreshCount.Load(); got != 1 {
				t.Fatalf("refreshCount = %d, want 1", got)
			}
			if got := persistCalls.Load(); got != 1 {
				t.Fatalf("onPersist calls = %d, want 1 (leader only)", got)
			}

			// Mutating one caller's result must not affect any other caller's clone.
			results[0].AccessToken = "mutated-token"
			results[0].ProviderSpecificData["scope"] = "mutated-scope"
			for i := 1; i < callers; i++ {
				if results[i].AccessToken != "shared-access" {
					t.Fatalf("caller %d AccessToken mutated to %q", i, results[i].AccessToken)
				}
				if results[i].ProviderSpecificData["scope"] != "read" {
					t.Fatalf("caller %d ProviderSpecificData mutated to %v", i, results[i].ProviderSpecificData["scope"])
				}
			}
		})
	}
}

func TestOAuthTokenManager_BoundedBackgroundTimeoutAndConcurrentConfig(t *testing.T) {
	defer goleak.VerifyNone(t)

	refresher := newMockRefresher("test")
	refresher.refreshDelay = 500 * time.Millisecond
	manager := NewOAuthTokenManager(DefaultTokenRefreshConfig(), &mockLogger{})
	manager.RegisterProviderRefresher("test", refresher)
	manager.SetRefreshMutexMaxMsForTest(40)

	// Concurrently read config while canceled caller triggers background refresh.
	var cfgWG sync.WaitGroup
	stopCfg := make(chan struct{})
	cfgWG.Go(func() {
		for {
			select {
			case <-stopCfg:
				return
			default:
				manager.SetRefreshMutexMaxMsForTest(40)
				_ = manager.GetRefreshLeadMs("chatgpt", nil)
			}
		}
	})
	defer func() {
		close(stopCfg)
		cfgWG.Wait()
	}()

	callerCtx, cancel := context.WithCancel(t.Context())
	cancel()

	creds := &TokenCredentials{
		Provider:     "test",
		ConnectionID: "conn-timeout",
		RefreshToken: "rt-timeout",
	}
	if _, err := manager.RefreshToken(callerCtx, creds, nil); !errors.Is(err, context.Canceled) {
		t.Fatalf("expected context.Canceled, got %v", err)
	}

	// Even with a fresh un-canceled caller, bounded refreshTimeout (40ms) aborts the 500ms mock.
	_, err := manager.RefreshToken(t.Context(), creds, nil)
	if !errors.Is(err, context.DeadlineExceeded) {
		t.Fatalf("expected context.DeadlineExceeded from bounded refreshTimeout, got %v", err)
	}
}

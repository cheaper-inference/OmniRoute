// Package executor provides OAuth token refresh functionality with deduplication.
package executor

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"sync"
	"time"

	"golang.org/x/sync/singleflight"
)

// TokenRefreshConfig holds configuration for token refresh behavior.
type TokenRefreshConfig struct {
	// RefreshMutexMaxMs is the maximum time a refresh operation can hold the mutex.
	// Default: 90 seconds.
	RefreshMutexMaxMs int64

	// TokenExpiryBufferMs is the default buffer before token expiry to trigger refresh.
	// Default: 5 minutes.
	TokenExpiryBufferMs int64

	// RefreshLeadMs maps provider names to their proactive refresh lead times.
	RefreshLeadMs map[string]int64
}

// DefaultTokenRefreshConfig returns the default configuration.
func DefaultTokenRefreshConfig() *TokenRefreshConfig {
	return &TokenRefreshConfig{
		RefreshMutexMaxMs:   90_000,
		TokenExpiryBufferMs: 5 * 60 * 1000,
		RefreshLeadMs: map[string]int64{
			"chatgpt":       60_000,
			"codex":         5 * 60 * 1000,
			"openai":        5 * 60 * 1000,
			"claude":        5 * 60 * 1000,
			"gitlab-duo":    5 * 60 * 1000,
			"kiro":          5 * 60 * 1000,
			"kimi-coding":   5 * 60 * 1000,
			"antigravity":   15 * 60 * 1000,
			"agy":           15 * 60 * 1000,
		},
	}
}

// TokenCredentials holds the credentials needed for token refresh.
type TokenCredentials struct {
	Provider              string
	ConnectionID          string
	RefreshToken          string
	AccessToken           string
	ExpiresAt             string
	ProviderSpecificData  map[string]any
}

// TokenRefreshResult represents the result of a token refresh operation.
type TokenRefreshResult struct {
	AccessToken          string
	RefreshToken         string
	ExpiresIn            int64
	ExpiresAt            string
	ProviderSpecificData map[string]any
	Error                string
	Code                 string
	MigrateTo            string
	Reason               string
}

// IsUnrecoverableError returns true if the refresh error is unrecoverable.
func (r *TokenRefreshResult) IsUnrecoverableError() bool {
	if r == nil {
		return false
	}
	return r.Error == "unrecoverable_refresh_error"
}

// NoRefreshNeeded is a sentinel value indicating no refresh was needed.
var NoRefreshNeeded = &TokenRefreshResult{Error: "no_refresh_needed"}

// TokenRefresher defines the interface for provider-specific token refresh.
type TokenRefresher interface {
	Refresh(ctx context.Context, credentials *TokenCredentials) (*TokenRefreshResult, error)
	SupportsProvider(provider string) bool
}

// RefreshLogger defines the logging interface for token refresh operations.
type RefreshLogger interface {
	Info(category, message string, fields map[string]any)
	Warn(category, message string, fields map[string]any)
	Error(category, message string, fields map[string]any)
}

// noopLogger is a no-op logger implementation.
type noopLogger struct{}

func (noopLogger) Info(category, message string, fields map[string]any) {}
func (noopLogger) Warn(category, message string, fields map[string]any)  {}
func (noopLogger) Error(category, message string, fields map[string]any) {}

// OAuthTokenManager manages OAuth token refresh with deduplication.
type OAuthTokenManager struct {
	config       *TokenRefreshConfig
	refreshers   map[string]TokenRefresher
	defaultRefresher TokenRefresher

	// Layer 1: per-connection mutex using singleflight
	connectionGroups map[string]*singleflight.Group
	connGroupsMu     sync.RWMutex

	// Layer 2: token-hash fallback cache
	tokenCache map[string]*singleflight.Group
	tokenCacheMu sync.RWMutex

	// Rejected refresh tokens cache (in-memory, TTL-based)
	rejectedTokens map[string]rejectedTokenEntry
	rejectedMu     sync.RWMutex

	logger RefreshLogger
}

type rejectedTokenEntry struct {
	result    *TokenRefreshResult
	expiresAt time.Time
}

// NewOAuthTokenManager creates a new OAuth token manager.
func NewOAuthTokenManager(config *TokenRefreshConfig, logger RefreshLogger) *OAuthTokenManager {
	if config == nil {
		config = DefaultTokenRefreshConfig()
	}
	if logger == nil {
		logger = noopLogger{}
	}
	return &OAuthTokenManager{
		config:           config,
		refreshers:       make(map[string]TokenRefresher),
		connectionGroups: make(map[string]*singleflight.Group),
		tokenCache:       make(map[string]*singleflight.Group),
		rejectedTokens:   make(map[string]rejectedTokenEntry),
		logger:           logger,
	}
}

// RegisterRefresher registers a provider-specific token refresher.
func (m *OAuthTokenManager) RegisterRefresher(refresher TokenRefresher) {
	// We don't know which providers it supports until we check, so we register
	// it as the default fallback. Provider-specific refreshers should be
	// registered via RegisterProviderRefresher.
	m.defaultRefresher = refresher
}

// RegisterProviderRefresher registers a refresher for specific providers.
func (m *OAuthTokenManager) RegisterProviderRefresher(provider string, refresher TokenRefresher) {
	m.refreshers[provider] = refresher
}

// GetRefreshLeadMs returns the proactive refresh lead time for a provider.
func (m *OAuthTokenManager) GetRefreshLeadMs(provider string, providerSpecificData map[string]any) int64 {
	if providerSpecificData != nil {
		if override, ok := providerSpecificData["refreshLeadMs"].(float64); ok && override > 0 {
			return int64(override)
		}
		if override, ok := providerSpecificData["refreshLeadMs"].(int64); ok && override > 0 {
			return override
		}
		if override, ok := providerSpecificData["refreshLeadMs"].(int); ok && override > 0 {
			return int64(override)
		}
	}
	if lead, ok := m.config.RefreshLeadMs[provider]; ok {
		return lead
	}
	return m.config.TokenExpiryBufferMs
}

// refreshCacheKey generates a cache key for token-hash deduplication.
func refreshCacheKey(provider, refreshToken string) string {
	h := sha256.Sum256([]byte(refreshToken))
	return provider + ":" + hex.EncodeToString(h[:])
}

// getConnectionGroup returns the singleflight group for a connection ID.
func (m *OAuthTokenManager) getConnectionGroup(connectionID string) *singleflight.Group {
	m.connGroupsMu.RLock()
	g, ok := m.connectionGroups[connectionID]
	m.connGroupsMu.RUnlock()
	if ok {
		return g
	}
	m.connGroupsMu.Lock()
	defer m.connGroupsMu.Unlock()
	// Double-check after acquiring write lock
	if g, ok = m.connectionGroups[connectionID]; ok {
		return g
	}
	g = &singleflight.Group{}
	m.connectionGroups[connectionID] = g
	return g
}

// getTokenCacheGroup returns the singleflight group for a token cache key.
func (m *OAuthTokenManager) getTokenCacheGroup(key string) *singleflight.Group {
	m.tokenCacheMu.RLock()
	g, ok := m.tokenCache[key]
	m.tokenCacheMu.RUnlock()
	if ok {
		return g
	}
	m.tokenCacheMu.Lock()
	defer m.tokenCacheMu.Unlock()
	if g, ok = m.tokenCache[key]; ok {
		return g
	}
	g = &singleflight.Group{}
	m.tokenCache[key] = g
	return g
}

// isRejectedToken checks if a refresh token was recently rejected.
func (m *OAuthTokenManager) isRejectedToken(key, provider string) *TokenRefreshResult {
	m.rejectedMu.RLock()
	entry, ok := m.rejectedTokens[key]
	m.rejectedMu.RUnlock()
	if !ok || time.Now().After(entry.expiresAt) {
		return nil
	}
	m.logger.Info("TOKEN_REFRESH", fmt.Sprintf("Skipping refresh for %s: refresh token was rejected", provider), nil)
	return entry.result
}

// rememberRejectedToken remembers a rejected refresh token.
func (m *OAuthTokenManager) rememberRejectedToken(key, provider string, result *TokenRefreshResult) {
	if result == nil || !result.IsUnrecoverableError() {
		return
	}
	// Only remember specific error codes that indicate the token itself is dead
	rejectedCodes := map[string]bool{
		"invalid_grant":       true,
		"refresh_token_reused": true,
		"invalid_token":       true,
		"expired_token":       true,
		"token_expired":       true,
	}
	if !rejectedCodes[result.Code] {
		return
	}
	// Providers that preserve refresh token on unrecoverable errors
	preserveProviders := map[string]bool{
		"claude":        true,
		"kimi-coding":   true,
	}
	if preserveProviders[provider] {
		return
	}

	m.rejectedMu.Lock()
	defer m.rejectedMu.Unlock()

	// Evict oldest if at capacity
	const maxRejectedTokens = 500
	if len(m.rejectedTokens) >= maxRejectedTokens {
		var oldestKey string
		var oldestTime time.Time
		first := true
		for k, v := range m.rejectedTokens {
			if first || v.expiresAt.Before(oldestTime) {
				oldestKey = k
				oldestTime = v.expiresAt
				first = false
			}
		}
		if oldestKey != "" {
			delete(m.rejectedTokens, oldestKey)
		}
	}

	m.rejectedTokens[key] = rejectedTokenEntry{
		result:    result,
		expiresAt: time.Now().Add(30 * time.Minute),
	}
}

// RefreshToken performs a token refresh with deduplication.
// onPersist is called after a successful refresh, before releasing the mutex.
func (m *OAuthTokenManager) RefreshToken(
	ctx context.Context,
	credentials *TokenCredentials,
	onPersist func(*TokenRefreshResult) error,
) (*TokenRefreshResult, error) {
	if credentials == nil || credentials.RefreshToken == "" {
		m.logger.Warn("TOKEN_REFRESH", fmt.Sprintf("No valid refresh token available for provider: %s", credentials.Provider), nil)
		return nil, nil
	}

	// Check for deprecated providers
	if credentials.Provider == "gemini-cli" {
		m.logger.Warn("TOKEN_REFRESH", "gemini-cli is deprecated — not refreshing; migrate this account to gemini", nil)
		return &TokenRefreshResult{
			Error:     "unrecoverable_refresh_error",
			Code:      "provider_deprecated",
			MigrateTo: "gemini",
			Reason:    "The gemini-cli provider was discontinued and is not routable. Re-add this account under the `gemini` provider — it uses the same Google OAuth client, so the same login works and the account becomes usable again.",
		}, nil
	}

	// Layer 1: per-connection mutex (primary deduplication)
	if credentials.ConnectionID != "" {
		return m.refreshWithConnectionMutex(ctx, credentials, onPersist)
	}

	// Layer 2: token-hash fallback
	return m.refreshWithTokenCache(ctx, credentials, onPersist)
}

// refreshWithConnectionMutex handles refresh with per-connection deduplication.
func (m *OAuthTokenManager) refreshWithConnectionMutex(
	ctx context.Context,
	credentials *TokenCredentials,
	onPersist func(*TokenRefreshResult) error,
) (*TokenRefreshResult, error) {
	group := m.getConnectionGroup(credentials.ConnectionID)

	// Use context.WithoutCancel to ensure the refresh continues even if caller's context is cancelled
	refreshCtx := context.WithoutCancel(ctx)

	resultCh := group.DoChan(credentials.ConnectionID, func() (any, error) {
		return m.doRefresh(refreshCtx, credentials)
	})

	select {
	case result := <-resultCh:
		if result.Err != nil {
			return nil, result.Err
		}
		refreshResult := result.Val.(*TokenRefreshResult)

		// Call onPersist if refresh succeeded
		if refreshResult.AccessToken != "" && onPersist != nil {
			if err := onPersist(refreshResult); err != nil {
				m.logger.Error("TOKEN_REFRESH", fmt.Sprintf("onPersist callback failed for %s/%s: %v", credentials.Provider, credentials.ConnectionID, err), nil)
				return nil, err
			}
		}
		return refreshResult, nil
	case <-ctx.Done():
		// Caller's context was cancelled, but the refresh continues in background
		// We return a context cancelled error to the caller
		return nil, ctx.Err()
	}
}

// refreshWithTokenCache handles refresh with token-hash deduplication.
func (m *OAuthTokenManager) refreshWithTokenCache(
	ctx context.Context,
	credentials *TokenCredentials,
	onPersist func(*TokenRefreshResult) error,
) (*TokenRefreshResult, error) {
	key := refreshCacheKey(credentials.Provider, credentials.RefreshToken)

	// Check rejected tokens cache
	if rejected := m.isRejectedToken(key, credentials.Provider); rejected != nil {
		return rejected, nil
	}

	group := m.getTokenCacheGroup(key)

	refreshCtx := context.WithoutCancel(ctx)

	resultCh := group.DoChan(key, func() (any, error) {
		result, err := m.doRefresh(refreshCtx, credentials)
		if err != nil {
			return nil, err
		}
		m.rememberRejectedToken(key, credentials.Provider, result)
		return result, nil
	})

	select {
	case result := <-resultCh:
		if result.Err != nil {
			return nil, result.Err
		}
		if result.Val == nil {
			return nil, nil
		}
		refreshResult := result.Val.(*TokenRefreshResult)

		// Call onPersist if refresh succeeded
		if refreshResult != nil && refreshResult.AccessToken != "" && onPersist != nil {
			if err := onPersist(refreshResult); err != nil {
				m.logger.Error("TOKEN_REFRESH", fmt.Sprintf("Layer 2 onPersist callback failed for %s: %v", credentials.Provider, err), nil)
				return nil, err
			}
		} else if refreshResult != nil && refreshResult.AccessToken != "" && onPersist == nil {
			m.logger.Warn("TOKEN_REFRESH", fmt.Sprintf("Layer 2 refresh succeeded for %s without onPersist — DB row will not be updated with rotated token. Callers should pass connectionId for Layer 1 atomicity.", credentials.Provider), nil)
		}
		return refreshResult, nil
	case <-ctx.Done():
		return nil, ctx.Err()
	}
}

// doRefresh performs the actual token refresh.
func (m *OAuthTokenManager) doRefresh(ctx context.Context, credentials *TokenCredentials) (*TokenRefreshResult, error) {
	// Check if we have a provider-specific refresher
	refresher, ok := m.refreshers[credentials.Provider]
	if !ok {
		refresher = m.defaultRefresher
	}
	if refresher == nil {
		m.logger.Warn("TOKEN_REFRESH", fmt.Sprintf("No refresher available for provider: %s", credentials.Provider), nil)
		return nil, fmt.Errorf("no refresher for provider %s", credentials.Provider)
	}

	if !refresher.SupportsProvider(credentials.Provider) {
		m.logger.Warn("TOKEN_REFRESH", fmt.Sprintf("Refresher does not support provider: %s", credentials.Provider), nil)
		return nil, fmt.Errorf("refresher does not support provider %s", credentials.Provider)
	}

	return refresher.Refresh(ctx, credentials)
}

// SetRefreshMutexMaxMsForTest sets the refresh mutex max time for testing.
func (m *OAuthTokenManager) SetRefreshMutexMaxMsForTest(ms int64) {
	if ms > 0 {
		m.config.RefreshMutexMaxMs = ms
	} else {
		m.config.RefreshMutexMaxMs = 90_000
	}
}

// ClearCaches clears all internal caches (for testing).
func (m *OAuthTokenManager) ClearCaches() {
	m.connGroupsMu.Lock()
	m.connectionGroups = make(map[string]*singleflight.Group)
	m.connGroupsMu.Unlock()

	m.tokenCacheMu.Lock()
	m.tokenCache = make(map[string]*singleflight.Group)
	m.tokenCacheMu.Unlock()

	m.rejectedMu.Lock()
	m.rejectedTokens = make(map[string]rejectedTokenEntry)
	m.rejectedMu.Unlock()
}

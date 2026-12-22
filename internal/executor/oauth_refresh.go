// Package executor provides OAuth token refresh functionality with deduplication.
package executor

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"maps"
	"sync"
	"time"

	"golang.org/x/sync/singleflight"
)

const (
	defaultRefreshMutexMaxMs = 90_000
	maxSingleflightEntries   = 1024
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
		RefreshMutexMaxMs:   defaultRefreshMutexMaxMs,
		TokenExpiryBufferMs: 5 * 60 * 1000,
		RefreshLeadMs: map[string]int64{
			"chatgpt":     60_000,
			"codex":       5 * 60 * 1000,
			"openai":      5 * 60 * 1000,
			"claude":      5 * 60 * 1000,
			"gitlab-duo":  5 * 60 * 1000,
			"kiro":        5 * 60 * 1000,
			"kimi-coding": 5 * 60 * 1000,
			"antigravity": 15 * 60 * 1000,
			"agy":         15 * 60 * 1000,
		},
	}
}

// TokenCredentials holds the credentials needed for token refresh.
type TokenCredentials struct {
	Provider             string
	ConnectionID         string
	RefreshToken         string
	AccessToken          string
	ExpiresAt            string
	ProviderSpecificData map[string]any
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

func cloneTokenRefreshResult(r *TokenRefreshResult) *TokenRefreshResult {
	if r == nil {
		return nil
	}
	cloned := *r
	if r.ProviderSpecificData != nil {
		cloned.ProviderSpecificData = maps.Clone(r.ProviderSpecificData)
	}
	return &cloned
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

func (noopLogger) Info(category, message string, fields map[string]any)  {}
func (noopLogger) Warn(category, message string, fields map[string]any)  {}
func (noopLogger) Error(category, message string, fields map[string]any) {}

type singleflightEntry struct {
	group    *singleflight.Group
	inFlight int
	busy     bool
	lastUsed time.Time
}

// OAuthTokenManager manages OAuth token refresh with deduplication.
type OAuthTokenManager struct {
	configMu         sync.RWMutex
	config           *TokenRefreshConfig
	refresherMu      sync.RWMutex
	refreshers       map[string]TokenRefresher
	defaultRefresher TokenRefresher

	// Layer 1: per-connection mutex using singleflight
	connectionGroups map[string]*singleflightEntry
	connGroupsMu     sync.Mutex

	// Layer 2: token-hash fallback cache
	tokenCache   map[string]*singleflightEntry
	tokenCacheMu sync.Mutex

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
		connectionGroups: make(map[string]*singleflightEntry),
		tokenCache:       make(map[string]*singleflightEntry),
		rejectedTokens:   make(map[string]rejectedTokenEntry),
		logger:           logger,
	}
}

// RegisterRefresher registers a provider-specific token refresher.
func (m *OAuthTokenManager) RegisterRefresher(refresher TokenRefresher) {
	// We don't know which providers it supports until we check, so we register
	// it as the default fallback. Provider-specific refreshers should be
	// registered via RegisterProviderRefresher.
	m.refresherMu.Lock()
	m.defaultRefresher = refresher
	m.refresherMu.Unlock()
}

// RegisterProviderRefresher registers a refresher for specific providers.
func (m *OAuthTokenManager) RegisterProviderRefresher(provider string, refresher TokenRefresher) {
	m.refresherMu.Lock()
	m.refreshers[provider] = refresher
	m.refresherMu.Unlock()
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
	m.configMu.RLock()
	lead, ok := m.config.RefreshLeadMs[provider]
	fallback := m.config.TokenExpiryBufferMs
	m.configMu.RUnlock()
	if ok {
		return lead
	}
	return fallback
}

func (m *OAuthTokenManager) refreshTimeout() time.Duration {
	m.configMu.RLock()
	ms := m.config.RefreshMutexMaxMs
	m.configMu.RUnlock()
	if ms <= 0 {
		ms = defaultRefreshMutexMaxMs
	}
	return time.Duration(ms) * time.Millisecond
}

// refreshCacheKey generates a cache key for token-hash deduplication.
func refreshCacheKey(provider, refreshToken string) string {
	h := sha256.Sum256([]byte(refreshToken))
	return provider + ":" + hex.EncodeToString(h[:])
}

func acquireSingleflightEntry(mu *sync.Mutex, entries map[string]*singleflightEntry, key string) *singleflightEntry {
	mu.Lock()
	defer mu.Unlock()

	entry, ok := entries[key]
	if !ok {
		if len(entries) >= maxSingleflightEntries {
			var oldestKey string
			var oldestTime time.Time
			for k, v := range entries {
				if v.inFlight == 0 && !v.busy && (oldestKey == "" || v.lastUsed.Before(oldestTime)) {
					oldestKey = k
					oldestTime = v.lastUsed
				}
			}
			if oldestKey != "" {
				delete(entries, oldestKey)
			}
		}
		entry = &singleflightEntry{group: &singleflight.Group{}}
		entries[key] = entry
	}
	entry.inFlight++
	entry.lastUsed = time.Now()
	return entry
}

func releaseSingleflightEntry(mu *sync.Mutex, entries map[string]*singleflightEntry, key string, entry *singleflightEntry) {
	mu.Lock()
	defer mu.Unlock()

	if entry.inFlight > 0 {
		entry.inFlight--
	}
	entry.lastUsed = time.Now()
	if entry.inFlight == 0 && !entry.busy && len(entries) > maxSingleflightEntries && entries[key] == entry {
		delete(entries, key)
	}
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
	return cloneTokenRefreshResult(entry.result)
}

// rememberRejectedToken remembers a rejected refresh token.
func (m *OAuthTokenManager) rememberRejectedToken(key, provider string, result *TokenRefreshResult) {
	if result == nil || !result.IsUnrecoverableError() {
		return
	}
	// Only remember specific error codes that indicate the token itself is dead
	rejectedCodes := map[string]bool{
		"invalid_grant":        true,
		"refresh_token_reused": true,
		"invalid_token":        true,
		"expired_token":        true,
		"token_expired":        true,
	}
	if !rejectedCodes[result.Code] {
		return
	}
	// Providers that preserve refresh token on unrecoverable errors
	preserveProviders := map[string]bool{
		"claude":      true,
		"kimi-coding": true,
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
		result:    cloneTokenRefreshResult(result),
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
		provider := ""
		if credentials != nil {
			provider = credentials.Provider
		}
		m.logger.Warn("TOKEN_REFRESH", fmt.Sprintf("No valid refresh token available for provider: %s", provider), nil)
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
	entry := acquireSingleflightEntry(&m.connGroupsMu, m.connectionGroups, credentials.ConnectionID)
	defer releaseSingleflightEntry(&m.connGroupsMu, m.connectionGroups, credentials.ConnectionID, entry)

	resultCh := entry.group.DoChan(credentials.ConnectionID, func() (any, error) {
		m.connGroupsMu.Lock()
		entry.busy = true
		m.connGroupsMu.Unlock()
		defer func() {
			m.connGroupsMu.Lock()
			entry.busy = false
			entry.lastUsed = time.Now()
			if entry.inFlight == 0 && len(m.connectionGroups) > maxSingleflightEntries && m.connectionGroups[credentials.ConnectionID] == entry {
				delete(m.connectionGroups, credentials.ConnectionID)
			}
			m.connGroupsMu.Unlock()
		}()
		// Detach from caller cancellation so coalesced followers survive one caller's abort,
		// while bounding the background refresh with RefreshMutexMaxMs.
		refreshCtx, cancel := context.WithTimeout(context.WithoutCancel(ctx), m.refreshTimeout())
		defer cancel()

		refreshResult, err := m.doRefresh(refreshCtx, credentials)
		if err != nil {
			return nil, err
		}
		leaderResult := cloneTokenRefreshResult(refreshResult)
		if leaderResult != nil && leaderResult.AccessToken != "" && onPersist != nil {
			if err := onPersist(leaderResult); err != nil {
				m.logger.Error("TOKEN_REFRESH", fmt.Sprintf("onPersist callback failed for %s/%s: %v", credentials.Provider, credentials.ConnectionID, err), nil)
				return nil, err
			}
		}
		return leaderResult, nil
	})

	select {
	case result := <-resultCh:
		if result.Err != nil {
			return nil, result.Err
		}
		if result.Val == nil {
			return nil, nil
		}
		refreshResult, ok := result.Val.(*TokenRefreshResult)
		if !ok {
			return nil, fmt.Errorf("oauth_refresh: unexpected result type %T", result.Val)
		}
		if refreshResult == nil {
			return nil, nil
		}
		return cloneTokenRefreshResult(refreshResult), nil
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

	entry := acquireSingleflightEntry(&m.tokenCacheMu, m.tokenCache, key)
	defer releaseSingleflightEntry(&m.tokenCacheMu, m.tokenCache, key, entry)

	resultCh := entry.group.DoChan(key, func() (any, error) {
		m.tokenCacheMu.Lock()
		entry.busy = true
		m.tokenCacheMu.Unlock()
		defer func() {
			m.tokenCacheMu.Lock()
			entry.busy = false
			entry.lastUsed = time.Now()
			if entry.inFlight == 0 && len(m.tokenCache) > maxSingleflightEntries && m.tokenCache[key] == entry {
				delete(m.tokenCache, key)
			}
			m.tokenCacheMu.Unlock()
		}()
		refreshCtx, cancel := context.WithTimeout(context.WithoutCancel(ctx), m.refreshTimeout())
		defer cancel()

		result, err := m.doRefresh(refreshCtx, credentials)
		if err != nil {
			return nil, err
		}
		m.rememberRejectedToken(key, credentials.Provider, result)
		leaderResult := cloneTokenRefreshResult(result)
		if leaderResult != nil && leaderResult.AccessToken != "" {
			if onPersist != nil {
				if err := onPersist(leaderResult); err != nil {
					m.logger.Error("TOKEN_REFRESH", fmt.Sprintf("Layer 2 onPersist callback failed for %s: %v", credentials.Provider, err), nil)
					return nil, err
				}
			} else {
				m.logger.Warn("TOKEN_REFRESH", fmt.Sprintf("Layer 2 refresh succeeded for %s without onPersist — DB row will not be updated with rotated token. Callers should pass connectionId for Layer 1 atomicity.", credentials.Provider), nil)
			}
		}
		return leaderResult, nil
	})

	select {
	case result := <-resultCh:
		if result.Err != nil {
			return nil, result.Err
		}
		if result.Val == nil {
			return nil, nil
		}
		refreshResult, ok := result.Val.(*TokenRefreshResult)
		if !ok {
			return nil, fmt.Errorf("oauth_refresh: unexpected result type %T", result.Val)
		}
		if refreshResult == nil {
			return nil, nil
		}
		return cloneTokenRefreshResult(refreshResult), nil
	case <-ctx.Done():
		return nil, ctx.Err()
	}
}

// doRefresh performs the actual token refresh.
func (m *OAuthTokenManager) doRefresh(ctx context.Context, credentials *TokenCredentials) (*TokenRefreshResult, error) {
	// Check if we have a provider-specific refresher
	m.refresherMu.RLock()
	refresher, ok := m.refreshers[credentials.Provider]
	if !ok {
		refresher = m.defaultRefresher
	}
	m.refresherMu.RUnlock()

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
	m.configMu.Lock()
	defer m.configMu.Unlock()
	if ms > 0 {
		m.config.RefreshMutexMaxMs = ms
	} else {
		m.config.RefreshMutexMaxMs = defaultRefreshMutexMaxMs
	}
}

// ClearCaches clears all internal caches (for testing).
func (m *OAuthTokenManager) ClearCaches() {
	m.connGroupsMu.Lock()
	m.connectionGroups = make(map[string]*singleflightEntry)
	m.connGroupsMu.Unlock()

	m.tokenCacheMu.Lock()
	m.tokenCache = make(map[string]*singleflightEntry)
	m.tokenCacheMu.Unlock()

	m.rejectedMu.Lock()
	m.rejectedTokens = make(map[string]rejectedTokenEntry)
	m.rejectedMu.Unlock()
}

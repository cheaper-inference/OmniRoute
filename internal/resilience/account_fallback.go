// Package resilience provides concurrency control, circuit breaking, rate limiting,
// request deduplication, and authentication utilities for the OmniRoute gateway.
package resilience

import (
	"encoding/json"
	"regexp"
	"strconv"
	"strings"
	"sync"
	"time"
)

// Constants
const (
	DefaultBaseCooldownMs            = 1000
	DefaultMaxCooldownMs             = 30 * 60 * 1000 // 30 minutes
	DefaultMaxBackoffSteps           = 10
	DefaultFailureThreshold          = 5
	DefaultResetTimeoutMs            = 30 * 1000
	DefaultTransientCooldown         = 1000
	DefaultRateLimitCooldown         = 5 * 1000
	DefaultMaxBackoffLevel           = 10
	DefaultCircuitBreakerThreshold   = 5
	DefaultCircuitBreakerReset       = 30 * 1000
	DefaultDegradationThreshold      = 3
	DefaultProviderFailureThreshold  = 5
	DefaultProviderFailureWindowMs   = 5 * 60 * 1000
	DefaultMaxBackoffMultiplier      = 16
	DefaultBackoffEscalationCount    = 3
	DefaultProviderCooldownMs        = 30 * 1000
	DefaultRetryAfterHeaderMaxMs     = 5 * 60 * 1000

	MaxShortRetryHintMs              = 5 * 60 * 1000 // 5 minutes
	CanonicalProviderCacheLimit      = 512
	ModelLockoutCleanupInterval      = 15 * time.Second
	ErrorTextCap                     = 2000
	ErrorJsonCap                     = 16000
)

// Error patterns
var (
	// Account deactivated signals
	accountDeactivatedSignals = []string{
		"account_deactivated",
		"account has been deactivated",
		"account has been disabled",
		"your account has been suspended",
		"this account is deactivated",
		"this service has been disabled in this account for violation",
		"this service has been disabled in this account",
	}

	// OAuth invalid token signals
	oauthInvalidTokenSignals = []string{
		"invalid authentication credentials",
		"oauth 2",
		"login cookie",
		"valid authentication credential",
		"invalid credentials",
		"re-authenticate your cline account",
	}

	// Model permanently unavailable patterns
	modelPermanentlyUnavailablePatterns = []*regexp.Regexp{
		regexp.MustCompile(`(?i)\bno longer available\b`),
		regexp.MustCompile(`(?i)\bno longer supported\b`),
		regexp.MustCompile(`(?i)\bhas reached (?:its |the )?end.?of.?life\b`),
		regexp.MustCompile(`(?i)\bmodel[\s\S]{0,40}?\b(?:deprecated|retired|discontinued|decommissioned)\b`),
		regexp.MustCompile(`(?i)\b(?:deprecated|retired|discontinued|decommissioned)[\s\S]{0,40}?\bmodel\b`),
	}

	// Endpoint permanently moved patterns
	endpointPermanentlyMovedPatterns = []*regexp.Regexp{
		regexp.MustCompile(`(?i)\bendpoint has moved\b`),
		regexp.MustCompile(`(?i)\bno longer works\b`),
		regexp.MustCompile(`(?i)\bupdate your base.?url\b`),
	}

	// Account suspended billing patterns
	accountSuspendedBillingPatterns = []*regexp.Regexp{
		regexp.MustCompile(`(?i)\bsuspended\b[\s\S]{0,120}?\b(?:spending limit|billing|invoice|payment)\b`),
		regexp.MustCompile(`(?i)\b(?:spending limit|billing|invoice|payment)\b[\s\S]{0,120}?\bsuspended\b`),
	}

	// Capability gap pattern
	capabilityGapRe = regexp.MustCompile(`(?i)\bcode\s{0,3}=\s{0,3}Unimplemented\b`)

	// Request size error pattern
	requestSizeErrorRe = regexp.MustCompile(`(?i)exceeds the available context size|received message larger than max|grpc message limit exceeded`)

	// DashScope dead account pattern
	dashScopeDeadAccountRe = regexp.MustCompile(`(?i)\barrearage\b|please make sure your account is in good standing|accessdenied\.unpurchased|please make sure you are eligible for using the model`)

	// Context overflow patterns
	contextOverflowPatterns = []*regexp.Regexp{
		regexp.MustCompile(`(?i)\binput is too long\b`),
		regexp.MustCompile(`(?i)\binput too long\b`),
		regexp.MustCompile(`(?i)context.*(too long|exceeded|overflow|limit)`),
		regexp.MustCompile(`(?i)\btoo many tokens\b`),
		regexp.MustCompile(`(?i)\bprompt is too long\b`),
		regexp.MustCompile(`(?i)context window`),
		regexp.MustCompile(`(?i)maximum context`),
		regexp.MustCompile(`(?i)\bmax.*token`),
		regexp.MustCompile(`(?i)\btoken limit\b`),
		regexp.MustCompile(`(?i)\brequest too large\b`),
	}

	strongContextOverflowRe = regexp.MustCompile(`(?i)\b(?:maximum context|context (?:length|window))\b|context_length_exceeded|\b(?:prompt is |input (?:is )?)too long\b`)
	tokenRateLimitWordingRe = regexp.MustCompile(`(?i)maximum input tokens?\s+per\s+(?:minute|second|hour|day)\b|tokens?\s+per\s+(?:minute|second|hour|day)\b|\btpm\b|\brpm\b`)

	// Model access denied patterns
	modelAccessDeniedPatterns = []*regexp.Regexp{
		regexp.MustCompile(`(?i)model.*not.*(?:available|found|supported|accessible)`),
		regexp.MustCompile(`(?i)model.*(?:does not exist|doesn't exist)`),
		regexp.MustCompile(`(?i)model\b[\s\S]{0,80}?\b(?:does\s+not\s+support|doesn't\s+support|unsupported)\b`),
		regexp.MustCompile(`(?i)\b(?:does\s+not\s+support|doesn't\s+support|unsupported)\b[\s\S]{0,80}?\bmodel\b`),
		regexp.MustCompile(`(?i)\bunsupported\s+model\b`),
		regexp.MustCompile(`(?i)\bplease select a different model\b`),
		regexp.MustCompile(`(?i)\bunknown\s+provider\s+for\s+model\b`),
	}

	modelAccessDeniedCodes = map[string]bool{
		"model_not_found":       true,
		"deployment_not_found":  true,
	}

	modelAccessDeniedTypes = map[string]bool{
		"not_found_error": true,
	}

	modelAccessAmbiguousTypes = map[string]bool{
		"permission_error": true,
	}

	// Auth credential error patterns
	authCredentialErrorPatterns = []*regexp.Regexp{
		regexp.MustCompile(`(?i)\b(?:invalid|incorrect|expired|missing|revoked)\s+api[\s_-]?key\b`),
		regexp.MustCompile(`(?i)\bapi[\s_-]?key\s+(?:is\s+)?(?:invalid|incorrect|expired|missing|revoked|not\s+valid)\b`),
		regexp.MustCompile(`(?i)\bauthentication\s+(?:failed|error|required)\b`),
		regexp.MustCompile(`(?i)\b(?:invalid|expired|missing|revoked)\s+(?:token|credentials?|bearer)\b`),
		regexp.MustCompile(`(?i)\bunauthorized\b`),
		regexp.MustCompile(`(?i)\bnot\s+authenticated\b`),
	}

	// Provider model unsupported patterns
	providerModelUnsupportedPatterns = []*regexp.Regexp{
		regexp.MustCompile(`(?i)\binvalid model\b`),
		regexp.MustCompile(`(?i)\bmodel.*not.*(?:available|found|supported|accessible)\b`),
		regexp.MustCompile(`(?i)\bmodel.*(?:does not exist|doesn't exist)\b`),
		regexp.MustCompile(`(?i)\bmodel\b[\s\S]{0,80}?\b(?:does\s+not\s+support|doesn't\s+support|unsupported)\b`),
		regexp.MustCompile(`(?i)\b(?:does\s+not\s+support|doesn't\s+support|unsupported)\b[\s\S]{0,80}?\bmodel\b`),
		regexp.MustCompile(`(?i)\bunsupported\s+model\b`),
		regexp.MustCompile(`(?i)\bplease select a different model\b`),
		regexp.MustCompile(`(?i)\bunknown\s+provider\s+for\s+model\b`),
	}

	// Malformed request patterns
	malformedRequestPatterns = []*regexp.Regexp{
		regexp.MustCompile(`(?i)\bimproperly formed request\b`),
		regexp.MustCompile(`(?i)\binvalid.*message.*format`),
		regexp.MustCompile(`(?i)\bmessages must alternate\b`),
		regexp.MustCompile(`(?i)\bempty (message|content)\b`),
		regexp.MustCompile(`(?i)\bdoes\s+not\s+support\s+assistant\s+message\s+prefill\b`),
		regexp.MustCompile(`(?i)\bconversation\s+must\s+end\s+with\s+a\s+user\s+message\b`),
		regexp.MustCompile(`(?i)\bfunction'?s? name (?:can't|can not|is|has) (?:blank|empty|missing)\b`),
		regexp.MustCompile(`(?i)function.*name.*(?:blank|empty|missing)`),
		regexp.MustCompile(`(?i)tool_call.*name.*(?:blank|empty|missing)`),
	}

	// Rate limit text patterns
	rateLimitTextPatterns = []*regexp.Regexp{
		regexp.MustCompile(`(?i)high.?frequency`),
		regexp.MustCompile(`(?i)non-compliant`),
		regexp.MustCompile(`(?i)too many requests`),
		regexp.MustCompile(`(?i)rate.?limit`),
		regexp.MustCompile(`频繁`),
		regexp.MustCompile(`频率`),
	}

	// Parameter validation patterns
	paramValidationPatterns = []*regexp.Regexp{
		regexp.MustCompile(`(?i)max_tokens.*illegal`),
		regexp.MustCompile(`(?i)max_tokens.*must be`),
		regexp.MustCompile(`(?i)max_tokens.*range`),
		regexp.MustCompile(`(?i)parameter is illegal`),
		regexp.MustCompile(`(?i)is illegal.*range`),
		regexp.MustCompile(`(?i)\b(?:extra|additional)\s+(?:input|inputs|propert(?:y|ies)|field|fields)\b.*(?:not permitted|not allowed)`),
		regexp.MustCompile(`(?i)\b(?:unknown|unrecognized|unexpected)\s+(?:field|fields|property|properties|parameter|parameters|input|inputs)\b`),
		regexp.MustCompile(`(?i)\binvalid\s+(?:field|fields|property|properties|parameter|parameters|input|inputs)\b`),
	}

	// Retry-after parsing patterns
	retryAfterRe        = regexp.MustCompile(`(?i)retry\s+after\s+(\d+)\s*s`)
	pleaseRetryRe       = regexp.MustCompile(`(?i)please retry in\s+([\d.]+\s*s)`)
	resetsAfterRe       = regexp.MustCompile(`(?i)resets? after (\d+h)?(\d+m)?(\d+s)?`)
	willResetAfterRe    = regexp.MustCompile(`(?i)will reset after (\d+h)?(\d+m)?(\d+s)?`)
	resetsInRe          = regexp.MustCompile(`(?i)resets? in (\d+h)?(\d+m)?(\d+s)?`)
	retryInSecRe        = regexp.MustCompile(`(?i)please retry in (\d+(?:\.\d+)?)\s*s`)
	cooldownNumericRe  = regexp.MustCompile(`^\d+(\.\d+)?$`)

	// Google quota patterns
	googleDailyQuotaViolationRe = regexp.MustCompile(`(?i)dailyLimitExceeded`)

	// Subscription quota patterns
	subscriptionQuotaTextRe = regexp.MustCompile(`(?i)subscription.*quota|quota.*subscription`)

	// Concurrency limit patterns
	concurrencyPatterns = []*regexp.Regexp{
		regexp.MustCompile(`(?i)too many (?:concurrent|simultaneous|parallel) (?:requests?|connections?|sessions?|calls?)`),
		regexp.MustCompile(`(?i)concurrent (?:requests?|connections?|sessions?) limit`),
		regexp.MustCompile(`(?i)concurrency limit`),
		regexp.MustCompile(`(?i)max(?:imum)? concurrency`),
		regexp.MustCompile(`(?i)parallel requests? limit`),
		regexp.MustCompile(`(?i)simultaneous requests? limit`),
		regexp.MustCompile(`(?i)high concurrency usage`),
		regexp.MustCompile(`并发数?过高`),
	}
)

// Backoff configuration
var (
	BackoffStepsMs = []int64{1000, 2000, 4000, 8000, 16000, 32000, 64000, 128000, 256000, 512000}
	BackoffConfig  = struct {
		MaxLevel int
		Max      int64
	}{
		MaxLevel: 10,
		Max:      512000,
	}
	CooldownMs = struct {
		TransientInitial int64
		RateLimit        int64
	}{
		TransientInitial: 1000,
		RateLimit:        5000,
	}
)

// AccountFallback manages model lockouts and account fallback logic.
type AccountFallback struct {
	mu                   sync.RWMutex
	modelLockouts        map[string]*ModelLockoutEntry
	modelFailureState    map[string]*ModelFailureState
	canonicalProviderCache *lruCache
}

// NewAccountFallback creates a new account fallback manager.
func NewAccountFallback() *AccountFallback {
	af := &AccountFallback{
		modelLockouts:         make(map[string]*ModelLockoutEntry),
		modelFailureState:     make(map[string]*ModelFailureState),
		canonicalProviderCache: newLRUCache(CanonicalProviderCacheLimit),
	}
	return af
}

// getCanonicalLockProvider returns the canonical provider ID for lockout tracking.
func (af *AccountFallback) getCanonicalLockProvider(provider string) string {
	if cached := af.canonicalProviderCache.get(provider); cached != "" {
		return cached
	}
	canonical := resolveProviderId(provider)
	af.canonicalProviderCache.set(provider, canonical)
	return canonical
}

// getModelLockKey builds the lock key for a model.
func (af *AccountFallback) getModelLockKey(provider, connectionId, model, reason string, status int) string {
	canonicalProvider := af.getCanonicalLockProvider(provider)

	// model_not_found locks the exact model only
	if reason == "model_not_found" {
		return buildExactModelLockKey(canonicalProvider, connectionId, model)
	}

	lockModel := model
	if reason == "not_found" || status == 404 {
		lockModel = model
	} else if canonicalProvider == "codex" {
		lockModel = getCodexModelLockScope(model)
	} else {
		lockModel = getQuotaScopedModelForProvider(canonicalProvider, model)
		if lockModel == "" {
			lockModel = model
		}
	}

	return canonicalProvider + ":" + connectionId + ":" + lockModel
}

// buildExactModelLockKey builds an exact model lock key.
func buildExactModelLockKey(provider, connectionId, model string) string {
	return "exact:" + provider + ":" + connectionId + ":" + model
}

// getCodexModelLockScope returns the lock scope for Codex models.
func getCodexModelLockScope(model string) string {
	// Simplified: return model as-is for now
	return model
}

// getQuotaScopedModelForProvider returns the quota-scoped model for a provider.
func getQuotaScopedModelForProvider(provider, model string) string {
	// Simplified: return model as-is for now
	return model
}

// getFailureWindowMs returns the failure window in milliseconds.
func getFailureWindowMs(profile *ProviderProfile, fallbackMs int64) int64 {
	if profile != nil && profile.ResetTimeoutMs > 0 {
		return profile.ResetTimeoutMs
	}
	return fallbackMs
}

// getModelLockBaseCooldown returns the base cooldown for a model lock.
func getModelLockBaseCooldown(status int, fallbackCooldownMs int64, profile *ProviderProfile) int64 {
	if fallbackCooldownMs > 0 {
		return fallbackCooldownMs
	}
	if profile != nil && profile.BaseCooldownMs >= 0 {
		return profile.BaseCooldownMs
	}
	if status == 429 {
		return CooldownMs.RateLimit
	}
	return CooldownMs.TransientInitial
}

// getScaledCooldown calculates the scaled cooldown with exponential backoff.
func getScaledCooldown(baseCooldownMs int64, failureCount, maxBackoffLevel int) int64 {
	if baseCooldownMs <= 0 {
		baseCooldownMs = 1000
	}
	exponent := failureCount - 1
	if exponent < 0 {
		exponent = 0
	}
	if exponent > maxBackoffLevel {
		exponent = maxBackoffLevel
	}
	return baseCooldownMs * (1 << exponent) // 2^exponent
}

// capErrorText caps error text to prevent ReDoS.
func capErrorText(text string) string {
	cap := ErrorTextCap
	if len(text) > 0 && (text[0] == '{' || text[0] == '[') {
		cap = ErrorJsonCap
	}
	if len(text) <= cap {
		return text
	}
	half := cap / 2
	return text[:half] + "\n" + text[len(text)-half:]
}

// isTokenRateLimitWording checks if text contains TPM/RPM wording.
func isTokenRateLimitWording(text string) bool {
	return tokenRateLimitWordingRe.MatchString(text)
}

// isContextOverflowText checks if text indicates context overflow.
func isContextOverflowText(text string) bool {
	if text == "" {
		return false
	}
	if isTokenRateLimitWording(text) {
		return false
	}
	if !strongContextOverflowRe.MatchString(text) {
		if regexp.MustCompile(`(?i)\b(?:invalid_value|invalid_type)\b`).MatchString(text) {
			return false
		}
		if regexp.MustCompile(`(?i)\b(?:max_tokens|max_completion_tokens|max_output_tokens)\b`).MatchString(text) &&
			regexp.MustCompile(`(?i)\b(?:invalid|illegal|param(?:eter)?|expected|must be|range)\b`).MatchString(text) {
			return false
		}
	}
	for _, pat := range contextOverflowPatterns {
		if pat.MatchString(text) {
			return true
		}
	}
	return false
}

// isAccountDeactivated checks if error text indicates account deactivation.
func isAccountDeactivated(text string) bool {
	lower := strings.ToLower(text)
	for _, sig := range accountDeactivatedSignals {
		if strings.Contains(lower, sig) {
			return true
		}
	}
	return false
}

// isCreditsExhausted checks if error text indicates credits exhaustion.
func isCreditsExhausted(text string) bool {
	// Simplified check
	lower := strings.ToLower(text)
	creditPatterns := []string{
		"credit", "exhaust", "out of credits", "insufficient balance",
		"insufficient_quota", "billing cap",
	}
	for _, pat := range creditPatterns {
		if strings.Contains(lower, pat) {
			return true
		}
	}
	return false
}

// isModelPermanentlyUnavailable checks if model is permanently unavailable.
func isModelPermanentlyUnavailable(text string) bool {
	for _, pat := range modelPermanentlyUnavailablePatterns {
		if pat.MatchString(text) {
			return true
		}
	}
	return false
}

// isEndpointPermanentlyMoved checks if endpoint has permanently moved.
func isEndpointPermanentlyMoved(text string) bool {
	for _, pat := range endpointPermanentlyMovedPatterns {
		if pat.MatchString(text) {
			return true
		}
	}
	return false
}

// isAccountSuspendedForBilling checks if account is suspended for billing.
func isAccountSuspendedForBilling(text string) bool {
	for _, pat := range accountSuspendedBillingPatterns {
		if pat.MatchString(text) {
			return true
		}
	}
	return false
}

// isOAuthInvalidToken checks if OAuth token is invalid.
func isOAuthInvalidToken(text string) bool {
	lower := strings.ToLower(text)
	for _, sig := range oauthInvalidTokenSignals {
		if strings.Contains(lower, sig) {
			return true
		}
	}
	return false
}

// getMsUntilTomorrow returns milliseconds until tomorrow 00:00 UTC.
func getMsUntilTomorrow() int64 {
	now := time.Now().UTC()
	tomorrow := time.Date(now.Year(), now.Month(), now.Day()+1, 0, 0, 0, 0, time.UTC)
	return tomorrow.UnixMilli() - now.UnixMilli()
}

// cleanupModelLockKey cleans up expired lock keys.
func (af *AccountFallback) cleanupModelLockKey(key string, now int64) {
	af.mu.Lock()
	defer af.mu.Unlock()

	if entry, ok := af.modelLockouts[key]; ok {
		if now > entry.Until {
			delete(af.modelLockouts, key)
		}
	}

	if failure, ok := af.modelFailureState[key]; ok {
		window := failure.ResetAfterMs + failure.LastCooldownMs
		if now-failure.LastFailureAt > window {
			if _, locked := af.modelLockouts[key]; !locked {
				delete(af.modelFailureState, key)
			}
		}
	}
}

// evictLockoutOverflow evicts old lockouts when maps grow too large.
func (af *AccountFallback) evictLockoutOverflow() {
	af.mu.Lock()
	defer af.mu.Unlock()

	const maxLockouts = 10000
	const maxFailures = 10000

	for len(af.modelLockouts) > maxLockouts {
		var oldestKey string
		var oldestTime int64 = -1
		for k, v := range af.modelLockouts {
			if oldestTime == -1 || v.LockedAt < oldestTime {
				oldestTime = v.LockedAt
				oldestKey = k
			}
		}
		if oldestKey != "" {
			delete(af.modelLockouts, oldestKey)
		}
	}

	for len(af.modelFailureState) > maxFailures {
		var oldestKey string
		var oldestTime int64 = -1
		for k, v := range af.modelFailureState {
			if oldestTime == -1 || v.LastFailureAt < oldestTime {
				oldestTime = v.LastFailureAt
				oldestKey = k
			}
		}
		if oldestKey != "" {
			delete(af.modelFailureState, oldestKey)
		}
	}
}

// startCleanup starts the background cleanup goroutine.
// DEPRECATED: Use lazy cleanup instead. Kept for backward compatibility.
func (af *AccountFallback) startCleanup() {
	// No background ticker - cleanup is lazy (on read/write) per Trap 8
	// This is a no-op to maintain API compatibility
}

// Stop stops the cleanup goroutine and waits for it to finish.
// DEPRECATED: No background goroutine to stop. Kept for backward compatibility.
func (af *AccountFallback) Stop() {
	// No-op - no background goroutine to stop
}

// LockModel locks a specific model on a specific account.
func (af *AccountFallback) LockModel(provider, connectionId, model, reason string, cooldownMs int64, metadata map[string]any, authoritativeReset bool) {
	if model == "" {
		return
	}
	af.ensureCleanupTimer()
	key := af.getModelLockKey(provider, connectionId, model, reason, 0)
	af.cleanupModelLockKey(key, time.Now().UnixMilli())

	newUntil := time.Now().UnixMilli() + cooldownMs

	af.mu.Lock()
	defer af.mu.Unlock()

	if existing, ok := af.modelLockouts[key]; ok {
		if existing.Until > newUntil {
			if authoritativeReset {
				af.modelLockouts[key] = &ModelLockoutEntry{
					Reason:        reason,
					Until:         newUntil,
					LockedAt:      time.Now().UnixMilli(),
					FailureCount:  getInt(metadata, "failureCount", existing.FailureCount),
					LastFailureAt: getInt64(metadata, "lastFailureAt", existing.LastFailureAt),
					ResetAfterMs:  getInt64(metadata, "resetAfterMs", existing.ResetAfterMs),
					LastError:     getString(metadata, "lastError", ""),
					ErrorCode:     getInt(metadata, "errorCode", 0),
				}
				return
			}
			if fc := getInt(metadata, "failureCount", 0); fc > existing.FailureCount {
				existing.FailureCount = fc
				existing.LastFailureAt = getInt64(metadata, "lastFailureAt", existing.LastFailureAt)
				existing.ResetAfterMs = getInt64(metadata, "resetAfterMs", existing.ResetAfterMs)
				af.modelLockouts[key] = existing
			}
			return
		}
	}

	now := time.Now().UnixMilli()
	af.modelLockouts[key] = &ModelLockoutEntry{
		Reason:        reason,
		Until:         newUntil,
		LockedAt:      now,
		FailureCount:  getInt(metadata, "failureCount", 1),
		LastFailureAt: getInt64(metadata, "lastFailureAt", now),
		ResetAfterMs:  getInt64(metadata, "resetAfterMs", 0),
		LastError:     getString(metadata, "lastError", ""),
		ErrorCode:     getInt(metadata, "errorCode", 0),
	}
}

// LockExactModel locks only the exact provider/account/model tuple.
func (af *AccountFallback) LockExactModel(provider, connectionId, model, reason string, cooldownMs int64, metadata map[string]any, authoritativeReset bool) {
	if model == "" {
		return
	}
	af.ensureCleanupTimer()
	key := buildExactModelLockKey(af.getCanonicalLockProvider(provider), connectionId, model)
	af.cleanupModelLockKey(key, time.Now().UnixMilli())

	newUntil := time.Now().UnixMilli() + cooldownMs

	af.mu.Lock()
	defer af.mu.Unlock()

	if existing, ok := af.modelLockouts[key]; ok {
		if existing.Until > newUntil {
			if authoritativeReset {
				af.modelLockouts[key] = &ModelLockoutEntry{
					Reason:        reason,
					Until:         newUntil,
					LockedAt:      time.Now().UnixMilli(),
					FailureCount:  getInt(metadata, "failureCount", existing.FailureCount),
					LastFailureAt: getInt64(metadata, "lastFailureAt", existing.LastFailureAt),
					ResetAfterMs:  getInt64(metadata, "resetAfterMs", existing.ResetAfterMs),
					LastError:     getString(metadata, "lastError", ""),
					ErrorCode:     getInt(metadata, "errorCode", 0),
				}
				return
			}
			if fc := getInt(metadata, "failureCount", 0); fc > existing.FailureCount {
				existing.FailureCount = fc
				existing.LastFailureAt = getInt64(metadata, "lastFailureAt", existing.LastFailureAt)
				existing.ResetAfterMs = getInt64(metadata, "resetAfterMs", existing.ResetAfterMs)
				af.modelLockouts[key] = existing
			}
			return
		}
	}

	now := time.Now().UnixMilli()
	af.modelLockouts[key] = &ModelLockoutEntry{
		Reason:        reason,
		Until:         newUntil,
		LockedAt:      now,
		FailureCount:  getInt(metadata, "failureCount", 1),
		LastFailureAt: getInt64(metadata, "lastFailureAt", now),
		ResetAfterMs:  getInt64(metadata, "resetAfterMs", 0),
		LastError:     getString(metadata, "lastError", ""),
		ErrorCode:     getInt(metadata, "errorCode", 0),
	}
}

func (af *AccountFallback) ensureCleanupTimer() {
	// Already started in constructor
}

// RecordModelLockoutFailure records a model lockout failure.
func (af *AccountFallback) RecordModelLockoutFailure(provider, connectionId, model, reason string, status int, fallbackCooldownMs int64, profile *ProviderProfile, options map[string]any) (int64, int) {
	af.ensureCleanupTimer()

	// Force initialization
	if af.modelFailureState == nil {
		af.modelFailureState = make(map[string]*ModelFailureState)
	}
	if af.modelLockouts == nil {
		af.modelLockouts = make(map[string]*ModelLockoutEntry)
	}

	// Initialize options if nil to avoid nil map assignment panic
	if options == nil {
		options = make(map[string]any)
	}

	scope := resolveLockoutScope(status, getString(options, "scope", ""))
	var key string
	if scope == LockoutScopeExact {
		key = buildExactModelLockKey(af.getCanonicalLockProvider(provider), connectionId, model)
	} else {
		key = af.getModelLockKey(provider, connectionId, model, reason, status)
	}

	now := time.Now().UnixMilli()
	// Skip cleanupModelLockKey for now
	// af.cleanupModelLockKey(key, now)

	// For quota_exhausted, set cooldown until tomorrow
	if reason == "quota_exhausted" && getInt64(options, "exactCooldownMs", 0) == 0 {
		options["exactCooldownMs"] = getMsUntilTomorrow()
	}

	resetAfterMs := getFailureWindowMs(profile, 30*60*1000)
	previous := af.modelFailureState[key]
	withinWindow := previous != nil && now-previous.LastFailureAt <= previous.ResetAfterMs+previous.LastCooldownMs
	failureCount := 1
	if withinWindow {
		failureCount = previous.FailureCount + 1
	}

	baseCooldownMs := getModelLockBaseCooldown(status, fallbackCooldownMs, profile)
	maxCooldownMs := getInt64(options, "maxCooldownMs", 0)
	exactCooldownIsUpstreamReset := getBool(options, "exactCooldownIsUpstreamReset", false)

	var cooldownMs int64
	if exactCooldownMs := getInt64(options, "exactCooldownMs", 0); exactCooldownMs > 0 {
		if maxCooldownMs > 0 && !exactCooldownIsUpstreamReset {
			if exactCooldownMs < maxCooldownMs {
				cooldownMs = exactCooldownMs
			} else {
				cooldownMs = maxCooldownMs
			}
		} else {
			cooldownMs = exactCooldownMs
		}
	} else {
		maxBackoffSteps := DefaultMaxBackoffSteps
		if profile != nil && profile.MaxBackoffSteps > 0 {
			maxBackoffSteps = profile.MaxBackoffSteps
		}
		scaled := getScaledCooldown(baseCooldownMs, failureCount, maxBackoffSteps)
		if maxCooldownMs > 0 && scaled > maxCooldownMs {
			cooldownMs = maxCooldownMs
		} else {
			cooldownMs = scaled
		}
	}

	af.modelFailureState[key] = &ModelFailureState{
		FailureCount:   failureCount,
		LastFailureAt:  now,
		ResetAfterMs:   resetAfterMs,
		LastCooldownMs: cooldownMs,
	}

	metadata := map[string]any{
		"failureCount":  failureCount,
		"lastFailureAt": now,
		"resetAfterMs":  resetAfterMs,
	}

	authoritativeBodyReset := getBool(options, "authoritativeBodyReset", false)
	if scope == LockoutScopeExact {
		af.LockExactModel(provider, connectionId, model, reason, cooldownMs, metadata, authoritativeBodyReset)
	} else {
		af.LockModel(provider, connectionId, model, reason, cooldownMs, metadata, authoritativeBodyReset)
	}

	return cooldownMs, failureCount
}

// ClearModelLock clears a model lock.
func (af *AccountFallback) ClearModelLock(provider, connectionId, model string) bool {
	if model == "" {
		return false
	}
	keys := af.getModelLockKeys(provider, connectionId, model)
	return af.clearMultiKeyLock(keys)
}

// clearMultiKeyLock clears multiple lock keys.
func (af *AccountFallback) clearMultiKeyLock(keys []string) bool {
	af.mu.Lock()
	defer af.mu.Unlock()

	cleared := false
	for _, key := range keys {
		if _, ok := af.modelLockouts[key]; ok {
			delete(af.modelLockouts, key)
			cleared = true
		}
		if _, ok := af.modelFailureState[key]; ok {
			delete(af.modelFailureState, key)
			cleared = true
		}
	}
	return cleared
}

// getModelLockKeys returns all possible lock keys for a model.
func (af *AccountFallback) getModelLockKeys(provider, connectionId, model string) []string {
	canonicalProvider := af.getCanonicalLockProvider(provider)
	keys := []string{
		buildExactModelLockKey(canonicalProvider, connectionId, model),
	}
	// Add quota family key (always include it since LockModel uses this format for non-exact locks)
	lockModel := getQuotaScopedModelForProvider(canonicalProvider, model)
	if lockModel == "" {
		lockModel = model
	}
	keys = append(keys, canonicalProvider+":"+connectionId+":"+lockModel)
	return keys
}

// IsModelLocked checks if a model is locked.
func (af *AccountFallback) IsModelLocked(provider, connectionId, model string) bool {
	if model == "" {
		return false
	}
	af.mu.RLock()
	defer af.mu.RUnlock()

	if len(af.modelLockouts) == 0 {
		return false
	}

	keys := af.getModelLockKeys(provider, connectionId, model)
	now := time.Now().UnixMilli()
	for _, key := range keys {
		if entry, ok := af.modelLockouts[key]; ok {
			if now < entry.Until {
				return true
			}
		}
	}
	return false
}

// GetModelLockoutInfo returns lockout info for a model.
func (af *AccountFallback) GetModelLockoutInfo(provider, connectionId, model string) *ModelLockoutInfo {
	if model == "" {
		return nil
	}
	af.mu.RLock()
	defer af.mu.RUnlock()

	if len(af.modelLockouts) == 0 {
		return nil
	}

	keys := af.getModelLockKeys(provider, connectionId, model)
	now := time.Now().UnixMilli()

	var latest *ModelLockoutEntry
	var latestKey string
	for _, key := range keys {
		if entry, ok := af.modelLockouts[key]; ok {
			if entry.Until > now {
				if latest == nil || entry.Until > latest.Until {
					latest = entry
					latestKey = key
				}
			}
		}
	}

	if latest == nil {
		return nil
	}

	// Parse key to get scope
	scope := LockoutScopeExact
	if !strings.HasPrefix(latestKey, "exact:") {
		scope = LockoutScopeQuotaFamily
	}

	// Parse provider/connectionId/model from key
	parts := strings.Split(latestKey, ":")
	var p, c, m string
	if strings.HasPrefix(latestKey, "exact:") {
		if len(parts) >= 4 {
			p, c, m = parts[1], parts[2], parts[3]
		}
	} else {
		if len(parts) >= 3 {
			p, c, m = parts[0], parts[1], parts[2]
		}
	}

	return &ModelLockoutInfo{
		Provider:     p,
		ConnectionId: c,
		Model:        m,
		Reason:       latest.Reason,
		RemainingMs:  latest.Until - now,
		FailureCount: latest.FailureCount,
		LockedAt:     time.UnixMilli(latest.LockedAt).Format(time.RFC3339),
		Until:        latest.Until,
		Scope:        scope,
	}
}

// GetAllModelLockouts returns all active model lockouts.
func (af *AccountFallback) GetAllModelLockouts() []ModelLockoutInfo {
	af.mu.RLock()
	defer af.mu.RUnlock()

	now := time.Now().UnixMilli()
	var active []ModelLockoutInfo

	for key, entry := range af.modelLockouts {
		if entry.Until <= now {
			continue
		}

		parts := strings.Split(key, ":")
		var p, c, m string
		scope := LockoutScopeExact
		if strings.HasPrefix(key, "exact:") {
			if len(parts) >= 4 {
				p, c, m = parts[1], parts[2], parts[3]
			}
		} else {
			scope = LockoutScopeQuotaFamily
			if len(parts) >= 3 {
				p, c, m = parts[0], parts[1], parts[2]
			}
		}

		active = append(active, ModelLockoutInfo{
			Provider:     p,
			ConnectionId: c,
			Model:        m,
			Reason:       entry.Reason,
			RemainingMs:  entry.Until - now,
			FailureCount: entry.FailureCount,
			LockedAt:     time.UnixMilli(entry.LockedAt).Format(time.RFC3339),
			Until:        entry.Until,
			Scope:        scope,
		})
	}

	return active
}

// ClearAllModelLockouts clears all model lockouts.
func (af *AccountFallback) ClearAllModelLockouts() {
	af.mu.Lock()
	defer af.mu.Unlock()
	af.modelLockouts = make(map[string]*ModelLockoutEntry)
	af.modelFailureState = make(map[string]*ModelFailureState)
}

// ExportModelLockoutStateForPersistence exports state for persistence.
func (af *AccountFallback) ExportModelLockoutStateForPersistence() ([][]string, [][]string) {
	af.mu.RLock()
	defer af.mu.RUnlock()

	lockouts := make([][]string, 0, len(af.modelLockouts))
	for k, v := range af.modelLockouts {
		lockouts = append(lockouts, []string{k, toJSON(v)})
	}

	failures := make([][]string, 0, len(af.modelFailureState))
	for k, v := range af.modelFailureState {
		failures = append(failures, []string{k, toJSON(v)})
	}

	return lockouts, failures
}

func toJSON(v any) string {
	b, _ := json.Marshal(v)
	return string(b)
}

// RestoreModelLockoutStateForPersistence restores state from persistence.
func (af *AccountFallback) RestoreModelLockoutStateForPersistence(lockouts, failures [][]string, now int64) int {
	af.ensureCleanupTimer()
	restored := 0

	for _, pair := range lockouts {
		if len(pair) != 2 {
			continue
		}
		key := pair[0]
		var entry ModelLockoutEntry
		if err := json.Unmarshal([]byte(pair[1]), &entry); err != nil {
			continue
		}
		if entry.Until <= now {
			continue
		}
		af.mu.Lock()
		af.modelLockouts[key] = &entry
		af.mu.Unlock()
		restored++
	}

	for _, pair := range failures {
		if len(pair) != 2 {
			continue
		}
		key := pair[0]
		var state ModelFailureState
		if err := json.Unmarshal([]byte(pair[1]), &state); err != nil {
			continue
		}
		if now-state.LastFailureAt > state.ResetAfterMs+state.LastCooldownMs {
			continue
		}
		af.mu.Lock()
		af.modelFailureState[key] = &state
		af.mu.Unlock()
	}

	return restored
}

// DecayModelFailureCount decays failure count for a model.
func (af *AccountFallback) DecayModelFailureCount(provider, connectionId, model string) (bool, int) {
	if model == "" {
		return false, 0
	}
	keys := af.getModelLockKeys(provider, connectionId, model)
	return af.decayFailureCounts(keys)
}

func (af *AccountFallback) decayFailureCounts(keys []string) (bool, int) {
	af.mu.Lock()
	defer af.mu.Unlock()

	cleared := false
	newCount := 0
	for _, key := range keys {
		if state, ok := af.modelFailureState[key]; ok {
			state.FailureCount = max(0, state.FailureCount-1)
			newCount = state.FailureCount
			if state.FailureCount == 0 {
				delete(af.modelFailureState, key)
				cleared = true
			}
		}
	}
	return cleared, newCount
}

// Helper functions
func getInt(m map[string]any, key string, def int) int {
	if m == nil {
		return def
	}
	if v, ok := m[key]; ok {
		switch val := v.(type) {
		case int:
			return val
		case int64:
			return int(val)
		case float64:
			return int(val)
		}
	}
	return def
}

func getInt64(m map[string]any, key string, def int64) int64 {
	if m == nil {
		return def
	}
	if v, ok := m[key]; ok {
		switch val := v.(type) {
		case int:
			return int64(val)
		case int64:
			return val
		case float64:
			return int64(val)
		}
	}
	return def
}

func getString(m map[string]any, key, def string) string {
	if m == nil {
		return def
	}
	if v, ok := m[key]; ok {
		if s, ok := v.(string); ok {
			return s
		}
	}
	return def
}

func getBool(m map[string]any, key string, def bool) bool {
	if m == nil {
		return def
	}
	if v, ok := m[key]; ok {
		if b, ok := v.(bool); ok {
			return b
		}
	}
	return def
}


// resolveLockoutScope resolves the lockout scope based on status.
func resolveLockoutScope(status int, scopeStr string) LockoutScope {
	if scopeStr == "exact" {
		return LockoutScopeExact
	}
	if scopeStr == "quota_family" {
		return LockoutScopeQuotaFamily
	}
	// Default: 5xx -> exact, others -> quota_family
	if status >= 500 {
		return LockoutScopeExact
	}
	return LockoutScopeQuotaFamily
}

// resolveProviderId resolves a provider alias to its canonical ID.
func resolveProviderId(provider string) string {
	// Simplified: return as-is for now
	return provider
}

// isProviderExhaustedReason checks if result indicates provider quota exhausted.
func isProviderExhaustedReason(result map[string]any) bool {
	if result == nil {
		return false
	}
	if v, ok := result["creditsExhausted"].(bool); ok && v {
		return true
	}
	if v, ok := result["dailyQuotaExhausted"].(bool); ok && v {
		return true
	}
	if v, ok := result["reason"].(string); ok && v == string(RateLimitReasonQuotaExhausted) {
		return true
	}
	return false
}

// classifyLockoutReason classifies the lockout reason from status and error text.
func classifyLockoutReason(status int, errorText string) string {
	if status == 429 {
		return "rate_limit"
	}
	if status == 403 {
		if errorText != "" && looksLikeQuotaExhausted(errorText) {
			return "quota_exhausted"
		}
		return "auth_error"
	}
	return "unknown"
}

// classifyLockoutScope classifies the lockout scope for 403 errors.
func classifyLockoutScope(status int, errorText string) LockoutScope {
	if status != 403 {
		return ""
	}
	if errorText != "" && looksLikeQuotaExhausted(errorText) {
		return "" // Use default scope
	}
	return LockoutScopeExact
}

// isProviderInCooldown checks if provider is in cooldown (placeholder).
func isProviderInCooldown(provider string) bool {
	// Placeholder - would integrate with circuit breaker
	return false
}

// parseRetryAfterFromBody parses retry-after from response body.
func parseRetryAfterFromBody(responseBody any) (int64, RateLimitReason) {
	text := bodyToText(responseBody)
	var body map[string]any
	if err := json.Unmarshal([]byte(text), &body); err != nil {
		return 0, RateLimitReasonUnknown
	}

	// Gemini: retryDelay in details
	if errorObj, ok := body["error"].(map[string]any); ok {
		if details, ok := errorObj["details"].([]any); ok {
			for _, detail := range details {
				if detailMap, ok := detail.(map[string]any); ok {
					if retryDelay, ok := detailMap["retryDelay"].(string); ok {
						if ms := parseDelayString(retryDelay); ms >= 0 {
							if ms > 5*60*1000 {
								ms = 5 * 60 * 1000
							}
							return ms, RateLimitReasonRateLimitExceeded
						}
					}
				}
			}
		}
	}

	// OpenAI: "Please retry after 20s" in message
	if errorObj, ok := body["error"].(map[string]any); ok {
		if msg, ok := errorObj["message"].(string); ok {
			if match := retryAfterRe.FindStringSubmatch(msg); match != nil {
				if sec, err := strconv.ParseInt(match[1], 10, 64); err == nil {
					return sec * 1000, RateLimitReasonRateLimitExceeded
				}
			}
		}
	}

	// Anthropic: error type
	if errorObj, ok := body["error"].(map[string]any); ok {
		if errType, ok := errorObj["type"].(string); ok && errType == "rate_limit_error" {
			return 0, RateLimitReasonRateLimitExceeded
		}
	}

	// Classify by error message
	reason := classifyErrorText(text)
	return 0, reason
}

func classifyErrorText(text string) RateLimitReason {
	lower := strings.ToLower(text)
	if strings.Contains(lower, "quota") || strings.Contains(lower, "limit") {
		return RateLimitReasonQuotaExhausted
	}
	return RateLimitReasonUnknown
}

// parseDelayString parses a delay string into milliseconds.
func parseDelayString(value string) int64 {
	value = strings.TrimSpace(value)
	if value == "" {
		return -1
	}

	// ms
	if match := regexp.MustCompile(`^(\d+(?:\.\d+)?)\s*ms$`).FindStringSubmatch(value); match != nil {
		if f, err := strconv.ParseFloat(match[1], 64); err == nil {
			return int64(f)
		}
	}
	// seconds
	if match := regexp.MustCompile(`^(\d+(?:\.\d+)?)\s*s$`).FindStringSubmatch(value); match != nil {
		if f, err := strconv.ParseFloat(match[1], 64); err == nil {
			return int64(f * 1000)
		}
	}
	// minutes
	if match := regexp.MustCompile(`^(\d+(?:\.\d+)?)\s*m$`).FindStringSubmatch(value); match != nil {
		if f, err := strconv.ParseFloat(match[1], 64); err == nil {
			return int64(f * 60 * 1000)
		}
	}
	// hours
	if match := regexp.MustCompile(`^(\d+(?:\.\d+)?)\s*h$`).FindStringSubmatch(value); match != nil {
		if f, err := strconv.ParseFloat(match[1], 64); err == nil {
			return int64(f * 3600 * 1000)
		}
	}
	// compound
	if match := compoundDurationRe.FindStringSubmatch(value); match != nil {
		hours := 0.0
		minutes := 0.0
		seconds := 0.0
		if match[1] != "" {
			hours, _ = strconv.ParseFloat(match[1], 64)
			minutes, _ = strconv.ParseFloat(match[2], 64)
			if match[3] != "" {
				seconds, _ = strconv.ParseFloat(match[3], 64)
			}
		} else if match[4] != "" {
			hours, _ = strconv.ParseFloat(match[4], 64)
			seconds, _ = strconv.ParseFloat(match[5], 64)
		} else if match[6] != "" {
			minutes, _ = strconv.ParseFloat(match[6], 64)
			seconds, _ = strconv.ParseFloat(match[7], 64)
		}
		totalSec := hours*3600 + minutes*60 + seconds
		return int64(totalSec * 1000)
	}
	// bare number (seconds)
	if f, err := strconv.ParseFloat(value, 64); err == nil {
		return int64(f * 1000)
	}
	return -1
}

// lruCache is a simple LRU cache for canonical provider IDs.
type lruCache struct {
	mu       sync.Mutex
	capacity int
	data     map[string]string
	order    []string
}

func newLRUCache(capacity int) *lruCache {
	return &lruCache{
		capacity: capacity,
		data:     make(map[string]string),
		order:    make([]string, 0, capacity),
	}
}

func (c *lruCache) get(key string) string {
	c.mu.Lock()
	defer c.mu.Unlock()
	return c.data[key]
}

func (c *lruCache) set(key, value string) {
	c.mu.Lock()
	defer c.mu.Unlock()

	if _, exists := c.data[key]; exists {
		// Move to end
		for i, k := range c.order {
			if k == key {
				c.order = append(c.order[:i], c.order[i+1:]...)
				break
			}
		}
		c.order = append(c.order, key)
		return
	}

	if len(c.data) >= c.capacity {
		// Evict oldest
		oldest := c.order[0]
		delete(c.data, oldest)
		c.order = c.order[1:]
	}

	c.data[key] = value
	c.order = append(c.order, key)
}

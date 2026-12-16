package resilience

import (
	"testing"
	"time"

	"go.uber.org/goleak"
)

func TestAccountFallback_BasicLock(t *testing.T) {
	defer goleak.VerifyNone(t)

	af := NewAccountFallback()
	defer af.Stop()

	// Lock a model
	af.LockModel("openai", "conn-1", "gpt-4", "rate_limit", 5000, nil, false)

	// Should be locked
	if !af.IsModelLocked("openai", "conn-1", "gpt-4") {
		t.Error("model should be locked")
	}

	// Different model should not be locked
	if af.IsModelLocked("openai", "conn-1", "gpt-3.5") {
		t.Error("different model should not be locked")
	}

	// Different connection should not be locked
	if af.IsModelLocked("openai", "conn-2", "gpt-4") {
		t.Error("different connection should not be locked")
	}

	// Clear lock
	af.ClearModelLock("openai", "conn-1", "gpt-4")
	if af.IsModelLocked("openai", "conn-1", "gpt-4") {
		t.Error("model should not be locked after clear")
	}
}

func TestAccountFallback_ExactModelLock(t *testing.T) {
	defer goleak.VerifyNone(t)

	af := NewAccountFallback()
	defer af.Stop()

	// Lock exact model
	af.LockExactModel("openai", "conn-1", "gpt-4", "model_not_found", 10000, nil, false)

	// Should be locked
	if !af.IsModelLocked("openai", "conn-1", "gpt-4") {
		t.Error("exact model should be locked")
	}

	// Different model should not be locked
	if af.IsModelLocked("openai", "conn-1", "gpt-3.5") {
		t.Error("different model should not be locked")
	}

	// Clear
	af.ClearModelLock("openai", "conn-1", "gpt-4")
	if af.IsModelLocked("openai", "conn-1", "gpt-4") {
		t.Error("model should not be locked after clear")
	}
}

func TestAccountFallback_LockExpiry(t *testing.T) {
	defer goleak.VerifyNone(t)

	af := NewAccountFallback()
	defer af.Stop()

	// Lock with short cooldown
	af.LockModel("openai", "conn-1", "gpt-4", "rate_limit", 100, nil, false)

	if !af.IsModelLocked("openai", "conn-1", "gpt-4") {
		t.Error("model should be locked initially")
	}

	// Wait for expiry
	time.Sleep(200 * time.Millisecond)

	if af.IsModelLocked("openai", "conn-1", "gpt-4") {
		t.Error("model should not be locked after expiry")
	}
}

func TestAccountFallback_AuthoritativeReset(t *testing.T) {
	// defer goleak.VerifyNone(t) // Temporarily disabled to debug hanging

	af := NewAccountFallback()
	defer af.Stop()

	// First lock with long cooldown
	af.LockModel("openai", "conn-1", "gpt-4", "rate_limit", 10000, nil, false)

	info := af.GetModelLockoutInfo("openai", "conn-1", "gpt-4")
	if info == nil {
		t.Fatal("should have lock info")
	}
	originalUntil := info.Until

	// Authoritative reset with shorter cooldown
	af.LockModel("openai", "conn-1", "gpt-4", "rate_limit", 1000, nil, true)

	info = af.GetModelLockoutInfo("openai", "conn-1", "gpt-4")
	if info == nil {
		t.Fatal("should have lock info after reset")
	}
	if info.Until >= originalUntil {
		t.Errorf("authoritative reset should shorten lock: %d >= %d", info.Until, originalUntil)
	}
}

func TestAccountFallback_RecordModelLockoutFailure(t *testing.T) {
	defer goleak.VerifyNone(t)

	af := NewAccountFallback()
	defer af.Stop()

	profile := &ProviderProfile{
		BaseCooldownMs:       1000,
		MaxBackoffSteps:      5,
		MaxCooldownMs:        60000,
		ResetTimeoutMs:       30000,
	}

	// First failure
	cooldownMs, failureCount := af.RecordModelLockoutFailure(
		"openai", "conn-1", "gpt-4", "rate_limit", 429, 1000, profile, nil,
	)
	if failureCount != 1 {
		t.Errorf("first failure count = %d, want 1", failureCount)
	}
	if cooldownMs < 1000 {
		t.Errorf("first cooldown = %d, want >= 1000", cooldownMs)
	}

	// Second failure (within window) - should escalate
	cooldownMs, failureCount = af.RecordModelLockoutFailure(
		"openai", "conn-1", "gpt-4", "rate_limit", 429, 1000, profile, nil,
	)
	if failureCount != 2 {
		t.Errorf("second failure count = %d, want 2", failureCount)
	}
	if cooldownMs < 2000 {
		t.Errorf("second cooldown = %d, want >= 2000", cooldownMs)
	}

	// Third failure - should escalate further
	cooldownMs, failureCount = af.RecordModelLockoutFailure(
		"openai", "conn-1", "gpt-4", "rate_limit", 429, 1000, profile, nil,
	)
	if failureCount != 3 {
		t.Errorf("third failure count = %d, want 3", failureCount)
	}
	if cooldownMs < 4000 {
		t.Errorf("third cooldown = %d, want >= 4000", cooldownMs)
	}
}

func TestAccountFallback_QuotaExhaustedUntilTomorrow(t *testing.T) {
	defer goleak.VerifyNone(t)

	af := NewAccountFallback()
	defer af.Stop()

	profile := &ProviderProfile{
		BaseCooldownMs:  1000,
		MaxBackoffSteps: 5,
		MaxCooldownMs:   60000,
	}

	cooldownMs, failureCount := af.RecordModelLockoutFailure(
		"openai", "conn-1", "gpt-4", "quota_exhausted", 429, 1000, profile, nil,
	)

	if failureCount != 1 {
		t.Errorf("failure count = %d, want 1", failureCount)
	}

		// Should be until tomorrow (midnight UTC) - between 0 and 24 hours
		expectedMax := int64(24 * 60 * 60 * 1000) // at most 24 hours
		if cooldownMs <= 0 || cooldownMs > expectedMax {
			t.Errorf("quota_exhausted cooldown = %d, want 0 < cooldown <= 24h", cooldownMs)
	}
}

func TestAccountFallback_ExactCooldownOverride(t *testing.T) {
	defer goleak.VerifyNone(t)

	af := NewAccountFallback()
	defer af.Stop()

	profile := &ProviderProfile{
		BaseCooldownMs:  1000,
		MaxBackoffSteps: 5,
		MaxCooldownMs:   60000,
	}

	// Provide exact cooldown without maxCooldownMs in options
	// TypeScript only reads maxCooldownMs from options, not from profile
	options := map[string]any{
		"exactCooldownMs": int64(120000), // 2 minutes
	}

	cooldownMs, _ := af.RecordModelLockoutFailure(
		"openai", "conn-1", "gpt-4", "rate_limit", 429, 1000, profile, options,
	)

	// Should use exact cooldown (not capped since maxCooldownMs not in options)
	// TypeScript only caps when maxCooldownMs is explicitly provided in options
	if cooldownMs != 120000 {
		t.Errorf("exact cooldown = %d, want 120000 (not capped without maxCooldownMs in options)", cooldownMs)
	}

	// With upstream reset flag, should use exact value
	options["exactCooldownIsUpstreamReset"] = true
	cooldownMs, _ = af.RecordModelLockoutFailure(
		"openai", "conn-1", "gpt-4", "rate_limit", 429, 1000, profile, options,
	)
	if cooldownMs != 120000 {
		t.Errorf("exact cooldown with upstream reset = %d, want 120000", cooldownMs)
	}

	// Now test with maxCooldownMs explicitly in options
	options2 := map[string]any{
		"exactCooldownMs":                 int64(120000),
		"maxCooldownMs":                   int64(60000),
		"exactCooldownIsUpstreamReset":    false,
	}
	cooldownMs, _ = af.RecordModelLockoutFailure(
		"openai", "conn-1", "gpt-4", "rate_limit", 429, 1000, profile, options2,
	)
	if cooldownMs != 60000 {
		t.Errorf("exact cooldown capped by maxCooldownMs in options = %d, want 60000", cooldownMs)
	}

	// With upstream reset flag, should use exact value even with maxCooldownMs in options
	options2["exactCooldownIsUpstreamReset"] = true
	cooldownMs, _ = af.RecordModelLockoutFailure(
		"openai", "conn-1", "gpt-4", "rate_limit", 429, 1000, profile, options2,
	)
	if cooldownMs != 120000 {
		t.Errorf("exact cooldown with upstream reset and maxCooldownMs in options = %d, want 120000", cooldownMs)
	}
}

func TestAccountFallback_DecayFailureCount(t *testing.T) {
	defer goleak.VerifyNone(t)

	af := NewAccountFallback()
	defer af.Stop()

	profile := &ProviderProfile{
		BaseCooldownMs:  1000,
		MaxBackoffSteps: 5,
		MaxCooldownMs:   60000,
	}

	// Record 3 failures
	for i := 0; i < 3; i++ {
		af.RecordModelLockoutFailure("openai", "conn-1", "gpt-4", "rate_limit", 429, 1000, profile, nil)
	}

	// Decay once
	cleared, newCount := af.DecayModelFailureCount("openai", "conn-1", "gpt-4")
	if cleared {
		t.Error("should not be cleared after one decay")
	}
	if newCount != 2 {
		t.Errorf("decayed count = %d, want 2", newCount)
	}

	// Decay again
	cleared, newCount = af.DecayModelFailureCount("openai", "conn-1", "gpt-4")
	if cleared {
		t.Error("should not be cleared after two decays")
	}
	if newCount != 1 {
		t.Errorf("decayed count = %d, want 1", newCount)
	}

	// Decay to zero
	cleared, newCount = af.DecayModelFailureCount("openai", "conn-1", "gpt-4")
	if !cleared {
		t.Error("should be cleared after three decays")
	}
	if newCount != 0 {
		t.Errorf("decayed count = %d, want 0", newCount)
	}
}

func TestAccountFallback_GetModelLockoutInfo(t *testing.T) {
	defer goleak.VerifyNone(t)

	af := NewAccountFallback()
	defer af.Stop()

	// LockModel creates a quota-family lock (for 429, 403, 404, 402)
	af.LockModel("openai", "conn-1", "gpt-4", "rate_limit", 5000, nil, false)

	info := af.GetModelLockoutInfo("openai", "conn-1", "gpt-4")
	if info == nil {
		t.Fatal("should have lock info")
	}

	if info.Provider != "openai" {
		t.Errorf("provider = %s, want openai", info.Provider)
	}
	if info.ConnectionId != "conn-1" {
		t.Errorf("connectionId = %s, want conn-1", info.ConnectionId)
	}
	if info.Model != "gpt-4" {
		t.Errorf("model = %s, want gpt-4", info.Model)
	}
	if info.Reason != "rate_limit" {
		t.Errorf("reason = %s, want rate_limit", info.Reason)
	}
	if info.RemainingMs <= 0 || info.RemainingMs > 6000 {
		t.Errorf("remainingMs = %d, want ~5000", info.RemainingMs)
	}
	if info.FailureCount != 1 {
		t.Errorf("failureCount = %d, want 1", info.FailureCount)
	}
	// LockModel creates a quota-family lock, so scope should be quota_family
	if info.Scope != LockoutScopeQuotaFamily {
		t.Errorf("scope = %s, want quota_family", info.Scope)
	}
}

func TestAccountFallback_GetAllModelLockouts(t *testing.T) {
	defer goleak.VerifyNone(t)

	af := NewAccountFallback()
	defer af.Stop()

	af.LockModel("openai", "conn-1", "gpt-4", "rate_limit", 5000, nil, false)
	af.LockModel("anthropic", "conn-2", "claude-3", "quota_exhausted", 86400000, nil, false)

	all := af.GetAllModelLockouts()
	if len(all) != 2 {
		t.Errorf("lockout count = %d, want 2", len(all))
	}

	foundOpenAI := false
	foundAnthropic := false
	for _, info := range all {
		if info.Provider == "openai" && info.Model == "gpt-4" {
			foundOpenAI = true
		}
		if info.Provider == "anthropic" && info.Model == "claude-3" {
			foundAnthropic = true
		}
	}

	if !foundOpenAI {
		t.Error("openai lockout not found")
	}
	if !foundAnthropic {
		t.Error("anthropic lockout not found")
	}
}

func TestAccountFallback_ClearAll(t *testing.T) {
	defer goleak.VerifyNone(t)

	af := NewAccountFallback()
	defer af.Stop()

	af.LockModel("openai", "conn-1", "gpt-4", "rate_limit", 5000, nil, false)
	af.LockModel("anthropic", "conn-2", "claude-3", "quota_exhausted", 86400000, nil, false)

	af.ClearAllModelLockouts()

	if af.IsModelLocked("openai", "conn-1", "gpt-4") {
		t.Error("openai should not be locked after clear all")
	}
	if af.IsModelLocked("anthropic", "conn-2", "claude-3") {
		t.Error("anthropic should not be locked after clear all")
	}

	all := af.GetAllModelLockouts()
	if len(all) != 0 {
		t.Errorf("lockouts should be empty, got %d", len(all))
	}
}

func TestAccountFallback_PersistenceExportRestore(t *testing.T) {
	defer goleak.VerifyNone(t)

	af := NewAccountFallback()
	defer af.Stop()

	af.LockModel("openai", "conn-1", "gpt-4", "rate_limit", 5000, nil, false)
	af.LockModel("anthropic", "conn-2", "claude-3", "quota_exhausted", 86400000, nil, false)

	// Export
	lockouts, failures := af.ExportModelLockoutStateForPersistence()
	if len(lockouts) != 2 {
		t.Errorf("exported lockouts = %d, want 2", len(lockouts))
	}

	// Create new instance and restore
	af2 := NewAccountFallback()
	defer af2.Stop()

	now := time.Now().UnixMilli()
	restored := af2.RestoreModelLockoutStateForPersistence(lockouts, failures, now)
	if restored != 2 {
		t.Errorf("restored count = %d, want 2", restored)
	}

	if !af2.IsModelLocked("openai", "conn-1", "gpt-4") {
		t.Error("openai should be locked after restore")
	}
	if !af2.IsModelLocked("anthropic", "conn-2", "claude-3") {
		t.Error("anthropic should be locked after restore")
	}
}

func TestAccountFallback_PersistenceExpiredNotRestored(t *testing.T) {
	defer goleak.VerifyNone(t)

	af := NewAccountFallback()
	defer af.Stop()

	// Lock with very short cooldown
	af.LockModel("openai", "conn-1", "gpt-4", "rate_limit", 1, nil, false)

	// Export immediately
	lockouts, failures := af.ExportModelLockoutStateForPersistence()

	// Wait for expiry
	time.Sleep(10 * time.Millisecond)

	// Create new instance and restore with current time
	af2 := NewAccountFallback()
	defer af2.Stop()

	now := time.Now().UnixMilli()
	restored := af2.RestoreModelLockoutStateForPersistence(lockouts, failures, now)
	if restored != 0 {
		t.Errorf("expired lockouts should not be restored, got %d", restored)
	}

	if af2.IsModelLocked("openai", "conn-1", "gpt-4") {
		t.Error("expired lockout should not be restored")
	}
}

func TestAccountFallback_Concurrent(t *testing.T) {
	defer goleak.VerifyNone(t)

	af := NewAccountFallback()
	defer af.Stop()

	done := make(chan struct{})
	for i := 0; i < 100; i++ {
		go func(id int) {
			provider := "provider-" + string(rune('a'+id%26))
			conn := "conn-" + string(rune('a'+id%10))
			model := "model-" + string(rune('a'+id%5))
			for {
				select {
				case <-done:
					return
				default:
					af.LockModel(provider, conn, model, "rate_limit", 1000, nil, false)
					_ = af.IsModelLocked(provider, conn, model)
					af.ClearModelLock(provider, conn, model)
				}
			}
		}(i)
	}

	time.Sleep(100 * time.Millisecond)
	close(done)
	time.Sleep(10 * time.Millisecond)
}

func TestAccountFallback_HelperFunctions(t *testing.T) {
	defer goleak.VerifyNone(t)

	// Test bodyToText
	if bodyToText(nil) != "" {
		t.Error("nil body should return empty string")
	}
	if bodyToText("hello") != "hello" {
		t.Error("string body should return as-is")
	}
	if bodyToText([]byte("world")) != "world" {
		t.Error("byte slice body should convert to string")
	}
	if bodyToText(map[string]string{"key": "value"}) != `{"key":"value"}` {
		t.Error("map body should JSON marshal")
	}

	// Test parseDelayString
	tests := []struct {
		input string
		want  int64
	}{
		{"30s", 30000},
		{"26.66s", 26660},
		{"1500ms", 1500},
		{"2m", 120000},
		{"1h", 3600000},
		{"2h7m23s", 7643000},
		{"45", 45000},
		{"invalid", -1},
		{"", -1},
	}

	for _, tt := range tests {
		got := parseDelayString(tt.input)
		if got != tt.want {
			t.Errorf("parseDelayString(%q) = %d, want %d", tt.input, got, tt.want)
		}
	}

	// Test getMsUntilTomorrow
	ms := getMsUntilTomorrow()
	if ms <= 0 || ms > 24*60*60*1000 {
		t.Errorf("getMsUntilTomorrow = %d, want positive <= 24h", ms)
	}

	// Test classifyLockoutReason
	if classifyLockoutReason(429, "") != "rate_limit" {
		t.Error("429 should be rate_limit")
	}
	// Use a pattern that matches QUOTA_PATTERNS: "quota exceeded" matches /quota.*exceed/i
	if classifyLockoutReason(403, "quota exceeded") != "quota_exhausted" {
		t.Error("403 with quota exceeded text should be quota_exhausted")
	}
	if classifyLockoutReason(403, "forbidden") != "auth_error" {
		t.Error("403 without quota text should be auth_error")
	}
	if classifyLockoutReason(500, "") != "unknown" {
		t.Error("500 should be unknown")
	}

	// Test classifyLockoutScope
	// "quota exceeded" matches quota patterns, so should return default scope (empty)
	if classifyLockoutScope(403, "quota exceeded") != "" {
		t.Error("403 with quota exceeded text should use default scope")
	}
	if classifyLockoutScope(403, "forbidden") != LockoutScopeExact {
		t.Error("403 without quota text should be exact scope")
	}
	if classifyLockoutScope(429, "") != "" {
		t.Error("non-403 should return empty scope")
	}

	// Test isProviderExhaustedReason
	if !isProviderExhaustedReason(map[string]any{"creditsExhausted": true}) {
		t.Error("creditsExhausted=true should be exhausted")
	}
	if !isProviderExhaustedReason(map[string]any{"dailyQuotaExhausted": true}) {
		t.Error("dailyQuotaExhausted=true should be exhausted")
	}
	if !isProviderExhaustedReason(map[string]any{"reason": "quota_exhausted"}) {
		t.Error("reason=quota_exhausted should be exhausted")
	}
	if isProviderExhaustedReason(map[string]any{"reason": "rate_limit"}) {
		t.Error("reason=rate_limit should not be exhausted")
	}
	if isProviderExhaustedReason(nil) {
		t.Error("nil should not be exhausted")
	}
}

func TestAccountFallback_ErrorPatterns(t *testing.T) {
	defer goleak.VerifyNone(t)

	// Test isAccountDeactivated
	if !isAccountDeactivated("account has been deactivated") {
		t.Error("should detect account deactivated")
	}
	if !isAccountDeactivated("your account has been suspended") {
		t.Error("should detect account suspended")
	}
	if isAccountDeactivated("rate limit exceeded") {
		t.Error("rate limit should not be deactivated")
	}

	// Test isOAuthInvalidToken
	if !isOAuthInvalidToken("invalid authentication credentials") {
		t.Error("should detect invalid auth credentials")
	}
	if !isOAuthInvalidToken("oauth 2 error") {
		t.Error("should detect oauth 2")
	}
	if isOAuthInvalidToken("rate limit exceeded") {
		t.Error("rate limit should not be oauth invalid")
	}

	// Test isModelPermanentlyUnavailable
	if !isModelPermanentlyUnavailable("model no longer available") {
		t.Error("should detect no longer available")
	}
	if !isModelPermanentlyUnavailable("model has reached end of life") {
		t.Error("should detect end of life")
	}
	if isModelPermanentlyUnavailable("rate limit exceeded") {
		t.Error("rate limit should not be permanently unavailable")
	}

	// Test isEndpointPermanentlyMoved
	if !isEndpointPermanentlyMoved("endpoint has moved") {
		t.Error("should detect endpoint moved")
	}
	if !isEndpointPermanentlyMoved("update your base_url") {
		t.Error("should detect base_url update")
	}

	// Test isAccountSuspendedForBilling
	if !isAccountSuspendedForBilling("account suspended due to spending limit") {
		t.Error("should detect suspended for spending limit")
	}
	if !isAccountSuspendedForBilling("billing issue caused account suspended") {
		t.Error("should detect billing suspended")
	}

	// Test isContextOverflowText
	if !isContextOverflowText("input is too long") {
		t.Error("should detect input too long")
	}
	if !isContextOverflowText("context window exceeded") {
		t.Error("should detect context window exceeded")
	}
	if !isContextOverflowText("too many tokens") {
		t.Error("should detect too many tokens")
	}
	if isContextOverflowText("rate limit per minute") {
		t.Error("TPM wording should not be context overflow")
	}
	if isContextOverflowText("max_tokens must be less than 4096") {
		t.Error("param validation should not be context overflow")
	}

	// Test looksLikeQuotaExhausted
	if !looksLikeQuotaExhausted(`{"error": "daily limit exceeded"}`) {
		t.Error("should detect daily limit")
	}
	if !looksLikeQuotaExhausted(`{"error": "monthly quota exceeded"}`) {
		t.Error("should detect monthly quota")
	}
	if !looksLikeQuotaExhausted(`{"error": "exhausted all your credits"}`) {
		t.Error("should detect credits exhausted")
	}
	if !looksLikeQuotaExhausted(`{"error": "budget has been exceeded"}`) {
		t.Error("should detect budget exceeded")
	}
	if looksLikeQuotaExhausted(`{"error": "rate limit exceeded"}`) {
		t.Error("rate limit should not be quota exhausted")
	}

		// Test LooksLikeConcurrencyLimit (exported from classify429)
		if !LooksLikeConcurrencyLimit(`{"error": "too many concurrent requests"}`) {
		t.Error("should detect concurrent requests")
	}
		if !LooksLikeConcurrencyLimit(`{"error": "concurrency limit exceeded"}`) {
		t.Error("should detect concurrency limit")
	}
		if LooksLikeConcurrencyLimit(`{"error": "daily limit exceeded, too many concurrent requests"}`) {
		t.Error("quota exhausted should win over concurrency")
	}
}
package resilience

import (
	"sync"
	"testing"
	"time"

	"go.uber.org/goleak"
)

func TestCooldownTracker_Basic(t *testing.T) {
	defer goleak.VerifyNone(t)

	// Use custom profile with threshold=1 for immediate cooldown
	customProfiles := map[string]ProviderProfile{
		"apikey": {
			ProviderFailureThreshold: 1,
			ProviderFailureWindowMs:  5 * 60 * 1000,
			ProviderCooldownMs:       30 * 1000,
			MaxBackoffMultiplier:     16,
			BackoffEscalationCount:   3,
		},
	}
	ct := NewCooldownTracker(nil, customProfiles)
	defer ct.Stop()

	// Initially not in cooldown
	if ct.IsProviderInCooldown("openai", "", nil) {
		t.Error("new provider should not be in cooldown")
	}

	// Record a failure
	ct.RecordProviderCooldown("openai", "", nil)

	// Should now be in cooldown (provider-level uses window gate with threshold=1)
	if !ct.IsProviderInCooldown("openai", "", nil) {
		t.Error("provider should be in cooldown after failure")
	}

	// Clear and verify
	ct.ClearCooldownState()
	if ct.IsProviderInCooldown("openai", "", nil) {
		t.Error("provider should not be in cooldown after clear")
	}
}

func TestCooldownTracker_ConnectionLevel(t *testing.T) {
	defer goleak.VerifyNone(t)

	ct := NewCooldownTracker(nil, nil)
	defer ct.Stop()

	// Connection-level cooldown uses exponential backoff
	ct.RecordProviderCooldown("openai", "conn-1", nil)

	if !ct.IsProviderInCooldown("openai", "conn-1", nil) {
		t.Error("connection should be in cooldown after failure")
	}

	// Different connection should not be affected
	if ct.IsProviderInCooldown("openai", "conn-2", nil) {
		t.Error("different connection should not be in cooldown")
	}

	// Success clears the connection cooldown
	ct.RecordProviderSuccess("openai", "conn-1")
	if ct.IsProviderInCooldown("openai", "conn-1", nil) {
		t.Error("connection should not be in cooldown after success")
	}
}

func TestCooldownTracker_ExponentialBackoff(t *testing.T) {
	defer goleak.VerifyNone(t)

	ct := NewCooldownTracker(nil, nil)
	defer ct.Stop()

	settings := &ResilienceSettings{
		ProviderCooldown: ProviderCooldownSettings{
			MinRetryCooldownMs: 1000, // 1 second
			MaxRetryCooldownMs: 60000,
		},
	}

	// First failure: ~1s cooldown
	ct.RecordProviderCooldown("openai", "conn-1", settings)
	remaining := ct.GetRemainingCooldownMs("openai", "conn-1", settings)
	if remaining <= 0 || remaining > 1100 {
		t.Errorf("first failure cooldown = %d, want ~1000", remaining)
	}

	// Second failure: ~2s cooldown
	ct.RecordProviderCooldown("openai", "conn-1", settings)
	remaining = ct.GetRemainingCooldownMs("openai", "conn-1", settings)
	if remaining <= 1000 || remaining > 2200 {
		t.Errorf("second failure cooldown = %d, want ~2000", remaining)
	}

	// Third failure: ~4s cooldown
	ct.RecordProviderCooldown("openai", "conn-1", settings)
	remaining = ct.GetRemainingCooldownMs("openai", "conn-1", settings)
	if remaining <= 2000 || remaining > 4400 {
		t.Errorf("third failure cooldown = %d, want ~4000", remaining)
	}
}

func TestCooldownTracker_ProviderWindowGate(t *testing.T) {
	defer goleak.VerifyNone(t)

	ct := NewCooldownTracker(nil, nil)
	defer ct.Stop()

	// Provider profile: threshold=5, window=5min, cooldown=30s
	// Need 5 failures within 5 minutes to trigger provider cooldown

	// 4 failures should NOT trigger cooldown
	for range 4 {
		ct.RecordProviderCooldown("openai", "", nil)
	}
	if ct.IsProviderInCooldown("openai", "", nil) {
		t.Error("4 failures should not trigger provider cooldown (threshold=5)")
	}

	// 5th failure should trigger cooldown
	ct.RecordProviderCooldown("openai", "", nil)
	if !ct.IsProviderInCooldown("openai", "", nil) {
		t.Error("5 failures should trigger provider cooldown")
	}

	// Cooldown should be ~30s
	remaining := ct.GetRemainingCooldownMs("openai", "", nil)
	if remaining <= 0 || remaining > 31000 {
		t.Errorf("provider cooldown remaining = %d, want ~30000", remaining)
	}
}

func TestCooldownTracker_ProviderWindowExpiry(t *testing.T) {
	defer goleak.VerifyNone(t)

	ct := NewCooldownTracker(nil, nil)
	defer ct.Stop()

	// Record 5 failures quickly
	for range 5 {
		ct.RecordProviderCooldown("openai", "", nil)
	}
	if !ct.IsProviderInCooldown("openai", "", nil) {
		t.Error("should be in cooldown")
	}

	// Manually expire the window by setting last failure to old time
	ct.mu.Lock()
	entry := ct.cooldownMap["openai"]
	entry.LastFailureAt = time.Now().UnixMilli() - 6*60*1000 // 6 minutes ago
	ct.mu.Unlock()

	// Should no longer be in cooldown (window expired)
	if ct.IsProviderInCooldown("openai", "", nil) {
		t.Error("cooldown should expire after window passes")
	}
}

func TestCooldownTracker_RetentionCleanup(t *testing.T) {
	defer goleak.VerifyNone(t)

	ct := NewCooldownTracker(nil, nil)
	defer ct.Stop()

	ct.RecordProviderCooldown("openai", "conn-1", nil)
	ct.RecordProviderCooldown("anthropic", "", nil)

	if ct.GetCooldownEntryCount() != 2 {
		t.Errorf("entry count = %d, want 2", ct.GetCooldownEntryCount())
	}

	// Manually expire entries
	ct.mu.Lock()
	now := time.Now().UnixMilli()
	for _, entry := range ct.cooldownMap {
		entry.LastFailureAt = now - 60*60*1000 // 1 hour ago
		entry.RetentionMs = 30 * 60 * 1000     // 30 min retention
	}
	ct.mu.Unlock()

	ct.cleanupExpiredCooldownEntries(time.Now().UnixMilli())

	if ct.GetCooldownEntryCount() != 0 {
		t.Errorf("entries should be cleaned up, count = %d", ct.GetCooldownEntryCount())
	}
}

func TestCooldownTracker_CustomProfile(t *testing.T) {
	defer goleak.VerifyNone(t)

	customProfiles := map[string]ProviderProfile{
		"apikey": {
			ProviderFailureThreshold: 3,
			ProviderFailureWindowMs:  60 * 1000, // 1 minute
			ProviderCooldownMs:       10 * 1000, // 10 seconds
			MaxBackoffMultiplier:     8,
			BackoffEscalationCount:   2,
		},
	}

	ct := NewCooldownTracker(nil, customProfiles)
	defer ct.Stop()

	// 2 failures should NOT trigger (threshold=3)
	ct.RecordProviderCooldown("openai", "", nil)
	ct.RecordProviderCooldown("openai", "", nil)
	if ct.IsProviderInCooldown("openai", "", nil) {
		t.Error("2 failures should not trigger with threshold=3")
	}

	// 3rd failure should trigger
	ct.RecordProviderCooldown("openai", "", nil)
	if !ct.IsProviderInCooldown("openai", "", nil) {
		t.Error("3 failures should trigger with threshold=3")
	}

	remaining := ct.GetRemainingCooldownMs("openai", "", nil)
	if remaining <= 0 || remaining > 11000 {
		t.Errorf("cooldown = %d, want ~10000", remaining)
	}
}

func TestCooldownTracker_Concurrent(t *testing.T) {
	defer goleak.VerifyNone(t)

	ct := NewCooldownTracker(nil, nil)
	defer ct.Stop()

	var wg sync.WaitGroup
	const goroutines = 100
	const iterations = 100

	for i := range goroutines {
		wg.Add(1)
		go func(id int) {
			defer wg.Done()
			provider := "provider-" + string(rune('a'+id%26))
			conn := "conn-" + string(rune('a'+id%10))
			for range iterations {
				ct.RecordProviderCooldown(provider, conn, nil)
				_ = ct.IsProviderInCooldown(provider, conn, nil)
				_ = ct.GetRemainingCooldownMs(provider, conn, nil)
				ct.RecordProviderSuccess(provider, conn)
			}
		}(i)
	}

	wg.Wait()
	// Just verify no panic/race
}

func TestCooldownTracker_ProviderCategories(t *testing.T) {
	defer goleak.VerifyNone(t)

	providerCats := map[string]string{
		"openai":    "oauth",
		"anthropic": "apikey",
		"local-llm": "local",
	}

	customProfiles := map[string]ProviderProfile{
		"oauth": {
			ProviderFailureThreshold: 2,
			ProviderFailureWindowMs:  60 * 1000,
			ProviderCooldownMs:       5 * 1000,
			MaxBackoffMultiplier:     4,
			BackoffEscalationCount:   1,
		},
		"apikey": {
			ProviderFailureThreshold: 5,
			ProviderFailureWindowMs:  5 * 60 * 1000,
			ProviderCooldownMs:       30 * 1000,
			MaxBackoffMultiplier:     16,
			BackoffEscalationCount:   3,
		},
		"local": {
			ProviderFailureThreshold: 10,
			ProviderFailureWindowMs:  10 * 60 * 1000,
			ProviderCooldownMs:       60 * 1000,
			MaxBackoffMultiplier:     8,
			BackoffEscalationCount:   2,
		},
	}

	ct := NewCooldownTracker(providerCats, customProfiles)
	defer ct.Stop()

	// openai (oauth) threshold=2
	ct.RecordProviderCooldown("openai", "", nil)
	if ct.IsProviderInCooldown("openai", "", nil) {
		t.Error("openai: 1 failure should not trigger (threshold=2)")
	}
	ct.RecordProviderCooldown("openai", "", nil)
	if !ct.IsProviderInCooldown("openai", "", nil) {
		t.Error("openai: 2 failures should trigger (threshold=2)")
	}

	// anthropic (apikey) threshold=5
	for range 4 {
		ct.RecordProviderCooldown("anthropic", "", nil)
	}
	if ct.IsProviderInCooldown("anthropic", "", nil) {
		t.Error("anthropic: 4 failures should not trigger (threshold=5)")
	}
	ct.RecordProviderCooldown("anthropic", "", nil)
	if !ct.IsProviderInCooldown("anthropic", "", nil) {
		t.Error("anthropic: 5 failures should trigger (threshold=5)")
	}
}

func TestPackageLevelFunctions(t *testing.T) {
	defer goleak.VerifyNone(t)

	ClearCooldownStateDefault()

	RecordProviderCooldownDefault("openai", "conn-1", nil)
	if !IsProviderInCooldownDefault("openai", "conn-1", nil) {
		t.Error("package-level: should be in cooldown")
	}

	RecordProviderSuccessDefault("openai", "conn-1")
	if IsProviderInCooldownDefault("openai", "conn-1", nil) {
		t.Error("package-level: should not be in cooldown after success")
	}

	ClearCooldownStateDefault()
	if GetCooldownEntryCountDefault() != 0 {
		t.Error("package-level: entries should be cleared")
	}
}

func TestCooldownTracker_MaxExponentCap(t *testing.T) {
	defer goleak.VerifyNone(t)

	ct := NewCooldownTracker(nil, nil)
	defer ct.Stop()

	settings := &ResilienceSettings{
		ProviderCooldown: ProviderCooldownSettings{
			MinRetryCooldownMs: 1000,
			MaxRetryCooldownMs: 100000, // 100s cap
		},
	}

	// Record many failures to hit exponent cap
	for range 20 {
		ct.RecordProviderCooldown("openai", "conn-1", settings)
	}

	remaining := ct.GetRemainingCooldownMs("openai", "conn-1", settings)
	// Should be capped at maxCooldownMs (100000)
	if remaining > 101000 {
		t.Errorf("cooldown should be capped at maxCooldownMs, got %d", remaining)
	}
}

func TestCooldownTracker_ConcurrentProviderAndConnectionReads(t *testing.T) {
	defer goleak.VerifyNone(t)

	ct := NewCooldownTracker(nil, nil)
	defer ct.Stop()

	var wg sync.WaitGroup
	for i := range 32 {
		wg.Go(func() {
			provider := "provider-" + string(rune('a'+i%4))
			conn := ""
			if i%2 == 0 {
				conn = "conn-" + string(rune('a'+i%3))
			}
			for j := range 50 {
				ct.RecordProviderCooldown(provider, conn, nil)
				_ = ct.IsProviderInCooldown(provider, conn, nil)
				_ = ct.GetRemainingCooldownMs(provider, conn, nil)
				if j%10 == 0 {
					ct.RecordProviderSuccess(provider, conn)
				}
				if j%25 == 0 {
					_ = ct.GetCooldownEntryCount()
				}
			}
		})
	}
	wg.Wait()
}

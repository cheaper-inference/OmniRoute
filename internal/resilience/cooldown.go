// Package resilience provides concurrency control, circuit breaking, rate limiting,
// request deduplication, and authentication utilities for the OmniRoute gateway.
package resilience

import (
	"sync"
	"time"
)

// Default values
const (
	DefaultEntryRetentionMs   = 30 * 60 * 1000 // 30 minutes
	DefaultMinRetryCooldownMs = 1000           // 1 second
	DefaultMaxRetryCooldownMs = 5 * 60 * 1000  // 5 minutes
	CleanupIntervalMs         = 60 * 1000      // 60 seconds
	MaxFailureTimestamps      = 200
	MaxExponent               = 10
)

// Default provider profiles
var DefaultProviderProfiles = map[string]ProviderProfile{
	"apikey": {
		ProviderFailureThreshold: 5,
		ProviderFailureWindowMs:  5 * 60 * 1000, // 5 minutes
		ProviderCooldownMs:       30 * 1000,     // 30 seconds
		MaxBackoffMultiplier:     16,
		BackoffEscalationCount:   3,
	},
	"oauth": {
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

// CooldownTracker manages provider/connection cooldown state.
type CooldownTracker struct {
	mu            sync.RWMutex
	cooldownMap   map[string]*CooldownEntry
	providerCats  map[string]string // provider -> category
	customProfiles map[string]ProviderProfile
}

var (
	defaultTracker *CooldownTracker
	trackerOnce    sync.Once
)

// DefaultTracker returns the singleton cooldown tracker.
func DefaultTracker() *CooldownTracker {
	trackerOnce.Do(func() {
		defaultTracker = NewCooldownTracker(nil, nil)
	})
	return defaultTracker
}

// NewCooldownTracker creates a new cooldown tracker.
// By default, cleanup is lazy (on read/write). Call StartCleanup() explicitly if background cleanup is desired.
func NewCooldownTracker(providerCategories map[string]string, customProfiles map[string]ProviderProfile) *CooldownTracker {
	ct := &CooldownTracker{
		cooldownMap:    make(map[string]*CooldownEntry),
		providerCats:   providerCategories,
		customProfiles: customProfiles,
	}
	// No automatic startCleanup() - cleanup is lazy by default (Trap 8: no background ticker goroutines)
	return ct
}

// cooldownKey builds a key from provider and optional connectionId.
func cooldownKey(provider, connectionId string) string {
	if connectionId != "" {
		return provider + ":" + connectionId
	}
	return provider
}

// providerWindowProfile returns the profile for a provider.
func (ct *CooldownTracker) providerWindowProfile(provider string) ProviderProfile {
	category := "apikey"
	if ct.providerCats != nil {
		if cat, ok := ct.providerCats[provider]; ok {
			category = cat
		}
	}
	if ct.customProfiles != nil {
		if profile, ok := ct.customProfiles[category]; ok {
			return profile
		}
	}
	return DefaultProviderProfiles[category]
}

// pruneWindow prunes timestamps outside the window.
func pruneWindow(timestamps []int64, windowMs, now int64) []int64 {
	cutoff := now - windowMs
	pruned := make([]int64, 0, len(timestamps))
	for _, t := range timestamps {
		if t >= cutoff {
			pruned = append(pruned, t)
		}
	}
	if len(pruned) > MaxFailureTimestamps {
		pruned = pruned[len(pruned)-MaxFailureTimestamps:]
	}
	return pruned
}

// providerWindowCooldownMs calculates remaining cooldown for provider-level entry.
func (ct *CooldownTracker) providerWindowCooldownMs(provider string, entry *CooldownEntry, now int64) int64 {
	profile := ct.providerWindowProfile(provider)
	inWindow := pruneWindow(entry.FailureTimestamps, profile.ProviderFailureWindowMs, now)
	if len(inWindow) < profile.ProviderFailureThreshold {
		return 0
	}
	elapsed := now - entry.LastFailureAt
	remaining := profile.ProviderCooldownMs - elapsed
	if remaining > 0 {
		return remaining
	}
	return 0
}

// getEntryRetentionMs calculates the retention period for an entry.
func getEntryRetentionMs(settings *ResilienceSettings) int64 {
	var maxRetryCooldownMs int64 = DefaultMaxRetryCooldownMs
	if settings != nil && settings.ProviderCooldown.MaxRetryCooldownMs > 0 {
		maxRetryCooldownMs = settings.ProviderCooldown.MaxRetryCooldownMs
	}
	if DefaultEntryRetentionMs > maxRetryCooldownMs {
		return DefaultEntryRetentionMs
	}
	return maxRetryCooldownMs
}

// RecordProviderCooldown records a failure for a provider/connection.
func (ct *CooldownTracker) RecordProviderCooldown(provider, connectionId string, settings *ResilienceSettings) {
	if provider == "" || provider == "unknown" {
		return
	}

	key := cooldownKey(provider, connectionId)
	now := time.Now().UnixMilli()
	retentionMs := getEntryRetentionMs(settings)

	ct.mu.Lock()
	defer ct.mu.Unlock()

	if entry, ok := ct.cooldownMap[key]; ok {
		entry.LastFailureAt = now
		entry.FailureCount++
		if retentionMs > entry.RetentionMs {
			entry.RetentionMs = retentionMs
		}
		if connectionId == "" {
			profile := ct.providerWindowProfile(provider)
			entry.FailureTimestamps = pruneWindow(
				append(entry.FailureTimestamps, now),
				profile.ProviderFailureWindowMs,
				now,
			)
		}
	} else {
		newEntry := &CooldownEntry{
			LastFailureAt: now,
			FailureCount:  1,
			RetentionMs:   retentionMs,
		}
		if connectionId == "" {
			newEntry.FailureTimestamps = []int64{now}
		}
		ct.cooldownMap[key] = newEntry
	}
}

// IsProviderInCooldown checks if a provider/connection is in cooldown.
func (ct *CooldownTracker) IsProviderInCooldown(provider, connectionId string, settings *ResilienceSettings) bool {
	if provider == "" || provider == "unknown" {
		return false
	}
	// No lazyCleanup on read ops to avoid RLock->Lock upgrade deadlock

	key := cooldownKey(provider, connectionId)
	now := time.Now().UnixMilli()

	ct.mu.RLock()
	entry, ok := ct.cooldownMap[key]
	ct.mu.RUnlock()

	if !ok || entry.FailureCount == 0 {
		return false
	}

	if connectionId == "" {
		return ct.providerWindowCooldownMs(provider, entry, now) > 0
	}

	elapsed := now - entry.LastFailureAt

	var minCooldownMs int64 = DefaultMinRetryCooldownMs
	var maxCooldownMs int64 = DefaultMaxRetryCooldownMs
	if settings != nil {
		if settings.ProviderCooldown.MinRetryCooldownMs > 0 {
			minCooldownMs = settings.ProviderCooldown.MinRetryCooldownMs
		}
		if settings.ProviderCooldown.MaxRetryCooldownMs > 0 {
			maxCooldownMs = settings.ProviderCooldown.MaxRetryCooldownMs
		}
	}

	exponent := entry.FailureCount - 1
	if exponent < 0 {
		exponent = 0
	}
	if exponent > MaxExponent {
		exponent = MaxExponent
	}
	scaledCooldownMs := minCooldownMs * (1 << exponent) // 2^exponent
	if scaledCooldownMs > maxCooldownMs {
		scaledCooldownMs = maxCooldownMs
	}

	return elapsed < scaledCooldownMs
}

// GetRemainingCooldownMs returns the remaining cooldown time in milliseconds.
func (ct *CooldownTracker) GetRemainingCooldownMs(provider, connectionId string, settings *ResilienceSettings) int64 {
	if provider == "" || provider == "unknown" {
		return 0
	}
	// No lazyCleanup on read ops to avoid RLock->Lock upgrade deadlock

	key := cooldownKey(provider, connectionId)
	now := time.Now().UnixMilli()

	ct.mu.RLock()
	entry, ok := ct.cooldownMap[key]
	ct.mu.RUnlock()

	if !ok || entry.FailureCount == 0 {
		return 0
	}

	if connectionId == "" {
		return ct.providerWindowCooldownMs(provider, entry, now)
	}

	elapsed := now - entry.LastFailureAt

	var minCooldownMs int64 = DefaultMinRetryCooldownMs
	var maxCooldownMs int64 = DefaultMaxRetryCooldownMs
	if settings != nil {
		if settings.ProviderCooldown.MinRetryCooldownMs > 0 {
			minCooldownMs = settings.ProviderCooldown.MinRetryCooldownMs
		}
		if settings.ProviderCooldown.MaxRetryCooldownMs > 0 {
			maxCooldownMs = settings.ProviderCooldown.MaxRetryCooldownMs
		}
	}

	exponent := entry.FailureCount - 1
	if exponent < 0 {
		exponent = 0
	}
	if exponent > MaxExponent {
		exponent = MaxExponent
	}
	scaledCooldownMs := minCooldownMs * (1 << exponent)
	if scaledCooldownMs > maxCooldownMs {
		scaledCooldownMs = maxCooldownMs
	}

	remaining := scaledCooldownMs - elapsed
	if remaining > 0 {
		return remaining
	}
	return 0
}

// RecordProviderSuccess records a successful request, resetting failure count.
func (ct *CooldownTracker) RecordProviderSuccess(provider, connectionId string) {
	if provider == "" || provider == "unknown" {
		return
	}
	// No lazyCleanup - will do inline cleanup while holding lock

	key := cooldownKey(provider, connectionId)

	ct.mu.Lock()
	defer ct.mu.Unlock()
	ct.cleanupExpiredCooldownEntries(time.Now().UnixMilli())

	if entry, ok := ct.cooldownMap[key]; ok {
		entry.FailureCount = 0
		entry.FailureTimestamps = nil
	}
}

// ClearCooldownState clears all cooldown state.
func (ct *CooldownTracker) ClearCooldownState() {
	// No lazyCleanup - already holding lock in caller or will hold it here
	ct.mu.Lock()
	defer ct.mu.Unlock()
	ct.cleanupExpiredCooldownEntries(time.Now().UnixMilli())
	ct.cooldownMap = make(map[string]*CooldownEntry)
}

// GetCooldownEntryCount returns the number of entries in the cooldown map.
func (ct *CooldownTracker) GetCooldownEntryCount() int {
	ct.mu.RLock()
	defer ct.mu.RUnlock()
	return len(ct.cooldownMap)
}

// cleanupExpiredCooldownEntries removes expired entries.
// Caller MUST hold the main mutex (mu).
func (ct *CooldownTracker) cleanupExpiredCooldownEntries(now int64) {
	// Caller holds mu - do NOT lock again
	for key, entry := range ct.cooldownMap {
		if now-entry.LastFailureAt > entry.RetentionMs {
			delete(ct.cooldownMap, key)
		}
	}
}

// StartCleanup explicitly starts the background cleanup goroutine.
// Not called by default - cleanup is lazy (on read/write) per Trap 8.
// DEPRECATED: No background ticker goroutines per Trap 8.
func (ct *CooldownTracker) StartCleanup() {
	// No-op - no background ticker goroutines per Trap 8
}

// Stop stops the cleanup goroutine.
// DEPRECATED: No background goroutine to stop. Kept for backward compatibility.
func (ct *CooldownTracker) Stop() {
	// No-op - no background goroutine to stop
}

// StopDefaultTracker stops the default tracker's cleanup goroutine.
// For test cleanup only.
func StopDefaultTracker() {
	if defaultTracker != nil {
		defaultTracker.Stop()
	}
}

// Package-level convenience functions using the default tracker.

// RecordProviderCooldownDefault records a failure using the default tracker.
func RecordProviderCooldownDefault(provider, connectionId string, settings *ResilienceSettings) {
	DefaultTracker().RecordProviderCooldown(provider, connectionId, settings)
}

// IsProviderInCooldownDefault checks cooldown using the default tracker.
func IsProviderInCooldownDefault(provider, connectionId string, settings *ResilienceSettings) bool {
	return DefaultTracker().IsProviderInCooldown(provider, connectionId, settings)
}

// GetRemainingCooldownMsDefault gets remaining cooldown using the default tracker.
func GetRemainingCooldownMsDefault(provider, connectionId string, settings *ResilienceSettings) int64 {
	return DefaultTracker().GetRemainingCooldownMs(provider, connectionId, settings)
}

// RecordProviderSuccessDefault records success using the default tracker.
func RecordProviderSuccessDefault(provider, connectionId string) {
	DefaultTracker().RecordProviderSuccess(provider, connectionId)
}

// ClearCooldownStateDefault clears state using the default tracker.
func ClearCooldownStateDefault() {
	DefaultTracker().ClearCooldownState()
}

// GetCooldownEntryCountDefault returns entry count using the default tracker.
func GetCooldownEntryCountDefault() int {
	return DefaultTracker().GetCooldownEntryCount()
}
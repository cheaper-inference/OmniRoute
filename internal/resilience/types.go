// Package resilience provides concurrency control, circuit breaking, rate limiting,
// request deduplication, and authentication utilities for the OmniRoute gateway.
package resilience

import (
	"context"
	"database/sql"
)

// FailureKind represents the classification of a 429 response.
type FailureKind string

const (
	FailureKindRateLimit      FailureKind = "rate_limit"
	FailureKindQuotaExhausted FailureKind = "quota_exhausted"
	FailureKindTransient      FailureKind = "transient"
)

// CircuitState represents the state of a circuit breaker.
type CircuitState string

const (
	StateClosed   CircuitState = "CLOSED"
	StateDegraded CircuitState = "DEGRADED"
	StateOpen     CircuitState = "OPEN"
	StateHalfOpen CircuitState = "HALF_OPEN"
)

// CircuitBreakerResultOutcome represents the outcome of a circuit breaker execution.
type CircuitBreakerResultOutcome string

const (
	OutcomeSuccess CircuitBreakerResultOutcome = "success"
	OutcomeFailure CircuitBreakerResultOutcome = "failure"
	OutcomeIgnore  CircuitBreakerResultOutcome = "ignore"
)

// LockoutScope represents the scope of a lockout.
type LockoutScope string

const (
	LockoutScopeExact       LockoutScope = "exact"
	LockoutScopeQuotaFamily LockoutScope = "quota_family"
)

// RateLimitReason represents the reason for rate limiting.
type RateLimitReason string

const (
	RateLimitReasonUnknown              RateLimitReason = "unknown"
	RateLimitReasonRateLimitExceeded    RateLimitReason = "rate_limit_exceeded"
	RateLimitReasonQuotaExhausted       RateLimitReason = "quota_exhausted"
	RateLimitReasonDailyQuotaExhausted  RateLimitReason = "daily_quota_exhausted"
	RateLimitReasonCreditsExhausted     RateLimitReason = "credits_exhausted"
	RateLimitReasonTransient            RateLimitReason = "transient"
)

// ProviderProfile holds provider resilience configuration.
type ProviderProfile struct {
	BaseCooldownMs              int64
	UseUpstreamRetryHints       bool
	UseUpstream429BreakerHints  bool
	MaxCooldownMs               int64
	MaxBackoffSteps             int
	FailureThreshold            int
	ResetTimeoutMs              int64
	TransientCooldown           int64
	RateLimitCooldown           int64
	MaxBackoffLevel             int
	CircuitBreakerThreshold     int
	CircuitBreakerReset         int64
	DegradationThreshold        int
	ProviderFailureThreshold    int
	ProviderFailureWindowMs     int64
	MaxBackoffMultiplier        int
	BackoffEscalationCount      int
	ProviderCooldownMs          int64
	RetryAfterHeaderMaxMs       int64
}

// CircuitBreakerOptions holds configuration for a circuit breaker.
type CircuitBreakerOptions struct {
	FailureThreshold       int
	ResetTimeout           int64
	HalfOpenRequests       int
	OnStateChange          func(name string, oldState, newState CircuitState)
	IsFailure              func(error) bool
	CooldownByKind         map[FailureKind]int64
	ClassifyError          func(error) (FailureKind, bool)
	KindThresholds         map[FailureKind]KindThresholdConfig
	DegradationThreshold   int
	MaxBackoffMultiplier   int
	BackoffEscalationCount int
}

// KindThresholdConfig holds per-kind threshold configuration.
type KindThresholdConfig struct {
	Threshold     int
	Cooldown      int64
	ImmediateOpen bool
}

// TransitionRecord records a state transition.
type TransitionRecord struct {
	From         CircuitState
	To           CircuitState
	Timestamp    int64
	FailureCount int
	Reason       string
}

// CircuitBreakerStatus represents the current status of a circuit breaker.
type CircuitBreakerStatus struct {
	Name                   string
	State                  CircuitState
	FailureCount           int
	LastFailureTime        int64
	RetryAfterMs           int64
	LastFailureKind        FailureKind
	OpenCycleCount         int
	KindFailureCounts      map[FailureKind]int
	DegradationThreshold   int
	EffectiveResetTimeout  int64
	TransitionHistory      []TransitionRecord
}

// CircuitBreakerOpenError is returned when the circuit breaker is open.
type CircuitBreakerOpenError struct {
	CircuitName  string
	RetryAfterMs int64
	Message      string
}

func (e *CircuitBreakerOpenError) Error() string {
	if e.Message != "" {
		return e.Message
	}
	return `Circuit breaker "` + e.CircuitName + `" is OPEN. Try again later.`
}

// CircuitBreakerExecuteOptions holds options for Execute.
type CircuitBreakerExecuteOptions[T any] struct {
	ClassifyResult      func(T) CircuitBreakerResultOutcome
	ClassifyProbeResult func(T) CircuitBreakerResultOutcome
	OnProbeAcquired     func()
}

// ResilienceSettings holds the resilience configuration.
type ResilienceSettings struct {
	ProviderCooldown ProviderCooldownSettings
}

type ProviderCooldownSettings struct {
	MinRetryCooldownMs int64
	MaxRetryCooldownMs int64
}

// ModelLockoutEntry represents a model lockout entry.
type ModelLockoutEntry struct {
	Reason        string
	Until         int64
	LockedAt      int64
	FailureCount  int
	LastFailureAt int64
	ResetAfterMs  int64
	LastError     string
	ErrorCode     int
}

// ModelFailureState tracks failure state for a model.
type ModelFailureState struct {
	FailureCount   int
	LastFailureAt  int64
	ResetAfterMs   int64
	LastCooldownMs int64
}

// ModelLockoutInfo represents lockout info for dashboard/debugging.
type ModelLockoutInfo struct {
	Provider       string
	ConnectionId   string
	Model          string
	Reason         string
	RemainingMs    int64
	FailureCount   int
	LockedAt       string
	Until          int64
	Scope          LockoutScope
}

// CooldownEntry represents a cooldown entry for a provider or connection.
type CooldownEntry struct {
	LastFailureAt     int64
	FailureCount      int
	RetentionMs       int64
	FailureTimestamps []int64 // Only for provider-level entries (no connectionId)
}

// DB interface for persistence
type DB interface {
	ExecContext(ctx context.Context, query string, args ...any) (sql.Result, error)
	QueryRowContext(ctx context.Context, query string, args ...any) *sql.Row
}
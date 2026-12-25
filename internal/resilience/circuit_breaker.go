// Package resilience provides concurrency control, circuit breaking, rate limiting,
// request deduplication, and authentication utilities for the OmniRoute gateway.
package resilience

import (
	"cmp"
	"context"
	"database/sql"
	"encoding/json"
	"errors"
	"fmt"
	"log/slog"
	"maps"
	"math"
	"slices"
	"strings"
	"sync"
	"time"

	_ "modernc.org/sqlite"
)

// CircuitBreaker implements the circuit breaker pattern.
type CircuitBreaker struct {
	name                    string
	failureThreshold        int
	resetTimeout            int64
	halfOpenRequests        int
	onStateChange           func(name string, oldState, newState CircuitState)
	isFailure               func(error) bool
	state                   CircuitState
	failureCount            int
	successCount            int
	halfOpenSuccesses       int
	lastFailureTime         int64
	halfOpenAllowed         int
	halfOpenProbeStartedAt  int64
	halfOpenProbeGeneration int
	cooldownByKind          map[FailureKind]int64
	classifyError           func(error) (FailureKind, bool)
	lastFailureKind         FailureKind
	kindThresholds          map[FailureKind]KindThresholdConfig
	degradationThreshold    int
	maxBackoffMultiplier    int
	backoffEscalationCount  int

	kindFailureCounts    map[FailureKind]int
	openCycleCount       int
	transitionHistory    []TransitionRecord
	maxTransitionHistory int
	lastPersisted        string
	persistSeq           uint64
	lastPersistedSeq     uint64
	persistMu            sync.Mutex
	db                   *sql.DB
	persistEnabled       bool
	mu                   sync.RWMutex
}

type cbPersistSnapshot struct {
	seq             uint64
	state           CircuitState
	failureCount    int
	lastFailureTime int64
	optionsJSON     string
	recordJSON      string
}

type cbStateChange struct {
	fn       func(name string, oldState, newState CircuitState)
	name     string
	oldState CircuitState
	newState CircuitState
}

// NewCircuitBreaker creates a new circuit breaker.
func NewCircuitBreaker(name string, options CircuitBreakerOptions, db *sql.DB) *CircuitBreaker {
	cb := &CircuitBreaker{
		name:                    name,
		failureThreshold:        options.FailureThreshold,
		resetTimeout:            options.ResetTimeout,
		halfOpenRequests:        options.HalfOpenRequests,
		onStateChange:           options.OnStateChange,
		isFailure:               options.IsFailure,
		state:                   StateClosed,
		failureCount:            0,
		successCount:            0,
		lastFailureTime:         0,
		halfOpenAllowed:         0,
		halfOpenProbeStartedAt:  0,
		halfOpenProbeGeneration: 0,
		cooldownByKind:          options.CooldownByKind,
		classifyError:           options.ClassifyError,
		lastFailureKind:         "",
		kindThresholds:          options.KindThresholds,
		degradationThreshold:    options.DegradationThreshold,
		maxBackoffMultiplier:    options.MaxBackoffMultiplier,
		backoffEscalationCount:  options.BackoffEscalationCount,
		kindFailureCounts:       make(map[FailureKind]int),
		openCycleCount:          0,
		transitionHistory:       make([]TransitionRecord, 0, 20),
		maxTransitionHistory:    20,
		db:                      db,
		persistEnabled:          db != nil,
	}

	// Set defaults
	if cb.failureThreshold == 0 {
		cb.failureThreshold = 5
	}
	if cb.resetTimeout == 0 {
		cb.resetTimeout = 30000
	}
	if cb.halfOpenRequests == 0 {
		cb.halfOpenRequests = 1
	}
	if cb.isFailure == nil {
		cb.isFailure = func(error) bool { return true }
	}
	if cb.degradationThreshold == 0 {
		cb.degradationThreshold = (cb.failureThreshold * 60) / 100
	}
	if cb.maxBackoffMultiplier == 0 {
		cb.maxBackoffMultiplier = 16
	}
	if cb.backoffEscalationCount == 0 {
		cb.backoffEscalationCount = 3
	}

	cb.restoreFromDB()
	return cb
}

// restoreFromDB restores circuit breaker state from database.
func (cb *CircuitBreaker) restoreFromDB() {
	if !cb.persistEnabled {
		return
	}

	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()

	query := `SELECT state, failure_count, last_failure_time, options FROM domain_circuit_breakers WHERE name = ?`
	row := cb.db.QueryRowContext(ctx, query, cb.name)

	var stateStr string
	var failureCount int
	var lastFailureTime int64
	var optionsJSON string

	err := row.Scan(&stateStr, &failureCount, &lastFailureTime, &optionsJSON)
	if err != nil {
		if !errors.Is(err, sql.ErrNoRows) {
			slog.Warn("circuit breaker: failed to restore state", "name", cb.name, "error", err)
		}
		return
	}

	// Parse state
	switch CircuitState(stateStr) {
	case StateClosed, StateDegraded, StateOpen, StateHalfOpen:
		cb.state = CircuitState(stateStr)
	}

	cb.failureCount = failureCount
	cb.lastFailureTime = lastFailureTime

	// Parse options
	var options map[string]any
	if err := json.Unmarshal([]byte(optionsJSON), &options); err == nil {
		if lfk, ok := options["lastFailureKind"].(string); ok {
			switch FailureKind(lfk) {
			case FailureKindRateLimit, FailureKindQuotaExhausted, FailureKindTransient:
				cb.lastFailureKind = FailureKind(lfk)
			}
		}
		if occ, ok := options["openCycleCount"].(float64); ok {
			cb.openCycleCount = int(occ)
		}
		if kfc, ok := options["kindFailureCounts"].(map[string]any); ok {
			for k, v := range kfc {
				if f, ok := v.(float64); ok {
					cb.kindFailureCounts[FailureKind(k)] = int(f)
				}
			}
		}
	}

	if cb.state == StateHalfOpen {
		cb.halfOpenAllowed = cb.halfOpenRequests
	}
}

// preparePersistSnapshotLocked builds an immutable persistence snapshot if state changed (must hold cb.mu.Lock()).
func (cb *CircuitBreaker) preparePersistSnapshotLocked() (cbPersistSnapshot, bool) {
	if !cb.persistEnabled || cb.db == nil {
		return cbPersistSnapshot{}, false
	}

	options := map[string]any{
		"failureThreshold":  cb.failureThreshold,
		"resetTimeout":      cb.resetTimeout,
		"halfOpenRequests":  cb.halfOpenRequests,
		"lastFailureKind":   cb.lastFailureKind,
		"openCycleCount":    cb.openCycleCount,
		"kindFailureCounts": cb.kindFailureCounts,
	}

	optionsJSON, err := json.Marshal(options)
	if err != nil {
		return cbPersistSnapshot{}, false
	}

	record := map[string]any{
		"state":           cb.state,
		"failureCount":    cb.failureCount,
		"lastFailureTime": cb.lastFailureTime,
		"options":         options,
	}

	recordJSON, err := json.Marshal(record)
	if err != nil {
		return cbPersistSnapshot{}, false
	}

	recordStr := string(recordJSON)
	if recordStr == cb.lastPersisted {
		return cbPersistSnapshot{}, false
	}

	cb.persistSeq++
	cb.lastPersisted = recordStr
	return cbPersistSnapshot{
		seq:             cb.persistSeq,
		state:           cb.state,
		failureCount:    cb.failureCount,
		lastFailureTime: cb.lastFailureTime,
		optionsJSON:     string(optionsJSON),
		recordJSON:      recordStr,
	}, true
}

// persistSnapshot writes a circuit breaker snapshot to SQLite strictly outside cb.mu.
func (cb *CircuitBreaker) persistSnapshot(snap cbPersistSnapshot) {
	if !cb.persistEnabled || cb.db == nil {
		return
	}

	cb.persistMu.Lock()
	defer cb.persistMu.Unlock()

	if snap.seq <= cb.lastPersistedSeq {
		return
	}

	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()

	const query = `
		INSERT INTO domain_circuit_breakers (name, state, failure_count, last_failure_time, options)
		VALUES (?, ?, ?, ?, ?)
		ON CONFLICT(name) DO UPDATE SET
			state = excluded.state,
			failure_count = excluded.failure_count,
			last_failure_time = excluded.last_failure_time,
			options = excluded.options
	`
	_, err := cb.db.ExecContext(ctx, query, cb.name, string(snap.state), snap.failureCount, snap.lastFailureTime, snap.optionsJSON)
	if err != nil {
		cb.mu.Lock()
		if cb.persistSeq == snap.seq {
			cb.lastPersisted = ""
		}
		cb.mu.Unlock()
		slog.Warn("circuit breaker: failed to persist state", "name", cb.name, "error", err)
		return
	}
	cb.lastPersistedSeq = snap.seq
}

// Execute runs a function with circuit breaker protection.
func (cb *CircuitBreaker) Execute(ctx context.Context, fn func() (any, error), options *CircuitBreakerExecuteOptions[any]) (any, error) {
	cb.refreshOpenState()

	cb.mu.RLock()
	state := cb.state
	halfOpenAllowed := cb.halfOpenAllowed
	isFailure := cb.isFailure
	classifyError := cb.classifyError
	var retryAfterMs int64
	if state == StateOpen || (state == StateHalfOpen && halfOpenAllowed <= 0) {
		retryAfterMs = cb.getRetryAfterMsLocked()
	}
	cb.mu.RUnlock()

	if state == StateOpen {
		return nil, &CircuitBreakerOpenError{
			CircuitName:  cb.name,
			RetryAfterMs: retryAfterMs,
			Message:      fmt.Sprintf(`Circuit breaker "%s" is OPEN. Try again later.`, cb.name),
		}
	}

	if state == StateHalfOpen && halfOpenAllowed <= 0 {
		return nil, &CircuitBreakerOpenError{
			CircuitName:  cb.name,
			RetryAfterMs: retryAfterMs,
			Message:      fmt.Sprintf(`Circuit breaker "%s" is HALF_OPEN, no more probe requests allowed.`, cb.name),
		}
	}

	var halfOpenProbeGeneration int
	isProbe := false

	if state == StateHalfOpen {
		cb.mu.Lock()
		if cb.state == StateOpen {
			retryAfter := cb.getRetryAfterMsLocked()
			cb.mu.Unlock()
			return nil, &CircuitBreakerOpenError{
				CircuitName:  cb.name,
				RetryAfterMs: retryAfter,
				Message:      fmt.Sprintf(`Circuit breaker "%s" is OPEN. Try again later.`, cb.name),
			}
		}
		if cb.state == StateHalfOpen {
			if cb.halfOpenAllowed <= 0 {
				retryAfter := cb.getRetryAfterMsLocked()
				cb.mu.Unlock()
				return nil, &CircuitBreakerOpenError{
					CircuitName:  cb.name,
					RetryAfterMs: retryAfter,
					Message:      fmt.Sprintf(`Circuit breaker "%s" is HALF_OPEN, no more probe requests allowed.`, cb.name),
				}
			}
			isProbe = true
			halfOpenProbeGeneration = cb.halfOpenProbeGeneration
			cb.halfOpenAllowed--
			cb.halfOpenProbeStartedAt = time.Now().UnixMilli()
		}
		cb.mu.Unlock()
	}

	if isProbe && options != nil && options.OnProbeAcquired != nil {
		options.OnProbeAcquired()
	}

	result, err := fn()

	if err != nil {
		if isFailure != nil && isFailure(err) {
			kind := FailureKind("")
			hasKind := false
			if classifyError != nil {
				kind, hasKind = classifyError(err)
			}
			cb.onFailureWithProbe(kind, hasKind, halfOpenProbeGeneration, isProbe)
		}
		return result, err
	}

	// Record resolved result
	if isProbe {
		if options != nil && options.ClassifyProbeResult != nil {
			outcome := options.ClassifyProbeResult(result)
			cb.recordResolvedResultWithProbe(outcome, halfOpenProbeGeneration, true)
		} else if options != nil && options.ClassifyResult != nil {
			outcome := options.ClassifyResult(result)
			cb.recordResolvedResultWithProbe(outcome, halfOpenProbeGeneration, true)
		} else {
			cb.onSuccessWithProbe(halfOpenProbeGeneration, true)
		}
	} else {
		if options != nil && options.ClassifyResult != nil {
			outcome := options.ClassifyResult(result)
			cb.recordResolvedResultWithProbe(outcome, 0, false)
		} else {
			cb.onSuccessWithProbe(0, false)
		}
	}

	return result, err
}

// CanExecute checks if a request can execute (circuit is not open).
func (cb *CircuitBreaker) CanExecute() bool {
	cb.refreshOpenState()

	cb.mu.RLock()
	defer cb.mu.RUnlock()

	switch cb.state {
	case StateClosed, StateDegraded:
		return true
	case StateOpen:
		return false
	case StateHalfOpen:
		return cb.halfOpenAllowed > 0
	}
	return false
}

// GetStatus returns the current status of the circuit breaker.
func (cb *CircuitBreaker) GetStatus() CircuitBreakerStatus {
	cb.refreshOpenState()

	cb.mu.RLock()
	defer cb.mu.RUnlock()

	kindFailureCounts := make(map[FailureKind]int)
	maps.Copy(kindFailureCounts, cb.kindFailureCounts)

	transitionHistory := make([]TransitionRecord, len(cb.transitionHistory))
	copy(transitionHistory, cb.transitionHistory)

	return CircuitBreakerStatus{
		Name:                  cb.name,
		State:                 cb.state,
		FailureCount:          cb.failureCount,
		LastFailureTime:       cb.lastFailureTime,
		RetryAfterMs:          cb.getRetryAfterMsLocked(),
		LastFailureKind:       cb.lastFailureKind,
		OpenCycleCount:        cb.openCycleCount,
		KindFailureCounts:     kindFailureCounts,
		DegradationThreshold:  cb.degradationThreshold,
		EffectiveResetTimeout: cb.effectiveResetTimeoutLocked(),
		TransitionHistory:     transitionHistory,
	}
}

// GetRetryAfterMs returns the milliseconds until the circuit can be retried.
func (cb *CircuitBreaker) GetRetryAfterMs() int64 {
	cb.refreshOpenState()
	cb.mu.RLock()
	defer cb.mu.RUnlock()
	return cb.getRetryAfterMsLocked()
}

// CloseDegraded closes a DEGRADED breaker.
func (cb *CircuitBreaker) CloseDegraded(reason string) bool {
	cb.mu.Lock()
	if cb.state != StateDegraded {
		cb.mu.Unlock()
		return false
	}

	change, hasChange := cb.transitionLocked(StateClosed, reason)
	cb.failureCount = 0
	cb.lastFailureKind = ""
	cb.kindFailureCounts = make(map[FailureKind]int)
	snap, shouldPersist := cb.preparePersistSnapshotLocked()
	cb.mu.Unlock()

	if hasChange {
		change.fn(change.name, change.oldState, change.newState)
	}
	if shouldPersist {
		cb.persistSnapshot(snap)
	}
	return true
}

// Reset manually resets the circuit breaker.
func (cb *CircuitBreaker) Reset() {
	cb.mu.Lock()
	change, hasChange := cb.transitionLocked(StateClosed, "manual-reset")
	cb.failureCount = 0
	cb.successCount = 0
	cb.lastFailureTime = 0
	cb.lastFailureKind = ""
	cb.openCycleCount = 0
	cb.kindFailureCounts = make(map[FailureKind]int)
	snap, shouldPersist := cb.preparePersistSnapshotLocked()
	cb.mu.Unlock()

	if hasChange {
		change.fn(change.name, change.oldState, change.newState)
	}
	if shouldPersist {
		cb.persistSnapshot(snap)
	}
}

func escalatedBackoffTimeout(base int64, openCycles, escalationCount, maxMult int) int64 {
	if base <= 0 || openCycles <= escalationCount || maxMult <= 1 {
		return base
	}
	maxM := int64(maxMult)
	shift := openCycles - escalationCount
	// Cap exponent before shifting to prevent int64 overflow at high openCycleCount.
	var factor int64 = 1
	for range shift {
		if factor >= maxM {
			factor = maxM
			break
		}
		factor *= 2
	}
	if factor > maxM {
		factor = maxM
	}
	if base > math.MaxInt64/factor {
		return math.MaxInt64
	}
	return base * factor
}

// effectiveResetTimeoutLocked returns the effective reset timeout with backoff escalation.
func (cb *CircuitBreaker) effectiveResetTimeoutLocked() int64 {
	return escalatedBackoffTimeout(cb.resetTimeout, cb.openCycleCount, cb.backoffEscalationCount, cb.maxBackoffMultiplier)
}

// kindCooldownOverrideLocked returns the cooldown override for the last failure kind.
func (cb *CircuitBreaker) kindCooldownOverrideLocked() int64 {
	if cb.lastFailureKind == "" {
		return -1
	}
	if override, ok := cb.cooldownByKind[cb.lastFailureKind]; ok {
		if override >= 0 {
			return override
		}
	}
	return -1
}

// effectiveCooldownLocked returns the effective cooldown.
func (cb *CircuitBreaker) effectiveCooldownLocked() int64 {
	baseTimeout := cb.effectiveResetTimeoutLocked()
	override := cb.kindCooldownOverrideLocked()
	if override != -1 {
		return escalatedBackoffTimeout(override, cb.openCycleCount, cb.backoffEscalationCount, cb.maxBackoffMultiplier)
	}
	return baseTimeout
}

// timeUntilResetLocked returns milliseconds until reset.
func (cb *CircuitBreaker) timeUntilResetLocked() int64 {
	if cb.state == StateHalfOpen && cb.halfOpenProbeStartedAt != 0 {
		elapsed := time.Now().UnixMilli() - cb.halfOpenProbeStartedAt
		remaining := cb.resetTimeout - elapsed
		if remaining > 0 {
			return remaining
		}
		return 0
	}
	if cb.lastFailureTime == 0 {
		return 0
	}
	cooldown := cb.effectiveCooldownLocked()
	elapsed := time.Now().UnixMilli() - cb.lastFailureTime
	remaining := cooldown - elapsed
	if remaining > 0 {
		return remaining
	}
	return 0
}

// getRetryAfterMsLocked returns retry-after milliseconds (must hold read lock).
func (cb *CircuitBreaker) getRetryAfterMsLocked() int64 {
	if cb.state == StateClosed || cb.state == StateDegraded {
		return 0
	}
	return cb.timeUntilResetLocked()
}

// shouldAttemptResetLocked checks if OPEN state should transition to HALF_OPEN.
func (cb *CircuitBreaker) shouldAttemptResetLocked() bool {
	if cb.lastFailureTime == 0 {
		return true
	}
	cooldown := cb.effectiveCooldownLocked()
	return time.Now().UnixMilli()-cb.lastFailureTime >= cooldown
}

// decayStaleDegradationLocked decays DEGRADED state if no recent failures.
func (cb *CircuitBreaker) decayStaleDegradationLocked() (cbStateChange, bool, bool) {
	if cb.state != StateDegraded {
		return cbStateChange{}, false, false
	}
	cooldown := cb.kindCooldownOverrideLocked()
	if cooldown == -1 {
		cooldown = cb.resetTimeout
	}
	quietWindowMs := cooldown * int64(max(1, cb.maxBackoffMultiplier))
	if cb.lastFailureTime == 0 || time.Now().UnixMilli()-cb.lastFailureTime >= quietWindowMs {
		change, hasChange := cb.transitionLocked(StateClosed, "failure-decay")
		cb.failureCount = 0
		cb.lastFailureKind = ""
		cb.kindFailureCounts = make(map[FailureKind]int)
		return change, hasChange, true
	}
	return cbStateChange{}, false, false
}

// refreshOpenState refreshes the OPEN state (lazy recovery).
func (cb *CircuitBreaker) refreshOpenState() {
	cb.mu.RLock()
	isClosed := cb.state == StateClosed
	cb.mu.RUnlock()
	if isClosed {
		return
	}

	cb.mu.Lock()
	if cb.state == StateClosed {
		cb.mu.Unlock()
		return
	}

	var changes [2]cbStateChange
	nChanges := 0

	change, hasChange, decayed := cb.decayStaleDegradationLocked()
	if hasChange {
		changes[nChanges] = change
		nChanges++
	}

	transitionedHalfOpen := false
	if cb.state == StateOpen && cb.shouldAttemptResetLocked() {
		if ch, ok := cb.transitionLocked(StateHalfOpen, "timeout-elapsed"); ok {
			changes[nChanges] = ch
			nChanges++
		}
		transitionedHalfOpen = true
	} else if cb.state == StateHalfOpen && cb.halfOpenAllowed <= 0 && cb.halfOpenProbeStartedAt != 0 {
		elapsed := time.Now().UnixMilli() - cb.halfOpenProbeStartedAt
		if elapsed >= cb.resetTimeout {
			cb.halfOpenAllowed = cb.halfOpenRequests
			cb.halfOpenSuccesses = 0
			cb.halfOpenProbeStartedAt = 0
			cb.halfOpenProbeGeneration++
		}
	}

	var snap cbPersistSnapshot
	var shouldPersist bool
	if transitionedHalfOpen || decayed {
		snap, shouldPersist = cb.preparePersistSnapshotLocked()
	}
	cb.mu.Unlock()

	for i := 0; i < nChanges; i++ {
		changes[i].fn(changes[i].name, changes[i].oldState, changes[i].newState)
	}
	if shouldPersist {
		cb.persistSnapshot(snap)
	}
}

// onSuccess handles a successful request.
func (cb *CircuitBreaker) onSuccess() {
	cb.onSuccessWithProbe(0, false)
}

func (cb *CircuitBreaker) onSuccessWithProbe(probeGen int, isProbe bool) {
	if !isProbe {
		cb.mu.RLock()
		isCleanClosed := cb.state == StateClosed && cb.failureCount == 0 && len(cb.kindFailureCounts) == 0
		cb.mu.RUnlock()
		if isCleanClosed {
			return
		}
	}

	cb.mu.Lock()
	if isProbe && probeGen != cb.halfOpenProbeGeneration {
		cb.mu.Unlock()
		return
	}
	if cb.state == StateClosed && cb.failureCount == 0 && len(cb.kindFailureCounts) == 0 {
		cb.mu.Unlock()
		return
	}

	var change cbStateChange
	var hasChange bool

	switch cb.state {
	case StateOpen:
		change, hasChange = cb.transitionLocked(StateClosed, "success-recovery")
		cb.failureCount = 0
		cb.successCount = 0
		cb.lastFailureTime = 0
		cb.lastFailureKind = ""
		cb.openCycleCount = 0
		cb.kindFailureCounts = make(map[FailureKind]int)
	case StateHalfOpen:
		cb.successCount++
		cb.halfOpenSuccesses++
		if cb.halfOpenSuccesses >= cb.halfOpenRequests {
			change, hasChange = cb.transitionLocked(StateClosed, "probe-success")
			cb.failureCount = 0
			cb.lastFailureKind = ""
			cb.openCycleCount = 0
			cb.kindFailureCounts = make(map[FailureKind]int)
		}
	default: // CLOSED or DEGRADED
		if cb.failureCount > 0 {
			cb.failureCount--
		}
		if cb.state == StateClosed && cb.failureCount == 0 && len(cb.kindFailureCounts) > 0 {
			clear(cb.kindFailureCounts)
		}
		if cb.state == StateDegraded && cb.failureCount <= cb.degradationThreshold {
			change, hasChange = cb.transitionLocked(StateClosed, "recovery")
			if cb.failureCount == 0 && len(cb.kindFailureCounts) > 0 {
				clear(cb.kindFailureCounts)
			}
		}
	}

	snap, shouldPersist := cb.preparePersistSnapshotLocked()
	cb.mu.Unlock()

	if hasChange {
		change.fn(change.name, change.oldState, change.newState)
	}
	if shouldPersist {
		cb.persistSnapshot(snap)
	}
}

// onFailure handles a failed request.
func (cb *CircuitBreaker) onFailure(kind FailureKind, hasKind bool) {
	cb.onFailureWithProbe(kind, hasKind, 0, false)
}

func (cb *CircuitBreaker) onFailureWithProbe(kind FailureKind, hasKind bool, probeGen int, isProbe bool) {
	cb.mu.Lock()
	if isProbe && probeGen != cb.halfOpenProbeGeneration {
		cb.mu.Unlock()
		return
	}

	var changes [2]cbStateChange
	nChanges := 0

	if change, ok, _ := cb.decayStaleDegradationLocked(); ok {
		changes[nChanges] = change
		nChanges++
	}

	failureKind := FailureKind("")
	if hasKind {
		failureKind = kind
	}

	cb.failureCount++
	cb.lastFailureTime = time.Now().UnixMilli()
	cb.lastFailureKind = failureKind

	if hasKind {
		cb.kindFailureCounts[failureKind]++
	}

	openedByKind := false
	// Check kind-specific thresholds
	if hasKind {
		if config, ok := cb.kindThresholds[failureKind]; ok {
			kindCount := cb.kindFailureCounts[failureKind]

			if config.ImmediateOpen && kindCount >= max(1, config.Threshold) {
				if change, ok := cb.openCircuitLocked(failureKind); ok {
					changes[nChanges] = change
					nChanges++
				}
				openedByKind = true
			} else if kindCount >= max(config.Threshold, cb.failureThreshold) {
				if change, ok := cb.openCircuitLocked(failureKind); ok {
					changes[nChanges] = change
					nChanges++
				}
				openedByKind = true
			}
		}
	}

	if !openedByKind {
		// State transitions
		switch cb.state {
		case StateOpen:
			// Already open, just persist
		case StateHalfOpen:
			cb.openCycleCount++
			if change, ok := cb.transitionLocked(StateOpen, fmt.Sprintf("probe-failed (cycle %d)", cb.openCycleCount)); ok {
				changes[nChanges] = change
				nChanges++
			}
		case StateDegraded:
			if cb.failureCount >= cb.failureThreshold {
				if change, ok := cb.openCircuitLocked(failureKind); ok {
					changes[nChanges] = change
					nChanges++
				}
			}
		default: // CLOSED
			if cb.failureCount >= cb.failureThreshold {
				if change, ok := cb.openCircuitLocked(failureKind); ok {
					changes[nChanges] = change
					nChanges++
				}
			} else if cb.failureCount >= cb.degradationThreshold {
				if change, ok := cb.transitionLocked(StateDegraded, fmt.Sprintf("elevated-failures (%d/%d)", cb.failureCount, cb.failureThreshold)); ok {
					changes[nChanges] = change
					nChanges++
				}
			}
		}
	}

	snap, shouldPersist := cb.preparePersistSnapshotLocked()
	cb.mu.Unlock()

	for i := 0; i < nChanges; i++ {
		changes[i].fn(changes[i].name, changes[i].oldState, changes[i].newState)
	}
	if shouldPersist {
		cb.persistSnapshot(snap)
	}
}

// openCircuitLocked opens the circuit.
func (cb *CircuitBreaker) openCircuitLocked(kind FailureKind) (cbStateChange, bool) {
	reason := ""
	if kind != "" {
		reason = fmt.Sprintf("kind:%s", kind)
	}
	return cb.transitionLocked(StateOpen, reason)
}

// transitionLocked performs a state transition (must hold write lock).
func (cb *CircuitBreaker) transitionLocked(newState CircuitState, reason string) (cbStateChange, bool) {
	oldState := cb.state
	cb.state = newState

	if newState == StateHalfOpen {
		cb.halfOpenAllowed = cb.halfOpenRequests
	}
	cb.halfOpenProbeGeneration++
	cb.halfOpenProbeStartedAt = 0
	cb.halfOpenSuccesses = 0

	cb.transitionHistory = append(cb.transitionHistory, TransitionRecord{
		From:         oldState,
		To:           newState,
		Timestamp:    time.Now().UnixMilli(),
		FailureCount: cb.failureCount,
		Reason:       reason,
	})
	if len(cb.transitionHistory) > cb.maxTransitionHistory {
		cb.transitionHistory = cb.transitionHistory[1:]
	}

	if cb.onStateChange != nil && oldState != newState {
		return cbStateChange{
			fn:       cb.onStateChange,
			name:     cb.name,
			oldState: oldState,
			newState: newState,
		}, true
	}
	return cbStateChange{}, false
}

// recordResolvedResult records the outcome of a resolved result.
func (cb *CircuitBreaker) recordResolvedResult(outcome CircuitBreakerResultOutcome) {
	cb.recordResolvedResultWithProbe(outcome, 0, false)
}

func (cb *CircuitBreaker) recordResolvedResultWithProbe(outcome CircuitBreakerResultOutcome, probeGen int, isProbe bool) {
	switch outcome {
	case OutcomeFailure:
		cb.onFailureWithProbe("", false, probeGen, isProbe)
	case OutcomeSuccess:
		cb.onSuccessWithProbe(probeGen, isProbe)
	case OutcomeIgnore:
		// Do nothing
	}
}

// CircuitBreakerRegistry manages a registry of circuit breakers.
type CircuitBreakerRegistry struct {
	mu               sync.RWMutex
	breakers         map[string]*CircuitBreaker
	maxSize          int
	evictionLowWater int
	db               *sql.DB
}

// Default registry constants
const (
	MaxRegistrySize         = 500
	EvictionLowWaterPct     = 0.9
	RegistryCleanupInterval = 5 * time.Minute
	RegistryIdleTimeout     = 30 * time.Minute
)

var (
	defaultRegistry *CircuitBreakerRegistry
	registryOnce    sync.Once
)

// DefaultRegistry returns the singleton circuit breaker registry.
func DefaultRegistry() *CircuitBreakerRegistry {
	registryOnce.Do(func() {
		defaultRegistry = NewCircuitBreakerRegistry(nil)
	})
	return defaultRegistry
}

// NewCircuitBreakerRegistry creates a new circuit breaker registry.
func NewCircuitBreakerRegistry(db *sql.DB) *CircuitBreakerRegistry {
	r := &CircuitBreakerRegistry{
		breakers:         make(map[string]*CircuitBreaker),
		maxSize:          MaxRegistrySize,
		evictionLowWater: int(float64(MaxRegistrySize) * EvictionLowWaterPct),
		db:               db,
	}
	return r
}

type registryNamedBreaker struct {
	name string
	cb   *CircuitBreaker
}

func hasCircuitBreakerOptionOverrides(options CircuitBreakerOptions) bool {
	return options.FailureThreshold != 0 || options.ResetTimeout != 0 || options.HalfOpenRequests != 0 ||
		options.OnStateChange != nil || options.IsFailure != nil || options.CooldownByKind != nil ||
		options.ClassifyError != nil || options.KindThresholds != nil || options.DegradationThreshold != 0 ||
		options.MaxBackoffMultiplier != 0 || options.BackoffEscalationCount != 0
}

// GetOrCreate gets an existing circuit breaker or creates a new one.
func (r *CircuitBreakerRegistry) GetOrCreate(name string, options CircuitBreakerOptions) *CircuitBreaker {
	r.mu.RLock()
	if cb, ok := r.breakers[name]; ok {
		r.mu.RUnlock()
		if hasCircuitBreakerOptionOverrides(options) {
			cb.updateOptions(options)
		}
		return cb
	}
	r.mu.RUnlock()

	// Restore from DB outside r.mu so SQLite I/O never runs under registry lock.
	newCB := NewCircuitBreaker(name, options, r.db)

	type evictionCandidate struct {
		name            string
		cb              *CircuitBreaker
		lastFailureTime int64
	}

	var candidates []evictionCandidate
	r.mu.RLock()
	if cb, ok := r.breakers[name]; ok {
		r.mu.RUnlock()
		if hasCircuitBreakerOptionOverrides(options) {
			cb.updateOptions(options)
		}
		return cb
	}
	var snapshot []registryNamedBreaker
	if len(r.breakers) >= r.maxSize {
		snapshot = make([]registryNamedBreaker, 0, len(r.breakers))
		for k, v := range r.breakers {
			snapshot = append(snapshot, registryNamedBreaker{name: k, cb: v})
		}
	}
	r.mu.RUnlock()

	if len(snapshot) > 0 {
		candidates = make([]evictionCandidate, 0, len(snapshot))
		for _, item := range snapshot {
			status := item.cb.GetStatus()
			if status.State == StateClosed && status.FailureCount == 0 {
				candidates = append(candidates, evictionCandidate{
					name:            item.name,
					cb:              item.cb,
					lastFailureTime: status.LastFailureTime,
				})
			}
		}
		slices.SortFunc(candidates, func(a, b evictionCandidate) int {
			return cmp.Compare(a.lastFailureTime, b.lastFailureTime)
		})
	}

	var evictedNames []string
	r.mu.Lock()
	if cb, ok := r.breakers[name]; ok {
		r.mu.Unlock()
		if hasCircuitBreakerOptionOverrides(options) {
			cb.updateOptions(options)
		}
		return cb
	}

	if len(r.breakers) >= r.maxSize && len(candidates) > 0 {
		target := len(r.breakers) - r.evictionLowWater + 1
		for _, c := range candidates {
			if len(evictedNames) >= target {
				break
			}
			if r.breakers[c.name] == c.cb {
				delete(r.breakers, c.name)
				evictedNames = append(evictedNames, c.name)
			}
		}
	}

	r.breakers[name] = newCB
	db := r.db
	r.mu.Unlock()

	if db != nil && len(evictedNames) > 0 {
		for _, evictedName := range evictedNames {
			ctx, cancel := context.WithTimeout(context.Background(), 2*time.Second)
			if _, err := db.ExecContext(ctx, `DELETE FROM domain_circuit_breakers WHERE name = ?`, evictedName); err != nil {
				slog.Warn("circuit breaker registry: failed to delete evicted breaker", "name", evictedName, "error", err)
			}
			cancel()
		}
	}

	return newCB
}

// Get gets a circuit breaker by name (returns nil if not found).
func (r *CircuitBreakerRegistry) Get(name string) *CircuitBreaker {
	r.mu.RLock()
	defer r.mu.RUnlock()
	return r.breakers[name]
}

// updateOptions updates circuit breaker options.
func (cb *CircuitBreaker) updateOptions(options CircuitBreakerOptions) {
	cb.mu.Lock()

	if options.FailureThreshold != 0 {
		cb.failureThreshold = options.FailureThreshold
	}
	if options.ResetTimeout != 0 {
		cb.resetTimeout = options.ResetTimeout
	}
	if options.HalfOpenRequests != 0 {
		cb.halfOpenRequests = options.HalfOpenRequests
		if cb.state == StateHalfOpen {
			cb.halfOpenAllowed = min(cb.halfOpenAllowed, cb.halfOpenRequests)
		}
	}
	if options.OnStateChange != nil {
		cb.onStateChange = options.OnStateChange
	}
	if options.IsFailure != nil {
		cb.isFailure = options.IsFailure
	}
	if options.CooldownByKind != nil {
		if cb.cooldownByKind == nil {
			cb.cooldownByKind = make(map[FailureKind]int64, len(options.CooldownByKind))
		}
		maps.Copy(cb.cooldownByKind, options.CooldownByKind)
	}
	if options.ClassifyError != nil {
		cb.classifyError = options.ClassifyError
	}
	if options.KindThresholds != nil {
		if cb.kindThresholds == nil {
			cb.kindThresholds = make(map[FailureKind]KindThresholdConfig, len(options.KindThresholds))
		}
		maps.Copy(cb.kindThresholds, options.KindThresholds)
	}
	if options.DegradationThreshold != 0 {
		cb.degradationThreshold = options.DegradationThreshold
	}
	if options.MaxBackoffMultiplier != 0 {
		cb.maxBackoffMultiplier = options.MaxBackoffMultiplier
	}
	if options.BackoffEscalationCount != 0 {
		cb.backoffEscalationCount = options.BackoffEscalationCount
	}
	snap, shouldPersist := cb.preparePersistSnapshotLocked()
	cb.mu.Unlock()

	if shouldPersist {
		cb.persistSnapshot(snap)
	}
}

// GetAllStatuses returns status of all circuit breakers.
func (r *CircuitBreakerRegistry) GetAllStatuses() []CircuitBreakerStatus {
	r.mu.RLock()
	breakers := make([]*CircuitBreaker, 0, len(r.breakers))
	for _, cb := range r.breakers {
		breakers = append(breakers, cb)
	}
	r.mu.RUnlock()

	statuses := make([]CircuitBreakerStatus, 0, len(breakers))
	for _, cb := range breakers {
		statuses = append(statuses, cb.GetStatus())
	}
	return statuses
}

// ResetAll resets all circuit breakers.
func (r *CircuitBreakerRegistry) ResetAll() {
	r.mu.Lock()
	breakers := make([]*CircuitBreaker, 0, len(r.breakers))
	for _, cb := range r.breakers {
		breakers = append(breakers, cb)
	}
	r.breakers = make(map[string]*CircuitBreaker)
	db := r.db
	r.mu.Unlock()

	for _, cb := range breakers {
		cb.Reset()
	}

	if db != nil {
		ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
		defer cancel()
		if _, err := db.ExecContext(ctx, `DELETE FROM domain_circuit_breakers`); err != nil {
			slog.Warn("circuit breaker registry: failed to clear persisted breakers", "error", err)
		}
	}
}

// startCleanup starts the background cleanup goroutine.
// DEPRECATED: Use lazy cleanup instead. Kept for backward compatibility.
func (r *CircuitBreakerRegistry) startCleanup() {
	// No background ticker - cleanup is lazy (on read/write) per Trap 8
	// This is a no-op to maintain API compatibility
}

// cleanupLocked removes idle CLOSED breakers.
// Call this explicitly when you want to trigger cleanup (e.g., on GetOrCreate, GetAllStatuses).
func (r *CircuitBreakerRegistry) cleanupLocked() {
	r.mu.RLock()
	snapshot := make([]registryNamedBreaker, 0, len(r.breakers))
	for name, cb := range r.breakers {
		snapshot = append(snapshot, registryNamedBreaker{name: name, cb: cb})
	}
	r.mu.RUnlock()

	now := time.Now().UnixMilli()
	idleTimeout := RegistryIdleTimeout.Milliseconds()

	var idleCandidates []registryNamedBreaker
	for _, item := range snapshot {
		status := item.cb.GetStatus()
		if status.State == StateClosed && status.FailureCount == 0 {
			if status.LastFailureTime == 0 || now-status.LastFailureTime > idleTimeout {
				idleCandidates = append(idleCandidates, item)
			}
		}
	}

	if len(idleCandidates) == 0 {
		return
	}

	var deletedNames []string
	r.mu.Lock()
	for _, item := range idleCandidates {
		if r.breakers[item.name] == item.cb {
			delete(r.breakers, item.name)
			deletedNames = append(deletedNames, item.name)
		}
	}
	db := r.db
	r.mu.Unlock()

	if db != nil {
		for _, name := range deletedNames {
			ctx, cancel := context.WithTimeout(context.Background(), 2*time.Second)
			if _, err := db.ExecContext(ctx, `DELETE FROM domain_circuit_breakers WHERE name = ?`, name); err != nil {
				slog.Warn("circuit breaker registry: failed to delete idle breaker", "name", name, "error", err)
			}
			cancel()
		}
	}
}

// Stop stops the cleanup goroutine.
// DEPRECATED: No background goroutine to stop. Kept for backward compatibility.
func (r *CircuitBreakerRegistry) Stop() {
	// No-op - no background goroutine to stop
}

// Package-level convenience functions using default registry.

// GetCircuitBreaker gets or creates a circuit breaker from the default registry.
func GetCircuitBreaker(name string, options CircuitBreakerOptions) *CircuitBreaker {
	return DefaultRegistry().GetOrCreate(name, options)
}

// GetAllCircuitBreakerStatuses returns all circuit breaker statuses from default registry.
func GetAllCircuitBreakerStatuses() []CircuitBreakerStatus {
	return DefaultRegistry().GetAllStatuses()
}

// ResetAllCircuitBreakers resets all circuit breakers in default registry.
func ResetAllCircuitBreakers() {
	DefaultRegistry().ResetAll()
}

// IsLocalStreamLifecycleError checks if an error is a local stream lifecycle error.
func IsLocalStreamLifecycleError(err error) bool {
	if err == nil {
		return false
	}
	errStr := err.Error()
	if errStr == "" {
		return false
	}
	// Check for AbortError
	if errors.Is(err, context.Canceled) || errors.Is(err, context.DeadlineExceeded) {
		return true
	}
	// Check error message patterns
	patterns := []string{
		"controller is already closed",
		"request_signal_aborted",
		"client disconnected",
		"operation was aborted",
	}
	for _, pat := range patterns {
		if containsIgnoreCase(errStr, pat) {
			return true
		}
	}
	return false
}

// IsLocalExecutionError checks if an error is a local execution error.
func IsLocalExecutionError(err error) bool {
	if err == nil {
		return false
	}
	errStr := err.Error()
	if errStr == "" {
		return false
	}
	codes := map[string]bool{
		"ENOENT":                            true,
		"EACCES":                            true,
		"EPIPE":                             true,
		"ERR_CHILD_PROCESS_STDIO_MAXBUFFER": true,
	}
	// Check for error code in message
	for code := range codes {
		if containsIgnoreCase(errStr, code) {
			return true
		}
	}
	patterns := []string{
		"spawn.*ENOENT",
		"spawn.*EACCES",
		"spawn.*EPIPE",
		"command not found",
		"is not recognized as an internal or external command",
		"child process exited with code",
		"local host execution error",
	}
	for _, pat := range patterns {
		if matchPattern(errStr, pat) {
			return true
		}
	}
	return false
}

// IsModelCapacityOverloadError checks if an error is a model capacity overload.
func IsModelCapacityOverloadError(err any) bool {
	if err == nil {
		return false
	}
	switch v := err.(type) {
	case int:
		return v == 529
	case error:
		errStr := v.Error()
		if containsIgnoreCase(errStr, "overloaded") {
			return true
		}
		// Check for status 529 in error
		if containsIgnoreCase(errStr, "529") {
			return true
		}
	}
	return false
}

// Helper functions
func containsIgnoreCase(s, substr string) bool {
	return strings.Contains(strings.ToLower(s), strings.ToLower(substr))
}

func matchPattern(s, pattern string) bool {
	// Simple pattern matching for now
	return containsIgnoreCase(s, pattern)
}

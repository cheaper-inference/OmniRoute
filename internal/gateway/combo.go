// Package gateway provides combo routing strategies and account fallback logic.
package gateway

import (
	"cmp"
	"context"
	"errors"
	"fmt"
	"math"
	"math/rand/v2"
	"slices"
	"sync"
	"time"
)

// RoutingStrategy represents the routing strategy for a combo.
type RoutingStrategy string

const (
	// Public routing strategies
	StrategyPriority         RoutingStrategy = "priority"
	StrategyWeighted         RoutingStrategy = "weighted"
	StrategyRoundRobin       RoutingStrategy = "round-robin"
	StrategyContextRelay     RoutingStrategy = "context-relay"
	StrategyFillFirst        RoutingStrategy = "fill-first"
	StrategyP2C              RoutingStrategy = "p2c"
	StrategyRandom           RoutingStrategy = "random"
	StrategyLeastUsed        RoutingStrategy = "least-used"
	StrategyCostOptimized    RoutingStrategy = "cost-optimized"
	StrategyResetAware       RoutingStrategy = "reset-aware"
	StrategyResetWindow      RoutingStrategy = "reset-window"
	StrategyExpiryFirst      RoutingStrategy = "expiry-first"
	StrategyHeadroom         RoutingStrategy = "headroom"
	StrategyQuotaWeighted    RoutingStrategy = "quota-weighted"
	StrategyStrictRandom     RoutingStrategy = "strict-random"
	StrategyAuto             RoutingStrategy = "auto"
	StrategyLKGP             RoutingStrategy = "lkgp"
	StrategyContextOptimized RoutingStrategy = "context-optimized"
	StrategyCacheOptimized   RoutingStrategy = "cache-optimized"
	StrategyFusion           RoutingStrategy = "fusion"
	StrategyPipeline         RoutingStrategy = "pipeline"
	StrategyJEV              RoutingStrategy = "jev"

	// Internal routing strategies (not exposed to users)
	StrategyQuotaShare RoutingStrategy = "quota-share"
)

// AutoRoutingStrategy represents the auto-routing sub-strategy.
type AutoRoutingStrategy string

const (
	AutoStrategyRules    AutoRoutingStrategy = "rules"
	AutoStrategyScore    AutoRoutingStrategy = "score"
	AutoStrategyCost     AutoRoutingStrategy = "cost"
	AutoStrategyEco      AutoRoutingStrategy = "eco"
	AutoStrategyLatency  AutoRoutingStrategy = "latency"
	AutoStrategyFast     AutoRoutingStrategy = "fast"
	AutoStrategySLAAware AutoRoutingStrategy = "sla-aware"
	AutoStrategySLA      AutoRoutingStrategy = "sla"
	AutoStrategyLKGP     AutoRoutingStrategy = "lkgp"
	AutoStrategyNadir    AutoRoutingStrategy = "nadir"
	AutoStrategyDecision AutoRoutingStrategy = "decision"
)

// AccountFallbackStrategy represents the account fallback strategy.
type AccountFallbackStrategy string

const (
	AccountFallbackPriority      AccountFallbackStrategy = "priority"
	AccountFallbackFillFirst     AccountFallbackStrategy = "fill-first"
	AccountFallbackRoundRobin    AccountFallbackStrategy = "round-robin"
	AccountFallbackP2C           AccountFallbackStrategy = "p2c"
	AccountFallbackRandom        AccountFallbackStrategy = "random"
	AccountFallbackLeastUsed     AccountFallbackStrategy = "least-used"
	AccountFallbackCostOptimized AccountFallbackStrategy = "cost-optimized"
	AccountFallbackExpiryFirst   AccountFallbackStrategy = "expiry-first"
	AccountFallbackStrictRandom  AccountFallbackStrategy = "strict-random"
)

// NormalizeRoutingStrategy normalizes a strategy string to a valid RoutingStrategy.
func NormalizeRoutingStrategy(value string) RoutingStrategy {
	if value == "" {
		return StrategyPriority
	}
	normalized := value
	// Handle aliases
	switch normalized {
	case "usage":
		return StrategyLeastUsed
	case "context":
		return StrategyContextOptimized
	case "weekly-reset", "reset-window-order":
		return StrategyResetWindow
	}
	// Check internal strategies first
	if normalized == string(StrategyQuotaShare) {
		return StrategyQuotaShare
	}
	// Check public strategies
	publicStrategies := []RoutingStrategy{
		StrategyPriority, StrategyWeighted, StrategyRoundRobin, StrategyContextRelay,
		StrategyFillFirst, StrategyP2C, StrategyRandom, StrategyLeastUsed,
		StrategyCostOptimized, StrategyResetAware, StrategyResetWindow, StrategyExpiryFirst,
		StrategyHeadroom, StrategyQuotaWeighted, StrategyStrictRandom, StrategyAuto,
		StrategyLKGP, StrategyContextOptimized, StrategyCacheOptimized, StrategyFusion,
		StrategyPipeline, StrategyJEV,
	}
	for _, s := range publicStrategies {
		if normalized == string(s) {
			return s
		}
	}
	return StrategyPriority
}

// NormalizeAutoRoutingStrategy normalizes an auto-routing strategy string.
func NormalizeAutoRoutingStrategy(value string) AutoRoutingStrategy {
	if value == "" {
		return AutoStrategyRules
	}
	strategies := []AutoRoutingStrategy{
		AutoStrategyRules, AutoStrategyScore, AutoStrategyCost, AutoStrategyEco,
		AutoStrategyLatency, AutoStrategyFast, AutoStrategySLAAware, AutoStrategySLA,
		AutoStrategyLKGP, AutoStrategyNadir, AutoStrategyDecision,
	}
	for _, s := range strategies {
		if value == string(s) {
			return s
		}
	}
	return AutoStrategyRules
}

// NormalizeAccountFallbackStrategy normalizes an account fallback strategy string.
func NormalizeAccountFallbackStrategy(value string) AccountFallbackStrategy {
	if value == "" {
		return AccountFallbackPriority
	}
	strategies := []AccountFallbackStrategy{
		AccountFallbackPriority, AccountFallbackFillFirst, AccountFallbackRoundRobin,
		AccountFallbackP2C, AccountFallbackRandom, AccountFallbackLeastUsed,
		AccountFallbackCostOptimized, AccountFallbackExpiryFirst, AccountFallbackStrictRandom,
	}
	for _, s := range strategies {
		if value == string(s) {
			return s
		}
	}
	return AccountFallbackPriority
}

// ComboTarget represents a single target in a combo.
type ComboTarget struct {
	Provider               string
	Model                  string
	ConnectionID           string
	Weight                 float64
	Priority               int
	ExecutionKey           string
	ProviderSpecificData   map[string]any
	QuotaRemaining         float64
	QuotaTotal             float64
	CircuitBreakerState    string
	CostPer1MTokens        float64
	P95LatencyMs           int64
	LatencyStdDev          float64
	ErrorRate              float64
	AccountTier            string
	QuotaResetIntervalSecs int64
	ContextAffinity        float64
	CacheAffinity          float64
	SessionAvailability    float64
	ResetWindowAffinity    float64
	ConnectionPoolSize     int
	Quality                float64
}

// ComboConfig holds configuration for a combo.
type ComboConfig struct {
	Strategy                RoutingStrategy
	AutoStrategy            AutoRoutingStrategy
	AccountFallbackStrategy AccountFallbackStrategy
	Targets                 []ComboTarget
	Weights                 map[string]float64
	FusionTuning            *FusionTuning
	MaxAttempts             int
	TargetTimeoutMs         int64
	GlobalTimeoutMs         int64
}

// FusionTuning holds fusion-specific configuration.
type FusionTuning struct {
	MinPanel           int
	StragglerGraceMs   int64
	PanelHardTimeoutMs int64
	MaxPanel           int
}

// DefaultFusionTuning returns default fusion tuning parameters.
func DefaultFusionTuning() *FusionTuning {
	return &FusionTuning{
		MinPanel:           2,
		StragglerGraceMs:   8000,
		PanelHardTimeoutMs: 90000,
		MaxPanel:           40,
	}
}

// HandleSingleModelFunc is the function signature for handling a single model request.
type HandleSingleModelFunc func(ctx context.Context, target *ComboTarget, body []byte) ([]byte, error)

// ComboRouter routes requests to combo targets based on strategy.
type ComboRouter struct {
	config *ComboConfig
	mu     sync.Mutex
	// Round-robin state
	rrIndex int
	// Least-used state
	usageCounts map[string]int64
	// Strict-random persistent deck state
	strictRandomDeck    []string
	lastStrictRandomKey string
	// Last-known-good target key for LKGP routing
	lkgpTargetKey string
	// P2C state
	p2cChoices []int
}

// NewComboRouter creates a new combo router.
func NewComboRouter(config *ComboConfig) *ComboRouter {
	if config == nil {
		config = &ComboConfig{
			Strategy: StrategyPriority,
			Targets:  []ComboTarget{},
		}
	}
	if config.MaxAttempts == 0 {
		config.MaxAttempts = 3
	}
	if config.TargetTimeoutMs == 0 {
		config.TargetTimeoutMs = 30000
	}
	if config.GlobalTimeoutMs == 0 {
		config.GlobalTimeoutMs = 120000
	}
	return &ComboRouter{
		config:      config,
		usageCounts: make(map[string]int64),
	}
}

// OrderTargets orders a slice of targets according to the given strategy, updating
// stateful counters (such as round-robin index) safely under the router mutex.
func (r *ComboRouter) OrderTargets(strategy RoutingStrategy, targets []ComboTarget) []ComboTarget {
	if len(targets) == 0 {
		return nil
	}
	switch strategy {
	case StrategyWeighted, StrategyQuotaShare:
		return r.sortByWeight(targets)
	case StrategyRoundRobin:
		r.mu.Lock()
		copied := make([]ComboTarget, len(targets))
		copy(copied, targets)
		idx := r.rrIndex % len(copied)
		r.rrIndex = (idx + 1) % len(copied)
		r.mu.Unlock()
		rotated := make([]ComboTarget, 0, len(copied))
		rotated = append(rotated, copied[idx:]...)
		rotated = append(rotated, copied[:idx]...)
		return rotated
	case StrategyRandom:
		return r.shuffleTargets(targets)
	case StrategyStrictRandom:
		return r.orderStrictRandom(targets)
	case StrategyLeastUsed:
		r.mu.Lock()
		sorted := r.sortByUsage(targets)
		r.mu.Unlock()
		return sorted
	case StrategyP2C:
		return r.orderP2C(targets)
	case StrategyFillFirst:
		return r.sortByQuotaRemaining(targets)
	case StrategyCostOptimized:
		return r.sortByCost(targets)
	case StrategyExpiryFirst, StrategyResetAware, StrategyResetWindow:
		return r.sortByResetWindow(targets)
	case StrategyHeadroom:
		return r.sortByHeadroom(targets)
	case StrategyQuotaWeighted:
		return r.sortByQuotaWeight(targets)
	case StrategyContextOptimized:
		return r.sortByContextAffinity(targets)
	case StrategyCacheOptimized:
		return r.sortByCacheAffinity(targets)
	case StrategyLKGP:
		return r.orderLKGP(targets)
	case StrategyAuto:
		return r.sortByScorePool(targets)
	default:
		return r.sortByPriority(targets)
	}
}

func comboTargetKey(target ComboTarget) string {
	return target.Provider + ":" + target.Model + ":" + target.ConnectionID
}

func comboTargetIdentity(target ComboTarget) string {
	if target.ExecutionKey != "" {
		return "exec:" + target.ExecutionKey
	}
	return comboTargetKey(target)
}

// RecordSuccess records a successful target dispatch for least-used and LKGP routing.
func (r *ComboRouter) RecordSuccess(target ComboTarget) {
	r.mu.Lock()
	defer r.mu.Unlock()
	if r.usageCounts == nil {
		r.usageCounts = make(map[string]int64)
	}
	key := comboTargetKey(target)
	r.usageCounts[key]++
	r.lkgpTargetKey = key
}

// Route selects the next target(s) based on the configured strategy.
func (r *ComboRouter) Route(ctx context.Context, body []byte, handleSingle HandleSingleModelFunc) ([]byte, error) {
	switch r.config.Strategy {
	case StrategyPriority:
		return r.routePriority(ctx, body, handleSingle)
	case StrategyWeighted:
		return r.routeWeighted(ctx, body, handleSingle)
	case StrategyRoundRobin:
		return r.routeRoundRobin(ctx, body, handleSingle)
	case StrategyRandom:
		return r.routeRandom(ctx, body, handleSingle)
	case StrategyStrictRandom:
		return r.routeStrictRandom(ctx, body, handleSingle)
	case StrategyLeastUsed:
		return r.routeLeastUsed(ctx, body, handleSingle)
	case StrategyP2C:
		return r.routeP2C(ctx, body, handleSingle)
	case StrategyFillFirst:
		return r.routeFillFirst(ctx, body, handleSingle)
	case StrategyCostOptimized:
		return r.routeCostOptimized(ctx, body, handleSingle)
	case StrategyExpiryFirst:
		return r.routeExpiryFirst(ctx, body, handleSingle)
	case StrategyResetAware:
		return r.routeResetAware(ctx, body, handleSingle)
	case StrategyResetWindow:
		return r.routeResetWindow(ctx, body, handleSingle)
	case StrategyHeadroom:
		return r.routeHeadroom(ctx, body, handleSingle)
	case StrategyQuotaWeighted:
		return r.routeQuotaWeighted(ctx, body, handleSingle)
	case StrategyContextOptimized:
		return r.routeContextOptimized(ctx, body, handleSingle)
	case StrategyCacheOptimized:
		return r.routeCacheOptimized(ctx, body, handleSingle)
	case StrategyLKGP:
		return r.routeLKGP(ctx, body, handleSingle)
	case StrategyAuto:
		return r.routeAuto(ctx, body, handleSingle)
	case StrategyFusion:
		return r.routeFusion(ctx, body, handleSingle)
	case StrategyPipeline:
		return r.routePipeline(ctx, body, handleSingle)
	case StrategyJEV:
		return r.routeJEV(ctx, body, handleSingle)
	case StrategyContextRelay:
		return r.routeContextRelay(ctx, body, handleSingle)
	case StrategyQuotaShare:
		return r.routeQuotaShare(ctx, body, handleSingle)
	default:
		return r.routePriority(ctx, body, handleSingle)
	}
}

// routePriority tries targets in priority order (highest priority first).
func (r *ComboRouter) routePriority(ctx context.Context, body []byte, handleSingle HandleSingleModelFunc) ([]byte, error) {
	targets := r.sortByPriority(r.config.Targets)
	return r.tryTargets(ctx, body, handleSingle, targets)
}

// routeWeighted selects targets based on weight.
func (r *ComboRouter) routeWeighted(ctx context.Context, body []byte, handleSingle HandleSingleModelFunc) ([]byte, error) {
	targets := r.sortByWeight(r.config.Targets)
	return r.tryTargets(ctx, body, handleSingle, targets)
}

// routeRoundRobin cycles through targets.
func (r *ComboRouter) routeRoundRobin(ctx context.Context, body []byte, handleSingle HandleSingleModelFunc) ([]byte, error) {
	r.mu.Lock()
	if len(r.config.Targets) == 0 {
		r.mu.Unlock()
		return nil, errors.New("no targets available")
	}
	// Create ordered list starting from current index
	targets := make([]ComboTarget, len(r.config.Targets))
	copy(targets, r.config.Targets)
	// Rotate
	idx := r.rrIndex % len(targets)
	rotated := make([]ComboTarget, 0, len(targets))
	rotated = append(rotated, targets[idx:]...)
	rotated = append(rotated, targets[:idx]...)
	r.rrIndex = (idx + 1) % len(targets)
	r.mu.Unlock()
	return r.tryTargets(ctx, body, handleSingle, rotated)
}

// routeRandom selects a random target each attempt.
func (r *ComboRouter) routeRandom(ctx context.Context, body []byte, handleSingle HandleSingleModelFunc) ([]byte, error) {
	targets := r.shuffleTargets(r.config.Targets)
	return r.tryTargets(ctx, body, handleSingle, targets)
}

// routeStrictRandom draws from a persistent shuffled deck so every target is
// selected once per cycle without repeating across cycle boundaries.
func (r *ComboRouter) routeStrictRandom(ctx context.Context, body []byte, handleSingle HandleSingleModelFunc) ([]byte, error) {
	targets := r.orderStrictRandom(r.config.Targets)
	return r.tryTargets(ctx, body, handleSingle, targets)
}

func (r *ComboRouter) orderStrictRandom(targets []ComboTarget) []ComboTarget {
	if len(targets) == 0 {
		return nil
	}
	if len(targets) == 1 {
		out := slices.Clone(targets)
		r.mu.Lock()
		r.lastStrictRandomKey = comboTargetIdentity(out[0])
		r.strictRandomDeck = nil
		r.mu.Unlock()
		return out
	}

	byKey := make(map[string]ComboTarget, len(targets))
	allKeys := make([]string, 0, len(targets))
	for _, t := range targets {
		k := comboTargetIdentity(t)
		if _, dup := byKey[k]; !dup {
			byKey[k] = t
			allKeys = append(allKeys, k)
		}
	}

	r.mu.Lock()
	deck := make([]string, 0, len(r.strictRandomDeck))
	for _, k := range r.strictRandomDeck {
		if _, ok := byKey[k]; ok {
			deck = append(deck, k)
		}
	}
	if len(deck) == 0 {
		deck = slices.Clone(allKeys)
		rand.Shuffle(len(deck), func(i, j int) {
			deck[i], deck[j] = deck[j], deck[i]
		})
		if len(deck) > 1 && r.lastStrictRandomKey != "" && deck[0] == r.lastStrictRandomKey {
			swapIdx := 1 + rand.IntN(len(deck)-1)
			deck[0], deck[swapIdx] = deck[swapIdx], deck[0]
		}
	}
	pickedKey := deck[0]
	r.strictRandomDeck = deck[1:]
	r.lastStrictRandomKey = pickedKey
	r.mu.Unlock()

	picked := byKey[pickedKey]
	rest := make([]ComboTarget, 0, len(targets)-1)
	skipped := false
	for _, t := range targets {
		if !skipped && comboTargetIdentity(t) == pickedKey {
			skipped = true
			continue
		}
		rest = append(rest, t)
	}
	rand.Shuffle(len(rest), func(i, j int) {
		rest[i], rest[j] = rest[j], rest[i]
	})
	ordered := make([]ComboTarget, 0, len(targets))
	ordered = append(ordered, picked)
	ordered = append(ordered, rest...)
	return ordered
}

// routeLeastUsed selects the least-used target.
func (r *ComboRouter) routeLeastUsed(ctx context.Context, body []byte, handleSingle HandleSingleModelFunc) ([]byte, error) {
	r.mu.Lock()
	targets := r.sortByUsage(r.config.Targets)
	r.mu.Unlock()
	return r.tryTargetsWithUsageTracking(ctx, body, handleSingle, targets)
}

// routeP2C (Power of Two Choices) picks two random targets and uses the better one.
func (r *ComboRouter) routeP2C(ctx context.Context, body []byte, handleSingle HandleSingleModelFunc) ([]byte, error) {
	targets := r.config.Targets
	if len(targets) == 0 {
		return nil, errors.New("no targets available")
	}
	if len(targets) == 1 {
		return r.trySingleTarget(ctx, body, handleSingle, targets[0])
	}
	ordered := r.orderP2C(targets)
	return r.tryTargets(ctx, body, handleSingle, ordered)
}

func (r *ComboRouter) orderP2C(targets []ComboTarget) []ComboTarget {
	if len(targets) <= 1 {
		out := make([]ComboTarget, len(targets))
		copy(out, targets)
		return out
	}

	idx1 := rand.IntN(len(targets))
	idx2 := rand.IntN(len(targets) - 1)
	if idx2 >= idx1 {
		idx2++
	}

	score1 := r.scoreTarget(targets[idx1])
	score2 := r.scoreTarget(targets[idx2])

	ordered := make([]ComboTarget, 0, len(targets))
	if score1 >= score2 {
		ordered = append(ordered, targets[idx1], targets[idx2])
	} else {
		ordered = append(ordered, targets[idx2], targets[idx1])
	}
	for i, t := range targets {
		if i != idx1 && i != idx2 {
			ordered = append(ordered, t)
		}
	}
	return ordered
}

// routeFillFirst tries to fill quota on each target before moving to next.
func (r *ComboRouter) routeFillFirst(ctx context.Context, body []byte, handleSingle HandleSingleModelFunc) ([]byte, error) {
	targets := r.sortByQuotaRemaining(r.config.Targets)
	return r.tryTargets(ctx, body, handleSingle, targets)
}

// routeCostOptimized sorts by cost (cheapest first).
func (r *ComboRouter) routeCostOptimized(ctx context.Context, body []byte, handleSingle HandleSingleModelFunc) ([]byte, error) {
	targets := r.sortByCost(r.config.Targets)
	return r.tryTargets(ctx, body, handleSingle, targets)
}

// routeExpiryFirst sorts by token expiry (soonest first).
func (r *ComboRouter) routeExpiryFirst(ctx context.Context, body []byte, handleSingle HandleSingleModelFunc) ([]byte, error) {
	targets := r.sortByExpiry(r.config.Targets)
	return r.tryTargets(ctx, body, handleSingle, targets)
}

// routeResetAware sorts by quota reset window.
func (r *ComboRouter) routeResetAware(ctx context.Context, body []byte, handleSingle HandleSingleModelFunc) ([]byte, error) {
	targets := r.sortByResetWindow(r.config.Targets)
	return r.tryTargets(ctx, body, handleSingle, targets)
}

// routeResetWindow sorts by quota reset window order.
func (r *ComboRouter) routeResetWindow(ctx context.Context, body []byte, handleSingle HandleSingleModelFunc) ([]byte, error) {
	targets := r.sortByResetWindow(r.config.Targets)
	return r.tryTargets(ctx, body, handleSingle, targets)
}

// routeHeadroom sorts by available headroom (quota remaining / total).
func (r *ComboRouter) routeHeadroom(ctx context.Context, body []byte, handleSingle HandleSingleModelFunc) ([]byte, error) {
	targets := r.sortByHeadroom(r.config.Targets)
	return r.tryTargets(ctx, body, handleSingle, targets)
}

// routeQuotaWeighted weights by quota remaining.
func (r *ComboRouter) routeQuotaWeighted(ctx context.Context, body []byte, handleSingle HandleSingleModelFunc) ([]byte, error) {
	targets := r.sortByQuotaWeight(r.config.Targets)
	return r.tryTargets(ctx, body, handleSingle, targets)
}

// routeContextOptimized sorts by context affinity.
func (r *ComboRouter) routeContextOptimized(ctx context.Context, body []byte, handleSingle HandleSingleModelFunc) ([]byte, error) {
	targets := r.sortByContextAffinity(r.config.Targets)
	return r.tryTargets(ctx, body, handleSingle, targets)
}

// routeCacheOptimized sorts by cache affinity.
func (r *ComboRouter) routeCacheOptimized(ctx context.Context, body []byte, handleSingle HandleSingleModelFunc) ([]byte, error) {
	targets := r.sortByCacheAffinity(r.config.Targets)
	return r.tryTargets(ctx, body, handleSingle, targets)
}

// routeLKGP (Last Known Good Provider) prefers the most recently successful target.
func (r *ComboRouter) routeLKGP(ctx context.Context, body []byte, handleSingle HandleSingleModelFunc) ([]byte, error) {
	targets := r.orderLKGP(r.config.Targets)
	return r.tryTargets(ctx, body, handleSingle, targets)
}

func (r *ComboRouter) orderLKGP(targets []ComboTarget) []ComboTarget {
	ordered := r.sortByHealthAndPriority(targets)
	if len(ordered) <= 1 {
		return ordered
	}
	r.mu.Lock()
	lkgpKey := r.lkgpTargetKey
	r.mu.Unlock()
	if lkgpKey == "" {
		return ordered
	}
	for i, t := range ordered {
		if comboTargetKey(t) == lkgpKey {
			if t.CircuitBreakerState == "OPEN" {
				return ordered
			}
			if i > 0 {
				chosen := ordered[i]
				copy(ordered[1:i+1], ordered[:i])
				ordered[0] = chosen
			}
			return ordered
		}
	}
	return ordered
}

// routeAuto uses scoring to select the best target.
func (r *ComboRouter) routeAuto(ctx context.Context, body []byte, handleSingle HandleSingleModelFunc) ([]byte, error) {
	targets := r.sortByScorePool(r.config.Targets)
	return r.tryTargets(ctx, body, handleSingle, targets)
}

// routeFusion fans out to multiple targets in parallel and synthesizes.
func (r *ComboRouter) routeFusion(ctx context.Context, body []byte, handleSingle HandleSingleModelFunc) ([]byte, error) {
	// Fusion is handled by a separate fusion handler
	// This is a placeholder that falls back to priority
	return r.routePriority(ctx, body, handleSingle)
}

// routePipeline chains targets sequentially.
func (r *ComboRouter) routePipeline(ctx context.Context, body []byte, handleSingle HandleSingleModelFunc) ([]byte, error) {
	// Pipeline passes output of one target as input to next
	// For now, fall back to priority
	return r.routePriority(ctx, body, handleSingle)
}

// routeJEV (Judge-Evaluate-Validate) uses a judge model to evaluate responses.
func (r *ComboRouter) routeJEV(ctx context.Context, body []byte, handleSingle HandleSingleModelFunc) ([]byte, error) {
	// JEV is a variant of fusion with explicit evaluation
	// For now, fall back to priority
	return r.routePriority(ctx, body, handleSingle)
}

// routeContextRelay relays context between targets.
func (r *ComboRouter) routeContextRelay(ctx context.Context, body []byte, handleSingle HandleSingleModelFunc) ([]byte, error) {
	// Context relay maintains conversation context across targets
	// For now, fall back to priority
	return r.routePriority(ctx, body, handleSingle)
}

// routeQuotaShare is an internal strategy for quota sharing.
func (r *ComboRouter) routeQuotaShare(ctx context.Context, body []byte, handleSingle HandleSingleModelFunc) ([]byte, error) {
	// Quota share distributes requests across targets to share quota
	// For now, fall back to weighted
	return r.routeWeighted(ctx, body, handleSingle)
}

// tryTargets tries each target in order until one succeeds.
func (r *ComboRouter) tryTargets(ctx context.Context, body []byte, handleSingle HandleSingleModelFunc, targets []ComboTarget) ([]byte, error) {
	var lastErr error
	attempts := 0
	maxAttempts := min(r.config.MaxAttempts, len(targets))

	for _, target := range targets {
		if attempts >= maxAttempts {
			break
		}
		attempts++

		// Check circuit breaker
		if target.CircuitBreakerState == "OPEN" {
			continue
		}

		// Create target-specific context with timeout
		targetCtx, cancel := context.WithTimeout(ctx, time.Duration(r.config.TargetTimeoutMs)*time.Millisecond)
		result, err := handleSingle(targetCtx, &target, body)
		cancel()

		if err == nil {
			r.RecordSuccess(target)
			return result, nil
		}
		lastErr = err

		// Check if we should continue to next target
		if !r.shouldRetry(err) {
			break
		}
	}

	if lastErr != nil {
		return nil, fmt.Errorf("all targets failed: %w", lastErr)
	}
	return nil, errors.New("no targets available")
}

// tryTargetsWithUsageTracking tries targets and tracks usage for least-used strategy.
func (r *ComboRouter) tryTargetsWithUsageTracking(ctx context.Context, body []byte, handleSingle HandleSingleModelFunc, targets []ComboTarget) ([]byte, error) {
	var lastErr error
	attempts := 0
	maxAttempts := min(r.config.MaxAttempts, len(targets))

	for _, target := range targets {
		if attempts >= maxAttempts {
			break
		}
		attempts++

		if target.CircuitBreakerState == "OPEN" {
			continue
		}

		targetCtx, cancel := context.WithTimeout(ctx, time.Duration(r.config.TargetTimeoutMs)*time.Millisecond)
		result, err := handleSingle(targetCtx, &target, body)
		cancel()

		if err == nil {
			// Track successful usage
			r.mu.Lock()
			key := target.Provider + ":" + target.Model + ":" + target.ConnectionID
			r.usageCounts[key]++
			r.mu.Unlock()
			return result, nil
		}
		lastErr = err

		if !r.shouldRetry(err) {
			break
		}
	}

	if lastErr != nil {
		return nil, fmt.Errorf("all targets failed: %w", lastErr)
	}
	return nil, errors.New("no targets available")
}

// trySingleTarget tries a single target.
func (r *ComboRouter) trySingleTarget(ctx context.Context, body []byte, handleSingle HandleSingleModelFunc, target ComboTarget) ([]byte, error) {
	if target.CircuitBreakerState == "OPEN" {
		return nil, errors.New("circuit breaker open")
	}
	targetCtx, cancel := context.WithTimeout(ctx, time.Duration(r.config.TargetTimeoutMs)*time.Millisecond)
	defer cancel()
	return handleSingle(targetCtx, &target, body)
}

// shouldRetry determines if an error should trigger a fallback to the next target.
func (r *ComboRouter) shouldRetry(err error) bool {
	// Retry on network errors, timeouts, 5xx, 429
	// Don't retry on 4xx (except 429), context cancellation
	if targetErr, ok := errors.AsType[*TargetError](err); ok {
		switch targetErr.Code {
		case "rate_limited", "timeout", "network_error", "server_error":
			return true
		case "context_cancelled", "invalid_request", "unauthorized", "forbidden", "not_found":
			return false
		}
	}
	// Default: retry on unknown errors
	return true
}

// TargetError represents an error from a target.
type TargetError struct {
	Code    string
	Message string
	Status  int
}

func (e *TargetError) Error() string {
	return e.Message
}

// Sorting helper functions

func (r *ComboRouter) sortByPriority(targets []ComboTarget) []ComboTarget {
	result := slices.Clone(targets)
	// Sort by priority (higher first), then by weight (higher first)
	slices.SortFunc(result, func(a, b ComboTarget) int {
		if c := cmp.Compare(b.Priority, a.Priority); c != 0 {
			return c
		}
		return cmp.Compare(b.Weight, a.Weight)
	})
	return result
}

func (r *ComboRouter) sortByWeight(targets []ComboTarget) []ComboTarget {
	result := slices.Clone(targets)
	// Order remaining fallback targets by weight descending.
	slices.SortFunc(result, func(a, b ComboTarget) int {
		return cmp.Compare(b.Weight, a.Weight)
	})
	if len(result) <= 1 {
		return result
	}

	var totalWeight float64
	lastPositiveIdx := -1
	for i, t := range result {
		if t.Weight > 0 {
			totalWeight += t.Weight
			lastPositiveIdx = i
		}
	}
	if totalWeight <= 0 || lastPositiveIdx < 0 {
		return result
	}

	pick := rand.Float64() * totalWeight
	var cumulative float64
	selectedIdx := lastPositiveIdx
	for i := 0; i <= lastPositiveIdx; i++ {
		if result[i].Weight <= 0 {
			continue
		}
		cumulative += result[i].Weight
		if pick < cumulative {
			selectedIdx = i
			break
		}
	}

	if selectedIdx > 0 {
		selected := result[selectedIdx]
		copy(result[1:selectedIdx+1], result[:selectedIdx])
		result[0] = selected
	}
	return result
}

func (r *ComboRouter) shuffleTargets(targets []ComboTarget) []ComboTarget {
	result := slices.Clone(targets)
	rand.Shuffle(len(result), func(i, j int) {
		result[i], result[j] = result[j], result[i]
	})
	return result
}

func (r *ComboRouter) sortByUsage(targets []ComboTarget) []ComboTarget {
	result := slices.Clone(targets)
	slices.SortFunc(result, func(a, b ComboTarget) int {
		keyA := a.Provider + ":" + a.Model + ":" + a.ConnectionID
		keyB := b.Provider + ":" + b.Model + ":" + b.ConnectionID
		return cmp.Compare(r.usageCounts[keyA], r.usageCounts[keyB])
	})
	return result
}

func (r *ComboRouter) sortByQuotaRemaining(targets []ComboTarget) []ComboTarget {
	result := slices.Clone(targets)
	slices.SortFunc(result, func(a, b ComboTarget) int {
		return cmp.Compare(b.QuotaRemaining, a.QuotaRemaining)
	})
	return result
}

func (r *ComboRouter) sortByCost(targets []ComboTarget) []ComboTarget {
	result := slices.Clone(targets)
	slices.SortFunc(result, func(a, b ComboTarget) int {
		return cmp.Compare(a.CostPer1MTokens, b.CostPer1MTokens)
	})
	return result
}

func (r *ComboRouter) sortByExpiry(targets []ComboTarget) []ComboTarget {
	result := slices.Clone(targets)
	// Sort by quota reset interval (shorter first = expires sooner)
	slices.SortFunc(result, func(a, b ComboTarget) int {
		return cmp.Compare(a.QuotaResetIntervalSecs, b.QuotaResetIntervalSecs)
	})
	return result
}

func (r *ComboRouter) sortByResetWindow(targets []ComboTarget) []ComboTarget {
	return r.sortByExpiry(targets)
}

func (r *ComboRouter) sortByHeadroom(targets []ComboTarget) []ComboTarget {
	result := slices.Clone(targets)
	slices.SortFunc(result, func(a, b ComboTarget) int {
		return cmp.Compare(r.headroom(b), r.headroom(a))
	})
	return result
}

func (r *ComboRouter) headroom(t ComboTarget) float64 {
	if t.QuotaTotal <= 0 {
		return 0
	}
	return t.QuotaRemaining / t.QuotaTotal
}

func (r *ComboRouter) sortByQuotaWeight(targets []ComboTarget) []ComboTarget {
	result := slices.Clone(targets)
	slices.SortFunc(result, func(a, b ComboTarget) int {
		return cmp.Compare(r.headroom(b)*b.Weight, r.headroom(a)*a.Weight)
	})
	return result
}

func (r *ComboRouter) sortByContextAffinity(targets []ComboTarget) []ComboTarget {
	result := slices.Clone(targets)
	slices.SortFunc(result, func(a, b ComboTarget) int {
		return cmp.Compare(b.ContextAffinity, a.ContextAffinity)
	})
	return result
}

func (r *ComboRouter) sortByCacheAffinity(targets []ComboTarget) []ComboTarget {
	result := slices.Clone(targets)
	slices.SortFunc(result, func(a, b ComboTarget) int {
		return cmp.Compare(b.CacheAffinity, a.CacheAffinity)
	})
	return result
}

func (r *ComboRouter) sortByHealthAndPriority(targets []ComboTarget) []ComboTarget {
	result := slices.Clone(targets)
	slices.SortFunc(result, func(a, b ComboTarget) int {
		if c := cmp.Compare(r.healthScore(b), r.healthScore(a)); c != 0 {
			return c
		}
		return cmp.Compare(b.Priority, a.Priority)
	})
	return result
}

func (r *ComboRouter) healthScore(t ComboTarget) float64 {
	switch t.CircuitBreakerState {
	case "CLOSED":
		return 1.0
	case "HALF_OPEN":
		return 0.5
	default:
		return 0.0
	}
}

func (r *ComboRouter) sortByScorePool(targets []ComboTarget) []ComboTarget {
	if len(targets) <= 1 {
		out := make([]ComboTarget, len(targets))
		copy(out, targets)
		return out
	}
	pool := make([]ProviderCandidate, len(targets))
	for i, t := range targets {
		pool[i] = ProviderCandidate{
			Provider:               t.Provider,
			Model:                  t.Model,
			QuotaRemaining:         t.QuotaRemaining,
			QuotaTotal:             t.QuotaTotal,
			CircuitBreakerState:    t.CircuitBreakerState,
			CostPer1MTokens:        t.CostPer1MTokens,
			P95LatencyMs:           float64(t.P95LatencyMs),
			LatencyStdDev:          t.LatencyStdDev,
			ErrorRate:              t.ErrorRate,
			AccountTier:            t.AccountTier,
			QuotaResetIntervalSecs: float64(t.QuotaResetIntervalSecs),
			ContextAffinity:        t.ContextAffinity,
			CacheAffinity:          t.CacheAffinity,
			SessionAvailability:    t.SessionAvailability,
			ResetWindowAffinity:    t.ResetWindowAffinity,
			Quality:                t.Quality,
			ConnectionPoolSize:     t.ConnectionPoolSize,
			ConnectionID:           t.ConnectionID,
		}
	}
	scored := ScorePool(pool, "chat", DefaultScoringWeights, DefaultTaskFitness(), nil)
	used := make([]bool, len(targets))
	healthy := make([]ComboTarget, 0, len(targets))
	opened := make([]ComboTarget, 0)
	for _, sp := range scored {
		for i, t := range targets {
			if !used[i] && t.Provider == sp.Provider && t.Model == sp.Model && t.ConnectionID == sp.ConnectionID {
				used[i] = true
				if t.CircuitBreakerState == "OPEN" {
					opened = append(opened, t)
				} else {
					healthy = append(healthy, t)
				}
				break
			}
		}
	}
	for i, t := range targets {
		if !used[i] {
			if t.CircuitBreakerState == "OPEN" {
				opened = append(opened, t)
			} else {
				healthy = append(healthy, t)
			}
		}
	}
	return append(healthy, opened...)
}

func (r *ComboRouter) sortByScore(targets []ComboTarget) []ComboTarget {
	result := slices.Clone(targets)
	slices.SortFunc(result, func(a, b ComboTarget) int {
		return cmp.Compare(r.scoreTarget(b), r.scoreTarget(a))
	})
	return result
}

func (r *ComboRouter) scoreTarget(t ComboTarget) float64 {
	// Simple scoring based on multiple factors
	score := 0.0
	score += r.healthScore(t) * 0.3
	score += r.headroom(t) * 0.2
	score += (1.0 - math.Min(t.CostPer1MTokens/100.0, 1.0)) * 0.15
	score += (1.0 - math.Min(float64(t.P95LatencyMs)/10000.0, 1.0)) * 0.15
	score += (1.0 - t.ErrorRate) * 0.1
	score += t.ContextAffinity * 0.1
	return score
}

// AccountFallback handles fallback across accounts for a single provider/model.
type AccountFallback struct {
	strategy AccountFallbackStrategy
	targets  []ComboTarget
	router   *ComboRouter
	mu       sync.Mutex
	rrIndex  int
	usage    map[string]int64
}

// NewAccountFallback creates a new account fallback handler.
func NewAccountFallback(strategy AccountFallbackStrategy, targets []ComboTarget) *AccountFallback {
	return &AccountFallback{
		strategy: strategy,
		targets:  targets,
		usage:    make(map[string]int64),
	}
}

// SelectNextAccount selects the next account to try based on the fallback strategy.
func (af *AccountFallback) SelectNextAccount(ctx context.Context, failedAccounts map[string]bool) *ComboTarget {
	available := af.filterAvailable(failedAccounts)
	if len(available) == 0 {
		return nil
	}

	switch af.strategy {
	case AccountFallbackPriority:
		return af.selectPriority(available)
	case AccountFallbackFillFirst:
		return af.selectFillFirst(available)
	case AccountFallbackRoundRobin:
		return af.selectRoundRobin(available)
	case AccountFallbackP2C:
		return af.selectP2C(available)
	case AccountFallbackRandom:
		return af.selectRandom(available)
	case AccountFallbackLeastUsed:
		return af.selectLeastUsed(available)
	case AccountFallbackCostOptimized:
		return af.selectCostOptimized(available)
	case AccountFallbackExpiryFirst:
		return af.selectExpiryFirst(available)
	case AccountFallbackStrictRandom:
		return af.selectStrictRandom(available)
	default:
		return af.selectPriority(available)
	}
}

func (af *AccountFallback) filterAvailable(failedAccounts map[string]bool) []ComboTarget {
	var result []ComboTarget
	for _, t := range af.targets {
		key := t.Provider + ":" + t.Model + ":" + t.ConnectionID
		if !failedAccounts[key] && t.CircuitBreakerState != "OPEN" {
			result = append(result, t)
		}
	}
	return result
}

func (af *AccountFallback) selectPriority(targets []ComboTarget) *ComboTarget {
	best := targets[0]
	for _, t := range targets[1:] {
		if t.Priority > best.Priority || (t.Priority == best.Priority && t.Weight > best.Weight) {
			best = t
		}
	}
	return &best
}

func (af *AccountFallback) selectFillFirst(targets []ComboTarget) *ComboTarget {
	best := targets[0]
	for _, t := range targets[1:] {
		if t.QuotaRemaining > best.QuotaRemaining {
			best = t
		}
	}
	return &best
}

func (af *AccountFallback) selectRoundRobin(targets []ComboTarget) *ComboTarget {
	af.mu.Lock()
	defer af.mu.Unlock()
	if len(targets) == 0 {
		return nil
	}
	idx := af.rrIndex % len(targets)
	af.rrIndex++
	return &targets[idx]
}

func (af *AccountFallback) selectP2C(targets []ComboTarget) *ComboTarget {
	if len(targets) == 1 {
		return &targets[0]
	}
	idx1 := rand.IntN(len(targets))
	idx2 := rand.IntN(len(targets) - 1)
	if idx2 >= idx1 {
		idx2++
	}
	score1 := af.scoreAccount(targets[idx1])
	score2 := af.scoreAccount(targets[idx2])
	if score1 >= score2 {
		return &targets[idx1]
	}
	return &targets[idx2]
}

func (af *AccountFallback) selectRandom(targets []ComboTarget) *ComboTarget {
	return &targets[rand.IntN(len(targets))]
}

func (af *AccountFallback) selectStrictRandom(targets []ComboTarget) *ComboTarget {
	return af.selectRandom(targets)
}

func (af *AccountFallback) selectLeastUsed(targets []ComboTarget) *ComboTarget {
	af.mu.Lock()
	defer af.mu.Unlock()
	best := targets[0]
	bestKey := best.Provider + ":" + best.Model + ":" + best.ConnectionID
	bestUsage := af.usage[bestKey]
	for _, t := range targets[1:] {
		key := t.Provider + ":" + t.Model + ":" + t.ConnectionID
		usage := af.usage[key]
		if usage < bestUsage {
			best = t
			bestUsage = usage
		}
	}
	return &best
}

func (af *AccountFallback) selectCostOptimized(targets []ComboTarget) *ComboTarget {
	best := targets[0]
	for _, t := range targets[1:] {
		if t.CostPer1MTokens < best.CostPer1MTokens {
			best = t
		}
	}
	return &best
}

func (af *AccountFallback) selectExpiryFirst(targets []ComboTarget) *ComboTarget {
	best := targets[0]
	for _, t := range targets[1:] {
		if t.QuotaResetIntervalSecs < best.QuotaResetIntervalSecs {
			best = t
		}
	}
	return &best
}

func (af *AccountFallback) scoreAccount(t ComboTarget) float64 {
	score := 0.0
	switch t.CircuitBreakerState {
	case "CLOSED":
		score += 1.0
	case "HALF_OPEN":
		score += 0.5
	}
	if t.QuotaTotal > 0 {
		score += t.QuotaRemaining / t.QuotaTotal
	}
	score += (1.0 - math.Min(t.CostPer1MTokens/100.0, 1.0))
	score += (1.0 - t.ErrorRate)
	return score
}

// RecordSuccess records a successful use of an account.
func (af *AccountFallback) RecordSuccess(target *ComboTarget) {
	af.mu.Lock()
	defer af.mu.Unlock()
	key := target.Provider + ":" + target.Model + ":" + target.ConnectionID
	af.usage[key]++
}

// Package gateway provides the auto-combo scoring implementation.
package gateway

import (
	"math"
	"sort"
)

// ScoringFactors represents the normalized scoring factors for a provider candidate.
type ScoringFactors struct {
	Quota               float64
	Health              float64
	CostInv             float64
	LatencyInv          float64
	TaskFit             float64
	Stability           float64
	TierPriority        float64
	TierAffinity        float64
	SpecificityMatch    float64
	ContextAffinity     float64
	CacheAffinity       float64
	SessionAvailability float64
	ResetWindowAffinity float64
	ConnectionDensity   float64
	Quality             float64
	Reliability         float64
}

// ScoringWeights represents the weights for each scoring factor.
type ScoringWeights struct {
	Quota               float64
	Health              float64
	CostInv             float64
	LatencyInv          float64
	TaskFit             float64
	Stability           float64
	TierPriority        float64
	TierAffinity        float64
	SpecificityMatch    float64
	ContextAffinity     float64
	CacheAffinity       float64
	SessionAvailability float64
	ResetWindowAffinity float64
	ConnectionDensity   float64
	Quality             float64
	Reliability         float64
}

// DefaultScoringWeights returns the default scoring weights.
// Sum equals 1.0.
var DefaultScoringWeights = ScoringWeights{
	Quota:               0.1429,
	Health:              0.1605,
	CostInv:             0.1429,
	LatencyInv:          0.1143,
	TaskFit:             0.0762,
	Stability:           0.0476,
	TierPriority:        0.0476,
	TierAffinity:        0.0476,
	SpecificityMatch:    0.0476,
	ContextAffinity:     0.0476,
	CacheAffinity:       0.0,
	SessionAvailability: 0.0476,
	ResetWindowAffinity: 0.0,
	ConnectionDensity:   0.0476,
	Quality:             0.03,
	Reliability:         0.0,
}

// ProviderCandidate represents a provider/model candidate for scoring.
type ProviderCandidate struct {
	Provider              string
	Model                 string
	QuotaRemaining        float64 // percentage 0..100
	QuotaTotal            float64
	CircuitBreakerState   string // "CLOSED", "HALF_OPEN", "OPEN"
	CostPer1MTokens       float64
	P95LatencyMs          float64
	AvgTtftMs             float64
	AvgE2ELatencyMs       float64
	AvgTokensPerSecond    float64
	LatencyStdDev         float64
	ErrorRate             float64
	FailureRate           float64
	AccountTier           string // "ultra", "pro", "standard", "free"
	QuotaResetIntervalSecs float64
	ContextAffinity       float64
	CacheAffinity         float64
	SessionAvailability   float64
	ResetWindowAffinity   float64
	Quality               float64
	ConnectionPoolSize    int
	ConnectionID          string
}

// ScoredProvider represents a provider with its calculated score.
type ScoredProvider struct {
	Provider     string
	Model        string
	Score        float64
	Factors      ScoringFactors
	ConnectionID string
}

// PoolMaxima holds the pool-wide maxima for normalization.
type PoolMaxima struct {
	MaxCost     float64
	MaxLatency  float64
	MaxStdDev   float64
}

// RoutingHint represents routing hints from the manifest.
type RoutingHint struct {
	RecommendedMinTier string
	Specificity        SpecificityHint
}

type SpecificityHint struct {
	Score float64
}

// TierAssignment represents a provider/model tier assignment.
type TierAssignment struct {
	Tier string
}

// clamp01 clamps a value to [0, 1].
func clamp01(v float64) float64 {
	if math.IsNaN(v) || math.IsInf(v, 0) {
		return 0
	}
	if v < 0 {
		return 0
	}
	if v > 1 {
		return 1
	}
	return v
}

// boundedRate bounds a rate to [0, 1], treating non-finite as 0.
func boundedRate(value float64) float64 {
	if math.IsNaN(value) || math.IsInf(value, 0) || value < 0 {
		return 0
	}
	if value > 1 {
		return 1
	}
	return value
}

// reliabilityFactor calculates the reliability factor from failure/error rate.
func reliabilityFactor(candidate ProviderCandidate) float64 {
	rate := candidate.FailureRate
	if rate == 0 && candidate.ErrorRate > 0 {
		rate = candidate.ErrorRate
	}
	return clamp01(1 - boundedRate(rate))
}

// calculateTierScore calculates the tier score for a candidate.
func calculateTierScore(tier string, quotaResetIntervalSecs float64) float64 {
	baseTierScores := map[string]float64{
		"ultra":     1.0,
		"pro":       0.67,
		"standard":  0.33,
		"free":      0.0,
	}

	baseScore := baseTierScores[tier]
		if tier == "" {
			baseScore = 0.33 // default for empty tier
		} else if tier == "free" {
			baseScore = 0.0 // free tier has base score 0
		} else if baseScore == 0 {
		baseScore = 0.33 // default for unknown tiers
	}

	resetBonus := 0.0
	if quotaResetIntervalSecs > 0 {
		resetBonus = math.Max(0, 1-quotaResetIntervalSecs/2_592_000) // 30 days in seconds
	}

	return math.Min(1, baseScore*0.8+resetBonus*0.2)
}

// calculateTierAffinity calculates tier affinity based on routing hint.
func calculateTierAffinity(candidate ProviderCandidate, hint *RoutingHint) float64 {
	if hint == nil {
		return 0.5
	}

	assignment := classifyTier(candidate.Provider, candidate.Model)
	tierOrder := []string{"free", "cheap", "premium"}

	providerTierIdx := -1
	for i, t := range tierOrder {
		if t == assignment.Tier {
			providerTierIdx = i
			break
		}
	}

	minTierIdx := -1
	for i, t := range tierOrder {
		if t == hint.RecommendedMinTier {
			minTierIdx = i
			break
		}
	}

	if providerTierIdx == -1 || minTierIdx == -1 {
		return 0.5
	}

	if providerTierIdx == minTierIdx {
		return 1.0
	}
	if abs(providerTierIdx-minTierIdx) == 1 {
		return 0.7
	}
	return 0.3
}

// calculateSpecificityMatch calculates specificity match based on routing hint.
func calculateSpecificityMatch(candidate ProviderCandidate, hint *RoutingHint) float64 {
	if hint == nil {
		return 0.5
	}

	assignment := classifyTier(candidate.Provider, candidate.Model)
	specificityScore := hint.Specificity.Score

	switch assignment.Tier {
	case "free":
		if specificityScore <= 15 {
			return 0.9
		}
		return 0.2
	case "cheap":
		if specificityScore > 15 && specificityScore <= 50 {
			return 0.9
		}
		return 0.4
	case "premium":
		if specificityScore > 50 {
			return 0.9
		}
		return 0.3
	default:
		return 0.5
	}
}

// classifyTier classifies a provider/model into a tier.
// This is a simplified version - in production this would use the manifest.
func classifyTier(provider, model string) TierAssignment {
	// Simplified tier classification
	// In reality, this would look up the provider/model in the manifest
	premiumProviders := map[string]bool{
		"openai":      true,
		"anthropic":   true,
		"google":      true,
		"antigravity": true,
	}
	cheapProviders := map[string]bool{
		"groq":        true,
		"together":    true,
		"fireworks":   true,
		"perplexity":  true,
	}

	if premiumProviders[provider] {
		return TierAssignment{Tier: "premium"}
	}
	if cheapProviders[provider] {
		return TierAssignment{Tier: "cheap"}
	}
	return TierAssignment{Tier: "free"}
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}

// computePoolMaxima computes the pool-wide maxima for normalization.
func computePoolMaxima(pool []ProviderCandidate) PoolMaxima {
	maxCost := 0.001
	maxLatency := 1.0
	maxStdDev := 0.001

	for _, p := range pool {
		if p.CostPer1MTokens > maxCost {
			maxCost = p.CostPer1MTokens
		}
		if p.P95LatencyMs > maxLatency {
			maxLatency = p.P95LatencyMs
		}
		if p.LatencyStdDev > maxStdDev {
			maxStdDev = p.LatencyStdDev
		}
	}

	return PoolMaxima{
		MaxCost:    maxCost,
		MaxLatency: maxLatency,
		MaxStdDev:  maxStdDev,
	}
}

// calculateFactors calculates all scoring factors for a candidate.
func calculateFactors(
	candidate ProviderCandidate,
	pool []ProviderCandidate,
	taskType string,
	getTaskFitness func(model, taskType string) float64,
	manifestHint *RoutingHint,
	precomputedMaxima *PoolMaxima,
) ScoringFactors {
	maxima := precomputedMaxima
	if maxima == nil {
		m := computePoolMaxima(pool)
		maxima = &m
	}

	return ScoringFactors{
		Quota:               clamp01(candidate.QuotaRemaining / 100.0),
		Health:              healthFactor(candidate.CircuitBreakerState),
		CostInv:             clamp01(1 - candidate.CostPer1MTokens/maxima.MaxCost),
		LatencyInv:          clamp01(1 - candidate.P95LatencyMs/maxima.MaxLatency),
		TaskFit:             clamp01(getTaskFitness(candidate.Model, taskType)),
		Stability:           clamp01(1 - candidate.LatencyStdDev/maxima.MaxStdDev),
		TierPriority:        calculateTierScore(candidate.AccountTier, candidate.QuotaResetIntervalSecs),
		TierAffinity:        calculateTierAffinity(candidate, manifestHint),
		SpecificityMatch:    calculateSpecificityMatch(candidate, manifestHint),
		ContextAffinity:     clamp01(candidate.ContextAffinity),
		CacheAffinity:       clamp01(candidate.CacheAffinity),
		SessionAvailability: clamp01(candidate.SessionAvailability),
		ResetWindowAffinity: clamp01(candidate.ResetWindowAffinity),
		ConnectionDensity:   clamp01(float64(candidate.ConnectionPoolSize-1) / 10.0),
		Quality:             clamp01(candidate.Quality),
		Reliability:         reliabilityFactor(candidate),
	}
}

func healthFactor(state string) float64 {
	switch state {
	case "CLOSED":
		return 1.0
	case "HALF_OPEN":
		return 0.5
	default:
		return 0.0
	}
}

// calculateScore calculates the weighted score from factors.
func calculateScore(factors ScoringFactors, weights ScoringWeights) float64 {
	score := weights.Quota * factors.Quota +
		weights.Health * factors.Health +
		weights.CostInv * factors.CostInv +
		weights.LatencyInv * factors.LatencyInv +
		weights.TaskFit * factors.TaskFit +
		weights.Stability * factors.Stability +
		weights.TierPriority * factors.TierPriority +
		weights.TierAffinity * factors.TierAffinity +
		weights.SpecificityMatch * factors.SpecificityMatch +
		weights.ContextAffinity * factors.ContextAffinity +
		weights.CacheAffinity * factors.CacheAffinity +
		weights.SessionAvailability * factors.SessionAvailability +
		weights.ResetWindowAffinity * factors.ResetWindowAffinity +
		weights.ConnectionDensity * factors.ConnectionDensity +
		weights.Quality * factors.Quality +
		weights.Reliability * factors.Reliability

	return clamp01(score)
}

// NormalizeScoringWeights normalizes weights to sum to 1.0.
func NormalizeScoringWeights(weights *ScoringWeights) ScoringWeights {
	if weights == nil {
		return DefaultScoringWeights
	}

	// Convert to array for processing
	entries := []struct {
		name  string
		value float64
	}{
		{"Quota", weights.Quota},
		{"Health", weights.Health},
		{"CostInv", weights.CostInv},
		{"LatencyInv", weights.LatencyInv},
		{"TaskFit", weights.TaskFit},
		{"Stability", weights.Stability},
		{"TierPriority", weights.TierPriority},
		{"TierAffinity", weights.TierAffinity},
		{"SpecificityMatch", weights.SpecificityMatch},
		{"ContextAffinity", weights.ContextAffinity},
		{"CacheAffinity", weights.CacheAffinity},
		{"SessionAvailability", weights.SessionAvailability},
		{"ResetWindowAffinity", weights.ResetWindowAffinity},
		{"ConnectionDensity", weights.ConnectionDensity},
		{"Quality", weights.Quality},
		{"Reliability", weights.Reliability},
	}

	// Sanitize: negative or non-finite -> 0
	total := 0.0
	for i := range entries {
		if math.IsNaN(entries[i].value) || math.IsInf(entries[i].value, 0) || entries[i].value < 0 {
			entries[i].value = 0
		}
		total += entries[i].value
	}

	if total <= 0 {
		return DefaultScoringWeights
	}

	// Normalize
	result := DefaultScoringWeights
	for _, e := range entries {
		normalized := e.value / total
		switch e.name {
		case "Quota":
			result.Quota = normalized
		case "Health":
			result.Health = normalized
		case "CostInv":
			result.CostInv = normalized
		case "LatencyInv":
			result.LatencyInv = normalized
		case "TaskFit":
			result.TaskFit = normalized
		case "Stability":
			result.Stability = normalized
		case "TierPriority":
			result.TierPriority = normalized
		case "TierAffinity":
			result.TierAffinity = normalized
		case "SpecificityMatch":
			result.SpecificityMatch = normalized
		case "ContextAffinity":
			result.ContextAffinity = normalized
		case "CacheAffinity":
			result.CacheAffinity = normalized
		case "SessionAvailability":
			result.SessionAvailability = normalized
		case "ResetWindowAffinity":
			result.ResetWindowAffinity = normalized
		case "ConnectionDensity":
			result.ConnectionDensity = normalized
		case "Quality":
			result.Quality = normalized
		case "Reliability":
			result.Reliability = normalized
		}
	}

	return result
}

// ValidateWeights validates that weights sum to 1.0 (±0.01 tolerance).
func ValidateWeights(weights ScoringWeights) bool {
	sum := weights.Quota + weights.Health + weights.CostInv + weights.LatencyInv +
		weights.TaskFit + weights.Stability + weights.TierPriority + weights.TierAffinity +
		weights.SpecificityMatch + weights.ContextAffinity + weights.CacheAffinity +
		weights.SessionAvailability + weights.ResetWindowAffinity + weights.ConnectionDensity +
		weights.Quality + weights.Reliability
	return math.Abs(sum-1.0) < 0.01
}

// ScorePool scores a pool of candidates and returns them sorted by score (descending).
func ScorePool(
	pool []ProviderCandidate,
	taskType string,
	weights ScoringWeights,
	getTaskFitness func(model, taskType string) float64,
	manifestHint *RoutingHint,
) []ScoredProvider {
	if len(pool) == 0 {
		return nil
	}

	// Use default weights if not provided
	if !ValidateWeights(weights) {
		weights = DefaultScoringWeights
	}

	// Precompute pool maxima
	poolMaxima := computePoolMaxima(pool)

	// Score each candidate
	scored := make([]ScoredProvider, len(pool))
	for i, candidate := range pool {
		factors := calculateFactors(candidate, pool, taskType, getTaskFitness, manifestHint, &poolMaxima)
		score := calculateScore(factors, weights)
		scored[i] = ScoredProvider{
			Provider:     candidate.Provider,
			Model:        candidate.Model,
			Score:        score,
			Factors:      factors,
			ConnectionID: candidate.ConnectionID,
		}
	}

	// Sort by score descending
	sort.Slice(scored, func(i, j int) bool {
		return scored[i].Score > scored[j].Score
	})

	return scored
}

// DefaultTaskFitness returns a default task fitness function (neutral 0.5).
func DefaultTaskFitness() func(model, taskType string) float64 {
	return func(model, taskType string) float64 {
		return 0.5
	}
}

// ProjectAccountTier projects the account tier from provider-specific data.
func ProjectAccountTier(providerSpecificData map[string]any, accountTier any) string {
	if accountTier != nil {
		if s, ok := accountTier.(string); ok {
			switch s {
			case "ultra", "pro", "standard", "free":
				return s
			}
		}
	}
	if providerSpecificData != nil {
		if psd, ok := providerSpecificData["accountTier"].(string); ok {
			switch psd {
			case "ultra", "pro", "standard", "free":
				return psd
			}
		}
	}
	return ""
}

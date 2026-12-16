package gateway

import (
	"math"
	"testing"

	"go.uber.org/goleak"
)

func TestClamp01(t *testing.T) {
	defer goleak.VerifyNone(t)

	tests := []struct {
		input    float64
		expected float64
	}{
		{0.5, 0.5},
		{0.0, 0.0},
		{1.0, 1.0},
		{-0.5, 0.0},
		{1.5, 1.0},
		{math.NaN(), 0.0},
		{math.Inf(1), 0.0},
		{math.Inf(-1), 0.0},
	}

	for _, tc := range tests {
		result := clamp01(tc.input)
		if result != tc.expected {
			t.Errorf("clamp01(%v) = %v, want %v", tc.input, result, tc.expected)
		}
	}
}

func TestBoundedRate(t *testing.T) {
	defer goleak.VerifyNone(t)

	tests := []struct {
		input    float64
		expected float64
	}{
		{0.5, 0.5},
		{0.0, 0.0},
		{1.0, 1.0},
		{-0.5, 0.0},
		{1.5, 1.0},
		{math.NaN(), 0.0},
		{math.Inf(1), 0.0},
		{math.Inf(-1), 0.0},
	}

	for _, tc := range tests {
		result := boundedRate(tc.input)
		if result != tc.expected {
			t.Errorf("boundedRate(%v) = %v, want %v", tc.input, result, tc.expected)
		}
	}
}

func TestReliabilityFactor(t *testing.T) {
	defer goleak.VerifyNone(t)

	tests := []struct {
		name           string
		candidate      ProviderCandidate
		expected       float64
	}{
		{
			name: "no failure rate",
			candidate: ProviderCandidate{
				FailureRate: 0,
				ErrorRate:   0,
			},
			expected: 1.0,
		},
		{
			name: "failure rate 0.1",
			candidate: ProviderCandidate{
				FailureRate: 0.1,
				ErrorRate:   0,
			},
			expected: 0.9,
		},
		{
			name: "error rate 0.2 (fallback)",
			candidate: ProviderCandidate{
				FailureRate: 0,
				ErrorRate:   0.2,
			},
			expected: 0.8,
		},
		{
			name: "failure rate takes precedence over error rate",
			candidate: ProviderCandidate{
				FailureRate: 0.1,
				ErrorRate:   0.5,
			},
			expected: 0.9,
		},
		{
			name: "failure rate > 1 clamped",
			candidate: ProviderCandidate{
				FailureRate: 1.5,
				ErrorRate:   0,
			},
			expected: 0.0,
		},
		{
			name: "NaN failure rate",
			candidate: ProviderCandidate{
				FailureRate: math.NaN(),
				ErrorRate:   0,
			},
			expected: 1.0,
		},
	}

	for _, tc := range tests {
		result := reliabilityFactor(tc.candidate)
		if math.Abs(result-tc.expected) > 0.001 {
			t.Errorf("%s: reliabilityFactor = %v, want %v", tc.name, result, tc.expected)
		}
	}
}

func TestCalculateTierScore(t *testing.T) {
	defer goleak.VerifyNone(t)

	tests := []struct {
	name           string
	tier           string
	resetInterval  float64
	expectedMin    float64
	expectedMax    float64
	}{
		{"ultra tier", "ultra", 0, 0.8, 1.0},
		{"pro tier", "pro", 0, 0.53, 0.54}, // 0.67 * 0.8 = 0.536
		{"standard tier", "standard", 0, 0.26, 0.27}, // 0.33 * 0.8 = 0.264
		{"free tier", "free", 0, 0.0, 0.0},
				{"unknown tier", "unknown", 0, 0.26, 0.33}, // defaults to 0.33 * 0.8
				{"empty tier", "", 0, 0.26, 0.33},
				{"ultra with reset bonus", "ultra", 86400, 0.8, 1.0}, // 1 day reset, bonus can add up to 0.2
				{"pro with reset bonus", "pro", 86400, 0.53, 0.73}, // 0.67 * 0.8 = 0.536, bonus adds up to 0.2, so max 0.736
	}

	for _, tc := range tests {
		result := calculateTierScore(tc.tier, tc.resetInterval)
		if result < tc.expectedMin || result > tc.expectedMax {
			t.Errorf("%s: calculateTierScore(%q, %v) = %v, want [%v, %v]", tc.name, tc.tier, tc.resetInterval, result, tc.expectedMin, tc.expectedMax)
		}
	}
}

func TestCalculateTierAffinity(t *testing.T) {
	defer goleak.VerifyNone(t)

	tests := []struct {
		name       string
		candidate  ProviderCandidate
		hint       *RoutingHint
		expected   float64
	}{
		{
			name: "matching tier",
			candidate: ProviderCandidate{Provider: "openai", Model: "gpt-4"},
			hint: &RoutingHint{RecommendedMinTier: "premium"},
			expected: 1.0,
		},
		{
			name: "adjacent tier",
			candidate: ProviderCandidate{Provider: "groq", Model: "llama-3"},
			hint: &RoutingHint{RecommendedMinTier: "premium"},
			expected: 0.7,
		},
		{
			name: "distant tier",
			candidate: ProviderCandidate{Provider: "unknown", Model: "model"},
			hint: &RoutingHint{RecommendedMinTier: "premium"},
			expected: 0.3,
		},
		{
			name: "no hint",
			candidate: ProviderCandidate{Provider: "openai", Model: "gpt-4"},
			hint: nil,
			expected: 0.5,
		},
	}

	for _, tc := range tests {
		result := calculateTierAffinity(tc.candidate, tc.hint)
		if math.Abs(result-tc.expected) > 0.001 {
			t.Errorf("%s: calculateTierAffinity = %v, want %v", tc.name, result, tc.expected)
		}
	}
}

func TestCalculateSpecificityMatch(t *testing.T) {
	defer goleak.VerifyNone(t)

	tests := []struct {
		name       string
		candidate  ProviderCandidate
		hint       *RoutingHint
		expected   float64
	}{
		{
			name: "free tier low specificity",
			candidate: ProviderCandidate{Provider: "unknown", Model: "model"},
			hint: &RoutingHint{Specificity: SpecificityHint{Score: 10}},
			expected: 0.9,
		},
		{
			name: "free tier high specificity",
			candidate: ProviderCandidate{Provider: "unknown", Model: "model"},
			hint: &RoutingHint{Specificity: SpecificityHint{Score: 60}},
			expected: 0.2,
		},
		{
			name: "cheap tier medium specificity",
			candidate: ProviderCandidate{Provider: "groq", Model: "llama-3"},
			hint: &RoutingHint{Specificity: SpecificityHint{Score: 30}},
			expected: 0.9,
		},
		{
			name: "cheap tier low specificity",
			candidate: ProviderCandidate{Provider: "groq", Model: "llama-3"},
			hint: &RoutingHint{Specificity: SpecificityHint{Score: 10}},
			expected: 0.4,
		},
		{
			name: "premium tier high specificity",
			candidate: ProviderCandidate{Provider: "openai", Model: "gpt-4"},
			hint: &RoutingHint{Specificity: SpecificityHint{Score: 60}},
			expected: 0.9,
		},
		{
			name: "premium tier low specificity",
			candidate: ProviderCandidate{Provider: "openai", Model: "gpt-4"},
			hint: &RoutingHint{Specificity: SpecificityHint{Score: 10}},
			expected: 0.3,
		},
		{
			name: "no hint",
			candidate: ProviderCandidate{Provider: "openai", Model: "gpt-4"},
			hint: nil,
			expected: 0.5,
		},
	}

	for _, tc := range tests {
		result := calculateSpecificityMatch(tc.candidate, tc.hint)
		if math.Abs(result-tc.expected) > 0.001 {
			t.Errorf("%s: calculateSpecificityMatch = %v, want %v", tc.name, result, tc.expected)
		}
	}
}

func TestComputePoolMaxima(t *testing.T) {
	defer goleak.VerifyNone(t)

	pool := []ProviderCandidate{
		{CostPer1MTokens: 10, P95LatencyMs: 100, LatencyStdDev: 10},
		{CostPer1MTokens: 50, P95LatencyMs: 500, LatencyStdDev: 50},
		{CostPer1MTokens: 5, P95LatencyMs: 50, LatencyStdDev: 5},
	}

	maxima := computePoolMaxima(pool)

	if maxima.MaxCost != 50 {
		t.Errorf("MaxCost = %v, want 50", maxima.MaxCost)
	}
	if maxima.MaxLatency != 500 {
		t.Errorf("MaxLatency = %v, want 500", maxima.MaxLatency)
	}
	if maxima.MaxStdDev != 50 {
		t.Errorf("MaxStdDev = %v, want 50", maxima.MaxStdDev)
	}
}

func TestCalculateFactors(t *testing.T) {
	defer goleak.VerifyNone(t)

	pool := []ProviderCandidate{
		{
			Provider:            "p1",
			Model:               "m1",
			QuotaRemaining:      50,
			QuotaTotal:          1000,
			CircuitBreakerState: "CLOSED",
			CostPer1MTokens:     10,
			P95LatencyMs:        100,
			LatencyStdDev:       10,
			ErrorRate:           0.01,
			AccountTier:         "pro",
			QuotaResetIntervalSecs: 86400,
			ContextAffinity:     0.8,
			CacheAffinity:       0.5,
			SessionAvailability: 1.0,
			ResetWindowAffinity: 0.5,
			ConnectionPoolSize:  3,
			Quality:             0.7,
			FailureRate:         0.05,
		},
		{
			Provider:            "p2",
			Model:               "m2",
			QuotaRemaining:      80,
			QuotaTotal:          1000,
			CircuitBreakerState: "CLOSED",
			CostPer1MTokens:     20,
			P95LatencyMs:        200,
			LatencyStdDev:       20,
			ErrorRate:           0.02,
			AccountTier:         "standard",
			QuotaResetIntervalSecs: 604800,
			ContextAffinity:     0.5,
			CacheAffinity:       0.3,
			SessionAvailability: 1.0,
			ResetWindowAffinity: 0.5,
			ConnectionPoolSize:  2,
			Quality:             0.6,
			FailureRate:         0.03,
		},
	}

	getTaskFitness := func(model, taskType string) float64 {
		return 0.7
	}

	hint := &RoutingHint{
		RecommendedMinTier: "premium",
		Specificity:        SpecificityHint{Score: 30},
	}

	maxima := computePoolMaxima(pool)
	factors := calculateFactors(pool[0], pool, "chat", getTaskFitness, hint, &maxima)

	// Check each factor is in [0, 1]
	checkFactor := func(name string, value float64) {
		if value < 0 || value > 1 || math.IsNaN(value) {
			t.Errorf("factor %s = %v, should be in [0,1]", name, value)
		}
	}

	checkFactor("Quota", factors.Quota)
	checkFactor("Health", factors.Health)
	checkFactor("CostInv", factors.CostInv)
	checkFactor("LatencyInv", factors.LatencyInv)
	checkFactor("TaskFit", factors.TaskFit)
	checkFactor("Stability", factors.Stability)
	checkFactor("TierPriority", factors.TierPriority)
	checkFactor("TierAffinity", factors.TierAffinity)
	checkFactor("SpecificityMatch", factors.SpecificityMatch)
	checkFactor("ContextAffinity", factors.ContextAffinity)
	checkFactor("CacheAffinity", factors.CacheAffinity)
	checkFactor("SessionAvailability", factors.SessionAvailability)
	checkFactor("ResetWindowAffinity", factors.ResetWindowAffinity)
	checkFactor("ConnectionDensity", factors.ConnectionDensity)
	checkFactor("Quality", factors.Quality)
	checkFactor("Reliability", factors.Reliability)

	// Specific value checks
	if factors.Quota != 0.5 {
		t.Errorf("Quota = %v, want 0.5", factors.Quota)
	}
	if factors.Health != 1.0 {
		t.Errorf("Health = %v, want 1.0", factors.Health)
	}
	if factors.TaskFit != 0.7 {
		t.Errorf("TaskFit = %v, want 0.7", factors.TaskFit)
	}
}

func TestCalculateScore(t *testing.T) {
	defer goleak.VerifyNone(t)

	factors := ScoringFactors{
		Quota:               0.5,
		Health:              1.0,
		CostInv:             0.8,
		LatencyInv:          0.7,
		TaskFit:             0.6,
		Stability:           0.9,
		TierPriority:        0.5,
		TierAffinity:        0.7,
		SpecificityMatch:    0.8,
		ContextAffinity:     0.6,
		CacheAffinity:       0.5,
		SessionAvailability: 1.0,
		ResetWindowAffinity: 0.5,
		ConnectionDensity:   0.2,
		Quality:             0.7,
		Reliability:         0.9,
	}

	score := calculateScore(factors, DefaultScoringWeights)

	if score < 0 || score > 1 || math.IsNaN(score) {
		t.Errorf("score = %v, should be in [0,1]", score)
	}

	// With default weights, score should be reasonable
	if score < 0.5 || score > 0.9 {
		t.Errorf("score = %v, expected reasonable value", score)
	}
}

func TestNormalizeScoringWeights(t *testing.T) {
	defer goleak.VerifyNone(t)

	tests := []struct {
		name     string
		input    *ScoringWeights
		checkSum bool
	}{
		{
			name:     "nil weights",
			input:    nil,
			checkSum: true,
		},
		{
			name: "valid weights",
			input: &ScoringWeights{
				Quota: 0.2, Health: 0.2, CostInv: 0.2, LatencyInv: 0.1,
				TaskFit: 0.1, Stability: 0.05, TierPriority: 0.05,
				TierAffinity: 0.05, SpecificityMatch: 0.05,
			},
			checkSum: true,
		},
		{
			name: "weights with negative values",
			input: &ScoringWeights{
				Quota: -0.1, Health: 0.5, CostInv: 0.5,
			},
			checkSum: true,
		},
		{
			name: "weights with NaN",
			input: &ScoringWeights{
				Quota: math.NaN(), Health: 0.5, CostInv: 0.5,
			},
			checkSum: true,
		},
		{
			name: "all zero weights",
			input: &ScoringWeights{},
			checkSum: false, // should return defaults
		},
	}

	for _, tc := range tests {
		result := NormalizeScoringWeights(tc.input)

		if tc.checkSum {
			sum := result.Quota + result.Health + result.CostInv + result.LatencyInv +
				result.TaskFit + result.Stability + result.TierPriority + result.TierAffinity +
				result.SpecificityMatch + result.ContextAffinity + result.CacheAffinity +
				result.SessionAvailability + result.ResetWindowAffinity + result.ConnectionDensity +
				result.Quality + result.Reliability
			if math.Abs(sum-1.0) > 0.001 {
				t.Errorf("%s: weights sum to %v, want 1.0", tc.name, sum)
			}
		}

		// All weights should be non-negative
		checkNonNegative := func(name string, value float64) {
			if value < 0 {
				t.Errorf("%s: %s = %v, should be >= 0", tc.name, name, value)
			}
		}
		checkNonNegative("Quota", result.Quota)
		checkNonNegative("Health", result.Health)
		checkNonNegative("CostInv", result.CostInv)
		checkNonNegative("LatencyInv", result.LatencyInv)
		checkNonNegative("TaskFit", result.TaskFit)
		checkNonNegative("Stability", result.Stability)
		checkNonNegative("TierPriority", result.TierPriority)
		checkNonNegative("TierAffinity", result.TierAffinity)
		checkNonNegative("SpecificityMatch", result.SpecificityMatch)
		checkNonNegative("ContextAffinity", result.ContextAffinity)
		checkNonNegative("CacheAffinity", result.CacheAffinity)
		checkNonNegative("SessionAvailability", result.SessionAvailability)
		checkNonNegative("ResetWindowAffinity", result.ResetWindowAffinity)
		checkNonNegative("ConnectionDensity", result.ConnectionDensity)
		checkNonNegative("Quality", result.Quality)
		checkNonNegative("Reliability", result.Reliability)
	}
}

func TestValidateWeights(t *testing.T) {
	defer goleak.VerifyNone(t)

	tests := []struct {
		name     string
		weights  ScoringWeights
		expected bool
	}{
		{
			name:     "default weights",
			weights:  DefaultScoringWeights,
			expected: true,
		},
		{
			name: "valid custom weights",
			weights: ScoringWeights{
				Quota: 0.2, Health: 0.2, CostInv: 0.2, LatencyInv: 0.1,
				TaskFit: 0.1, Stability: 0.05, TierPriority: 0.05,
				TierAffinity: 0.05, SpecificityMatch: 0.05,
			},
			expected: true,
		},
		{
			name: "sum > 1.01",
			weights: ScoringWeights{
				Quota: 1.0, Health: 1.0,
			},
			expected: false,
		},
		{
			name: "sum < 0.99",
			weights: ScoringWeights{
				Quota: 0.1,
			},
			expected: false,
		},
	}

	for _, tc := range tests {
		result := ValidateWeights(tc.weights)
		if result != tc.expected {
			t.Errorf("%s: ValidateWeights = %v, want %v", tc.name, result, tc.expected)
		}
	}
}

func TestScorePool(t *testing.T) {
	defer goleak.VerifyNone(t)

	pool := []ProviderCandidate{
		{
			Provider:            "p1",
			Model:               "m1",
			QuotaRemaining:      50,
			QuotaTotal:          1000,
			CircuitBreakerState: "CLOSED",
			CostPer1MTokens:     10,
			P95LatencyMs:        100,
			LatencyStdDev:       10,
			ErrorRate:           0.01,
			AccountTier:         "pro",
			QuotaResetIntervalSecs: 86400,
			ContextAffinity:     0.8,
			CacheAffinity:       0.5,
			SessionAvailability: 1.0,
			ResetWindowAffinity: 0.5,
			ConnectionPoolSize:  3,
			Quality:             0.7,
			FailureRate:         0.05,
			ConnectionID:        "c1",
		},
		{
			Provider:            "p2",
			Model:               "m2",
			QuotaRemaining:      80,
			QuotaTotal:          1000,
			CircuitBreakerState: "CLOSED",
			CostPer1MTokens:     20,
			P95LatencyMs:        200,
			LatencyStdDev:       20,
			ErrorRate:           0.02,
			AccountTier:         "standard",
			QuotaResetIntervalSecs: 604800,
			ContextAffinity:     0.5,
			CacheAffinity:       0.3,
			SessionAvailability: 1.0,
			ResetWindowAffinity: 0.5,
			ConnectionPoolSize:  2,
			Quality:             0.6,
			FailureRate:         0.03,
			ConnectionID:        "c2",
		},
		{
			Provider:            "p3",
			Model:               "m3",
			QuotaRemaining:      10,
			QuotaTotal:          1000,
			CircuitBreakerState: "OPEN",
			CostPer1MTokens:     5,
			P95LatencyMs:        50,
			LatencyStdDev:       5,
			ErrorRate:           0.0,
			AccountTier:         "free",
			QuotaResetIntervalSecs: 86400,
			ContextAffinity:     0.3,
			CacheAffinity:       0.1,
			SessionAvailability: 1.0,
			ResetWindowAffinity: 0.5,
			ConnectionPoolSize:  1,
			Quality:             0.5,
			FailureRate:         0.0,
			ConnectionID:        "c3",
		},
	}

	getTaskFitness := func(model, taskType string) float64 {
		return 0.7
	}

	hint := &RoutingHint{
		RecommendedMinTier: "premium",
		Specificity:        SpecificityHint{Score: 30},
	}

	scored := ScorePool(pool, "chat", DefaultScoringWeights, getTaskFitness, hint)

	if len(scored) != 3 {
		t.Fatalf("expected 3 scored providers, got %d", len(scored))
	}

	// Should be sorted by score descending
	for i := 0; i < len(scored)-1; i++ {
		if scored[i].Score < scored[i+1].Score {
			t.Errorf("results not sorted: %v >= %v", scored[i].Score, scored[i+1].Score)
		}
	}

	// OPEN circuit breaker should have low score (health = 0)
	// Find p3
	var p3Score float64
	for _, s := range scored {
		if s.Provider == "p3" {
			p3Score = s.Score
			break
		}
	}
	if p3Score > 0.5 {
		t.Errorf("p3 (OPEN circuit breaker) score = %v, expected low", p3Score)
	}

	// All scores should be in [0, 1]
	for _, s := range scored {
		if s.Score < 0 || s.Score > 1 || math.IsNaN(s.Score) {
			t.Errorf("provider %s score = %v, should be in [0,1]", s.Provider, s.Score)
		}
		if s.Factors.Quota < 0 || s.Factors.Quota > 1 {
			t.Errorf("provider %s Quota factor = %v, should be in [0,1]", s.Provider, s.Factors.Quota)
		}
	}
}

func TestScorePool_EmptyPool(t *testing.T) {
	defer goleak.VerifyNone(t)

	scored := ScorePool([]ProviderCandidate{}, "chat", DefaultScoringWeights, DefaultTaskFitness(), nil)
	if scored != nil {
		t.Errorf("expected nil for empty pool, got %v", scored)
	}
}

func TestDefaultTaskFitness(t *testing.T) {
	defer goleak.VerifyNone(t)

	fitness := DefaultTaskFitness()
	result := fitness("any-model", "any-task")
	if result != 0.5 {
		t.Errorf("DefaultTaskFitness = %v, want 0.5", result)
	}
}

func TestProjectAccountTier(t *testing.T) {
	defer goleak.VerifyNone(t)

	tests := []struct {
		name                string
		providerSpecificData map[string]any
		accountTier         any
		expected            string
	}{
		{
			name:                "explicit accountTier",
			providerSpecificData: nil,
			accountTier:         "pro",
			expected:            "pro",
		},
		{
			name: "accountTier in providerSpecificData",
			providerSpecificData: map[string]any{"accountTier": "ultra"},
			accountTier:         nil,
			expected:            "ultra",
		},
		{
			name: "explicit takes precedence",
			providerSpecificData: map[string]any{"accountTier": "free"},
			accountTier:         "pro",
			expected:            "pro",
		},
		{
			name: "invalid tier returns empty",
			providerSpecificData: map[string]any{"accountTier": "invalid"},
			accountTier:         "invalid",
			expected:            "",
		},
		{
			name: "no tier info",
			providerSpecificData: nil,
			accountTier:         nil,
			expected:            "",
		},
	}

	for _, tc := range tests {
		result := ProjectAccountTier(tc.providerSpecificData, tc.accountTier)
		if result != tc.expected {
			t.Errorf("%s: ProjectAccountTier = %q, want %q", tc.name, result, tc.expected)
		}
	}
}

func TestHealthFactor(t *testing.T) {
	defer goleak.VerifyNone(t)

	tests := []struct {
		state     string
		expected  float64
	}{
		{"CLOSED", 1.0},
		{"HALF_OPEN", 0.5},
		{"OPEN", 0.0},
		{"UNKNOWN", 0.0},
		{"", 0.0},
	}

	for _, tc := range tests {
		result := healthFactor(tc.state)
		if result != tc.expected {
			t.Errorf("healthFactor(%q) = %v, want %v", tc.state, result, tc.expected)
		}
	}
}

func TestScorePool_WithCustomWeights(t *testing.T) {
	defer goleak.VerifyNone(t)

	pool := []ProviderCandidate{
		{
			Provider:            "p1",
			Model:               "m1",
			QuotaRemaining:      100,
			QuotaTotal:          1000,
			CircuitBreakerState: "CLOSED",
			CostPer1MTokens:     10,
			P95LatencyMs:        100,
			LatencyStdDev:       10,
			ErrorRate:           0.0,
			AccountTier:         "pro",
			ContextAffinity:     0.9,
			ConnectionID:        "c1",
		},
		{
			Provider:            "p2",
			Model:               "m2",
			QuotaRemaining:      50,
			QuotaTotal:          1000,
			CircuitBreakerState: "CLOSED",
			CostPer1MTokens:     5,
			P95LatencyMs:        50,
			LatencyStdDev:       5,
			ErrorRate:           0.0,
			AccountTier:         "standard",
			ContextAffinity:     0.3,
			ConnectionID:        "c2",
		},
	}

	// Custom weights: heavily favor cost
	customWeights := ScoringWeights{
		CostInv: 0.8,
		Health:  0.2,
	}
	customWeights = NormalizeScoringWeights(&customWeights)

	getTaskFitness := DefaultTaskFitness()

	scored := ScorePool(pool, "chat", customWeights, getTaskFitness, nil)

	// p2 is cheaper (5 vs 10), so should score higher with cost-heavy weights
	if scored[0].Provider != "p2" {
		t.Errorf("expected p2 (cheaper) to rank first with cost-heavy weights, got %s", scored[0].Provider)
	}
}

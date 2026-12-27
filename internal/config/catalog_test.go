package config

import (
	"encoding/json"
	"sync"
	"testing"
)

func clearProviderProfileOverrideEnvs(t *testing.T) {
	t.Helper()
	for _, prefix := range []string{"OAUTH", "API_KEY", "LOCAL"} {
		for _, name := range []string{
			"OMNIROUTE_CIRCUIT_BREAKER_" + prefix + "_THRESHOLD",
			"OMNIROUTE_CIRCUIT_BREAKER_" + prefix + "_RESET_MS",
			"OMNIROUTE_PROVIDER_BREAKER_" + prefix + "_FAILURE_THRESHOLD",
			"OMNIROUTE_PROVIDER_BREAKER_" + prefix + "_FAILURE_WINDOW_MS",
			"OMNIROUTE_PROVIDER_BREAKER_" + prefix + "_COOLDOWN_MS",
			"OMNIROUTE_PROVIDER_BREAKER_" + prefix + "_DEGRADATION_THRESHOLD",
			"OMNIROUTE_PROVIDER_BREAKER_" + prefix + "_MAX_BACKOFF_MULTIPLIER",
			"OMNIROUTE_PROVIDER_BREAKER_" + prefix + "_BACKOFF_ESCALATION_COUNT",
		} {
			t.Setenv(name, "")
		}
	}
}

func resetCatalogSingleton(t *testing.T) {
	t.Helper()
	catalogOnce = sync.Once{}
	catalog = nil
	t.Cleanup(func() {
		catalogOnce = sync.Once{}
		catalog = nil
	})
}

func TestCatalogProviderProfiles(t *testing.T) {
	clearProviderProfileOverrideEnvs(t)
	resetCatalogSingleton(t)

	c := GetCatalog()
	if c.ProviderProfiles == nil {
		t.Fatal("ProviderProfiles is nil")
	}
	// Verify oauth profile exists with expected fields.
	oauth, ok := c.ProviderProfiles["oauth"]
	if !ok {
		t.Fatal("oauth profile missing")
	}
	if oauth.TransientCooldown != 5000 {
		t.Errorf("oauth.TransientCooldown = %d, want 5000", oauth.TransientCooldown)
	}
	if oauth.CircuitBreakerThreshold != 8 {
		t.Errorf("oauth.CircuitBreakerThreshold = %d, want 8", oauth.CircuitBreakerThreshold)
	}
	// Verify apikey profile exists.
	apikey, ok := c.ProviderProfiles["apikey"]
	if !ok {
		t.Fatal("apikey profile missing")
	}
	if apikey.TransientCooldown != 3000 {
		t.Errorf("apikey.TransientCooldown = %d, want 3000", apikey.TransientCooldown)
	}
}

func TestCatalogProviderProfileEnvOverrides(t *testing.T) {
	clearProviderProfileOverrideEnvs(t)
	resetCatalogSingleton(t)

	t.Setenv("OMNIROUTE_CIRCUIT_BREAKER_OAUTH_THRESHOLD", "42")
	t.Setenv("OMNIROUTE_CIRCUIT_BREAKER_OAUTH_RESET_MS", " 12000 ")
	t.Setenv("OMNIROUTE_PROVIDER_BREAKER_API_KEY_FAILURE_THRESHOLD", "25")
	t.Setenv("OMNIROUTE_PROVIDER_BREAKER_LOCAL_COOLDOWN_MS", "9000")
	// Invalid or negative values must fall back to embedded defaults.
	t.Setenv("OMNIROUTE_PROVIDER_BREAKER_OAUTH_MAX_BACKOFF_MULTIPLIER", "-1")
	t.Setenv("OMNIROUTE_PROVIDER_BREAKER_OAUTH_DEGRADATION_THRESHOLD", "invalid")

	c := GetCatalog()
	oauth := c.ProviderProfiles["oauth"]
	if oauth.CircuitBreakerThreshold != 42 {
		t.Errorf("oauth.CircuitBreakerThreshold = %d, want 42", oauth.CircuitBreakerThreshold)
	}
	if oauth.CircuitBreakerReset != 12000 {
		t.Errorf("oauth.CircuitBreakerReset = %d, want 12000", oauth.CircuitBreakerReset)
	}
	if oauth.MaxBackoffMultiplier != 8 {
		t.Errorf("oauth.MaxBackoffMultiplier = %d, want 8 (fallback)", oauth.MaxBackoffMultiplier)
	}
	if oauth.DegradationThreshold != 5 {
		t.Errorf("oauth.DegradationThreshold = %d, want 5 (fallback)", oauth.DegradationThreshold)
	}

	apikey := c.ProviderProfiles["apikey"]
	if apikey.ProviderFailureThreshold != 25 {
		t.Errorf("apikey.ProviderFailureThreshold = %d, want 25", apikey.ProviderFailureThreshold)
	}

	local := c.ProviderProfiles["local"]
	if local.ProviderCooldownMs != 9000 {
		t.Errorf("local.ProviderCooldownMs = %d, want 9000", local.ProviderCooldownMs)
	}
}

func TestCatalogHTTPStatus(t *testing.T) {
	c := GetCatalog()
	if c.HTTPStatus.NotFound != 404 {
		t.Errorf("HTTPStatus.NotFound = %d, want 404", c.HTTPStatus.NotFound)
	}
	if c.HTTPStatus.RateLimited != 429 {
		t.Errorf("HTTPStatus.RateLimited = %d, want 429", c.HTTPStatus.RateLimited)
	}
	if c.HTTPStatus.ServerError != 500 {
		t.Errorf("HTTPStatus.ServerError = %d, want 500", c.HTTPStatus.ServerError)
	}
}

func TestCatalogProviderModelsNonEmpty(t *testing.T) {
	c := GetCatalog()
	if len(c.ProviderModels) == 0 {
		t.Fatal("ProviderModels is empty")
	}
	// Verify it's valid JSON.
	var models map[string]any
	if err := json.Unmarshal(c.ProviderModels, &models); err != nil {
		t.Fatalf("ProviderModels is not valid JSON: %v", err)
	}
	if len(models) == 0 {
		t.Fatal("ProviderModels has no entries")
	}
}

func TestCatalogProviderRegistryNonEmpty(t *testing.T) {
	c := GetCatalog()
	if len(c.ProviderRegistry) == 0 {
		t.Fatal("ProviderRegistry is empty")
	}
	var registry map[string]any
	if err := json.Unmarshal(c.ProviderRegistry, &registry); err != nil {
		t.Fatalf("ProviderRegistry is not valid JSON: %v", err)
	}
	// kilocode should be in the registry.
	if _, ok := registry["kilocode"]; !ok {
		t.Error("kilocode missing from provider registry")
	}
	// aihorde should be in the registry.
	if _, ok := registry["aihorde"]; !ok {
		t.Error("aihorde missing from provider registry")
	}
}

func TestCatalogProviderCatalogNonEmpty(t *testing.T) {
	c := GetCatalog()
	if len(c.ProviderCatalog) == 0 {
		t.Fatal("ProviderCatalog is empty")
	}
	var catalog map[string]any
	if err := json.Unmarshal(c.ProviderCatalog, &catalog); err != nil {
		t.Fatalf("ProviderCatalog is not valid JSON: %v", err)
	}
	// Should have oauth, noauth, apikey keys.
	for _, key := range []string{"oauth", "noauth", "apikey"} {
		if _, ok := catalog[key]; !ok {
			t.Errorf("ProviderCatalog missing key %q", key)
		}
	}
}

func TestCatalogPricingNonEmpty(t *testing.T) {
	c := GetCatalog()
	if len(c.Pricing) == 0 {
		t.Fatal("Pricing is empty")
	}
	var pricing map[string]any
	if err := json.Unmarshal(c.Pricing, &pricing); err != nil {
		t.Fatalf("Pricing is not valid JSON: %v", err)
	}
	if len(pricing) == 0 {
		t.Fatal("Pricing has no entries")
	}
}

func TestCatalogZeroConfigNonEmpty(t *testing.T) {
	c := GetCatalog()
	if len(c.ZeroConfig) == 0 {
		t.Fatal("ZeroConfig is empty")
	}
	var zeroConfig map[string]any
	if err := json.Unmarshal(c.ZeroConfig, &zeroConfig); err != nil {
		t.Fatalf("ZeroConfig is not valid JSON: %v", err)
	}
	// Should have recommendedAutoEnableDefaultIds.
	if _, ok := zeroConfig["recommendedAutoEnableDefaultIds"]; !ok {
		t.Error("ZeroConfig missing recommendedAutoEnableDefaultIds")
	}
}

func TestDefaultAPILimitsValue(t *testing.T) {
	limits := DefaultAPILimitsValue()
	if limits.RequestsPerMinute != 60 {
		t.Errorf("RequestsPerMinute = %d, want 60", limits.RequestsPerMinute)
	}
	if limits.MinTimeBetweenRequests != 350 {
		t.Errorf("MinTimeBetweenRequests = %d, want 350", limits.MinTimeBetweenRequests)
	}
	if limits.ConcurrentRequests != 6 {
		t.Errorf("ConcurrentRequests = %d, want 6", limits.ConcurrentRequests)
	}
}

func TestMaxToolsLimitValue(t *testing.T) {
	if v := MaxToolsLimitValue(); v != 128 {
		t.Errorf("MaxToolsLimitValue = %d, want 128", v)
	}
}

func TestCatalogSingleton(t *testing.T) {
	c1 := GetCatalog()
	c2 := GetCatalog()
	if c1 != c2 {
		t.Error("GetCatalog should return the same singleton instance")
	}
}

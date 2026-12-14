package config

import (
	"encoding/json"
	"testing"
)

func TestCatalogProviderProfiles(t *testing.T) {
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
	var models map[string]interface{}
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
	var registry map[string]interface{}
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
	var catalog map[string]interface{}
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
	var pricing map[string]interface{}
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
	var zeroConfig map[string]interface{}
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

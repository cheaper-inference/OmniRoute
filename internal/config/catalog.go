package config

import (
	_ "embed"
	"encoding/json"
	"os"
	"strconv"
	"strings"
	"sync"
)

// ProviderProfile mirrors the TS PROVIDER_PROFILES entry for an auth type.
type ProviderProfile struct {
	TransientCooldown        int `json:"transientCooldown"`
	RateLimitCooldown        int `json:"rateLimitCooldown"`
	MaxBackoffLevel          int `json:"maxBackoffLevel"`
	CircuitBreakerThreshold  int `json:"circuitBreakerThreshold"`
	CircuitBreakerReset      int `json:"circuitBreakerReset"`
	ProviderFailureThreshold int `json:"providerFailureThreshold"`
	ProviderFailureWindowMs  int `json:"providerFailureWindowMs"`
	ProviderCooldownMs       int `json:"providerCooldownMs"`
	DegradationThreshold     int `json:"degradationThreshold"`
	MaxBackoffMultiplier     int `json:"maxBackoffMultiplier"`
	BackoffEscalationCount   int `json:"backoffEscalationCount"`
}

// HTTPStatus mirrors the TS HTTP_STATUS map.
type HTTPStatus struct {
	BadRequest          int `json:"BAD_REQUEST"`
	Unauthorized        int `json:"UNAUTHORIZED"`
	PaymentRequired     int `json:"PAYMENT_REQUIRED"`
	Forbidden           int `json:"FORBIDDEN"`
	NotFound            int `json:"NOT_FOUND"`
	NotAcceptable       int `json:"NOT_ACCEPTABLE"`
	UnprocessableEntity int `json:"UNPROCESSABLE_ENTITY"`
	RequestTimeout      int `json:"REQUEST_TIMEOUT"`
	Gone                int `json:"GONE"`
	PayloadTooLarge     int `json:"PAYLOAD_TOO_LARGE"`
	RateLimited         int `json:"RATE_LIMITED"`
	PlanLimitExceeded   int `json:"PLAN_LIMIT_EXCEEDED"`
	ServerError         int `json:"SERVER_ERROR"`
	BadGateway          int `json:"BAD_GATEWAY"`
	ServiceUnavailable  int `json:"SERVICE_UNAVAILABLE"`
	GatewayTimeout      int `json:"GATEWAY_TIMEOUT"`
}

// DefaultAPILimits mirrors the TS DEFAULT_API_LIMITS.
type DefaultAPILimits struct {
	RequestsPerMinute      int `json:"requestsPerMinute"`
	MinTimeBetweenRequests int `json:"minTimeBetweenRequests"`
	ConcurrentRequests     int `json:"concurrentRequests"`
}

// Catalog aggregates all embedded read-only configuration data.
// All fields are populated at init time from the embedded JSON and are
// immutable thereafter � safe for concurrent read without locking.
type Catalog struct {
	ProviderProfiles ProviderProfileMap `json:"providerProfiles"`
	HTTPStatus       HTTPStatus         `json:"httpStatus"`
	ProviderModels   json.RawMessage    `json:"providerModels"`   // Raw: Proxy-materialized model map
	ProviderRegistry json.RawMessage    `json:"providerRegistry"` // Raw: registry entries with functions stripped
	ProviderCatalog  json.RawMessage    `json:"providerCatalog"`  // Raw: OAuth/noauth/apikey catalogs
	Pricing          json.RawMessage    `json:"pricing"`          // Raw: DEFAULT_PRICING
	ZeroConfig       json.RawMessage    `json:"zeroConfig"`       // Raw: zero-config-providers.json
	AutoCatalogIDs   []string           `json:"autoCatalogIds"`   // Built-in auto/* catalog IDs
}

// ProviderProfileMap is the top-level PROVIDER_PROFILES map keyed by auth type.
type ProviderProfileMap map[string]ProviderProfile

var (
	catalogOnce sync.Once
	catalog     *Catalog
)

//go:embed embed/provider-profiles.json
var providerProfilesJSON []byte

//go:embed embed/http-status.json
var httpStatusJSON []byte

//go:embed embed/provider-models.json
var providerModelsJSON []byte

//go:embed embed/provider-registry.json
var providerRegistryJSON []byte

//go:embed embed/provider-catalog.json
var providerCatalogJSON []byte

//go:embed embed/pricing.json
var pricingJSON []byte

//go:embed embed/zero-config-providers.json
var zeroConfigJSON []byte

//go:embed embed/auto-catalog-ids.json
var autoCatalogIDsJSON []byte

func envOverrideInt(name string, fallback int) int {
	raw := strings.TrimSpace(os.Getenv(name))
	if raw == "" {
		return fallback
	}
	v, err := strconv.Atoi(raw)
	if err != nil || v < 0 {
		return fallback
	}
	return v
}

func applyProviderProfileEnvOverrides(profiles ProviderProfileMap) {
	apply := func(key, prefix string) {
		p, ok := profiles[key]
		if !ok {
			return
		}
		p.CircuitBreakerThreshold = envOverrideInt("OMNIROUTE_CIRCUIT_BREAKER_"+prefix+"_THRESHOLD", p.CircuitBreakerThreshold)
		p.CircuitBreakerReset = envOverrideInt("OMNIROUTE_CIRCUIT_BREAKER_"+prefix+"_RESET_MS", p.CircuitBreakerReset)
		p.ProviderFailureThreshold = envOverrideInt("OMNIROUTE_PROVIDER_BREAKER_"+prefix+"_FAILURE_THRESHOLD", p.ProviderFailureThreshold)
		p.ProviderFailureWindowMs = envOverrideInt("OMNIROUTE_PROVIDER_BREAKER_"+prefix+"_FAILURE_WINDOW_MS", p.ProviderFailureWindowMs)
		p.ProviderCooldownMs = envOverrideInt("OMNIROUTE_PROVIDER_BREAKER_"+prefix+"_COOLDOWN_MS", p.ProviderCooldownMs)
		p.DegradationThreshold = envOverrideInt("OMNIROUTE_PROVIDER_BREAKER_"+prefix+"_DEGRADATION_THRESHOLD", p.DegradationThreshold)
		p.MaxBackoffMultiplier = envOverrideInt("OMNIROUTE_PROVIDER_BREAKER_"+prefix+"_MAX_BACKOFF_MULTIPLIER", p.MaxBackoffMultiplier)
		p.BackoffEscalationCount = envOverrideInt("OMNIROUTE_PROVIDER_BREAKER_"+prefix+"_BACKOFF_ESCALATION_COUNT", p.BackoffEscalationCount)
		profiles[key] = p
	}
	apply("oauth", "OAUTH")
	apply("apikey", "API_KEY")
	apply("local", "LOCAL")
}

// GetCatalog returns the singleton Catalog, lazily initialized from embedded JSON.
func GetCatalog() *Catalog {
	catalogOnce.Do(func() {
		catalog = &Catalog{}
		if err := json.Unmarshal(providerProfilesJSON, &catalog.ProviderProfiles); err != nil {
			panic("config: failed to parse provider-profiles.json: " + err.Error())
		}
		applyProviderProfileEnvOverrides(catalog.ProviderProfiles)
		if err := json.Unmarshal(httpStatusJSON, &catalog.HTTPStatus); err != nil {
			panic("config: failed to parse http-status.json: " + err.Error())
		}
		if err := json.Unmarshal(autoCatalogIDsJSON, &catalog.AutoCatalogIDs); err != nil {
			panic("config: failed to parse auto-catalog-ids.json: " + err.Error())
		}
		catalog.ProviderModels = providerModelsJSON
		catalog.ProviderRegistry = providerRegistryJSON
		catalog.ProviderCatalog = providerCatalogJSON
		catalog.Pricing = pricingJSON
		catalog.ZeroConfig = zeroConfigJSON
	})
	return catalog
}

// DefaultAPILimitsValue returns the TS DEFAULT_API_LIMITS values.
// Kept in sync with open-sse/config/constants.ts DEFAULT_API_LIMITS.
func DefaultAPILimitsValue() DefaultAPILimits {
	return DefaultAPILimits{
		RequestsPerMinute:      60,
		MinTimeBetweenRequests: 350,
		ConcurrentRequests:     6,
	}
}

// MaxToolsLimitValue returns the TS MAX_TOOLS_LIMIT constant.
// Kept in sync with open-sse/config/constants.ts MAX_TOOLS_LIMIT.
func MaxToolsLimitValue() int {
	return 128
}

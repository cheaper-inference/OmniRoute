package gateway

import (
	"context"
	"encoding/json"
	"errors"
	"log/slog"
	"net/http"
	"os"
	"slices"
	"strings"
	"sync"
	"sync/atomic"
	"time"

	"github.com/google/uuid"
	"golang.org/x/sync/singleflight"

	"omniroute/internal/config"
	"omniroute/internal/executor"
	"omniroute/internal/resilience"
	"omniroute/internal/sse"
	"omniroute/internal/store"
	"omniroute/internal/translator"
	_ "omniroute/internal/translator/request"
	_ "omniroute/internal/translator/response"
)

const (
	defaultMaxRequestBodyBytes = 50 << 20 // 50 MiB (matches bodySizeGuard.ts MAX_BODY_BYTES_LLM_API)
	defaultMaxResponseBytes    = 32 << 20 // 32 MiB
)

func resolveMaxRequestBodyBytes() int64 {
	if raw := strings.TrimSpace(os.Getenv("OMNIROUTE_CHAT_HARD_MAX_BODY_BYTES")); raw != "" {
		if v := parsePositiveEnvInt64("OMNIROUTE_CHAT_HARD_MAX_BODY_BYTES", 0); v > 0 {
			return v
		}
	}
	if raw := strings.TrimSpace(os.Getenv("MAX_BODY_SIZE_BYTES")); raw != "" {
		if v := parsePositiveEnvInt64("MAX_BODY_SIZE_BYTES", 0); v > 0 {
			return v
		}
	}
	return defaultMaxRequestBodyBytes
}

type registryModelEntry struct {
	ID                       string   `json:"id"`
	Name                     string   `json:"name"`
	ContextLength            int      `json:"contextLength"`
	MaxInputTokens           int      `json:"maxInputTokens"`
	MaxOutputTokens          int      `json:"maxOutputTokens"`
	SupportsVision           *bool    `json:"supportsVision"`
	SupportsReasoning        *bool    `json:"supportsReasoning"`
	SupportsThinking         *bool    `json:"supportsThinking"`
	ToolCalling              *bool    `json:"toolCalling"`
	SupportedThinkingEfforts []string `json:"supportedThinkingEfforts"`
	TargetFormat             string   `json:"targetFormat"`
	UnsupportedParams        []string `json:"unsupportedParams"`
	RequiresProviderPrefix   bool     `json:"requiresProviderPrefix"`
}

type registryProviderEntry struct {
	ID                   string               `json:"id"`
	Alias                string               `json:"alias"`
	AuthType             string               `json:"authType"`
	AuthHeader           string               `json:"authHeader"`
	AuthPrefix           string               `json:"authPrefix"`
	BaseURL              string               `json:"baseUrl"`
	Executor             string               `json:"executor"`
	Format               string               `json:"format"`
	DefaultContextLength int                  `json:"defaultContextLength"`
	ExtraHeaders         map[string]string    `json:"extraHeaders"`
	URLSuffix            string               `json:"urlSuffix"`
	PassthroughModels    bool                 `json:"passthroughModels"`
	Models               []registryModelEntry `json:"models"`
}

type catalogProviderMeta struct {
	ID    string `json:"id"`
	Alias string `json:"alias"`
	Name  string `json:"name"`
}

// GatewayDeps configures dependencies for NewGateway.
type GatewayDeps struct {
	DB                   *store.DB
	Store                *store.GatewayStore
	UsageWriter          *store.GatewayUsageWriter
	CircuitBreakers      *resilience.CircuitBreakerRegistry
	Cooldowns            *resilience.CooldownTracker
	AccountFallback      *resilience.AccountFallback
	Deduplicator         *resilience.RequestDeduplicator
	Idempotency          *resilience.IdempotencyLayer
	RateLimiter          *resilience.CompositeRateLimiter
	Semaphores           *resilience.SemaphoreManager
	OAuthManager         *executor.OAuthTokenManager
	FallbackProxy        *FallbackProxy
	Bifrost              *BifrostClient
	Catalog              *config.Catalog
	HTTPClient           *http.Client
	Logger               *slog.Logger
	DisableFallbackProxy bool
	OwnsDB               bool
	OwnsUsageWriter      bool
	OwnsRateLimiter      bool
}

// Gateway holds runtime dependencies for the Go HTTP data plane.
type Gateway struct {
	db              *store.DB
	store           *store.GatewayStore
	usageWriter     *store.GatewayUsageWriter
	circuitBreakers *resilience.CircuitBreakerRegistry
	cooldowns       *resilience.CooldownTracker
	accountFallback *resilience.AccountFallback
	deduplicator    *resilience.RequestDeduplicator
	idempotency     *resilience.IdempotencyLayer
	rateLimiter     *resilience.CompositeRateLimiter
	semaphores      *resilience.SemaphoreManager
	oauthManager    *executor.OAuthTokenManager
	fallbackProxy   *FallbackProxy
	bifrost         *BifrostClient
	catalog         *config.Catalog
	httpClient      *http.Client
	logger          *slog.Logger
	auth            *GatewayAuth
	sanitizer       *sse.Sanitizer
	usageExtractor  *sse.UsageExtractor
	chatAdmission   *chatAdmissionController

	comboRoutersMu sync.Mutex
	comboRouters   map[string]*ComboRouter

	hasCustomHTTPClient bool
	ownsDB              bool
	ownsUsageWriter     bool
	ownsRateLimiter     bool

	closeOnce sync.Once
	closeErr  error

	catalogOnce      sync.Once
	providerRegistry map[string]registryProviderEntry
	providerModels   map[string][]registryModelEntry
	aliasToProvider  map[string]string
	providerToAlias  map[string]string
	noAuthProviders  map[string]catalogProviderMeta

	// Models catalog cache (5s TTL + singleflight for thundering herd protection)
	modelsCacheMu       sync.RWMutex
	modelsCache         atomic.Pointer[modelsCacheEntry]
	modelsCacheTTL      time.Duration
	modelsCacheDisabled atomic.Bool
	modelsCacheGroup    singleflight.Group
}

var (
	defaultGatewayMu sync.Mutex
	defaultGateway   *Gateway
)

// NewGateway constructs a Gateway with caller-supplied or default dependencies.
func NewGateway(deps GatewayDeps) *Gateway {
	translator.InitTranslators()

	cat := deps.Catalog
	if cat == nil {
		cat = config.GetCatalog()
	}

	gwStore := deps.Store
	if gwStore == nil && deps.DB != nil {
		gwStore = store.NewGatewayStore(deps.DB)
	}

	cb := deps.CircuitBreakers
	if cb == nil {
		if deps.DB != nil && deps.DB.DB != nil {
			cb = resilience.NewCircuitBreakerRegistry(deps.DB.DB)
		} else {
			cb = resilience.NewCircuitBreakerRegistry(nil)
		}
	}

	cooldowns := deps.Cooldowns
	if cooldowns == nil {
		cooldowns = resilience.NewCooldownTracker(nil, nil)
	}

	acctFallback := deps.AccountFallback
	if acctFallback == nil {
		acctFallback = resilience.NewAccountFallback()
	}

	dedup := deps.Deduplicator
	if dedup == nil {
		dedup = resilience.NewRequestDeduplicator(resilience.DefaultDedupConfig())
	}

	idemp := deps.Idempotency
	if idemp == nil {
		idemp = resilience.NewIdempotencyLayer(1000, 5*time.Second)
	}

	sems := deps.Semaphores
	if sems == nil {
		sems = resilience.NewSemaphoreManager(6)
	}

	oauthMgr := deps.OAuthManager
	if oauthMgr == nil {
		oauthMgr = executor.NewOAuthTokenManager(nil, nil)
	}

	fbProxy := deps.FallbackProxy
	if fbProxy == nil && !deps.DisableFallbackProxy {
		fbProxy = NewFallbackProxy()
	}

	bifrost := deps.Bifrost
	if bifrost == nil {
		bifrost = NewBifrostClientFromEnv()
	}

	client := deps.HTTPClient
	if client == nil {
		tr := executor.NewHTTPTransport(executor.HTTPTransportConfig{
			MaxIdleConns:          100,
			MaxIdleConnsPerHost:   20,
			IdleConnTimeout:       90 * time.Second,
			ResponseHeaderTimeout: 60 * time.Second,
			AllowPrivateIPs:       false,
		})
		client = &http.Client{
			Transport: tr,
			CheckRedirect: func(*http.Request, []*http.Request) error {
				return http.ErrUseLastResponse
			},
		}
	}

	logger := deps.Logger
	if logger == nil {
		logger = slog.Default()
	}

	rl := deps.RateLimiter
	ownsRL := deps.OwnsRateLimiter
	if rl == nil {
		var err error
		rl, err = resilience.NewCompositeRateLimiter(context.Background())
		if err == nil {
			ownsRL = true
		}
	}

	gw := &Gateway{
		db:                  deps.DB,
		store:               gwStore,
		usageWriter:         deps.UsageWriter,
		circuitBreakers:     cb,
		cooldowns:           cooldowns,
		accountFallback:     acctFallback,
		deduplicator:        dedup,
		idempotency:         idemp,
		rateLimiter:         rl,
		semaphores:          sems,
		oauthManager:        oauthMgr,
		fallbackProxy:       fbProxy,
		bifrost:             bifrost,
		catalog:             cat,
		httpClient:          client,
		logger:              logger,
		sanitizer:           sse.NewSanitizer(),
		usageExtractor:      sse.NewUsageExtractor(),
		comboRouters:        make(map[string]*ComboRouter),
		hasCustomHTTPClient: deps.HTTPClient != nil,
		ownsDB:              deps.OwnsDB,
		ownsUsageWriter:     deps.OwnsUsageWriter,
		ownsRateLimiter:     ownsRL,
		modelsCacheTTL:      5 * time.Second, // default 5s TTL for models catalog cache
	}
	gw.auth = NewGatewayAuth(gwStore, fbProxy)
	return gw
}

// initDefaultGateway lazily initializes the process-wide default Gateway on
// the first inference or /v1/models request (never on /_go_health or 404/405).
func initDefaultGateway() (*Gateway, error) {
	defaultGatewayMu.Lock()
	defer defaultGatewayMu.Unlock()

	if defaultGateway != nil {
		return defaultGateway, nil
	}

	db, err := store.OpenGatewayDB("")
	if err != nil {
		return nil, err
	}

	writer, err := store.OpenGatewayUsageWriter("")
	if err != nil {
		_ = db.Close()
		return nil, err
	}

	defaultGateway = NewGateway(GatewayDeps{
		DB:              db,
		Store:           store.NewGatewayStore(db),
		UsageWriter:     writer,
		OwnsDB:          true,
		OwnsUsageWriter: true,
		OwnsRateLimiter: true,
	})
	return defaultGateway, nil
}

// Close releases any resources owned by this Gateway instance.
func (g *Gateway) Close() error {
	if g == nil {
		return nil
	}
	g.closeOnce.Do(func() {
		var errs []error
		if g.ownsUsageWriter && g.usageWriter != nil {
			if err := g.usageWriter.Close(); err != nil {
				errs = append(errs, err)
			}
		}
		if g.ownsRateLimiter && g.rateLimiter != nil {
			if err := g.rateLimiter.Close(); err != nil {
				errs = append(errs, err)
			}
		}
		if g.ownsDB && g.db != nil {
			if err := g.db.Close(); err != nil {
				errs = append(errs, err)
			}
		}
		if g.httpClient != nil {
			g.httpClient.CloseIdleConnections()
		}
		if len(errs) > 0 {
			g.closeErr = errors.Join(errs...)
		}
	})
	return g.closeErr
}

func (g *Gateway) ensureCatalogParsed() {
	g.catalogOnce.Do(func() {
		g.providerRegistry = make(map[string]registryProviderEntry)
		g.providerModels = make(map[string][]registryModelEntry)
		g.aliasToProvider = make(map[string]string)
		g.providerToAlias = make(map[string]string)
		g.noAuthProviders = make(map[string]catalogProviderMeta)

		if g.catalog == nil {
			return
		}

		if len(g.catalog.ProviderRegistry) > 0 {
			_ = json.Unmarshal(g.catalog.ProviderRegistry, &g.providerRegistry)
		}
		if len(g.catalog.ProviderModels) > 0 {
			_ = json.Unmarshal(g.catalog.ProviderModels, &g.providerModels)
		}

		var catRaw struct {
			APIKey map[string]catalogProviderMeta `json:"apikey"`
			OAuth  map[string]catalogProviderMeta `json:"oauth"`
			NoAuth map[string]catalogProviderMeta `json:"noauth"`
		}
		if len(g.catalog.ProviderCatalog) > 0 {
			if json.Unmarshal(g.catalog.ProviderCatalog, &catRaw) == nil {
				for id, meta := range catRaw.APIKey {
					g.registerAlias(id, meta.Alias)
				}
				for id, meta := range catRaw.OAuth {
					g.registerAlias(id, meta.Alias)
				}
				for id, meta := range catRaw.NoAuth {
					g.registerAlias(id, meta.Alias)
					g.noAuthProviders[id] = meta
				}
			}
		}
		for id, entry := range g.providerRegistry {
			g.registerAlias(id, entry.Alias)
		}
	})
}

func (g *Gateway) registerAlias(providerID, alias string) {
	if providerID == "" {
		return
	}
	if alias == "" {
		alias = providerID
	}
	g.providerToAlias[providerID] = alias
	g.aliasToProvider[alias] = providerID
	g.aliasToProvider[providerID] = providerID
}

func (g *Gateway) resolveCanonicalProvider(idOrAlias string) string {
	g.ensureCatalogParsed()
	if canonical, ok := g.aliasToProvider[idOrAlias]; ok && canonical != "" {
		return canonical
	}
	return idOrAlias
}

func (g *Gateway) getProviderAlias(providerID string) string {
	g.ensureCatalogParsed()
	if alias, ok := g.providerToAlias[providerID]; ok && alias != "" {
		return alias
	}
	return providerID
}

func (g *Gateway) getRegistryEntry(provider string) (registryProviderEntry, bool) {
	g.ensureCatalogParsed()
	if entry, ok := g.providerRegistry[provider]; ok {
		return entry, true
	}
	canonical := g.resolveCanonicalProvider(provider)
	entry, ok := g.providerRegistry[canonical]
	return entry, ok
}

func (g *Gateway) isBucketAProvider(providerID string) bool {
	entry, ok := g.getRegistryEntry(providerID)
	if !ok {
		return false
	}
	if entry.Format == "custom" {
		return false
	}
	switch entry.Executor {
	case "", "default", "muse-code", "ollama-cloud", "digitalocean":
		return true
	}
	switch entry.ID {
	case "muse-code", "ollama-cloud", "digitalocean":
		return true
	}
	return false
}

func (g *Gateway) getComboRouter(comboName string, strategy RoutingStrategy) *ComboRouter {
	g.comboRoutersMu.Lock()
	defer g.comboRoutersMu.Unlock()
	if g.comboRouters == nil {
		g.comboRouters = make(map[string]*ComboRouter)
	}
	if router, ok := g.comboRouters[comboName]; ok && router != nil {
		return router
	}
	router := NewComboRouter(&ComboConfig{Strategy: strategy})
	g.comboRouters[comboName] = router
	return router
}

func (g *Gateway) lookupBareModelProvider(modelID string, settings *store.GatewaySettings) string {
	if modelID == "" {
		return ""
	}
	if settings != nil && len(settings.CustomModels) > 0 {
		keys := make([]string, 0, len(settings.CustomModels))
		for k := range settings.CustomModels {
			keys = append(keys, k)
		}
		slices.Sort(keys)
		for _, provKey := range keys {
			for _, cm := range settings.CustomModels[provKey] {
				if cm.ID == modelID && !cm.IsHidden && !isModelHiddenInSettings(settings, provKey, cm.ID) {
					return provKey
				}
			}
		}
	}

	g.ensureCatalogParsed()

	// Check providerRegistry (canonical providers), preferring Bucket A providers first.
	regKeys := make([]string, 0, len(g.providerRegistry))
	for k := range g.providerRegistry {
		regKeys = append(regKeys, k)
	}
	slices.Sort(regKeys)

	var fallbackMatch string
	for _, provID := range regKeys {
		entry := g.providerRegistry[provID]
		if isProviderBlocked(settings, provID, entry.Alias) || isModelHiddenInSettings(settings, provID, modelID) {
			continue
		}
		for _, m := range entry.Models {
			if m.ID == modelID && !m.RequiresProviderPrefix {
				if g.isBucketAProvider(provID) {
					return provID
				}
				if fallbackMatch == "" {
					fallbackMatch = provID
				}
				break
			}
		}
	}

	// Check providerModels (alias-keyed model lists), preferring Bucket A providers first.
	pmKeys := make([]string, 0, len(g.providerModels))
	for k := range g.providerModels {
		pmKeys = append(pmKeys, k)
	}
	slices.Sort(pmKeys)

	for _, provKey := range pmKeys {
		canonical := g.resolveCanonicalProvider(provKey)
		alias := g.getProviderAlias(canonical)
		if isProviderBlocked(settings, canonical, alias) ||
			isModelHiddenInSettings(settings, canonical, modelID) ||
			isModelHiddenInSettings(settings, alias, modelID) {
			continue
		}
		for _, m := range g.providerModels[provKey] {
			if m.ID == modelID && !m.RequiresProviderPrefix {
				if g.isBucketAProvider(canonical) {
					return canonical
				}
				if fallbackMatch == "" {
					fallbackMatch = canonical
				}
				break
			}
		}
	}

	return fallbackMatch
}

func isRateLimitAutoEnabled(settings *store.GatewaySettings) bool {
	if raw := strings.TrimSpace(os.Getenv("RATE_LIMIT_AUTO_ENABLE")); raw != "" {
		if strings.EqualFold(raw, "false") || raw == "0" {
			return false
		}
	}
	if settings != nil && !settings.ResilienceSettings.RequestQueue.AutoEnableApiKeyProviders {
		return false
	}
	return true
}

func newCorrelationID() string {
	return uuid.NewString()
}

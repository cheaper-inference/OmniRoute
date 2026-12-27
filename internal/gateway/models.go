package gateway

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"net/http"
	"net/url"
	"os"
	"slices"
	"strconv"
	"strings"
	"time"
	"unicode/utf8"

	"omniroute/internal/store"
)

const omniRouteVersion = "3.8.56"

func isCodexModelCatalogClient(r *http.Request) bool {
	if r == nil {
		return false
	}
	originator := strings.ToLower(strings.TrimSpace(r.Header.Get("originator")))
	if strings.HasPrefix(originator, "codex") {
		return true
	}
	ua := strings.ToLower(strings.TrimSpace(r.Header.Get("user-agent")))
	return strings.HasPrefix(ua, "codex")
}

type modelsCacheEntry struct {
	data      []map[string]any
	expiresAt time.Time
	cacheKey  string
}

const maxCatalogPageLimit = 10_000

var validCatalogCapabilities = map[string]bool{
	"attachment":        true,
	"reasoning":         true,
	"structured_output": true,
	"temperature":       true,
	"thinking":          true,
	"tool_calling":      true,
	"vision":            true,
}

var validCatalogKinds = map[string]bool{
	"chat":       true,
	"audio":      true,
	"embedding":  true,
	"image":      true,
	"moderation": true,
	"music":      true,
	"rerank":     true,
	"video":      true,
}

type modelCatalogFilters struct {
	capabilities []string
	minContext   *int
	kind         string
	query        string
}

func (g *Gateway) handleModels(w http.ResponseWriter, r *http.Request) {
	correlationID := resolveCorrelationID(r)
	w.Header().Set(HeaderCorrelationID, correlationID)
	w.Header().Set(HeaderVersion, omniRouteVersion)

	if r.Method == http.MethodOptions {
		w.WriteHeader(http.StatusNoContent)
		return
	}
	if r.Method == http.MethodHead {
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		return
	}

	gw := g
	if gw == nil {
		var err error
		gw, err = initDefaultGateway()
		if err != nil {
			writeJSONError(w, http.StatusInternalServerError, "Failed to initialize gateway", nil)
			return
		}
	}

	ctx := r.Context()
	var settings *store.GatewaySettings
	if gw.store != nil {
		settings, _ = gw.store.GetGatewaySettings(ctx)
	}

	authCtx, rej := gw.auth.Authenticate(r, settings)
	if rej != nil {
		writeAuthRejection(w, rej)
		return
	}
	if authCtx != nil && authCtx.DelegateFallback {
		gw.fallbackProxy.ProxyRequest(w, r, "models", nil, correlationID)
		return
	}

	q := r.URL.Query()
	if q.Get("catalog") == "codex" || isCodexModelCatalogClient(r) || (settings != nil && settings.HidePaidModels) {
		gw.fallbackProxy.ProxyRequest(w, r, "models", nil, correlationID)
		return
	}

	filters, hasDiscovery, filterErr := parseModelsDiscoveryFilters(q)
	if filterErr != "" {
		writeJSONError(w, http.StatusBadRequest, filterErr, nil)
		return
	}
	if filters.kind != "" && filters.kind != "chat" {
		gw.fallbackProxy.ProxyRequest(w, r, "models", nil, correlationID)
		return
	}

	// Check for cache bypass via Cache-Control: no-cache
	cacheControl := r.Header.Get("Cache-Control")
	bypassCache := strings.Contains(strings.ToLower(cacheControl), "no-cache")

	// Get or build the full catalog (cached for 5s by default)
	rows, buildErr := gw.getOrBuildModelsCatalog(ctx, authCtx, settings, q, bypassCache)
	if buildErr != nil {
		writeJSONError(w, http.StatusInternalServerError, "Failed to load models catalog", nil)
		return
	}

	if hasDiscovery {
		rows = applyModelsDiscoveryFilters(rows, filters)
	}

	after := strings.TrimSpace(q.Get("after"))
	limit := parseCatalogLimit(q.Get("limit"))
	paged, hasMore, lastID := paginateModelRows(rows, after, limit)

	respPayload := map[string]any{
		"object": "list",
		"data":   paged,
	}
	if after != "" || limit > 0 {
		respPayload["has_more"] = hasMore
		if lastID != "" {
			respPayload["last_id"] = lastID
		}
	}

	encoded, err := json.Marshal(respPayload)
	if err != nil {
		writeJSONError(w, http.StatusInternalServerError, "Failed to serialize models catalog", nil)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("Content-Length", strconv.Itoa(len(encoded)))
	w.WriteHeader(http.StatusOK)
	_, _ = w.Write(encoded)
}

// getOrBuildModelsCatalog returns the full models catalog, using a 5s TTL cache
// with singleflight to prevent thundering herd. The cache key includes the query
// parameters that affect the catalog output (prefix, capability, etc.). Returns a
// cloned slice to avoid data races. The cache is bypassed if bypassCache is true
// or if the cache is disabled via SetModelsCacheDisabled.
func (g *Gateway) getOrBuildModelsCatalog(
	ctx context.Context,
	authCtx *AuthContext,
	settings *store.GatewaySettings,
	q url.Values,
	bypassCache bool,
) ([]map[string]any, error) {
	hasUnidentifiableKey := authCtx != nil && authCtx.APIKey != nil && authCtx.APIKey.ID == ""
	if g.modelsCacheDisabled.Load() || bypassCache || hasUnidentifiableKey {
		return g.buildModelsCatalog(rFromContext(ctx), authCtx, settings, q)
	}

	// Build a cache key from the query parameters, API-key identity, and
	// settings that affect catalog visibility so restricted callers can never
	// receive another caller's cached rows.
	cacheKey := buildModelsCacheKey(q, authCtx, settings)

	// Fast path: check if we have a valid cached entry
	if entry := g.modelsCache.Load(); entry != nil && time.Now().Before(entry.expiresAt) && entry.cacheKey == cacheKey {
		return cloneModelRows(entry.data), nil
	}

	// Slow path: use singleflight to build the catalog once
	v, err, _ := g.modelsCacheGroup.Do(cacheKey, func() (any, error) {
		// Double-check after acquiring the lock
		if entry := g.modelsCache.Load(); entry != nil && time.Now().Before(entry.expiresAt) && entry.cacheKey == cacheKey {
			return cloneModelRows(entry.data), nil
		}

		// Build the catalog (need a request-like object for buildModelsCatalog)
		req := rFromContext(ctx)
		rows, buildErr := g.buildModelsCatalog(req, authCtx, settings, q)
		if buildErr != nil {
			return nil, buildErr
		}

		// Store in cache with TTL
		ttl := g.modelsCacheTTL
		if ttl <= 0 {
			ttl = 5 * time.Second
		}
		g.modelsCache.Store(&modelsCacheEntry{
			data:      rows,
			expiresAt: time.Now().Add(ttl),
			cacheKey:  cacheKey,
		})
		return cloneModelRows(rows), nil
	})

	if err != nil {
		return nil, err
	}

	return cloneModelRows(v.([]map[string]any)), nil
}

func resolveModelsPrefixMode(q url.Values, settings *store.GatewaySettings) string {
	explicit := strings.TrimSpace(q.Get("prefix"))
	if explicit == "alias" || explicit == "canonical" || explicit == "dual" {
		return explicit
	}
	if settings != nil && settings.LeanCatalog {
		return "canonical"
	}
	if settings != nil {
		if mode := strings.TrimSpace(settings.ModelsCatalogPrefixMode); mode == "alias" || mode == "canonical" {
			return mode
		}
	}
	if mode := strings.TrimSpace(os.Getenv("MODELS_CATALOG_PREFIX_MODE")); mode == "alias" || mode == "canonical" {
		return mode
	}
	return "dual"
}

// buildModelsCacheKey builds a cache key from query parameters, API key scope
// identity, and catalog visibility flags.
func buildModelsCacheKey(q url.Values, authCtx *AuthContext, settings *store.GatewaySettings) string {
	var keys []string
	keys = append(keys, "prefix="+url.QueryEscape(resolveModelsPrefixMode(q, settings)))
	for _, k := range []string{"capability", "min_context", "kind", "q"} {
		if vals := q[k]; len(vals) > 0 {
			keys = append(keys, url.QueryEscape(k)+"="+url.QueryEscape(vals[0]))
		}
	}
	if authCtx != nil && authCtx.APIKey != nil && authCtx.APIKey.ID != "" {
		keys = append(keys, "key="+url.QueryEscape(authCtx.APIKey.ID))
		keys = append(keys, "scope="+apiKeyCatalogScopeHash(authCtx.APIKey))
	}
	if settings != nil && settings.ExposeCombosOnly {
		keys = append(keys, "combos_only=1")
	}
	if shouldHideAutoCatalog(settings) {
		keys = append(keys, "hide_auto=1")
	}
	if settings != nil && settings.HidePaidModels {
		keys = append(keys, "hide_paid=1")
	}
	return "models-catalog?" + strings.Join(keys, "&")
}

// apiKeyCatalogScopeHash fingerprints a key's current catalog-relevant grants
// so narrowing allowed_connections/models/combos invalidates cache reuse and
// avoids joining an in-flight build started under prior grants.
func apiKeyCatalogScopeHash(ak *store.GatewayAPIKey) string {
	sorted := func(in []string) []string {
		if len(in) == 0 {
			return nil
		}
		cp := slices.Clone(in)
		slices.Sort(cp)
		return cp
	}
	payload, _ := json.Marshal(struct {
		Mode                   string   `json:"mode"`
		AllowedConnections     []string `json:"conn,omitempty"`
		AllowedModels          []string `json:"allow,omitempty"`
		BlockedModels          []string `json:"block,omitempty"`
		AllowedCombos          []string `json:"combos,omitempty"`
		DisableNonPublicModels bool     `json:"nonpub,omitempty"`
	}{
		Mode:                   ak.ModelAccessMode,
		AllowedConnections:     sorted(ak.AllowedConnections),
		AllowedModels:          sorted(ak.AllowedModels),
		BlockedModels:          sorted(ak.BlockedModels),
		AllowedCombos:          sorted(ak.AllowedCombos),
		DisableNonPublicModels: ak.DisableNonPublicModels,
	})
	sum := sha256.Sum256(payload)
	return hex.EncodeToString(sum[:8])
}

// buildCacheKey preserves the query-only cache key helper for existing callers.
func buildCacheKey(q url.Values) string {
	return buildModelsCacheKey(q, nil, nil)
}

// cloneModelRows returns a deep copy of the model rows to prevent data races
// when the cached data is accessed concurrently.
func cloneModelRows(rows []map[string]any) []map[string]any {
	if rows == nil {
		return nil
	}
	cloned := make([]map[string]any, len(rows))
	for i, row := range rows {
		if row == nil {
			cloned[i] = nil
			continue
		}
		clonedRow := make(map[string]any, len(row))
		for k, v := range row {
			clonedRow[k] = v
		}
		cloned[i] = clonedRow
	}
	return cloned
}

// SetModelsCacheDisabled disables the models catalog cache (for testing).
func (g *Gateway) SetModelsCacheDisabled(disabled bool) {
	g.modelsCacheDisabled.Store(disabled)
}

// SetModelsCacheTTL sets the TTL for the models catalog cache (for testing).
func (g *Gateway) SetModelsCacheTTL(ttl time.Duration) {
	g.modelsCacheTTL = ttl
}

// rFromContext creates a minimal request-like object from context for catalog building.
// This is used when the cache is bypassed or during cache population.
func rFromContext(ctx context.Context) *http.Request {
	// Create a dummy request with empty query values
	req, _ := http.NewRequestWithContext(ctx, http.MethodGet, "/v1/models", nil)
	return req
}

func parseModelsDiscoveryFilters(q url.Values) (modelCatalogFilters, bool, string) {
	var f modelCatalogFilters
	hasDiscovery := q.Has("capability") || q.Has("min_context") || q.Has("kind") || q.Has("q")
	if !hasDiscovery {
		return f, false, ""
	}

	if q.Has("capability") {
		for _, raw := range q["capability"] {
			for part := range strings.SplitSeq(raw, ",") {
				capName := strings.TrimSpace(part)
				if capName == "" {
					continue
				}
				if !validCatalogCapabilities[capName] {
					return f, true, "Unknown capability: " + capName
				}
				f.capabilities = append(f.capabilities, capName)
			}
		}
	}

	if q.Has("min_context") {
		raw := strings.TrimSpace(q.Get("min_context"))
		val, err := strconv.Atoi(raw)
		if err != nil || val < 0 {
			return f, true, "min_context must be a non-negative integer"
		}
		f.minContext = &val
	}

	if q.Has("kind") {
		kind := strings.TrimSpace(q.Get("kind"))
		if !validCatalogKinds[kind] {
			return f, true, "Unknown kind: " + kind
		}
		f.kind = kind
	}

	if q.Has("q") {
		needle := strings.TrimSpace(q.Get("q"))
		if needle == "" {
			return f, true, "q must not be empty"
		}
		if utf8.RuneCountInString(needle) > 200 {
			return f, true, "q must be at most 200 characters"
		}
		f.query = strings.ToLower(needle)
	}

	return f, true, ""
}

func parseCatalogLimit(raw string) int {
	trimmed := strings.TrimSpace(raw)
	if trimmed == "" {
		return 0
	}
	v, err := strconv.Atoi(trimmed)
	if err != nil || v <= 0 {
		return 0
	}
	if v > maxCatalogPageLimit {
		return maxCatalogPageLimit
	}
	return v
}

func (g *Gateway) buildModelsCatalog(
	r *http.Request,
	authCtx *AuthContext,
	settings *store.GatewaySettings,
	q url.Values,
) ([]map[string]any, error) {
	g.ensureCatalogParsed()
	ctx := r.Context()
	nowUnix := time.Now().Unix()

	prefixMode := resolveModelsPrefixMode(q, settings)
	includeAlias := prefixMode != "canonical"
	includeCanonical := prefixMode != "alias"
	combosOnly := settings != nil && settings.ExposeCombosOnly

	var (
		connections []*store.GatewayProviderConnection
		nodes       []*store.GatewayProviderNode
		combos      []*store.GatewayCombo
		err         error
	)
	if g.store != nil {
		if connections, err = g.store.ListActiveProviderConnections(ctx, ""); err != nil {
			return nil, err
		}
		if nodes, err = g.store.ListProviderNodes(ctx); err != nil {
			return nil, err
		}
		if combos, err = g.store.ListCombos(ctx); err != nil {
			return nil, err
		}
	}

	nodeByID := make(map[string]*store.GatewayProviderNode, len(nodes))
	for _, n := range nodes {
		nodeByID[n.ID] = n
	}

	seen := make(map[string]struct{}, 256)
	rows := make([]map[string]any, 0, 128)
	addRow := func(row map[string]any) {
		id, _ := row["id"].(string)
		if id == "" {
			return
		}
		ownedBy, _ := row["owned_by"].(string)
		if combosOnly && ownedBy != "combo" {
			return
		}
		if _, dup := seen[id]; dup {
			return
		}
		if authCtx != nil && authCtx.APIKey != nil {
			ak := authCtx.APIKey
			if ownedBy == "combo" {
				if !isComboAllowedForKey(ak.AllowedCombos, id, id) {
					return
				}
			} else if ak.ModelAccessMode == "restricted" || len(ak.AllowedModels) > 0 {
				if !isModelAllowedForKey(ak.AllowedModels, id) {
					return
				}
			}
		}
		seen[id] = struct{}{}
		rows = append(rows, row)
	}

	// 0. Built-in auto/* combos (unless hidden or blocked in settings)
	blocked := blockedProviderSet(settings)
	hideAuto := shouldHideAutoCatalog(settings)
	hidePaid := settings != nil && settings.HidePaidModels
	if !hideAuto && !blocked["auto"] && g.catalog != nil {
		for _, autoID := range g.catalog.AutoCatalogIDs {
			if autoID == "" || (hidePaid && isPaidTierAutoID(autoID)) {
				continue
			}
			addRow(map[string]any{
				"id":         autoID,
				"object":     "model",
				"created":    nowUnix,
				"owned_by":   "combo",
				"permission": []any{},
				"root":       autoID,
				"parent":     nil,
			})
		}
	}

	// 1. Combos
	for _, combo := range combos {
		if !combo.Enabled || combo.IsHidden {
			continue
		}
		addRow(map[string]any{
			"id":         combo.Name,
			"object":     "model",
			"created":    nowUnix,
			"owned_by":   "combo",
			"permission": []any{},
			"root":       combo.Name,
			"parent":     nil,
		})
	}

	// 2. Active provider connections (plus custom nodes)
	activeProviders := make(map[string]bool, len(connections))
	for _, conn := range connections {
		if !conn.IsActive {
			continue
		}
		if authCtx != nil && authCtx.APIKey != nil && !IsConnectionAllowedForKey(authCtx.APIKey, conn.ID) {
			continue
		}
		activeProviders[conn.Provider] = true
	}

	for providerKey := range activeProviders {
		if node, isNode := nodeByID[providerKey]; isNode {
			owner := node.Prefix
			if owner == "" {
				owner = node.ID
			}
			g.appendNodeModels(owner, node, settings, nowUnix, addRow)
			continue
		}
		g.appendProviderModels(providerKey, settings, includeAlias, includeCanonical, nowUnix, addRow)
	}

	// 3. No-auth providers (unless blocked in settings or excluded by key connection restriction)
	eligibleNoAuth := make(map[string]bool)
	hasConnRestriction := authCtx != nil && authCtx.APIKey != nil && len(authCtx.APIKey.AllowedConnections) > 0 && !slices.Contains(authCtx.APIKey.AllowedConnections, "*")
	for id, meta := range g.noAuthProviders {
		if blocked[id] || (meta.Alias != "" && blocked[meta.Alias]) {
			continue
		}
		if hasConnRestriction {
			continue
		}
		eligibleNoAuth[id] = true
		if meta.Alias != "" {
			eligibleNoAuth[meta.Alias] = true
		}
		if activeProviders[id] {
			continue
		}
		g.appendProviderModels(id, settings, includeAlias, includeCanonical, nowUnix, addRow)
	}

	// Build fast lookup sets for eligible active providers (canonical + alias + node ID/prefix).
	eligibleProviders := make(map[string]bool, len(activeProviders)*2+len(eligibleNoAuth))
	for id := range eligibleNoAuth {
		eligibleProviders[id] = true
	}
	for pk := range activeProviders {
		eligibleProviders[pk] = true
		if node, isNode := nodeByID[pk]; isNode {
			if node.Prefix != "" {
				eligibleProviders[node.Prefix] = true
			}
		} else {
			canon := g.resolveCanonicalProvider(pk)
			eligibleProviders[canon] = true
			if al := g.getProviderAlias(canon); al != "" {
				eligibleProviders[al] = true
			}
		}
	}

	// 4. Custom models for eligible active/no-auth providers not already emitted
	if settings != nil {
		for providerKey, customList := range settings.CustomModels {
			canonicalKey := g.resolveCanonicalProvider(providerKey)
			alias := g.getProviderAlias(canonicalKey)
			// Gemini customModels entries only overlay manual display names onto
			// discovered/registry rows — they never create standalone catalog rows.
			if canonicalKey == "gemini" {
				continue
			}
			node, isNode := nodeByID[providerKey]
			if !eligibleProviders[providerKey] && !eligibleProviders[canonicalKey] && (alias == "" || !eligibleProviders[alias]) {
				continue
			}
			if !isNode && isProviderBlocked(settings, canonicalKey, alias) {
				continue
			}
			owner := canonicalKey
			if isNode {
				owner = node.ID
				if node.Prefix != "" {
					owner = node.Prefix
				}
			}
			for _, cm := range customList {
				if cm.IsHidden || isModelHiddenInSettings(settings, providerKey, cm.ID) ||
					(!isNode && isModelHiddenInSettings(settings, canonicalKey, cm.ID)) {
					continue
				}
				if strings.Contains(cm.ID, "/") {
					addRow(buildCustomCatalogRow(cm.ID, owner, cm, nowUnix))
					continue
				}
				if isNode {
					addRow(buildCustomCatalogRow(owner+"/"+cm.ID, owner, cm, nowUnix))
					continue
				}
				if includeAlias && alias != "" {
					addRow(buildCustomCatalogRow(alias+"/"+cm.ID, canonicalKey, cm, nowUnix))
				}
				if includeCanonical && canonicalKey != "" && (!includeAlias || canonicalKey != alias) {
					addRow(buildCustomCatalogRow(canonicalKey+"/"+cm.ID, canonicalKey, cm, nowUnix))
				}
			}
		}

		// 5. Model aliases (only expose aliases whose target provider is eligible and active)
		for aliasName, target := range settings.ModelAliases {
			if aliasName == "" || target == "" {
				continue
			}
			if slashIdx := strings.IndexByte(target, '/'); slashIdx > 0 {
				prefix := target[:slashIdx]
				canon := g.resolveCanonicalProvider(prefix)
				al := g.getProviderAlias(canon)
				_, isNode := nodeByID[prefix]
				if !eligibleProviders[prefix] && !eligibleProviders[canon] && (al == "" || !eligibleProviders[al]) {
					continue
				}
				if !isNode && isProviderBlocked(settings, canon, al) {
					continue
				}
			}
			addRow(map[string]any{
				"id":         aliasName,
				"object":     "model",
				"created":    nowUnix,
				"owned_by":   "alias",
				"permission": []any{},
				"root":       target,
				"parent":     nil,
			})
		}
	}

	slices.SortFunc(rows, func(a, b map[string]any) int {
		aID, _ := a["id"].(string)
		bID, _ := b["id"].(string)
		return strings.Compare(aID, bID)
	})

	return rows, nil
}

func (g *Gateway) appendNodeModels(
	owner string,
	node *store.GatewayProviderNode,
	settings *store.GatewaySettings,
	nowUnix int64,
	addRow func(map[string]any),
) {
	if settings != nil {
		for _, cm := range settings.CustomModels[node.ID] {
			if cm.IsHidden || isModelHiddenInSettings(settings, node.ID, cm.ID) {
				continue
			}
			addRow(buildCustomCatalogRow(owner+"/"+cm.ID, owner, cm, nowUnix))
		}
		for _, cm := range settings.CustomModels[owner] {
			if cm.IsHidden || isModelHiddenInSettings(settings, owner, cm.ID) {
				continue
			}
			addRow(buildCustomCatalogRow(owner+"/"+cm.ID, owner, cm, nowUnix))
		}
	}
}

func (g *Gateway) appendProviderModels(
	providerKey string,
	settings *store.GatewaySettings,
	includeAlias, includeCanonical bool,
	nowUnix int64,
	addRow func(map[string]any),
) {
	canonical := g.resolveCanonicalProvider(providerKey)
	alias := g.getProviderAlias(canonical)
	if isProviderBlocked(settings, canonical, alias) {
		return
	}

	models := g.providerModels[alias]
	if len(models) == 0 {
		models = g.providerModels[canonical]
	}
	if len(models) == 0 {
		if entry, ok := g.getRegistryEntry(canonical); ok {
			models = entry.Models
		}
	}

	manualNames := collectManualModelNames(settings, canonical, alias)
	customOverlays := collectCustomModelOverrides(settings, canonical, alias)
	mergedCustomIDs := make(map[string]bool)

	for _, m := range models {
		if m.ID == "" {
			continue
		}
		if isModelHiddenInSettings(settings, canonical, m.ID) || isModelHiddenInSettings(settings, alias, m.ID) {
			continue
		}
		if includeAlias && alias != "" {
			row := buildRegistryCatalogRow(alias+"/"+m.ID, canonical, m, nowUnix)
			if canonical == "gemini" {
				if name, ok := manualNames[m.ID]; ok {
					row["name"] = name
				}
			} else if cm, ok := customOverlays[m.ID]; ok {
				applyCustomModelOverlay(row, cm)
				mergedCustomIDs[m.ID] = true
			}
			addRow(row)
		}
		if includeCanonical && canonical != "" && (!includeAlias || canonical != alias) {
			row := buildRegistryCatalogRow(canonical+"/"+m.ID, canonical, m, nowUnix)
			if canonical == "gemini" {
				if name, ok := manualNames[m.ID]; ok {
					row["name"] = name
				}
			} else if cm, ok := customOverlays[m.ID]; ok {
				applyCustomModelOverlay(row, cm)
				mergedCustomIDs[m.ID] = true
			}
			addRow(row)
		}
	}

	if settings != nil && canonical != "gemini" {
		for _, cm := range settings.CustomModels[canonical] {
			if mergedCustomIDs[cm.ID] || cm.IsHidden || isModelHiddenInSettings(settings, canonical, cm.ID) {
				continue
			}
			if includeAlias && alias != "" {
				addRow(buildCustomCatalogRow(alias+"/"+cm.ID, canonical, cm, nowUnix))
			}
			if includeCanonical && canonical != "" && (!includeAlias || canonical != alias) {
				addRow(buildCustomCatalogRow(canonical+"/"+cm.ID, canonical, cm, nowUnix))
			}
		}
	}
}

func collectCustomModelOverrides(settings *store.GatewaySettings, canonical, alias string) map[string]store.GatewayCustomModel {
	if settings == nil || len(settings.CustomModels) == 0 {
		return nil
	}
	var out map[string]store.GatewayCustomModel
	addFrom := func(key string) {
		if key == "" {
			return
		}
		for _, cm := range settings.CustomModels[key] {
			if cm.IsHidden || cm.ID == "" {
				continue
			}
			if out == nil {
				out = make(map[string]store.GatewayCustomModel)
			}
			out[cm.ID] = cm
		}
	}
	if alias != "" && alias != canonical {
		addFrom(alias)
	}
	addFrom(canonical)
	return out
}

func applyCustomModelOverlay(row map[string]any, cm store.GatewayCustomModel) {
	if cm.Name != "" {
		row["name"] = cm.Name
	}
	if cm.InputTokenLimit != nil && *cm.InputTokenLimit > 0 {
		row["context_length"] = *cm.InputTokenLimit
	}
	if cm.OutputTokenLimit != nil && *cm.OutputTokenLimit > 0 {
		row["max_output_tokens"] = *cm.OutputTokenLimit
	}
	if cm.SupportsVision != nil || cm.SupportsThinking != nil {
		caps, _ := row["capabilities"].(map[string]any)
		if caps == nil {
			caps = make(map[string]any)
			row["capabilities"] = caps
		}
		if cm.SupportsVision != nil {
			caps["vision"] = *cm.SupportsVision
		}
		if cm.SupportsThinking != nil {
			caps["thinking"] = *cm.SupportsThinking
		}
	}
}

func shouldHideAutoCatalog(settings *store.GatewaySettings) bool {
	if settings == nil {
		return false
	}
	if settings.HideAutoCombos || settings.LeanCatalog {
		return true
	}
	return settings.AutoRoutingEnabled != nil && !*settings.AutoRoutingEnabled
}

func isPaidTierAutoID(autoID string) bool {
	if !strings.HasPrefix(autoID, "auto/") {
		return false
	}
	suffix := strings.TrimPrefix(autoID, "auto/")
	if strings.HasPrefix(suffix, "pro-") {
		return true
	}
	return strings.HasSuffix(suffix, ":pro")
}

func collectManualModelNames(settings *store.GatewaySettings, canonical, alias string) map[string]string {
	if settings == nil || len(settings.CustomModels) == 0 {
		return nil
	}
	var out map[string]string
	addFrom := func(key string) {
		if key == "" {
			return
		}
		for _, cm := range settings.CustomModels[key] {
			if cm.Source != "manual" || cm.IsHidden || cm.ID == "" {
				continue
			}
			name := strings.TrimSpace(cm.Name)
			if name == "" || name == cm.ID {
				continue
			}
			if out == nil {
				out = make(map[string]string)
			}
			out[cm.ID] = name
		}
	}
	addFrom(canonical)
	if alias != "" && alias != canonical {
		addFrom(alias)
	}
	return out
}

func buildRegistryCatalogRow(id, owner string, m registryModelEntry, nowUnix int64) map[string]any {
	row := map[string]any{
		"id":         id,
		"object":     "model",
		"created":    nowUnix,
		"owned_by":   owner,
		"permission": []any{},
		"root":       m.ID,
		"parent":     nil,
	}
	if m.Name != "" {
		row["name"] = m.Name
	}
	if m.ContextLength > 0 {
		row["context_length"] = m.ContextLength
	}
	if m.MaxOutputTokens > 0 {
		row["max_output_tokens"] = m.MaxOutputTokens
	}
	caps := make(map[string]any)
	if m.SupportsVision != nil {
		caps["vision"] = *m.SupportsVision
	}
	if m.SupportsReasoning != nil {
		caps["reasoning"] = *m.SupportsReasoning
	}
	if m.SupportsThinking != nil {
		caps["thinking"] = *m.SupportsThinking
	} else if len(m.SupportedThinkingEfforts) > 0 {
		caps["thinking"] = true
	}
	if m.ToolCalling != nil {
		caps["tool_calling"] = *m.ToolCalling
	}
	if len(caps) > 0 {
		row["capabilities"] = caps
	}
	return row
}

func buildCustomCatalogRow(id, owner string, cm store.GatewayCustomModel, nowUnix int64) map[string]any {
	row := map[string]any{
		"id":         id,
		"object":     "model",
		"created":    nowUnix,
		"owned_by":   owner,
		"permission": []any{},
		"root":       cm.ID,
		"parent":     nil,
	}
	if cm.Name != "" {
		row["name"] = cm.Name
	}
	if cm.InputTokenLimit != nil && *cm.InputTokenLimit > 0 {
		row["context_length"] = *cm.InputTokenLimit
	}
	if cm.OutputTokenLimit != nil && *cm.OutputTokenLimit > 0 {
		row["max_output_tokens"] = *cm.OutputTokenLimit
	}
	caps := make(map[string]any)
	if cm.SupportsVision != nil {
		caps["vision"] = *cm.SupportsVision
	}
	if cm.SupportsThinking != nil {
		caps["thinking"] = *cm.SupportsThinking
	}
	if len(caps) > 0 {
		row["capabilities"] = caps
	}
	return row
}

func blockedProviderSet(settings *store.GatewaySettings) map[string]bool {
	out := make(map[string]bool)
	if settings == nil || settings.RawSettings == nil {
		return out
	}
	raw, ok := settings.RawSettings["blockedProviders"].([]any)
	if !ok {
		return out
	}
	for _, item := range raw {
		if s, ok := item.(string); ok && s != "" {
			out[strings.ToLower(strings.TrimSpace(s))] = true
		}
	}
	return out
}

func isProviderBlocked(settings *store.GatewaySettings, canonical, alias string) bool {
	blocked := blockedProviderSet(settings)
	return blocked[strings.ToLower(canonical)] || (alias != "" && blocked[strings.ToLower(alias)])
}

func isModelHiddenInSettings(settings *store.GatewaySettings, provider, modelID string) bool {
	if settings == nil || len(settings.HiddenModels) == 0 {
		return false
	}
	if m := settings.HiddenModels[provider]; m != nil && m[modelID] {
		return true
	}
	return false
}

func applyModelsDiscoveryFilters(rows []map[string]any, f modelCatalogFilters) []map[string]any {
	out := make([]map[string]any, 0, len(rows))
	for _, row := range rows {
		if len(f.capabilities) > 0 {
			caps, _ := row["capabilities"].(map[string]any)
			if caps == nil {
				continue
			}
			matchedAll := true
			for _, capName := range f.capabilities {
				if v, ok := caps[capName].(bool); !ok || !v {
					matchedAll = false
					break
				}
			}
			if !matchedAll {
				continue
			}
		}
		if f.minContext != nil {
			ctxLen := intFromAny(row["context_length"])
			if ctxLen < *f.minContext {
				continue
			}
		}
		if f.kind != "" {
			rowKind, _ := row["type"].(string)
			if rowKind == "" {
				rowKind = "chat"
			}
			if rowKind != f.kind {
				continue
			}
		}
		if f.query != "" {
			id, _ := row["id"].(string)
			name, _ := row["name"].(string)
			if !strings.Contains(strings.ToLower(id), f.query) && !strings.Contains(strings.ToLower(name), f.query) {
				continue
			}
		}
		out = append(out, row)
	}
	return out
}

func paginateModelRows(rows []map[string]any, after string, limit int) (paged []map[string]any, hasMore bool, lastID string) {
	if after == "" && limit <= 0 {
		return rows, false, ""
	}
	start := 0
	if after != "" {
		for i, row := range rows {
			if id, _ := row["id"].(string); id == after {
				start = i + 1
				break
			}
		}
	}
	end := len(rows)
	if limit > 0 && start+limit < end {
		end = start + limit
		hasMore = true
	}
	if start > len(rows) {
		start = len(rows)
	}
	if end < start {
		end = start
	}
	paged = rows[start:end]
	if len(paged) > 0 {
		lastID, _ = paged[len(paged)-1]["id"].(string)
	}
	return paged, hasMore, lastID
}

func intFromAny(v any) int {
	switch n := v.(type) {
	case int:
		return n
	case int64:
		return int(n)
	case float64:
		return int(n)
	default:
		return 0
	}
}

package gateway

import (
	"crypto/hmac"
	"crypto/sha256"
	"crypto/subtle"
	"encoding/base64"
	"encoding/hex"
	"encoding/json"
	"net/http"
	"os"
	"strings"
	"time"

	"omniroute/internal/store"
)

// AuthContext holds the authenticated caller identity and policy metadata.
type AuthContext struct {
	Authenticated    bool
	Anonymous        bool
	DelegateFallback bool
	APIKey           *store.GatewayAPIKey
	RawKey           string
	AuthKind         string
	AuthID           string
	PeerLocality     string
}

// AuthRejection represents a pre-built HTTP auth/policy error response.
type AuthRejection struct {
	StatusCode int
	Headers    http.Header
	Body       []byte
}

// GatewayAuth authenticates client API requests and enforces API key policies.
type GatewayAuth struct {
	store         *store.GatewayStore
	fallbackProxy *FallbackProxy
}

// NewGatewayAuth creates a GatewayAuth instance.
func NewGatewayAuth(gwStore *store.GatewayStore, fbProxy *FallbackProxy) *GatewayAuth {
	return &GatewayAuth{
		store:         gwStore,
		fallbackProxy: fbProxy,
	}
}

// ExtractAPIKeyCandidates extracts candidate API keys in TS precedence order:
// Authorization: Bearer, x-api-key, x-goog-api-key.
func ExtractAPIKeyCandidates(r *http.Request) []string {
	if r == nil {
		return nil
	}
	seen := make(map[string]struct{}, 3)
	out := make([]string, 0, 3)
	add := func(v string) {
		trimmed := strings.TrimSpace(v)
		if trimmed == "" {
			return
		}
		if _, exists := seen[trimmed]; exists {
			return
		}
		seen[trimmed] = struct{}{}
		out = append(out, trimmed)
	}

	if auth := r.Header.Get("Authorization"); auth != "" {
		if len(auth) > 7 && strings.EqualFold(auth[:7], "Bearer ") {
			add(auth[7:])
		}
	}
	add(r.Header.Get("x-api-key"))
	add(r.Header.Get("x-goog-api-key"))
	return out
}

// HashAPIKeySHA256 returns the plain lowercase hex SHA-256 digest matching
// src/lib/db/apiKeys/secretAtRest.ts opaqueTokenFingerprint().
func HashAPIKeySHA256(rawKey string) string {
	sum := sha256.Sum256([]byte(rawKey))
	return hex.EncodeToString(sum[:])
}

// Authenticate validates the caller per src/shared/utils/clientApiRouteAuth.ts:86-103.
func (a *GatewayAuth) Authenticate(r *http.Request, settings *store.GatewaySettings) (*AuthContext, *AuthRejection) {
	authKind := strings.TrimSpace(r.Header.Get(HeaderAuthKind))
	authID := strings.TrimSpace(r.Header.Get(HeaderAuthID))
	peerLocality := strings.TrimSpace(r.Header.Get(HeaderPeerLocality))

	// Delegate SSO user identities to TS fallback handler so OIDC/shadow-key
	// re-authentication runs identically.
	if authKind == "sso_user" {
		return &AuthContext{
			Authenticated:    true,
			DelegateFallback: true,
			AuthKind:         authKind,
			AuthID:           authID,
			PeerLocality:     peerLocality,
		}, nil
	}

	candidates := ExtractAPIKeyCandidates(r)
	requireKey := isRequireAPIKeyEnabled(settings)

	if len(candidates) > 0 {
		for _, rawKey := range candidates {
			ak, found, active := a.lookupAndValidateKey(r, rawKey)
			if found && active {
				return &AuthContext{
					Authenticated: true,
					APIKey:        ak,
					RawKey:        rawKey,
					AuthKind:      "client_api_key",
					AuthID:        ak.ID,
					PeerLocality:  peerLocality,
				}, nil
			}
			// Inactive/banned/revoked/expired candidate: continue checking remaining
			// candidates (matches src/server/authz/policies/clientApi.ts:202-229).
		}

		// Candidate(s) presented, none matched DB.
		// When SSO/OIDC inference is enabled, do not degrade a JWT-shaped bearer
		// to anonymous under REQUIRE_API_KEY=false: delegate to TS so Entra/OIDC
		// verification remains authoritative and final.
		if !requireKey {
			if shouldDelegateJWTToSSO(settings, candidates[0]) {
				return &AuthContext{
					Authenticated:    true,
					DelegateFallback: true,
					AuthKind:         "sso_candidate",
					PeerLocality:     peerLocality,
				}, nil
			}
			// Honor REQUIRE_API_KEY=false (#2257): degrade stale/invalid key to anonymous.
			return &AuthContext{
				Authenticated: true,
				Anonymous:     true,
				AuthKind:      "anonymous",
				PeerLocality:  peerLocality,
			}, nil
		}
		return nil, buildAuthRejection(r, http.StatusUnauthorized, "authentication_error", "Invalid API key")
	}

	// No API key presented: check dashboard session cookie `auth_token`.
	if cookie, err := r.Cookie("auth_token"); err == nil && strings.TrimSpace(cookie.Value) != "" {
		jwtSecret := strings.TrimSpace(os.Getenv("JWT_SECRET"))
		if jwtSecret == "" {
			return &AuthContext{
				Authenticated:    true,
				DelegateFallback: true,
				AuthKind:         "cookie",
				PeerLocality:     peerLocality,
			}, nil
		}
		if verifyDashboardSessionHS256(cookie.Value, []byte(jwtSecret), settings) {
			return &AuthContext{
				Authenticated: true,
				AuthKind:      "dashboard_session",
				AuthID:        "dashboard",
				PeerLocality:  peerLocality,
			}, nil
		}
		if requireKey {
			return nil, buildAuthRejection(r, http.StatusUnauthorized, "authentication_error", "Authentication required")
		}
	}

	if !requireKey {
		return &AuthContext{
			Authenticated: true,
			Anonymous:     true,
			AuthKind:      "anonymous",
			PeerLocality:  peerLocality,
		}, nil
	}

	return nil, buildAuthRejection(r, http.StatusUnauthorized, "authentication_error", "Authentication required")
}

func looksLikeJWTBearer(token string) bool {
	parts := strings.Split(token, ".")
	if len(parts) != 3 {
		return false
	}
	return parts[0] != "" && parts[1] != "" && parts[2] != ""
}

func isSsoInferenceEnabled(settings *store.GatewaySettings) bool {
	if settings == nil || settings.RawSettings == nil {
		return false
	}
	if oidc, _ := settings.RawSettings["oidcInferenceEnabled"].(bool); oidc {
		return true
	}
	entraOn, _ := settings.RawSettings["entraSsoEnabled"].(bool)
	tenant, _ := settings.RawSettings["entraTenantId"].(string)
	audience, _ := settings.RawSettings["entraApiAudience"].(string)
	return entraOn && strings.TrimSpace(tenant) != "" && strings.TrimSpace(audience) != ""
}

func shouldDelegateJWTToSSO(settings *store.GatewaySettings, candidate string) bool {
	return looksLikeJWTBearer(candidate) && isSsoInferenceEnabled(settings)
}

// syntheticEnvAPIKeyID matches SYNTHETIC_ENV_API_KEY_ID in
// src/shared/constants/apiKeyIdentities.ts.
const syntheticEnvAPIKeyID = "env-key"

func matchesConfiguredEnvAPIKey(rawKey string) bool {
	if rawKey == "" {
		return false
	}
	envKey := strings.TrimSpace(os.Getenv("OMNIROUTE_API_KEY"))
	if envKey == "" {
		envKey = strings.TrimSpace(os.Getenv("ROUTER_API_KEY"))
	}
	if envKey == "" {
		return false
	}
	gotHash := sha256.Sum256([]byte(rawKey))
	wantHash := sha256.Sum256([]byte(envKey))
	return subtle.ConstantTimeCompare(gotHash[:], wantHash[:]) == 1
}

// syntheticEnvAPIKey mirrors the synthetic metadata built for the deployment-time
// env key in src/lib/db/apiKeys.ts::getApiKeyMetadata.
func syntheticEnvAPIKey() *store.GatewayAPIKey {
	return &store.GatewayAPIKey{
		ID:                syntheticEnvAPIKeyID,
		Name:              "Environment Key",
		ModelAccessMode:   "all",
		AllowedCombos:     []string{"*"},
		IsActive:          true,
		Scopes:            []string{"manage"},
		StreamDefaultMode: "legacy",
		CacheDefaultMode:  "legacy",
	}
}

func (a *GatewayAuth) lookupAndValidateKey(r *http.Request, rawKey string) (ak *store.GatewayAPIKey, found bool, active bool) {
	if matchesConfiguredEnvAPIKey(rawKey) {
		return syntheticEnvAPIKey(), true, true
	}
	if a == nil || a.store == nil {
		return nil, false, false
	}
	shaHex := HashAPIKeySHA256(rawKey)
	keyRow, err := a.store.GetGatewayAPIKeyByHashOrRaw(r.Context(), shaHex, rawKey)
	if err != nil || keyRow == nil {
		return nil, false, false
	}
	if !isGatewayKeyActive(keyRow, time.Now()) {
		return keyRow, true, false
	}
	return keyRow, true, true
}

func isGatewayKeyActive(ak *store.GatewayAPIKey, now time.Time) bool {
	if ak == nil || !ak.IsActive || ak.IsBanned || ak.RevokedAt != "" {
		return false
	}
	if ak.ExpiresAt != "" {
		if exp, ok := parseGatewayTimestamp(ak.ExpiresAt); ok && !now.Before(exp) {
			return false
		}
	}
	return true
}

func parseGatewayTimestamp(raw string) (time.Time, bool) {
	trimmed := strings.TrimSpace(raw)
	if trimmed == "" {
		return time.Time{}, false
	}
	for _, layout := range []string{
		time.RFC3339Nano,
		time.RFC3339,
		"2006-01-02 15:04:05",
		"2006-01-02T15:04:05",
	} {
		if t, err := time.Parse(layout, trimmed); err == nil {
			return t, true
		}
	}
	return time.Time{}, false
}

func isRequireAPIKeyEnabled(settings *store.GatewaySettings) bool {
	if settings != nil && settings.RequireAPIKey != nil {
		return *settings.RequireAPIKey
	}
	raw := strings.TrimSpace(strings.ToLower(os.Getenv("REQUIRE_API_KEY")))
	if raw == "" {
		return false
	}
	return raw == "true" || raw == "1" || raw == "yes"
}

// EnforceModelPolicy checks allowed_models, allowed_combos, model_access_mode,
// and scopes on the authenticated API key.
func EnforceModelPolicy(r *http.Request, auth *AuthContext, modelStr string, combo *store.GatewayCombo) *AuthRejection {
	if auth == nil || auth.APIKey == nil {
		return nil
	}
	ak := auth.APIKey

	// Scope check: if scopes are explicitly configured and contain an allowlist of
	// disallowed patterns, enforce policy scopes cleanly. Note: "policy:bypass-provider-quota"
	// is a capability scope, not a route restriction; only restrict if explicit endpoint/deny
	// scopes are unsupported.
	if combo != nil {
		if !isComboAllowedForKey(ak.AllowedCombos, combo.Name, modelStr) {
			return buildAuthRejection(r, http.StatusForbidden, "permission_error", "Combo \""+combo.Name+"\" is not allowed for this API key")
		}
		return nil
	}

	if ak.ModelAccessMode == "restricted" || len(ak.AllowedModels) > 0 {
		if !isModelAllowedForKey(ak.AllowedModels, modelStr) {
			return buildAuthRejection(r, http.StatusForbidden, "permission_error", "Model \""+modelStr+"\" is not allowed for this API key")
		}
	}
	return nil
}

// IsConnectionAllowedForKey checks allowed_connections on the API key.
func IsConnectionAllowedForKey(ak *store.GatewayAPIKey, connectionID string) bool {
	if ak == nil || len(ak.AllowedConnections) == 0 {
		return true
	}
	for _, allowed := range ak.AllowedConnections {
		if allowed == "*" || allowed == connectionID {
			return true
		}
	}
	return false
}

func isComboAllowedForKey(allowedCombos []string, comboName, requestedModel string) bool {
	if allowedCombos == nil {
		return true
	}
	for _, rule := range allowedCombos {
		if rule == "*" {
			return true
		}
		trimmed := strings.TrimSpace(rule)
		trimmed = strings.TrimPrefix(trimmed, "combo/")
		if trimmed == comboName || rule == requestedModel || "combo/"+trimmed == requestedModel {
			return true
		}
	}
	return false
}

func isModelAllowedForKey(allowedModels []string, modelStr string) bool {
	if len(allowedModels) == 0 {
		return false
	}
	for _, pattern := range allowedModels {
		p := strings.TrimSpace(pattern)
		if p == "" {
			continue
		}
		if p == "*" || p == modelStr {
			return true
		}
		if strings.HasSuffix(p, "/*") {
			prefix := strings.TrimSuffix(p, "*")
			if strings.HasPrefix(modelStr, prefix) {
				return true
			}
		} else if before, ok := strings.CutSuffix(p, "*"); ok {
			prefix := before
			if strings.HasPrefix(modelStr, prefix) {
				return true
			}
		}
	}
	return false
}

func isAnthropicMessagesRequest(r *http.Request) bool {
	if r == nil {
		return false
	}
	path := strings.ToLower(strings.TrimSuffix(r.URL.Path, "/"))
	return strings.HasSuffix(path, "/v1/messages") || strings.HasSuffix(path, "/v1/messages/count_tokens")
}

func buildAuthRejection(r *http.Request, status int, errType, message string) *AuthRejection {
	headers := http.Header{}
	headers.Set("Content-Type", "application/json")

	var body []byte
	if isAnthropicMessagesRequest(r) {
		payload := map[string]any{
			"type": "error",
			"error": map[string]string{
				"type":    errType,
				"message": sanitizeErrorMessage(message),
			},
		}
		body, _ = json.Marshal(payload)
	} else {
		errBody := BuildErrorBody(status, message, nil, &ErrorBodyClassification{
			Type: errType,
		})
		body, _ = json.Marshal(errBody)
	}

	return &AuthRejection{
		StatusCode: status,
		Headers:    headers,
		Body:       body,
	}
}

func writeAuthRejection(w http.ResponseWriter, rej *AuthRejection) {
	if rej == nil {
		return
	}
	for k, vals := range rej.Headers {
		for _, v := range vals {
			w.Header().Add(k, v)
		}
	}
	w.WriteHeader(rej.StatusCode)
	_, _ = w.Write(rej.Body)
}

// verifyDashboardSessionHS256 validates a HS256 JWT carrying `authenticated: true`.
func verifyDashboardSessionHS256(token string, secret []byte, settings *store.GatewaySettings) bool {
	parts := strings.Split(token, ".")
	if len(parts) != 3 {
		return false
	}
	headerBytes, err := base64.RawURLEncoding.DecodeString(parts[0])
	if err != nil {
		return false
	}
	var hdr struct {
		Alg string `json:"alg"`
	}
	if json.Unmarshal(headerBytes, &hdr) != nil || hdr.Alg != "HS256" {
		return false
	}

	mac := hmac.New(sha256.New, secret)
	mac.Write([]byte(parts[0] + "." + parts[1]))
	expectedSig := mac.Sum(nil)
	gotSig, err := base64.RawURLEncoding.DecodeString(parts[2])
	if err != nil || !hmac.Equal(expectedSig, gotSig) {
		return false
	}

	claimsBytes, err := base64.RawURLEncoding.DecodeString(parts[1])
	if err != nil {
		return false
	}
	var claims struct {
		Authenticated bool    `json:"authenticated"`
		Exp           float64 `json:"exp"`
		Iat           float64 `json:"iat"`
		Jti           string  `json:"jti"`
	}
	if json.Unmarshal(claimsBytes, &claims) != nil || !claims.Authenticated {
		return false
	}
	now := float64(time.Now().Unix())
	if claims.Exp > 0 && now >= claims.Exp {
		return false
	}
	if settings != nil && settings.RawSettings != nil {
		if va, ok := settings.RawSettings["sessionsValidAfter"].(float64); ok && claims.Iat < va {
			return false
		}
		if revoked, ok := settings.RawSettings["revokedDashboardSessions"].([]any); ok && claims.Jti != "" {
			for _, item := range revoked {
				if m, ok := item.(map[string]any); ok {
					if jti, _ := m["jti"].(string); jti == claims.Jti {
						return false
					}
				}
			}
		}
	}
	return true
}

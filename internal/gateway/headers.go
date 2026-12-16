// Package gateway provides the core HTTP gateway implementation.
package gateway

// Response header names matching the TypeScript OMNIROUTE_RESPONSE_HEADERS constant.
// See: src/shared/constants/headers.ts
const (
	HeaderCache               = "X-OmniRoute-Cache"
	HeaderCacheHit            = "X-OmniRoute-Cache-Hit"
	HeaderCacheLatency        = "X-OmniRoute-Cache-Latency"
	HeaderCacheSimilarity     = "X-OmniRoute-Cache-Similarity"
	HeaderSavingsTokens       = "X-OmniRoute-Savings-Tokens"
	HeaderCompressionResponse = "X-OmniRoute-Compression"
	HeaderContextWindow       = "X-OmniRoute-Context-Window"
	HeaderCostSaved           = "X-OmniRoute-Cost-Saved"
	HeaderDecision            = "X-OmniRoute-Decision"
	HeaderEmergencyFallback   = "X-OmniRoute-Emergency-Fallback"
	HeaderFallbackAttempts    = "X-OmniRoute-Fallback-Attempts"
	HeaderAccountFallbacks    = "X-OmniRoute-Account-Fallbacks"
	HeaderAccountFallbackReasons = "X-OmniRoute-Account-Fallback-Reasons"
	HeaderSelectedConnectionPlan = "X-OmniRoute-Selected-Connection-Plan"
	HeaderSameAccountRetries  = "X-OmniRoute-Same-Account-Retries"
	HeaderRoutingWaitMs       = "X-OmniRoute-Routing-Wait-Ms"
	HeaderLatencyMs           = "X-OmniRoute-Latency-Ms"
	HeaderModel               = "X-OmniRoute-Model"
	HeaderProgress            = "X-OmniRoute-Progress"
	HeaderProvider            = "X-OmniRoute-Provider"
	HeaderRequestID           = "X-OmniRoute-Request-Id"
	HeaderResponseCost        = "X-OmniRoute-Response-Cost"
	HeaderTokensIn            = "X-OmniRoute-Tokens-In"
	HeaderTokensOut           = "X-OmniRoute-Tokens-Out"
	HeaderTokensPerSecond     = "X-OmniRoute-Tokens-Per-Second"
	HeaderVersion             = "X-OmniRoute-Version"
)

// Routing, Idempotency & Breaker Headers
// See: open-sse/handlers/chatCore/responseHeaders.ts, open-sse/utils/error.ts
const (
	HeaderCorrelationID           = "X-Correlation-Id"
	HeaderRoutingFallback         = "X-Routing-Fallback"
	HeaderRoutingFallbackReason   = "X-Routing-Fallback-Reason"
	HeaderBifrostFallback         = "X-Bifrost-Fallback"
	HeaderRoutedBy                = "X-Routed-By"
	HeaderIdempotent              = "X-OmniRoute-Idempotent"
	HeaderDroppedUpstreamHeaders  = "X-OmniRoute-Dropped-Upstream-Headers"
	HeaderProviderBreaker         = "X-OmniRoute-Provider-Breaker"
	HeaderLocalCooldown           = "X-OmniRoute-Local-Cooldown"
	HeaderRetryAfter              = "Retry-After"

	// Combo diagnostics
	HeaderComboPoolSize     = "x-omniroute-combo-pool-size"
	HeaderComboAttempted    = "x-omniroute-combo-attempted"
	HeaderComboExcluded     = "x-omniroute-combo-excluded"
	HeaderComboTerminalReason = "x-omniroute-combo-terminal-reason"

	// Recovery hints
	HeaderRecoveryAction       = "x-omniroute-recovery-action"
	HeaderRecoveryNextStep     = "x-omniroute-recovery-next-step"
	HeaderRetryAfterSeconds    = "x-omniroute-retry-after-seconds"
)

// Request Headers
// See: open-sse/handlers/chatCore/headers.ts, open-sse/handlers/chatCore/idempotency.ts
const (
	HeaderNoCache        = "X-OmniRoute-No-Cache"
	HeaderNoMemory       = "X-OmniRoute-No-Memory"
	HeaderNoLog          = "X-OmniRoute-No-Log"
	HeaderCompressionReq = "X-OmniRoute-Compression"
	HeaderStripReasoning = "X-OmniRoute-Strip-Reasoning"
	HeaderSessionID      = "X-Session-Id"
	HeaderConnection     = "x-omniroute-connection"
	HeaderRouteModel     = "X-Route-Model"
	HeaderIdempotencyKey = "Idempotency-Key"
	HeaderRequestIDReq   = "x-request-id"
	HeaderAuthBearer     = "Authorization"
	HeaderAPIKey         = "x-api-key"
)

// Internal Authz / Peer-Stamp Headers (stripped from untrusted ingress)
// See: src/server/authz/headers.ts
const (
	HeaderPeerIP              = "x-omniroute-peer-ip"
	HeaderViaProxy            = "x-omniroute-via-proxy"
	HeaderClientIP            = "x-omniroute-client-ip"
	HeaderRouteClass          = "x-omniroute-route-class"
	HeaderAuthKind            = "x-omniroute-auth-kind"
	HeaderAuthID              = "x-omniroute-auth-id"
	HeaderAuthLabel           = "x-omniroute-auth-label"
	HeaderAuthScopes          = "x-omniroute-auth-scopes"
	HeaderPeerLocality        = "x-omniroute-peer-locality"
	HeaderDashboardLocalAccess = "x-omniroute-dashboard-local-access"
	HeaderTrustedPeerIP       = "x-omniroute-trusted-peer-ip"
	HeaderTrustedClientIP     = "x-omniroute-trusted-client-ip"
	HeaderCLIToken            = "x-omniroute-cli-token"
	HeaderBootstrapToken      = "x-omniroute-bootstrap-token"
)

// SSE-specific headers
const (
	HeaderContentTypeEventStream = "text/event-stream; charset=utf-8"
	HeaderCacheControlNoCache    = "no-cache, no-transform"
	HeaderConnectionKeepAlive    = "keep-alive"
	HeaderXAccelBufferingNo      = "no"
)

// Codex-specific headers
const (
	HeaderCodexTurnState = "x-codex-turn-state"
)

// Next.js middleware control headers (must never be forwarded)
const (
	NextMiddlewareHeaderPrefix = "x-middleware-"
)

// Streaming response header denylist
// See: open-sse/handlers/chatCore/responseHeaders.ts STREAMING_RESPONSE_HEADER_DENYLIST
var StreamingResponseHeaderDenylist = map[string]struct{}{
	"content-type":           {},
	"content-encoding":       {},
	"content-length":         {},
	"transfer-encoding":      {},
	"cache-control":          {},
	"connection":             {},
	"keep-alive":             {},
	"proxy-authenticate":     {},
	"proxy-authorization":    {},
	"te":                     {},
	"trailer":                {},
	"upgrade":                {},
	"authorization":          {},
	"authentication-info":    {},
	"cookie":                 {},
	"set-cookie":             {},
	"set-cookie2":            {},
	"www-authenticate":       {},
	"x-api-key":              {},
	"x-amz-security-token":   {},
	"x-auth-token":           {},
	"x-accel-buffering":      {},
}

// Default forwarded header budget bytes
const DefaultForwardedHeaderBudgetBytes = 768

// Max logged dropped response headers
const MaxLoggedDroppedResponseHeaders = 20

// Dropped header warn fingerprint limit
const DroppedHeaderWarnFingerprintLimit = 1000
package gateway

import (
	"bufio"
	"bytes"
	"errors"
	"fmt"
	"io"
	"net/http"
	"os"
	"strings"
	"time"

	"omniroute/internal/executor"
	"omniroute/internal/store"
)

const (
	headerGoFallback       = "X-OmniRoute-Go-Fallback"
	headerV1FallbackSecret = "X-OmniRoute-V1-Fallback-Secret"
)

// FallbackProxy delegates unported Tier-2/Tier-3 providers, expired OAuth
// connections without a Go HTTP refresher, and unmigrated features to the
// TypeScript internal fallback endpoint (`/api/internal/v1-fallback/<subpath>`).
type FallbackProxy struct {
	baseURL string
	client  *http.Client
}

// NewFallbackProxy creates a FallbackProxy using loopback port discovery:
// PORT -> API_PORT -> OMNIROUTE_PORT -> "20128", OMNIRIOUTE_INTERNAL_SCHEME ("http"),
// and optional OMNIROUTE_BASE_PATH.
func NewFallbackProxy() *FallbackProxy {
	return NewFallbackProxyWithBaseURL(discoverFallbackBaseURL())
}

// NewFallbackProxyWithBaseURL creates a FallbackProxy targeting an explicit base URL.
func NewFallbackProxyWithBaseURL(baseURL string) *FallbackProxy {
	tr := executor.NewHTTPTransport(executor.HTTPTransportConfig{
		MaxIdleConns:          64,
		MaxIdleConnsPerHost:   32,
		IdleConnTimeout:       90 * time.Second,
		ResponseHeaderTimeout: 120 * time.Second,
		AllowPrivateIPs:       true,
	})

	return &FallbackProxy{
		baseURL: strings.TrimRight(strings.TrimSpace(baseURL), "/"),
		client: &http.Client{
			Transport: tr,
			CheckRedirect: func(*http.Request, []*http.Request) error {
				return http.ErrUseLastResponse
			},
		},
	}
}

func discoverFallbackBaseURL() string {
	port := strings.TrimSpace(os.Getenv("PORT"))
	if port == "" {
		port = strings.TrimSpace(os.Getenv("API_PORT"))
	}
	if port == "" {
		port = strings.TrimSpace(os.Getenv("OMNIROUTE_PORT"))
	}
	if port == "" {
		port = "20128"
	}

	scheme := strings.TrimSpace(os.Getenv("OMNIROUTE_INTERNAL_SCHEME"))
	if scheme == "" {
		scheme = "http"
	}

	basePath := strings.TrimRight(strings.TrimSpace(os.Getenv("OMNIROUTE_BASE_PATH")), "/")
	if basePath != "" && !strings.HasPrefix(basePath, "/") {
		basePath = "/" + basePath
	}

	return fmt.Sprintf("%s://127.0.0.1:%s%s", scheme, port, basePath)
}

// ProxyRequest forwards the HTTP request to `/api/internal/v1-fallback/<subpath>`
// with `X-OmniRoute-Go-Fallback: 1` and `X-OmniRoute-V1-Fallback-Secret`.
func (fp *FallbackProxy) ProxyRequest(w http.ResponseWriter, r *http.Request, subpath string, rawBody []byte, correlationID string) {
	if fp == nil || fp.baseURL == "" {
		writeJSONError(w, http.StatusNotImplemented, "TypeScript fallback handler is not configured", nil)
		return
	}

	cleanSubpath := strings.TrimLeft(subpath, "/")
	targetURL := fp.baseURL + "/api/internal/v1-fallback/" + cleanSubpath
	if r.URL != nil && r.URL.RawQuery != "" {
		targetURL += "?" + r.URL.RawQuery
	}

	var bodyReader io.Reader
	if rawBody != nil {
		bodyReader = bytes.NewReader(rawBody)
	} else if r.Body != nil {
		bodyReader = r.Body
	}

	req, err := http.NewRequestWithContext(r.Context(), r.Method, targetURL, bodyReader)
	if err != nil {
		writeJSONError(w, http.StatusBadGateway, "Failed to build fallback request", nil)
		return
	}

	copyFallbackRequestHeaders(req.Header, r.Header)
	for k := range req.Header {
		if strings.HasPrefix(strings.ToLower(k), "x-omniroute-v1-fallback-") {
			req.Header.Del(k)
		}
	}
	req.Header.Del(headerV1FallbackSecret)
	req.Header.Del(headerGoFallback)
	req.Header.Set(headerGoFallback, "1")
	// Force uncompressed responses on the loopback hop because copyFallbackResponseHeaders
	// strips Content-Encoding before relaying bytes back to the client.
	req.Header.Set("Accept-Encoding", "identity")
	if secret := os.Getenv("OMNIROUTE_V1_FALLBACK_SECRET"); secret != "" {
		req.Header.Set(headerV1FallbackSecret, secret)
	}
	if correlationID != "" && req.Header.Get(HeaderCorrelationID) == "" {
		req.Header.Set(HeaderCorrelationID, correlationID)
	}

	resp, err := fp.client.Do(req)
	if err != nil {
		if r.Context().Err() != nil {
			return
		}
		writeJSONError(w, http.StatusBadGateway, "Fallback upstream unavailable", nil)
		return
	}
	defer resp.Body.Close()

	copyFallbackResponseHeaders(w.Header(), resp.Header)
	if correlationID != "" && w.Header().Get(HeaderCorrelationID) == "" {
		w.Header().Set(HeaderCorrelationID, correlationID)
	}

	ct := strings.ToLower(resp.Header.Get("Content-Type"))
	if strings.Contains(ct, "text/event-stream") {
		rc := http.NewResponseController(w)
		_ = rc.SetWriteDeadline(time.Time{})
		w.WriteHeader(resp.StatusCode)
		_ = rc.Flush()

		reader := bufio.NewReaderSize(resp.Body, 64*1024)
		for {
			if r.Context().Err() != nil {
				return
			}
			line, readErr := reader.ReadBytes('\n')
			if len(line) > 0 {
				if _, wErr := w.Write(line); wErr != nil {
					return
				}
				_ = rc.Flush()
			}
			if readErr != nil {
				if errors.Is(readErr, io.EOF) {
					return
				}
				return
			}
		}
	}

	w.WriteHeader(resp.StatusCode)
	if r.Method == http.MethodHead {
		_, _ = io.Copy(io.Discard, io.LimitReader(resp.Body, 64<<10))
		return
	}
	_, _ = io.Copy(w, io.LimitReader(resp.Body, defaultMaxResponseBytes))
}

func copyFallbackRequestHeaders(dst, src http.Header) {
	for k, vals := range src {
		lower := strings.ToLower(k)
		if strings.HasPrefix(lower, "x-forwarded-") {
			continue
		}
		switch lower {
		case "host", "connection", "keep-alive", "proxy-connection", "transfer-encoding", "upgrade", "content-length",
			"accept-encoding",
			"x-real-ip", "forwarded", "via",
			"x-omniroute-peer-ip", "x-omniroute-via-proxy", "x-omniroute-client-ip":
			continue
		}
		for _, v := range vals {
			dst.Add(k, v)
		}
	}
}

func copyFallbackResponseHeaders(dst, src http.Header) {
	for k, vals := range src {
		lower := strings.ToLower(k)
		switch lower {
		case "connection", "keep-alive", "proxy-connection", "transfer-encoding", "upgrade", "content-length", "content-encoding":
			continue
		}
		if strings.HasPrefix(lower, NextMiddlewareHeaderPrefix) {
			continue
		}
		for _, v := range vals {
			dst.Add(k, v)
		}
	}
}

// shouldDelegateChatToFallback checks whether the request uses unmigrated features
// (SSO auth, semantic cache, memory, active guardrails, compression, managed leases,
// web_search interception, previous_response_id, internal test probes) that must
// run in the TypeScript handler.
func shouldDelegateChatToFallback(r *http.Request, auth *AuthContext, body map[string]any, settings *store.GatewaySettings) bool {
	if auth != nil && auth.DelegateFallback {
		return true
	}
	if r.Header.Get("X-OmniRoute-Lease-Owner") != "" || r.Header.Get("X-OmniRoute-Lease-Generation") != "" {
		return true
	}
	if comp := strings.TrimSpace(r.Header.Get(HeaderCompressionReq)); comp != "" && !strings.EqualFold(comp, "none") {
		return true
	}
	if strings.TrimSpace(r.Header.Get("x-internal-test")) != "" {
		return true
	}

	if body != nil {
		if prevID, _ := body["previous_response_id"].(string); strings.TrimSpace(prevID) != "" {
			return true
		}
		if body["web_search_options"] != nil {
			return true
		}
		if tools, ok := body["tools"].([]any); ok {
			for _, rawTool := range tools {
				if tm, ok := rawTool.(map[string]any); ok {
					tType, _ := tm["type"].(string)
					if tType == "web_search" || tType == "web_search_preview" || tType == "web_search_20250305" {
						return true
					}
				}
			}
		}
	}

	if os.Getenv("CREDENTIAL_REDACTION_ENABLED") == "true" ||
		os.Getenv("PII_REDACTION_ENABLED") == "true" ||
		os.Getenv("PII_RESPONSE_SANITIZATION") == "true" {
		return true
	}

	if settings != nil && (settings.PIIRedactionEnabled || settings.PIIResponseSanitization) {
		return true
	}

	if isInjectionGuardModeActive(resolveEffectiveInjectionGuardMode(settings)) {
		return true
	}

	if settings != nil && settings.RawSettings != nil {
		if isSettingTruthy(settings.RawSettings["semanticCacheEnabled"]) &&
			!strings.EqualFold(strings.TrimSpace(r.Header.Get(HeaderNoCache)), "true") {
			return true
		}
		if isSettingTruthy(settings.RawSettings["memoryEnabled"]) &&
			!strings.EqualFold(strings.TrimSpace(r.Header.Get(HeaderNoMemory)), "true") {
			return true
		}
		if isSettingTruthy(settings.RawSettings["guardrailsEnabled"]) ||
			isSettingTruthy(settings.RawSettings["promptInjectionGuardEnabled"]) ||
			isSettingTruthy(settings.RawSettings["credentialRedactionEnabled"]) ||
			isSettingTruthy(settings.RawSettings["piiRedactionEnabled"]) ||
			isSettingTruthy(settings.RawSettings["piiResponseSanitization"]) {
			return true
		}
	}

	return false
}

func resolveEffectiveInjectionGuardMode(settings *store.GatewaySettings) string {
	// Precedence matches src/lib/guardrails/promptInjection.ts:getMode:
	// DB feature_flags override > INJECTION_GUARD_MODE env > INPUT_SANITIZER_MODE env.
	// When all three are unset, leave empty (matching INJECTION_GUARD_MODE.ts default "off")
	// so unconfigured deployments remain on the Go data plane.
	if settings != nil && strings.TrimSpace(settings.InjectionGuardMode) != "" {
		return strings.TrimSpace(settings.InjectionGuardMode)
	}
	if mode := strings.TrimSpace(os.Getenv("INJECTION_GUARD_MODE")); mode != "" {
		return mode
	}
	if mode := strings.TrimSpace(os.Getenv("INPUT_SANITIZER_MODE")); mode != "" {
		return mode
	}
	return ""
}

func isInjectionGuardModeActive(mode string) bool {
	switch strings.ToLower(strings.TrimSpace(mode)) {
	case "", "off", "none", "false", "0", "disabled":
		return false
	default:
		return true
	}
}

func isSettingTruthy(v any) bool {
	switch val := v.(type) {
	case bool:
		return val
	case string:
		return strings.EqualFold(strings.TrimSpace(val), "true") || strings.TrimSpace(val) == "1"
	case float64:
		return val != 0
	default:
		return false
	}
}

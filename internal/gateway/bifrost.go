package gateway

import (
	"bufio"
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"os"
	"strconv"
	"strings"
	"sync"
	"time"

	"omniroute/internal/executor"
)

const (
	defaultBifrostTimeoutMs         = 30_000
	defaultBifrostFailureCooldownMs = 5_000
	bifrostAnthropicMessagesPath    = "/anthropic/v1/messages"
)

// BifrostConfig holds runtime configuration for the Bifrost sidecar fast-path.
type BifrostConfig struct {
	BaseURL          string
	APIKey           string
	Timeout          time.Duration
	StreamingEnabled bool
	Enabled          bool
	Backend          string // "ts", "bifrost", "auto"
	FailureCooldown  time.Duration
}

type bifrostCooldownEntry struct {
	until  time.Time
	reason string
}

// BifrostClient routes eligible requests to a Bifrost sidecar with 5s failure cooldown.
type BifrostClient struct {
	config    BifrostConfig
	client    *http.Client
	mu        sync.Mutex
	cooldowns map[string]bifrostCooldownEntry
}

// NewBifrostClientFromEnv initializes a BifrostClient from environment variables.
func NewBifrostClientFromEnv() *BifrostClient {
	baseURL := strings.TrimRight(strings.TrimSpace(os.Getenv("BIFROST_BASE_URL")), "/")
	apiKey := strings.TrimSpace(os.Getenv("BIFROST_API_KEY"))
	if apiKey == "" {
		apiKey = strings.TrimSpace(os.Getenv("OMNIROUTE_BIFROST_KEY"))
	}

	timeoutMs := defaultBifrostTimeoutMs
	if raw := strings.TrimSpace(os.Getenv("BIFROST_TIMEOUT_MS")); raw != "" {
		if parsed, err := strconv.Atoi(raw); err == nil && parsed > 0 {
			timeoutMs = parsed
		}
	}

	cooldownMs := defaultBifrostFailureCooldownMs
	if raw := strings.TrimSpace(os.Getenv("OMNIROUTE_BIFROST_FAILURE_COOLDOWN_MS")); raw != "" {
		if parsed, err := strconv.Atoi(raw); err == nil && parsed >= 0 {
			cooldownMs = parsed
		}
	}

	enabled := os.Getenv("BIFROST_ENABLED") != "0" && baseURL != ""
	streamingEnabled := os.Getenv("BIFROST_STREAMING_ENABLED") != "0"

	backend := strings.TrimSpace(os.Getenv("OMNIROUTE_RELAY_BACKEND"))
	if backend == "" {
		backend = strings.TrimSpace(os.Getenv("RELAY_ROUTING_BACKEND"))
	}
	if backend != "ts" && backend != "bifrost" && backend != "auto" {
		if enabled {
			backend = "auto"
		} else {
			backend = "ts"
		}
	}

	return NewBifrostClient(BifrostConfig{
		BaseURL:          baseURL,
		APIKey:           apiKey,
		Timeout:          time.Duration(timeoutMs) * time.Millisecond,
		StreamingEnabled: streamingEnabled,
		Enabled:          enabled,
		Backend:          backend,
		FailureCooldown:  time.Duration(cooldownMs) * time.Millisecond,
	})
}

// NewBifrostClient creates a BifrostClient with explicit configuration.
func NewBifrostClient(cfg BifrostConfig) *BifrostClient {
	cfg.BaseURL = strings.TrimRight(strings.TrimSpace(cfg.BaseURL), "/")
	if cfg.Timeout <= 0 {
		cfg.Timeout = defaultBifrostTimeoutMs * time.Millisecond
	}
	if cfg.FailureCooldown < 0 {
		cfg.FailureCooldown = defaultBifrostFailureCooldownMs * time.Millisecond
	}
	if cfg.Backend == "" {
		if cfg.Enabled && cfg.BaseURL != "" {
			cfg.Backend = "auto"
		} else {
			cfg.Backend = "ts"
		}
	}
	tr := executor.NewHTTPTransport(executor.HTTPTransportConfig{
		MaxIdleConns:        64,
		MaxIdleConnsPerHost: 16,
		IdleConnTimeout:     90 * time.Second,
		AllowPrivateIPs:     true,
	})
	return &BifrostClient{
		config: cfg,
		client: &http.Client{
			Transport: tr,
			CheckRedirect: func(*http.Request, []*http.Request) error {
				return http.ErrUseLastResponse
			},
		},
		cooldowns: make(map[string]bifrostCooldownEntry),
	}
}

func (b *BifrostClient) IsEnabled() bool {
	return b != nil && b.config.Enabled && b.config.BaseURL != "" && b.config.Backend != "ts"
}

func (b *BifrostClient) cooldownKey(targetPath string) string {
	if targetPath == bifrostAnthropicMessagesPath {
		return b.config.BaseURL + bifrostAnthropicMessagesPath
	}
	return b.config.BaseURL
}

func (b *BifrostClient) activeCooldown(key string) (time.Duration, string, bool) {
	b.mu.Lock()
	defer b.mu.Unlock()
	entry, ok := b.cooldowns[key]
	if !ok {
		return 0, "", false
	}
	rem := time.Until(entry.until)
	if rem <= 0 {
		delete(b.cooldowns, key)
		return 0, "", false
	}
	return rem, entry.reason, true
}

func (b *BifrostClient) recordFailure(key, reason string) {
	b.mu.Lock()
	defer b.mu.Unlock()
	if b.config.FailureCooldown <= 0 {
		delete(b.cooldowns, key)
		return
	}
	b.cooldowns[key] = bifrostCooldownEntry{
		until:  time.Now().Add(b.config.FailureCooldown),
		reason: reason,
	}
}

func (b *BifrostClient) clearFailure(key string) {
	b.mu.Lock()
	defer b.mu.Unlock()
	delete(b.cooldowns, key)
}

// TryForward attempts to serve the request via Bifrost when configured.
// Returns (handled, fallbackValue, fallbackReason). If handled is true, the HTTP
// response has already been written to w.
func (b *BifrostClient) TryForward(
	w http.ResponseWriter,
	r *http.Request,
	bodyBytes []byte,
	targetPath string,
	correlationID string,
	isIneligible bool,
) (handled bool, fallbackHeader string, fallbackReason string) {
	if !b.IsEnabled() {
		return false, "", ""
	}

	cdKey := b.cooldownKey(targetPath)
	if b.config.Backend == "auto" {
		if rem, _, active := b.activeCooldown(cdKey); active {
			return false, fmt.Sprintf("bifrost-cooldown; remaining=%d", rem.Milliseconds()), "bifrost-cooldown"
		}
		if isIneligible {
			return false, "bifrost-ineligible", "bifrost-ineligible"
		}
	}

	ctx, cancel := context.WithTimeout(r.Context(), b.config.Timeout)
	defer cancel()

	cleanPath := targetPath
	if !strings.HasPrefix(cleanPath, "/") {
		cleanPath = "/" + cleanPath
	}
	targetURL := b.config.BaseURL + cleanPath

	req, err := http.NewRequestWithContext(ctx, http.MethodPost, targetURL, bytes.NewReader(bodyBytes))
	if err != nil {
		b.recordFailure(cdKey, err.Error())
		return false, "bifrost-error", "bifrost-error"
	}
	req.Header.Set("Content-Type", "application/json")
	for _, hdr := range []string{"anthropic-version", "anthropic-beta"} {
		if val := r.Header.Get(hdr); val != "" {
			req.Header.Set(hdr, val)
		}
	}
	if correlationID != "" {
		req.Header.Set("x-request-id", correlationID)
		req.Header.Set(HeaderCorrelationID, correlationID)
	}
	if b.config.APIKey != "" {
		req.Header.Set("Authorization", "Bearer "+b.config.APIKey)
	} else if authHdr := r.Header.Get("Authorization"); authHdr != "" {
		req.Header.Set("Authorization", authHdr)
	}

	resp, err := b.client.Do(req)
	if err != nil {
		b.recordFailure(cdKey, err.Error())
		return false, "bifrost-error", "bifrost-error"
	}
	defer resp.Body.Close()

	if targetPath == bifrostAnthropicMessagesPath &&
		(resp.StatusCode == http.StatusNotFound || resp.StatusCode == http.StatusMethodNotAllowed || resp.StatusCode == http.StatusNotImplemented) {
		b.recordFailure(cdKey, fmt.Sprintf("http_%d", resp.StatusCode))
		_, _ = io.Copy(io.Discard, io.LimitReader(resp.Body, 64<<10))
		return false, "bifrost-error", "bifrost-error"
	}
	if resp.StatusCode >= 500 {
		b.recordFailure(cdKey, fmt.Sprintf("http_%d", resp.StatusCode))
		_, _ = io.Copy(io.Discard, io.LimitReader(resp.Body, 64<<10))
		return false, "bifrost-error", "bifrost-error"
	}

	b.clearFailure(cdKey)

	copySanitizedBifrostHeaders(w.Header(), resp.Header)
	w.Header().Set(HeaderRoutedBy, "bifrost")
	if correlationID != "" {
		w.Header().Set(HeaderCorrelationID, correlationID)
	}

	// Sanitize 4xx bodies from third-party Bifrost sidecar (Hard Rule #12).
	if resp.StatusCode >= 400 && resp.StatusCode < 500 {
		rawErr, _ := io.ReadAll(io.LimitReader(resp.Body, 1<<20))
		if len(rawErr) == 1<<20 {
			_, _ = io.Copy(io.Discard, io.LimitReader(resp.Body, 64<<10))
		}
		msg := ""
		var parsed map[string]any
		if json.Unmarshal(rawErr, &parsed) == nil && parsed != nil {
			if errObj, ok := parsed["error"].(map[string]any); ok {
				if m, _ := errObj["message"].(string); strings.TrimSpace(m) != "" {
					msg = strings.TrimSpace(m)
				}
			}
		}
		if msg == "" {
			msg = getDefaultErrorMessage(resp.StatusCode)
		}
		safeMsg := sanitizeErrorMessage(msg)
		errBody := BuildErrorBody(resp.StatusCode, safeMsg, nil, nil)
		payload, _ := json.Marshal(errBody)
		w.Header().Del("Content-Encoding")
		w.Header().Del("Content-Length")
		w.Header().Del("Transfer-Encoding")
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(resp.StatusCode)
		_, _ = w.Write(payload)
		return true, "", ""
	}

	ct := strings.ToLower(resp.Header.Get("Content-Type"))
	if b.config.StreamingEnabled && strings.Contains(ct, "text/event-stream") {
		w.Header().Set("Content-Type", HeaderContentTypeEventStream)
		w.Header().Set("Cache-Control", HeaderCacheControlNoCache)
		w.Header().Set("X-Accel-Buffering", HeaderXAccelBufferingNo)
		rc := http.NewResponseController(w)
		_ = rc.SetWriteDeadline(time.Time{})
		w.WriteHeader(resp.StatusCode)
		_ = rc.Flush()

		reader := bufio.NewReaderSize(resp.Body, 64*1024)
		for {
			if r.Context().Err() != nil {
				return true, "", ""
			}
			line, readErr := readBoundedSSELine(reader, defaultMaxSSELineBytes)
			if errors.Is(readErr, errSSELineTooLarge) {
				_ = WriteStreamError(w, http.StatusBadGateway, "Upstream SSE line too large")
				_ = rc.Flush()
				_ = resp.Body.Close()
				return true, "", ""
			}
			if len(line) > 0 {
				if _, wErr := w.Write(line); wErr != nil {
					return true, "", ""
				}
				_ = rc.Flush()
			}
			if readErr != nil {
				if errors.Is(readErr, io.EOF) {
					return true, "", ""
				}
				return true, "", ""
			}
		}
	}

	bodyOut, readErr := io.ReadAll(io.LimitReader(resp.Body, defaultMaxResponseBytes+1))
	if readErr != nil {
		writeJSONError(w, http.StatusBadGateway, "Failed to read Bifrost response", nil)
		return true, "", ""
	}
	if len(bodyOut) > defaultMaxResponseBytes {
		_ = resp.Body.Close()
		writeJSONError(w, http.StatusBadGateway, "Bifrost response exceeds maximum allowed size", nil)
		return true, "", ""
	}
	if w.Header().Get("Content-Type") == "" {
		w.Header().Set("Content-Type", "application/json")
	}
	w.Header().Del("Content-Encoding")
	w.Header().Del("Content-Length")
	w.Header().Del("Transfer-Encoding")
	w.WriteHeader(resp.StatusCode)
	_, _ = w.Write(bodyOut)
	return true, "", ""
}

func (b *BifrostClient) ApplyFallbackHeaders(h http.Header, fallbackHeader, fallbackReason string) {
	if !b.IsEnabled() || b.config.Backend != "auto" {
		return
	}
	if fallbackHeader == "" {
		fallbackHeader = "bifrost"
	}
	h.Set(HeaderRoutingFallback, fallbackHeader)
	if fallbackReason != "" {
		h.Set(HeaderRoutingFallbackReason, fallbackReason)
	}
}

func copySanitizedBifrostHeaders(dst, src http.Header) {
	for k, vals := range src {
		lower := strings.ToLower(k)
		if _, denied := StreamingResponseHeaderDenylist[lower]; denied {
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

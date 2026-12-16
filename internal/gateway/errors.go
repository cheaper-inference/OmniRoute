// Package gateway provides the core HTTP gateway implementation.
package gateway

import (
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"regexp"
	"strings"
	"time"
)

// ErrorResponseBody matches the canonical OpenAI-compatible error shape.
// See: open-sse/utils/error.ts ErrorResponseBody
type ErrorResponseBody struct {
	Error struct {
		Message        string                 `json:"message"`
		Type           string                 `json:"type,omitempty"`
		Code           string                 `json:"code,omitempty"`
		Reason         string                 `json:"reason,omitempty"`
		RetryAfter     *int                   `json:"retry_after,omitempty"`
		ResetAt        *string                `json:"reset_at,omitempty"`
		Provider       string                 `json:"provider,omitempty"`
		FailureKind    string                 `json:"failure_kind,omitempty"`
		Model          string                 `json:"model,omitempty"`
		ResetSeconds   *int                   `json:"reset_seconds,omitempty"`
		CredentialsCooling *int               `json:"credentials_cooling,omitempty"`
		RetryAfterProvenance string          `json:"retry_after_provenance,omitempty"`
	} `json:"error"`
	UpstreamDetails map[string]interface{} `json:"upstream_details,omitempty"`
	Diagnostics     *ComboDiagnostics      `json:"diagnostics,omitempty"`
	RecoveryHint    *ComboRecoveryHint     `json:"recovery_hint,omitempty"`
}

// ErrorBodyClassification allows callers to override status-derived defaults.
type ErrorBodyClassification struct {
	Type     string
	Code     string
	Reason   string
	RetryAfter interface{} // string | number | Date | null
}

// ComboExclusion represents a provider/model excluded from combo routing.
type ComboExclusion struct {
	Provider string `json:"provider"`
	Model    string `json:"model,omitempty"`
	Reason   string `json:"reason"`
}

// ComboSkippedTargetGroup represents a group of targets skipped for the same reason.
type ComboSkippedTargetGroup struct {
	Reason  string   `json:"reason"`
	Targets []string `json:"targets"`
}

// ComboRecoveryAction is the machine-readable action verb for recovery hints.
type ComboRecoveryAction string

const (
	RecoveryActionTryAuto    ComboRecoveryAction = "try-auto"
	RecoveryActionWait       ComboRecoveryAction = "wait"
	RecoveryActionRetry      ComboRecoveryAction = "retry"
	RecoveryActionSwitchCombo ComboRecoveryAction = "switch-combo"
)

// ComboRecoveryHint provides a next-step suggestion for combo terminal failures.
type ComboRecoveryHint struct {
	Action            ComboRecoveryAction `json:"action"`
	RetryAfterSeconds *int                `json:"retry_after_seconds,omitempty"`
	NextStep          string              `json:"next_step"`
}

// AttemptOrderEntry represents a provider/model pair in the attempt order.
type AttemptOrderEntry struct {
	Provider string `json:"provider"`
	Model    string `json:"model"`
}

// ComboDiagnostics contains sanitized combo diagnostic trace.
type ComboDiagnostics struct {
	PoolSize      int                     `json:"poolSize"`
	Attempted     int                     `json:"attempted"`
	Excluded      []ComboExclusion        `json:"excluded"`
	AttemptOrder  []AttemptOrderEntry     `json:"attemptOrder"`
	TerminalReason string                 `json:"terminalReason"`
	Recovery       *ComboRecoveryHint     `json:"recovery,omitempty"`
	SkippedTargets []ComboSkippedTargetGroup `json:"skippedTargets,omitempty"`
}

// ErrorInfo maps HTTP status codes to default error type/code.
type ErrorInfo struct {
	Type string
	Code string
}

var errorInfoMap = map[int]ErrorInfo{
	400: {Type: "invalid_request_error", Code: "invalid_request"},
	401: {Type: "authentication_error", Code: "invalid_api_key"},
	403: {Type: "permission_error", Code: "forbidden"},
	404: {Type: "not_found", Code: "not_found"},
	408: {Type: "server_error", Code: "timeout"},
	429: {Type: "rate_limit_error", Code: "rate_limit_exceeded"},
	500: {Type: "server_error", Code: "internal_error"},
	502: {Type: "server_error", Code: "bad_gateway"},
	503: {Type: "server_error", Code: "service_unavailable"},
	504: {Type: "server_error", Code: "gateway_timeout"},
}

func getErrorInfo(statusCode int) ErrorInfo {
	if info, ok := errorInfoMap[statusCode]; ok {
		return info
	}
	return ErrorInfo{Type: "server_error", Code: "internal_error"}
}

// Safe public error identifiers that can be exposed to clients.
var safePublicErrorIdentifiers = map[string]bool{
	"invalid_request":       true,
	"invalid_api_key":       true,
	"forbidden":             true,
	"not_found":             true,
	"timeout":               true,
	"rate_limit_exceeded":   true,
	"internal_error":        true,
	"bad_gateway":           true,
	"service_unavailable":   true,
	"gateway_timeout":       true,
	"provider_circuit_open": true,
	"model_cooldown":        true,
	"all_accounts_inactive": true,
	"quota_exhausted":       true,
	"context_length_exceeded": true,
	"model_not_found":       true,
	"insufficient_quota":    true,
	"billing_error":         true,
	"permission_error":      true,
	"upstream_error":        true,
	"upstream_timeout":      true,
	"api_error":             true,
	"auth_error":            true,
	"authentication_error":  true,
	"bad_request":           true,
	"payment_required":      true,
	"rate_limit_error":      true,
	"server_error":          true,
}

// isSafePublicErrorIdentifier checks if an identifier is safe to expose.
func isSafePublicErrorIdentifier(identifier string) bool {
	return safePublicErrorIdentifiers[strings.ToLower(identifier)]
}

// projectPublicErrorIdentifier projects a classification value or falls back to default.
// If classificationValue is explicitly provided (non-empty), it's used if safe.
// Otherwise falls back to defaultValue.
func projectPublicErrorIdentifier(classificationValue, defaultValue string) string {
	if classificationValue != "" {
		if isSafePublicErrorIdentifier(classificationValue) {
			return classificationValue
		}
		// If explicitly provided but not in safe list, still use it (caller responsibility)
		return classificationValue
	}
	return defaultValue
}

var (
	bearerTokenRedactionRe = regexp.MustCompile(`(?i)\bbearer\s+[a-z0-9._~+/=-]+`)
	skTokenRedactionRe     = regexp.MustCompile(`sk-[A-Za-z0-9_-]{8,}`)
)

// sanitizeErrorMessage sanitizes an error message (placeholder - full implementation in errorSanitization).
func sanitizeErrorMessage(message string) string {
	// Basic sanitization: remove stack traces, limit length
	if len(message) > 4096 {
		message = message[:4096]
	}
	// Remove common stack trace patterns (lines starting with "at " / "goroutine " or file paths)
	lines := strings.Split(message, "\n")
	var cleanLines []string
	for _, line := range lines {
		trimmed := strings.TrimSpace(line)
		if strings.HasPrefix(trimmed, "at ") ||
			strings.HasPrefix(trimmed, "goroutine ") ||
			strings.Contains(trimmed, ".js:") ||
			strings.Contains(trimmed, ".ts:") ||
			strings.Contains(trimmed, ".go:") {
			continue
		}
		cleanLines = append(cleanLines, line)
	}
	cleaned := strings.Join(cleanLines, "\n")
	cleaned = bearerTokenRedactionRe.ReplaceAllString(cleaned, "Bearer [REDACTED]")
	cleaned = skTokenRedactionRe.ReplaceAllString(cleaned, "[REDACTED]")
	return cleaned
}

// getDefaultErrorMessage returns a default message for a status code.
func getDefaultErrorMessage(statusCode int) string {
	switch statusCode {
	case 400:
		return "Invalid request"
	case 401:
		return "Invalid API key"
	case 403:
		return "Forbidden"
	case 404:
		return "Not found"
	case 408:
		return "Request timeout"
	case 429:
		return "Rate limit exceeded"
	case 500:
		return "Internal server error"
	case 502:
		return "Bad gateway"
	case 503:
		return "Service unavailable"
	case 504:
		return "Gateway timeout"
	default:
		return "Internal server error"
	}
}

// resolveRetryAfterInstant resolves a retry-after value to retry_after and reset_at fields.
func resolveRetryAfterInstant(retryAfter interface{}) (retryAfterSec *int, resetAt *string) {
	if retryAfter == nil {
		return nil, nil
	}

	var seconds int
	var retryTime time.Time
	var ok bool

	switch v := retryAfter.(type) {
	case int:
		if v > 0 && v < 1_000_000_000 {
			seconds = v
			retryTime = time.Now().Add(time.Duration(seconds) * time.Second)
			ok = true
		}
	case int64:
		if v > 0 && v < 1_000_000_000 {
			seconds = int(v)
			retryTime = time.Now().Add(time.Duration(seconds) * time.Second)
			ok = true
		}
	case float64:
		if v > 0 && v < 1_000_000_000 {
			seconds = int(v)
			retryTime = time.Now().Add(time.Duration(seconds) * time.Second)
			ok = true
		}
	case string:
		if t, err := time.Parse(time.RFC3339, v); err == nil {
			retryTime = t
			seconds = int(time.Until(retryTime).Seconds())
			if seconds > 0 {
				ok = true
			}
		} else if sec, err := parseInt(v); err == nil && sec > 0 {
			seconds = sec
			retryTime = time.Now().Add(time.Duration(seconds) * time.Second)
			ok = true
		}
	case time.Time:
		retryTime = v
		seconds = int(time.Until(retryTime).Seconds())
		if seconds > 0 {
			ok = true
		}
	}

	if !ok || seconds <= 0 {
		return nil, nil
	}

	resetAtStr := retryTime.UTC().Format(time.RFC3339Nano)
	return &seconds, &resetAtStr
}

func parseInt(s string) (int, error) {
	var n int
	// Must match the entire string, not just prefix
	_, err := fmt.Sscanf(s, "%d", &n)
	if err != nil {
		return 0, err
	}
	// Verify the entire string was consumed
	if fmt.Sprintf("%d", n) != s {
		return 0, fmt.Errorf("not a pure integer: %s", s)
	}
	return n, nil
}

// BuildErrorBody builds the canonical OpenAI-compatible error response body.
// See: open-sse/utils/error.ts buildErrorBody()
func BuildErrorBody(statusCode int, message string, upstreamDetails interface{}, classification *ErrorBodyClassification) ErrorResponseBody {
	errorInfo := getErrorInfo(statusCode)
	safeMessage := sanitizeErrorMessage(message)
	if safeMessage == "" {
		safeMessage = getDefaultErrorMessage(statusCode)
	}

	var safeReason string
	var classType, classCode string
	if classification != nil {
		if classification.Reason != "" && isSafePublicErrorIdentifier(classification.Reason) {
			safeReason = classification.Reason
		}
		classType = classification.Type
		classCode = classification.Code
	}

	retryAfterSec, resetAt := resolveRetryAfterInstant(nil)
	if classification != nil {
		retryAfterSec, resetAt = resolveRetryAfterInstant(classification.RetryAfter)
	}

	body := ErrorResponseBody{}
	body.Error.Message = safeMessage
	body.Error.Type = projectPublicErrorIdentifier(classType, errorInfo.Type)
	body.Error.Code = projectPublicErrorIdentifier(classCode, errorInfo.Code)
	if safeReason != "" {
		body.Error.Reason = safeReason
	}
	if retryAfterSec != nil {
		body.Error.RetryAfter = retryAfterSec
	}
	if resetAt != nil {
		body.Error.ResetAt = resetAt
	}

	if upstreamDetails != nil {
		// Sanitize upstream details (simplified)
		if m, ok := upstreamDetails.(map[string]interface{}); ok {
			body.UpstreamDetails = sanitizeUpstreamDetails(m)
		}
	}

	return body
}

// sanitizeUpstreamDetails sanitizes upstream provider error details.
// See: open-sse/utils/errorSanitization.ts sanitizeUpstreamDetails()
func sanitizeUpstreamDetails(value map[string]interface{}) map[string]interface{} {
	blockedKeys := map[string]bool{
		"stack": true, "trace": true, "path": true, "file": true,
		"cwd": true, "dir": true, "password": true, "secret": true,
		"token": true, "key": true, "authorization": true, "cookie": true,
		"credential": true, "session": true,
	}

	result := make(map[string]interface{})
	for k, v := range value {
		lowerK := strings.ToLower(k)
		if blockedKeys[lowerK] {
			continue
		}
		if strings.Contains(lowerK, "password") || strings.Contains(lowerK, "secret") ||
			strings.Contains(lowerK, "token") || strings.Contains(lowerK, "key") ||
			strings.Contains(lowerK, "credential") || strings.Contains(lowerK, "session") {
			continue
		}
		if len(k) > 256 {
			continue
		}
		result[k] = sanitizeValue(v, 0)
	}
	return result
}

func sanitizeValue(value interface{}, depth int) interface{} {
	if depth > 4 {
		return "[truncated]"
	}
	if value == nil {
		return nil
	}
	switch v := value.(type) {
	case string:
		if len(v) > 4096 {
			return v[:4096]
		}
		return sanitizeErrorMessage(v)
	case int, int64, float64, bool:
		return v
	case map[string]interface{}:
		return sanitizeUpstreamDetails(v)
	case []interface{}:
		if len(v) > 32 {
			v = v[:32]
		}
		result := make([]interface{}, len(v))
		for i, item := range v {
			result[i] = sanitizeValue(item, depth+1)
		}
		return result
	default:
		return nil
	}
}

// ErrorResponse creates a non-streaming error Response.
// See: open-sse/utils/error.ts errorResponse()
func ErrorResponse(statusCode int, message string, classification *ErrorBodyClassification) *http.Response {
	body := BuildErrorBody(statusCode, message, nil, classification)
	jsonBody, _ := json.Marshal(body)

	headers := http.Header{}
	headers.Set("Content-Type", "application/json")
	if body.Error.RetryAfter != nil {
		headers.Set("Retry-After", fmt.Sprintf("%d", *body.Error.RetryAfter))
	}

	return &http.Response{
		StatusCode: statusCode,
		Header:     headers,
		Body:       &readCloser{body: jsonBody},
	}
}

// ErrorResponseWithComboDiagnostics creates an error response with combo diagnostics.
// See: open-sse/utils/error.ts errorResponseWithComboDiagnostics()
func ErrorResponseWithComboDiagnostics(statusCode int, message string, diagnostics *ComboDiagnostics, opts map[string]interface{}) *http.Response {
	safe := sanitizeComboDiagnostics(diagnostics)

	classification := &ErrorBodyClassification{}
	if opts != nil {
		if c, ok := opts["code"].(string); ok {
			classification.Code = c
		}
		if t, ok := opts["type"].(string); ok {
			classification.Type = t
		}
		if r, ok := opts["retryAfter"]; ok {
			classification.RetryAfter = r
		}
	}

	body := BuildErrorBody(statusCode, message, nil, classification)
	body.Diagnostics = safe
	if safe.Recovery != nil {
		body.RecoveryHint = safe.Recovery
	}

	jsonBody, _ := json.Marshal(body)

	headers := http.Header{}
	headers.Set("Content-Type", "application/json")
	headers.Set(HeaderComboPoolSize, fmt.Sprintf("%d", safe.PoolSize))
	headers.Set(HeaderComboAttempted, fmt.Sprintf("%d", safe.Attempted))

	excludedParts := make([]string, len(safe.Excluded))
	for i, e := range safe.Excluded {
		part := e.Provider
		if e.Model != "" {
			part += "/" + e.Model
		}
		part += ":" + e.Reason
		excludedParts[i] = part
	}
	excludedHeader := strings.Join(excludedParts, ",")
	if len(excludedHeader) > 900 {
		excludedHeader = excludedHeader[:900]
	}
	headers.Set(HeaderComboExcluded, toHeaderSafeAscii(excludedHeader))
	headers.Set(HeaderComboTerminalReason, toHeaderSafeAscii(safe.TerminalReason[:min(200, len(safe.TerminalReason))]))

	if body.Error.RetryAfter != nil {
		headers.Set("Retry-After", fmt.Sprintf("%d", *body.Error.RetryAfter))
	}

	if safe.Recovery != nil {
		headers.Set(HeaderRecoveryAction, string(safe.Recovery.Action))
		nextStep := toHeaderSafeAscii(safe.Recovery.NextStep)
		if len(nextStep) > 128 {
			nextStep = nextStep[:128]
		}
		headers.Set(HeaderRecoveryNextStep, nextStep)
		if safe.Recovery.RetryAfterSeconds != nil && *safe.Recovery.RetryAfterSeconds > 0 {
			headers.Set(HeaderRetryAfterSeconds, fmt.Sprintf("%d", *safe.Recovery.RetryAfterSeconds))
		}
	}

	return &http.Response{
		StatusCode: statusCode,
		Header:     headers,
		Body:       &readCloser{body: jsonBody},
	}
}

// sanitizeComboDiagnostics sanitizes combo diagnostics for public exposure.
// See: open-sse/utils/error.ts sanitizeComboDiagnostics()
func sanitizeComboDiagnostics(d *ComboDiagnostics) *ComboDiagnostics {
	if d == nil {
		return &ComboDiagnostics{}
	}

	recovery := sanitizeRecoveryHint(d.Recovery)

	out := &ComboDiagnostics{
		PoolSize:      d.PoolSize,
		Attempted:     d.Attempted,
		Excluded:      make([]ComboExclusion, 0, min(64, len(d.Excluded))),
		AttemptOrder:  make([]AttemptOrderEntry, 0, min(64, len(d.AttemptOrder))),
		TerminalReason: clampDiagStr(d.TerminalReason, 200),
	}

	for i, e := range d.Excluded {
		if i >= 64 {
			break
		}
		out.Excluded = append(out.Excluded, ComboExclusion{
			Provider: clampDiagStr(e.Provider, 64),
			Model:    clampDiagStr(e.Model, 96),
			Reason:   clampDiagStr(e.Reason, 64),
		})
	}

	for i, a := range d.AttemptOrder {
		if i >= 64 {
			break
		}
		out.AttemptOrder = append(out.AttemptOrder, AttemptOrderEntry{
			Provider: clampDiagStr(a.Provider, 64),
			Model:    clampDiagStr(a.Model, 96),
		})
	}

	if recovery != nil {
		out.Recovery = recovery
	}

	if len(d.SkippedTargets) > 0 {
		out.SkippedTargets = make([]ComboSkippedTargetGroup, 0, min(32, len(d.SkippedTargets)))
		for i, g := range d.SkippedTargets {
			if i >= 32 {
				break
			}
			targets := make([]string, 0, min(32, len(g.Targets)))
			for j, t := range g.Targets {
				if j >= 32 {
					break
				}
				targets = append(targets, clampDiagStr(t, 96))
			}
			out.SkippedTargets = append(out.SkippedTargets, ComboSkippedTargetGroup{
				Reason:  clampDiagStr(g.Reason, 64),
				Targets: targets,
			})
		}
	}

	return out
}

func clampDiagStr(v string, max int) string {
	if len(v) > max {
		return v[:max]
	}
	return v
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}

// sanitizeRecoveryHint sanitizes a recovery hint.
// See: open-sse/utils/error.ts sanitizeRecoveryHint()
func sanitizeRecoveryHint(r *ComboRecoveryHint) *ComboRecoveryHint {
	if r == nil {
		return nil
	}
	validActions := map[ComboRecoveryAction]bool{
		RecoveryActionTryAuto:     true,
		RecoveryActionWait:        true,
		RecoveryActionRetry:       true,
		RecoveryActionSwitchCombo: true,
	}
	if !validActions[r.Action] {
		return nil
	}
	nextStep := strings.TrimSpace(clampDiagStr(r.NextStep, 200))
	if nextStep == "" {
		return nil
	}
	hint := &ComboRecoveryHint{
		Action:   r.Action,
		NextStep: nextStep,
	}
	if r.RetryAfterSeconds != nil && *r.RetryAfterSeconds > 0 && *r.RetryAfterSeconds <= 3600 {
		v := *r.RetryAfterSeconds
		hint.RetryAfterSeconds = &v
	}
	return hint
}

// toHeaderSafeAscii converts a string to header-safe ASCII.
// See: open-sse/utils/error.ts toHeaderSafeAscii()
func toHeaderSafeAscii(v string) string {
	var out strings.Builder
	for _, r := range v {
		if r < 0x20 || r > 0x7e {
			out.WriteRune('?')
		} else {
			out.WriteRune(r)
		}
	}
	return out.String()
}

// UnavailableResponse creates a bare error envelope for unavailable providers.
// See: open-sse/utils/error.ts unavailableResponse()
func UnavailableResponse(statusCode int, message string, retryAfter interface{}, retryAfterHuman string) *http.Response {
	safeMessage := sanitizeErrorMessage(message)
	if safeMessage == "" {
		safeMessage = getDefaultErrorMessage(statusCode)
	}
	if retryAfterHuman != "" {
		safeMessage += " (" + sanitizeErrorMessage(retryAfterHuman) + ")"
	}

	retryAfterSec, resetAt := resolveRetryAfterInstant(retryAfter)

	body := map[string]interface{}{
		"error": map[string]interface{}{
			"message": safeMessage,
		},
	}
	if retryAfterSec != nil {
		body["error"].(map[string]interface{})["retry_after"] = *retryAfterSec
	}
	if resetAt != nil {
		body["error"].(map[string]interface{})["reset_at"] = *resetAt
	}

	jsonBody, _ := json.Marshal(body)

	headers := http.Header{}
	headers.Set("Content-Type", "application/json")
	if retryAfterSec != nil {
		headers.Set("Retry-After", fmt.Sprintf("%d", *retryAfterSec))
	}

	return &http.Response{
		StatusCode: statusCode,
		Header:     headers,
		Body:       &readCloser{body: jsonBody},
	}
}

// ProviderCircuitOpenResponse creates a 503 response for provider circuit breaker open.
// See: open-sse/utils/error.ts providerCircuitOpenResponse()
func ProviderCircuitOpenResponse(provider string, retryAfter interface{}, failureKind string) *http.Response {
	retryAfterSec := normalizeRetryAfterSeconds(retryAfter)
	safeProvider := projectPublicContextLabel(provider)
	if safeProvider == "" {
		safeProvider = "unknown"
	}

	body := map[string]interface{}{
		"error": map[string]interface{}{
			"message":       fmt.Sprintf("Provider %s circuit breaker is open", safeProvider),
			"type":          "server_error",
			"code":          "provider_circuit_open",
			"provider":      safeProvider,
			"retry_after":   retryAfterSec,
		},
	}
	if failureKind != "" {
		body["error"].(map[string]interface{})["failure_kind"] = failureKind
	}

	jsonBody, _ := json.Marshal(body)

	headers := http.Header{}
	headers.Set("Content-Type", "application/json")
	headers.Set("Retry-After", fmt.Sprintf("%d", retryAfterSec))
	headers.Set(HeaderProviderBreaker, "open")

	return &http.Response{
		StatusCode: 503,
		Header:     headers,
		Body:       &readCloser{body: jsonBody},
	}
}

// ModelCooldownResponse creates a 429 response for model cooldown.
// See: open-sse/utils/error.ts modelCooldownResponse()
func ModelCooldownResponse(model string, retryAfter interface{}, retryAfterAt string, credentialsCoolingCount int) *http.Response {
	retryAfterSec := normalizeRetryAfterSeconds(retryAfter)
	resolvedRetryAfterAt := retryAfterAt
	if resolvedRetryAfterAt == "" {
		// Try to use retryAfter as timestamp if it's a string
		if s, ok := retryAfter.(string); ok && len(s) > 0 {
			resolvedRetryAfterAt = s
		}
	}

	resolvedModel := projectPublicContextLabel(model)
	resetSeconds := retryAfterSec
	if resetSeconds <= 0 {
		resetSeconds = 1
	}

	var coolingCount *int
	if credentialsCoolingCount > 0 {
		coolingCount = &credentialsCoolingCount
	}

	body := map[string]interface{}{
		"error": map[string]interface{}{
			"message": func() string {
				if resolvedModel != "" {
					return fmt.Sprintf("All credentials for model %s are cooling down", resolvedModel)
				}
				return "All credentials for the requested model are cooling down"
			}(),
			"type":                "rate_limit_error",
			"code":                "model_cooldown",
			"reset_seconds":       resetSeconds,
		},
	}
	if resolvedModel != "" {
		body["error"].(map[string]interface{})["model"] = resolvedModel
	}
	if resolvedRetryAfterAt != "" {
		body["error"].(map[string]interface{})["retry_after"] = resolvedRetryAfterAt
	}
	if coolingCount != nil {
		body["error"].(map[string]interface{})["credentials_cooling"] = *coolingCount
	}

	jsonBody, _ := json.Marshal(body)

	headers := http.Header{}
	headers.Set("Content-Type", "application/json")
	headers.Set("Retry-After", fmt.Sprintf("%d", retryAfterSec))
	headers.Set(HeaderLocalCooldown, "model")

	return &http.Response{
		StatusCode: 429,
		Header:     headers,
		Body:       &readCloser{body: jsonBody},
	}
}

// normalizeRetryAfterSeconds normalizes a retry-after value to seconds (>=1).
// See: open-sse/utils/error.ts normalizeRetryAfterSeconds()
func normalizeRetryAfterSeconds(retryAfter interface{}) int {
	if retryAfter == nil {
		return 1
	}

	switch v := retryAfter.(type) {
	case int:
		if v > 0 && v < 1_000_000_000 {
			return max(v, 1)
		}
	case int64:
		if v > 0 && v < 1_000_000_000 {
			return max(int(v), 1)
		}
	case float64:
		if v > 0 && v < 1_000_000_000 {
			return max(int(v), 1)
		}
	case string:
		if sec, err := parseInt(v); err == nil && sec > 0 {
			return max(sec, 1)
		}
		// Try parsing as RFC3339 (with or without timezone)
		if t, err := time.Parse(time.RFC3339, v); err == nil {
			ms := int(time.Until(t).Milliseconds())
			if ms > 0 {
				return max((ms+999)/1000, 1)
			}
		}
		// Try parsing as RFC3339Nano
		if t, err := time.Parse(time.RFC3339Nano, v); err == nil {
			ms := int(time.Until(t).Milliseconds())
			if ms > 0 {
				return max((ms+999)/1000, 1)
			}
		}
	case time.Time:
		ms := int(time.Until(v).Milliseconds())
		if ms > 0 {
			return max((ms+999)/1000, 1)
		}
	}
	return 1
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}

// projectPublicContextLabel projects a context label for public exposure.
func projectPublicContextLabel(value string) string {
	if value == "" {
		return ""
	}
	trimmed := strings.TrimSpace(value)
	if len(trimmed) == 0 || len(trimmed) > 256 {
		return ""
	}
	// Check for control characters (including newline, tab, etc.)
	for _, r := range trimmed {
		if r < 0x20 || r == 0x7f {
			return ""
		}
	}
	if sanitizeErrorMessage(trimmed) != trimmed {
		return ""
	}
	return trimmed
}

// projectPublicRetryTimestamp projects a retry timestamp for public exposure.
func projectPublicRetryTimestamp(value string) string {
	if value == "" {
		return ""
	}
	trimmed := strings.TrimSpace(value)
	if !strings.HasPrefix(trimmed, "20") || len(trimmed) != 24 || trimmed[23] != 'Z' {
		return ""
	}
	if _, err := time.Parse(time.RFC3339Nano, trimmed); err != nil {
		return ""
	}
	return trimmed
}

// WriteStreamError writes an error frame to an SSE stream.
// See: open-sse/utils/error.ts writeStreamError()
func WriteStreamError(w http.ResponseWriter, statusCode int, message string) error {
	body := BuildErrorBody(statusCode, sanitizeErrorMessage(message), nil, nil)
	jsonBody, _ := json.Marshal(body)
	_, err := fmt.Fprintf(w, "data: %s\n\n", string(jsonBody))
	return err
}

// readCloser implements io.ReadCloser for a byte slice.
type readCloser struct {
	body []byte
	pos  int
}

func (r *readCloser) Read(p []byte) (n int, err error) {
	if r.pos >= len(r.body) {
		return 0, io.EOF
	}
	n = copy(p, r.body[r.pos:])
	r.pos += n
	return n, nil
}

func (r *readCloser) Close() error {
	return nil
}
package gateway

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"
)

func TestBuildErrorBody(t *testing.T) {
	tests := []struct {
		name           string
		statusCode     int
		message        string
		classification *ErrorBodyClassification
		wantMessage    string
		wantType       string
		wantCode       string
		wantRetryAfter *int
	}{
		{
			name:        "basic 400 error",
			statusCode:  400,
			message:     "Invalid request",
			wantMessage: "Invalid request",
			wantType:    "invalid_request_error",
			wantCode:    "invalid_request",
		},
		{
			name:       "401 with classification override",
			statusCode: 401,
			message:    "Auth failed",
			classification: &ErrorBodyClassification{
				Type: "custom_auth_error",
				Code: "custom_code",
			},
			wantMessage: "Auth failed",
			wantType:    "custom_auth_error",
			wantCode:    "custom_code",
		},
		{
			name:       "429 with retry-after",
			statusCode: 429,
			message:    "Rate limited",
			classification: &ErrorBodyClassification{
				RetryAfter: 60,
			},
			wantMessage:    "Rate limited",
			wantType:       "rate_limit_error",
			wantCode:       "rate_limit_exceeded",
			wantRetryAfter: new(60),
		},
		{
			name:        "500 with upstream details",
			statusCode:  500,
			message:     "Internal error",
			wantMessage: "Internal error",
			wantType:    "server_error",
			wantCode:    "internal_error",
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			body := BuildErrorBody(tt.statusCode, tt.message, nil, tt.classification)
			if body.Error.Message != tt.wantMessage {
				t.Errorf("Message = %q, want %q", body.Error.Message, tt.wantMessage)
			}
			if body.Error.Type != tt.wantType {
				t.Errorf("Type = %q, want %q", body.Error.Type, tt.wantType)
			}
			if body.Error.Code != tt.wantCode {
				t.Errorf("Code = %q, want %q", body.Error.Code, tt.wantCode)
			}
			if tt.wantRetryAfter != nil {
				if body.Error.RetryAfter == nil || *body.Error.RetryAfter != *tt.wantRetryAfter {
					t.Errorf("RetryAfter = %v, want %v", body.Error.RetryAfter, tt.wantRetryAfter)
				}
			}
		})
	}
}

func TestErrorResponse(t *testing.T) {
	resp := ErrorResponse(400, "Bad request", nil)
	if resp.StatusCode != 400 {
		t.Errorf("StatusCode = %d, want 400", resp.StatusCode)
	}
	if resp.Header.Get("Content-Type") != "application/json" {
		t.Errorf("Content-Type = %q, want application/json", resp.Header.Get("Content-Type"))
	}

	var body ErrorResponseBody
	if err := json.NewDecoder(resp.Body).Decode(&body); err != nil {
		t.Fatalf("Failed to decode body: %v", err)
	}
	if body.Error.Message != "Bad request" {
		t.Errorf("Message = %q, want Bad request", body.Error.Message)
	}
}

func TestProviderCircuitOpenResponse(t *testing.T) {
	resp := ProviderCircuitOpenResponse("anthropic", 30, "rate_limit")
	if resp.StatusCode != 503 {
		t.Errorf("StatusCode = %d, want 503", resp.StatusCode)
	}
	if resp.Header.Get("Content-Type") != "application/json" {
		t.Errorf("Content-Type = %q, want application/json", resp.Header.Get("Content-Type"))
	}
	if resp.Header.Get("Retry-After") != "30" {
		t.Errorf("Retry-After = %q, want 30", resp.Header.Get("Retry-After"))
	}
	if resp.Header.Get(HeaderProviderBreaker) != "open" {
		t.Errorf("X-OmniRoute-Provider-Breaker = %q, want open", resp.Header.Get(HeaderProviderBreaker))
	}

	var body map[string]any
	if err := json.NewDecoder(resp.Body).Decode(&body); err != nil {
		t.Fatalf("Failed to decode body: %v", err)
	}
	errObj := body["error"].(map[string]any)
	if errObj["code"] != "provider_circuit_open" {
		t.Errorf("code = %v, want provider_circuit_open", errObj["code"])
	}
	if errObj["provider"] != "anthropic" {
		t.Errorf("provider = %v, want anthropic", errObj["provider"])
	}
	if errObj["failure_kind"] != "rate_limit" {
		t.Errorf("failure_kind = %v, want rate_limit", errObj["failure_kind"])
	}
}

func TestModelCooldownResponse(t *testing.T) {
	resp := ModelCooldownResponse("gpt-4o", 45, "", 3)
	if resp.StatusCode != 429 {
		t.Errorf("StatusCode = %d, want 429", resp.StatusCode)
	}
	if resp.Header.Get("Retry-After") != "45" {
		t.Errorf("Retry-After = %q, want 45", resp.Header.Get("Retry-After"))
	}
	if resp.Header.Get(HeaderLocalCooldown) != "model" {
		t.Errorf("X-OmniRoute-Local-Cooldown = %q, want model", resp.Header.Get(HeaderLocalCooldown))
	}

	var body map[string]any
	if err := json.NewDecoder(resp.Body).Decode(&body); err != nil {
		t.Fatalf("Failed to decode body: %v", err)
	}
	errObj := body["error"].(map[string]any)
	if errObj["code"] != "model_cooldown" {
		t.Errorf("code = %v, want model_cooldown", errObj["code"])
	}
	if errObj["type"] != "rate_limit_error" {
		t.Errorf("type = %v, want rate_limit_error", errObj["type"])
	}
	if errObj["model"] != "gpt-4o" {
		t.Errorf("model = %v, want gpt-4o", errObj["model"])
	}
	if errObj["reset_seconds"] != float64(45) {
		t.Errorf("reset_seconds = %v, want 45", errObj["reset_seconds"])
	}
	if errObj["credentials_cooling"] != float64(3) {
		t.Errorf("credentials_cooling = %v, want 3", errObj["credentials_cooling"])
	}
}

func TestUnavailableResponse(t *testing.T) {
	resp := UnavailableResponse(503, "No providers available", 60, "reset after 60s")
	if resp.StatusCode != 503 {
		t.Errorf("StatusCode = %d, want 503", resp.StatusCode)
	}

	var body map[string]any
	if err := json.NewDecoder(resp.Body).Decode(&body); err != nil {
		t.Fatalf("Failed to decode body: %v", err)
	}
	errObj := body["error"].(map[string]any)
	if errObj["message"] != "No providers available (reset after 60s)" {
		t.Errorf("message = %v, want 'No providers available (reset after 60s)'", errObj["message"])
	}
	if errObj["retry_after"] != float64(60) {
		t.Errorf("retry_after = %v, want 60", errObj["retry_after"])
	}
}

func TestErrorResponseWithComboDiagnostics(t *testing.T) {
	diagnostics := &ComboDiagnostics{
		PoolSize:  5,
		Attempted: 3,
		Excluded: []ComboExclusion{
			{Provider: "openai", Model: "gpt-4o", Reason: "quota_exhausted"},
			{Provider: "anthropic", Model: "claude-3-5-sonnet", Reason: "rate_limit"},
		},
		AttemptOrder: []AttemptOrderEntry{
			{Provider: "openai", Model: "gpt-4o"},
			{Provider: "anthropic", Model: "claude-3-5-sonnet"},
			{Provider: "google", Model: "gemini-1.5-pro"},
		},
		TerminalReason: "ALL_ACCOUNTS_INACTIVE",
		Recovery: &ComboRecoveryHint{
			Action:            RecoveryActionTryAuto,
			RetryAfterSeconds: new(30),
			NextStep:          "Try auto-combo with different providers",
		},
	}

	resp := ErrorResponseWithComboDiagnostics(503, "All providers exhausted", diagnostics, map[string]any{
		"code": "ALL_ACCOUNTS_INACTIVE",
	})

	if resp.StatusCode != 503 {
		t.Errorf("StatusCode = %d, want 503", resp.StatusCode)
	}

	if resp.Header.Get(HeaderComboPoolSize) != "5" {
		t.Errorf("x-omniroute-combo-pool-size = %q, want 5", resp.Header.Get(HeaderComboPoolSize))
	}
	if resp.Header.Get(HeaderComboAttempted) != "3" {
		t.Errorf("x-omniroute-combo-attempted = %q, want 3", resp.Header.Get(HeaderComboAttempted))
	}
	if resp.Header.Get(HeaderRecoveryAction) != "try-auto" {
		t.Errorf("x-omniroute-recovery-action = %q, want try-auto", resp.Header.Get(HeaderRecoveryAction))
	}

	var body ErrorResponseBody
	if err := json.NewDecoder(resp.Body).Decode(&body); err != nil {
		t.Fatalf("Failed to decode body: %v", err)
	}
	if body.Diagnostics == nil {
		t.Fatal("Diagnostics should not be nil")
	}
	if body.Diagnostics.PoolSize != 5 {
		t.Errorf("PoolSize = %d, want 5", body.Diagnostics.PoolSize)
	}
	if len(body.Diagnostics.Excluded) != 2 {
		t.Errorf("Excluded count = %d, want 2", len(body.Diagnostics.Excluded))
	}
	if body.Diagnostics.Recovery == nil {
		t.Fatal("Recovery should not be nil")
	}
	if body.Diagnostics.Recovery.Action != RecoveryActionTryAuto {
		t.Errorf("Recovery.Action = %v, want try-auto", body.Diagnostics.Recovery.Action)
	}
}

func TestWriteStreamError(t *testing.T) {
	w := httptest.NewRecorder()
	err := WriteStreamError(w, 500, "Stream error")
	if err != nil {
		t.Errorf("WriteStreamError returned error: %v", err)
	}

	body := w.Body.String()
	if body == "" {
		t.Fatal("Body should not be empty")
	}

	// Should be SSE format: data: {...}\n\n
	if !contains(body, "data:") || !contains(body, "\"error\"") {
		t.Errorf("Body not in SSE error format: %s", body)
	}
}

func TestSanitizeErrorMessage(t *testing.T) {
	tests := []struct {
		name     string
		input    string
		expected string
	}{
		{
			name:     "basic message",
			input:    "Simple error message",
			expected: "Simple error message",
		},
		{
			name:     "message with stack trace",
			input:    "Error: something failed\n  at function1 (file.js:10)\n  at function2 (file.js:20)",
			expected: "Error: something failed",
		},
		{
			name:     "long message truncated",
			input:    string(make([]byte, 5000)),
			expected: string(make([]byte, 4096)),
		},
		{
			name:     "redacts x-api-key header and assignment",
			input:    `upstream rejected x-api-key: secret-hdr-val and x-api-key="quoted-secret"`,
			expected: `upstream rejected x-api-key: [REDACTED] and x-api-key="[REDACTED]"`,
		},
		{
			name:     "redacts api_key and key query params",
			input:    "request failed at https://api.example.com/v1/chat?api_key=qsecret123&key=ksecret456&model=gpt-4",
			expected: "request failed at https://api.example.com/v1/chat?api_key=[REDACTED]&key=[REDACTED]&model=gpt-4",
		},
		{
			name:     "redacts standalone api_key param",
			input:    "form failure api_key=formsecret999&retry=1",
			expected: "form failure api_key=[REDACTED]&retry=1",
		},
		{
			name:     "redacts scheme userinfo credentials",
			input:    "dial failed https://alice:superpass123@proxy.internal:8443/v1",
			expected: "dial failed https://[REDACTED]:[REDACTED]@proxy.internal:8443/v1",
		},
		{
			name:     "redacts bearer and sk tokens",
			input:    "auth failed Bearer tok.abc_123 and sk-abcdefgh12345678",
			expected: "auth failed Bearer [REDACTED] and [REDACTED]",
		},
		{
			name:     "redacts Basic auth and labeled credentials",
			input:    `upstream error Basic dXNlcjpwYXNz access_token=at_123456 refresh_token="rt_987654" password=s3cret&next=1`,
			expected: `upstream error Basic [REDACTED] access_token=[REDACTED] refresh_token="[REDACTED]" password=[REDACTED]&next=1`,
		},
		{
			name:     "redacts Authorization header with Basic scheme",
			input:    "Authorization: Basic dXNlcjpwYXNz",
			expected: "Authorization: Basic [REDACTED]",
		},
		{
			name:     "redacts Authorization header with Bearer scheme",
			input:    "Authorization: Bearer tok.abc_123",
			expected: "Authorization: Bearer [REDACTED]",
		},
		{
			name:     "preserves ordinary error text mentioning tokens or keys",
			input:    "Rate limit exceeded: token count 5000 exceeds window",
			expected: "Rate limit exceeded: token count 5000 exceeds window",
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := sanitizeErrorMessage(tt.input)
			if result != tt.expected {
				t.Errorf("sanitizeErrorMessage(%q) = %q, want %q", tt.input, result, tt.expected)
			}
		})
	}
}

func TestBuildErrorBodyAndWriteStreamError_RedactsLabeledAndBasicCredentials(t *testing.T) {
	rawMsg := `upstream failed: Authorization: Basic dXNlcjpwYXNz, access_token=at_secret_99, "client_secret":"cs_secret_42" — please retry`

	// 1. BuildErrorBody
	body := BuildErrorBody(http.StatusBadGateway, rawMsg, nil, nil)
	encoded, err := json.Marshal(body)
	if err != nil {
		t.Fatalf("marshal BuildErrorBody: %v", err)
	}
	bodyStr := string(encoded)
	for _, leaked := range []string{"dXNlcjpwYXNz", "at_secret_99", "cs_secret_42"} {
		if strings.Contains(bodyStr, leaked) {
			t.Fatalf("BuildErrorBody leaked credential %q: %s", leaked, bodyStr)
		}
	}
	for _, kept := range []string{"upstream failed:", "Basic [REDACTED]", "access_token=[REDACTED]", "please retry"} {
		if !strings.Contains(bodyStr, kept) {
			t.Fatalf("BuildErrorBody dropped expected text %q: %s", kept, bodyStr)
		}
	}

	// 2. WriteStreamError
	rec := httptest.NewRecorder()
	if err := WriteStreamError(rec, http.StatusBadGateway, rawMsg); err != nil {
		t.Fatalf("WriteStreamError returned error: %v", err)
	}
	wire := rec.Body.String()
	for _, leaked := range []string{"dXNlcjpwYXNz", "at_secret_99", "cs_secret_42"} {
		if strings.Contains(wire, leaked) {
			t.Fatalf("WriteStreamError leaked credential %q: %s", leaked, wire)
		}
	}
	for _, kept := range []string{"data: ", "upstream failed:", "Basic [REDACTED]", "access_token=[REDACTED]", "please retry"} {
		if !strings.Contains(wire, kept) {
			t.Fatalf("WriteStreamError dropped expected text %q: %s", kept, wire)
		}
	}
}

func TestSanitizeUpstreamDetails(t *testing.T) {
	input := map[string]any{
		"code":     "invalid_request",
		"message":  "Invalid request",
		"stack":    "Error at line 10",
		"password": "secret123",
		"api_key":  "sk-12345",
		"nested": map[string]any{
			"token": "nested-token",
			"valid": "data",
		},
	}

	result := sanitizeUpstreamDetails(input)

	if _, ok := result["stack"]; ok {
		t.Error("stack should be removed")
	}
	if _, ok := result["password"]; ok {
		t.Error("password should be removed")
	}
	if _, ok := result["api_key"]; ok {
		t.Error("api_key should be removed")
	}
	if result["code"] != "invalid_request" {
		t.Errorf("code should be preserved, got %v", result["code"])
	}
	if result["message"] != "Invalid request" {
		t.Errorf("message should be preserved, got %v", result["message"])
	}
	nested := result["nested"].(map[string]any)
	if _, ok := nested["token"]; ok {
		t.Error("nested token should be removed")
	}
	if nested["valid"] != "data" {
		t.Errorf("nested valid should be preserved, got %v", nested["valid"])
	}
}

func TestToHeaderSafeAscii(t *testing.T) {
	tests := []struct {
		input    string
		expected string
	}{
		{"simple", "simple"},
		{"with spaces", "with spaces"},
		{"with\nnewline", "with?newline"},
		{"with\ttab", "with?tab"},
		{"with\x00null", "with?null"},
		{"café", "caf?"},
	}

	for _, tt := range tests {
		t.Run(tt.input, func(t *testing.T) {
			result := toHeaderSafeAscii(tt.input)
			if result != tt.expected {
				t.Errorf("toHeaderSafeAscii(%q) = %q, want %q", tt.input, result, tt.expected)
			}
		})
	}
}

func TestNormalizeRetryAfterSeconds(t *testing.T) {
	rfc3339Future := time.Now().Add(2 * time.Minute).Format(time.RFC3339)
	timeFuture := time.Now().Add(3 * time.Minute)
	t.Logf("RFC3339 future input: %s", rfc3339Future)
	t.Logf("Time future input: %v", timeFuture)

	tests := []struct {
		name     string
		input    any
		expected int
	}{
		{"int seconds", 30, 30},
		{"int64 seconds", int64(45), 45},
		{"float seconds", 60.0, 60},
		{"string seconds", "90", 90},
		{"RFC3339 future", rfc3339Future, 120},
		{"time.Time future", timeFuture, 180},
		{"nil", nil, 1},
		{"zero", 0, 1},
		{"negative", -5, 1},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := normalizeRetryAfterSeconds(tt.input)
			if tt.name == "RFC3339 future" || tt.name == "time.Time future" {
				if result < tt.expected-2 || result > tt.expected {
					t.Errorf("normalizeRetryAfterSeconds(%v) = %d, want in [%d, %d]", tt.input, result, tt.expected-2, tt.expected)
				}
				return
			}
			if result != tt.expected {
				t.Errorf("normalizeRetryAfterSeconds(%v) = %d, want %d", tt.input, result, tt.expected)
			}
		})
	}
}

func TestProjectPublicContextLabel(t *testing.T) {
	tests := []struct {
		name     string
		input    string
		expected string
	}{
		{"valid", "anthropic", "anthropic"},
		{"empty", "", ""},
		{"too long", string(make([]byte, 300)), ""},
		{"with control chars", "test\x00value", ""},
		{"with newline", "test\nvalue", ""},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := projectPublicContextLabel(tt.input)
			if result != tt.expected {
				t.Errorf("projectPublicContextLabel(%q) = %q, want %q", tt.input, result, tt.expected)
			}
		})
	}
}

//go:fix inline
func intPtr(i int) *int {
	return new(i)
}

func contains(s, substr string) bool {
	return len(s) >= len(substr) && (s == substr || len(s) > len(substr) && (s[:len(substr)] == substr || contains(s[1:], substr)))
}

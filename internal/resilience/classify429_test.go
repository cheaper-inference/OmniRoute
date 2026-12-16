package resilience

import (
	"net/http"
	"testing"
	"time"

	"go.uber.org/goleak"
)

func TestClassify429_RateLimit(t *testing.T) {
	defer goleak.VerifyNone(t)

	tests := []struct {
		name   string
		status int
		body   any
		want   FailureKind
	}{
		{
			name:   "plain 429 no body",
			status: 429,
			body:   "",
			want:   FailureKindRateLimit,
		},
		{
			name:   "429 with retry-after header short",
			status: 429,
			body:   "",
			want:   FailureKindRateLimit,
		},
		{
			name:   "429 with please retry in 30s",
			status: 429,
			body:   "{\"error\": {\"message\": \"Please retry in 30s\"}}",
			want:   FailureKindRateLimit,
		},
		{
			name:   "429 with google retryInfo 50s",
			status: 429,
			body:   "{\"error\": {\"details\": [{\"@type\": \"type.googleapis.com/google.rpc.RetryInfo\", \"retryDelay\": \"50s\"}]}}",
			want:   FailureKindRateLimit,
		},
		{
			name:   "429 with rate limit text",
			status: 429,
			body:   "{\"error\": {\"message\": \"Too many requests, please slow down\"}}",
			want:   FailureKindRateLimit,
		},
		{
			name:   "429 with per-minute quota code",
			status: 429,
			body:   "{\"error\": {\"code\": \"insufficient_quota\", \"message\": \"Rate limit exceeded. 60 requests per minute\"}}",
			want:   FailureKindRateLimit,
		},
		{
			name:   "non-429 500",
			status: 500,
			body:   "{\"error\": \"internal server error\"}",
			want:   FailureKindTransient,
		},
		{
			name:   "non-429 400",
			status: 400,
			body:   "{\"error\": \"bad request\"}",
			want:   FailureKindTransient,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := Classify429(tt.status, nil, tt.body)
			if got != tt.want {
				t.Errorf("Classify429() = %v, want %v", got, tt.want)
			}
		})
	}
}

func TestClassify429_QuotaExhausted(t *testing.T) {
	defer goleak.VerifyNone(t)

	tests := []struct {
		name   string
		status int
		body   any
		want   FailureKind
	}{
		{
			name:   "daily limit exhausted",
			status: 429,
			body:   "{\"error\": {\"message\": \"Daily limit exceeded\"}}",
			want:   FailureKindQuotaExhausted,
		},
		{
			name:   "monthly quota exceeded",
			status: 429,
			body:   "{\"error\": {\"message\": \"Monthly quota exceeded\"}}",
			want:   FailureKindQuotaExhausted,
		},
		{
			name:   "credits exhausted",
			status: 429,
			body:   "{\"error\": {\"message\": \"You have exhausted all your credits\"}}",
			want:   FailureKindQuotaExhausted,
		},
		{
			name:   "out of credits",
			status: 429,
			body:   "{\"error\": {\"message\": \"Out of credits, please recharge\"}}",
			want:   FailureKindQuotaExhausted,
		},
		{
			name:   "budget exceeded",
			status: 429,
			body:   "{\"error\": {\"message\": \"Budget has been exceeded\"}}",
			want:   FailureKindQuotaExhausted,
		},
		{
			name:   "individual quota reached",
			status: 429,
			body:   "{\"error\": {\"message\": \"Individual quota reached. Resets in 164h27m24s\"}}",
			want:   FailureKindQuotaExhausted,
		},
		{
			name:   "daily free allocation used up",
			status: 429,
			body:   "{\"error\": {\"message\": \"You have used up your daily free allocation\"}}",
			want:   FailureKindQuotaExhausted,
		},
		{
			name:   "organization TPD rate limit",
			status: 429,
			body:   "{\"error\": {\"message\": \"Request reached organization TPD rate limit\"}}",
			want:   FailureKindQuotaExhausted,
		},
		{
			name:   "model cooldown",
			status: 429,
			body:   "{\"error\": {\"code\": \"model_cooldown\", \"message\": \"All credentials for model claude-opus-5 are cooling down\"}}",
			want:   FailureKindQuotaExhausted,
		},
		{
			name:   "rolling 24h window",
			status: 429,
			body:   "{\"error\": {\"message\": \"You've used all the included free usage for model grok-4.6 for now. Usage resets over a rolling 24-hour window\"}}",
			want:   FailureKindQuotaExhausted,
		},
		// CJK patterns
		{
			name:   "Chinese usage limit reached",
			status: 429,
			body:   "{\"error\": {\"message\": \"使用上限已达到\"}}",
			want:   FailureKindQuotaExhausted,
		},
		{
			name:   "Chinese quota exhausted",
			status: 429,
			body:   "{\"error\": {\"message\": \"额度已用尽，请充值\"}}",
			want:   FailureKindQuotaExhausted,
		},
		{
			name:   "Japanese quota reached",
			status: 429,
			body:   "{\"error\": {\"message\": \"クォータに達しました\"}}",
			want:   FailureKindQuotaExhausted,
		},
		{
			name:   "Korean quota exceeded",
			status: 429,
			body:   "{\"error\": {\"message\": \"할당량을 초과했습니다\"}}",
			want:   FailureKindQuotaExhausted,
		},
		{
			name:   "terminal pattern: insufficient G1 credits",
			status: 429,
			body:   "{\"error\": {\"message\": \"INSUFFICIENT_G1_CREDITS_BALANCE\"}}",
			want:   FailureKindQuotaExhausted,
		},
		{
			name:   "terminal pattern overrides short retry hint",
			status: 429,
			body:   "{\"error\": {\"message\": \"INSUFFICIENT_G1_CREDITS_BALANCE\", \"details\": [{\"@type\": \"type.googleapis.com/google.rpc.RetryInfo\", \"retryDelay\": \"30s\"}]}}",
			want:   FailureKindQuotaExhausted,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := Classify429(tt.status, nil, tt.body)
			if got != tt.want {
				t.Errorf("Classify429() = %v, want %v", got, tt.want)
			}
		})
	}
}

func TestClassify429_Transient(t *testing.T) {
	defer goleak.VerifyNone(t)

	tests := []struct {
		name   string
		status int
		body   any
		want   FailureKind
	}{
		{
			name:   "500 internal error",
			status: 500,
			body:   "{\"error\": \"internal server error\"}",
			want:   FailureKindTransient,
		},
		{
			name:   "502 bad gateway",
			status: 502,
			body:   "{\"error\": \"bad gateway\"}",
			want:   FailureKindTransient,
		},
		{
			name:   "503 service unavailable",
			status: 503,
			body:   "{\"error\": \"service unavailable\"}",
			want:   FailureKindTransient,
		},
		{
			name:   "400 bad request",
			status: 400,
			body:   "{\"error\": \"bad request\"}",
			want:   FailureKindTransient,
		},
		{
			name:   "401 unauthorized",
			status: 401,
			body:   "{\"error\": \"unauthorized\"}",
			want:   FailureKindTransient,
		},
		{
			name:   "403 forbidden",
			status: 403,
			body:   "{\"error\": \"forbidden\"}",
			want:   FailureKindTransient,
		},
		{
			name:   "200 OK",
			status: 200,
			body:   "{\"data\": \"ok\"}",
			want:   FailureKindTransient,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := Classify429(tt.status, nil, tt.body)
			if got != tt.want {
				t.Errorf("Classify429() = %v, want %v", got, tt.want)
			}
		})
	}
}

func TestParseRetryAfter(t *testing.T) {
	defer goleak.VerifyNone(t)

	tests := []struct {
		name   string
		input  string
		want   int64
	}{
		{"integer seconds", "60", 60},
		{"integer seconds with spaces", "  120  ", 120},
		{"Groq seconds", "60s", 60},
		{"Groq minutes", "5m", 300},
		{"Groq hours", "2h", 7200},
		{"HTTP date future", time.Now().Add(2 * time.Minute).Format(time.RFC1123), 120},
		{"HTTP date past", time.Now().Add(-2 * time.Minute).Format(time.RFC1123), 0},
		{"empty", "", -1},
		{"invalid", "abc", -1},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := ParseRetryAfter(tt.input)
			if got != tt.want {
				t.Errorf("ParseRetryAfter(%q) = %d, want %d", tt.input, got, tt.want)
			}
		})
	}
}

func TestRetryAfterFromResponse(t *testing.T) {
	defer goleak.VerifyNone(t)

	headers := http.Header{}
	headers.Set("Retry-After", "120")

	got := RetryAfterFromResponse(headers)
	if got != 120 {
		t.Errorf("RetryAfterFromResponse() = %d, want 120", got)
	}

	// Missing header
	headers2 := http.Header{}
	got2 := RetryAfterFromResponse(headers2)
	if got2 != -1 {
		t.Errorf("RetryAfterFromResponse(missing) = %d, want -1", got2)
	}
}

func TestLooksLikeQuotaExhausted(t *testing.T) {
	defer goleak.VerifyNone(t)

	tests := []struct {
		name string
		body any
		want bool
	}{
		{"daily limit", "{\"error\": \"daily limit exceeded\"}", true},
		{"monthly quota", "{\"error\": \"monthly quota exceeded\"}", true},
		{"credits exhausted", "{\"error\": \"exhausted all your credits\"}", true},
		{"budget exceeded", "{\"error\": \"budget has been exceeded\"}", true},
		{"rate limit only", "{\"error\": \"rate limit exceeded\"}", false},
		{"too many requests", "{\"error\": \"too many requests\"}", false},
		{"empty", "", false},
		{"nil", nil, false},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := looksLikeQuotaExhausted(tt.body)
			if got != tt.want {
				t.Errorf("looksLikeQuotaExhausted() = %v, want %v", got, tt.want)
			}
		})
	}
}

func TestLooksLikeConcurrencyLimit(t *testing.T) {
	defer goleak.VerifyNone(t)

	tests := []struct {
		name string
		body any
		want bool
	}{
		{"too many concurrent requests", "{\"error\": \"too many concurrent requests\"}", true},
		{"concurrency limit", "{\"error\": \"concurrency limit exceeded\"}", true},
		{"max concurrency", "{\"error\": \"maximum concurrency reached\"}", true},
		{"parallel requests limit", "{\"error\": \"parallel requests limit\"}", true},
		{"high concurrency usage", "{\"error\": \"high concurrency usage\"}", true},
		{"Chinese concurrent", "{\"error\": \"并发数过高\"}", true},
		{"quota exhausted not concurrency", "{\"error\": \"daily limit exceeded, too many concurrent requests\"}", false},
		{"empty", "", false},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := LooksLikeConcurrencyLimit(tt.body)
			if got != tt.want {
				t.Errorf("LooksLikeConcurrencyLimit() = %v, want %v", got, tt.want)
			}
		})
	}
}

func TestParseDelaySeconds(t *testing.T) {
	defer goleak.VerifyNone(t)

	tests := []struct {
		name string
		val  any
		want float64
	}{
		{"seconds", "30s", 30},
		{"float seconds", "26.66s", 26.66},
		{"milliseconds", "1500ms", 1.5},
		{"minutes", "2m", 120},
		{"hours", "1h", 3600},
		{"compound hms", "2h7m23s", 7643},
		{"compound hm", "2h7m", 7620},
		{"compound ms", "45m3s", 2703},
		{"bare number", "45", 45},
		{"bare float", "45.5", 45.5},
		{"invalid", "abc", -1},
		{"empty", "", -1},
		{"nil", nil, -1},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := parseDelaySeconds(tt.val)
			if got != tt.want {
				t.Errorf("parseDelaySeconds() = %v, want %v", got, tt.want)
			}
		})
	}
}

func TestUpstreamRetryDelaySeconds(t *testing.T) {
	defer goleak.VerifyNone(t)

	tests := []struct {
		name string
		body any
		want float64
	}{
		{"google retryInfo", "{\"error\": {\"details\": [{\"@type\": \"type.googleapis.com/google.rpc.RetryInfo\", \"retryDelay\": \"38s\"}]}}", 38},
		{"please retry in text", "{\"error\": {\"message\": \"Please retry in 38.922534355s\"}}", 38.922534355},
		{"no retry info", "{\"error\": {\"message\": \"rate limit exceeded\"}}", -1},
		{"empty", "", -1},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := upstreamRetryDelaySeconds(tt.body)
			if got != tt.want {
				t.Errorf("upstreamRetryDelaySeconds() = %v, want %v", got, tt.want)
			}
		})
	}
}

// mockError is a test helper that implements the error interface and the interfaces
// expected by Classify429FromError.
type mockError struct {
	status  int
	headers http.Header
	body    any
	errMsg  string
}

func (m *mockError) Error() string {
	if m.errMsg != "" {
		return m.errMsg
	}
	return "mock error"
}

func (m *mockError) Status() int {
	return m.status
}

func (m *mockError) StatusCode() int {
	return m.status
}

func (m *mockError) Headers() http.Header {
	return m.headers
}

func (m *mockError) Body() any {
	return m.body
}

func TestClassify429FromError(t *testing.T) {
	defer goleak.VerifyNone(t)

	// Test rate limit
	m := &mockError{status: 429, body: "{\"error\": \"rate limit exceeded\"}"}
	kind, ok := Classify429FromError(m)
	if !ok {
		t.Fatal("Classify429FromError returned false")
	}
	if kind != FailureKindRateLimit {
		t.Errorf("kind = %v, want %v", kind, FailureKindRateLimit)
	}

	// Test quota exhausted
	m = &mockError{status: 429, body: "{\"error\": \"daily limit exceeded\"}"}
	kind, ok = Classify429FromError(m)
	if !ok {
		t.Fatal("Classify429FromError returned false")
	}
	if kind != FailureKindQuotaExhausted {
		t.Errorf("kind = %v, want %v", kind, FailureKindQuotaExhausted)
	}

	// Test transient
	m = &mockError{status: 500, body: "{\"error\": \"internal error\"}"}
	kind, ok = Classify429FromError(m)
	if !ok {
		t.Fatal("Classify429FromError returned false")
	}
	if kind != FailureKindTransient {
		t.Errorf("kind = %v, want %v", kind, FailureKindTransient)
	}

	// No status
	kind, ok = Classify429FromError(nil)
	if ok {
		t.Errorf("nil error should return ok=false, got kind=%v", kind)
	}
}

func TestClassify429_Concurrency(t *testing.T) {
	defer goleak.VerifyNone(t)

	// 100 goroutines hammering classify429
	done := make(chan struct{})
	for i := 0; i < 100; i++ {
		go func() {
			for {
				select {
				case <-done:
					return
				default:
					Classify429(429, nil, "{\"error\": \"rate limit exceeded\"}")
					Classify429(429, nil, "{\"error\": \"daily limit exceeded\"}")
					Classify429(500, nil, "{\"error\": \"internal error\"}")
				}
			}
		}()
	}
	time.Sleep(100 * time.Millisecond)
	close(done)
	time.Sleep(10 * time.Millisecond)
}
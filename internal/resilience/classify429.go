// Package resilience provides concurrency control, circuit breaking, rate limiting,
// request deduplication, and authentication utilities for the OmniRoute gateway.
package resilience

import (
	"encoding/json"
	"net/http"
	"regexp"
	"strconv"
	"strings"
	"time"
)

// classify429Response holds the parsed response for classification.
type classify429Response struct {
	Status  int
	Headers http.Header
	Body    any
}

// quotaPatterns are regexes for detecting explicit quota-exhausted errors.
var quotaPatterns = []*regexp.Regexp{
	regexp.MustCompile(`(?i)daily.*limit`),
	regexp.MustCompile(`(?i)daily.*quota`),
	regexp.MustCompile(`(?i)per\.?day.*limit`),
	regexp.MustCompile(`(?i)monthly.*limit`),
	regexp.MustCompile(`(?i)monthly.*quota`),
	regexp.MustCompile(`(?i)per\.?month.*limit`),
	regexp.MustCompile(`(?i)(?:api\s+)?calls?\s*\/\s*month`),
	regexp.MustCompile(`(?i)requests?\s*\/\s*month`),
	regexp.MustCompile(`(?i)limited\s+to\s+[\d,]+.*(?:calls?|requests?).*per\s+month`),
	regexp.MustCompile(`(?i)quota.*exceed`),
	regexp.MustCompile(`(?i)exceed.*quota`),
	regexp.MustCompile(`(?i)insufficient.*quota`),
	regexp.MustCompile(`(?i)billing.*cap`),
	regexp.MustCompile(`(?i)credit.*exhaust`),
	regexp.MustCompile(`(?i)exhausted.*credits`),
	regexp.MustCompile(`(?i)exhausted all your credits`),
	regexp.MustCompile(`(?i)have exhausted all your credits`),
	regexp.MustCompile(`(?i)out of credits`),
	regexp.MustCompile(`(?i)hard\.?limit`),
	regexp.MustCompile(`(?i)plan.*limit`),
	regexp.MustCompile(`(?i)budget has been (?:exceeded|exhausted)|budget (?:is )?exhausted`),
	regexp.MustCompile(`(?i)individual quota reached`),
	regexp.MustCompile(`(?i)enable overages`),
	regexp.MustCompile(`(?i)INSUFFICIENT_G1_CREDITS_BALANCE`),
	regexp.MustCompile(`(?i)resource has been exhausted.*reset after`),
	regexp.MustCompile(`(?i)daily free allocation`),
	regexp.MustCompile(`(?i)have exhausted their quota`),
	regexp.MustCompile(`(?i)"error"\s*:\s*"usage limit reached[.\s]*"`),
	regexp.MustCompile(`(?i)organization TPD rate limit`),
	regexp.MustCompile(`(?i)\bTPD rate limit\b`),
	regexp.MustCompile(`(?i)insufficient balance`),
	regexp.MustCompile(`(?i)all credentials for model .* are cooling down`),
	regexp.MustCompile(`(?i)model_cooldown`),
	regexp.MustCompile(`(?i)auth unavailable: .* in cooldown`),
	regexp.MustCompile(`(?i)used all the included free usage`),
	regexp.MustCompile(`(?i)resets over a rolling 24-hour window`),
	// CJK quota-exhaustion patterns
	regexp.MustCompile(`\[1308\]`),
	regexp.MustCompile(`\[1310\]`),
	regexp.MustCompile(`(?i)usage limit reached for \d+\s*hour`),
	regexp.MustCompile(`使用上限`),
	regexp.MustCompile(`限额将在`),
	regexp.MustCompile(`已达?到.*上限`),
	regexp.MustCompile(`\[1113\]`),
	regexp.MustCompile(`余额不足`),
	regexp.MustCompile(`无可用资源包`),
	regexp.MustCompile(`额度已用尽`),
	regexp.MustCompile(`额度已用完`),
	regexp.MustCompile(`今日调用上限`),
	regexp.MustCompile(`调用上限`),
	regexp.MustCompile(`配额[已超]`),
	regexp.MustCompile(`超出.*配额`),
	regexp.MustCompile(`クォータに達しました`),
	regexp.MustCompile(`上限に達しました`),
	regexp.MustCompile(`利用制限に達しました`),
	regexp.MustCompile(`할당량을 초과`),
	regexp.MustCompile(`사용 한도를 초과`),
}

// terminalQuotaPatterns are signals that stay terminal regardless of retry hints.
var terminalQuotaPatterns = []*regexp.Regexp{
	regexp.MustCompile(`(?i)INSUFFICIENT_G1_CREDITS_BALANCE`),
	regexp.MustCompile(`(?i)credit.*exhaust`),
	regexp.MustCompile(`(?i)exhausted.*credits`),
	regexp.MustCompile(`(?i)exhausted all your credits`),
	regexp.MustCompile(`(?i)have exhausted all your credits`),
	regexp.MustCompile(`(?i)out of credits`),
	regexp.MustCompile(`(?i)billing.*cap`),
	regexp.MustCompile(`(?i)insufficient.*quota`),
	regexp.MustCompile(`(?i)individual quota reached`),
	regexp.MustCompile(`(?i)enable overages`),
	regexp.MustCompile(`(?i)daily free allocation`),
	regexp.MustCompile(`(?i)organization TPD rate limit`),
	regexp.MustCompile(`(?i)\bTPD rate limit\b`),
	regexp.MustCompile(`(?i)insufficient balance`),
}

var (
	insufficientQuotaCode = regexp.MustCompile(`(?i)insufficient.*quota`)
	minuteWords           = regexp.MustCompile(`(?i)\bper[\s-]?min(?:ute)?s?\b|\/\s*min(?:ute)?\b|\b[RT]PM\b`)
	longerWindowWords     = regexp.MustCompile(`(?i)\b(?:hour(?:ly)?|(?:to)?day|daily|week(?:ly)?|month(?:ly)?|[RT]P[DH])s?\b`)
	spentBalanceWords     = regexp.MustCompile(`(?i)balance|credit|billing|recharge|top[\s-]?up|\bfunds?\b|payment`)
	compoundDurationRe    = regexp.MustCompile(`^(?:(\d{1,9})h(\d{1,9})m(?:(\d{1,9}(?:\.\d{1,12})?)s)?|(\d{1,9})h(\d{1,9}(?:\.\d{1,12})?)s|(\d{1,9})m(\d{1,9}(?:\.\d{1,12})?)s)$`)
)

const quotaScaleRetryDelaySeconds = 3600 // 1 hour

// bodyToText converts a body of unknown shape to a string for keyword scanning.
func bodyToText(body any) string {
	if body == nil {
		return ""
	}
	switch v := body.(type) {
	case string:
		return v
	case []byte:
		return string(v)
	default:
		b, err := json.Marshal(v)
		if err != nil {
			return ""
		}
		return string(b)
	}
}

// looksLikeQuotaExhausted returns true if the body looks like an explicit quota-exhausted error.
func looksLikeQuotaExhausted(body any) bool {
	text := bodyToText(body)
	if text == "" {
		return false
	}
	for _, pat := range quotaPatterns {
		if pat.MatchString(text) {
			return true
		}
	}
	return false
}

// LooksLikeConcurrencyLimit returns true if a 429 body reports a concurrency limit.
func LooksLikeConcurrencyLimit(body any) bool {
	text := bodyToText(body)
	if text == "" {
		return false
	}
	concurrencyPatterns := []*regexp.Regexp{
		regexp.MustCompile(`(?i)too many (?:concurrent|simultaneous|parallel) (?:requests?|connections?|sessions?|calls?)`),
		regexp.MustCompile(`(?i)concurrent (?:requests?|connections?|sessions?) limit`),
		regexp.MustCompile(`(?i)concurrency limit`),
		regexp.MustCompile(`(?i)max(?:imum)? concurrency`),
		regexp.MustCompile(`(?i)parallel requests? limit`),
		regexp.MustCompile(`(?i)simultaneous requests? limit`),
		regexp.MustCompile(`(?i)high concurrency usage`),
		regexp.MustCompile(`并发数?过高`),
	}
	for _, pat := range concurrencyPatterns {
		if pat.MatchString(text) {
			return !looksLikeQuotaExhausted(text)
		}
	}
	return false
}

// isMinuteThrottleOnQuotaCode checks if a 429 reuses insufficient_quota but names a per-minute limit.
func isMinuteThrottleOnQuotaCode(text string) bool {
	return insufficientQuotaCode.MatchString(text) &&
		minuteWords.MatchString(text) &&
		!longerWindowWords.MatchString(text) &&
		!spentBalanceWords.MatchString(text)
}

// parseDelaySeconds parses an upstream delay string into seconds.
func parseDelaySeconds(value any) float64 {
	if value == nil {
		return -1
	}
	str := strings.TrimSpace(toString(value))
	if str == "" {
		return -1
	}

	// ms
	if msMatch := regexp.MustCompile(`^(\d+(?:\.\d+)?)\s*ms$`).FindStringSubmatch(str); msMatch != nil {
		if f, err := strconv.ParseFloat(msMatch[1], 64); err == nil {
			return f / 1000
		}
	}
	// seconds
	if secMatch := regexp.MustCompile(`^(\d+(?:\.\d+)?)\s*s$`).FindStringSubmatch(str); secMatch != nil {
		if f, err := strconv.ParseFloat(secMatch[1], 64); err == nil {
			return f
		}
	}
	// minutes
	if minMatch := regexp.MustCompile(`^(\d+(?:\.\d+)?)\s*m$`).FindStringSubmatch(str); minMatch != nil {
		if f, err := strconv.ParseFloat(minMatch[1], 64); err == nil {
			return f * 60
		}
	}
	// hours
	if hrMatch := regexp.MustCompile(`^(\d+(?:\.\d+)?)\s*h$`).FindStringSubmatch(str); hrMatch != nil {
		if f, err := strconv.ParseFloat(hrMatch[1], 64); err == nil {
			return f * 3600
		}
	}
	// compound Go-style duration
	if compound := compoundDurationRe.FindStringSubmatch(str); compound != nil {
		hours := 0.0
		minutes := 0.0
		seconds := 0.0
		if compound[1] != "" {
			hours, _ = strconv.ParseFloat(compound[1], 64)
			minutes, _ = strconv.ParseFloat(compound[2], 64)
			if compound[3] != "" {
				seconds, _ = strconv.ParseFloat(compound[3], 64)
			}
		} else if compound[4] != "" {
			hours, _ = strconv.ParseFloat(compound[4], 64)
			seconds, _ = strconv.ParseFloat(compound[5], 64)
		} else if compound[6] != "" {
			minutes, _ = strconv.ParseFloat(compound[6], 64)
			seconds, _ = strconv.ParseFloat(compound[7], 64)
		}
		return hours*3600 + minutes*60 + seconds
	}
	// bare number (seconds)
	if f, err := strconv.ParseFloat(str, 64); err == nil {
		return f
	}
	return -1
}

func toString(v any) string {
	switch val := v.(type) {
	case string:
		return val
	case []byte:
		return string(val)
	default:
		b, _ := json.Marshal(val)
		return string(b)
	}
}

// upstreamRetryDelaySeconds extracts the upstream-declared retry window in seconds.
func upstreamRetryDelaySeconds(body any) float64 {
	text := bodyToText(body)

	// Check for "please retry in Xs" in raw text
	if phrase := regexp.MustCompile(`(?i)please retry in (\d+(?:\.\d+)?)\s*s`).FindStringSubmatch(text); phrase != nil {
		if f, err := strconv.ParseFloat(phrase[1], 64); err == nil {
			return f
		}
	}

	// Parse JSON for google.rpc.RetryInfo
	var root map[string]any
	if err := json.Unmarshal([]byte(text), &root); err != nil {
		return -1
	}

	errorObj, _ := root["error"].(map[string]any)
	details, _ := errorObj["details"].([]any)
	if details == nil {
		details, _ = root["details"].([]any)
	}

	for _, detail := range details {
		detailMap, ok := detail.(map[string]any)
		if !ok {
			continue
		}
		typeStr, _ := detailMap["@type"].(string)
		if !strings.Contains(typeStr, "RetryInfo") {
			continue
		}
		if delay, ok := detailMap["retryDelay"]; ok {
			if sec := parseDelaySeconds(delay); sec >= 0 {
				return sec
			}
		}
	}

	// Check message field
	if msg, ok := errorObj["message"].(string); ok {
		if phrase := regexp.MustCompile(`(?i)please retry in (\d+(?:\.\d+)?)\s*s`).FindStringSubmatch(msg); phrase != nil {
			if f, err := strconv.ParseFloat(phrase[1], 64); err == nil {
				return f
			}
		}
	}

	return -1
}

// Classify429 classifies a response into a FailureKind.
func Classify429(status int, headers http.Header, body any) FailureKind {
	if status < 400 {
		return FailureKindTransient
	}

	text := bodyToText(body)

	if status == 429 && isMinuteThrottleOnQuotaCode(text) {
		return FailureKindRateLimit
	}

	if text != "" {
		for _, pat := range terminalQuotaPatterns {
			if pat.MatchString(text) {
				return FailureKindQuotaExhausted
			}
		}
	}

	if status != 429 {
		return FailureKindTransient
	}

	declaredDelay := upstreamRetryDelaySeconds(body)
	if declaredDelay >= 0 && declaredDelay < quotaScaleRetryDelaySeconds {
		return FailureKindRateLimit
	}

	if looksLikeQuotaExhausted(body) {
		return FailureKindQuotaExhausted
	}

	return FailureKindRateLimit
}

// ParseRetryAfter parses a Retry-After header value into seconds.
func ParseRetryAfter(headerValue string) int64 {
	headerValue = strings.TrimSpace(headerValue)
	if headerValue == "" {
		return -1
	}

	// Groq-style relative: must check BEFORE plain int parse
	if relMatch := regexp.MustCompile(`^(\d+)([smh])$`).FindStringSubmatch(headerValue); relMatch != nil {
		n, err := strconv.ParseInt(relMatch[1], 10, 64)
		if err != nil {
			return -1
		}
		switch strings.ToLower(relMatch[2]) {
		case "s":
			return n
		case "m":
			return n * 60
		case "h":
			return n * 3600
		}
	}

	// Pure integer seconds
	if regexp.MustCompile(`^\d+$`).MatchString(headerValue) {
		if n, err := strconv.ParseInt(headerValue, 10, 64); err == nil {
			return n
		}
	}

	// HTTP date
	if ts, err := time.Parse(time.RFC1123, headerValue); err == nil {
		remaining := ts.Unix() - time.Now().Unix()
		if remaining > 0 {
			return remaining
		}
		return 0
	}

	// Try other common date formats
	formats := []string{
		time.RFC1123Z,
		time.RFC850,
		time.ANSIC,
	}
	for _, format := range formats {
		if ts, err := time.Parse(format, headerValue); err == nil {
			remaining := ts.Unix() - time.Now().Unix()
			if remaining > 0 {
				return remaining
			}
			return 0
		}
	}

	return -1
}

// RetryAfterFromResponse extracts and parses Retry-After from response headers.
func RetryAfterFromResponse(headers http.Header) int64 {
	return ParseRetryAfter(headers.Get("Retry-After"))
}

// Classify429FromError classifies an error from an HTTP client into a FailureKind.
func Classify429FromError(err error) (FailureKind, bool) {
	if err == nil {
		return "", false
	}

	type errorWithStatus interface {
		Status() int
	}
	type errorWithStatusCode interface {
		StatusCode() int
	}
	type errorWithResponse interface {
		Response() *http.Response
	}
	type errorWithHeaders interface {
		Headers() http.Header
	}
	type errorWithBody interface {
		Body() any
	}

	var status int
	var headers http.Header
	var body any
	hasStatus := false

	// Check for status/statusCode
	if e, ok := err.(errorWithStatus); ok {
		status = e.Status()
		hasStatus = true
	} else if e, ok := err.(errorWithStatusCode); ok {
		status = e.StatusCode()
		hasStatus = true
	}

	// Check for response (axios-style)
	if e, ok := err.(errorWithResponse); ok {
		resp := e.Response()
		if resp != nil {
			if !hasStatus {
				status = resp.StatusCode
				hasStatus = true
			}
			headers = resp.Header
			// Body would need to be read from resp.Body, but we can't do that here
		}
	}

	// Check for headers directly
	if headers == nil {
		if e, ok := err.(errorWithHeaders); ok {
			headers = e.Headers()
		}
	}

	// Check for body directly
	if e, ok := err.(errorWithBody); ok {
		body = e.Body()
	}

	if !hasStatus {
		return "", false
	}

	return Classify429(status, headers, body), true
}
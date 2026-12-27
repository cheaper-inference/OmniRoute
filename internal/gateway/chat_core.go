package gateway

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"slices"
	"strconv"
	"strings"
	"time"

	"omniroute/internal/resilience"
	"omniroute/internal/store"
	"omniroute/internal/translator"
)

var idempotencySemanticFields = []string{
	"messages", "input", "instructions", "tools", "tool_choice", "response_format",
	"text", "temperature", "top_p", "max_tokens", "max_completion_tokens",
	"max_output_tokens", "reasoning", "parallel_tool_calls", "stream", "stop",
	"seed", "n", "modalities", "audio", "frequency_penalty", "presence_penalty",
	"logit_bias", "logprobs", "top_logprobs", "verbosity", "previous_response_id",
	"conversation", "prompt", "include", "truncation", "service_tier",
	"prediction", "web_search_options",
	// Native /messages prompt and control fields matching open-sse/handlers/chatCore/idempotency.ts.
	"system", "thinking", "reasoning_effort", "output_config", "top_k",
	"stop_sequences",
}

type chatRequestContext struct {
	clientFormat   string
	endpointSub    string
	correlationID  string
	rawBody        []byte
	body           map[string]any
	modelStr       string
	stream         bool
	auth           *AuthContext
	settings       *store.GatewaySettings
	combo          *store.GatewayCombo
	fallbackHeader string
	fallbackReason string
	idempotencyKey      string
	startTime           time.Time
	isFollower          bool
	hasPreflightTargets bool
	preflightTargets    []resolvedTarget
}

type nonStreamDispatchPayload struct {
	statusCode int
	headers    http.Header
	body       []byte
}

func (g *Gateway) handleChatCompletions(w http.ResponseWriter, r *http.Request) {
	g.handleChatEndpoint(w, r, translator.FormatOpenAI, "chat/completions")
}

func (g *Gateway) handleMessages(w http.ResponseWriter, r *http.Request) {
	g.handleChatEndpoint(w, r, translator.FormatClaude, "messages")
}

func (g *Gateway) handleChatEndpoint(w http.ResponseWriter, r *http.Request, clientFormat, subpath string) {
	startTime := time.Now()
	correlationID := resolveCorrelationID(r)
	w.Header().Set(HeaderCorrelationID, correlationID)

	if r.Method == http.MethodOptions {
		w.WriteHeader(http.StatusNoContent)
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

	// Authenticate before Content-Type and body parsing (matches route.ts:135 and messages/route.ts:158).
	var settings *store.GatewaySettings
	if gw.store != nil {
		settings, _ = gw.store.GetGatewaySettings(r.Context())
	}

	authCtx, authRej := gw.auth.Authenticate(r, settings)
	if authRej != nil {
		writeAuthRejection(w, authRej)
		return
	}

	// Content-Type guard (#6414)
	ct := strings.ToLower(strings.TrimSpace(strings.SplitN(r.Header.Get("Content-Type"), ";", 2)[0]))
	if !strings.HasPrefix(ct, "application/json") {
		writeUnsupportedMediaType(w)
		return
	}

	// Bound body size before wrapping with incremental admission so MaxBytesReader
	// enforces the hard limit and any acquired admission slot is released on all exits.
	r.Body = http.MaxBytesReader(w, r.Body, resolveMaxRequestBodyBytes())
	defer r.Body.Close()

	// Admit heavyweight bodies before reading r.Body (matches TS withChatAdmission).
	if releaseAdmission, admitted := gw.admitChatRequest(w, r); !admitted {
		return
	} else if releaseAdmission != nil {
		defer releaseAdmission()
	}

	rawBody, err := io.ReadAll(r.Body)
	if err != nil {
		if errors.Is(err, errChatAdmissionBusy) {
			writeChatAdmissionBusy(w)
			return
		}
		if _, ok := errors.AsType[*http.MaxBytesError](err); ok {
			writeJSONError(w, http.StatusRequestEntityTooLarge, "Request body too large", nil)
			return
		}
		writeJSONError(w, http.StatusBadRequest, "Failed to read request body", nil)
		return
	}

	if authCtx != nil && authCtx.DelegateFallback {
		gw.fallbackProxy.ProxyRequest(w, r, subpath, rawBody, correlationID)
		return
	}

	var body map[string]any
	if err := json.Unmarshal(rawBody, &body); err != nil || body == nil {
		writeJSONError(w, http.StatusBadRequest, "Invalid JSON body", nil)
		return
	}

	promptNormalized := false
	if clientFormat == translator.FormatOpenAI {
		_, hadPrompt := body["prompt"]
		_, hadMsgs := body["messages"]
		if msg := normalizeChatPromptField(body); msg != "" {
			writeJSONError(w, http.StatusBadRequest, msg, nil)
			return
		}
		promptNormalized = hadPrompt && !hadMsgs
	}

	if msg := validateChatRequestBody(body, clientFormat); msg != "" {
		writeJSONError(w, http.StatusBadRequest, msg, nil)
		return
	}

	if shouldDelegateChatToFallback(r, authCtx, body, settings) {
		gw.fallbackProxy.ProxyRequest(w, r, subpath, rawBody, correlationID)
		return
	}

	stream := resolveRequestStreamFlag(r.Header.Get("Accept"), body, clientFormat)
	if stream {
		body["stream"] = true
	}

	rawRequestModel, _ := body["model"].(string)
	rawRequestModel = strings.TrimSpace(rawRequestModel)
	modelStr := gw.resolveIncomingModel(r, body, authCtx, settings, clientFormat == translator.FormatClaude)
	if modelStr == "" {
		writeJSONError(w, http.StatusBadRequest, "Missing model", nil)
		return
	}
	body["model"] = modelStr

	var combo *store.GatewayCombo
	if gw.store != nil {
		combo, _ = gw.store.GetComboByName(r.Context(), modelStr)
	}

	if policyRej := EnforceModelPolicy(r, authCtx, modelStr, combo); policyRej != nil {
		writeAuthRejection(w, policyRej)
		return
	}
	if authCtx != nil && authCtx.DelegateFallback {
		gw.fallbackProxy.ProxyRequest(w, r, subpath, rawBody, correlationID)
		return
	}
	if schedRej := EnforceAccessSchedule(r, authCtx, time.Now()); schedRej != nil {
		writeAuthRejection(w, schedRej)
		return
	}
	if shouldDelegateKeyPolicyToFallback(authCtx, modelStr) {
		gw.fallbackProxy.ProxyRequest(w, r, subpath, rawBody, correlationID)
		return
	}

	customSystemPromptApplied := false
	if settings != nil && settings.CustomSystemPromptEnabled && settings.CustomSystemPrompt != "" {
		applyCustomSystemPrompt(body, settings.CustomSystemPrompt, clientFormat)
		customSystemPromptApplied = true
	}

	// Per-API-key explicit rate limits (honored whenever the key defines limits)
	if gw.rateLimiter != nil && authCtx != nil && authCtx.APIKey != nil {
		if rules := buildAPIKeyRateLimitRules(authCtx.APIKey); len(rules) > 0 {
			res, rlErr := gw.rateLimiter.Check(r.Context(), authCtx.APIKey.ID, rules)
			if rlErr == nil && !res.Allowed {
				retrySec := max(1, int(time.Until(res.ResetAt).Seconds()+0.999))
				w.Header().Set("Retry-After", strconv.Itoa(retrySec))
				writeJSONError(w, http.StatusTooManyRequests, "API key rate limit exceeded", &ErrorBodyClassification{
					Type:       "rate_limit_error",
					Code:       "rate_limit_exceeded",
					RetryAfter: retrySec,
				})
				return
			}
		}
	}

	// Bifrost sidecar fast-path
	bifrostTargetPath := "/v1/chat/completions"
	if clientFormat == translator.FormatClaude {
		bifrostTargetPath = bifrostAnthropicMessagesPath
	}
	hasForcedModel := authCtx != nil && authCtx.APIKey != nil && strings.TrimSpace(authCtx.APIKey.ForcedModel) != ""
	hasConnRestriction := authCtx != nil && authCtx.APIKey != nil &&
		len(authCtx.APIKey.AllowedConnections) > 0 &&
		!slices.Contains(authCtx.APIKey.AllowedConnections, "*")
	noLogRequested := (authCtx != nil && authCtx.APIKey != nil && authCtx.APIKey.NoLog) ||
		isNoLogHeaderTruthy(r.Header.Get(HeaderNoLog))
	modelRewritten := rawRequestModel != "" && rawRequestModel != modelStr
	bifrostIneligible := combo != nil ||
		hasForcedModel ||
		hasConnRestriction ||
		noLogRequested ||
		modelRewritten ||
		promptNormalized ||
		customSystemPromptApplied ||
		strings.TrimSpace(r.Header.Get(HeaderRouteModel)) != "" ||
		strings.TrimSpace(r.Header.Get(HeaderConnection)) != ""
	handled, fbHeader, fbReason := gw.bifrost.TryForward(w, r, rawBody, bifrostTargetPath, correlationID, bifrostIneligible)
	if handled {
		return
	}

	var apiKeyID string
	var rawKey string
	if authCtx != nil {
		rawKey = authCtx.RawKey
		if authCtx.APIKey != nil {
			apiKeyID = authCtx.APIKey.ID
		} else {
			apiKeyID = authCtx.AuthID
		}
	}

	connHeader := strings.TrimSpace(r.Header.Get(HeaderConnection))

	// Idempotency-Key / x-request-id 5s replay
	rawIdempKey := strings.TrimSpace(r.Header.Get(HeaderIdempotencyKey))
	if rawIdempKey == "" {
		rawIdempKey = strings.TrimSpace(r.Header.Get(HeaderRequestIDReq))
	}
	idempKey := ""
	if rawIdempKey != "" && !stream && gw.idempotency != nil {
		providerHint := gw.inferProviderHint(modelStr)
		idempKey = composeGatewayIdempotencyKey(rawIdempKey, rawKey, apiKeyID, clientFormat, connHeader, providerHint, modelStr, body)
		if cachedBytes, cachedStatus, hit := gw.idempotency.Check(idempKey); hit {
			w.Header().Set("Content-Type", "application/json")
			w.Header().Set(HeaderIdempotent, "true")
			w.Header().Set(HeaderCorrelationID, correlationID)
			w.Header().Set(HeaderLatencyMs, strconv.FormatInt(time.Since(startTime).Milliseconds(), 10))
			if providerHint != "" {
				w.Header().Set(HeaderProvider, providerHint)
			}
			w.Header().Set(HeaderModel, modelStr)
			gw.bifrost.ApplyFallbackHeaders(w.Header(), fbHeader, fbReason)
			w.WriteHeader(cachedStatus)
			_, _ = w.Write(cachedBytes)
			return
		}
	}

	reqCtx := &chatRequestContext{
		clientFormat:   clientFormat,
		endpointSub:    subpath,
		correlationID:  correlationID,
		rawBody:        rawBody,
		body:           body,
		modelStr:       modelStr,
		stream:         stream,
		auth:           authCtx,
		settings:       settings,
		combo:          combo,
		fallbackHeader: fbHeader,
		fallbackReason: fbReason,
		idempotencyKey: idempKey,
		startTime:      startTime,
	}

	// RequestDeduplicator (singleflight + 5s replay) for non-streaming low-temp requests
	if !stream && gw.deduplicator != nil && combo == nil {
		canonicalBytes, _ := json.Marshal(body)
		shouldDedup, _ := resilience.ShouldDeduplicate(canonicalBytes, resilience.DefaultDedupConfig())
		if shouldDedup {
			tenantID := rawKey + "|" + apiKeyID + "|" + clientFormat + "|" + connHeader + "|" + modelStr
			hash, hashErr := resilience.ComputeRequestHash(canonicalBytes, tenantID)
			if hashErr == nil && hash != "" {
				var leaderPayload *nonStreamDispatchPayload
				dedupRes, dedupErr := gw.deduplicator.DeduplicateContext(r.Context(), hash, func(leaderCtx context.Context) ([]byte, int, error) {
					payload, dErr := gw.dispatchNonStreamBuffered(r.WithContext(leaderCtx), reqCtx)
					if dErr != nil {
						return nil, 0, dErr
					}
					leaderPayload = payload
					return payload.body, payload.statusCode, nil
				})
				if dedupErr != nil {
					if errors.Is(dedupErr, errDelegateFallback) {
						gw.fallbackProxy.ProxyRequest(w, r, subpath, rawBody, correlationID)
						return
					}
					gw.writeDispatchError(w, reqCtx, dedupErr)
					return
				}
				if !dedupRes.WasDeduplicated && leaderPayload != nil {
					copySanitizedBifrostHeaders(w.Header(), leaderPayload.headers)
					w.Header().Set(HeaderCorrelationID, correlationID)
					gw.bifrost.ApplyFallbackHeaders(w.Header(), fbHeader, fbReason)
					w.Header().Set("Content-Type", "application/json")
					w.WriteHeader(leaderPayload.statusCode)
					_, _ = w.Write(leaderPayload.body)
					return
				}
				// Follower: return deduplicated result without double-billing
				w.Header().Set("Content-Type", "application/json")
				w.Header().Set(HeaderCorrelationID, correlationID)
				w.Header().Set(HeaderCache, "HIT")
				w.Header().Set(HeaderModel, modelStr)
				w.Header().Set(HeaderLatencyMs, strconv.FormatInt(time.Since(startTime).Milliseconds(), 10))
				gw.bifrost.ApplyFallbackHeaders(w.Header(), fbHeader, fbReason)
				w.WriteHeader(http.StatusOK)
				_, _ = w.Write(dedupRes.Result)
				return
			}
		}
	}

	if stream {
		if err := gw.dispatchStream(w, r, reqCtx); err != nil {
			if errors.Is(err, errDelegateFallback) {
				gw.fallbackProxy.ProxyRequest(w, r, subpath, rawBody, correlationID)
				return
			}
			gw.writeDispatchError(w, reqCtx, err)
		}
		return
	}

	gw.writeWithEarlyJSONKeepalive(
		w,
		r,
		reqCtx,
		resolveJSONKeepaliveThreshold(),
		defaultJSONKeepaliveInterval,
		func(ctx context.Context) (*nonStreamDispatchPayload, error) {
			return gw.dispatchNonStreamBuffered(r.WithContext(ctx), reqCtx)
		},
	)
}

// normalizeChatPromptField converts the documented top-level `prompt` field
// into a single user message when `messages` is absent (KEA-10842).
func normalizeChatPromptField(body map[string]any) string {
	if _, hasMsgs := body["messages"]; hasMsgs {
		return ""
	}
	rawPrompt, hasPrompt := body["prompt"]
	if !hasPrompt {
		return ""
	}
	var text string
	switch p := rawPrompt.(type) {
	case string:
		if p == "" {
			return "prompt: Expected a non-empty string"
		}
		text = p
	case []any:
		if len(p) == 0 {
			return "prompt: Expected a non-empty string"
		}
		parts := make([]string, 0, len(p))
		for _, item := range p {
			s, ok := item.(string)
			if !ok {
				return "prompt: Expected a non-empty string"
			}
			parts = append(parts, s)
		}
		text = strings.Join(parts, "\n")
		if text == "" {
			return "prompt: Expected a non-empty string"
		}
	default:
		return "prompt: Expected a non-empty string"
	}
	body["messages"] = []any{
		map[string]any{"role": "user", "content": text},
	}
	delete(body, "prompt")
	return ""
}

func validateChatRequestBody(body map[string]any, sourceFormat string) string {
	if rawMsgs, hasMsgs := body["messages"]; hasMsgs {
		msgs, ok := rawMsgs.([]any)
		if !ok {
			return "messages: Expected array"
		}
		if len(msgs) == 0 {
			return "messages: at least one message is required"
		}
		for _, item := range msgs {
			if _, ok := item.(map[string]any); !ok {
				return "messages: Expected array of objects"
			}
		}
	} else if _, hasInput := body["input"]; !hasInput && sourceFormat != translator.FormatAntigravity {
		return "messages: Expected array, received undefined"
	}

	if rawModel, ok := body["model"]; ok && rawModel != nil {
		if _, isStr := rawModel.(string); !isStr {
			return "model: Expected string"
		}
	}

	if temp, ok := body["temperature"]; ok && temp != nil {
		f, isNum := floatFromAny(temp)
		if !isNum {
			return "temperature: must be a number"
		}
		if f < 0 || f > 2 {
			return "temperature: must be between 0 and 2"
		}
	}

	if topP, ok := body["top_p"]; ok && topP != nil {
		f, isNum := floatFromAny(topP)
		if !isNum {
			return "top_p: must be a number"
		}
		if f < 0 || f > 1 {
			return "top_p: must be between 0 and 1"
		}
	}

	if maxTok, ok := body["max_tokens"]; ok && maxTok != nil {
		n, isInt := intStrictFromAny(maxTok)
		if !isInt || n < 1 {
			return "max_tokens: must be a positive integer"
		}
	}

	if nVal, ok := body["n"]; ok && nVal != nil {
		n, isInt := intStrictFromAny(nVal)
		if !isInt || n < 1 {
			return "n: must be a positive integer"
		}
	}

	return ""
}

func isNoLogHeaderTruthy(raw string) bool {
	switch strings.ToLower(strings.TrimSpace(raw)) {
	case "true", "1", "yes":
		return true
	default:
		return false
	}
}

func resolveRequestStreamFlag(acceptHeader string, body map[string]any, sourceFormat string) bool {
	if rawStream, exists := body["stream"]; exists && rawStream != nil {
		if b, ok := rawStream.(bool); ok {
			return b
		}
	}
	if b, ok := body["streaming"].(bool); ok {
		return b
	}
	if b, ok := body["non_stream"].(bool); ok && b {
		return false
	}
	if b, ok := body["disable_stream"].(bool); ok && b {
		return false
	}
	if b, ok := body["disable_streaming"].(bool); ok && b {
		return false
	}

	lowerAccept := strings.ToLower(acceptHeader)
	if sourceFormat == translator.FormatClaude || sourceFormat == translator.FormatOpenAIResponses {
		return strings.Contains(lowerAccept, "text/event-stream")
	}
	return strings.Contains(lowerAccept, "text/event-stream") && !strings.Contains(lowerAccept, "application/json")
}

func (g *Gateway) resolveIncomingModel(
	r *http.Request,
	body map[string]any,
	authCtx *AuthContext,
	settings *store.GatewaySettings,
	isClaudeFormat bool,
) string {
	modelStr, _ := body["model"].(string)
	modelStr = strings.TrimSpace(modelStr)

	if routeModel := strings.TrimSpace(r.Header.Get(HeaderRouteModel)); routeModel != "" {
		modelStr = routeModel
	}
	if authCtx != nil && authCtx.APIKey != nil && authCtx.APIKey.ForcedModel != "" {
		modelStr = authCtx.APIKey.ForcedModel
	}

	// no-think/<provider>/<model>
	if after, ok := strings.CutPrefix(modelStr, "no-think/"); ok {
		modelStr = after
		if isClaudeFormat {
			body["thinking"] = map[string]any{"type": "disabled"}
		} else {
			body["reasoning_effort"] = "none"
			delete(body, "thinking")
			delete(body, "reasoning")
		}
	}

	// claude/<provider>/<model> or claude/combo/<name>
	if after, ok := strings.CutPrefix(modelStr, "claude/"); ok {
		rest := after
		if after, ok := strings.CutPrefix(rest, "combo/"); ok {
			modelStr = after
		} else if strings.Contains(rest, "/") {
			modelStr = rest
		}
	}

	// SQLite modelAliases
	if settings != nil && len(settings.ModelAliases) > 0 {
		if target, ok := settings.ModelAliases[modelStr]; ok && strings.TrimSpace(target) != "" {
			modelStr = strings.TrimSpace(target)
		}
	}

	return modelStr
}

func (g *Gateway) inferProviderHint(modelStr string) string {
	if idx := strings.IndexByte(modelStr, '/'); idx > 0 {
		return g.resolveCanonicalProvider(modelStr[:idx])
	}
	return ""
}

func composeGatewayIdempotencyKey(rawKey, rawAPIKey, apiKeyID, clientFormat, connHeader, provider, model string, body map[string]any) string {
	semantic := make(map[string]any, len(idempotencySemanticFields))
	for _, field := range idempotencySemanticFields {
		if val, exists := body[field]; exists && val != nil {
			semantic[field] = val
		}
	}
	canonical := stableSerializeValue(semantic)
	sum := sha256.Sum256([]byte(canonical))
	digest := hex.EncodeToString(sum[:])[:16]
	return fmt.Sprintf("%s|%s|%s|%s|%s|%s|%s|%s", rawKey, rawAPIKey, apiKeyID, clientFormat, connHeader, provider, model, digest)
}

func stableSerializeValue(v any) string {
	if v == nil {
		return "null"
	}
	switch val := v.(type) {
	case map[string]any:
		keys := make([]string, 0, len(val))
		for k := range val {
			keys = append(keys, k)
		}
		slices.Sort(keys)
		var sb strings.Builder
		sb.WriteByte('{')
		for i, k := range keys {
			if i > 0 {
				sb.WriteByte(',')
			}
			kb, _ := json.Marshal(k)
			sb.Write(kb)
			sb.WriteByte(':')
			sb.WriteString(stableSerializeValue(val[k]))
		}
		sb.WriteByte('}')
		return sb.String()
	case []any:
		var sb strings.Builder
		sb.WriteByte('[')
		for i, item := range val {
			if i > 0 {
				sb.WriteByte(',')
			}
			sb.WriteString(stableSerializeValue(item))
		}
		sb.WriteByte(']')
		return sb.String()
	default:
		b, _ := json.Marshal(val)
		return string(b)
	}
}

func applyCustomSystemPrompt(body map[string]any, prompt, clientFormat string) {
	if prompt == "" {
		return
	}
	if clientFormat == translator.FormatClaude {
		existing, exists := body["system"]
		if !exists {
			body["system"] = prompt
			return
		}
		switch sys := existing.(type) {
		case string:
			if sys != "" {
				body["system"] = prompt + "\n\n" + sys
			} else {
				body["system"] = prompt
			}
		case []any:
			blocks := make([]any, 0, len(sys)+1)
			blocks = append(blocks, sys...)
			blocks = append(blocks, map[string]any{"type": "text", "text": prompt})
			body["system"] = blocks
		default:
			body["system"] = prompt
		}
		return
	}
	if msgs, ok := body["messages"].([]any); ok {
		newMsgs := make([]any, 0, len(msgs)+1)
		newMsgs = append(newMsgs, map[string]any{"role": "system", "content": prompt})
		newMsgs = append(newMsgs, msgs...)
		body["messages"] = newMsgs
	}
}

func buildAPIKeyRateLimitRules(ak *store.GatewayAPIKey) []resilience.RateLimitRule {
	if ak == nil {
		return nil
	}
	var rules []resilience.RateLimitRule
	for _, r := range ak.RateLimits {
		if r.Limit > 0 && r.Window > 0 {
			rules = append(rules, resilience.RateLimitRule{
				Limit:  r.Limit,
				Window: time.Duration(r.Window) * time.Second,
			})
		}
	}
	if ak.MaxRequestsPerMinute != nil && *ak.MaxRequestsPerMinute > 0 {
		rules = append(rules, resilience.RateLimitRule{
			Limit:  int(*ak.MaxRequestsPerMinute),
			Window: time.Minute,
		})
	}
	if ak.MaxRequestsPerDay != nil && *ak.MaxRequestsPerDay > 0 {
		rules = append(rules, resilience.RateLimitRule{
			Limit:  int(*ak.MaxRequestsPerDay),
			Window: 24 * time.Hour,
		})
	}
	return rules
}

func writeUnsupportedMediaType(w http.ResponseWriter) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusUnsupportedMediaType)
	_, _ = w.Write([]byte(`{"error":{"message":"Content-Type must be application/json","type":"invalid_request_error","code":"unsupported_media_type"}}`))
}

func writeJSONError(w http.ResponseWriter, status int, message string, class *ErrorBodyClassification) {
	body := BuildErrorBody(status, message, nil, class)
	encoded, _ := json.Marshal(body)
	w.Header().Set("Content-Type", "application/json")
	if body.Error.RetryAfter != nil {
		w.Header().Set("Retry-After", strconv.Itoa(*body.Error.RetryAfter))
	}
	w.WriteHeader(status)
	_, _ = w.Write(encoded)
}

func resolveCorrelationID(r *http.Request) string {
	if r != nil {
		if id := strings.TrimSpace(r.Header.Get(HeaderCorrelationID)); id != "" {
			return id
		}
	}
	return newCorrelationID()
}

func floatFromAny(v any) (float64, bool) {
	switch n := v.(type) {
	case float64:
		return n, true
	case int:
		return float64(n), true
	case int64:
		return float64(n), true
	default:
		return 0, false
	}
}

func intStrictFromAny(v any) (int, bool) {
	switch n := v.(type) {
	case int:
		return n, true
	case int64:
		return int(n), true
	case float64:
		if n != float64(int(n)) {
			return 0, false
		}
		return int(n), true
	default:
		return 0, false
	}
}

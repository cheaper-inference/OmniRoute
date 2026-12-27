package gateway

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"maps"
	"net/http"
	"slices"
	"strings"
	"time"

	"omniroute/internal/executor"
	"omniroute/internal/resilience"
	"omniroute/internal/store"
	"omniroute/internal/translator"
	"omniroute/internal/translator/request"
)

var errDelegateFallback = errors.New("gateway: delegate to fallback proxy")

type httpDispatchError struct {
	resp         *http.Response
	statusCode   int
	message      string
	class        *ErrorBodyClassification
	nonRetryable bool
}

func (e *httpDispatchError) Error() string {
	if e.message != "" {
		return e.message
	}
	return fmt.Sprintf("dispatch error %d", e.statusCode)
}

type resolvedTarget struct {
	providerID           string
	model                string
	node                 *store.GatewayProviderNode
	regEntry             registryProviderEntry
	hasReg               bool
	execName             string
	format               string
	connectionID         string
	allowedConnectionIDs []string
	weight               float64
	priority             int
	executionKey         string
}

type upstreamAttempt struct {
	target      resolvedTarget
	conn        *store.GatewayProviderConnection
	resp        *http.Response
	attempts    int
	toolNameMap map[string]string
	releaseSlot func()
}

func (a *upstreamAttempt) release() {
	if a != nil && a.releaseSlot != nil {
		rel := a.releaseSlot
		a.releaseSlot = nil
		rel()
	}
}

func (g *Gateway) mayDelegateOAuthFallback(r *http.Request, reqCtx *chatRequestContext) bool {
	if g == nil || g.store == nil || reqCtx == nil {
		return false
	}
	ctx := r.Context()
	targets, err := g.resolveTargetsForRequest(ctx, reqCtx)
	if err != nil {
		return false
	}
	reqCtx.preflightTargets = targets
	reqCtx.hasPreflightTargets = true
	pinnedConnID := strings.TrimSpace(r.Header.Get(HeaderConnection))
	for _, target := range targets {
		conns, err := g.store.ListActiveProviderConnections(ctx, target.providerID)
		if err != nil || len(conns) == 0 {
			if target.regEntry.Alias != "" && target.regEntry.Alias != target.providerID {
				conns, _ = g.store.ListActiveProviderConnections(ctx, target.regEntry.Alias)
			}
		}
		for _, conn := range conns {
			if !conn.IsActive {
				continue
			}
			if reqCtx.auth != nil && reqCtx.auth.APIKey != nil && !IsConnectionAllowedForKey(reqCtx.auth.APIKey, conn.ID) {
				continue
			}
			if pinnedConnID != "" && conn.ID != pinnedConnID {
				continue
			}
			if target.connectionID != "" && conn.ID != target.connectionID {
				continue
			}
			if len(target.allowedConnectionIDs) > 0 && !slices.Contains(target.allowedConnectionIDs, conn.ID) {
				continue
			}
			if strings.EqualFold(conn.AuthType, "oauth") && g.isOAuthExpiringWithoutRefresher(conn, target.providerID) {
				return true
			}
		}
	}
	return false
}

func (g *Gateway) executeWithFailover(r *http.Request, reqCtx *chatRequestContext) (*upstreamAttempt, error) {
	ctx := r.Context()
	var targets []resolvedTarget
	var err error
	if reqCtx.hasPreflightTargets {
		targets = reqCtx.preflightTargets
	} else {
		targets, err = g.resolveTargetsForRequest(ctx, reqCtx)
		if err != nil {
			return nil, err
		}
	}

	var lastErr error
	totalAttempts := 0
	for _, target := range targets {
		attempt, err := g.tryTargetConnections(r, reqCtx, target, &totalAttempts)
		if err == nil {
			attempt.attempts = totalAttempts
			return attempt, nil
		}
		if errors.Is(err, errDelegateFallback) {
			return nil, errDelegateFallback
		}
		if dispErr, ok := errors.AsType[*httpDispatchError](err); ok && dispErr.nonRetryable {
			return nil, dispErr
		}
		lastErr = err
	}
	if lastErr != nil {
		return nil, lastErr
	}
	return nil, &httpDispatchError{statusCode: 503, message: "No available providers"}
}

func (g *Gateway) recordComboTargetSuccess(reqCtx *chatRequestContext, attempt *upstreamAttempt) {
	if reqCtx == nil || reqCtx.combo == nil || attempt == nil {
		return
	}
	strategy := NormalizeRoutingStrategy(reqCtx.combo.Strategy)
	g.getComboRouter(reqCtx.combo.Name, strategy).RecordSuccess(ComboTarget{
		Provider:     attempt.target.providerID,
		Model:        attempt.target.model,
		ConnectionID: attempt.target.connectionID,
		ExecutionKey: attempt.target.executionKey,
	})
}

func (g *Gateway) tryTargetConnections(
	r *http.Request,
	reqCtx *chatRequestContext,
	target resolvedTarget,
	totalAttempts *int,
) (*upstreamAttempt, error) {
	ctx := r.Context()
	breakerName := "provider:" + target.providerID
	cbOpts := g.circuitBreakerOptions(target)
	cb := g.circuitBreakers.GetOrCreate(breakerName, cbOpts)
	if !cb.CanExecute() {
		status := cb.GetStatus()
		retrySec := max(1, int((status.RetryAfterMs+999)/1000))
		return nil, &httpDispatchError{
			resp: ProviderCircuitOpenResponse(target.providerID, retrySec, string(status.LastFailureKind)),
		}
	}

	var conns []*store.GatewayProviderConnection
	if g.store != nil {
		conns, _ = g.store.ListActiveProviderConnections(ctx, target.providerID)
		if len(conns) == 0 && target.regEntry.Alias != "" && target.regEntry.Alias != target.providerID {
			conns, _ = g.store.ListActiveProviderConnections(ctx, target.regEntry.Alias)
		}
	}

	pinnedConnID := strings.TrimSpace(r.Header.Get(HeaderConnection))
	autoLimit := isRateLimitAutoEnabled(reqCtx.settings)
	coolingCount := 0
	var lastCooldownRetry int64 = 1
	var lastErr error

	for _, conn := range conns {
		if !conn.IsActive {
			continue
		}
		if reqCtx.auth != nil && reqCtx.auth.APIKey != nil && !IsConnectionAllowedForKey(reqCtx.auth.APIKey, conn.ID) {
			continue
		}
		if pinnedConnID != "" && conn.ID != pinnedConnID {
			continue
		}
		if target.connectionID != "" && conn.ID != target.connectionID {
			continue
		}
		if len(target.allowedConnectionIDs) > 0 && !slices.Contains(target.allowedConnectionIDs, conn.ID) {
			continue
		}
		if isConnectionRateLimitedUntil(conn.RateLimitedUntil) {
			coolingCount++
			continue
		}
		if g.cooldowns.IsProviderInCooldown(target.providerID, conn.ID, nil) {
			coolingCount++
			remMs := g.cooldowns.GetRemainingCooldownMs(target.providerID, conn.ID, nil)
			if remMs > 0 {
				lastCooldownRetry = maxInt64(1, (remMs+999)/1000)
			}
			continue
		}
		if g.accountFallback.IsModelLocked(target.providerID, conn.ID, target.model) {
			coolingCount++
			if info := g.accountFallback.GetModelLockoutInfo(target.providerID, conn.ID, target.model); info != nil && info.RemainingMs > 0 {
				lastCooldownRetry = maxInt64(1, (info.RemainingMs+999)/1000)
			}
			continue
		}
		if strings.EqualFold(conn.AuthType, "oauth") && g.isOAuthExpiringWithoutRefresher(conn, target.providerID) {
			return nil, errDelegateFallback
		}

		// Semaphore gate ONLY when rate limiting / queue is enabled
		var releaseSlot func()
		if autoLimit && g.semaphores != nil {
			maxConc := 0
			semKey := ""
			if conn.HasMaxConcurrent && conn.MaxConcurrent > 0 {
				maxConc = conn.MaxConcurrent
				// Scope per-connection concurrency limits by connection ID so models on the
				// same connection share the permit while different connections remain isolated.
				semKey = target.providerID + ":conn:" + conn.ID
			} else if reqCtx.settings != nil && reqCtx.settings.ResilienceSettings.RequestQueue.ConcurrentRequests > 0 {
				maxConc = reqCtx.settings.ResilienceSettings.RequestQueue.ConcurrentRequests
				semKey = target.providerID + ":" + target.model
			}
			if maxConc > 0 {
				sem := g.semaphores.GetSemaphore(semKey, maxConc)
				rel, semErr := sem.Acquire(ctx)
				if semErr != nil {
					lastErr = &httpDispatchError{statusCode: 429, message: "Concurrency limit reached"}
					continue
				}
				releaseSlot = rel
			}
		}

		*totalAttempts++
		resp, toolNameMap, execErr := g.executeSingleConnection(ctx, r, reqCtx, target, conn, cb)

		if execErr != nil {
			if releaseSlot != nil {
				releaseSlot()
			}
			if ctx.Err() != nil {
				return nil, ctx.Err()
			}
			if schemaErr, ok := errors.AsType[*request.SchemaPreparationError](execErr); ok {
				return nil, &httpDispatchError{
					statusCode:   schemaErr.HTTPStatus(),
					message:      schemaErr.Error(),
					class:        &ErrorBodyClassification{Type: "invalid_request_error", Code: schemaErr.Code},
					nonRetryable: true,
				}
			}
			if openErr, ok := errors.AsType[*resilience.CircuitBreakerOpenError](execErr); ok {
				retrySec := max(1, int((openErr.RetryAfterMs+999)/1000))
				return nil, &httpDispatchError{
					resp: ProviderCircuitOpenResponse(target.providerID, retrySec, ""),
				}
			}
			g.cooldowns.RecordProviderCooldown(target.providerID, conn.ID, nil)
			lastErr = &httpDispatchError{statusCode: 502, message: "Upstream request failed"}
			continue
		}

		if resp.StatusCode >= 200 && resp.StatusCode < 300 {
			return &upstreamAttempt{target: target, conn: conn, resp: resp, toolNameMap: toolNameMap, releaseSlot: releaseSlot}, nil
		}

		// Handle non-2xx upstream status
		errBodyBytes, _ := io.ReadAll(io.LimitReader(resp.Body, 1<<20))
		if len(errBodyBytes) == 1<<20 {
			_, _ = io.Copy(io.Discard, io.LimitReader(resp.Body, 64<<10))
		}
		_ = resp.Body.Close()
		if releaseSlot != nil {
			releaseSlot()
		}

		if resp.StatusCode == http.StatusTooManyRequests {
			coolingCount++
			kind := resilience.Classify429(resp.StatusCode, resp.Header, errBodyBytes)
			retryAfter := resilience.RetryAfterFromResponse(resp.Header)
			if retryAfter <= 0 {
				retryAfter = 5
			}
			lastCooldownRetry = retryAfter
			g.cooldowns.RecordProviderCooldown(target.providerID, conn.ID, nil)
			g.accountFallback.RecordModelLockoutFailure(
				target.providerID, conn.ID, target.model, string(kind),
				resp.StatusCode, retryAfter*1000, nil, nil,
			)
			lastErr = &httpDispatchError{
				resp: ModelCooldownResponse(target.model, int(retryAfter), "", coolingCount),
			}
			continue
		}

		if resp.StatusCode == http.StatusUnauthorized || resp.StatusCode == http.StatusForbidden {
			g.cooldowns.RecordProviderCooldown(target.providerID, conn.ID, nil)
			lastErr = &httpDispatchError{
				statusCode: resp.StatusCode,
				message:    extractUpstreamErrorMsg(errBodyBytes, resp.StatusCode),
			}
			continue
		}

		if isBreakerStatus(resp.StatusCode) {
			lastErr = &httpDispatchError{
				statusCode: resp.StatusCode,
				message:    extractUpstreamErrorMsg(errBodyBytes, resp.StatusCode),
			}
			continue
		}

		// Other 4xx: client error from upstream, do not retry across accounts
		return nil, &httpDispatchError{
			statusCode: resp.StatusCode,
			message:    extractUpstreamErrorMsg(errBodyBytes, resp.StatusCode),
		}
	}

	if lastErr != nil {
		return nil, lastErr
	}
	if coolingCount > 0 {
		return nil, &httpDispatchError{
			resp: ModelCooldownResponse(target.model, int(lastCooldownRetry), "", coolingCount),
		}
	}
	return nil, &httpDispatchError{
		statusCode: 503,
		message:    "No active connections for provider " + target.providerID,
		class:      &ErrorBodyClassification{Type: "server_error", Code: "all_accounts_inactive"},
	}
}

func (g *Gateway) executeSingleConnection(
	ctx context.Context,
	r *http.Request,
	reqCtx *chatRequestContext,
	target resolvedTarget,
	conn *store.GatewayProviderConnection,
	cb *resilience.CircuitBreaker,
) (*http.Response, map[string]string, error) {
	creds := executor.Credentials{
		APIKey:               conn.APIKey,
		AccessToken:          conn.AccessToken,
		ConnectionID:         conn.ID,
		ProviderSpecificData: cloneStringAnyMap(conn.ProviderSpecificData),
	}
	if target.node != nil && target.node.BaseURL != "" {
		if creds.ProviderSpecificData == nil {
			creds.ProviderSpecificData = make(map[string]any)
		}
		if _, has := creds.ProviderSpecificData["baseUrl"]; !has {
			creds.ProviderSpecificData["baseUrl"] = target.node.BaseURL
		}
	}

	bodyForTx := cloneMap(reqCtx.body)
	bodyForTx["model"] = target.model
	credMap := maps.Clone(conn.ProviderSpecificData)
	translatedMap, err := translator.TranslateRequest(
		reqCtx.clientFormat, target.format, target.model, bodyForTx, reqCtx.stream, credMap,
	)
	if err != nil {
		return nil, nil, err
	}
	// Strip internal reverse tool-name map before marshaling upstream and keep it for response restoration.
	toolNameMap := extractAndStripToolNameMap(translatedMap)
	txBytes, err := json.Marshal(translatedMap)
	if err != nil {
		return nil, nil, err
	}

	exec, err := executor.New(target.execName)
	if err != nil {
		return nil, nil, err
	}

	isDirectExec := !g.hasCustomHTTPClient &&
		target.node == nil &&
		target.regEntry.AuthHeader != "x-api-key" &&
		target.format != translator.FormatClaude

	resAny, cbErr := cb.Execute(ctx, func() (any, error) {
		if isDirectExec {
			return exec.Execute(ctx, executor.ExecuteInput{
				Model:         target.model,
				Body:          txBytes,
				Stream:        reqCtx.stream,
				Credentials:   creds,
				ClientHeaders: r.Header,
			})
		}

		txBody, tErr := exec.TransformBody(target.model, txBytes, reqCtx.stream, creds)
		if tErr != nil {
			return nil, tErr
		}
		targetURL := resolveTargetURL(exec, target, txBody, reqCtx.stream, creds)
		upReq, reqErr := http.NewRequestWithContext(ctx, http.MethodPost, targetURL, bytes.NewReader(txBody))
		if reqErr != nil {
			return nil, reqErr
		}
		upReq.Header = exec.BuildHeaders(creds, reqCtx.stream, r.Header, target.model)
		applyCustomTargetHeaders(upReq.Header, creds, target)
		return g.httpClient.Do(upReq)
	}, &resilience.CircuitBreakerExecuteOptions[any]{
		ClassifyResult: func(res any) resilience.CircuitBreakerResultOutcome {
			httpResp, ok := res.(*http.Response)
			if !ok || httpResp == nil {
				return resilience.OutcomeFailure
			}
			if isBreakerStatus(httpResp.StatusCode) {
				return resilience.OutcomeFailure
			}
			if httpResp.StatusCode >= 200 && httpResp.StatusCode < 300 {
				return resilience.OutcomeSuccess
			}
			return resilience.OutcomeIgnore
		},
	})
	if cbErr != nil {
		return nil, nil, cbErr
	}
	resp, _ := resAny.(*http.Response)
	return resp, toolNameMap, nil
}

func extractAndStripToolNameMap(translatedMap map[string]any) map[string]string {
	raw, ok := translatedMap["_toolNameMap"]
	if !ok {
		return nil
	}
	delete(translatedMap, "_toolNameMap")
	switch m := raw.(type) {
	case map[string]string:
		if len(m) == 0 {
			return nil
		}
		return maps.Clone(m)
	case map[string]any:
		out := make(map[string]string, len(m))
		for k, v := range m {
			if s, ok := v.(string); ok {
				out[k] = s
			}
		}
		if len(out) == 0 {
			return nil
		}
		return out
	default:
		return nil
	}
}

func (g *Gateway) circuitBreakerOptions(target resolvedTarget) resilience.CircuitBreakerOptions {
	cat := "apikey"
	if target.regEntry.AuthType == "oauth" {
		cat = "oauth"
	}
	opts := resilience.CircuitBreakerOptions{
		FailureThreshold: 12,
		ResetTimeout:     30_000,
		HalfOpenRequests: 1,
	}
	if g.catalog != nil {
		if prof, ok := g.catalog.ProviderProfiles[cat]; ok {
			if prof.CircuitBreakerThreshold > 0 {
				opts.FailureThreshold = prof.CircuitBreakerThreshold
			}
			if prof.CircuitBreakerReset > 0 {
				opts.ResetTimeout = int64(prof.CircuitBreakerReset)
			}
			if prof.DegradationThreshold > 0 {
				opts.DegradationThreshold = prof.DegradationThreshold
			}
		}
	}
	return opts
}

func (g *Gateway) isOAuthExpiringWithoutRefresher(conn *store.GatewayProviderConnection, providerID string) bool {
	expStr := conn.TokenExpiresAt
	if expStr == "" {
		expStr = conn.ExpiresAt
	}
	if expStr == "" {
		return false
	}
	exp, ok := parseGatewayTimestamp(expStr)
	if !ok {
		return false
	}
	leadMs := int64(5 * 60 * 1000)
	if g.oauthManager != nil {
		leadMs = g.oauthManager.GetRefreshLeadMs(providerID, conn.ProviderSpecificData)
	}
	if time.Now().Add(time.Duration(leadMs) * time.Millisecond).Before(exp) {
		return false
	}
	return true
}

func resolveTargetURL(exec *executor.DefaultExecutor, target resolvedTarget, body []byte, stream bool, creds executor.Credentials) string {
	if target.node != nil {
		base := strings.TrimRight(target.node.BaseURL, "/")
		if b, ok := creds.ProviderSpecificData["baseUrl"].(string); ok && strings.TrimSpace(b) != "" {
			base = strings.TrimRight(strings.TrimSpace(b), "/")
		}
		if target.node.ChatPath != "" {
			cp := target.node.ChatPath
			if !strings.HasPrefix(cp, "/") {
				cp = "/" + cp
			}
			return base + cp
		}
		endpoint := "chat/completions"
		if target.format == translator.FormatClaude {
			endpoint = "messages"
		} else if target.format == translator.FormatOpenAIResponses {
			endpoint = "responses"
		}
		lower := strings.ToLower(base)
		for _, suffix := range []string{"/chat/completions", "/responses", "/messages", "/chat"} {
			if strings.HasSuffix(lower, suffix) {
				base = base[:len(base)-len(suffix)]
				break
			}
		}
		base = strings.TrimRight(base, "/")
		if strings.HasSuffix(strings.ToLower(base), "/v1") {
			return base + "/" + endpoint
		}
		return base + "/v1/" + endpoint
	}
	return exec.BuildURL(target.model, body, stream, creds)
}

func applyCustomTargetHeaders(h http.Header, creds executor.Credentials, target resolvedTarget) {
	token := creds.AccessToken
	if token == "" {
		token = creds.APIKey
	}
	if target.regEntry.AuthHeader == "x-api-key" || target.format == translator.FormatClaude {
		if token != "" {
			h.Del("Authorization")
			h.Set("x-api-key", token)
		}
		if h.Get("anthropic-version") == "" {
			h.Set("anthropic-version", "2023-06-01")
		}
	}
	if target.node != nil {
		for k, v := range target.node.CustomHeaders {
			h.Set(k, v)
		}
	}
}

func isBreakerStatus(code int) bool {
	return code == 408 || code == 500 || code == 502 || code == 503 || code == 504
}

func isConnectionRateLimitedUntil(raw string) bool {
	if raw == "" {
		return false
	}
	if t, ok := parseGatewayTimestamp(raw); ok {
		return time.Now().Before(t)
	}
	return false
}

func cloneMap(src map[string]any) map[string]any {
	out := make(map[string]any, len(src))
	maps.Copy(out, src)
	return out
}

func cloneStringAnyMap(src map[string]any) map[string]any {
	if src == nil {
		return nil
	}
	out := make(map[string]any, len(src))
	maps.Copy(out, src)
	return out
}

func maxInt64(a, b int64) int64 {
	if a > b {
		return a
	}
	return b
}

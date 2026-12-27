package gateway

import (
	"bufio"
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"maps"
	"net/http"
	"os"
	"strconv"
	"strings"
	"sync/atomic"
	"time"

	"omniroute/internal/sse"
	"omniroute/internal/store"
	"omniroute/internal/translator"
	"omniroute/internal/translator/helpers"
	"omniroute/internal/translator/response"
)

const (
	defaultMaxSSELineBytes          = 16 << 20 // 16 MiB per SSE line
	defaultMaxSSEEventBytes         = 16 << 20 // 16 MiB accumulated data payload per SSE event
	defaultStreamIdleTimeout        = 600 * time.Second
	defaultJSONKeepaliveInterval    = 10 * time.Second
	minJSONKeepaliveInterval        = 250 * time.Millisecond
)

var (
	errSSELineTooLarge             = errors.New("gateway: upstream SSE line exceeds maximum size")
	jsonKeepaliveFallbackErrorBody = []byte(`{"type":"error","error":{"type":"api_error","message":"Upstream request failed."}}`)
)

func resolveStreamIdleTimeout() time.Duration {
	raw := strings.TrimSpace(os.Getenv("STREAM_IDLE_TIMEOUT_MS"))
	if raw == "" {
		return defaultStreamIdleTimeout
	}
	ms, err := strconv.Atoi(raw)
	if err != nil || ms < 0 {
		return defaultStreamIdleTimeout
	}
	if ms == 0 {
		return 0
	}
	return time.Duration(ms) * time.Millisecond
}

func resolveJSONKeepaliveThreshold() time.Duration {
	raw := strings.TrimSpace(os.Getenv("OMNIROUTE_NONSTREAM_KEEPALIVE_MS"))
	if raw == "" || len(raw) > 9 {
		return 0
	}
	for i := 0; i < len(raw); i++ {
		if raw[i] < '0' || raw[i] > '9' {
			return 0
		}
	}
	ms, err := strconv.Atoi(raw)
	if err != nil || ms <= 0 {
		return 0
	}
	return time.Duration(ms) * time.Millisecond
}

func (g *Gateway) writeWithEarlyJSONKeepalive(
	w http.ResponseWriter,
	r *http.Request,
	reqCtx *chatRequestContext,
	threshold, interval time.Duration,
	run func(ctx context.Context) (*nonStreamDispatchPayload, error),
) {
	writeSuccess := func(payload *nonStreamDispatchPayload) {
		for k, vals := range payload.headers {
			for _, v := range vals {
				w.Header().Add(k, v)
			}
		}
		w.Header().Set(HeaderCorrelationID, reqCtx.correlationID)
		g.bifrost.ApplyFallbackHeaders(w.Header(), reqCtx.fallbackHeader, reqCtx.fallbackReason)
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(payload.statusCode)
		_, _ = w.Write(payload.body)
	}

	writeErr := func(err error) {
		if errors.Is(err, errDelegateFallback) {
			g.fallbackProxy.ProxyRequest(w, r, reqCtx.endpointSub, reqCtx.rawBody, reqCtx.correlationID)
			return
		}
		g.writeDispatchError(w, reqCtx, err)
	}

	if threshold <= 0 || g.mayDelegateOAuthFallback(r, reqCtx) {
		payload, err := run(r.Context())
		if err != nil {
			writeErr(err)
			return
		}
		writeSuccess(payload)
		return
	}

	if interval <= 0 {
		interval = defaultJSONKeepaliveInterval
	}

	type dispatchResult struct {
		payload *nonStreamDispatchPayload
		err     error
	}
	done := make(chan dispatchResult, 1)
	go func() {
		payload, err := run(r.Context())
		done <- dispatchResult{payload: payload, err: err}
	}()

	timer := time.NewTimer(threshold)
	defer timer.Stop()

	select {
	case res := <-done:
		if res.err != nil {
			writeErr(res.err)
			return
		}
		writeSuccess(res.payload)
		return
	case <-r.Context().Done():
		<-done
		return
	case <-timer.C:
	}

	// Slow path: commit HTTP 200 JSON and emit leading whitespace keepalive bytes
	// until the upstream request completes.
	rc := http.NewResponseController(w)
	_ = rc.SetWriteDeadline(time.Time{})
	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("Cache-Control", "no-cache, no-transform")
	w.Header().Set("X-Accel-Buffering", "no")
	w.Header().Set(HeaderCorrelationID, reqCtx.correlationID)
	g.bifrost.ApplyFallbackHeaders(w.Header(), reqCtx.fallbackHeader, reqCtx.fallbackReason)
	w.WriteHeader(http.StatusOK)
	_, _ = io.WriteString(w, " ")
	_ = rc.Flush()

	ticker := time.NewTicker(interval)
	defer ticker.Stop()

	for {
		select {
		case <-ticker.C:
			if _, wErr := io.WriteString(w, " "); wErr != nil {
				<-done
				return
			}
			_ = rc.Flush()
		case <-r.Context().Done():
			<-done
			return
		case res := <-done:
			if res.err != nil {
				_, _ = w.Write(buildKeepaliveErrorJSON(res.err))
				_ = rc.Flush()
				return
			}
			if res.payload != nil && len(res.payload.body) > 0 {
				_, _ = w.Write(res.payload.body)
			} else {
				_, _ = w.Write(jsonKeepaliveFallbackErrorBody)
			}
			_ = rc.Flush()
			return
		}
	}
}

func buildKeepaliveErrorJSON(err error) []byte {
	dErr, ok := errors.AsType[*httpDispatchError](err)
	if !ok {
		return jsonKeepaliveFallbackErrorBody
	}
	if dErr.resp != nil {
		defer dErr.resp.Body.Close()
		body, readErr := io.ReadAll(io.LimitReader(dErr.resp.Body, 1<<20))
		if readErr == nil && len(bytes.TrimSpace(body)) > 0 && json.Valid(body) {
			return body
		}
	}
	status := dErr.statusCode
	if status <= 0 {
		status = http.StatusBadGateway
	}
	msg := dErr.message
	if msg == "" {
		msg = "Upstream request failed."
	}
	encoded, mErr := json.Marshal(BuildErrorBody(status, msg, nil, dErr.class))
	if mErr != nil {
		return jsonKeepaliveFallbackErrorBody
	}
	return encoded
}

func readBoundedSSELine(reader *bufio.Reader, maxBytes int) ([]byte, error) {
	var line []byte
	for {
		frag, err := reader.ReadSlice('\n')
		if len(frag) > 0 {
			if len(line)+len(frag) > maxBytes {
				return nil, errSSELineTooLarge
			}
			line = append(line, frag...)
		}
		if err == nil {
			return line, nil
		}
		if errors.Is(err, bufio.ErrBufferFull) {
			continue
		}
		return line, err
	}
}

func (g *Gateway) dispatchStream(w http.ResponseWriter, r *http.Request, reqCtx *chatRequestContext) error {
	if isFusionCombo(reqCtx) {
		return g.dispatchFusionStream(w, r, reqCtx)
	}

	attempt, err := g.executeWithFailover(r, reqCtx)
	if err != nil {
		return err
	}
	return g.streamUpstreamAttempt(w, r, reqCtx, attempt)
}

func (g *Gateway) streamUpstreamAttempt(w http.ResponseWriter, r *http.Request, reqCtx *chatRequestContext, attempt *upstreamAttempt) error {
	defer attempt.release()
	defer attempt.resp.Body.Close()

	// Cancel upstream read immediately if client disconnects
	stopWatch := context.AfterFunc(r.Context(), func() {
		_ = attempt.resp.Body.Close()
	})
	defer stopWatch()

	// Per-read idle timeout matching STREAM_IDLE_TIMEOUT_MS (0 disables).
	idleTimeout := resolveStreamIdleTimeout()
	var idleTimedOut atomic.Bool
	var idleTimer *time.Timer
	if idleTimeout > 0 {
		idleTimer = time.AfterFunc(idleTimeout, func() {
			idleTimedOut.Store(true)
			_ = attempt.resp.Body.Close()
		})
		defer idleTimer.Stop()
	}

	reqID := newCorrelationID()
	rc := http.NewResponseController(w)
	_ = rc.SetWriteDeadline(time.Time{})

	writeStreamMetaHeaders(w.Header(), attempt, reqCtx, reqID)
	g.bifrost.ApplyFallbackHeaders(w.Header(), reqCtx.fallbackHeader, reqCtx.fallbackReason)
	w.WriteHeader(attempt.resp.StatusCode)
	_ = rc.Flush()

	reader := bufio.NewReaderSize(attempt.resp.Body, 64*1024)
	txState := make(map[string]any)
	if len(attempt.toolNameMap) > 0 {
		txState["toolNameMap"] = maps.Clone(attempt.toolNameMap)
	}
	var eventType string
	var eventData []byte
	var ttftMs int64
	var lastUsage map[string]any
	var streamServiceTier string
	var sawUpstreamError bool
	needsTranslation := attempt.target.format != reqCtx.clientFormat
	trailingFlushed := false

	emitEvents := func(events []map[string]any) error {
		for _, ev := range events {
			if r.Context().Err() != nil {
				return r.Context().Err()
			}
			sanitized := g.sanitizer.SanitizeStreamingChunk(ev)
			encoded, mErr := json.Marshal(sanitized)
			if mErr != nil {
				continue
			}
			if ttftMs == 0 {
				ttftMs = maxInt64(1, time.Since(reqCtx.startTime).Milliseconds())
			}
			if reqCtx.clientFormat == translator.FormatClaude {
				if evName, _ := sanitized["type"].(string); evName != "" {
					if _, wErr := fmt.Fprintf(w, "event: %s\n", evName); wErr != nil {
						return wErr
					}
				}
			}
			if _, wErr := fmt.Fprintf(w, "data: %s\n\n", encoded); wErr != nil {
				return wErr
			}
			_ = rc.Flush()
		}
		return nil
	}

	handleTranslationErr := func(txErr error) error {
		if txErr == nil {
			return nil
		}
		if errors.Is(txErr, helpers.ErrRetainedBudgetExceeded) {
			_ = WriteStreamError(w, http.StatusBadGateway, helpers.RetainedBudgetExceededMessage)
			_ = rc.Flush()
			return txErr
		}
		var httpErr interface {
			HTTPStatus() int
			Error() string
		}
		if errors.As(txErr, &httpErr) {
			status := httpErr.HTTPStatus()
			if status <= 0 {
				status = http.StatusBadGateway
			}
			_ = WriteStreamError(w, status, httpErr.Error())
			_ = rc.Flush()
			return txErr
		}
		return nil
	}

	flushTrailing := func() error {
		if !needsTranslation || trailingFlushed {
			return nil
		}
		trailingFlushed = true
		trailing, txErr := response.TranslateResponseEvents(attempt.target.format, reqCtx.clientFormat, nil, txState)
		if txErr != nil {
			return handleTranslationErr(txErr)
		}
		if len(trailing) == 0 {
			return nil
		}
		return emitEvents(trailing)
	}

	emitSSEPayload := func(payload []byte) (bool, error) {
		trimmed := bytes.TrimSpace(payload)
		if len(trimmed) == 0 {
			return false, nil
		}
		if bytes.Equal(trimmed, []byte("[DONE]")) {
			if fErr := flushTrailing(); fErr != nil {
				return true, fErr
			}
			if reqCtx.clientFormat != translator.FormatClaude {
				if _, wErr := io.WriteString(w, "data: [DONE]\n\n"); wErr != nil {
					return true, wErr
				}
				_ = rc.Flush()
			}
			return true, nil
		}

		var chunk map[string]any
		if json.Unmarshal(trimmed, &chunk) != nil || chunk == nil {
			return false, nil
		}
		if eventType != "" {
			if _, has := chunk["type"]; !has {
				chunk["type"] = eventType
			}
		}
		if chunk["error"] != nil || chunk["type"] == "error" {
			sawUpstreamError = true
		}
		if tier, ok := chunk["service_tier"].(string); ok && strings.TrimSpace(tier) != "" {
			streamServiceTier = strings.TrimSpace(tier)
		}
		lastUsage = g.usageExtractor.MergeUsageFromRaw(lastUsage, chunk, attempt.target.providerID)

		var outEvents []map[string]any
		if needsTranslation {
			translated, txErr := response.TranslateResponseEvents(attempt.target.format, reqCtx.clientFormat, chunk, txState)
			if txErr != nil {
				return false, handleTranslationErr(txErr)
			}
			outEvents = translated
		} else {
			outEvents = []map[string]any{chunk}
		}

		return false, emitEvents(outEvents)
	}

	var streamErr error
streamLoop:
	for {
		if ctxErr := r.Context().Err(); ctxErr != nil {
			streamErr = ctxErr
			break
		}
		line, readErr := readBoundedSSELine(reader, defaultMaxSSELineBytes)
		if idleTimedOut.Load() {
			_ = WriteStreamError(w, http.StatusGatewayTimeout, "Upstream stream idle timeout")
			_ = rc.Flush()
			streamErr = errors.New("gateway: upstream SSE stream idle timeout")
			break
		}
		if idleTimer != nil && (readErr == nil || len(line) > 0) {
			idleTimer.Reset(idleTimeout)
		}
		if errors.Is(readErr, errSSELineTooLarge) {
			_ = WriteStreamError(w, http.StatusBadGateway, "Upstream SSE line too large")
			_ = rc.Flush()
			streamErr = readErr
			break
		}
		if len(line) > 0 {
			line = bytes.TrimSuffix(line, []byte{'\n'})
			line = bytes.TrimSuffix(line, []byte{'\r'})
			switch {
			case len(bytes.TrimSpace(line)) == 0:
				if len(eventData) > 0 {
					done, err := emitSSEPayload(eventData)
					if err != nil {
						streamErr = err
						break streamLoop
					}
					eventData = eventData[:0]
					if done {
						break streamLoop
					}
				}
				eventType = ""
			case bytes.HasPrefix(line, []byte(":")):
			default:
				field, val, found := bytes.Cut(line, []byte(":"))
				if found && len(val) > 0 && val[0] == ' ' {
					val = val[1:]
				}
				switch string(field) {
				case "event":
					eventType = string(val)
				case "data":
					extra := len(val)
					if len(eventData) > 0 {
						extra++
					}
					if len(eventData)+extra > defaultMaxSSEEventBytes {
						_ = WriteStreamError(w, http.StatusBadGateway, "Upstream SSE event too large")
						_ = rc.Flush()
						streamErr = errSSELineTooLarge
						break streamLoop
					}
					if len(eventData) > 0 {
						eventData = append(eventData, '\n')
					}
					eventData = append(eventData, val...)
				}
			}
		}
		if readErr != nil {
			if !errors.Is(readErr, io.EOF) {
				streamErr = readErr
				break
			}
			if ctxErr := r.Context().Err(); ctxErr != nil {
				streamErr = ctxErr
				break
			}
			if len(eventData) > 0 {
				done, err := emitSSEPayload(eventData)
				if err != nil {
					streamErr = err
					break
				}
				if done {
					break
				}
			}
			if err := flushTrailing(); err != nil {
				streamErr = err
			}
			break
		}
	}

	if streamErr != nil || r.Context().Err() != nil || sawUpstreamError {
		return nil
	}

	var tierResp map[string]any
	if streamServiceTier != "" {
		tierResp = map[string]any{"service_tier": streamServiceTier}
	}
	g.cooldowns.RecordProviderSuccess(attempt.target.providerID, attempt.conn.ID)
	g.accountFallback.ClearModelLock(attempt.target.providerID, attempt.conn.ID, attempt.target.model)
	g.recordComboTargetSuccess(reqCtx, attempt)
	g.recordUsageAsyncWithTier(r, reqCtx, attempt, reqID, attempt.resp.StatusCode, lastUsage, ttftMs, "", resolveEffectiveServiceTier(tierResp, reqCtx))
	return nil
}

func (g *Gateway) dispatchNonStreamBuffered(r *http.Request, reqCtx *chatRequestContext) (*nonStreamDispatchPayload, error) {
	if isFusionCombo(reqCtx) {
		return g.dispatchFusionNonStream(r, reqCtx)
	}

	attempt, err := g.executeWithFailover(r, reqCtx)
	if err != nil {
		return nil, err
	}
	defer attempt.release()
	defer attempt.resp.Body.Close()

	rawResp, err := io.ReadAll(io.LimitReader(attempt.resp.Body, defaultMaxResponseBytes))
	if err != nil {
		return nil, &httpDispatchError{statusCode: 502, message: "Failed to read upstream response"}
	}

	var parsedResp map[string]any
	collectedFormat := attempt.target.format
	ct := strings.ToLower(attempt.resp.Header.Get("Content-Type"))
	if strings.Contains(ct, "text/event-stream") || bytes.HasPrefix(bytes.TrimSpace(rawResp), []byte("data:")) {
		sseText := string(rawResp)
		if attempt.target.format != translator.FormatOpenAI {
			var txErr error
			sseText, txErr = translateSSEToOpenAIText(rawResp, attempt.target.format, attempt.toolNameMap)
			if txErr != nil {
				if errors.Is(txErr, helpers.ErrRetainedBudgetExceeded) {
					return nil, &httpDispatchError{statusCode: http.StatusBadGateway, message: helpers.RetainedBudgetExceededMessage}
				}
				var httpErr interface {
					HTTPStatus() int
					Error() string
				}
				if errors.As(txErr, &httpErr) {
					status := httpErr.HTTPStatus()
					if status <= 0 {
						status = http.StatusBadGateway
					}
					return nil, &httpDispatchError{statusCode: status, message: httpErr.Error()}
				}
				return nil, &httpDispatchError{statusCode: http.StatusBadGateway, message: "Failed to translate upstream SSE response"}
			}
		}
		parsedResp, err = sse.ParseSSEToOpenAIResponse(sseText, attempt.target.model)
		if err != nil || parsedResp == nil {
			return nil, &httpDispatchError{statusCode: 502, message: "Failed to parse upstream SSE response"}
		}
		collectedFormat = translator.FormatOpenAI
	} else {
		if err := json.Unmarshal(rawResp, &parsedResp); err != nil || parsedResp == nil {
			return nil, &httpDispatchError{statusCode: 502, message: "Invalid JSON from upstream"}
		}
	}

	usage := g.usageExtractor.ExtractUsageFromResponse(parsedResp, attempt.target.providerID)
	outResp := parsedResp
	if collectedFormat != reqCtx.clientFormat {
		outResp = translateNonStreamResponseWithToolMap(parsedResp, collectedFormat, reqCtx.clientFormat, attempt.target.model, attempt.toolNameMap)
	}
	if reqCtx.clientFormat == translator.FormatOpenAI {
		outResp = g.sanitizer.SanitizeOpenAIResponse(outResp, sse.SanitizeOptions{})
	}

	encoded, err := json.Marshal(outResp)
	if err != nil {
		return nil, &httpDispatchError{statusCode: 500, message: "Failed to encode response"}
	}

	reqID := newCorrelationID()
	hdrs := make(http.Header)
	copySanitizedBifrostHeaders(hdrs, attempt.resp.Header)
	hdrs.Del("Content-Encoding")
	hdrs.Del("Content-Length")
	hdrs.Del("Transfer-Encoding")
	hdrs.Set("Content-Type", "application/json")
	hdrs.Set(HeaderCache, "MISS")
	hdrs.Set(HeaderProvider, attempt.target.providerID)
	hdrs.Set(HeaderModel, attempt.target.model)
	hdrs.Set(HeaderRequestID, reqID)
	hdrs.Set(HeaderLatencyMs, strconv.FormatInt(time.Since(reqCtx.startTime).Milliseconds(), 10))
	if attempt.attempts > 1 {
		hdrs.Set(HeaderFallbackAttempts, strconv.Itoa(attempt.attempts-1))
	}
	if usage != nil {
		hdrs.Set(HeaderTokensIn, strconv.FormatInt(int64(intFromAny(usage["prompt_tokens"])), 10))
		hdrs.Set(HeaderTokensOut, strconv.FormatInt(int64(intFromAny(usage["completion_tokens"])), 10))
	}

	if reqCtx.idempotencyKey != "" && g.idempotency != nil && attempt.resp.StatusCode == http.StatusOK {
		g.idempotency.Save(reqCtx.idempotencyKey, encoded, attempt.resp.StatusCode, 5*time.Second)
	}

	g.cooldowns.RecordProviderSuccess(attempt.target.providerID, attempt.conn.ID)
	g.accountFallback.ClearModelLock(attempt.target.providerID, attempt.conn.ID, attempt.target.model)
	g.recordComboTargetSuccess(reqCtx, attempt)
	g.recordUsageAsyncWithTier(r, reqCtx, attempt, reqID, attempt.resp.StatusCode, usage, 0, "", resolveEffectiveServiceTier(parsedResp, reqCtx))

	return &nonStreamDispatchPayload{
		statusCode: attempt.resp.StatusCode,
		headers:    hdrs,
		body:       encoded,
	}, nil
}

func translateSSEToOpenAIText(rawResp []byte, fromFmt string, toolNameMap map[string]string) (string, error) {
	txState := make(map[string]any)
	if len(toolNameMap) > 0 {
		txState["toolNameMap"] = maps.Clone(toolNameMap)
	}
	var sb strings.Builder
	var eventType string
	var eventData []byte
	var firstErr error
	sawTerminal := false
	hasTerminalMarker := func(chunk map[string]any) bool {
		if t, _ := chunk["type"].(string); t == "message_stop" {
			return true
		}
		if delta, ok := chunk["delta"].(map[string]any); ok {
			if sr, _ := delta["stop_reason"].(string); sr != "" {
				return true
			}
		}
		if choices, ok := chunk["choices"].([]any); ok {
			for _, rawC := range choices {
				if cm, ok := rawC.(map[string]any); ok {
					if fr, _ := cm["finish_reason"].(string); fr != "" {
						return true
					}
				}
			}
		}
		if cands, ok := chunk["candidates"].([]any); ok {
			for _, rawC := range cands {
				if cm, ok := rawC.(map[string]any); ok {
					if fr, _ := cm["finishReason"].(string); fr != "" {
						return true
					}
				}
			}
		}
		return false
	}
	flushEvent := func() {
		if firstErr != nil || len(eventData) == 0 {
			return
		}
		trimmed := bytes.TrimSpace(eventData)
		eventData = eventData[:0]
		if len(trimmed) == 0 {
			return
		}
		if bytes.Equal(trimmed, []byte("[DONE]")) {
			sawTerminal = true
			return
		}
		var chunk map[string]any
		if json.Unmarshal(trimmed, &chunk) != nil || chunk == nil {
			return
		}
		if eventType != "" {
			if _, has := chunk["type"]; !has {
				chunk["type"] = eventType
			}
		}
		if hasTerminalMarker(chunk) {
			sawTerminal = true
		}
		events, err := response.TranslateResponseEvents(fromFmt, translator.FormatOpenAI, chunk, txState)
		if err != nil {
			firstErr = err
			return
		}
		for _, ev := range events {
			if b, mErr := json.Marshal(ev); mErr == nil {
				sb.WriteString("data: ")
				sb.Write(b)
				sb.WriteString("\n\n")
			}
		}
	}
	for _, line := range bytes.Split(rawResp, []byte{'\n'}) {
		if firstErr != nil {
			return "", firstErr
		}
		line = bytes.TrimSuffix(line, []byte{'\r'})
		if len(bytes.TrimSpace(line)) == 0 {
			flushEvent()
			eventType = ""
			continue
		}
		if bytes.HasPrefix(line, []byte(":")) {
			continue
		}
		field, val, found := bytes.Cut(line, []byte(":"))
		if found && len(val) > 0 && val[0] == ' ' {
			val = val[1:]
		}
		switch string(field) {
		case "event":
			eventType = string(val)
		case "data":
			if len(eventData) > 0 {
				eventData = append(eventData, '\n')
			}
			eventData = append(eventData, val...)
		}
	}
	flushEvent()
	if firstErr != nil {
		return "", firstErr
	}
	trailing, err := response.TranslateResponseEvents(fromFmt, translator.FormatOpenAI, nil, txState)
	if err != nil {
		return "", err
	}
	for _, ev := range trailing {
		if b, mErr := json.Marshal(ev); mErr == nil {
			sb.WriteString("data: ")
			sb.Write(b)
			sb.WriteString("\n\n")
		}
	}
	if sawTerminal {
		sb.WriteString("data: [DONE]\n\n")
	}
	return sb.String(), nil
}

func resolveEffectiveServiceTier(resp map[string]any, reqCtx *chatRequestContext) string {
	if resp != nil {
		if tier, ok := resp["service_tier"].(string); ok && strings.TrimSpace(tier) != "" {
			return strings.TrimSpace(tier)
		}
	}
	if reqCtx != nil && reqCtx.body != nil {
		if tier, ok := reqCtx.body["service_tier"].(string); ok && strings.TrimSpace(tier) != "" {
			return strings.TrimSpace(tier)
		}
	}
	return "standard"
}

func (g *Gateway) recordUsageAsync(
	r *http.Request,
	reqCtx *chatRequestContext,
	attempt *upstreamAttempt,
	reqID string,
	statusCode int,
	usage map[string]any,
	ttftMs int64,
	errSummary string,
) {
	g.recordUsageAsyncWithTier(r, reqCtx, attempt, reqID, statusCode, usage, ttftMs, errSummary, resolveEffectiveServiceTier(nil, reqCtx))
}

func (g *Gateway) recordUsageAsyncWithTier(
	r *http.Request,
	reqCtx *chatRequestContext,
	attempt *upstreamAttempt,
	reqID string,
	statusCode int,
	usage map[string]any,
	ttftMs int64,
	errSummary string,
	serviceTier string,
) {
	if g.usageWriter == nil || attempt == nil {
		return
	}
	if reqCtx.auth != nil && reqCtx.auth.APIKey != nil && reqCtx.auth.APIKey.NoLog {
		return
	}

	var tokensIn, tokensOut, cacheRead, cacheCreate, reasoning int64
	if usage != nil {
		tokensIn = int64(intFromAny(usage["prompt_tokens"]))
		tokensOut = int64(intFromAny(usage["completion_tokens"]))
		cacheRead = int64(intFromAny(usage["cached_tokens"]))
		if cacheRead == 0 {
			cacheRead = int64(intFromAny(usage["cache_read_input_tokens"]))
		}
		cacheCreate = int64(intFromAny(usage["cache_creation_input_tokens"]))
		reasoning = int64(intFromAny(usage["reasoning_tokens"]))
	}

	var apiKeyID, apiKeyName string
	if reqCtx.auth != nil && reqCtx.auth.APIKey != nil {
		apiKeyID = reqCtx.auth.APIKey.ID
		apiKeyName = reqCtx.auth.APIKey.Name
	}

	var connID, account string
	if attempt.conn != nil {
		connID = attempt.conn.ID
		account = attempt.conn.Name
		if account == "" {
			account = attempt.conn.Email
		}
	}

	latencyMs := time.Since(reqCtx.startTime).Milliseconds()
	nowTS := time.Now().UTC().Format(time.RFC3339Nano)
	_ = g.usageWriter.EnqueueUsage(store.GatewayUsageRecord{
		Provider:            attempt.target.providerID,
		Model:               attempt.target.model,
		ConnectionID:        connID,
		APIKeyID:            apiKeyID,
		APIKeyName:          apiKeyName,
		TokensInput:         tokensIn,
		TokensOutput:        tokensOut,
		TokensCacheRead:     cacheRead,
		TokensCacheCreation: cacheCreate,
		TokensReasoning:     reasoning,
		ServiceTier:         serviceTier,
		Status:              strconv.Itoa(statusCode) + " OK",
		Success:             statusCode >= 200 && statusCode < 300,
		LatencyMs:           latencyMs,
		TTFTMs:              ttftMs,
		Timestamp:           nowTS,
	})

	reqType := "non-stream"
	if reqCtx.stream {
		reqType = "stream"
	}
	var comboName string
	if reqCtx.combo != nil {
		comboName = reqCtx.combo.Name
	}
	_ = g.usageWriter.EnqueueCallLog(store.GatewayCallLogRecord{
		ID:                  reqID,
		Timestamp:           nowTS,
		Method:              r.Method,
		Path:                r.URL.Path,
		Status:              statusCode,
		Model:               attempt.target.model,
		RequestedModel:      reqCtx.modelStr,
		Provider:            attempt.target.providerID,
		Account:             account,
		ConnectionID:        connID,
		Duration:            latencyMs,
		TokensIn:            tokensIn,
		TokensOut:           tokensOut,
		TokensCacheRead:     &cacheRead,
		TokensCacheCreation: &cacheCreate,
		TokensReasoning:     &reasoning,
		CacheSource:         "upstream",
		RequestType:         reqType,
		SourceFormat:        reqCtx.clientFormat,
		TargetFormat:        attempt.target.format,
		APIKeyID:            apiKeyID,
		APIKeyName:          apiKeyName,
		ComboName:           comboName,
		ErrorSummary:        errSummary,
		CorrelationID:       reqCtx.correlationID,
		TTFTMs:              &ttftMs,
	})
}

func (g *Gateway) writeDispatchError(w http.ResponseWriter, reqCtx *chatRequestContext, err error) {
	dErr, ok := errors.AsType[*httpDispatchError](err)
	if !ok {
		writeJSONError(w, http.StatusBadGateway, "Upstream execution failed", nil)
		return
	}
	if dErr.resp != nil {
		defer dErr.resp.Body.Close()
		for k, vals := range dErr.resp.Header {
			for _, v := range vals {
				w.Header().Add(k, v)
			}
		}
		w.Header().Set(HeaderCorrelationID, reqCtx.correlationID)
		g.bifrost.ApplyFallbackHeaders(w.Header(), reqCtx.fallbackHeader, reqCtx.fallbackReason)
		w.WriteHeader(dErr.resp.StatusCode)
		_, _ = io.Copy(w, dErr.resp.Body)
		return
	}
	g.bifrost.ApplyFallbackHeaders(w.Header(), reqCtx.fallbackHeader, reqCtx.fallbackReason)
	writeJSONError(w, dErr.statusCode, dErr.message, dErr.class)
}

func writeStreamMetaHeaders(dst http.Header, attempt *upstreamAttempt, reqCtx *chatRequestContext, reqID string) {
	copySanitizedBifrostHeaders(dst, attempt.resp.Header)
	dst.Set("Content-Type", HeaderContentTypeEventStream)
	dst.Set("Cache-Control", HeaderCacheControlNoCache)
	dst.Set("Connection", HeaderConnectionKeepAlive)
	dst.Set("X-Accel-Buffering", HeaderXAccelBufferingNo)
	dst.Set(HeaderCache, "MISS")
	dst.Set(HeaderProvider, attempt.target.providerID)
	dst.Set(HeaderModel, attempt.target.model)
	dst.Set(HeaderRequestID, reqID)
	dst.Set(HeaderCorrelationID, reqCtx.correlationID)
	dst.Set(HeaderLatencyMs, strconv.FormatInt(time.Since(reqCtx.startTime).Milliseconds(), 10))
	if attempt.attempts > 1 {
		dst.Set(HeaderFallbackAttempts, strconv.Itoa(attempt.attempts-1))
	}
}

func translateNonStreamResponse(body map[string]any, fromFmt, toFmt, fallbackModel string) map[string]any {
	return translateNonStreamResponseWithToolMap(body, fromFmt, toFmt, fallbackModel, nil)
}

func translateNonStreamResponseWithToolMap(body map[string]any, fromFmt, toFmt, fallbackModel string, toolNameMap map[string]string) map[string]any {
	intermediate := body
	if fromFmt == translator.FormatClaude {
		var textBuf strings.Builder
		var thinkBuf strings.Builder
		var toolCalls []any
		if blocks, ok := body["content"].([]any); ok {
			for _, raw := range blocks {
				bm, _ := raw.(map[string]any)
				if bm == nil {
					continue
				}
				switch bm["type"] {
				case "text":
					if t, _ := bm["text"].(string); t != "" {
						textBuf.WriteString(t)
					}
				case "thinking":
					if t, _ := bm["thinking"].(string); t != "" {
						thinkBuf.WriteString(t)
					}
				case "tool_use":
					argsBytes, _ := json.Marshal(bm["input"])
					toolName, _ := bm["name"].(string)
					if mapped, ok := toolNameMap[toolName]; ok {
						toolName = mapped
					}
					toolCalls = append(toolCalls, map[string]any{
						"id":   bm["id"],
						"type": "function",
						"function": map[string]any{
							"name":      toolName,
							"arguments": string(argsBytes),
						},
					})
				}
			}
		}
		msg := map[string]any{"role": "assistant", "content": textBuf.String()}
		if thinkBuf.Len() > 0 {
			msg["reasoning_content"] = thinkBuf.String()
		}
		if len(toolCalls) > 0 {
			msg["tool_calls"] = toolCalls
		}
		finishReason := "stop"
		if sr, _ := body["stop_reason"].(string); sr == "max_tokens" {
			finishReason = "length"
		} else if sr == "tool_use" || len(toolCalls) > 0 {
			finishReason = "tool_calls"
		}
		model, _ := body["model"].(string)
		if model == "" {
			model = fallbackModel
		}
		intermediate = map[string]any{
			"id":      "chatcmpl-" + fmt.Sprint(body["id"]),
			"object":  "chat.completion",
			"created": time.Now().Unix(),
			"model":   model,
			"choices": []any{map[string]any{"index": 0, "message": msg, "finish_reason": finishReason}},
		}
		if u, ok := body["usage"].(map[string]any); ok {
			inTok := intFromAny(u["input_tokens"])
			outTok := intFromAny(u["output_tokens"])
			intermediate["usage"] = map[string]any{
				"prompt_tokens": inTok, "completion_tokens": outTok, "total_tokens": inTok + outTok,
			}
		}
	} else if fromFmt == translator.FormatOpenAIResponses {
		intermediate = openAIResponsesToChatCompletion(body, fallbackModel)
	} else if fromFmt == translator.FormatGemini {
		if converted := geminiToChatCompletion(body, fallbackModel, toolNameMap); converted != nil {
			intermediate = converted
		}
	}

	if toFmt == translator.FormatClaude {
		choices, _ := intermediate["choices"].([]any)
		var msg map[string]any
		var finishReason string
		if len(choices) > 0 {
			c0, _ := choices[0].(map[string]any)
			msg, _ = c0["message"].(map[string]any)
			finishReason, _ = c0["finish_reason"].(string)
		}
		content := make([]any, 0)
		if rc, _ := msg["reasoning_content"].(string); rc != "" {
			content = append(content, map[string]any{"type": "thinking", "thinking": rc})
		}
		if txt, _ := msg["content"].(string); txt != "" {
			content = append(content, map[string]any{"type": "text", "text": txt})
		}
		if tcs, ok := msg["tool_calls"].([]any); ok {
			for _, rawTC := range tcs {
				tc, _ := rawTC.(map[string]any)
				fn, _ := tc["function"].(map[string]any)
				var inputObj map[string]any
				if argStr, _ := fn["arguments"].(string); argStr != "" {
					_ = json.Unmarshal([]byte(argStr), &inputObj)
				}
				if inputObj == nil {
					inputObj = map[string]any{}
				}
				content = append(content, map[string]any{
					"type": "tool_use", "id": tc["id"], "name": fn["name"], "input": inputObj,
				})
			}
		}
		stopReason := "end_turn"
		if finishReason == "length" {
			stopReason = "max_tokens"
		} else if finishReason == "tool_calls" {
			stopReason = "tool_use"
		}
		var inTok, outTok int
		if u, ok := intermediate["usage"].(map[string]any); ok {
			inTok = intFromAny(u["prompt_tokens"])
			outTok = intFromAny(u["completion_tokens"])
		}
		return map[string]any{
			"id":            intermediate["id"],
			"type":          "message",
			"role":          "assistant",
			"model":         intermediate["model"],
			"content":       content,
			"stop_reason":   stopReason,
			"stop_sequence": nil,
			"usage":         map[string]any{"input_tokens": inTok, "output_tokens": outTok},
		}
	}
	return intermediate
}

// geminiToChatCompletion normalizes a non-streaming Gemini generateContent
// response into an OpenAI chat.completion shape before target-format conversion.
func geminiToChatCompletion(body map[string]any, fallbackModel string, toolNameMap map[string]string) map[string]any {
	candidates, ok := body["candidates"].([]any)
	if !ok || len(candidates) == 0 {
		return nil
	}
	cand, _ := candidates[0].(map[string]any)
	if cand == nil {
		return nil
	}
	contentObj, _ := cand["content"].(map[string]any)
	parts, _ := contentObj["parts"].([]any)
	var textBuf, thinkBuf strings.Builder
	var toolCalls []any
	for idx, rawPart := range parts {
		pm, _ := rawPart.(map[string]any)
		if pm == nil {
			continue
		}
		if txt, ok := pm["text"].(string); ok && txt != "" {
			if isThought, _ := pm["thought"].(bool); isThought {
				thinkBuf.WriteString(txt)
			} else {
				textBuf.WriteString(txt)
			}
		}
		if fc, ok := pm["functionCall"].(map[string]any); ok {
			name, _ := fc["name"].(string)
			if mapped, ok := toolNameMap[name]; ok {
				name = mapped
			}
			argsBytes, _ := json.Marshal(fc["args"])
			if len(argsBytes) == 0 || string(argsBytes) == "null" {
				argsBytes = []byte("{}")
			}
			callID, _ := fc["id"].(string)
			if callID == "" {
				callID = fmt.Sprintf("call_%d", idx)
			}
			toolCalls = append(toolCalls, map[string]any{
				"id":   callID,
				"type": "function",
				"function": map[string]any{
					"name":      name,
					"arguments": string(argsBytes),
				},
			})
		}
	}
	msg := map[string]any{"role": "assistant", "content": textBuf.String()}
	if thinkBuf.Len() > 0 {
		msg["reasoning_content"] = thinkBuf.String()
	}
	if len(toolCalls) > 0 {
		msg["tool_calls"] = toolCalls
	}
	finishReason := "stop"
	switch strings.ToUpper(fmt.Sprint(cand["finishReason"])) {
	case "MAX_TOKENS":
		finishReason = "length"
	case "SAFETY", "RECITATION", "BLOCKLIST", "PROHIBITED_CONTENT", "SPII":
		finishReason = "content_filter"
	}
	if len(toolCalls) > 0 && finishReason == "stop" {
		finishReason = "tool_calls"
	}
	model, _ := body["modelVersion"].(string)
	if model == "" {
		model = fallbackModel
	}
	out := map[string]any{
		"id":      "chatcmpl-" + newCorrelationID(),
		"object":  "chat.completion",
		"created": time.Now().Unix(),
		"model":   model,
		"choices": []any{map[string]any{"index": 0, "message": msg, "finish_reason": finishReason}},
	}
	if um, ok := body["usageMetadata"].(map[string]any); ok {
		inTok := intFromAny(um["promptTokenCount"])
		candTok := intFromAny(um["candidatesTokenCount"])
		thinkTok := intFromAny(um["thoughtsTokenCount"])
		outTok := candTok + thinkTok
		totalTok := intFromAny(um["totalTokenCount"])
		if totalTok == 0 {
			totalTok = inTok + outTok
		}
		out["usage"] = map[string]any{
			"prompt_tokens":     inTok,
			"completion_tokens": outTok,
			"total_tokens":      totalTok,
		}
	}
	return out
}

// openAIResponsesToChatCompletion normalizes a non-streaming OpenAI Responses
// payload into an OpenAI Chat Completion structure so both /v1/chat/completions
// (choices) and /v1/messages (Claude content blocks) translate accurately.
func openAIResponsesToChatCompletion(body map[string]any, fallbackModel string) map[string]any {
	if _, hasChoices := body["choices"].([]any); hasChoices {
		return body
	}

	var textBuf strings.Builder
	var thinkBuf strings.Builder
	var toolCalls []any

	if items, ok := body["output"].([]any); ok {
		for _, rawItem := range items {
			item, _ := rawItem.(map[string]any)
			if item == nil {
				continue
			}
			switch item["type"] {
			case "message":
				if str, ok := item["content"].(string); ok {
					textBuf.WriteString(str)
					continue
				}
				if parts, ok := item["content"].([]any); ok {
					for _, rawPart := range parts {
						part, _ := rawPart.(map[string]any)
						if part == nil {
							continue
						}
						switch part["type"] {
						case "output_text", "text":
							if t, _ := part["text"].(string); t != "" {
								textBuf.WriteString(t)
							}
						}
					}
				}
			case "reasoning":
				if summaries, ok := item["summary"].([]any); ok {
					for _, rawSum := range summaries {
						sum, _ := rawSum.(map[string]any)
						if sum == nil {
							continue
						}
						if t, _ := sum["text"].(string); t != "" {
							thinkBuf.WriteString(t)
						}
					}
				}
			case "function_call":
				callID, _ := item["call_id"].(string)
				if callID == "" {
					callID, _ = item["id"].(string)
				}
				name, _ := item["name"].(string)
				argsStr := "{}"
				switch a := item["arguments"].(type) {
				case string:
					if a != "" {
						argsStr = a
					}
				case nil:
					argsStr = "{}"
				default:
					if encoded, err := json.Marshal(a); err == nil {
						argsStr = string(encoded)
					}
				}
				toolCalls = append(toolCalls, map[string]any{
					"id":   callID,
					"type": "function",
					"function": map[string]any{
						"name":      name,
						"arguments": argsStr,
					},
				})
			}
		}
	}

	msg := map[string]any{"role": "assistant", "content": textBuf.String()}
	if thinkBuf.Len() > 0 {
		msg["reasoning_content"] = thinkBuf.String()
	}
	if len(toolCalls) > 0 {
		msg["tool_calls"] = toolCalls
	}

	finishReason := "stop"
	if len(toolCalls) > 0 {
		finishReason = "tool_calls"
	} else if status, _ := body["status"].(string); status == "incomplete" {
		finishReason = "length"
	}

	model, _ := body["model"].(string)
	if model == "" {
		model = fallbackModel
	}
	id := "chatcmpl-" + fmt.Sprint(body["id"])
	if rawID, _ := body["id"].(string); rawID == "" {
		id = "chatcmpl-" + newCorrelationID()
	}
	created := int64(intFromAny(body["created_at"]))
	if created <= 0 {
		created = time.Now().Unix()
	}

	out := map[string]any{
		"id":      id,
		"object":  "chat.completion",
		"created": created,
		"model":   model,
		"choices": []any{map[string]any{"index": 0, "message": msg, "finish_reason": finishReason}},
	}
	if u, ok := body["usage"].(map[string]any); ok {
		inTok := intFromAny(u["input_tokens"])
		outTok := intFromAny(u["output_tokens"])
		totalTok := intFromAny(u["total_tokens"])
		if totalTok == 0 {
			totalTok = inTok + outTok
		}
		out["usage"] = map[string]any{
			"prompt_tokens": inTok, "completion_tokens": outTok, "total_tokens": totalTok,
		}
	}
	return out
}

func extractUpstreamErrorMsg(raw []byte, status int) string {
	var parsed map[string]any
	if json.Unmarshal(raw, &parsed) == nil && parsed != nil {
		if e, ok := parsed["error"].(map[string]any); ok {
			if msg, _ := e["message"].(string); msg != "" {
				return sanitizeErrorMessage(msg)
			}
		}
		if msg, _ := parsed["message"].(string); msg != "" {
			return sanitizeErrorMessage(msg)
		}
	}
	return getDefaultErrorMessage(status)
}

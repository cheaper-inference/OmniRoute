package gateway

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"log/slog"
	"net/http"
	"strconv"
	"strings"
	"sync"
	"time"

	"omniroute/internal/sse"
	"omniroute/internal/store"
	"omniroute/internal/translator"
)

type slogFusionLogger struct {
	logger *slog.Logger
}

func (l slogFusionLogger) Info(category, message string, fields map[string]any) {
	if l.logger != nil {
		l.logger.Info(message, "category", category, "fields", fields)
	}
}

func (l slogFusionLogger) Warn(category, message string, fields map[string]any) {
	if l.logger != nil {
		l.logger.Warn(message, "category", category, "fields", fields)
	}
}

func (l slogFusionLogger) Error(category, message string, fields map[string]any) {
	if l.logger != nil {
		l.logger.Error(message, "category", category, "fields", fields)
	}
}

func isFusionCombo(reqCtx *chatRequestContext) bool {
	return reqCtx != nil && reqCtx.combo != nil && strings.EqualFold(reqCtx.combo.Strategy, string(StrategyFusion))
}

func fusionConfigFromCombo(combo *store.GatewayCombo) *FusionConfig {
	cfg := DefaultFusionConfig()
	if combo == nil || combo.Config == nil {
		return cfg
	}
	tuningMap := combo.Config
	if nested, ok := combo.Config["fusionTuning"].(map[string]any); ok {
		tuningMap = nested
	}
	if v := intFromAny(tuningMap["minPanel"]); v > 0 {
		cfg.MinPanel = v
	}
	if v := intFromAny(tuningMap["stragglerGraceMs"]); v > 0 {
		cfg.StragglerGraceMs = int64(v)
	}
	if v := intFromAny(tuningMap["panelHardTimeoutMs"]); v > 0 {
		cfg.PanelHardTimeoutMs = int64(v)
	}
	if v := intFromAny(tuningMap["maxPanel"]); v > 0 {
		cfg.MaxPanel = v
	}
	return cfg
}

type fusionExecutionResult struct {
	outResp     map[string]any
	encoded     []byte
	usage       map[string]any
	lastAttempt *upstreamAttempt
}

func (g *Gateway) executeFusion(r *http.Request, reqCtx *chatRequestContext) (*fusionExecutionResult, error) {
	ctx := r.Context()
	if len(reqCtx.combo.Models) == 0 {
		return nil, &httpDispatchError{statusCode: 400, message: "Combo has no targets"}
	}

	var nodes []*store.GatewayProviderNode
	if g.store != nil {
		nodes, _ = g.store.ListProviderNodes(ctx)
	}

	visited := map[string]bool{strings.ToLower(reqCtx.combo.Name): true}
	steps, err := g.expandComboSteps(ctx, reqCtx.combo, nodes, reqCtx.settings, visited, 0, 0, "", nil)
	if err != nil {
		return nil, err
	}
	if len(steps) == 0 {
		return nil, &httpDispatchError{statusCode: 503, message: "No routable targets in combo"}
	}

	comboTargets, targetByKey := g.buildComboTargets(steps)
	fusionModels := make([]FusionModel, 0, len(comboTargets))
	for i := range comboTargets {
		ct := comboTargets[i]
		fusionModels = append(fusionModels, FusionModel{
			Target:      &ct,
			ModelString: steps[i].modelStr,
		})
	}

	var judgeTarget *ComboTarget
	judgeModel := strings.TrimSpace(reqCtx.combo.JudgeModel)
	if judgeModel != "" && !strings.EqualFold(judgeModel, "auto") {
		jt, jErr := g.resolveSingleTarget(judgeModel, nodes, reqCtx.settings)
		if jErr != nil {
			if errors.Is(jErr, errDelegateFallback) {
				return nil, errDelegateFallback
			}
		} else {
			jt.executionKey = "__judge__"
			targetByKey["__judge__"] = jt
			judgeTarget = &ComboTarget{
				Provider:     jt.providerID,
				Model:        jt.model,
				ExecutionKey: "__judge__",
			}
		}
	}

	bodyCopy := cloneMap(reqCtx.body)
	bodyCopy["stream"] = false
	reqBytes, err := json.Marshal(bodyCopy)
	if err != nil {
		return nil, &httpDispatchError{statusCode: 400, message: "Invalid request payload"}
	}

	var attemptMu sync.Mutex
	var lastAttempt *upstreamAttempt

	fh := NewFusionHandler(
		fusionConfigFromCombo(reqCtx.combo),
		g.newFusionSingleModelFunc(r, reqCtx, nodes, targetByKey, &attemptMu, &lastAttempt),
		slogFusionLogger{g.logger},
	)

	synthesized, fErr := fh.HandleFusionChat(
		ctx, reqBytes, fusionModels, reqCtx.combo.Name, judgeModel, judgeTarget, nil,
	)
	if fErr != nil {
		if errors.Is(fErr, errDelegateFallback) {
			return nil, errDelegateFallback
		}
		if dErr, ok := errors.AsType[*httpDispatchError](fErr); ok {
			return nil, dErr
		}
		return nil, &httpDispatchError{statusCode: http.StatusBadGateway, message: "Upstream execution failed"}
	}

	var outResp map[string]any
	if err := json.Unmarshal(synthesized, &outResp); err != nil || outResp == nil {
		return nil, &httpDispatchError{statusCode: 502, message: "Invalid synthesized fusion response"}
	}

	attemptMu.Lock()
	capturedAttempt := lastAttempt
	attemptMu.Unlock()

	providerForUsage := "fusion"
	if capturedAttempt != nil {
		providerForUsage = capturedAttempt.target.providerID
	}
	usage := g.usageExtractor.ExtractUsageFromResponse(outResp, providerForUsage)
	if reqCtx.clientFormat == translator.FormatOpenAI {
		outResp = g.sanitizer.SanitizeOpenAIResponse(outResp, sse.SanitizeOptions{})
	}
	encoded, err := json.Marshal(outResp)
	if err != nil {
		return nil, &httpDispatchError{statusCode: 500, message: "Failed to encode fusion response"}
	}

	return &fusionExecutionResult{
		outResp:     outResp,
		encoded:     encoded,
		usage:       usage,
		lastAttempt: capturedAttempt,
	}, nil
}

func (g *Gateway) newFusionSingleModelFunc(
	r *http.Request,
	reqCtx *chatRequestContext,
	nodes []*store.GatewayProviderNode,
	targetByKey map[string]resolvedTarget,
	attemptMu *sync.Mutex,
	lastAttempt **upstreamAttempt,
) HandleSingleModelFunc {
	return func(ctx context.Context, target *ComboTarget, bodyBytes []byte) ([]byte, error) {
		var rt resolvedTarget
		var ok bool
		if target != nil && target.ExecutionKey != "" {
			rt, ok = targetByKey[target.ExecutionKey]
		}
		if !ok && target != nil {
			spec := target.Model
			if target.Provider != "" && target.Provider != "unknown" && !strings.Contains(spec, "/") {
				spec = target.Provider + "/" + spec
			}
			var rErr error
			rt, rErr = g.resolveSingleTarget(spec, nodes, reqCtx.settings)
			if rErr != nil {
				return nil, rErr
			}
			rt.connectionID = target.ConnectionID
		}

		var parsedBody map[string]any
		if err := json.Unmarshal(bodyBytes, &parsedBody); err != nil || parsedBody == nil {
			return nil, errors.New("invalid fusion request body")
		}
		parsedBody["stream"] = false
		parsedBody["model"] = rt.model

		subReqCtx := &chatRequestContext{
			clientFormat:  reqCtx.clientFormat,
			endpointSub:   reqCtx.endpointSub,
			correlationID: reqCtx.correlationID,
			rawBody:       bodyBytes,
			body:          parsedBody,
			modelStr:      rt.providerID + "/" + rt.model,
			stream:        false,
			auth:          reqCtx.auth,
			settings:      reqCtx.settings,
			startTime:     reqCtx.startTime,
		}
		subReq := r.Clone(ctx)
		var attempts int
		attempt, err := g.tryTargetConnections(subReq, subReqCtx, rt, &attempts)
		if err != nil {
			return nil, err
		}
		defer attempt.release()
		defer attempt.resp.Body.Close()

		rawResp, readErr := io.ReadAll(io.LimitReader(attempt.resp.Body, defaultMaxResponseBytes))
		if readErr != nil {
			return nil, readErr
		}

		var parsedResp map[string]any
		if uErr := json.Unmarshal(rawResp, &parsedResp); uErr != nil || parsedResp == nil {
			return nil, errors.New("invalid upstream JSON response")
		}

		// Extract upstream provider usage before format translation so provider-native
		// counters (such as Claude cache_read/cache_creation tokens) are preserved.
		execUsage := g.usageExtractor.ExtractUsageFromResponse(parsedResp, attempt.target.providerID)

		clientResp := parsedResp
		if attempt.target.format != reqCtx.clientFormat {
			clientResp = translateNonStreamResponseWithToolMap(parsedResp, attempt.target.format, reqCtx.clientFormat, attempt.target.model, attempt.toolNameMap)
		}

		g.cooldowns.RecordProviderSuccess(attempt.target.providerID, attempt.conn.ID)
		g.accountFallback.ClearModelLock(attempt.target.providerID, attempt.conn.ID, attempt.target.model)

		// Persist usage for every panel and judge execution here (outer dispatch
		// skips duplicate accounting) so no billed execution is dropped.
		g.recordUsageAsync(subReq, reqCtx, attempt, newCorrelationID(), http.StatusOK, execUsage, 0, "")

		attemptMu.Lock()
		*lastAttempt = &upstreamAttempt{target: attempt.target, conn: attempt.conn}
		attemptMu.Unlock()

		return json.Marshal(clientResp)
	}
}

func (g *Gateway) dispatchFusionNonStream(r *http.Request, reqCtx *chatRequestContext) (*nonStreamDispatchPayload, error) {
	res, err := g.executeFusion(r, reqCtx)
	if err != nil {
		return nil, err
	}

	reqID := newCorrelationID()
	providerName := "fusion"
	modelName := reqCtx.modelStr
	if res.lastAttempt != nil {
		providerName = res.lastAttempt.target.providerID
		modelName = res.lastAttempt.target.model
	}

	hdrs := make(http.Header)
	hdrs.Set("Content-Type", "application/json")
	hdrs.Set(HeaderCache, "MISS")
	hdrs.Set(HeaderProvider, providerName)
	hdrs.Set(HeaderModel, modelName)
	hdrs.Set(HeaderRequestID, reqID)
	hdrs.Set(HeaderLatencyMs, strconv.FormatInt(time.Since(reqCtx.startTime).Milliseconds(), 10))
	if res.usage != nil {
		hdrs.Set(HeaderTokensIn, strconv.FormatInt(int64(intFromAny(res.usage["prompt_tokens"])), 10))
		hdrs.Set(HeaderTokensOut, strconv.FormatInt(int64(intFromAny(res.usage["completion_tokens"])), 10))
	}

	return &nonStreamDispatchPayload{
		statusCode: http.StatusOK,
		headers:    hdrs,
		body:       res.encoded,
	}, nil
}

func (g *Gateway) dispatchFusionStream(w http.ResponseWriter, r *http.Request, reqCtx *chatRequestContext) error {
	res, err := g.executeFusion(r, reqCtx)
	if err != nil {
		return err
	}

	reqID := newCorrelationID()
	rc := http.NewResponseController(w)
	_ = rc.SetWriteDeadline(time.Time{})

	providerName := "fusion"
	modelName := reqCtx.modelStr
	if res.lastAttempt != nil {
		providerName = res.lastAttempt.target.providerID
		modelName = res.lastAttempt.target.model
	}

	h := w.Header()
	h.Set("Content-Type", HeaderContentTypeEventStream)
	h.Set("Cache-Control", HeaderCacheControlNoCache)
	h.Set("Connection", HeaderConnectionKeepAlive)
	h.Set("X-Accel-Buffering", HeaderXAccelBufferingNo)
	h.Set(HeaderCache, "MISS")
	h.Set(HeaderProvider, providerName)
	h.Set(HeaderModel, modelName)
	h.Set(HeaderRequestID, reqID)
	h.Set(HeaderCorrelationID, reqCtx.correlationID)
	h.Set(HeaderLatencyMs, strconv.FormatInt(time.Since(reqCtx.startTime).Milliseconds(), 10))
	g.bifrost.ApplyFallbackHeaders(h, reqCtx.fallbackHeader, reqCtx.fallbackReason)
	w.WriteHeader(http.StatusOK)
	_ = rc.Flush()

	writeEvent := func(evName string, payload any) error {
		b, mErr := json.Marshal(payload)
		if mErr != nil {
			return mErr
		}
		if evName != "" {
			if _, wErr := fmt.Fprintf(w, "event: %s\n", evName); wErr != nil {
				return wErr
			}
		}
		if _, wErr := fmt.Fprintf(w, "data: %s\n\n", b); wErr != nil {
			return wErr
		}
		if fErr := rc.Flush(); fErr != nil && !errors.Is(fErr, http.ErrNotSupported) {
			return fErr
		}
		return nil
	}

	logSSEWriteErr := func(err error) {
		if g.logger != nil {
			g.logger.Warn("gateway: fusion SSE write failed", "error", err, "correlationId", reqCtx.correlationID)
		}
	}

	if reqCtx.clientFormat == translator.FormatClaude {
		msgID, _ := res.outResp["id"].(string)
		if msgID == "" {
			msgID = "msg_" + reqID
		}
		stopReason, _ := res.outResp["stop_reason"].(string)
		if stopReason == "" {
			stopReason = "end_turn"
		}
		usageMap, _ := res.outResp["usage"].(map[string]any)
		inTok := intFromAny(usageMap["input_tokens"])
		outTok := intFromAny(usageMap["output_tokens"])

		if err := writeEvent("message_start", map[string]any{
			"type": "message_start",
			"message": map[string]any{
				"id": msgID, "type": "message", "role": "assistant", "model": modelName,
				"content": []any{}, "stop_reason": nil, "stop_sequence": nil,
				"usage": map[string]any{"input_tokens": inTok, "output_tokens": 0},
			},
		}); err != nil {
			logSSEWriteErr(err)
			return nil
		}
		if blocks, ok := res.outResp["content"].([]any); ok {
			blockIdx := 0
			for _, raw := range blocks {
				bm, _ := raw.(map[string]any)
				if bm == nil {
					continue
				}
				switch bType, _ := bm["type"].(string); bType {
				case "text":
					txt, _ := bm["text"].(string)
					if err := writeEvent("content_block_start", map[string]any{"type": "content_block_start", "index": blockIdx, "content_block": map[string]any{"type": "text", "text": ""}}); err != nil {
						logSSEWriteErr(err)
						return nil
					}
					if err := writeEvent("content_block_delta", map[string]any{"type": "content_block_delta", "index": blockIdx, "delta": map[string]any{"type": "text_delta", "text": txt}}); err != nil {
						logSSEWriteErr(err)
						return nil
					}
					if err := writeEvent("content_block_stop", map[string]any{"type": "content_block_stop", "index": blockIdx}); err != nil {
						logSSEWriteErr(err)
						return nil
					}
					blockIdx++
				case "tool_use":
					toolID, _ := bm["id"].(string)
					toolName, _ := bm["name"].(string)
					inputJSON := "{}"
					if inputVal, hasInput := bm["input"]; hasInput && inputVal != nil {
						if encodedInput, mErr := json.Marshal(inputVal); mErr == nil && len(encodedInput) > 0 {
							inputJSON = string(encodedInput)
						}
					}
					if err := writeEvent("content_block_start", map[string]any{
						"type":  "content_block_start",
						"index": blockIdx,
						"content_block": map[string]any{
							"type":  "tool_use",
							"id":    toolID,
							"name":  toolName,
							"input": map[string]any{},
						},
					}); err != nil {
						logSSEWriteErr(err)
						return nil
					}
					if err := writeEvent("content_block_delta", map[string]any{
						"type":  "content_block_delta",
						"index": blockIdx,
						"delta": map[string]any{
							"type":         "input_json_delta",
							"partial_json": inputJSON,
						},
					}); err != nil {
						logSSEWriteErr(err)
						return nil
					}
					if err := writeEvent("content_block_stop", map[string]any{"type": "content_block_stop", "index": blockIdx}); err != nil {
						logSSEWriteErr(err)
						return nil
					}
					blockIdx++
				}
			}
		}
		if err := writeEvent("message_delta", map[string]any{
			"type":  "message_delta",
			"delta": map[string]any{"stop_reason": stopReason, "stop_sequence": nil},
			"usage": map[string]any{"output_tokens": outTok},
		}); err != nil {
			logSSEWriteErr(err)
			return nil
		}
		if err := writeEvent("message_stop", map[string]any{"type": "message_stop"}); err != nil {
			logSSEWriteErr(err)
			return nil
		}
	} else {
		id, _ := res.outResp["id"].(string)
		if id == "" {
			id = "chatcmpl-" + reqID
		}
		created := time.Now().Unix()
		var contentText string
		var streamToolCalls []map[string]any
		finishReason := "stop"
		if c0 := firstOpenAIChoiceMap(res.outResp["choices"]); c0 != nil {
			if fr, _ := c0["finish_reason"].(string); fr != "" {
				finishReason = fr
			}
			if msg, ok := c0["message"].(map[string]any); ok {
				contentText, _ = msg["content"].(string)
				streamToolCalls = buildStreamToolCalls(msg["tool_calls"])
			}
		}
		delta := map[string]any{"role": "assistant"}
		if contentText != "" || len(streamToolCalls) == 0 {
			delta["content"] = contentText
		}
		if len(streamToolCalls) > 0 {
			delta["tool_calls"] = streamToolCalls
		}
		if err := writeEvent("", map[string]any{
			"id": id, "object": "chat.completion.chunk", "created": created, "model": modelName,
			"choices": []any{map[string]any{"index": 0, "delta": delta, "finish_reason": nil}},
		}); err != nil {
			logSSEWriteErr(err)
			return nil
		}
		if err := writeEvent("", map[string]any{
			"id": id, "object": "chat.completion.chunk", "created": created, "model": modelName,
			"choices": []any{map[string]any{"index": 0, "delta": map[string]any{}, "finish_reason": finishReason}},
			"usage":   res.outResp["usage"],
		}); err != nil {
			logSSEWriteErr(err)
			return nil
		}
		if _, wErr := io.WriteString(w, "data: [DONE]\n\n"); wErr != nil {
			logSSEWriteErr(wErr)
			return nil
		}
		if fErr := rc.Flush(); fErr != nil && !errors.Is(fErr, http.ErrNotSupported) {
			logSSEWriteErr(fErr)
			return nil
		}
	}

	return nil
}

// firstOpenAIChoiceMap reads choices[0] from both raw JSON ([]any) and
// SanitizeOpenAIResponse output ([]map[string]any).
func firstOpenAIChoiceMap(rawChoices any) map[string]any {
	switch choices := rawChoices.(type) {
	case []map[string]any:
		if len(choices) > 0 {
			return choices[0]
		}
	case []any:
		if len(choices) > 0 {
			c0, _ := choices[0].(map[string]any)
			return c0
		}
	}
	return nil
}

func buildStreamToolCalls(rawToolCalls any) []map[string]any {
	var items []map[string]any
	switch tcs := rawToolCalls.(type) {
	case []map[string]any:
		items = tcs
	case []any:
		items = make([]map[string]any, 0, len(tcs))
		for _, raw := range tcs {
			if m, ok := raw.(map[string]any); ok {
				items = append(items, m)
			}
		}
	default:
		return nil
	}
	if len(items) == 0 {
		return nil
	}

	out := make([]map[string]any, 0, len(items))
	for i, tc := range items {
		tcType, _ := tc["type"].(string)
		if tcType == "" {
			tcType = "function"
		}
		fnMap, _ := tc["function"].(map[string]any)
		fnName, _ := fnMap["name"].(string)
		argsStr := ""
		if fnMap != nil {
			switch a := fnMap["arguments"].(type) {
			case string:
				argsStr = a
			case nil:
				argsStr = "{}"
			default:
				if encoded, err := json.Marshal(a); err == nil {
					argsStr = string(encoded)
				}
			}
		}
		out = append(out, map[string]any{
			"index": i,
			"id":    tc["id"],
			"type":  tcType,
			"function": map[string]any{
				"name":      fnName,
				"arguments": argsStr,
			},
		})
	}
	return out
}

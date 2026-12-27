package gateway

import (
	"context"
	"errors"
	"strconv"
	"strings"

	"omniroute/internal/store"
	"omniroute/internal/translator"
)

const maxComboRefDepth = 5

type comboStepResolved struct {
	step     store.GatewayComboStep
	target   resolvedTarget
	modelStr string
}

func (g *Gateway) resolveTargetsForRequest(ctx context.Context, reqCtx *chatRequestContext) ([]resolvedTarget, error) {
	var nodes []*store.GatewayProviderNode
	if g.store != nil {
		nodes, _ = g.store.ListProviderNodes(ctx)
	}

	if reqCtx.combo != nil {
		return g.resolveComboTargetsOrdered(ctx, reqCtx, nodes)
	}

	t, err := g.resolveSingleTarget(reqCtx.modelStr, nodes, reqCtx.settings)
	if err != nil {
		return nil, err
	}
	return []resolvedTarget{t}, nil
}

func (g *Gateway) resolveSingleTarget(
	modelStr string,
	nodes []*store.GatewayProviderNode,
	settings *store.GatewaySettings,
) (resolvedTarget, error) {
	var providerPart, modelName string
	if idx := strings.IndexByte(modelStr, '/'); idx > 0 {
		providerPart = modelStr[:idx]
		modelName = modelStr[idx+1:]
	} else {
		modelName = modelStr
		providerPart = inferBareModelProvider(modelStr)
		if providerPart == "" {
			providerPart = g.lookupBareModelProvider(modelStr, settings)
		}
	}
	if providerPart == "" || modelName == "" {
		return resolvedTarget{}, &httpDispatchError{
			statusCode: 404,
			message:    "Model not found: " + modelStr,
			class:      &ErrorBodyClassification{Type: "invalid_request_error", Code: "model_not_found"},
		}
	}

	// Check custom provider_nodes first (by prefix or ID)
	for _, n := range nodes {
		if n.Prefix == providerPart || n.ID == providerPart {
			if n.Type != "openai-compatible" && n.Type != "anthropic-compatible" {
				return resolvedTarget{}, errDelegateFallback
			}
			targetFormat := translator.FormatOpenAI
			execName := "openai"
			if n.Type == "anthropic-compatible" {
				targetFormat = translator.FormatClaude
				execName = "anthropic"
			} else if n.APIType == "responses" {
				targetFormat = translator.FormatOpenAIResponses
			}
			return resolvedTarget{
				providerID: n.ID,
				model:      modelName,
				node:       n,
				execName:   execName,
				format:     targetFormat,
			}, nil
		}
	}

	canonical := g.resolveCanonicalProvider(providerPart)
	if !g.isBucketAProvider(canonical) {
		return resolvedTarget{}, errDelegateFallback
	}
	entry, hasReg := g.getRegistryEntry(canonical)
	targetFormat := entry.Format
	if targetFormat == "" {
		targetFormat = translator.FormatOpenAI
	}
	for _, m := range entry.Models {
		if m.ID == modelName && m.TargetFormat != "" {
			targetFormat = m.TargetFormat
			break
		}
	}
	return resolvedTarget{
		providerID: canonical,
		model:      modelName,
		regEntry:   entry,
		hasReg:     hasReg,
		execName:   canonical,
		format:     targetFormat,
	}, nil
}

func inferBareModelProvider(model string) string {
	lower := strings.ToLower(model)
	switch {
	case strings.HasPrefix(lower, "claude-"):
		return "claude"
	case strings.HasPrefix(lower, "gpt-"), strings.HasPrefix(lower, "o1-"),
		strings.HasPrefix(lower, "o3-"), strings.HasPrefix(lower, "o4-"):
		return "openai"
	case strings.HasPrefix(lower, "gemini-"):
		return "gemini"
	default:
		return ""
	}
}

func (g *Gateway) resolveComboTargetsOrdered(
	ctx context.Context,
	reqCtx *chatRequestContext,
	nodes []*store.GatewayProviderNode,
) ([]resolvedTarget, error) {
	if len(reqCtx.combo.Models) == 0 {
		return nil, &httpDispatchError{statusCode: 400, message: "Combo has no targets"}
	}

	visited := map[string]bool{strings.ToLower(reqCtx.combo.Name): true}
	steps, err := g.expandComboSteps(ctx, reqCtx.combo, nodes, reqCtx.settings, visited, 0, 0, "", nil)
	if err != nil {
		return nil, err
	}
	if len(steps) == 0 {
		return nil, &httpDispatchError{statusCode: 503, message: "No routable targets in combo"}
	}

	comboTargets, byKey := g.buildComboTargets(steps)
	strategy := NormalizeRoutingStrategy(reqCtx.combo.Strategy)
	router := g.getComboRouter(reqCtx.combo.Name, strategy)
	ordered := router.OrderTargets(strategy, comboTargets)

	out := make([]resolvedTarget, 0, len(ordered))
	for _, ct := range ordered {
		if rt, ok := byKey[ct.ExecutionKey]; ok {
			out = append(out, rt)
		}
	}
	if len(out) == 0 {
		return nil, &httpDispatchError{statusCode: 503, message: "No routable targets in combo"}
	}
	return out, nil
}

func (g *Gateway) expandComboSteps(
	ctx context.Context,
	combo *store.GatewayCombo,
	nodes []*store.GatewayProviderNode,
	settings *store.GatewaySettings,
	visited map[string]bool,
	depth int,
	inheritedWeight float64,
	inheritedConnID string,
	inheritedAllowedConns []string,
) ([]comboStepResolved, error) {
	if combo == nil {
		return nil, nil
	}
	var out []comboStepResolved
	for _, step := range combo.Models {
		weight := step.Weight
		if weight <= 0 && inheritedWeight > 0 {
			weight = inheritedWeight
		}
		connID := step.ConnectionID
		if connID == "" {
			connID = inheritedConnID
		}
		allowedConns := step.AllowedConnectionIDs
		if len(allowedConns) == 0 {
			allowedConns = inheritedAllowedConns
		}

		if step.Kind == "combo-ref" || (step.ComboName != "" && step.Model == "") {
			if depth >= maxComboRefDepth || g.store == nil || step.ComboName == "" {
				continue
			}
			key := strings.ToLower(step.ComboName)
			if visited[key] {
				continue
			}
			nested, err := g.store.GetComboByName(ctx, step.ComboName)
			if err != nil || nested == nil || !nested.Enabled {
				continue
			}
			visited[key] = true
			nestedSteps, err := g.expandComboSteps(ctx, nested, nodes, settings, visited, depth+1, weight, connID, allowedConns)
			delete(visited, key)
			if err != nil {
				return nil, err
			}
			out = append(out, nestedSteps...)
			continue
		}

		stepModel := step.Model
		if step.ProviderID != "" && stepModel != "" && !strings.Contains(stepModel, "/") {
			stepModel = step.ProviderID + "/" + stepModel
		}
		if stepModel == "" {
			continue
		}

		t, err := g.resolveSingleTarget(stepModel, nodes, settings)
		if err != nil {
			if errors.Is(err, errDelegateFallback) {
				return nil, errDelegateFallback
			}
			continue
		}
		t.connectionID = connID
		t.allowedConnectionIDs = allowedConns
		t.weight = weight
		if t.weight <= 0 {
			t.weight = 1.0
		}

		stepCopy := step
		stepCopy.Weight = t.weight
		stepCopy.ConnectionID = connID
		stepCopy.AllowedConnectionIDs = allowedConns

		out = append(out, comboStepResolved{
			step:     stepCopy,
			target:   t,
			modelStr: stepModel,
		})
	}
	return out, nil
}

func (g *Gateway) buildComboTargets(steps []comboStepResolved) ([]ComboTarget, map[string]resolvedTarget) {
	comboTargets := make([]ComboTarget, 0, len(steps))
	byKey := make(map[string]resolvedTarget, len(steps))

	for i, item := range steps {
		execKey := strconv.Itoa(i)
		rt := item.target
		rt.executionKey = execKey

		priority := len(steps) - i
		if item.step.Raw != nil {
			if p, ok := floatFromAny(item.step.Raw["priority"]); ok {
				priority = int(p)
			}
		}
		rt.priority = priority

		cbState := "CLOSED"
		if g.circuitBreakers != nil {
			if cb := g.circuitBreakers.Get("provider:" + rt.providerID); cb != nil {
				cbState = string(cb.GetStatus().State)
			}
		}

		ct := ComboTarget{
			Provider:            rt.providerID,
			Model:               rt.model,
			ConnectionID:        rt.connectionID,
			Weight:              rt.weight,
			Priority:            priority,
			ExecutionKey:        execKey,
			CircuitBreakerState: cbState,
		}
		applyComboStepMetadata(&ct, item.step.Raw)

		comboTargets = append(comboTargets, ct)
		byKey[execKey] = rt
	}
	return comboTargets, byKey
}

func applyComboStepMetadata(ct *ComboTarget, raw map[string]any) {
	if raw == nil {
		return
	}
	if v, ok := floatFromAny(raw["costPer1MTokens"]); ok {
		ct.CostPer1MTokens = v
	}
	if v, ok := floatFromAny(raw["p95LatencyMs"]); ok {
		ct.P95LatencyMs = int64(v)
	}
	if v, ok := floatFromAny(raw["errorRate"]); ok {
		ct.ErrorRate = v
	}
	if v, ok := floatFromAny(raw["quotaRemaining"]); ok {
		ct.QuotaRemaining = v
	}
	if v, ok := floatFromAny(raw["quotaTotal"]); ok {
		ct.QuotaTotal = v
	}
	if v, ok := raw["accountTier"].(string); ok {
		ct.AccountTier = v
	}
	if v, ok := floatFromAny(raw["contextAffinity"]); ok {
		ct.ContextAffinity = v
	}
	if v, ok := floatFromAny(raw["cacheAffinity"]); ok {
		ct.CacheAffinity = v
	}
	if v, ok := floatFromAny(raw["quality"]); ok {
		ct.Quality = v
	}
}

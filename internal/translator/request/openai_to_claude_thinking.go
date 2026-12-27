package request

import (
	"fmt"
	"maps"
	"math"
	"regexp"
	"strconv"
	"strings"
)

const (
	adaptiveDowngradeBudget = 1024
	minClaudeThinkingBudget = 1024
	minClaudeResponseRoom   = 1024
)

var (
	claudeModelPattern         = regexp.MustCompile(`(?:^|[/._-])claude(?:[._-]|$)`)
	claudeFamilyVersionPattern = regexp.MustCompile(`^claude[._-]([a-z]+)(?:[._-](\d{1,2})(?:[._-](\d{1,2}))?)?(?:[._-]|$)`)
	claudeLegacyIDPattern      = regexp.MustCompile(`^claude[._-]\d`)

	claudeMaxEffortMinVersion = map[string]int{
		"fable":  0,
		"mythos": 0,
		"opus":   406,
		"sonnet": 406,
		"haiku":  505,
	}
	claudeXHighEffortMinVersion = map[string]int{
		"fable":  0,
		"mythos": 0,
		"opus":   407,
		"sonnet": 500,
		"haiku":  505,
	}

	claudeAdaptiveEffortLevels = map[string]bool{
		"low":    true,
		"medium": true,
		"high":   true,
		"xhigh":  true,
		"max":    true,
	}
	claudeEffortBudgets = map[string]int{
		"low":    1024,
		"medium": 10240,
		"high":   131072,
		"max":    131072,
	}

	// Mirrors open-sse/config/constants.ts PROVIDER_MAX_TOKENS.
	providerMaxTokens = map[string]int{
		"groq":      16384,
		"openai":    16384,
		"anthropic": 65536,
		"gemini":    65536,
		"sensenova": 65536,
	}
)

type claudeModelSpec struct {
	maxOutputTokens       int
	defaultThinkingBudget int
	adaptiveThinkingOnly  bool
	aliases               []string
}

// Mirrors the Claude entries in src/shared/constants/modelSpecs.ts.
var claudeModelSpecs = map[string]claudeModelSpec{
	"claude-opus-4-5": {
		maxOutputTokens:       32768,
		defaultThinkingBudget: 10000,
	},
	"claude-opus-4-5-20251101": {
		maxOutputTokens:       64000,
		defaultThinkingBudget: 10000,
	},
	"claude-sonnet-4-5": {
		maxOutputTokens: 64000,
		aliases:         []string{"claude-sonnet-4-5-20250929", "claude-sonnet-4.5"},
	},
	"claude-sonnet-4-6": {
		maxOutputTokens: 64000,
		aliases:         []string{"claude-sonnet-4.6"},
	},
	"claude-haiku-4-5-20251001": {
		maxOutputTokens: 64000,
		aliases:         []string{"claude-haiku-4.5"},
	},
	"claude-opus-4-6": {
		maxOutputTokens:       128000,
		defaultThinkingBudget: 32000,
		aliases:               []string{"claude-opus-4.6"},
	},
	"claude-opus-4-7": {
		maxOutputTokens:       128000,
		defaultThinkingBudget: 32000,
		adaptiveThinkingOnly:  true,
		aliases:               []string{"claude-opus-4.7"},
	},
	"claude-opus-4-8": {
		maxOutputTokens:       128000,
		defaultThinkingBudget: 32000,
		adaptiveThinkingOnly:  true,
		aliases:               []string{"claude-opus-4.8", "claude-opus-4.8-fast"},
	},
	"claude-opus-5": {
		maxOutputTokens:       128000,
		defaultThinkingBudget: 32000,
		adaptiveThinkingOnly:  true,
	},
	"claude-opus-5-5": {
		maxOutputTokens:       128000,
		defaultThinkingBudget: 32000,
		adaptiveThinkingOnly:  true,
		aliases:               []string{"claude-opus-5.5"},
	},
	"claude-sonnet-5": {
		maxOutputTokens:       128000,
		defaultThinkingBudget: 32000,
		adaptiveThinkingOnly:  true,
	},
	"claude-sonnet-5-5": {
		maxOutputTokens:       128000,
		defaultThinkingBudget: 32000,
		adaptiveThinkingOnly:  true,
	},
	"claude-haiku-5-5": {
		maxOutputTokens:      128000,
		adaptiveThinkingOnly: true,
		aliases:              []string{"claude-haiku-5.5"},
	},
	"claude-fable-5": {
		maxOutputTokens:       128000,
		defaultThinkingBudget: 32000,
		adaptiveThinkingOnly:  true,
	},
	"claude-fable-5-1": {
		maxOutputTokens:       128000,
		defaultThinkingBudget: 32000,
		adaptiveThinkingOnly:  true,
	},
	"claude-fable-5-2": {
		maxOutputTokens:       128000,
		defaultThinkingBudget: 32000,
		adaptiveThinkingOnly:  true,
	},
}

// Longest-first order so e.g. claude-opus-5-5 matches before claude-opus-5.
var claudeModelSpecPrefixOrder = []string{
	"claude-haiku-4-5-20251001",
	"claude-opus-4-5-20251101",
	"claude-sonnet-4-5",
	"claude-sonnet-4-6",
	"claude-sonnet-5-5",
	"claude-fable-5-1",
	"claude-fable-5-2",
	"claude-haiku-5-5",
	"claude-opus-4-5",
	"claude-opus-4-6",
	"claude-opus-4-7",
	"claude-opus-4-8",
	"claude-opus-5-5",
	"claude-sonnet-5",
	"claude-fable-5",
	"claude-opus-5",
}

type claudeThinkingConfig struct {
	thinking map[string]any
	effort   string
}

type claudeFamilyVersion struct {
	family     string
	version    int
	hasVersion bool
}

func lookupClaudeModelSpec(modelID string) (claudeModelSpec, bool) {
	if modelID == "" {
		return claudeModelSpec{}, false
	}
	if spec, ok := claudeModelSpecs[modelID]; ok {
		return spec, true
	}
	if slash := strings.IndexByte(modelID, '/'); slash > 0 && slash < len(modelID)-1 {
		if spec, ok := lookupClaudeModelSpec(modelID[slash+1:]); ok {
			return spec, true
		}
	}

	lower := strings.ToLower(modelID)
	// Strip Bedrock region/provider wrappers (e.g. us.anthropic.claude-opus-4-7-v1:0).
	for _, prefix := range []string{"bedrock/anthropic.", "global.anthropic.", "us.anthropic.", "eu.anthropic.", "anthropic."} {
		if strings.HasPrefix(lower, prefix) {
			lower = strings.TrimPrefix(lower, prefix)
			break
		}
	}
	if spec, ok := claudeModelSpecs[lower]; ok {
		return spec, true
	}
	for _, spec := range claudeModelSpecs {
		for _, alias := range spec.aliases {
			if lower == alias {
				return spec, true
			}
		}
	}
	for _, key := range claudeModelSpecPrefixOrder {
		if strings.HasPrefix(lower, key) {
			return claudeModelSpecs[key], true
		}
	}
	return claudeModelSpec{}, false
}

func isClaudeAdaptiveThinkingOnly(modelID string) bool {
	spec, ok := lookupClaudeModelSpec(modelID)
	return ok && spec.adaptiveThinkingOnly
}

func getClaudeDefaultThinkingBudget(modelID string) int {
	spec, ok := lookupClaudeModelSpec(modelID)
	if !ok {
		return 0
	}
	return spec.defaultThinkingBudget
}

func parseClaudeFamilyVersion(modelID string) (fv claudeFamilyVersion, isLegacy bool, isClaude bool) {
	normalized := strings.ToLower(modelID)
	loc := claudeModelPattern.FindStringIndex(normalized)
	if loc == nil {
		return claudeFamilyVersion{}, false, false
	}
	scoped := strings.TrimLeft(normalized[loc[0]:], "/._-")
	if claudeLegacyIDPattern.MatchString(scoped) {
		return claudeFamilyVersion{}, true, true
	}
	match := claudeFamilyVersionPattern.FindStringSubmatch(scoped)
	if match == nil {
		return claudeFamilyVersion{}, false, true
	}
	fv.family = match[1]
	if match[2] != "" {
		major, _ := strconv.Atoi(match[2])
		minor := 0
		if match[3] != "" {
			minor, _ = strconv.Atoi(match[3])
		}
		fv.version = major*100 + minor
		fv.hasVersion = true
	}
	return fv, false, true
}

func meetsClaudeMinVersion(fv claudeFamilyVersion, minVersions map[string]int) bool {
	minVersion, ok := minVersions[fv.family]
	if !ok || !fv.hasVersion {
		return true
	}
	return fv.version >= minVersion
}

func supportsClaudeMaxEffort(modelID string) bool {
	if modelID == "" {
		return false
	}
	fv, isLegacy, isClaude := parseClaudeFamilyVersion(modelID)
	if !isClaude || isLegacy {
		return false
	}
	return meetsClaudeMinVersion(fv, claudeMaxEffortMinVersion)
}

func supportsClaudeXHighEffort(modelID string) bool {
	fv, isLegacy, isClaude := parseClaudeFamilyVersion(modelID)
	if !isClaude || isLegacy {
		return true
	}
	return meetsClaudeMinVersion(fv, claudeXHighEffortMinVersion)
}

func supportedClaudeEffort(requestedEffort, model string) string {
	if requestedEffort == "max" && !supportsClaudeMaxEffort(model) {
		return "high"
	}
	if requestedEffort == "xhigh" && !supportsClaudeXHighEffort(model) {
		return "high"
	}
	return requestedEffort
}

func positiveFiniteInt(v any) int {
	switch n := v.(type) {
	case int:
		if n > 0 {
			return n
		}
	case int64:
		if n > 0 {
			return int(n)
		}
	case float64:
		if !math.IsNaN(n) && !math.IsInf(n, 0) && n > 0 {
			return int(n)
		}
	case float32:
		if !math.IsNaN(float64(n)) && !math.IsInf(float64(n), 0) && n > 0 {
			return int(n)
		}
	}
	return 0
}

func explicitClaudeThinkingConfig(thinking map[string]any, model string) claudeThinkingConfig {
	thinkingType := "enabled"
	if t, ok := thinking["type"].(string); ok && t != "" {
		thinkingType = t
	}
	if thinkingType == "adaptive" && !isClaudeAdaptiveThinkingOnly(model) {
		safeBudget := positiveFiniteInt(thinking["budget_tokens"])
		if safeBudget <= 0 {
			safeBudget = getClaudeDefaultThinkingBudget(model)
		}
		if safeBudget <= 0 {
			safeBudget = adaptiveDowngradeBudget
		}
		return claudeThinkingConfig{
			thinking: map[string]any{
				"type":          "enabled",
				"budget_tokens": safeBudget,
			},
		}
	}

	out := map[string]any{"type": thinkingType}
	callerBudget := positiveFiniteInt(thinking["budget_tokens"])
	if thinkingType == "enabled" && callerBudget <= 0 {
		budget := getClaudeDefaultThinkingBudget(model)
		if budget <= 0 {
			budget = adaptiveDowngradeBudget
		}
		out["budget_tokens"] = budget
	} else if callerBudget > 0 {
		out["budget_tokens"] = callerBudget
	}
	if maxTok := positiveFiniteInt(thinking["max_tokens"]); maxTok > 0 {
		out["max_tokens"] = maxTok
	}
	return claudeThinkingConfig{thinking: out}
}

func effortClaudeThinkingConfig(requestedEffort, model string) claudeThinkingConfig {
	normalizedEffort := strings.ToLower(strings.TrimSpace(requestedEffort))
	if normalizedEffort == "none" || normalizedEffort == "off" {
		return claudeThinkingConfig{
			thinking: map[string]any{"type": "disabled"},
		}
	}
	effort := supportedClaudeEffort(normalizedEffort, model)
	if isClaudeAdaptiveThinkingOnly(model) {
		if claudeAdaptiveEffortLevels[effort] {
			return claudeThinkingConfig{
				thinking: map[string]any{"type": "adaptive"},
				effort:   effort,
			}
		}
		return claudeThinkingConfig{}
	}
	if effort == "max" || effort == "xhigh" {
		return claudeThinkingConfig{
			thinking: map[string]any{"type": "adaptive"},
			effort:   effort,
		}
	}
	if budget, ok := claudeEffortBudgets[effort]; ok && budget > 0 {
		return claudeThinkingConfig{
			thinking: map[string]any{
				"type":          "enabled",
				"budget_tokens": budget,
			},
		}
	}
	return claudeThinkingConfig{}
}

func claudeThinkingFromOpenAIRequest(body map[string]any, model string) claudeThinkingConfig {
	if body == nil {
		return claudeThinkingConfig{}
	}
	if thinking, ok := body["thinking"].(map[string]any); ok && thinking != nil {
		return explicitClaudeThinkingConfig(thinking, model)
	}
	if re, ok := body["reasoning_effort"]; ok && re != nil {
		effort := strings.ToLower(strings.TrimSpace(fmt.Sprint(re)))
		if effort != "" {
			return effortClaudeThinkingConfig(effort, model)
		}
	}
	return claudeThinkingConfig{}
}

func applyKimiCodingThinking(result map[string]any, body map[string]any) {
	if body == nil {
		return
	}
	thinking, hasThinkingObj := body["thinking"].(map[string]any)
	reVal, hasRE := body["reasoning_effort"]
	if (!hasThinkingObj || thinking == nil) && (!hasRE || reVal == nil || reVal == "") {
		return
	}

	requestedEffort := "on"
	if hasRE && reVal != nil && reVal != "" {
		requestedEffort = strings.ToLower(fmt.Sprint(reVal))
	} else if hasThinkingObj && thinking["effort"] != nil && thinking["effort"] != "" {
		requestedEffort = strings.ToLower(fmt.Sprint(thinking["effort"]))
	}

	disabled := (hasThinkingObj && thinking["type"] == "disabled") || requestedEffort == "off" || requestedEffort == "none"
	if disabled {
		result["thinking"] = map[string]any{"type": "disabled"}
		return
	}
	result["thinking"] = map[string]any{"type": "enabled"}
	if requestedEffort != "on" && requestedEffort != "auto" {
		outputConfig := map[string]any{}
		if existing, ok := result["output_config"].(map[string]any); ok && existing != nil {
			maps.Copy(outputConfig, existing)
		}
		outputConfig["effort"] = requestedEffort
		result["output_config"] = outputConfig
	}
}

func declaresNamedOpenAITool(tools any) bool {
	arr, ok := tools.([]any)
	if !ok {
		return false
	}
	for _, tool := range arr {
		toolMap, ok := tool.(map[string]any)
		if !ok {
			continue
		}
		unwrapped := unwrapOpenAIToolDefinition(toolMap)
		if name, ok := unwrapped["name"].(string); ok && strings.TrimSpace(name) != "" {
			return true
		}
	}
	return false
}

func safeClaudeMaxOutputTokensCap(model, provider string) int {
	capVal := 0
	if spec, ok := lookupClaudeModelSpec(model); ok && spec.maxOutputTokens > 0 {
		capVal = spec.maxOutputTokens
	}
	if provider != "" {
		if provCap, ok := providerMaxTokens[provider]; ok {
			if capVal == 0 || provCap < capVal {
				capVal = provCap
			}
		}
	}
	return capVal
}

func fitThinkingToMaxTokens(
	model string,
	callerMaxTokens int,
	thinking map[string]any,
	provider string,
) (int, map[string]any) {
	modelCap := safeClaudeMaxOutputTokensCap(model, provider)
	return fitThinkingToMaxTokensWithCap(callerMaxTokens, thinking, modelCap)
}

func fitThinkingToMaxTokensWithCap(
	callerMaxTokens int,
	thinking map[string]any,
	modelCap int,
) (int, map[string]any) {
	clampedCaller := max(callerMaxTokens, 1)
	if modelCap > 0 && clampedCaller > modelCap {
		clampedCaller = modelCap
	}

	requestedBudget := 0
	if thinking != nil {
		requestedBudget = positiveFiniteInt(thinking["budget_tokens"])
	}
	if thinking == nil || requestedBudget <= 0 {
		return clampedCaller, thinking
	}

	responseRoom := max(callerMaxTokens, minClaudeResponseRoom)
	target := responseRoom + requestedBudget
	if modelCap > 0 && target > modelCap {
		target = modelCap
	}
	fittedBudget := target - responseRoom

	if fittedBudget < minClaudeThinkingBudget && responseRoom > minClaudeResponseRoom {
		recovered := target - minClaudeResponseRoom
		if requestedBudget < recovered {
			recovered = requestedBudget
		}
		fittedBudget = recovered
	}

	if fittedBudget < minClaudeThinkingBudget {
		return clampedCaller, nil
	}

	adjusted := make(map[string]any, len(thinking))
	maps.Copy(adjusted, thinking)
	if fittedBudget < requestedBudget {
		adjusted["budget_tokens"] = fittedBudget
	}
	return target, adjusted
}

func applyCopilotSummarizedThinkingDisplay(thinking, body map[string]any) map[string]any {
	if thinking == nil || body == nil || body[copilotReasoningSummaryMarker] != "summarized" || thinking["type"] == "disabled" {
		return thinking
	}
	out := make(map[string]any, len(thinking)+1)
	maps.Copy(out, thinking)
	out["display"] = "summarized"
	return out
}

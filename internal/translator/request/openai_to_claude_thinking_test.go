package request

import (
	"testing"
)

func TestOpenAIToClaudeThinking_ExplicitAndEffort(t *testing.T) {
	baseMsgs := []any{
		map[string]any{"role": "user", "content": "think carefully"},
	}

	t.Run("explicit enabled with budget fits under model cap and strips temperature", func(t *testing.T) {
		res, err := openaiToClaudeRequest("claude-sonnet-4-5", map[string]any{
			"messages":    baseMsgs,
			"max_tokens":  float64(4000),
			"temperature": float64(0.7),
			"thinking":    map[string]any{"type": "enabled", "budget_tokens": float64(2048)},
		}, false, map[string]any{"_provider": "anthropic"})
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		thinking, ok := res["thinking"].(map[string]any)
		if !ok {
			t.Fatalf("expected thinking map, got %#v", res["thinking"])
		}
		if thinking["type"] != "enabled" || thinking["budget_tokens"] != 2048 {
			t.Fatalf("unexpected thinking: %#v", thinking)
		}
		if res["max_tokens"] != 6048 {
			t.Fatalf("max_tokens = %#v, want 6048", res["max_tokens"])
		}
		if _, hasTemp := res["temperature"]; hasTemp {
			t.Fatalf("expected temperature to be stripped when thinking is enabled, got %#v", res["temperature"])
		}
	})

	t.Run("explicit enabled without budget gets model default or 1024 fallback", func(t *testing.T) {
		res, err := openaiToClaudeRequest("claude-opus-4-5", map[string]any{
			"messages":   baseMsgs,
			"max_tokens": float64(4000),
			"thinking":   map[string]any{"type": "enabled"},
		}, false, nil)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		thinking, ok := res["thinking"].(map[string]any)
		if !ok {
			t.Fatalf("expected thinking map, got %#v", res["thinking"])
		}
		if thinking["type"] != "enabled" || thinking["budget_tokens"] != 10000 {
			t.Fatalf("unexpected thinking: %#v", thinking)
		}
		if res["max_tokens"] != 14000 {
			t.Fatalf("max_tokens = %#v, want 14000", res["max_tokens"])
		}

		resFallback, err := openaiToClaudeRequest("claude-haiku-4-5-20251001", map[string]any{
			"messages":   baseMsgs,
			"max_tokens": float64(2000),
			"thinking":   map[string]any{"type": "enabled"},
		}, false, nil)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		thinkingFallback, ok := resFallback["thinking"].(map[string]any)
		if !ok || thinkingFallback["budget_tokens"] != 1024 {
			t.Fatalf("expected fallback budget 1024, got %#v", resFallback["thinking"])
		}
	})

	t.Run("explicit adaptive downgraded on manual-only model and preserved on adaptive-only model", func(t *testing.T) {
		resManual, err := openaiToClaudeRequest("claude-sonnet-4-5", map[string]any{
			"messages":   baseMsgs,
			"max_tokens": float64(2000),
			"thinking":   map[string]any{"type": "adaptive"},
		}, false, nil)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		tm, ok := resManual["thinking"].(map[string]any)
		if !ok || tm["type"] != "enabled" || tm["budget_tokens"] != 1024 {
			t.Fatalf("expected adaptive downgrade to enabled/1024, got %#v", resManual["thinking"])
		}

		resAdaptive, err := openaiToClaudeRequest("claude-opus-4-7", map[string]any{
			"messages":   baseMsgs,
			"max_tokens": float64(2000),
			"thinking":   map[string]any{"type": "adaptive"},
		}, false, nil)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		ta, ok := resAdaptive["thinking"].(map[string]any)
		if !ok || ta["type"] != "adaptive" {
			t.Fatalf("expected adaptive preserved, got %#v", resAdaptive["thinking"])
		}
		if _, hasBudget := ta["budget_tokens"]; hasBudget {
			t.Fatalf("adaptive thinking must not carry budget_tokens: %#v", ta)
		}
	})

	t.Run("explicit disabled preserves temperature", func(t *testing.T) {
		res, err := openaiToClaudeRequest("claude-sonnet-4-5", map[string]any{
			"messages":    baseMsgs,
			"max_tokens":  float64(1000),
			"temperature": float64(0.5),
			"thinking":    map[string]any{"type": "disabled"},
		}, false, map[string]any{"_provider": "anthropic"})
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		thinking, ok := res["thinking"].(map[string]any)
		if !ok || thinking["type"] != "disabled" {
			t.Fatalf("expected disabled thinking, got %#v", res["thinking"])
		}
		if res["temperature"] != float64(0.5) {
			t.Fatalf("expected temperature 0.5 preserved, got %#v", res["temperature"])
		}
	})

	t.Run("reasoning_effort worked example on claude-opus-4-6 fits to 128000/96000", func(t *testing.T) {
		res, err := openaiToClaudeRequest("claude-opus-4-6", map[string]any{
			"messages":         baseMsgs,
			"max_tokens":       float64(32000),
			"reasoning_effort": "high",
		}, false, nil)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		thinking, ok := res["thinking"].(map[string]any)
		if !ok || thinking["type"] != "enabled" || thinking["budget_tokens"] != 96000 {
			t.Fatalf("unexpected thinking: %#v", res["thinking"])
		}
		if res["max_tokens"] != 128000 {
			t.Fatalf("max_tokens = %#v, want 128000", res["max_tokens"])
		}
	})

	t.Run("reasoning_effort provider cap squeezes budget on anthropic", func(t *testing.T) {
		res, err := openaiToClaudeRequest("claude-opus-4-6", map[string]any{
			"messages":         baseMsgs,
			"max_tokens":       float64(32000),
			"reasoning_effort": "high",
		}, false, map[string]any{"_provider": "anthropic"})
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		thinking, ok := res["thinking"].(map[string]any)
		if !ok || thinking["type"] != "enabled" || thinking["budget_tokens"] != 33536 {
			t.Fatalf("unexpected thinking: %#v", res["thinking"])
		}
		if res["max_tokens"] != 65536 {
			t.Fatalf("max_tokens = %#v, want 65536", res["max_tokens"])
		}
	})

	t.Run("reasoning_effort max/xhigh gating and adaptive-only effort mapping", func(t *testing.T) {
		res45, err := openaiToClaudeRequest("claude-sonnet-4-5", map[string]any{
			"messages":         baseMsgs,
			"max_tokens":       float64(4000),
			"reasoning_effort": "max",
		}, false, nil)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		t45, ok := res45["thinking"].(map[string]any)
		if !ok || t45["type"] != "enabled" || t45["budget_tokens"] != 60000 {
			t.Fatalf("expected sonnet-4-5 max lowered to high and fitted to 60000, got %#v (max_tokens=%#v)", res45["thinking"], res45["max_tokens"])
		}

		res46Max, err := openaiToClaudeRequest("claude-opus-4-6", map[string]any{
			"messages":         baseMsgs,
			"max_tokens":       float64(4000),
			"reasoning_effort": "max",
		}, false, nil)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		t46Max, ok := res46Max["thinking"].(map[string]any)
		oc46Max, okOC := res46Max["output_config"].(map[string]any)
		if !ok || t46Max["type"] != "adaptive" || !okOC || oc46Max["effort"] != "max" {
			t.Fatalf("expected opus-4-6 max adaptive+effort=max, got thinking=%#v output_config=%#v", res46Max["thinking"], res46Max["output_config"])
		}

		res46XHigh, err := openaiToClaudeRequest("claude-opus-4-6", map[string]any{
			"messages":         baseMsgs,
			"max_tokens":       float64(32000),
			"reasoning_effort": "xhigh",
		}, false, nil)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		t46XHigh, ok := res46XHigh["thinking"].(map[string]any)
		if !ok || t46XHigh["type"] != "enabled" || t46XHigh["budget_tokens"] != 96000 {
			t.Fatalf("expected opus-4-6 xhigh lowered to high enabled/96000, got %#v", res46XHigh["thinking"])
		}

		res47XHigh, err := openaiToClaudeRequest("claude-opus-4-7", map[string]any{
			"messages":         baseMsgs,
			"max_tokens":       float64(4000),
			"reasoning_effort": "xhigh",
			"temperature":      float64(0.3),
		}, false, map[string]any{"_provider": "anthropic"})
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		t47, ok := res47XHigh["thinking"].(map[string]any)
		oc47, okOC := res47XHigh["output_config"].(map[string]any)
		if !ok || t47["type"] != "adaptive" || !okOC || oc47["effort"] != "xhigh" {
			t.Fatalf("expected opus-4-7 xhigh adaptive+effort=xhigh, got thinking=%#v output_config=%#v", res47XHigh["thinking"], res47XHigh["output_config"])
		}
		if _, hasTemp := res47XHigh["temperature"]; hasTemp {
			t.Fatalf("expected temperature stripped on adaptive thinking")
		}

		res47Unknown, err := openaiToClaudeRequest("claude-opus-4-7", map[string]any{
			"messages":         baseMsgs,
			"max_tokens":       float64(4000),
			"reasoning_effort": "bogus",
		}, false, nil)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		if _, hasThinking := res47Unknown["thinking"]; hasThinking {
			t.Fatalf("expected unknown effort to leave thinking unset, got %#v", res47Unknown["thinking"])
		}
	})

	t.Run("explicit thinking wins over reasoning_effort", func(t *testing.T) {
		res, err := openaiToClaudeRequest("claude-sonnet-4-5", map[string]any{
			"messages":         baseMsgs,
			"max_tokens":       float64(4000),
			"thinking":         map[string]any{"type": "enabled", "budget_tokens": float64(2048)},
			"reasoning_effort": "high",
		}, false, nil)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		thinking, ok := res["thinking"].(map[string]any)
		if !ok || thinking["type"] != "enabled" || thinking["budget_tokens"] != 2048 {
			t.Fatalf("expected explicit thinking 2048 to win, got %#v", res["thinking"])
		}
	})

	t.Run("forced tool_choice deletes thinking only when named tool declared and not kimi", func(t *testing.T) {
		tools := []any{
			map[string]any{
				"type": "function",
				"function": map[string]any{
					"name":       "lookup",
					"parameters": map[string]any{"type": "object", "properties": map[string]any{}},
				},
			},
		}

		resForced, err := openaiToClaudeRequest("claude-sonnet-4-5", map[string]any{
			"messages":    baseMsgs,
			"max_tokens":  float64(4000),
			"thinking":    map[string]any{"type": "enabled", "budget_tokens": float64(2048)},
			"tools":       tools,
			"tool_choice": "required",
		}, false, nil)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		if _, hasThinking := resForced["thinking"]; hasThinking {
			t.Fatalf("expected forced tool_choice to delete thinking, got %#v", resForced["thinking"])
		}

		resNoTools, err := openaiToClaudeRequest("claude-sonnet-4-5", map[string]any{
			"messages":    baseMsgs,
			"max_tokens":  float64(4000),
			"thinking":    map[string]any{"type": "enabled", "budget_tokens": float64(2048)},
			"tool_choice": "required",
		}, false, nil)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		if _, hasThinking := resNoTools["thinking"]; !hasThinking {
			t.Fatalf("expected thinking preserved when no named tool is declared")
		}

		resAuto, err := openaiToClaudeRequest("claude-sonnet-4-5", map[string]any{
			"messages":    baseMsgs,
			"max_tokens":  float64(4000),
			"thinking":    map[string]any{"type": "enabled", "budget_tokens": float64(2048)},
			"tools":       tools,
			"tool_choice": "auto",
		}, false, nil)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		if _, hasThinking := resAuto["thinking"]; !hasThinking {
			t.Fatalf("expected thinking preserved for tool_choice=auto")
		}

		resKimi, err := openaiToClaudeRequest("kimi-for-coding", map[string]any{
			"messages":         baseMsgs,
			"max_tokens":       float64(4000),
			"reasoning_effort": "high",
			"tools":            tools,
			"tool_choice":      "required",
		}, false, map[string]any{"_provider": "kimi-coding"})
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		tk, ok := resKimi["thinking"].(map[string]any)
		ock, okOC := resKimi["output_config"].(map[string]any)
		if !ok || tk["type"] != "enabled" || !okOC || ock["effort"] != "high" {
			t.Fatalf("expected kimi thinking preserved with effort=high, got thinking=%#v output_config=%#v", resKimi["thinking"], resKimi["output_config"])
		}
	})

	t.Run("copilot summarized marker sets display and is deleted", func(t *testing.T) {
		res, err := openaiToClaudeRequest("claude-opus-4-7", map[string]any{
			"messages":                     baseMsgs,
			"max_tokens":                   float64(4000),
			"thinking":                     map[string]any{"type": "adaptive"},
			copilotReasoningSummaryMarker:  "summarized",
		}, false, nil)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		if _, hasMarker := res[copilotReasoningSummaryMarker]; hasMarker {
			t.Fatalf("expected internal marker deleted")
		}
		thinking, ok := res["thinking"].(map[string]any)
		if !ok || thinking["display"] != "summarized" {
			t.Fatalf("expected display=summarized, got %#v", res["thinking"])
		}
	})

	t.Run("fitThinkingToMaxTokens disables thinking when cap too tight", func(t *testing.T) {
		// Use a provider with a small cap (16384) and verify recovery when responseRoom > 1024,
		// and also test direct cap-too-tight case via fitThinkingToMaxTokens.
		maxTok, th := fitThinkingToMaxTokens("claude-opus-4-5", 1024, map[string]any{"type": "enabled", "budget_tokens": 5000}, "")
		if th == nil || th["budget_tokens"] != 5000 || maxTok != 6024 {
			t.Fatalf("unexpected fit result: maxTok=%d thinking=%#v", maxTok, th)
		}

		// Direct tight-cap test: modelCap=1500, responseRoom=1024 -> fitted=476 < 1024 -> disabled.
		maxTokTight, thTight := fitThinkingToMaxTokensWithCap(500, map[string]any{"type": "enabled", "budget_tokens": 2000}, 1500)
		if thTight != nil {
			t.Fatalf("expected thinking disabled when cap too tight, got %#v", thTight)
		}
		if maxTokTight != 500 {
			t.Fatalf("expected caller max_tokens 500 preserved, got %d", maxTokTight)
		}
	})
}

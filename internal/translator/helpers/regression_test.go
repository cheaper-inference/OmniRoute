package helpers

import (
	"sync"
	"testing"
)

func TestRegression_SchemaCoercion_UnicodePropertyEscapeAndBoundaries(t *testing.T) {
	t.Run("strips unicode property escapes from pattern", func(t *testing.T) {
		for _, pat := range []string{`^\p{Cc}$`, `\p{L}+`, `^\P{N}+$`, `prefix\\\p{L}`} {
			schema := map[string]any{
				"type":    "string",
				"pattern": pat,
			}
			stripped := StripUnsupportedRegexPatterns(schema).(map[string]any)
			if _, exists := stripped["pattern"]; exists {
				t.Errorf("StripUnsupportedRegexPatterns failed to strip unicode property escape %q", pat)
			}
			coerced := CoerceSchemaNumericFields(schema).(map[string]any)
			if _, exists := coerced["pattern"]; exists {
				t.Errorf("CoerceSchemaNumericFields failed to strip unicode property escape %q", pat)
			}
		}
	})

	t.Run("preserves escaped literal backslash before p{...}", func(t *testing.T) {
		schema := map[string]any{
			"type":    "string",
			"pattern": `\\p{L}`,
		}
		stripped := StripUnsupportedRegexPatterns(schema).(map[string]any)
		if stripped["pattern"] != `\\p{L}` {
			t.Errorf("StripUnsupportedRegexPatterns unexpectedly stripped escaped backslash pattern: got %v", stripped["pattern"])
		}
	})

	t.Run("strips lookaround and invalid regex patterns", func(t *testing.T) {
		lookaround := StripUnsupportedRegexPatterns(map[string]any{
			"type":    "string",
			"pattern": `^(?=.*[a-z])(?!.*bad)(?<=x)(?<!y).+$`,
		}).(map[string]any)
		if _, exists := lookaround["pattern"]; exists {
			t.Error("expected lookaround pattern to be stripped")
		}

		stats := &struct{ Removed int }{}
		invalid := StripInvalidRegexPatterns(map[string]any{
			"type": "object",
			"properties": map[string]any{
				"bad":  map[string]any{"type": "string", "pattern": `([unclosed`},
				"good": map[string]any{"type": "string", "pattern": `^[a-z0-9]+$`},
			},
		}, stats).(map[string]any)
		if stats.Removed != 1 {
			t.Fatalf("stats.Removed = %d, want 1", stats.Removed)
		}
		props := invalid["properties"].(map[string]any)
		if _, exists := props["bad"].(map[string]any)["pattern"]; exists {
			t.Error("expected invalid regex pattern to be removed")
		}
		if props["good"].(map[string]any)["pattern"] != `^[a-z0-9]+$` {
			t.Error("expected valid regex pattern to be preserved")
		}
	})
}

func TestProbe_GetReasoningCloseTagRegex_ConcurrentDynamicTags(t *testing.T) {
	tags := []string{
		"think", "THINK", "thinking", "thought", "internal_thought",
		"custom_reason", "Custom_Reason", "a[b](c)+\\d", "", "思考",
	}

	var wg sync.WaitGroup
	for g := range 32 {
		wg.Add(1)
		go func(id int) {
			defer wg.Done()
			for i := range 50 {
				tag := tags[(id+i)%len(tags)]
				re := GetReasoningCloseTagRegex(tag)
				if re == nil {
					t.Errorf("GetReasoningCloseTagRegex(%q) returned nil", tag)
					return
				}
				sample := "</" + tag + ">"
				if !re.MatchString(sample) {
					t.Errorf("regex for %q failed to match %q", tag, sample)
				}
			}
		}(g)
	}
	wg.Wait()
}

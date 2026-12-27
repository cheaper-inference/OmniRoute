package shared

import (
	"maps"
	"reflect"
	"testing"
)

func TestMapGetters(t *testing.T) {
	t.Run("GetString", func(t *testing.T) {
		m := map[string]any{"s": "ok", "n": 42}
		if got := GetString(m, "s", "def"); got != "ok" {
			t.Errorf("GetString(present) = %q, want ok", got)
		}
		if got := GetString(m, "n", "def"); got != "def" {
			t.Errorf("GetString(non-string) = %q, want def", got)
		}
		if got := GetString(m, "missing", "def"); got != "def" {
			t.Errorf("GetString(missing) = %q, want def", got)
		}
		if got := GetString(nil, "s", "def"); got != "def" {
			t.Errorf("GetString(nil) = %q, want def", got)
		}
	})

	t.Run("GeminiExtraCount", func(t *testing.T) {
		extra := map[string]any{"thoughtsTokenCount": 12, "floatVal": 3.5}
		if got := GeminiExtraCount(extra, "thoughtsTokenCount"); got != 12 {
			t.Errorf("GeminiExtraCount(int) = %d, want 12", got)
		}
		if got := GeminiExtraCount(extra, "floatVal"); got != 0 {
			t.Errorf("GeminiExtraCount(float) = %d, want 0", got)
		}
		if got := GeminiExtraCount(nil, "thoughtsTokenCount"); got != 0 {
			t.Errorf("GeminiExtraCount(nil) = %d, want 0", got)
		}
	})

	t.Run("GetInt", func(t *testing.T) {
		m := map[string]any{"f": float64(7), "i": 9, "s": "11"}
		if got := GetInt(m, "f", -1); got != 7 {
			t.Errorf("GetInt(float64) = %d, want 7", got)
		}
		if got := GetInt(m, "i", -1); got != 9 {
			t.Errorf("GetInt(int) = %d, want 9", got)
		}
		if got := GetInt(m, "s", -1); got != -1 {
			t.Errorf("GetInt(string) = %d, want -1", got)
		}
		if got := GetInt(nil, "i", 5); got != 5 {
			t.Errorf("GetInt(nil) = %d, want 5", got)
		}
	})

	t.Run("GetBool", func(t *testing.T) {
		m := map[string]any{"t": true, "f": false, "s": "true"}
		if got := GetBool(m, "t", false); !got {
			t.Error("GetBool(true) = false, want true")
		}
		if got := GetBool(m, "f", true); got {
			t.Error("GetBool(false) = true, want false")
		}
		if got := GetBool(m, "s", true); !got {
			t.Error("GetBool(non-bool) = false, want default true")
		}
		if got := GetBool(nil, "t", false); got {
			t.Error("GetBool(nil) = true, want false")
		}
	})
}

func TestGetFirstChoiceAndCandidate(t *testing.T) {
	choice := map[string]any{"index": 0}
	if got := GetFirstChoice(map[string]any{"choices": []any{choice}}); !maps.Equal(got, choice) {
		t.Errorf("GetFirstChoice(valid) = %v, want %v", got, choice)
	}
	for _, bad := range []map[string]any{
		nil,
		{},
		{"choices": []any{}},
		{"choices": "not-slice"},
		{"choices": []any{"not-map"}},
	} {
		if got := GetFirstChoice(bad); got != nil {
			t.Errorf("GetFirstChoice(%v) = %v, want nil", bad, got)
		}
	}

	candidate := map[string]any{"finishReason": "STOP"}
	if got := GetFirstCandidate(map[string]any{"candidates": []any{candidate}}); !maps.Equal(got, candidate) {
		t.Errorf("GetFirstCandidate(valid) = %v, want %v", got, candidate)
	}
	for _, bad := range []map[string]any{
		nil,
		{},
		{"candidates": []any{}},
		{"candidates": "not-slice"},
		{"candidates": []any{123}},
	} {
		if got := GetFirstCandidate(bad); got != nil {
			t.Errorf("GetFirstCandidate(%v) = %v, want nil", bad, got)
		}
	}
}

func TestNormalizeToolCallArgs(t *testing.T) {
	tests := []struct {
		name string
		args any
		want string
	}{
		{name: "nil", args: nil, want: "{}"},
		{name: "empty string", args: "", want: ""},
		{name: "plain string", args: "raw-text", want: "raw-text"},
		{name: "json object string", args: ` { "b" : 2, "a" : 1 } `, want: `{"a":1,"b":2}`},
		{name: "json array string", args: ` [ 1 , 2 ] `, want: `[1,2]`},
		{name: "invalid json string", args: `{bad-json`, want: `{bad-json`},
		{name: "map value", args: map[string]any{"k": "v"}, want: `{"k":"v"}`},
		{name: "unmarshalable value", args: func() {}, want: "{}"},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := NormalizeToolCallArgs(tt.args); got != tt.want {
				t.Errorf("NormalizeToolCallArgs(%#v) = %q, want %q", tt.args, got, tt.want)
			}
		})
	}
}

func TestGeminiCount(t *testing.T) {
	tests := []struct {
		value any
		want  int
	}{
		{float64(0), 0},
		{float64(12.9), 12},
		{float64(-1), -1},
		{0, 0},
		{42, 42},
		{-5, -1},
		{"10", -1},
		{nil, -1},
	}
	for _, tt := range tests {
		if got := GeminiCount(tt.value); got != tt.want {
			t.Errorf("GeminiCount(%#v) = %d, want %d", tt.value, got, tt.want)
		}
	}
}

func TestResolveToolCallIndex(t *testing.T) {
	tests := []struct {
		name  string
		accum map[int]map[string]string
		tc    map[string]any
		want  int
	}{
		{
			name:  "explicit float64 index",
			accum: map[int]map[string]string{0: {"id": "a"}},
			tc:    map[string]any{"index": float64(3)},
			want:  3,
		},
		{
			name:  "explicit int index",
			accum: map[int]map[string]string{0: {"id": "a"}},
			tc:    map[string]any{"index": 2},
			want:  2,
		},
		{
			name:  "empty accum defaults to 0",
			accum: map[int]map[string]string{},
			tc:    map[string]any{"id": "call_1"},
			want:  0,
		},
		{
			name: "matching id reuses latest",
			accum: map[int]map[string]string{
				0: {"id": "call_0"},
				2: {"id": "call_2"},
			},
			tc:   map[string]any{"id": "call_2"},
			want: 2,
		},
		{
			name: "new id increments latest",
			accum: map[int]map[string]string{
				0: {"id": "call_0"},
				2: {"id": "call_2"},
			},
			tc:   map[string]any{"id": "call_3"},
			want: 3,
		},
		{
			name: "empty id reuses latest",
			accum: map[int]map[string]string{
				1: {"id": "call_1"},
			},
			tc:   map[string]any{},
			want: 1,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := ResolveToolCallIndex(tt.accum, tt.tc); got != tt.want {
				t.Errorf("ResolveToolCallIndex() = %d, want %d", got, tt.want)
			}
		})
	}
}

func TestOpenAIErrorToGeminiError(t *testing.T) {
	got := OpenAIErrorToGeminiError(map[string]any{"message": "bad gateway"})
	errObj, ok := got["error"].(map[string]any)
	if !ok {
		t.Fatalf("missing error object: %#v", got)
	}
	if errObj["code"] != 502 || errObj["message"] != "bad gateway" || errObj["status"] != "UNAVAILABLE" {
		t.Errorf("unexpected error mapping: %#v", errObj)
	}

	def := OpenAIErrorToGeminiError(nil)["error"].(map[string]any)
	if def["message"] != "Upstream failure" || def["status"] != "UNAVAILABLE" {
		t.Errorf("unexpected default error mapping: %#v", def)
	}
}

func TestGeminiUsageHelpers(t *testing.T) {
	t.Run("NormalizeTokenCount", func(t *testing.T) {
		tests := []struct {
			val  any
			want int
		}{
			{float64(15), 15},
			{float64(-2), 0},
			{25, 25},
			{-3, 0},
			{"42", 42},
			{"-1", 0},
			{"bad", 0},
			{"", 0},
			{nil, 0},
		}
		for _, tt := range tests {
			if got := NormalizeTokenCount(tt.val); got != tt.want {
				t.Errorf("NormalizeTokenCount(%#v) = %d, want %d", tt.val, got, tt.want)
			}
		}
	})

	t.Run("GeminiCandidatesTokenCount", func(t *testing.T) {
		if got := GeminiCandidatesTokenCount(100, 30); got != 70 {
			t.Errorf("GeminiCandidatesTokenCount(100, 30) = %d, want 70", got)
		}
		if got := GeminiCandidatesTokenCount(10, 30); got != 0 {
			t.Errorf("GeminiCandidatesTokenCount(10, 30) = %d, want 0", got)
		}
	})

	t.Run("GeminiExtraUsageCounts_and_BuildGeminiUsageMetadata_OpenAIFields", func(t *testing.T) {
		usage := map[string]any{
			"prompt_tokens":     float64(100),
			"completion_tokens": float64(50),
			"total_tokens":      float64(150),
			"completion_tokens_details": map[string]any{
				"reasoning_tokens": float64(12),
			},
			"prompt_tokens_details": map[string]any{
				"cached_tokens": float64(40),
			},
		}
		extra := GeminiExtraUsageCounts(usage)
		wantExtra := map[string]any{
			"thoughtsTokenCount":      12,
			"cachedContentTokenCount": 40,
		}
		if !reflect.DeepEqual(extra, wantExtra) {
			t.Errorf("GeminiExtraUsageCounts() = %#v, want %#v", extra, wantExtra)
		}

		meta := BuildGeminiUsageMetadata(usage)
		wantMeta := map[string]any{
			"promptTokenCount":        100,
			"candidatesTokenCount":    38,
			"totalTokenCount":         150,
			"thoughtsTokenCount":      12,
			"cachedContentTokenCount": 40,
		}
		if !reflect.DeepEqual(meta, wantMeta) {
			t.Errorf("BuildGeminiUsageMetadata() = %#v, want %#v", meta, wantMeta)
		}
	})

	t.Run("BuildGeminiUsageMetadata_ResponsesFallbackFields", func(t *testing.T) {
		usage := map[string]any{
			"input_tokens":  200,
			"output_tokens": 80,
			"total_tokens":  280,
			"output_tokens_details": map[string]any{
				"reasoning_tokens": 20,
			},
			"input_tokens_details": map[string]any{
				"cached_tokens": 60,
			},
		}
		meta := BuildGeminiUsageMetadata(usage)
		wantMeta := map[string]any{
			"promptTokenCount":        200,
			"candidatesTokenCount":    60,
			"totalTokenCount":         280,
			"thoughtsTokenCount":      20,
			"cachedContentTokenCount": 60,
		}
		if !reflect.DeepEqual(meta, wantMeta) {
			t.Errorf("BuildGeminiUsageMetadata(fallback) = %#v, want %#v", meta, wantMeta)
		}
	})
}

func TestFinishAndStopReasonMappings(t *testing.T) {
	openAICases := []struct {
		in   string
		want string
	}{
		{"stop", "STOP"},
		{"length", "MAX_TOKENS"},
		{"tool_calls", "STOP"},
		{"content_filter", "SAFETY"},
		{"error", "OTHER"},
		{"unexpected", "STOP"},
	}
	for _, tc := range openAICases {
		if got := OpenAIToGeminiFinishReason(tc.in); got != tc.want {
			t.Errorf("OpenAIToGeminiFinishReason(%q) = %q, want %q", tc.in, got, tc.want)
		}
	}

	claudeCases := []struct {
		in   string
		want string
	}{
		{"end_turn", "stop"},
		{"max_tokens", "length"},
		{"tool_use", "tool_calls"},
		{"stop_sequence", "stop"},
		{"refusal", "content_filter"},
		{"model_context_window_exceeded", "length"},
		{"unexpected", "stop"},
	}
	for _, tc := range claudeCases {
		if got := ConvertStopReason(tc.in); got != tc.want {
			t.Errorf("ConvertStopReason(%q) = %q, want %q", tc.in, got, tc.want)
		}
	}
}

func TestToClaudeClientUsage(t *testing.T) {
	if got := ToClaudeClientUsage(nil); !reflect.DeepEqual(got, map[string]any{"input_tokens": 0, "output_tokens": 0}) {
		t.Errorf("ToClaudeClientUsage(nil) = %#v", got)
	}

	plain := map[string]any{"input_tokens": 10, "output_tokens": 20}
	if got := ToClaudeClientUsage(plain); !reflect.DeepEqual(got, plain) {
		t.Errorf("ToClaudeClientUsage(plain) = %#v, want %#v", got, plain)
	}

	withReasoning := map[string]any{
		"input_tokens":     10,
		"output_tokens":    20,
		"reasoning_tokens": 5,
	}
	got := ToClaudeClientUsage(withReasoning)
	want := map[string]any{"input_tokens": 10, "output_tokens": 20}
	if !reflect.DeepEqual(got, want) {
		t.Errorf("ToClaudeClientUsage(withReasoning) = %#v, want %#v", got, want)
	}
	if _, stillHas := withReasoning["reasoning_tokens"]; !stillHas {
		t.Error("ToClaudeClientUsage mutated input map")
	}
}

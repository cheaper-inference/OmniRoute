package translator

import (
	"testing"
)

func TestFormatConstants(t *testing.T) {
	tests := []struct {
		name     string
		format   string
		expected string
	}{
		{"OpenAI", FormatOpenAI, "openai"},
		{"OpenAI Responses", FormatOpenAIResponses, "openai-responses"},
		{"OpenAI Response", FormatOpenAIResponse, "openai-response"},
		{"Claude", FormatClaude, "claude"},
		{"Gemini", FormatGemini, "gemini"},
		{"Clova", FormatClova, "clova"},
		{"Codex", FormatCodex, "codex"},
		{"Antigravity", FormatAntigravity, "antigravity"},
		{"Kiro", FormatKiro, "kiro"},
		{"Cursor", FormatCursor, "cursor"},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if tt.format != tt.expected {
				t.Errorf("%s format = %q, want %q", tt.name, tt.format, tt.expected)
			}
		})
	}
}

func TestAllFormats(t *testing.T) {
	expected := []string{
		"openai",
		"openai-responses",
		"openai-response",
		"claude",
		"gemini",
		"clova",
		"codex",
		"antigravity",
		"kiro",
		"cursor",
	}

	if len(AllFormats) != len(expected) {
		t.Errorf("AllFormats length = %d, want %d", len(AllFormats), len(expected))
	}

	for i, f := range AllFormats {
		if f != expected[i] {
			t.Errorf("AllFormats[%d] = %q, want %q", i, f, expected[i])
		}
	}
}

func TestIsValidFormat(t *testing.T) {
	tests := []struct {
		format   string
		expected bool
	}{
		{"openai", true},
		{"openai-responses", true},
		{"claude", true},
		{"gemini", true},
		{"unknown", false},
		{"", false},
	}

	for _, tt := range tests {
		t.Run(tt.format, func(t *testing.T) {
			if got := IsValidFormat(tt.format); got != tt.expected {
				t.Errorf("IsValidFormat(%q) = %v, want %v", tt.format, got, tt.expected)
			}
		})
	}
}

// BenchmarkIsValidFormat benchmarks format validation (T2.1 microbenchmark).
func BenchmarkIsValidFormat(b *testing.B) {
	formats := []string{
		"openai", "openai-responses", "claude", "gemini",
		"clova", "codex", "antigravity", "kiro", "cursor",
		"unknown", "",
	}
	b.ResetTimer()
	for i := 0; i < b.N; i++ {
		for _, f := range formats {
			IsValidFormat(f)
		}
	}
}

// BenchmarkAllFormatsIteration benchmarks iterating over all formats.
func BenchmarkAllFormatsIteration(b *testing.B) {
	b.ResetTimer()
	for i := 0; i < b.N; i++ {
		for _, f := range AllFormats {
			_ = f
		}
	}
}

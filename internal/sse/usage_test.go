package sse

import (
	"encoding/json"
	"fmt"
	"os"
	"testing"
)

type usageFixture struct {
	Input []struct {
		Body   map[string]any `json:"body"`
		Format string         `json:"format"`
	} `json:"input"`
	Output []map[string]any `json:"output"`
}

func loadUsageFixtures(t *testing.T) usageFixture {
	t.Helper()
	data, err := os.ReadFile("testdata/usage-fixtures.json")
	if err != nil {
		t.Fatalf("Failed to read usage fixtures: %v", err)
	}

	var fixtures struct {
		UsageExtractor4Formats usageFixture `json:"usage_extractor_4_formats"`
	}
	if err := json.Unmarshal(data, &fixtures); err != nil {
		t.Fatalf("Failed to parse usage fixtures: %v", err)
	}

	return fixtures.UsageExtractor4Formats
}

func TestLoadUsageFixtures(t *testing.T) {
	fixture := loadUsageFixtures(t)
	if len(fixture.Input) == 0 {
		t.Fatal("usage fixture loader returned no inputs")
	}
	if len(fixture.Input) != len(fixture.Output) {
		t.Fatalf("usage fixture input/output count mismatch: %d inputs, %d outputs", len(fixture.Input), len(fixture.Output))
	}
}

func TestExtractUsageFromResponse(t *testing.T) {
	fixture := loadUsageFixtures(t)
	extractor := NewUsageExtractor()

	for i, input := range fixture.Input {
		t.Run(fmt.Sprintf("%s-%d", input.Format, i), func(t *testing.T) {
			result := extractor.ExtractUsageFromResponse(input.Body, input.Format)
			expected := fixture.Output[i]

			if result == nil && expected != nil {
				t.Fatalf("Expected usage but got nil")
			}
			if result != nil && expected == nil {
				t.Fatalf("Expected nil but got usage: %v", result)
			}
			if result == nil && expected == nil {
				return
			}

			if diff := jsonDiff(t, expected, result); diff != "" {
				t.Errorf("usage mismatch (-want +got):\n%s", diff)
			}
		})
	}
}

func TestUsageEvidenceTreatsInvalidCountersAsUnknown(t *testing.T) {
	body := map[string]any{
		"usage": map[string]any{
			"prompt_tokens":     float64(-1),
			"completion_tokens": "not-a-count",
		},
	}
	result := NewUsageExtractor().ExtractUsageFromResponse(body, "openai")
	evidence := result["usage_evidence"].(map[string]any)
	for _, field := range []string{"input", "output", "cacheRead", "cacheCreation"} {
		entry := evidence[field].(map[string]any)
		if entry["source"] != "unknown" {
			t.Errorf("%s evidence source = %v, want unknown", field, entry["source"])
		}
	}
}

var benchmarkUsageResult map[string]any

// BenchmarkUsageExtractor4Formats benchmarks usage extraction for 4 formats
func BenchmarkUsageExtractor4Formats(b *testing.B) {
	fixture := loadUsageFixturesForBenchmark()
	extractor := NewUsageExtractor()
	if len(fixture.Input) == 0 {
		b.Fatal("usage benchmark fixture loader returned no inputs")
	}
	b.ReportAllocs()
	b.ResetTimer()
	for i := 0; i < b.N; i++ {
		for _, input := range fixture.Input {
			benchmarkUsageResult = extractor.ExtractUsageFromResponse(input.Body, input.Format)
		}
	}
}

func BenchmarkUsageExtractorFromJSON4Formats(b *testing.B) {
	fixture := loadUsageFixturesForBenchmark()
	rawInputs := make([][]byte, len(fixture.Input))
	for i, input := range fixture.Input {
		raw, err := json.Marshal(input.Body)
		if err != nil {
			b.Fatalf("marshal fixture body %d: %v", i, err)
		}
		rawInputs[i] = raw
	}

	extractor := NewUsageExtractor()
	b.ReportAllocs()
	b.ResetTimer()
	for i := 0; i < b.N; i++ {
		for j, raw := range rawInputs {
			var err error
			benchmarkUsageResult, err = extractor.ExtractUsageFromJSON(raw, fixture.Input[j].Format)
			if err != nil {
				b.Fatal(err)
			}
		}
	}
}

// loadUsageFixturesForBenchmark loads fixtures without testing.T
func loadUsageFixturesForBenchmark() usageFixture {
	data, err := os.ReadFile("testdata/usage-fixtures.json")
	if err != nil {
		panic("Failed to read usage fixtures: " + err.Error())
	}
	var fixtures struct {
		UsageExtractor4Formats usageFixture `json:"usage_extractor_4_formats"`
	}
	if err := json.Unmarshal(data, &fixtures); err != nil {
		panic("Failed to parse usage fixtures: " + err.Error())
	}
	return fixtures.UsageExtractor4Formats
}

func TestExtractUsageFromJSON(t *testing.T) {
	extractor := NewUsageExtractor()

	// OpenAI format
	jsonData := []byte(`{"usage":{"prompt_tokens":100,"completion_tokens":50}}`)
	result, err := extractor.ExtractUsageFromJSON(jsonData, "openai")
	if err != nil {
		t.Fatalf("ExtractUsageFromJSON failed: %v", err)
	}
	if result["prompt_tokens"] != 100 {
		t.Errorf("Expected prompt_tokens=100, got %v", result["prompt_tokens"])
	}
	if result["completion_tokens"] != 50 {
		t.Errorf("Expected completion_tokens=50, got %v", result["completion_tokens"])
	}

	// Invalid JSON
	_, err = extractor.ExtractUsageFromJSON([]byte(`invalid`), "openai")
	if err == nil {
		t.Error("Expected error for invalid JSON")
	}
}

func TestExtractUsageFromJSONFixtures(t *testing.T) {
	fixture := loadUsageFixtures(t)
	extractor := NewUsageExtractor()
	for i, input := range fixture.Input {
		t.Run(fmt.Sprintf("%s-%d", input.Format, i), func(t *testing.T) {
			data, err := json.Marshal(input.Body)
			if err != nil {
				t.Fatalf("marshal fixture body: %v", err)
			}
			result, err := extractor.ExtractUsageFromJSON(data, input.Format)
			if err != nil {
				t.Fatalf("ExtractUsageFromJSON failed: %v", err)
			}
			if diff := jsonDiff(t, fixture.Output[i], result); diff != "" {
				t.Errorf("usage mismatch (-want +got):\n%s", diff)
			}
		})
	}
}

func TestClaudeStreamingUsageAccumulation(t *testing.T) {
	extractor := NewUsageExtractor()
	start := map[string]any{
		"type": "message_start",
		"message": map[string]any{
			"type": "message",
			"usage": map[string]any{
				"input_tokens":               float64(15),
				"cache_read_input_tokens":    float64(4),
				"cache_creation_input_tokens": float64(2),
				"output_tokens":              float64(0),
			},
		},
	}
	delta := map[string]any{
		"type": "message_delta",
		"usage": map[string]any{
			"output_tokens": float64(7),
		},
	}

	u1 := extractor.MergeUsageFromRaw(nil, start, "anthropic")
	if u1 == nil {
		t.Fatal("expected usage from message_start.message.usage")
	}
	merged := extractor.MergeUsageFromRaw(u1, delta, "anthropic")
	if merged["prompt_tokens"] != 21 {
		t.Fatalf("prompt_tokens = %v, want 21 (15+4+2)", merged["prompt_tokens"])
	}
	if merged["completion_tokens"] != 7 {
		t.Fatalf("completion_tokens = %v, want 7", merged["completion_tokens"])
	}
	if merged["cache_read_input_tokens"] != 4 {
		t.Fatalf("cache_read_input_tokens = %v, want 4", merged["cache_read_input_tokens"])
	}
	if merged["cache_creation_input_tokens"] != 2 {
		t.Fatalf("cache_creation_input_tokens = %v, want 2", merged["cache_creation_input_tokens"])
	}
}

func TestReadCacheWriteUsage_DigitalOceanAlias(t *testing.T) {
	extractor := NewUsageExtractor()
	resp := map[string]any{
		"usage": map[string]any{
			"prompt_tokens":               float64(10),
			"completion_tokens":           float64(5),
			"cache_created_input_tokens":  float64(7),
		},
	}
	got := extractor.ExtractUsageFromResponse(resp, "openai")
	if got == nil || got["cache_creation_input_tokens"] != float64(7) {
		t.Fatalf("got %#v, want cache_creation_input_tokens=7", got)
	}

	absent := map[string]any{
		"usage": map[string]any{
			"prompt_tokens":     float64(10),
			"completion_tokens": float64(5),
		},
	}
	gotAbsent := extractor.ExtractUsageFromResponse(absent, "openai")
	if _, exists := gotAbsent["cache_creation_input_tokens"]; exists {
		t.Fatalf("absent cache-write counter must stay absent, got %#v", gotAbsent)
	}
}

func TestMergeUsageFromRaw_HasInputRetainsOmittedCacheCounters(t *testing.T) {
	extractor := NewUsageExtractor()
	start := map[string]any{
		"type": "message_start",
		"message": map[string]any{
			"type": "message",
			"usage": map[string]any{
				"input_tokens":                float64(15),
				"cache_read_input_tokens":     float64(4),
				"cache_creation_input_tokens": float64(2),
				"output_tokens":               float64(0),
			},
		},
	}

	u1 := extractor.MergeUsageFromRaw(nil, start, "anthropic")
	if u1 == nil || u1["prompt_tokens"] != 21 {
		t.Fatalf("initial usage = %#v, want prompt_tokens=21", u1)
	}

	t.Run("input_only_retains_both_cache_counters", func(t *testing.T) {
		delta := map[string]any{
			"type": "message_delta",
			"usage": map[string]any{
				"input_tokens":  float64(20),
				"output_tokens": float64(7),
			},
		}
		merged := extractor.MergeUsageFromRaw(u1, delta, "anthropic")
		if merged["prompt_tokens"] != 26 {
			t.Fatalf("prompt_tokens = %v, want 26 (20+4+2)", merged["prompt_tokens"])
		}
		if merged["completion_tokens"] != 7 {
			t.Fatalf("completion_tokens = %v, want 7", merged["completion_tokens"])
		}
		if merged["cache_read_input_tokens"] != 4 {
			t.Fatalf("cache_read_input_tokens = %v, want 4", merged["cache_read_input_tokens"])
		}
		if merged["cache_creation_input_tokens"] != 2 {
			t.Fatalf("cache_creation_input_tokens = %v, want 2", merged["cache_creation_input_tokens"])
		}
	})

	t.Run("input_and_cache_read_retains_cache_creation", func(t *testing.T) {
		delta := map[string]any{
			"type": "message_delta",
			"usage": map[string]any{
				"input_tokens":            float64(18),
				"cache_read_input_tokens": float64(10),
				"output_tokens":           float64(9),
			},
		}
		merged := extractor.MergeUsageFromRaw(u1, delta, "anthropic")
		if merged["prompt_tokens"] != 30 {
			t.Fatalf("prompt_tokens = %v, want 30 (18+10+2)", merged["prompt_tokens"])
		}
		if merged["cache_read_input_tokens"] != 10 {
			t.Fatalf("cache_read_input_tokens = %v, want 10", merged["cache_read_input_tokens"])
		}
		if merged["cache_creation_input_tokens"] != 2 {
			t.Fatalf("cache_creation_input_tokens = %v, want 2", merged["cache_creation_input_tokens"])
		}
		if merged["completion_tokens"] != 9 {
			t.Fatalf("completion_tokens = %v, want 9", merged["completion_tokens"])
		}
	})

	t.Run("zero_input_retains_cache_counters", func(t *testing.T) {
		delta := map[string]any{
			"type": "message_delta",
			"usage": map[string]any{
				"input_tokens":  float64(0),
				"output_tokens": float64(5),
			},
		}
		merged := extractor.MergeUsageFromRaw(u1, delta, "anthropic")
		if merged["prompt_tokens"] != 6 {
			t.Fatalf("prompt_tokens = %v, want 6 (0+4+2)", merged["prompt_tokens"])
		}
		if merged["cache_read_input_tokens"] != 4 {
			t.Fatalf("cache_read_input_tokens = %v, want 4", merged["cache_read_input_tokens"])
		}
		if merged["cache_creation_input_tokens"] != 2 {
			t.Fatalf("cache_creation_input_tokens = %v, want 2", merged["cache_creation_input_tokens"])
		}
	})

	t.Run("cache_only_update_without_input", func(t *testing.T) {
		delta := map[string]any{
			"type": "message_delta",
			"usage": map[string]any{
				"cache_read_input_tokens": float64(8),
				"output_tokens":           float64(6),
			},
		}
		merged := extractor.MergeUsageFromRaw(u1, delta, "anthropic")
		if merged["prompt_tokens"] != 25 {
			t.Fatalf("prompt_tokens = %v, want 25 (15+8+2)", merged["prompt_tokens"])
		}
		if merged["cache_read_input_tokens"] != 8 {
			t.Fatalf("cache_read_input_tokens = %v, want 8", merged["cache_read_input_tokens"])
		}
		if merged["cache_creation_input_tokens"] != 2 {
			t.Fatalf("cache_creation_input_tokens = %v, want 2", merged["cache_creation_input_tokens"])
		}
	})
}

func TestExtractUsageFromJSON_MessageStartAndDuplicateKeys(t *testing.T) {
	extractor := NewUsageExtractor()

	t.Run("message_start_anthropic_and_unknown_provider", func(t *testing.T) {
		raw := []byte(`{"type":"message_start","message":{"id":"msg_1","type":"message","role":"assistant","content":[{"type":"text","text":"ignored"}],"usage":{"input_tokens":15,"cache_read_input_tokens":4,"cache_creation_input_tokens":2,"output_tokens":0}}}`)
		for _, provider := range []string{"anthropic", ""} {
			got, err := extractor.ExtractUsageFromJSON(raw, provider)
			if err != nil {
				t.Fatalf("provider=%q ExtractUsageFromJSON failed: %v", provider, err)
			}
			if got == nil {
				t.Fatalf("provider=%q ExtractUsageFromJSON returned nil", provider)
			}
			if got["prompt_tokens"] != 21 {
				t.Fatalf("provider=%q prompt_tokens = %v, want 21", provider, got["prompt_tokens"])
			}
			if got["completion_tokens"] != 0 {
				t.Fatalf("provider=%q completion_tokens = %v, want 0", provider, got["completion_tokens"])
			}
			if got["cache_read_input_tokens"] != 4 {
				t.Fatalf("provider=%q cache_read_input_tokens = %v, want 4", provider, got["cache_read_input_tokens"])
			}
			if got["cache_creation_input_tokens"] != 2 {
				t.Fatalf("provider=%q cache_creation_input_tokens = %v, want 2", provider, got["cache_creation_input_tokens"])
			}
		}
	})

	t.Run("message_type_without_top_level_event_type", func(t *testing.T) {
		raw := []byte(`{"message":{"type":"message","usage":{"input_tokens":10,"output_tokens":3}}}`)
		got, err := extractor.ExtractUsageFromJSON(raw, "")
		if err != nil {
			t.Fatalf("ExtractUsageFromJSON failed: %v", err)
		}
		if got == nil || got["prompt_tokens"] != 10 || got["completion_tokens"] != 3 {
			t.Fatalf("got %#v, want prompt_tokens=10 completion_tokens=3", got)
		}
	})

	t.Run("duplicate_top_level_message_key_falls_back_to_last_wins", func(t *testing.T) {
		raw := []byte(`{"type":"message_start","message":{"type":"message","usage":{"input_tokens":1,"output_tokens":1}},"message":{"type":"message","usage":{"input_tokens":99,"output_tokens":2}}}`)
		got, err := extractor.ExtractUsageFromJSON(raw, "anthropic")
		if err != nil {
			t.Fatalf("ExtractUsageFromJSON failed: %v", err)
		}
		if got == nil || got["prompt_tokens"] != 99 || got["completion_tokens"] != 2 {
			t.Fatalf("got %#v, want prompt_tokens=99 completion_tokens=2", got)
		}
	})

	t.Run("duplicate_nested_message_usage_key_falls_back_to_last_wins", func(t *testing.T) {
		raw := []byte(`{"type":"message_start","message":{"type":"message","usage":{"input_tokens":1,"output_tokens":1},"usage":{"input_tokens":77,"output_tokens":3}}}`)
		got, err := extractor.ExtractUsageFromJSON(raw, "anthropic")
		if err != nil {
			t.Fatalf("ExtractUsageFromJSON failed: %v", err)
		}
		if got == nil || got["prompt_tokens"] != 77 || got["completion_tokens"] != 3 {
			t.Fatalf("got %#v, want prompt_tokens=77 completion_tokens=3", got)
		}
	})

	t.Run("duplicate_nested_message_type_key_falls_back_to_last_wins", func(t *testing.T) {
		raw := []byte(`{"message":{"type":"other","type":"message","usage":{"input_tokens":42,"output_tokens":1}}}`)
		got, err := extractor.ExtractUsageFromJSON(raw, "")
		if err != nil {
			t.Fatalf("ExtractUsageFromJSON failed: %v", err)
		}
		if got == nil || got["prompt_tokens"] != 42 || got["completion_tokens"] != 1 {
			t.Fatalf("got %#v, want prompt_tokens=42 completion_tokens=1", got)
		}
	})
}

package sse

import (
	"encoding/json"
	"fmt"
	"os"
	"testing"
)

type usageFixture struct {
	Input []struct {
		Body   map[string]interface{} `json:"body"`
		Format string                 `json:"format"`
	} `json:"input"`
	Output []map[string]interface{} `json:"output"`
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
	body := map[string]interface{}{
		"usage": map[string]interface{}{
			"prompt_tokens":     float64(-1),
			"completion_tokens": "not-a-count",
		},
	}
	result := NewUsageExtractor().ExtractUsageFromResponse(body, "openai")
	evidence := result["usage_evidence"].(map[string]interface{})
	for _, field := range []string{"input", "output", "cacheRead", "cacheCreation"} {
		entry := evidence[field].(map[string]interface{})
		if entry["source"] != "unknown" {
			t.Errorf("%s evidence source = %v, want unknown", field, entry["source"])
		}
	}
}

var benchmarkUsageResult map[string]interface{}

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

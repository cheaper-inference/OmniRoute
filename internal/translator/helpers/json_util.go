package helpers

import (
	"encoding/json"
)

// SafeParseJSON safely parses a JSON string.
// If the input is not a string, it returns the input unchanged.
// If parsing fails, it returns the provided fallback value.
// Kept in sync with open-sse/translator/helpers/jsonUtil.ts safeParseJSON.
func SafeParseJSON[T any](str any, fallback T) any {
	s, ok := str.(string)
	if !ok {
		return str
	}
	var result any
	if err := json.Unmarshal([]byte(s), &result); err != nil {
		return fallback
	}
	return result
}

// SafeParseJSONObject safely parses a JSON string into a map.
// If the input is not a string, it returns the input unchanged.
// If parsing fails or the result is not an object, it returns the provided fallback value.
func SafeParseJSONObject(str any, fallback map[string]any) map[string]any {
	result := SafeParseJSON(str, fallback)
	if m, ok := result.(map[string]any); ok {
		return m
	}
	return fallback
}

// SafeParseJSONArray safely parses a JSON string into a slice.
// If the input is not a string, it returns the input unchanged.
// If parsing fails or the result is not an array, it returns the provided fallback value.
func SafeParseJSONArray(str any, fallback []any) []any {
	result := SafeParseJSON(str, fallback)
	if arr, ok := result.([]any); ok {
		return arr
	}
	return fallback
}

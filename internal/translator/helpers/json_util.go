package helpers

import (
	"encoding/json"
)

// SafeParseJSON safely parses a JSON string.
// If the input is not a string, it returns the input unchanged.
// If parsing fails, it returns the provided fallback value.
// Kept in sync with open-sse/translator/helpers/jsonUtil.ts safeParseJSON.
func SafeParseJSON[T any](str interface{}, fallback T) interface{} {
	s, ok := str.(string)
	if !ok {
		return str
	}
	var result interface{}
	if err := json.Unmarshal([]byte(s), &result); err != nil {
		return fallback
	}
	return result
}

// SafeParseJSONObject safely parses a JSON string into a map.
// If the input is not a string, it returns the input unchanged.
// If parsing fails or the result is not an object, it returns the provided fallback value.
func SafeParseJSONObject(str interface{}, fallback map[string]interface{}) map[string]interface{} {
	result := SafeParseJSON(str, fallback)
	if m, ok := result.(map[string]interface{}); ok {
		return m
	}
	return fallback
}

// SafeParseJSONArray safely parses a JSON string into a slice.
// If the input is not a string, it returns the input unchanged.
// If parsing fails or the result is not an array, it returns the provided fallback value.
func SafeParseJSONArray(str interface{}, fallback []interface{}) []interface{} {
	result := SafeParseJSON(str, fallback)
	if arr, ok := result.([]interface{}); ok {
		return arr
	}
	return fallback
}

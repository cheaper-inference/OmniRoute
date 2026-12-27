package helpers

import (
	"encoding/json"
	"fmt"
)

// toJSON converts a value to its JSON string representation.
func toJSON(v any) string {
	if v == nil {
		return ""
	}
	data, err := json.Marshal(v)
	if err != nil {
		return fmt.Sprintf("%v", v)
	}
	return string(data)
}

// getStringOrDefault gets a string value from an any, returning a default if not found or not a string.
func getStringOrDefault(v any, defaultVal string) string {
	if s, ok := v.(string); ok {
		return s
	}
	return defaultVal
}

// toString converts a value to string, returning empty string if not a string.
func toString(v any) string {
	if s, ok := v.(string); ok {
		return s
	}
	return ""
}

// getOrDefaultMap gets a map[string]any from an any, returning a default if not found or not a map.
func getOrDefaultMap(v any, defaultVal map[string]any) map[string]any {
	if m, ok := v.(map[string]any); ok {
		return m
	}
	return defaultVal
}

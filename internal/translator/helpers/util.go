package helpers

import (
	"encoding/json"
	"fmt"
)

// toJSON converts a value to its JSON string representation.
func toJSON(v interface{}) string {
	if v == nil {
		return ""
	}
	data, err := json.Marshal(v)
	if err != nil {
		return fmt.Sprintf("%v", v)
	}
	return string(data)
}

// getStringOrDefault gets a string value from an interface{}, returning a default if not found or not a string.
func getStringOrDefault(v interface{}, defaultVal string) string {
	if s, ok := v.(string); ok {
		return s
	}
	return defaultVal
}

// toString converts a value to string, returning empty string if not a string.
func toString(v interface{}) string {
	if s, ok := v.(string); ok {
		return s
	}
	return ""
}

// getOrDefaultMap gets a map[string]interface{} from an interface{}, returning a default if not found or not a map.
func getOrDefaultMap(v interface{}, defaultVal map[string]interface{}) map[string]interface{} {
	if m, ok := v.(map[string]interface{}); ok {
		return m
	}
	return defaultVal
}

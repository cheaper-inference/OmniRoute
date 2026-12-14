package helpers

import (
	"math"
	"strconv"
	"strings"
)

// GeminiHelper provides functions for preparing requests for Gemini format.
// Kept in sync with open-sse/translator/helpers/geminiHelper.ts

// GeminiUnsupportedSchemaKeys are JSON Schema keys not supported by Gemini/Antigravity.
var GeminiUnsupportedSchemaKeys = map[string]bool{
	"minLength":             true,
	"maxLength":             true,
	"exclusiveMinimum":      true,
	"exclusiveMaximum":      true,
	"multipleOf":            true,
	"strict":                true,
	"encrypted":             true,
	"errorMessage":          true,
	"cache_control":         true,
	"minItems":              true,
	"maxItems":              true,
	"format":                true,
	"default":               true,
	"examples":              true,
	"$schema":               true,
	"$id":                   true,
	"$anchor":               true,
	"$dynamicRef":           true,
	"$dynamicAnchor":        true,
	"$vocabulary":           true,
	"$comment":              true,
	"$defs":                 true,
	"definitions":           true,
	"const":                 true,
	"$ref":                  true,
	"ref":                   true,
	"propertyNames":         true,
	"patternProperties":     true,
	"unevaluatedProperties": true,
	"unevaluatedItems":      true,
	"contains":              true,
	"minContains":           true,
	"maxContains":           true,
	"uniqueItems":           true,
	"prefixItems":           true,
	"additionalItems":       true,
	"anyOf":                 true,
	"oneOf":                 true,
	"allOf":                 true,
	"not":                   true,
	"dependencies":          true,
	"dependentSchemas":      true,
	"dependentRequired":     true,
}

// BuildGeminiTools converts OpenAI-format tools to Gemini function_declarations format.
func BuildGeminiTools(tools interface{}) interface{} {
	toolsArr, ok := tools.([]interface{})
	if !ok {
		return tools
	}

	result := make([]interface{}, 0, len(toolsArr))
	for _, tool := range toolsArr {
		toolMap, ok := tool.(map[string]interface{})
		if !ok {
			continue
		}

		if toolMap["functionDeclarations"] != nil {
			result = append(result, tool)
			continue
		}

		if toolMap["type"] == "function" {
			if fn, ok := toolMap["function"].(map[string]interface{}); ok {
				name := getStringOrDefault(fn["name"], "")
				description := getStringOrDefault(fn["description"], "")
				parameters := fn["parameters"]
				if parameters == nil {
					parameters = map[string]interface{}{"type": "object", "properties": map[string]interface{}{}}
				}

				if paramsMap, ok := parameters.(map[string]interface{}); ok {
					parameters = StripUnsupportedSchemaKeys(paramsMap)
				}

				result = append(result, map[string]interface{}{
					"name":        name,
					"description": description,
					"parameters":  parameters,
				})
			}
			continue
		}

		if name, ok := toolMap["name"].(string); ok && (toolMap["input_schema"] != nil || toolMap["description"] != nil) {
			parameters := toolMap["input_schema"]
			if parameters == nil {
				parameters = map[string]interface{}{"type": "object", "properties": map[string]interface{}{}}
			}

			if paramsMap, ok := parameters.(map[string]interface{}); ok {
				parameters = StripUnsupportedSchemaKeys(paramsMap)
			}

			result = append(result, map[string]interface{}{
				"name":        name,
				"description": getStringOrDefault(toolMap["description"], ""),
				"parameters":  parameters,
			})
			continue
		}
	}

	return result
}

// SanitizeGeminiToolName sanitizes a tool name for Gemini.
func SanitizeGeminiToolName(name string) string {
	return strings.Map(func(r rune) rune {
		if (r >= 'A' && r <= 'Z') || (r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') || r == '_' || r == '-' {
			return r
		}
		return '_'
	}, name)
}

// StripUnsupportedSchemaKeys removes unsupported keys from a schema.
func StripUnsupportedSchemaKeys(schema map[string]interface{}) map[string]interface{} {
	result := make(map[string]interface{}, len(schema))
	for k, v := range schema {
		if !GeminiUnsupportedSchemaKeys[k] {
			result[k] = v
		}
	}
	return result
}

// EnsureArrayItems ensures an array schema has an items field.
func EnsureArrayItems(schema map[string]interface{}) {
	if schema["type"] == "array" && schema["items"] == nil {
		schema["items"] = map[string]interface{}{"type": "object", "properties": map[string]interface{}{}}
	}
}

// CoerceSchemaValueShapes coerces schema value shapes for Gemini.
func CoerceSchemaValueShapes(schema interface{}) interface{} {
	if schema == nil {
		return schema
	}

	if arr, ok := schema.([]interface{}); ok {
		result := make([]interface{}, len(arr))
		for i, entry := range arr {
			result[i] = CoerceSchemaValueShapes(entry)
		}
		return result
	}

	schemaMap, ok := schema.(map[string]interface{})
	if !ok {
		return schema
	}

	result := make(map[string]interface{}, len(schemaMap))
	for k, v := range schemaMap {
		result[k] = v
	}

	booleanFields := []string{"required", "nullable", "readOnly", "writeOnly", "deprecated"}
	for _, field := range booleanFields {
		if v, ok := result[field]; ok {
			if s, ok := v.(string); ok {
				if s == "true" {
					result[field] = true
				} else if s == "false" {
					result[field] = false
				}
			}
		}
	}

	numericFields := []string{"minimum", "maximum", "exclusiveMinimum", "exclusiveMaximum", "multipleOf", "minLength", "maxLength", "minItems", "maxItems", "minProperties", "maxProperties", "minContains", "maxContains"}
	for _, field := range numericFields {
		if v, ok := result[field]; ok {
			if s, ok := v.(string); ok {
				trimmed := strings.TrimSpace(s)
				if parsed, err := strconv.ParseFloat(trimmed, 64); trimmed != "" && err == nil && !math.IsNaN(parsed) && !math.IsInf(parsed, 0) {
					if parsed == float64(int64(parsed)) {
						result[field] = int64(parsed)
					} else {
						result[field] = parsed
					}
				}
			}
		}
	}

	for _, field := range []string{"properties", "patternProperties", "definitions", "$defs", "dependentSchemas", "items", "contains", "additionalProperties", "unevaluatedProperties", "not", "if", "then", "else", "prefixItems", "anyOf", "oneOf", "allOf"} {
		if v, ok := result[field]; ok {
			result[field] = CoerceSchemaValueShapes(v)
		}
	}

	return result
}

// GeminiFunctionParameters converts a Gemini function declaration to parameters schema.
func GeminiFunctionParameters(decl map[string]interface{}) map[string]interface{} {
	params := decl["parameters"]
	if params == nil {
		params = decl["parametersJsonSchema"]
	}
	if params == nil {
		return map[string]interface{}{"type": "object", "properties": map[string]interface{}{}}
	}
	if paramsMap, ok := params.(map[string]interface{}); ok {
		return StripUnsupportedSchemaKeys(paramsMap)
	}
	return map[string]interface{}{"type": "object", "properties": map[string]interface{}{}}
}

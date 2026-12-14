package helpers

import (
	"math"
	"regexp"
	"strconv"
	"strings"
)

// SchemaCoercion provides functions for coercing and sanitizing JSON Schema tool definitions.
// Kept in sync with open-sse/translator/helpers/schemaCoercion.ts

var (
	// SCHEMA_SIZE_LIMIT_FIELDS are fields that represent integer size limits.
	schemaSizeLimitFields = map[string]bool{
		"minLength":     true,
		"maxLength":     true,
		"minItems":      true,
		"maxItems":      true,
		"minProperties": true,
		"maxProperties": true,
	}

	// NUMERIC_SCHEMA_FIELDS are all numeric schema fields that should be coerced from strings to numbers.
	numericSchemaFields = []string{
		"minimum",
		"maximum",
		"exclusiveMinimum",
		"exclusiveMaximum",
		"minLength",
		"maxLength",
		"minItems",
		"maxItems",
		"minProperties",
		"maxProperties",
		"multipleOf",
	}

	// Regex patterns that are not supported by OpenAI/Codex Responses API.
	regexLookaroundPattern     = regexp.MustCompile(`\(\?<?[=!]`)
	regexUnicodePropertyEscape = regexp.MustCompile(`(?:\\\\)*\[pP]\{`)
	unsupportedRegexSyntax     = []*regexp.Regexp{regexLookaroundPattern, regexUnicodePropertyEscape}

	// Maximum pattern length we're willing to validate.
	maxValidatedPatternLength = 4096

	// Fields that are object maps containing sub-schemas.
	regexStripObjectMapFields = []string{
		"properties",
		"patternProperties",
		"definitions",
		"$defs",
	}

	// Fields that are arrays of sub-schemas.
	regexStripArrayMapFields = []string{
		"prefixItems",
		"anyOf",
		"oneOf",
		"allOf",
	}

	nullOmissionNote = "null = omit this parameter"
)

// isPlainObject checks if a value is a plain object (map, not array/slice).
func isPlainObject(v interface{}) bool {
	if v == nil {
		return false
	}
	_, ok := v.(map[string]interface{})
	return ok
}

// hasOwn checks if a map has a key.
func hasOwn(m map[string]interface{}, key string) bool {
	_, ok := m[key]
	return ok
}

// coerceNumericString converts a numeric string to a number if possible.
func coerceNumericString(field string, value interface{}) interface{} {
	s, ok := value.(string)
	if !ok {
		return value
	}
	trimmed := strings.TrimSpace(s)
	if trimmed == "" {
		return value
	}

	parsed, err := strconv.ParseFloat(trimmed, 64)
	if err != nil || math.IsNaN(parsed) || math.IsInf(parsed, 0) {
		return value
	}

	// Size limits are integer counts. Preserve original if converting would exceed safe integer range.
	if schemaSizeLimitFields[field] && (parsed > 9007199254740991 || parsed < -9007199254740991) {
		return value
	}

	// Return as int if it's a whole number, otherwise float64.
	if parsed == float64(int64(parsed)) {
		return int64(parsed)
	}
	return parsed
}

// coerceNumericConstraints coerces numeric string fields in a schema to numbers.
func coerceNumericConstraints(schema map[string]interface{}) {
	for _, field := range numericSchemaFields {
		if v, ok := schema[field]; ok {
			schema[field] = coerceNumericString(field, v)
		}
	}
}

// CoerceSchemaNumericFields recursively coerces numeric string fields in a schema to numbers.
// Also strips unsupported regex patterns and 'default' properties.
// Kept in sync with open-sse/translator/helpers/schemaCoercion.ts coerceSchemaNumericFields.
func CoerceSchemaNumericFields(schema interface{}) interface{} {
	if schema == nil {
		return schema
	}

	// Handle arrays.
	if arr, ok := schema.([]interface{}); ok {
		result := make([]interface{}, len(arr))
		for i, entry := range arr {
			result[i] = CoerceSchemaNumericFields(entry)
		}
		return result
	}

	// Handle plain objects.
	schemaMap, ok := schema.(map[string]interface{})
	if !ok {
		return schema
	}

	// Create a copy to avoid mutating the input.
	result := make(map[string]interface{}, len(schemaMap))
	for k, v := range schemaMap {
		result[k] = v
	}

	// Fix: Strip 'default' property to prevent upstream models from eagerly injecting optional fields.
	delete(result, "default")

	// Fix: Drop unsupported regex syntax from 'pattern'.
	if hasUnsupportedRegexSyntaxValue(result["pattern"]) {
		delete(result, "pattern")
	}

	coerceNumericConstraints(result)

	// Recursively process sub-schema maps.
	for _, field := range []string{"properties", "patternProperties", "definitions", "$defs", "dependentSchemas"} {
		if v, ok := result[field].(map[string]interface{}); ok {
			coerced := make(map[string]interface{}, len(v))
			for key, subschema := range v {
				coerced[key] = CoerceSchemaNumericFields(subschema)
			}
			result[field] = coerced
		}
	}

	// Recursively process array fields.
	for _, field := range []string{"prefixItems", "anyOf", "oneOf", "allOf"} {
		if arr, ok := result[field].([]interface{}); ok {
			newArr := make([]interface{}, len(arr))
			for i, entry := range arr {
				newArr[i] = CoerceSchemaNumericFields(entry)
			}
			result[field] = newArr
		}
	}

	// Recursively process single sub-schemas.
	for _, field := range []string{"items", "contains", "additionalProperties", "unevaluatedProperties", "not", "if", "then", "else"} {
		if v, ok := result[field].(map[string]interface{}); ok {
			result[field] = CoerceSchemaNumericFields(v)
		}
	}

	// Handle prefixItems array.
	if arr, ok := result["prefixItems"].([]interface{}); ok {
		newArr := make([]interface{}, len(arr))
		for i, entry := range arr {
			newArr[i] = CoerceSchemaNumericFields(entry)
		}
		result["prefixItems"] = newArr
	}

	// Keep opaque object schemas open (add additionalProperties: true if missing).
	keepOpaqueObjectSchemasOpen(result)

	return result
}

// NormalizeClaudeToolInputSchema flattens root-level composition keywords into
// an object schema, matching the shape accepted by Anthropic's tool API.
func NormalizeClaudeToolInputSchema(schema interface{}) interface{} {
	source, ok := schema.(map[string]interface{})
	if !ok {
		return schema
	}
	hasRootUnion := false
	for _, keyword := range []string{"anyOf", "oneOf", "allOf"} {
		if _, exists := source[keyword]; exists {
			hasRootUnion = true
			break
		}
	}
	if !hasRootUnion {
		return schema
	}

	result := make(map[string]interface{}, len(source)+2)
	for key, value := range source {
		result[key] = value
	}
	properties := map[string]interface{}{}
	if current, ok := source["properties"].(map[string]interface{}); ok {
		for name, property := range current {
			properties[name] = property
		}
	}

	required := make([]interface{}, 0)
	requiredSeen := make(map[string]bool)
	mergeRequired := func(value interface{}) {
		items, ok := value.([]interface{})
		if !ok {
			return
		}
		for _, item := range items {
			name, ok := item.(string)
			if !ok || requiredSeen[name] {
				continue
			}
			requiredSeen[name] = true
			required = append(required, name)
		}
	}
	mergeRequired(source["required"])

	for _, keyword := range []string{"anyOf", "oneOf", "allOf"} {
		branches, isArray := source[keyword].([]interface{})
		delete(result, keyword)
		if !isArray {
			continue
		}
		for _, branchValue := range branches {
			branch, ok := branchValue.(map[string]interface{})
			if !ok {
				continue
			}
			switch branchType := branch["type"].(type) {
			case string:
				if branchType != "object" {
					continue
				}
			case []interface{}:
				objectType := false
				for _, item := range branchType {
					if item == "object" {
						objectType = true
						break
					}
				}
				if !objectType {
					continue
				}
			case nil:
			default:
				continue
			}
			if branchProperties, ok := branch["properties"].(map[string]interface{}); ok {
				for name, property := range branchProperties {
					if _, exists := properties[name]; !exists {
						properties[name] = property
					}
				}
			}
			if keyword == "allOf" {
				mergeRequired(branch["required"])
			}
		}
	}

	result["type"] = "object"
	result["properties"] = properties
	if len(required) > 0 {
		result["required"] = required
	}
	return result
}

// keepOpaqueObjectSchemasOpen ensures object schemas without additionalProperties get it set to true.
func keepOpaqueObjectSchemasOpen(schema map[string]interface{}) {
	if hasOwn(schema, "additionalProperties") {
		return
	}

	properties := schema["properties"]
	isObjectSchema := schema["type"] == "object" || isPlainObject(properties)
	if !isObjectSchema {
		return
	}

	if properties == nil {
		schema["properties"] = map[string]interface{}{}
		schema["additionalProperties"] = true
	} else if propMap, ok := properties.(map[string]interface{}); ok && len(propMap) == 0 {
		schema["additionalProperties"] = true
	}
}

// hasUnsupportedRegexSyntaxValue checks if a pattern contains unsupported regex syntax.
func hasUnsupportedRegexSyntaxValue(pattern interface{}) bool {
	s, ok := pattern.(string)
	if !ok {
		return false
	}
	for _, re := range unsupportedRegexSyntax {
		if re.MatchString(s) {
			return true
		}
	}
	return false
}

// StripUnsupportedRegexPatterns recursively strips unsupported regex patterns from a schema.
// Kept in sync with open-sse/translator/helpers/schemaCoercion.ts stripUnsupportedRegexPatterns.
func StripUnsupportedRegexPatterns(schema interface{}) interface{} {
	return stripRegexPatternsWhere(schema, hasUnsupportedRegexSyntaxValue)
}

// isMalformedRegex checks if a pattern is a malformed regex.
func isMalformedRegex(pattern interface{}) bool {
	s, ok := pattern.(string)
	if !ok || len(s) > maxValidatedPatternLength {
		return false
	}
	_, err := regexp.Compile(s)
	return err != nil
}

// StripInvalidRegexPatterns recursively strips invalid regex patterns from a schema.
// Kept in sync with open-sse/translator/helpers/schemaCoercion.ts stripInvalidRegexPatterns.
func StripInvalidRegexPatterns(schema interface{}, stats *struct{ Removed int }) interface{} {
	return stripRegexPatternsWhere(schema, func(pattern interface{}) bool {
		if !isMalformedRegex(pattern) {
			return false
		}
		if stats != nil {
			stats.Removed++
		}
		return true
	})
}

func stripRegexPatternsWhere(schema interface{}, shouldStrip func(interface{}) bool) interface{} {
	if arr, ok := schema.([]interface{}); ok {
		result := make([]interface{}, len(arr))
		for i, entry := range arr {
			result[i] = stripRegexPatternsWhere(entry, shouldStrip)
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

	if shouldStrip(result["pattern"]) {
		delete(result, "pattern")
	}

	for _, field := range regexStripObjectMapFields {
		if m, ok := result[field].(map[string]interface{}); ok {
			result[field] = stripRegexPatternsWhere(m, shouldStrip)
		}
	}

	for _, field := range regexStripArrayMapFields {
		if arr, ok := result[field].([]interface{}); ok {
			newArr := make([]interface{}, len(arr))
			for i, entry := range arr {
				newArr[i] = stripRegexPatternsWhere(entry, shouldStrip)
			}
			result[field] = newArr
		}
	}

	for _, field := range []string{"items", "additionalProperties", "unevaluatedProperties", "not"} {
		if m, ok := result[field].(map[string]interface{}); ok {
			result[field] = stripRegexPatternsWhere(m, shouldStrip)
		}
	}

	return result
}

// SanitizeToolDescription sanitizes a tool's description field.
// Kept in sync with open-sse/translator/helpers/schemaCoercion.ts sanitizeToolDescription.
func SanitizeToolDescription(tool interface{}) interface{} {
	if !isPlainObject(tool) {
		return tool
	}

	toolMap := tool.(map[string]interface{})
	result := make(map[string]interface{}, len(toolMap))
	for k, v := range toolMap {
		result[k] = v
	}

	if fn, ok := result["function"].(map[string]interface{}); ok {
		if desc, ok := fn["description"]; ok {
			if sanitized := sanitizeDescriptionValue(desc); sanitized != nil {
				newFn := make(map[string]interface{}, len(fn))
				for k, v := range fn {
					newFn[k] = v
				}
				newFn["description"] = sanitized
				result["function"] = newFn
			}
		}
	}

	if _, ok := result["function"]; !ok {
		if desc, ok := result["description"]; ok {
			if sanitized := sanitizeDescriptionValue(desc); sanitized != nil {
				result["description"] = sanitized
			}
		}
	}

	if decls, ok := result["functionDeclarations"].([]interface{}); ok {
		newDecls := make([]interface{}, len(decls))
		for i, decl := range decls {
			if declMap, ok := decl.(map[string]interface{}); ok {
				if desc, ok := declMap["description"]; ok {
					if sanitized := sanitizeDescriptionValue(desc); sanitized != nil {
						newDecl := make(map[string]interface{}, len(declMap))
						for k, v := range declMap {
							newDecl[k] = v
						}
						newDecl["description"] = sanitized
						newDecls[i] = newDecl
						continue
					}
				}
			}
			newDecls[i] = decl
		}
		result["functionDeclarations"] = newDecls
	}

	return result
}

func sanitizeDescriptionValue(value interface{}) interface{} {
	if value == nil {
		return ""
	}
	if s, ok := value.(string); ok {
		return s
	}
	return nil
}

// CoerceToolSchemas coerces numeric fields in tool schemas.
// Kept in sync with open-sse/translator/helpers/schemaCoercion.ts coerceToolSchemas.
func CoerceToolSchemas(tools interface{}) interface{} {
	arr, ok := tools.([]interface{})
	if !ok {
		return tools
	}

	result := make([]interface{}, len(arr))
	for i, tool := range arr {
		if !isPlainObject(tool) {
			result[i] = tool
			continue
		}

		toolMap := tool.(map[string]interface{})
		resultTool := make(map[string]interface{}, len(toolMap))
		for k, v := range toolMap {
			resultTool[k] = v
		}

		// Handle function.parameters
		if fn, ok := resultTool["function"].(map[string]interface{}); ok {
			if params, ok := fn["parameters"]; ok {
				newFn := make(map[string]interface{}, len(fn))
				for k, v := range fn {
					newFn[k] = v
				}
				newFn["parameters"] = CoerceSchemaNumericFields(params)
				resultTool["function"] = newFn
			}
		}

		// Handle input_schema
		if _, ok := resultTool["input_schema"]; ok {
			resultTool["input_schema"] = CoerceSchemaNumericFields(resultTool["input_schema"])
		}

		// Handle top-level parameters (for non-function tools)
		if params, ok := resultTool["parameters"]; ok && resultTool["function"] == nil {
			resultTool["parameters"] = CoerceSchemaNumericFields(params)
		}

		// Handle functionDeclarations (Gemini-style)
		if decls, ok := resultTool["functionDeclarations"].([]interface{}); ok {
			newDecls := make([]interface{}, len(decls))
			for j, decl := range decls {
				if declMap, ok := decl.(map[string]interface{}); ok {
					if params, ok := declMap["parameters"]; ok {
						newDecl := make(map[string]interface{}, len(declMap))
						for k, v := range declMap {
							newDecl[k] = v
						}
						newDecl["parameters"] = CoerceSchemaNumericFields(params)
						newDecls[j] = newDecl
						continue
					}
				}
				newDecls[j] = decl
			}
			resultTool["functionDeclarations"] = newDecls
		}

		result[i] = resultTool
	}

	return result
}

// SanitizeToolId sanitizes a tool ID to be safe for use.
// Kept in sync with open-sse/translator/helpers/schemaCoercion.ts sanitizeToolId.
func SanitizeToolId(id string) string {
	// Replace invalid characters with underscore.
	return strings.Map(func(r rune) rune {
		if (r >= 'A' && r <= 'Z') || (r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') || r == '_' || r == '-' {
			return r
		}
		return '_'
	}, id)
}

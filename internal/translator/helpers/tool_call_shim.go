package helpers

import (
	"encoding/json"
	"regexp"
	"strings"
)

// ToolSchema represents a tool's JSON schema.
type ToolSchema map[string]interface{}

// ShimFn is a function that transforms tool input based on its schema.
type ShimFn func(input interface{}, schema ToolSchema) interface{}

// coerceToArray converts a value to an array, handling various input types.
// Kept in sync with open-sse/translator/helpers/toolCallShim.ts coerceToArray.
func coerceToArray(v interface{}) []interface{} {
	if arr, ok := v.([]interface{}); ok {
		return arr
	}
	if v == nil {
		return []interface{}{}
	}
	if s, ok := v.(string); ok {
		if s == "" {
			return []interface{}{}
		}
		var parsed interface{}
		if err := json.Unmarshal([]byte(s), &parsed); err == nil {
			if arr, ok := parsed.([]interface{}); ok {
				return arr
			}
		}
		return []interface{}{}
	}
	// Plain object or other non-array → empty
	return []interface{}{}
}

// READ_MAX_LIMIT is the maximum limit for Claude Code's Read tool.
// Kept in sync with open-sse/translator/helpers/toolCallShim.ts READ_MAX_LIMIT.
const READ_MAX_LIMIT = 2000

var pdfPagesPattern = regexp.MustCompile(`^\d+(?:-\d+)?$`)

// READ_PATH_KEYS are the possible keys for file paths in Read tool arguments.
// Kept in sync with open-sse/translator/helpers/toolCallShim.ts READ_PATH_KEYS.
var READ_PATH_KEYS = []string{"file_path", "filePath", "path"}

// isValidPdfPagesArg checks if a pages argument is valid for a PDF file.
// Kept in sync with open-sse/translator/helpers/toolCallShim.ts isValidPdfPagesArg.
func isValidPdfPagesArg(filePath interface{}, pages interface{}) bool {
	filePathStr, ok := filePath.(string)
	if !ok {
		return false
	}
	if !strings.HasSuffix(strings.ToLower(filePathStr), ".pdf") {
		return false
	}
	pagesStr, ok := pages.(string)
	if !ok {
		return false
	}
	return pdfPagesPattern.MatchString(pagesStr)
}

// findToolCallSchema finds a tool's schema by name (case-insensitive fallback).
// Kept in sync with open-sse/translator/helpers/toolCallShim.ts findToolCallSchema.
func FindToolCallSchema(name string, schemas map[string]ToolSchema) (ToolSchema, bool) {
	if schemas == nil {
		return nil, false
	}
	// Exact match first
	if schema, ok := schemas[name]; ok {
		return schema, true
	}
	// Case-insensitive fallback
	lower := strings.ToLower(name)
	for key, schema := range schemas {
		if strings.ToLower(key) == lower {
			return schema, true
		}
	}
	return nil, false
}

// sanitizeFilePathArg normalizes file path arguments.
// Kept in sync with open-sse/translator/helpers/toolCallShim.ts sanitizeFilePathArg.
func sanitizeFilePathArg(args map[string]interface{}, schema ToolSchema) {
	var declared []string
	if props, ok := schema["properties"].(map[string]interface{}); ok {
		for _, key := range READ_PATH_KEYS {
			if _, ok := props[key]; ok {
				declared = append(declared, key)
			}
		}
	}

	isPath := func(value interface{}) (string, bool) {
		if s, ok := value.(string); ok && len(s) > 0 {
			return s, true
		}
		return "", false
	}

	// Find the first valid path
	var path string
	for _, key := range append(declared, READ_PATH_KEYS...) {
		if p, ok := isPath(args[key]); ok {
			path = p
			break
		}
	}
	if path == "" {
		return
	}

	if len(declared) > 0 {
		// Prefer the client's declared field
		for _, key := range READ_PATH_KEYS {
			if containsString(declared, key) {
				if _, ok := isPath(args[key]); !ok {
					args[key] = path
				}
			} else {
				delete(args, key)
			}
		}
		return
	}

	// No recognizable client path schema: mirror into file_path and filePath, drop path alias
	args["file_path"] = path
	args["filePath"] = path
	if _, ok := args["path"].(string); ok {
		delete(args, "path")
	}
}

// containsString checks if a slice contains a string.
func containsString(slice []string, s string) bool {
	for _, item := range slice {
		if item == s {
			return true
		}
	}
	return false
}

// sanitizeReadArgs sanitizes Read tool arguments.
// Kept in sync with open-sse/translator/helpers/toolCallShim.ts sanitizeReadArgs.
func sanitizeReadArgs(args map[string]interface{}, schema ToolSchema) {
	sanitizeFilePathArg(args, schema)

	// Coerce numeric-string limit/offset
	if limitStr, ok := args["limit"].(string); ok {
		if isNumericString(limitStr) {
			args["limit"] = parseIntOrZero(limitStr)
		}
	}
	if offsetStr, ok := args["offset"].(string); ok {
		if isNumericString(offsetStr) {
			args["offset"] = parseIntOrZero(offsetStr)
		}
	}

	if limit, ok := args["limit"].(float64); ok {
		if limit > READ_MAX_LIMIT {
			args["limit"] = float64(READ_MAX_LIMIT)
		}
		if limit < 1 {
			delete(args, "limit")
		}
	}
	if offset, ok := args["offset"].(float64); ok {
		if offset < 0 {
			args["offset"] = float64(0)
		}
	}

	if _, ok := args["pages"]; ok {
		filePath := args["file_path"]
		if filePath == nil {
			filePath = args["filePath"]
		}
		if filePath == nil {
			filePath = args["path"]
		}
		if !isValidPdfPagesArg(filePath, args["pages"]) {
			delete(args, "pages")
		}
	}
}

// isNumericString checks if a string contains only digits.
func isNumericString(s string) bool {
	for _, r := range s {
		if r < '0' || r > '9' {
			return false
		}
	}
	return len(s) > 0
}

// parseIntOrZero parses a string to int, returning 0 on failure.
func parseIntOrZero(s string) float64 {
	var result float64
	for _, r := range s {
		result = result*10 + float64(r-'0')
	}
	return result
}

// asRecord converts a value to a map if possible.
func asRecord(v interface{}) (map[string]interface{}, bool) {
	if v == nil {
		return nil, false
	}
	if m, ok := v.(ToolSchema); ok {
		return map[string]interface{}(m), true
	}
	if m, ok := v.(map[string]interface{}); ok {
		return m, true
	}
	return nil, false
}

// declaredTypes extracts type declarations from a schema.
// Kept in sync with open-sse/translator/helpers/toolCallShim.ts declaredTypes.
func declaredTypes(schema interface{}) []string {
	rec, ok := asRecord(schema)
	if !ok {
		return nil
	}
	typeVal, ok := rec["type"]
	if !ok {
		return nil
	}
	if s, ok := typeVal.(string); ok {
		return []string{s}
	}
	if arr, ok := typeVal.([]interface{}); ok {
		result := make([]string, 0, len(arr))
		for _, v := range arr {
			if s, ok := v.(string); ok {
				result = append(result, s)
			}
		}
		return result
	}
	return nil
}

// declaresStructuredProperty checks if a schema declares array/object properties.
// Kept in sync with open-sse/translator/helpers/toolCallShim.ts declaresStructuredProperty.
func declaresStructuredProperty(schema ToolSchema) bool {
	props, ok := asRecord(schema["properties"])
	if !ok {
		return false
	}
	for _, prop := range props {
		types := declaredTypes(prop)
		hasString := false
		for _, t := range types {
			if t == "string" {
				hasString = true
				break
			}
		}
		if !hasString {
			for _, t := range types {
				if t == "array" || t == "object" {
					return true
				}
			}
		}
	}
	return false
}

// decodeStructuredString decodes a JSON string if the schema expects array/object.
// Kept in sync with open-sse/translator/helpers/toolCallShim.ts decodeStructuredString.
func decodeStructuredString(value string, types []string) (interface{}, bool) {
	wantArray := false
	wantObject := false
	hasString := false
	for _, t := range types {
		if t == "string" {
			hasString = true
		} else if t == "array" {
			wantArray = true
		} else if t == "object" {
			wantObject = true
		}
	}
	if hasString || (!wantArray && !wantObject) {
		return nil, false
	}

	var parsed interface{}
	if err := json.Unmarshal([]byte(value), &parsed); err != nil {
		return nil, false
	}

	if wantArray {
		if _, ok := parsed.([]interface{}); ok {
			return parsed, true
		}
	}
	if wantObject {
		if _, ok := parsed.(map[string]interface{}); ok {
			return parsed, true
		}
	}
	return nil, false
}

// repairValue recursively repairs a value against its schema.
// Kept in sync with open-sse/translator/helpers/toolCallShim.ts repairValue.
func repairValue(value interface{}, schema interface{}, changed *bool) interface{} {
	if s, ok := value.(string); ok {
		parsed, ok := decodeStructuredString(s, declaredTypes(schema))
		if !ok {
			return value
		}
		*changed = true
		return repairValue(parsed, schema, changed)
	}

	if arr, ok := value.([]interface{}); ok {
		schemaRec, ok := asRecord(schema)
		if !ok {
			return value
		}
		items, ok := asRecord(schemaRec["items"])
		if !ok {
			return value
		}
		result := make([]interface{}, len(arr))
		for i, v := range arr {
			result[i] = repairValue(v, items, changed)
		}
		return result
	}

	obj, ok := asRecord(value)
	if !ok {
		return value
	}
	schemaRec, ok := asRecord(schema)
	if !ok {
		return value
	}
	props, ok := asRecord(schemaRec["properties"])
	if !ok {
		return value
	}

	out := make(map[string]interface{}, len(obj))
	for k, v := range obj {
		out[k] = v
	}
	for key := range props {
		if _, ok := out[key]; ok {
			out[key] = repairValue(out[key], props[key], changed)
		}
	}
	return out
}

// RepairToolArguments repairs tool arguments that were sent as JSON-in-a-string.
// Kept in sync with open-sse/translator/helpers/toolCallShim.ts repairToolArguments.
func RepairToolArguments(raw string, schema ToolSchema) string {
	if schema == nil || raw == "" {
		return raw
	}

	changed := false
	var value interface{}
	// Try parsing as JSON
	if err := json.Unmarshal([]byte(raw), &value); err != nil {
		return raw
	}

	// If it's a string, try parsing again (double-encoded)
	if s, ok := value.(string); ok {
		var parsed interface{}
		if err := json.Unmarshal([]byte(s), &parsed); err == nil {
			if _, ok := parsed.(map[string]interface{}); ok {
				value = parsed
				changed = true
			}
		}
	}

	repaired := repairValue(value, schema, &changed)
	if !changed {
		return raw
	}

	repairedBytes, err := json.Marshal(repaired)
	if err != nil {
		return raw
	}
	return string(repairedBytes)
}

// TOOL_SHIMS maps tool names to their shim functions.
// Kept in sync with open-sse/translator/helpers/toolCallShim.ts TOOL_SHIMS.
var TOOL_SHIMS = map[string]ShimFn{
	"Read": func(input interface{}, schema ToolSchema) interface{} {
		if input == nil {
			return input
		}
		obj, ok := input.(map[string]interface{})
		if !ok {
			return input
		}
		patched := make(map[string]interface{}, len(obj))
		for k, v := range obj {
			patched[k] = v
		}
		sanitizeReadArgs(patched, schema)
		return patched
	},
	"submit_pr_review": func(input interface{}, schema ToolSchema) interface{} {
		if input == nil {
			return input
		}
		obj, ok := input.(map[string]interface{})
		if !ok {
			return input
		}
		patched := make(map[string]interface{}, len(obj))
		for k, v := range obj {
			patched[k] = v
		}
		for _, key := range []string{"functionalChanges", "findings"} {
			patched[key] = coerceToArray(patched[key])
		}
		return patched
	},
}

// resolveToolCallShim finds a shim for a tool name (case-insensitive).
// Kept in sync with open-sse/translator/helpers/toolCallShim.ts resolveToolCallShim.
func resolveToolCallShim(name string) (ShimFn, bool) {
	if name == "" {
		return nil, false
	}
	if fn, ok := TOOL_SHIMS[name]; ok {
		return fn, true
	}
	lower := strings.ToLower(name)
	for key, fn := range TOOL_SHIMS {
		if strings.ToLower(key) == lower {
			return fn, true
		}
	}
	return nil, false
}

// HasToolCallShim checks if a tool has a shim or declares structured properties.
// Kept in sync with open-sse/translator/helpers/toolCallShim.ts hasToolCallShim.
func HasToolCallShim(name string, schema ToolSchema) bool {
	if fn, ok := resolveToolCallShim(name); ok {
		return fn != nil
	}
	return declaresStructuredProperty(schema)
}

// ApplyToolCallShimToBuffer applies the registered shim to a tool call's raw arguments buffer.
// Kept in sync with open-sse/translator/helpers/toolCallShim.ts applyToolCallShimToBuffer.
func ApplyToolCallShimToBuffer(name, raw string, schema ToolSchema) string {
	shim, ok := resolveToolCallShim(name)
	if !ok {
		return RepairToolArguments(raw, schema)
	}

	// Repair double-encoded arguments first
	raw = RepairToolArguments(raw, schema)

	var parsed interface{}
	if raw != "" {
		if err := json.Unmarshal([]byte(raw), &parsed); err != nil {
			parsed = map[string]interface{}{}
		}
	} else {
		parsed = map[string]interface{}{}
	}

	patched := shim(parsed, schema)
	patchedBytes, err := json.Marshal(patched)
	if err != nil {
		return "{}"
	}
	return string(patchedBytes)
}

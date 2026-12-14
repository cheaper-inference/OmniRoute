package helpers

import (
	"errors"
)

// SchemaPreparationError represents an error during schema preparation.
type SchemaPreparationError struct {
	Code     string
	Location string
}

func (e *SchemaPreparationError) Error() string {
	return "schema preparation error: " + e.Code + " at " + e.Location
}

// IsSchemaPreparationError checks if an error is a SchemaPreparationError.
func IsSchemaPreparationError(err error) bool {
	var spe *SchemaPreparationError
	return errors.As(err, &spe)
}

// SchemaLimits defines the bounds for schema expansion.
type SchemaLimits struct {
	MaxDepth        int
	MaxNodes        int
	MaxBytes        int
	MaxRequestNodes int
	MaxRequestBytes int
}

// DefaultSchemaLimits returns the default schema limits.
// Kept in sync with open-sse/translator/helpers/schemaBudget.ts SCHEMA_LIMITS.
func DefaultSchemaLimits() SchemaLimits {
	return SchemaLimits{
		MaxDepth:        64,
		MaxNodes:        10_000,
		MaxBytes:        256 * 1024,
		MaxRequestNodes: 50_000,
		MaxRequestBytes: 2 * 1024 * 1024,
	}
}

// SchemaBudget tracks schema expansion costs across a request.
// Kept in sync with open-sse/translator/helpers/schemaBudget.ts SchemaBudget.
type SchemaBudget struct {
	Limits SchemaLimits
	Nodes  int
	Bytes  int
}

// CreateSchemaBudget creates a new schema budget with optional limit overrides.
// Kept in sync with open-sse/translator/helpers/schemaBudget.ts createSchemaBudget.
func CreateSchemaBudget(overrides SchemaLimits) *SchemaBudget {
	limits := DefaultSchemaLimits()
	if overrides.MaxDepth > 0 {
		limits.MaxDepth = overrides.MaxDepth
	}
	if overrides.MaxNodes > 0 {
		limits.MaxNodes = overrides.MaxNodes
	}
	if overrides.MaxBytes > 0 {
		limits.MaxBytes = overrides.MaxBytes
	}
	if overrides.MaxRequestNodes > 0 {
		limits.MaxRequestNodes = overrides.MaxRequestNodes
	}
	if overrides.MaxRequestBytes > 0 {
		limits.MaxRequestBytes = overrides.MaxRequestBytes
	}
	return &SchemaBudget{
		Limits: limits,
		Nodes:  0,
		Bytes:  0,
	}
}

// SchemaMeter charges schema expansion costs against a budget.
// Kept in sync with open-sse/translator/helpers/schemaBudget.ts SchemaMeter.
type SchemaMeter struct {
	budget     *SchemaBudget
	location   string
	localNodes int
	localBytes int
}

// CreateSchemaMeter creates a new schema meter for a specific location.
// Kept in sync with open-sse/translator/helpers/schemaBudget.ts createSchemaMeter.
func CreateSchemaMeter(budget *SchemaBudget, location string) *SchemaMeter {
	return &SchemaMeter{
		budget:     budget,
		location:   location,
		localNodes: 0,
		localBytes: 0,
	}
}

// Value charges one expanded value at the given depth.
// Kept in sync with open-sse/translator/helpers/schemaBudget.ts SchemaMeter.value.
func (m *SchemaMeter) Value(value interface{}, depth int) error {
	if depth > m.budget.Limits.MaxDepth {
		return &SchemaPreparationError{Code: "schema_depth", Location: m.location}
	}

	nodeCost := 1
	byteCost := 1
	if s, ok := value.(string); ok {
		byteCost = len(s)
	}

	m.localNodes += nodeCost
	m.localBytes += byteCost
	m.budget.Nodes += nodeCost
	m.budget.Bytes += byteCost

	if m.localNodes > m.budget.Limits.MaxNodes ||
		m.localBytes > m.budget.Limits.MaxBytes ||
		m.budget.Nodes > m.budget.Limits.MaxRequestNodes ||
		m.budget.Bytes > m.budget.Limits.MaxRequestBytes {
		return &SchemaPreparationError{Code: "schema_size", Location: m.location}
	}
	return nil
}

// Key charges one expanded object key.
// Kept in sync with open-sse/translator/helpers/schemaBudget.ts SchemaMeter.key.
func (m *SchemaMeter) Key(key string) error {
	byteCost := len(key)
	m.localBytes += byteCost
	m.budget.Bytes += byteCost

	if m.localNodes > m.budget.Limits.MaxNodes ||
		m.localBytes > m.budget.Limits.MaxBytes ||
		m.budget.Nodes > m.budget.Limits.MaxRequestNodes ||
		m.budget.Bytes > m.budget.Limits.MaxRequestBytes {
		return &SchemaPreparationError{Code: "schema_size", Location: m.location}
	}
	return nil
}

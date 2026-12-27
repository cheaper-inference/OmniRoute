package store

import (
	"database/sql"
	"encoding/json"
	"errors"
	"fmt"
)

// Combo represents a combo route row matching OmniRoute's real combos schema.
type Combo struct {
	ID      string
	Name    string
	Data    string
	Enabled bool
}

func decodeComboEnabled(raw string) bool {
	var parsed struct {
		Enabled *bool `json:"enabled"`
	}
	if err := json.Unmarshal([]byte(raw), &parsed); err != nil || parsed.Enabled == nil {
		return true
	}
	return *parsed.Enabled
}

// GetComboByName fetches a combo by its name.
func GetComboByName(db *DB, name string) (*Combo, error) {
	row := db.QueryRow(`
		SELECT id, name, data FROM combos WHERE name = ?
	`, name)
	var c Combo
	if err := row.Scan(&c.ID, &c.Name, &c.Data); err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return nil, nil
		}
		return nil, fmt.Errorf("combos: get by name: %w", err)
	}
	c.Enabled = decodeComboEnabled(c.Data)
	return &c, nil
}

// ListCombos returns all combos.
func ListCombos(db *DB) ([]*Combo, error) {
	rows, err := db.Query(`SELECT id, name, data FROM combos`)
	if err != nil {
		return nil, fmt.Errorf("combos: list: %w", err)
	}
	defer rows.Close()

	combos := make([]*Combo, 0)
	for rows.Next() {
		var c Combo
		if err := rows.Scan(&c.ID, &c.Name, &c.Data); err != nil {
			return nil, fmt.Errorf("combos: scan: %w", err)
		}
		c.Enabled = decodeComboEnabled(c.Data)
		combos = append(combos, &c)
	}
	if err := rows.Err(); err != nil {
		return nil, fmt.Errorf("combos: iterate: %w", err)
	}
	return combos, nil
}

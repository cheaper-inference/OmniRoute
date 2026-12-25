package store

import (
	"database/sql"
	"errors"
	"fmt"
)

// Combo represents a combo route row.
type Combo struct {
	ID      string
	Name    string
	Models  string
	Enabled bool
}

// GetComboByName fetches a combo by its name.
func GetComboByName(db *DB, name string) (*Combo, error) {
	row := db.QueryRow(`
		SELECT id, name, models, enabled FROM combos WHERE name = ?
	`, name)
	var c Combo
	var enabled int
	if err := row.Scan(&c.ID, &c.Name, &c.Models, &enabled); err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return nil, nil
		}
		return nil, fmt.Errorf("combos: get by name: %w", err)
	}
	c.Enabled = enabled == 1
	return &c, nil
}

// ListCombos returns all combos.
func ListCombos(db *DB) ([]*Combo, error) {
	rows, err := db.Query(`SELECT id, name, models, enabled FROM combos`)
	if err != nil {
		return nil, fmt.Errorf("combos: list: %w", err)
	}
	defer rows.Close()

	combos := make([]*Combo, 0)
	for rows.Next() {
		var c Combo
		var enabled int
		if err := rows.Scan(&c.ID, &c.Name, &c.Models, &enabled); err != nil {
			return nil, fmt.Errorf("combos: scan: %w", err)
		}
		c.Enabled = enabled == 1
		combos = append(combos, &c)
	}
	if err := rows.Err(); err != nil {
		return nil, fmt.Errorf("combos: iterate: %w", err)
	}
	return combos, nil
}

package store

import (
	"database/sql"
	"errors"
	"fmt"
)

// Account represents a provider connection account row.
type Account struct {
	ID          string
	Provider    string
	AuthType    string
	APIKey      sql.NullString
	AccessToken sql.NullString
	Priority    int
	IsActive    bool
	Label       sql.NullString
}

// GetAccountByID fetches an account by its ID.
func GetAccountByID(db *DB, id string) (*Account, error) {
	row := db.QueryRow(`
		SELECT id, provider, auth_type, api_key, access_token, priority, is_active, COALESCE(display_name, name, '')
		FROM provider_connections WHERE id = ?
	`, id)
	var a Account
	if err := row.Scan(&a.ID, &a.Provider, &a.AuthType, &a.APIKey, &a.AccessToken, &a.Priority, &a.IsActive, &a.Label); err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return nil, nil
		}
		return nil, fmt.Errorf("accounts: get by id: %w", err)
	}
	return &a, nil
}

// ListActiveAccounts returns all active accounts for a given provider.
func ListActiveAccounts(db *DB, provider string) ([]*Account, error) {
	rows, err := db.Query(`
		SELECT id, provider, auth_type, api_key, access_token, priority, is_active, COALESCE(display_name, name, '')
		FROM provider_connections WHERE provider = ? AND is_active = 1
	`, provider)
	if err != nil {
		return nil, fmt.Errorf("accounts: list active: %w", err)
	}
	defer rows.Close()

	accounts := make([]*Account, 0)
	for rows.Next() {
		var a Account
		if err := rows.Scan(&a.ID, &a.Provider, &a.AuthType, &a.APIKey, &a.AccessToken, &a.Priority, &a.IsActive, &a.Label); err != nil {
			return nil, fmt.Errorf("accounts: scan: %w", err)
		}
		accounts = append(accounts, &a)
	}
	if err := rows.Err(); err != nil {
		return nil, fmt.Errorf("accounts: iterate: %w", err)
	}
	return accounts, nil
}

package store

import (
	"database/sql"
	"fmt"
)

// APIKey represents an API key row.
type APIKey struct {
	ID        string
	KeyHash   string
	OwnerID   sql.NullString
	IsActive  bool
	CreatedAt string
}

// GetAPIKeyByHash fetches an API key by its hash.
func GetAPIKeyByHash(db *DB, keyHash string) (*APIKey, error) {
	row := db.QueryRow(`
		SELECT id, key_hash, owner_id, is_active, created_at
		FROM api_keys WHERE key_hash = ?
	`, keyHash)
	var k APIKey
	var ownerID sql.NullString
	var isActive int
	if err := row.Scan(&k.ID, &k.KeyHash, &ownerID, &isActive, &k.CreatedAt); err != nil {
		if err == sql.ErrNoRows {
			return nil, nil
		}
		return nil, fmt.Errorf("apikeys: get by hash: %w", err)
	}
	k.OwnerID = ownerID
	k.IsActive = isActive == 1
	return &k, nil
}

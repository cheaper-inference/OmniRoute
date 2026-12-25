package store

import (
	"database/sql"
	"errors"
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
		if errors.Is(err, sql.ErrNoRows) {
			return nil, nil
		}
		return nil, fmt.Errorf("apikeys: get by hash: %w", err)
	}
	k.OwnerID = ownerID
	k.IsActive = isActive == 1
	return &k, nil
}

// SSOIdentity represents an SSO identity row.
type SSOIdentity struct {
	ID        string
	Provider  string
	Subject   string
	Email     sql.NullString
	ShadowKey sql.NullString
	CreatedAt string
	UpdatedAt string
}

// GetSSOShadowSecret fetches the shadow secret for an SSO identity.
func GetSSOShadowSecret(db *DB, subjectID string) (string, error) {
	row := db.QueryRow(`
		SELECT shadow_key FROM sso_identities WHERE id = ? AND shadow_key IS NOT NULL
	`, subjectID)
	var shadowKey sql.NullString
	if err := row.Scan(&shadowKey); err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return "", nil
		}
		return "", fmt.Errorf("sso: get shadow secret: %w", err)
	}
	return shadowKey.String, nil
}

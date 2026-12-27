package store

import (
	"database/sql"
	"errors"
	"fmt"
	"strings"
)

// APIKey represents an API key row matching OmniRoute's real api_keys schema.
type APIKey struct {
	ID        string
	KeyHash   string
	IsActive  bool
	ExpiresAt string
	CreatedAt string
}

// GetAPIKeyByHash fetches an API key by its hash.
func GetAPIKeyByHash(db *DB, keyHash string) (*APIKey, error) {
	row := db.QueryRow(`
		SELECT id, key_hash, is_active, expires_at, created_at
		FROM api_keys WHERE key_hash = ?
	`, keyHash)
	var k APIKey
	var isActive int
	var expiresAt sql.NullString
	if err := row.Scan(&k.ID, &k.KeyHash, &isActive, &expiresAt, &k.CreatedAt); err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return nil, nil
		}
		return nil, fmt.Errorf("apikeys: get by hash: %w", err)
	}
	k.IsActive = isActive == 1
	if expiresAt.Valid {
		k.ExpiresAt = expiresAt.String
	}
	return &k, nil
}

// SSOIdentity represents an SSO identity row matching migration 222.
type SSOIdentity struct {
	OID      string
	APIKeyID string
}

// GetSSOShadowSecret fetches and decrypts the shadow API key secret for an SSO
// identity (matching src/lib/db/ssoIdentities.ts::getSsoShadowSecret).
func GetSSOShadowSecret(db *DB, oid string) (string, error) {
	if strings.TrimSpace(oid) == "" {
		return "", nil
	}
	row := db.QueryRow(`
		SELECT k.key
		FROM sso_identities s
		INNER JOIN api_keys k ON k.id = s.api_key_id
		WHERE s.oid = ? AND k.is_active != 0 AND k.is_banned != 1 AND k.revoked_at IS NULL
	`, oid)
	var rawKey sql.NullString
	if err := row.Scan(&rawKey); err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return "", nil
		}
		return "", fmt.Errorf("sso: get shadow secret: %w", err)
	}
	if !rawKey.Valid || rawKey.String == "" {
		return "", nil
	}
	secret, err := DecryptField(rawKey.String)
	if err != nil {
		return "", fmt.Errorf("sso: decrypt shadow secret: %w", err)
	}
	return secret, nil
}

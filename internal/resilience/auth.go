// Package resilience provides concurrency control, circuit breaking, rate limiting,
// request deduplication, and authentication utilities for the OmniRoute gateway.
package resilience

import (
	"context"
	"crypto/hmac"
	"crypto/rand"
	"crypto/sha256"
	"crypto/subtle"
	"database/sql"
	"encoding/hex"
	"errors"
	"fmt"
	"net/http"
	"path/filepath"
	"slices"
	"strings"
	"sync"
	"time"

	"omniroute/internal/store"
)

type authContextKey struct{}

// AuthConfig holds configuration for authentication.
type AuthConfig struct {
	RequireAPIKey     bool
	APIKeyPrefix      string
	ManagementKeyHash string // Hashed management API key
	LoopbackOnly      bool   // Only allow loopback for keyless access
	Secret            string // Secret for API key hashing
}

// DefaultAuthConfig returns the default authentication configuration.
func DefaultAuthConfig() AuthConfig {
	return AuthConfig{
		RequireAPIKey: false,
		APIKeyPrefix:  "sk-",
		LoopbackOnly:  true,
		Secret:        "omniroute-api-key-secret-change-in-production",
	}
}

// AuthResult represents the result of authentication.
type AuthResult struct {
	Authenticated bool
	APIKeyID      string
	KeyType       string // "management", "client", "sso"
	Error         error
}

// Authenticator handles API key authentication.
type Authenticator struct {
	config AuthConfig
	db     *store.DB
}

// NewAuthenticator creates a new authenticator.
func NewAuthenticator(config AuthConfig, db *store.DB) *Authenticator {
	return &Authenticator{
		config: config,
		db:     db,
	}
}

// HashAPIKey hashes an API key using HMAC-SHA256 with a secret.
// The secret should be stored securely (e.g., in environment variable).
func HashAPIKey(key, secret string) string {
	h := hmac.New(sha256.New, []byte(secret))
	h.Write([]byte(key))
	return fmt.Sprintf("sha256:%x", h.Sum(nil))
}

// FingerprintAPIKey returns the unprefixed lowercase hex SHA-256 digest of rawKey,
// matching gateway.HashAPIKeySHA256 and TypeScript opaqueTokenFingerprint().
func FingerprintAPIKey(rawKey string) string {
	sum := sha256.Sum256([]byte(rawKey))
	return hex.EncodeToString(sum[:])
}

// ErrAPIKeyEncryptionFailed indicates that StoreAPIKey refused to write a
// plaintext API key because STORAGE_ENCRYPTION_KEY is configured but
// encryption failed or did not produce an enc:v1: envelope.
var ErrAPIKeyEncryptionFailed = errors.New("resilience: refusing to store API key in plaintext while encryption is enabled")

// VerifyAPIKey verifies an API key against its hash using constant-time comparison.
func VerifyAPIKey(key, keyHash, secret string) bool {
	expectedHash := HashAPIKey(key, secret)
	return subtle.ConstantTimeCompare([]byte(expectedHash), []byte(keyHash)) == 1
}

// ExtractAPIKey extracts the API key from the request headers.
// Checks Authorization: Bearer, x-api-key, x-goog-api-key.
func ExtractAPIKey(r *http.Request) string {
	// Authorization: Bearer <key>
	auth := r.Header.Get("Authorization")
	if after, ok := strings.CutPrefix(auth, "Bearer "); ok {
		return after
	}

	// x-api-key
	if key := r.Header.Get("x-api-key"); key != "" {
		return key
	}

	// x-goog-api-key (for Google AI compatibility)
	if key := r.Header.Get("x-goog-api-key"); key != "" {
		return key
	}

	return ""
}

// IsLoopbackRequest checks if the request originates from loopback (127.0.0.1, ::1, or localhost)
// using the verified peer address (r.RemoteAddr), never caller-supplied forwarding headers.
func IsLoopbackRequest(r *http.Request) bool {
	if r == nil {
		return false
	}
	remoteAddr := strings.TrimSpace(r.RemoteAddr)
	if strings.HasPrefix(remoteAddr, "127.0.0.1:") || strings.HasPrefix(remoteAddr, "[::1]:") || strings.HasPrefix(remoteAddr, "localhost:") {
		return true
	}
	return remoteAddr == "127.0.0.1" || remoteAddr == "::1" || remoteAddr == "localhost"
}

func isAPIKeyExpired(apiKey *store.APIKey, now time.Time) bool {
	if apiKey == nil {
		return true
	}
	raw := strings.TrimSpace(apiKey.ExpiresAt)
	if raw == "" {
		return false
	}
	for _, layout := range []string{time.RFC3339Nano, time.RFC3339, "2006-01-02 15:04:05"} {
		if exp, err := time.Parse(layout, raw); err == nil {
			return !now.Before(exp)
		}
	}
	return false
}

// AuthenticateRequest authenticates an HTTP request.
// Returns AuthResult with authentication status and key info.
func (a *Authenticator) AuthenticateRequest(r *http.Request) AuthResult {
	// Check for management API key first
	if a.config.ManagementKeyHash != "" {
		key := ExtractAPIKey(r)
		if key != "" && VerifyAPIKey(key, a.config.ManagementKeyHash, a.getSecret()) {
			return AuthResult{
				Authenticated: true,
				APIKeyID:      "management",
				KeyType:       "management",
			}
		}
	}

	// Check for client API key in database
	key := ExtractAPIKey(r)
	if key != "" {
		keyHash := FingerprintAPIKey(key)
		apiKey, err := store.GetAPIKeyByHash(a.db, keyHash)
		if err != nil {
			return AuthResult{
				Authenticated: false,
				Error:         fmt.Errorf("database error: %w", err),
			}
		}
		if apiKey != nil && apiKey.IsActive && !isAPIKeyExpired(apiKey, time.Now()) {
			return AuthResult{
				Authenticated: true,
				APIKeyID:      apiKey.ID,
				KeyType:       "client",
			}
		}
		// Invalid key presented
		return AuthResult{
			Authenticated: false,
			Error:         errors.New("invalid API key"),
		}
	}

	// Check for SSO session (cookie-based)
	if ssoResult := a.authenticateSSO(r); ssoResult.Authenticated {
		return ssoResult
	}

	// Check for keyless loopback access
	if !a.config.RequireAPIKey && a.config.LoopbackOnly && IsLoopbackRequest(r) {
		return AuthResult{
			Authenticated: true,
			APIKeyID:      "loopback",
			KeyType:       "loopback",
		}
	}

	// Check if keyless access is allowed (non-loopback when REQUIRE_API_KEY=false)
	if !a.config.RequireAPIKey && !a.config.LoopbackOnly {
		return AuthResult{
			Authenticated: true,
			APIKeyID:      "anonymous",
			KeyType:       "anonymous",
		}
	}

	return AuthResult{
		Authenticated: false,
		Error:         errors.New("authentication required"),
	}
}

// AuthenticateMutationRequest authenticates a state-mutating request.
// Stricter than AuthenticateRequest: never allows anonymous, invalid key = 401.
func (a *Authenticator) AuthenticateMutationRequest(r *http.Request) AuthResult {
	// Check for management API key first
	if a.config.ManagementKeyHash != "" {
		key := ExtractAPIKey(r)
		if key != "" && VerifyAPIKey(key, a.config.ManagementKeyHash, a.getSecret()) {
			return AuthResult{
				Authenticated: true,
				APIKeyID:      "management",
				KeyType:       "management",
			}
		}
	}

	// Check for client API key
	key := ExtractAPIKey(r)
	if key != "" {
		keyHash := FingerprintAPIKey(key)
		apiKey, err := store.GetAPIKeyByHash(a.db, keyHash)
		if err != nil {
			return AuthResult{
				Authenticated: false,
				Error:         fmt.Errorf("database error: %w", err),
			}
		}
		if apiKey != nil && apiKey.IsActive && !isAPIKeyExpired(apiKey, time.Now()) {
			return AuthResult{
				Authenticated: true,
				APIKeyID:      apiKey.ID,
				KeyType:       "client",
			}
		}
		// Invalid key presented - always 401 for mutations
		return AuthResult{
			Authenticated: false,
			Error:         errors.New("invalid API key"),
		}
	}

	// Check for SSO session
	if ssoResult := a.authenticateSSO(r); ssoResult.Authenticated {
		return ssoResult
	}

	// Check for dashboard session (cookie)
	if a.authenticateDashboardSession(r) {
		return AuthResult{
			Authenticated: true,
			APIKeyID:      "dashboard",
			KeyType:       "dashboard",
		}
	}

	// Check for keyless loopback access
	if !a.config.RequireAPIKey && a.config.LoopbackOnly && IsLoopbackRequest(r) {
		return AuthResult{
			Authenticated: true,
			APIKeyID:      "loopback",
			KeyType:       "loopback",
		}
	}

	return AuthResult{
		Authenticated: false,
		Error:         errors.New("authentication required"),
	}
}

// authenticateSSO authenticates via SSO shadow key.
func (a *Authenticator) authenticateSSO(r *http.Request) AuthResult {
	// Check for SSO subject header (set by proxy middleware)
	oid := r.Header.Get("X-Auth-Subject-ID")
	if oid == "" {
		return AuthResult{Authenticated: false}
	}

	// Get shadow secret for this SSO user
	secret, err := store.GetSSOShadowSecret(a.db, oid)
	if err != nil || secret == "" {
		return AuthResult{Authenticated: false, Error: fmt.Errorf("SSO secret not found: %w", err)}
	}

	// Verify the shadow key
	key := ExtractAPIKey(r)
	if key != "" && VerifyAPIKey(key, HashAPIKey(secret, a.getSecret()), a.getSecret()) {
		return AuthResult{
			Authenticated: true,
			APIKeyID:      oid,
			KeyType:       "sso",
		}
	}

	return AuthResult{Authenticated: false, Error: errors.New("invalid SSO credentials")}
}

// authenticateDashboardSession rejects cookie authentication when no real
// session verifier is configured (never trusting cookie length alone).
func (a *Authenticator) authenticateDashboardSession(_ *http.Request) bool {
	return false
}

// getSecret returns the API key hashing secret.
func (a *Authenticator) getSecret() string {
	return a.config.Secret
}

// APIKeyPolicy defines the policy for API key usage.
type APIKeyPolicy struct {
	AllowedConnections []string // Connection IDs this key can use
	AllowedModels      []string // Model IDs this key can use
	RateLimitRules     []RateLimitRule
	QuotaLimit         int64 // Monthly token quota
	QuotaUsed          int64 // Tokens used this month
	ExpiresAt          *time.Time
}

// CheckAPIKeyPolicy checks if an API key is allowed to use a connection/model.
func CheckAPIKeyPolicy(policy *APIKeyPolicy, connectionID, modelID string) error {
	if policy == nil {
		return nil // No policy = allow all
	}

	// Check allowed connections
	if len(policy.AllowedConnections) > 0 {
		if !slices.Contains(policy.AllowedConnections, connectionID) && !slices.Contains(policy.AllowedConnections, "*") {
			return errors.New("connection not allowed for this API key")
		}
	}

	// Check allowed models
	if len(policy.AllowedModels) > 0 {
		if !slices.Contains(policy.AllowedModels, modelID) && !slices.Contains(policy.AllowedModels, "*") {
			return errors.New("model not allowed for this API key")
		}
	}

	// Check quota
	if policy.QuotaLimit > 0 && policy.QuotaUsed >= policy.QuotaLimit {
		return errors.New("quota exhausted")
	}

	// Check expiry
	if policy.ExpiresAt != nil && time.Now().After(*policy.ExpiresAt) {
		return errors.New("API key expired")
	}

	return nil
}

// GetAPIKeyPolicy retrieves the policy for an API key from the database.
func GetAPIKeyPolicy(db *store.DB, keyID string) (*APIKeyPolicy, error) {
	// This would query the database for key policies
	// For now, return a default permissive policy
	return &APIKeyPolicy{
		AllowedConnections: []string{"*"},
		AllowedModels:      []string{"*"},
		RateLimitRules:     []RateLimitRule{{Limit: 60, Window: time.Minute}},
		QuotaLimit:         0, // Unlimited
	}, nil
}

// LoopbackBootstrapGuard checks if a request is a loopback bootstrap request.
// These are special requests during initial setup that should be allowed without auth.
func LoopbackBootstrapGuard(r *http.Request) bool {
	if !IsLoopbackRequest(r) {
		return false
	}

	// Check for bootstrap header
	if r.Header.Get("X-Bootstrap-Request") == "true" {
		return true
	}

	// Check for specific bootstrap paths
	path := r.URL.Path
	bootstrapPaths := []string{
		"/api/v1/bootstrap",
		"/api/v1/setup",
		"/api/v1/init",
	}

	for _, p := range bootstrapPaths {
		if strings.HasPrefix(path, p) {
			return true
		}
	}

	return false
}

// RequireAPIKeyMiddleware returns a middleware that enforces API key authentication.
func (a *Authenticator) RequireAPIKeyMiddleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		result := a.AuthenticateRequest(r)
		if !result.Authenticated {
			http.Error(w, "Authentication error", http.StatusUnauthorized)
			return
		}

		// Add auth info to request context
		ctx := WithAuthContext(r.Context(), result)
		next.ServeHTTP(w, r.WithContext(ctx))
	})
}

// RequireMutationAuthMiddleware returns a middleware that enforces mutation authentication.
func (a *Authenticator) RequireMutationAuthMiddleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		result := a.AuthenticateMutationRequest(r)
		if !result.Authenticated {
			http.Error(w, "Authentication error", http.StatusUnauthorized)
			return
		}

		ctx := WithAuthContext(r.Context(), result)
		next.ServeHTTP(w, r.WithContext(ctx))
	})
}

// WithAuthContext returns a copy of ctx carrying the AuthResult under the unexported key.
func WithAuthContext(ctx context.Context, auth AuthResult) context.Context {
	return context.WithValue(ctx, authContextKey{}, auth)
}

// GetAuthFromContext retrieves the AuthResult from request context.
func GetAuthFromContext(ctx context.Context) (AuthResult, bool) {
	if ctx == nil {
		return AuthResult{}, false
	}
	auth, ok := ctx.Value(authContextKey{}).(AuthResult)
	return auth, ok
}

// ValidateAPIKeyFormat validates the format of an API key.
func ValidateAPIKeyFormat(key string) error {
	if key == "" {
		return errors.New("API key is empty")
	}

	// Check prefix if configured
	// (In practice, this would be configurable)
	if !strings.HasPrefix(key, "sk-") && !strings.HasPrefix(key, "sk_live_") && !strings.HasPrefix(key, "sk_test_") {
		// Allow other formats for flexibility
		// return errors.New("invalid API key format")
	}

	if len(key) < 20 {
		return errors.New("API key too short")
	}

	if len(key) > 200 {
		return errors.New("API key too long")
	}

	return nil
}

// GenerateAPIKey generates a new API key with the given prefix using crypto/rand.
func GenerateAPIKey(prefix string) string {
	var buf [16]byte
	_, _ = rand.Read(buf[:])
	return prefix + hex.EncodeToString(buf[:])
}

func encryptAPIKeyForStorage(key string, encryptionEnabled bool, encryptFn func(string) (string, error)) (string, error) {
	if !encryptionEnabled {
		return key, nil
	}
	if key == "" {
		return "", fmt.Errorf("%w: empty API key", ErrAPIKeyEncryptionFailed)
	}
	encrypted, err := encryptFn(key)
	if err != nil {
		return "", fmt.Errorf("%w: %w", ErrAPIKeyEncryptionFailed, err)
	}
	if !store.LooksEncrypted(encrypted) {
		return "", fmt.Errorf("%w: missing enc:v1: prefix", ErrAPIKeyEncryptionFailed)
	}
	return encrypted, nil
}

func storeAPIKeyWithEncryptor(
	db *store.DB,
	key, ownerID, secret string,
	encryptionEnabled bool,
	encryptFn func(string) (string, error),
) (string, error) {
	_ = ownerID
	_ = secret

	storedKey, err := encryptAPIKeyForStorage(key, encryptionEnabled, encryptFn)
	if err != nil {
		return "", err
	}
	if db == nil {
		return "", errors.New("failed to store API key: nil database")
	}

	keyHash := FingerprintAPIKey(key)

	var idBuf [8]byte
	if _, err := rand.Read(idBuf[:]); err != nil {
		return "", fmt.Errorf("failed to generate API key ID: %w", err)
	}
	keyID := "key_" + hex.EncodeToString(idBuf[:])

	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()

	// Insert into database (api_keys has no owner_id column in the real schema).
	_, err = db.ExecContext(ctx, `
		INSERT INTO api_keys (id, name, key, key_hash, is_active, created_at)
		VALUES (?, ?, ?, ?, 1, datetime('now'))
	`, keyID, keyID, storedKey, keyHash)

	if err != nil {
		return "", fmt.Errorf("failed to store API key: %w", err)
	}

	return keyID, nil
}

// StoreAPIKey stores a new API key in the database using the shared SHA-256
// fingerprint in key_hash and encrypting key when STORAGE_ENCRYPTION_KEY is set.
func StoreAPIKey(db *store.DB, key, ownerID string, secret string) (string, error) {
	dataDir := ""
	if db != nil && db.Path() != "" {
		dataDir = filepath.Dir(db.Path())
	}
	return storeAPIKeyWithEncryptor(
		db,
		key,
		ownerID,
		secret,
		store.IsEncryptionEnabledWithDataDir(dataDir),
		func(plain string) (string, error) {
			return store.EncryptFieldWithDataDir(plain, dataDir)
		},
	)
}

// RevokeAPIKey revokes an API key by setting is_active to false.
func RevokeAPIKey(db *store.DB, keyID string) error {
	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()

	_, err := db.ExecContext(ctx, `
		UPDATE api_keys SET is_active = 0 WHERE id = ?
	`, keyID)
	if err != nil {
		return fmt.Errorf("failed to revoke API key: %w", err)
	}
	return nil
}

// RotateAPIKey rotates an API key: revokes old, creates new.
func RotateAPIKey(db *store.DB, oldKeyID, ownerID, secret string) (string, string, error) {
	// Revoke old key
	if err := RevokeAPIKey(db, oldKeyID); err != nil {
		return "", "", err
	}

	// Generate new key
	newKey := GenerateAPIKey("sk-")
	newKeyID, err := StoreAPIKey(db, newKey, ownerID, secret)
	if err != nil {
		return "", "", err
	}

	return newKeyID, newKey, nil
}

// SQL interface for testing
type sqlExecutor interface {
	ExecContext(ctx context.Context, query string, args ...any) (sql.Result, error)
	QueryRowContext(ctx context.Context, query string, args ...any) *sql.Row
}

// MockDB for testing
type MockDB struct {
	keys map[string]*store.APIKey
	mu   sync.RWMutex
}

func NewMockDB() *MockDB {
	return &MockDB{keys: make(map[string]*store.APIKey)}
}

func (m *MockDB) AddKey(keyHash, keyID, _ string, isActive bool) {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.keys[keyHash] = &store.APIKey{
		ID:        keyID,
		KeyHash:   keyHash,
		IsActive:  isActive,
		CreatedAt: time.Now().Format(time.RFC3339),
	}
}

func (m *MockDB) GetAPIKeyByHash(keyHash string) (*store.APIKey, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	if key, ok := m.keys[keyHash]; ok {
		return key, nil
	}
	return nil, sql.ErrNoRows
}

func (m *MockDB) ExecContext(ctx context.Context, query string, args ...any) (sql.Result, error) {
	return nil, nil
}

func (m *MockDB) QueryRowContext(ctx context.Context, query string, args ...any) *sql.Row {
	return nil
}

var _ sqlExecutor = (*MockDB)(nil)

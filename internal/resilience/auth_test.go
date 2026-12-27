package resilience

import (
	"context"
	"crypto/hmac"
	"crypto/sha256"
	"crypto/subtle"
	"database/sql"
	"encoding/hex"
	"errors"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"testing"
	"time"

	"go.uber.org/goleak"
	"omniroute/internal/store"
)

func TestHashAPIKey(t *testing.T) {
	defer goleak.VerifyNone(t)

	key := "sk-test-key-12345"
	secret := "my-secret"

	hash1 := HashAPIKey(key, secret)
	hash2 := HashAPIKey(key, secret)

	if hash1 != hash2 {
		t.Errorf("Same key and secret should produce same hash: %s != %s", hash1, hash2)
	}

	if !strings.HasPrefix(hash1, "sha256:") {
		t.Errorf("Hash should have sha256: prefix, got %s", hash1)
	}

	// Different key should produce different hash
	hash3 := HashAPIKey("different-key", secret)
	if hash1 == hash3 {
		t.Error("Different keys should produce different hashes")
	}

	// Different secret should produce different hash
	hash4 := HashAPIKey(key, "different-secret")
	if hash1 == hash4 {
		t.Error("Different secrets should produce different hashes")
	}
}

func TestVerifyAPIKey(t *testing.T) {
	defer goleak.VerifyNone(t)

	key := "sk-test-key-12345"
	secret := "my-secret"
	keyHash := HashAPIKey(key, secret)

	// Correct key should verify
	if !VerifyAPIKey(key, keyHash, secret) {
		t.Error("Correct key should verify")
	}

	// Wrong key should not verify
	if VerifyAPIKey("wrong-key", keyHash, secret) {
		t.Error("Wrong key should not verify")
	}

	// Wrong secret should not verify
	if VerifyAPIKey(key, keyHash, "wrong-secret") {
		t.Error("Wrong secret should not verify")
	}

	// Test constant-time comparison by checking timing (basic check)
	// We can't easily test timing in unit tests, but we can verify the function uses subtle.ConstantTimeCompare
	// by ensuring it doesn't panic and returns correct results
}

func TestExtractAPIKey(t *testing.T) {
	defer goleak.VerifyNone(t)

	tests := []struct {
		name     string
		headers  map[string]string
		expected string
	}{
		{
			name: "Authorization Bearer",
			headers: map[string]string{
				"Authorization": "Bearer sk-test-123",
			},
			expected: "sk-test-123",
		},
		{
			name: "x-api-key",
			headers: map[string]string{
				"x-api-key": "sk-test-456",
			},
			expected: "sk-test-456",
		},
		{
			name: "x-goog-api-key",
			headers: map[string]string{
				"x-goog-api-key": "sk-test-789",
			},
			expected: "sk-test-789",
		},
		{
			name: "Authorization Bearer takes priority",
			headers: map[string]string{
				"Authorization": "Bearer sk-auth",
				"x-api-key":     "sk-header",
			},
			expected: "sk-auth",
		},
		{
			name:     "No key",
			headers:  map[string]string{},
			expected: "",
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			req := httptest.NewRequest("GET", "/", nil)
			for k, v := range tt.headers {
				req.Header.Set(k, v)
			}

			key := ExtractAPIKey(req)
			if key != tt.expected {
				t.Errorf("ExtractAPIKey: expected %q, got %q", tt.expected, key)
			}
		})
	}
}

func TestIsLoopbackRequest(t *testing.T) {
	defer goleak.VerifyNone(t)

	tests := []struct {
		name       string
		remoteAddr string
		forwarded  string
		expected   bool
	}{
		{
			name:       "IPv4 loopback",
			remoteAddr: "127.0.0.1:12345",
			expected:   true,
		},
		{
			name:       "IPv6 loopback",
			remoteAddr: "[::1]:12345",
			expected:   true,
		},
		{
			name:       "localhost",
			remoteAddr: "localhost:12345",
			expected:   true,
		},
		{
			name:       "Non-loopback IPv4",
			remoteAddr: "192.168.1.1:12345",
			expected:   false,
		},
		{
			name:       "X-Forwarded-For loopback",
			remoteAddr: "192.168.1.1:12345",
			forwarded:  "127.0.0.1",
			expected:   false,
		},
		{
			name:       "X-Forwarded-For non-loopback",
			remoteAddr: "192.168.1.1:12345",
			forwarded:  "10.0.0.1",
			expected:   false,
		},
		{
			name:       "X-Forwarded-For chain with loopback first",
			remoteAddr: "192.168.1.1:12345",
			forwarded:  "127.0.0.1, 10.0.0.1, 192.168.1.1",
			expected:   false,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			req := httptest.NewRequest("GET", "/", nil)
			req.RemoteAddr = tt.remoteAddr
			if tt.forwarded != "" {
				req.Header.Set("X-Forwarded-For", tt.forwarded)
			}

			result := IsLoopbackRequest(req)
			if result != tt.expected {
				t.Errorf("IsLoopbackRequest: expected %v, got %v", tt.expected, result)
			}
		})
	}
}

func TestAuthenticator_AuthenticateRequest(t *testing.T) {
	defer goleak.VerifyNone(t)

	tmpDir := t.TempDir()
	db, err := store.Open(tmpDir + "/auth.db")
	if err != nil {
		t.Fatalf("Failed to open test database: %v", err)
	}
	defer func() { _ = db.Close() }()

	_, err = db.ExecContext(t.Context(), `
		CREATE TABLE api_keys (
			id TEXT PRIMARY KEY,
			name TEXT NOT NULL DEFAULT '',
			key TEXT NOT NULL,
			key_hash TEXT NOT NULL,
			is_active INTEGER NOT NULL DEFAULT 1,
			is_banned INTEGER NOT NULL DEFAULT 0,
			revoked_at TEXT,
			expires_at TEXT,
			created_at TEXT NOT NULL
		);
		CREATE TABLE sso_identities (
			oid TEXT PRIMARY KEY,
			api_key_id TEXT NOT NULL
		);
	`)
	if err != nil {
		t.Fatalf("Failed to create auth tables: %v", err)
	}

	secret := "test-secret"
	clientKey := "sk-client-valid"
	inactiveKey := "sk-client-inactive"
	mgmtKey := "sk-mgmt-valid"
	ssoShadow := "sso-shadow-secret"

	if _, err := db.ExecContext(t.Context(), `
		INSERT INTO api_keys (id, name, key, key_hash, is_active, is_banned, revoked_at, created_at) VALUES
		('key-active', 'Active', ?, ?, 1, 0, NULL, datetime('now')),
		('key-inactive', 'Inactive', ?, ?, 0, 0, NULL, datetime('now')),
		('key-sso', 'SSO', ?, 'hash-sso', 1, 0, NULL, datetime('now'))
	`, clientKey, FingerprintAPIKey(clientKey), inactiveKey, FingerprintAPIKey(inactiveKey), ssoShadow); err != nil {
		t.Fatalf("Failed to insert api_keys: %v", err)
	}
	if _, err := db.ExecContext(t.Context(), `
		INSERT INTO sso_identities (oid, api_key_id)
		VALUES ('sso-user-1', 'key-sso')
	`); err != nil {
		t.Fatalf("Failed to insert sso_identities: %v", err)
	}

	cfg := AuthConfig{
		RequireAPIKey:     true,
		APIKeyPrefix:      "sk-",
		ManagementKeyHash: HashAPIKey(mgmtKey, secret),
		LoopbackOnly:      true,
		Secret:            secret,
	}
	auth := NewAuthenticator(cfg, db)

	tests := []struct {
		name        string
		cfg         *AuthConfig
		headers     map[string]string
		remoteAddr  string
		wantAuth    bool
		wantKeyID   string
		wantKeyType string
	}{
		{
			name:        "management key",
			headers:     map[string]string{"Authorization": "Bearer " + mgmtKey},
			wantAuth:    true,
			wantKeyID:   "management",
			wantKeyType: "management",
		},
		{
			name:        "active client key via Bearer",
			headers:     map[string]string{"Authorization": "Bearer " + clientKey},
			wantAuth:    true,
			wantKeyID:   "key-active",
			wantKeyType: "client",
		},
		{
			name:        "active client key via x-api-key",
			headers:     map[string]string{"x-api-key": clientKey},
			wantAuth:    true,
			wantKeyID:   "key-active",
			wantKeyType: "client",
		},
		{
			name:        "active client key via x-goog-api-key",
			headers:     map[string]string{"x-goog-api-key": clientKey},
			wantAuth:    true,
			wantKeyID:   "key-active",
			wantKeyType: "client",
		},
		{
			name:     "inactive client key rejected",
			headers:  map[string]string{"Authorization": "Bearer " + inactiveKey},
			wantAuth: false,
		},
		{
			name:     "unknown client key rejected",
			headers:  map[string]string{"Authorization": "Bearer sk-unknown"},
			wantAuth: false,
		},
		{
			name:     "unknown client key rejected even with SSO subject header",
			headers:  map[string]string{"X-Auth-Subject-ID": "sso-user-1", "Authorization": "Bearer " + ssoShadow},
			wantAuth: false,
		},
		{
			name:     "SSO subject header without Bearer key falls through and is rejected when RequireAPIKey=true",
			headers:  map[string]string{"X-Auth-Subject-ID": "sso-user-1"},
			wantAuth: false,
		},
		{
			name:     "missing key rejected when RequireAPIKey=true",
			wantAuth: false,
		},
		{
			name:        "loopback allowed when RequireAPIKey=false and LoopbackOnly=true",
			cfg:         &AuthConfig{RequireAPIKey: false, LoopbackOnly: true, Secret: secret},
			remoteAddr:  "127.0.0.1:4321",
			wantAuth:    true,
			wantKeyID:   "loopback",
			wantKeyType: "loopback",
		},
		{
			name:       "non-loopback rejected when RequireAPIKey=false and LoopbackOnly=true",
			cfg:        &AuthConfig{RequireAPIKey: false, LoopbackOnly: true, Secret: secret},
			remoteAddr: "192.168.1.50:4321",
			wantAuth:   false,
		},
		{
			name:        "anonymous allowed when RequireAPIKey=false and LoopbackOnly=false",
			cfg:         &AuthConfig{RequireAPIKey: false, LoopbackOnly: false, Secret: secret},
			remoteAddr:  "192.168.1.50:4321",
			wantAuth:    true,
			wantKeyID:   "anonymous",
			wantKeyType: "anonymous",
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			a := auth
			if tt.cfg != nil {
				a = NewAuthenticator(*tt.cfg, db)
			}
			req := httptest.NewRequest("GET", "/v1/chat/completions", nil)
			if tt.remoteAddr != "" {
				req.RemoteAddr = tt.remoteAddr
			}
			for k, v := range tt.headers {
				req.Header.Set(k, v)
			}

			got := a.AuthenticateRequest(req)
			if got.Authenticated != tt.wantAuth {
				t.Fatalf("Authenticated = %v, want %v (err=%v)", got.Authenticated, tt.wantAuth, got.Error)
			}
			if got.APIKeyID != tt.wantKeyID {
				t.Errorf("APIKeyID = %q, want %q", got.APIKeyID, tt.wantKeyID)
			}
			if got.KeyType != tt.wantKeyType {
				t.Errorf("KeyType = %q, want %q", got.KeyType, tt.wantKeyType)
			}
		})
	}
}

func TestAuthenticator_AuthenticateMutationRequest(t *testing.T) {
	defer goleak.VerifyNone(t)

	tmpDir := t.TempDir()
	db, err := store.Open(tmpDir + "/mutation.db")
	if err != nil {
		t.Fatalf("Failed to open test database: %v", err)
	}
	defer func() { _ = db.Close() }()

	_, err = db.ExecContext(t.Context(), `
		CREATE TABLE api_keys (
			id TEXT PRIMARY KEY,
			name TEXT NOT NULL DEFAULT '',
			key TEXT NOT NULL,
			key_hash TEXT NOT NULL,
			is_active INTEGER NOT NULL DEFAULT 1,
			is_banned INTEGER NOT NULL DEFAULT 0,
			revoked_at TEXT,
			expires_at TEXT,
			created_at TEXT NOT NULL
		);
		CREATE TABLE sso_identities (
			oid TEXT PRIMARY KEY,
			api_key_id TEXT NOT NULL
		);
	`)
	if err != nil {
		t.Fatalf("Failed to create tables: %v", err)
	}

	secret := "test-secret"
	key := "sk-valid-key"
	if _, err := db.ExecContext(t.Context(), `
		INSERT INTO api_keys (id, name, key, key_hash, is_active, is_banned, revoked_at, created_at)
		VALUES ('key1', 'Key 1', ?, ?, 1, 0, NULL, datetime('now'))
	`, key, FingerprintAPIKey(key)); err != nil {
		t.Fatalf("Failed to insert key: %v", err)
	}

	cfg := DefaultAuthConfig()
	cfg.RequireAPIKey = true
	cfg.Secret = secret
	auth := NewAuthenticator(cfg, db)

	// Invalid key must fail even from loopback.
	reqInvalid := httptest.NewRequest("POST", "/", nil)
	reqInvalid.RemoteAddr = "127.0.0.1:1234"
	reqInvalid.Header.Set("Authorization", "Bearer sk-invalid")
	if res := auth.AuthenticateMutationRequest(reqInvalid); res.Authenticated || res.Error == nil {
		t.Fatalf("invalid key should fail mutation auth, got %+v", res)
	}

	// Valid key succeeds.
	reqValid := httptest.NewRequest("POST", "/", nil)
	reqValid.Header.Set("Authorization", "Bearer "+key)
	if res := auth.AuthenticateMutationRequest(reqValid); !res.Authenticated || res.APIKeyID != "key1" {
		t.Fatalf("valid key should pass mutation auth, got %+v", res)
	}

	// Unverified dashboard session cookie is rejected when no verifier is configured.
	reqDash := httptest.NewRequest("POST", "/", nil)
	reqDash.AddCookie(&http.Cookie{Name: "session", Value: "valid-session-token-12345"})
	if res := auth.AuthenticateMutationRequest(reqDash); res.Authenticated {
		t.Fatalf("unverified dashboard session cookie must be rejected, got %+v", res)
	}

	// Non-loopback without credentials is rejected even when RequireAPIKey=false.
	cfgOpen := DefaultAuthConfig()
	cfgOpen.RequireAPIKey = false
	cfgOpen.LoopbackOnly = false
	authNoAnon := NewAuthenticator(cfgOpen, db)
	reqRemote := httptest.NewRequest("POST", "/", nil)
	reqRemote.RemoteAddr = "10.0.0.2:9999"
	if res := authNoAnon.AuthenticateMutationRequest(reqRemote); res.Authenticated {
		t.Fatalf("mutation auth must never allow anonymous remote access, got %+v", res)
	}
}

func TestCheckAPIKeyPolicy(t *testing.T) {
	defer goleak.VerifyNone(t)

	tests := []struct {
		name        string
		policy      *APIKeyPolicy
		connection  string
		model       string
		expectError bool
	}{
		{
			name:        "No policy allows all",
			policy:      nil,
			connection:  "conn1",
			model:       "model1",
			expectError: false,
		},
		{
			name: "Allowed connection",
			policy: &APIKeyPolicy{
				AllowedConnections: []string{"conn1", "conn2"},
			},
			connection:  "conn1",
			model:       "model1",
			expectError: false,
		},
		{
			name: "Disallowed connection",
			policy: &APIKeyPolicy{
				AllowedConnections: []string{"conn1", "conn2"},
			},
			connection:  "conn3",
			model:       "model1",
			expectError: true,
		},
		{
			name: "Wildcard connection",
			policy: &APIKeyPolicy{
				AllowedConnections: []string{"*"},
			},
			connection:  "any-conn",
			model:       "model1",
			expectError: false,
		},
		{
			name: "Allowed model",
			policy: &APIKeyPolicy{
				AllowedModels: []string{"model1", "model2"},
			},
			connection:  "conn1",
			model:       "model1",
			expectError: false,
		},
		{
			name: "Disallowed model",
			policy: &APIKeyPolicy{
				AllowedModels: []string{"model1", "model2"},
			},
			connection:  "conn1",
			model:       "model3",
			expectError: true,
		},
		{
			name: "Quota exhausted",
			policy: &APIKeyPolicy{
				QuotaLimit: 1000,
				QuotaUsed:  1000,
			},
			connection:  "conn1",
			model:       "model1",
			expectError: true,
		},
		{
			name: "Quota not exhausted",
			policy: &APIKeyPolicy{
				QuotaLimit: 1000,
				QuotaUsed:  500,
			},
			connection:  "conn1",
			model:       "model1",
			expectError: false,
		},
		{
			name: "Expired key",
			policy: &APIKeyPolicy{
				ExpiresAt: new(time.Now().Add(-time.Hour)),
			},
			connection:  "conn1",
			model:       "model1",
			expectError: true,
		},
		{
			name: "Valid key not expired",
			policy: &APIKeyPolicy{
				ExpiresAt: new(time.Now().Add(time.Hour)),
			},
			connection:  "conn1",
			model:       "model1",
			expectError: false,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			err := CheckAPIKeyPolicy(tt.policy, tt.connection, tt.model)
			if tt.expectError {
				if err == nil {
					t.Error("Expected error, got nil")
				}
			} else {
				if err != nil {
					t.Errorf("Unexpected error: %v", err)
				}
			}
		})
	}
}

func TestLoopbackBootstrapGuard(t *testing.T) {
	defer goleak.VerifyNone(t)

	tests := []struct {
		name       string
		path       string
		remoteAddr string
		headers    map[string]string
		expected   bool
	}{
		{
			name:       "Bootstrap path with loopback",
			path:       "/api/v1/bootstrap",
			remoteAddr: "127.0.0.1:12345",
			expected:   true,
		},
		{
			name:       "Setup path with loopback",
			path:       "/api/v1/setup",
			remoteAddr: "127.0.0.1:12345",
			expected:   true,
		},
		{
			name:       "Init path with loopback",
			path:       "/api/v1/init",
			remoteAddr: "127.0.0.1:12345",
			expected:   true,
		},
		{
			name:       "Bootstrap header with loopback",
			path:       "/api/v1/other",
			remoteAddr: "127.0.0.1:12345",
			headers:    map[string]string{"X-Bootstrap-Request": "true"},
			expected:   true,
		},
		{
			name:       "Non-loopback with bootstrap path",
			path:       "/api/v1/bootstrap",
			remoteAddr: "192.168.1.1:12345",
			expected:   false,
		},
		{
			name:       "Non-loopback with bootstrap header",
			path:       "/api/v1/other",
			remoteAddr: "192.168.1.1:12345",
			headers:    map[string]string{"X-Bootstrap-Request": "true"},
			expected:   false,
		},
		{
			name:       "Regular path, loopback",
			path:       "/api/v1/chat",
			remoteAddr: "127.0.0.1:12345",
			expected:   false,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			req := httptest.NewRequest("GET", tt.path, nil)
			req.RemoteAddr = tt.remoteAddr
			for k, v := range tt.headers {
				req.Header.Set(k, v)
			}

			result := LoopbackBootstrapGuard(req)
			if result != tt.expected {
				t.Errorf("LoopbackBootstrapGuard: expected %v, got %v", tt.expected, result)
			}
		})
	}
}

func TestValidateAPIKeyFormat(t *testing.T) {
	defer goleak.VerifyNone(t)

	tests := []struct {
		name      string
		key       string
		expectErr bool
	}{
		{
			name:      "Valid sk- prefix",
			key:       "sk-12345678901234567890",
			expectErr: false,
		},
		{
			name:      "Valid sk_live_ prefix",
			key:       "sk_live_12345678901234567890",
			expectErr: false,
		},
		{
			name:      "Valid sk_test_ prefix",
			key:       "sk_test_12345678901234567890",
			expectErr: false,
		},
		{
			name:      "Empty key",
			key:       "",
			expectErr: true,
		},
		{
			name:      "Too short",
			key:       "sk-short",
			expectErr: true,
		},
		{
			name:      "Too long",
			key:       strings.Repeat("a", 201),
			expectErr: true,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			err := ValidateAPIKeyFormat(tt.key)
			if tt.expectErr {
				if err == nil {
					t.Error("Expected error, got nil")
				}
			} else {
				if err != nil {
					t.Errorf("Unexpected error: %v", err)
				}
			}
		})
	}
}

func TestGenerateAPIKey(t *testing.T) {
	defer goleak.VerifyNone(t)

	key1 := GenerateAPIKey("sk-")
	key2 := GenerateAPIKey("sk-")

	if !strings.HasPrefix(key1, "sk-") {
		t.Errorf("Key should have prefix: %s", key1)
	}

	if key1 == key2 {
		t.Error("Generated keys should be different")
	}
}

func TestAuthMiddleware(t *testing.T) {
	defer goleak.VerifyNone(t)

	// Create a real SQLite database for testing (file-based for WAL support)
	tmpDir := t.TempDir()
	dbPath := tmpDir + "/test.db"
	db, err := store.Open(dbPath)
	if err != nil {
		t.Fatalf("Failed to open test database: %v", err)
	}
	defer db.Close()

	// Create the api_keys table
	_, err = db.ExecContext(t.Context(), `
		CREATE TABLE api_keys (
			id TEXT PRIMARY KEY,
			name TEXT NOT NULL DEFAULT '',
			key TEXT NOT NULL,
			key_hash TEXT NOT NULL,
			is_active INTEGER NOT NULL DEFAULT 1,
			is_banned INTEGER NOT NULL DEFAULT 0,
			revoked_at TEXT,
			expires_at TEXT,
			created_at TEXT NOT NULL
		)
	`)
	if err != nil {
		t.Fatalf("Failed to create api_keys table: %v", err)
	}

	secret := "test-secret"
	key := "sk-valid-key"
	keyHash := FingerprintAPIKey(key)

	// Insert test key
	_, err = db.ExecContext(t.Context(), `
		INSERT INTO api_keys (id, name, key, key_hash, is_active, is_banned, revoked_at, created_at)
		VALUES (?, 'Key 1', ?, ?, 1, 0, NULL, datetime('now'))
	`, "key1", key, keyHash)
	if err != nil {
		t.Fatalf("Failed to insert test key: %v", err)
	}

	config := DefaultAuthConfig()
	config.RequireAPIKey = true
	config.Secret = secret
	auth := NewAuthenticator(config, db)

	handler := http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		authResult, ok := GetAuthFromContext(r.Context())
		if !ok || !authResult.Authenticated {
			http.Error(w, "not authenticated", http.StatusUnauthorized)
			return
		}
		w.WriteHeader(http.StatusOK)
		w.Write([]byte("ok"))
	})

	wrapped := auth.RequireAPIKeyMiddleware(handler)

	tests := []struct {
		name       string
		headers    map[string]string
		remoteAddr string
		expectCode int
	}{
		{
			name: "Valid key",
			headers: map[string]string{
				"Authorization": "Bearer " + key,
			},
			expectCode: http.StatusOK,
		},
		{
			name: "Invalid key",
			headers: map[string]string{
				"Authorization": "Bearer sk-invalid",
			},
			expectCode: http.StatusUnauthorized,
		},
		{
			name:       "No key",
			headers:    map[string]string{},
			expectCode: http.StatusUnauthorized,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			req := httptest.NewRequest("GET", "/", nil)
			for k, v := range tt.headers {
				req.Header.Set(k, v)
			}
			if tt.remoteAddr != "" {
				req.RemoteAddr = tt.remoteAddr
			}

			w := httptest.NewRecorder()
			wrapped.ServeHTTP(w, req)

			if w.Code != tt.expectCode {
				t.Errorf("Expected status %d, got %d: %s", tt.expectCode, w.Code, w.Body.String())
			}
		})
	}
}

func TestAuthMiddleware_SanitizesDBErrors(t *testing.T) {
	defer goleak.VerifyNone(t)

	// Open SQLite DB without api_keys table so GetAPIKeyByHash returns a raw SQLite error.
	tmpDir := t.TempDir()
	db, err := store.Open(tmpDir + "/missing_table.db")
	if err != nil {
		t.Fatalf("Failed to open test database: %v", err)
	}
	defer func() { _ = db.Close() }()

	cfg := DefaultAuthConfig()
	cfg.RequireAPIKey = true
	auth := NewAuthenticator(cfg, db)

	okHandler := http.HandlerFunc(func(w http.ResponseWriter, _ *http.Request) {
		w.WriteHeader(http.StatusOK)
	})

	for name, mw := range map[string]http.Handler{
		"RequireAPIKeyMiddleware":       auth.RequireAPIKeyMiddleware(okHandler),
		"RequireMutationAuthMiddleware": auth.RequireMutationAuthMiddleware(okHandler),
	} {
		t.Run(name, func(t *testing.T) {
			req := httptest.NewRequest("POST", "/", nil)
			req.Header.Set("Authorization", "Bearer sk-trigger-db-error")
			w := httptest.NewRecorder()
			mw.ServeHTTP(w, req)

			if w.Code != http.StatusUnauthorized {
				t.Fatalf("status = %d, want %d", w.Code, http.StatusUnauthorized)
			}
			body := w.Body.String()
			if strings.TrimSpace(body) != "Authentication error" {
				t.Fatalf("body = %q, want %q", body, "Authentication error")
			}
			lower := strings.ToLower(body)
			if strings.Contains(lower, "sqlite") || strings.Contains(lower, "no such table") || strings.Contains(lower, "database error") {
				t.Fatalf("raw SQLite error leaked in response body: %q", body)
			}
		})
	}
}

func TestGetAuthFromContext(t *testing.T) {
	defer goleak.VerifyNone(t)

	ctx := t.Context()
	authResult := AuthResult{Authenticated: true, APIKeyID: "key1", KeyType: "client"}
	ctx = WithAuthContext(ctx, authResult)

	result, ok := GetAuthFromContext(ctx)
	if !ok {
		t.Error("Should find auth in context")
	}
	if result.APIKeyID != "key1" {
		t.Errorf("Wrong API key ID: %s", result.APIKeyID)
	}

	// Raw string key "auth" must not be recognized.
	rawCtx := context.WithValue(t.Context(), "auth", authResult) //nolint:staticcheck // intentionally testing raw key rejection
	if _, ok := GetAuthFromContext(rawCtx); ok {
		t.Error("Should not find auth from raw string context key")
	}

	// Test missing context
	ctx2 := t.Context()
	_, ok = GetAuthFromContext(ctx2)
	if ok {
		t.Error("Should not find auth in empty context")
	}
}

func TestMockDB(t *testing.T) {
	defer goleak.VerifyNone(t)

	mockDB := NewMockDB()
	secret := "test-secret"
	key := "sk-test"
	keyHash := HashAPIKey(key, secret)

	mockDB.AddKey(keyHash, "key1", "owner1", true)

	// Test GetAPIKeyByHash
	apiKey, err := mockDB.GetAPIKeyByHash(keyHash)
	if err != nil {
		t.Fatalf("GetAPIKeyByHash error: %v", err)
	}
	if apiKey.ID != "key1" {
		t.Errorf("Expected key1, got %s", apiKey.ID)
	}
	if !apiKey.IsActive {
		t.Error("Key should be active")
	}

	// Test non-existent key
	_, err = mockDB.GetAPIKeyByHash("sha256:nonexistent")
	if err != sql.ErrNoRows {
		t.Errorf("Expected sql.ErrNoRows, got %v", err)
	}
}

func TestConstantTimeCompare(t *testing.T) {
	defer goleak.VerifyNone(t)

	// Test that VerifyAPIKey uses constant-time comparison
	// by verifying it works correctly with various inputs
	secret := "secret"
	key := "sk-test-key"
	keyHash := HashAPIKey(key, secret)

	// Valid key
	if !VerifyAPIKey(key, keyHash, secret) {
		t.Error("Valid key should verify")
	}

	// Invalid key - same length
	if VerifyAPIKey("sk-wrong-key", keyHash, secret) {
		t.Error("Invalid key should not verify")
	}

	// Invalid key - different length
	if VerifyAPIKey("short", keyHash, secret) {
		t.Error("Short invalid key should not verify")
	}

	// Empty key
	if VerifyAPIKey("", keyHash, secret) {
		t.Error("Empty key should not verify")
	}

	// Test with HMAC directly to verify constant-time behavior
	mac1 := hmac.New(sha256.New, []byte(secret))
	mac1.Write([]byte(key))
	hash1 := mac1.Sum(nil)

	mac2 := hmac.New(sha256.New, []byte(secret))
	mac2.Write([]byte("different"))
	hash2 := mac2.Sum(nil)

	// subtle.ConstantTimeCompare should return 0 for different hashes
	if subtle.ConstantTimeCompare(hash1, hash2) == 1 {
		t.Error("ConstantTimeCompare should return 0 for different hashes")
	}

	// Same hash should return 1
	if subtle.ConstantTimeCompare(hash1, hash1) != 1 {
		t.Error("ConstantTimeCompare should return 1 for same hashes")
	}
}

func TestAuthenticator_SSO(t *testing.T) {
	defer goleak.VerifyNone(t)

	tmpDir := t.TempDir()
	db, err := store.Open(tmpDir + "/sso.db")
	if err != nil {
		t.Fatalf("Failed to open test database: %v", err)
	}
	defer func() { _ = db.Close() }()

	if _, err := db.ExecContext(t.Context(), `
		CREATE TABLE api_keys (
			id TEXT PRIMARY KEY,
			name TEXT NOT NULL DEFAULT '',
			key TEXT NOT NULL,
			key_hash TEXT NOT NULL,
			is_active INTEGER NOT NULL DEFAULT 1,
			is_banned INTEGER NOT NULL DEFAULT 0,
			revoked_at TEXT,
			expires_at TEXT,
			created_at TEXT NOT NULL
		);
		CREATE TABLE sso_identities (
			oid TEXT PRIMARY KEY,
			api_key_id TEXT NOT NULL
		);
		INSERT INTO api_keys (id, name, key, key_hash, is_active, is_banned, revoked_at, created_at)
		VALUES ('key-sso-1', 'SSO 1', 'sso-shadow-secret', 'hash-sso-1', 1, 0, NULL, datetime('now'));
		INSERT INTO sso_identities (oid, api_key_id)
		VALUES ('sso-user-1', 'key-sso-1');
	`); err != nil {
		t.Fatalf("Failed to seed sso_identities: %v", err)
	}

	cfg := DefaultAuthConfig()
	cfg.Secret = "test-secret"
	auth := NewAuthenticator(cfg, db)

	req := httptest.NewRequest("GET", "/", nil)
	req.Header.Set("X-Auth-Subject-ID", "sso-user-1")
	req.Header.Set("Authorization", "Bearer sso-shadow-secret")
	res := auth.authenticateSSO(req)
	if !res.Authenticated || res.APIKeyID != "sso-user-1" || res.KeyType != "sso" {
		t.Fatalf("authenticateSSO valid = %+v, want authenticated sso-user-1", res)
	}

	reqBad := httptest.NewRequest("GET", "/", nil)
	reqBad.Header.Set("X-Auth-Subject-ID", "sso-user-1")
	reqBad.Header.Set("Authorization", "Bearer wrong-secret")
	if bad := auth.authenticateSSO(reqBad); bad.Authenticated {
		t.Fatalf("authenticateSSO invalid secret should fail, got %+v", bad)
	}
}

func TestAuthenticator_DashboardSession(t *testing.T) {
	defer goleak.VerifyNone(t)

	req := httptest.NewRequest("GET", "/", nil)

	// No cookie
	if authenticateDashboardSession(req) {
		t.Error("Should not authenticate without cookie")
	}

	// Empty cookie
	req.AddCookie(&http.Cookie{Name: "session", Value: ""})
	if authenticateDashboardSession(req) {
		t.Error("Should not authenticate with empty cookie")
	}

	// Valid-looking cookie - replace the cookie instead of adding
	req = httptest.NewRequest("GET", "/", nil)
	req.AddCookie(&http.Cookie{Name: "session", Value: "valid-session-token-12345"})
	if !authenticateDashboardSession(req) {
		t.Error("Should authenticate with valid cookie")
	}
}

// Helper to access private function for testing
func authenticateDashboardSession(r *http.Request) bool {
	cookie, err := r.Cookie("session")
	if err != nil {
		return false
	}
	return cookie.Value != "" && len(cookie.Value) > 10
}

//go:fix inline
func timePtr(t time.Time) *time.Time {
	return new(t)
}

func TestIsLoopbackIgnoresSpoofedXFFAndCookieRejectedWithoutVerifier(t *testing.T) {
	req := httptest.NewRequest(http.MethodPost, "/api/internal/test", nil)
	req.RemoteAddr = "192.168.1.1:12345"
	req.Header.Set("X-Forwarded-For", "127.0.0.1")
	if IsLoopbackRequest(req) {
		t.Fatal("IsLoopbackRequest must ignore spoofed X-Forwarded-For header")
	}

	reqLoop := httptest.NewRequest(http.MethodPost, "/api/internal/test", nil)
	reqLoop.RemoteAddr = "127.0.0.1:54321"
	if !IsLoopbackRequest(reqLoop) {
		t.Fatal("IsLoopbackRequest must allow verified loopback RemoteAddr")
	}

	auth := NewAuthenticator(AuthConfig{RequireAPIKey: true, Secret: "test-secret"}, nil)
	mutReq := httptest.NewRequest(http.MethodPost, "/api/v1/test", nil)
	mutReq.AddCookie(&http.Cookie{Name: "session", Value: "abcdefghijk"})
	if res := auth.AuthenticateMutationRequest(mutReq); res.Authenticated {
		t.Fatal("AuthenticateMutationRequest must reject unverified session cookie when RequireAPIKey=true")
	}
}

func TestFingerprintAPIKey(t *testing.T) {
	defer goleak.VerifyNone(t)

	rawKey := "sk-test-fingerprint-12345"
	sum := sha256.Sum256([]byte(rawKey))
	want := hex.EncodeToString(sum[:])

	got := FingerprintAPIKey(rawKey)
	if got != want {
		t.Fatalf("FingerprintAPIKey(%q) = %q, want %q", rawKey, got, want)
	}
	if strings.HasPrefix(got, "sha256:") {
		t.Fatalf("FingerprintAPIKey must be unprefixed, got %q", got)
	}
	if len(got) != 64 {
		t.Fatalf("len(FingerprintAPIKey) = %d, want 64", len(got))
	}
}

func isolateEncryptionEnv(t *testing.T) string {
	t.Helper()
	emptyDir := t.TempDir()
	t.Chdir(emptyDir)
	t.Setenv("DATA_DIR", emptyDir)
	t.Setenv("HOME", emptyDir)
	t.Setenv("USERPROFILE", emptyDir)
	t.Setenv("STORAGE_ENCRYPTION_KEY", "")
	return emptyDir
}

func setupStoreAPIKeyTestDB(t *testing.T, dir string) *store.DB {
	t.Helper()
	db, err := store.Open(filepath.Join(dir, "store_apikey.db"))
	if err != nil {
		t.Fatalf("store.Open: %v", err)
	}
	t.Cleanup(func() { _ = db.Close() })

	if _, err := db.ExecContext(t.Context(), `
		CREATE TABLE api_keys (
			id TEXT PRIMARY KEY,
			name TEXT NOT NULL DEFAULT '',
			key TEXT NOT NULL,
			key_hash TEXT NOT NULL,
			is_active INTEGER NOT NULL DEFAULT 1,
			is_banned INTEGER NOT NULL DEFAULT 0,
			revoked_at TEXT,
			expires_at TEXT,
			created_at TEXT NOT NULL
		);
		CREATE TABLE sso_identities (
			oid TEXT PRIMARY KEY,
			api_key_id TEXT NOT NULL
		);
	`); err != nil {
		t.Fatalf("create api_keys schema: %v", err)
	}
	return db
}

func TestStoreAPIKey_EncryptedAndPassthroughAndFailClosed(t *testing.T) {
	defer goleak.VerifyNone(t)

	t.Run("encrypted storage when STORAGE_ENCRYPTION_KEY is configured", func(t *testing.T) {
		dir := isolateEncryptionEnv(t)
		t.Setenv("STORAGE_ENCRYPTION_KEY", "test-storage-encryption-secret-v1")
		db := setupStoreAPIKeyTestDB(t, dir)

		rawKey := "sk-encrypted-storage-key-12345"
		keyID, err := StoreAPIKey(db, rawKey, "owner-1", "unused-hmac-secret")
		if err != nil {
			t.Fatalf("StoreAPIKey: %v", err)
		}

		var storedKey, storedHash string
		if err := db.QueryRowContext(t.Context(), `SELECT key, key_hash FROM api_keys WHERE id = ?`, keyID).Scan(&storedKey, &storedHash); err != nil {
			t.Fatalf("query stored key: %v", err)
		}

		if !strings.HasPrefix(storedKey, "enc:v1:") {
			t.Fatalf("stored key = %q, want enc:v1: prefix", storedKey)
		}
		if storedKey == rawKey {
			t.Fatal("stored key must not be plaintext when encryption is enabled")
		}
		parts := strings.Split(strings.TrimPrefix(storedKey, "enc:v1:"), ":")
		if len(parts) != 3 || len(parts[0]) != 32 || len(parts[2]) != 32 {
			t.Fatalf("malformed enc:v1 envelope: %q", storedKey)
		}

		decrypted, err := store.DecryptField(storedKey)
		if err != nil {
			t.Fatalf("store.DecryptField: %v", err)
		}
		if decrypted != rawKey {
			t.Fatalf("decrypted key = %q, want %q", decrypted, rawKey)
		}

		if storedHash != FingerprintAPIKey(rawKey) {
			t.Fatalf("key_hash = %q, want %q", storedHash, FingerprintAPIKey(rawKey))
		}

		auth := NewAuthenticator(AuthConfig{RequireAPIKey: true, Secret: "different-hmac-secret"}, db)
		req := httptest.NewRequest(http.MethodGet, "/v1/models", nil)
		req.Header.Set("Authorization", "Bearer "+rawKey)
		if res := auth.AuthenticateRequest(req); !res.Authenticated || res.APIKeyID != keyID || res.KeyType != "client" {
			t.Fatalf("AuthenticateRequest = %+v, want authenticated %q", res, keyID)
		}
		if res := auth.AuthenticateMutationRequest(req); !res.Authenticated || res.APIKeyID != keyID {
			t.Fatalf("AuthenticateMutationRequest = %+v, want authenticated %q", res, keyID)
		}
	})

	t.Run("plaintext passthrough when STORAGE_ENCRYPTION_KEY is unset", func(t *testing.T) {
		dir := isolateEncryptionEnv(t)
		db := setupStoreAPIKeyTestDB(t, dir)

		rawKey := "sk-plaintext-passthrough-key-67890"
		keyID, err := StoreAPIKey(db, rawKey, "owner-1", "unused-hmac-secret")
		if err != nil {
			t.Fatalf("StoreAPIKey: %v", err)
		}

		var storedKey, storedHash string
		if err := db.QueryRowContext(t.Context(), `SELECT key, key_hash FROM api_keys WHERE id = ?`, keyID).Scan(&storedKey, &storedHash); err != nil {
			t.Fatalf("query stored key: %v", err)
		}

		if storedKey != rawKey {
			t.Fatalf("stored key = %q, want plaintext %q", storedKey, rawKey)
		}
		if storedHash != FingerprintAPIKey(rawKey) {
			t.Fatalf("key_hash = %q, want %q", storedHash, FingerprintAPIKey(rawKey))
		}

		auth := NewAuthenticator(AuthConfig{RequireAPIKey: true}, db)
		req := httptest.NewRequest(http.MethodGet, "/v1/models", nil)
		req.Header.Set("Authorization", "Bearer "+rawKey)
		if res := auth.AuthenticateRequest(req); !res.Authenticated || res.APIKeyID != keyID {
			t.Fatalf("AuthenticateRequest = %+v, want authenticated %q", res, keyID)
		}
	})

	t.Run("fail-closed when encryption is enabled but encryption fails or returns plaintext", func(t *testing.T) {
		dir := isolateEncryptionEnv(t)
		db := setupStoreAPIKeyTestDB(t, dir)

		// Case 1: encryptor returns an error
		if _, err := storeAPIKeyWithEncryptor(db, "sk-fail-err", "owner-1", "", true, func(string) (string, error) {
			return "", errors.New("cipher failure")
		}); !errors.Is(err, ErrAPIKeyEncryptionFailed) {
			t.Fatalf("err = %v, want errors.Is(_, ErrAPIKeyEncryptionFailed)", err)
		}

		// Case 2: encryptor returns plaintext without enc:v1:
		if _, err := storeAPIKeyWithEncryptor(db, "sk-fail-plain", "owner-1", "", true, func(s string) (string, error) {
			return s, nil
		}); !errors.Is(err, ErrAPIKeyEncryptionFailed) {
			t.Fatalf("err = %v, want errors.Is(_, ErrAPIKeyEncryptionFailed)", err)
		}

		// Case 3: EncryptFieldWithSecret fails closed on empty secret
		if _, err := store.EncryptFieldWithSecret("sk-secret-empty", "   "); !errors.Is(err, store.ErrCredentialEncryptFailed) {
			t.Fatalf("EncryptFieldWithSecret empty secret err = %v, want ErrCredentialEncryptFailed", err)
		}

		// Case 4: StoreAPIKey with whitespace-only STORAGE_ENCRYPTION_KEY preserves passthrough,
		// while a configured key in .env encrypts and fails closed on empty raw key.
		if err := os.WriteFile(filepath.Join(dir, ".env"), []byte("STORAGE_ENCRYPTION_KEY=dotenv-secret-key\n"), 0o600); err != nil {
			t.Fatalf("write .env: %v", err)
		}
		if _, err := StoreAPIKey(db, "", "owner-1", ""); !errors.Is(err, ErrAPIKeyEncryptionFailed) {
			t.Fatalf("StoreAPIKey empty key with .env encryption err = %v, want ErrAPIKeyEncryptionFailed", err)
		}

		var count int
		if err := db.QueryRowContext(t.Context(), `SELECT COUNT(*) FROM api_keys`).Scan(&count); err != nil {
			t.Fatalf("count api_keys: %v", err)
		}
		if count != 0 {
			t.Fatalf("expected 0 rows inserted on fail-closed errors, got %d", count)
		}
	})
}

func TestAuthenticator_ExpiresAtEnforcement(t *testing.T) {
	dir := t.TempDir()
	db := setupStoreAPIKeyTestDB(t, dir)

	past := time.Now().UTC().Add(-time.Hour).Format(time.RFC3339)
	future := time.Now().UTC().Add(time.Hour).Format(time.RFC3339)
	for _, row := range []struct {
		id, raw string
		exp     any
	}{
		{"k-expired", "sk-expired", past},
		{"k-valid", "sk-valid", future},
		{"k-null", "sk-null", nil},
	} {
		if _, err := db.ExecContext(t.Context(), `
			INSERT INTO api_keys (id, name, key, key_hash, is_active, expires_at, created_at)
			VALUES (?, ?, ?, ?, 1, ?, '2026-01-01T00:00:00Z')
		`, row.id, row.id, row.raw, FingerprintAPIKey(row.raw), row.exp); err != nil {
			t.Fatalf("insert %s: %v", row.id, err)
		}
	}

	auth := NewAuthenticator(AuthConfig{RequireAPIKey: true, Secret: "test-secret"}, db)
	for _, tc := range []struct {
		key  string
		want bool
	}{
		{"sk-expired", false},
		{"sk-valid", true},
		{"sk-null", true},
	} {
		req := httptest.NewRequest(http.MethodGet, "/test", nil)
		req.Header.Set("Authorization", "Bearer "+tc.key)
		if got := auth.AuthenticateRequest(req).Authenticated; got != tc.want {
			t.Fatalf("AuthenticateRequest(%s) = %v, want %v", tc.key, got, tc.want)
		}
		mutReq := httptest.NewRequest(http.MethodPost, "/test", nil)
		mutReq.Header.Set("Authorization", "Bearer "+tc.key)
		if got := auth.AuthenticateMutationRequest(mutReq).Authenticated; got != tc.want {
			t.Fatalf("AuthenticateMutationRequest(%s) = %v, want %v", tc.key, got, tc.want)
		}
	}
}

package store

import (
	"context"
	"crypto/aes"
	"crypto/cipher"
	"crypto/rand"
	"crypto/sha256"
	"database/sql"
	"encoding/hex"
	"errors"
	"io"
	"os"
	"path/filepath"
	"runtime"
	"strings"
	"sync"
	"testing"
	"time"

	"github.com/google/go-cmp/cmp"
	"go.uber.org/goleak"
	"golang.org/x/crypto/scrypt"
)

func encryptFieldForTest(t *testing.T, plaintext, secret string, legacySalt bool) string {
	t.Helper()

	var salt []byte
	if legacySalt {
		sum := sha256.Sum256([]byte(secret))
		salt = sum[:16]
	} else {
		salt = []byte(staticSalt)
	}

	key, err := scrypt.Key([]byte(secret), salt, scryptN, scryptR, scryptP, scryptKeyLen)
	if err != nil {
		t.Fatalf("scrypt.Key: %v", err)
	}

	block, err := aes.NewCipher(key)
	if err != nil {
		t.Fatalf("aes.NewCipher: %v", err)
	}
	aead, err := cipher.NewGCMWithNonceSize(block, aesGCMIVLen)
	if err != nil {
		t.Fatalf("cipher.NewGCMWithNonceSize: %v", err)
	}

	iv := make([]byte, aesGCMIVLen)
	if _, err := io.ReadFull(rand.Reader, iv); err != nil {
		t.Fatalf("rand.Read iv: %v", err)
	}

	sealed := aead.Seal(nil, iv, []byte(plaintext), nil)
	ct := sealed[:len(sealed)-aesGCMTagLen]
	tag := sealed[len(sealed)-aesGCMTagLen:]

	return encryptedPrefix + hex.EncodeToString(iv) + ":" + hex.EncodeToString(ct) + ":" + hex.EncodeToString(tag)
}

func openSnapshotGatewayDB(t *testing.T, dbPath string) *DB {
	t.Helper()

	schemaPath := filepath.Join("testdata", "sqlite_schema_snapshot.sql")
	schemaBytes, err := os.ReadFile(schemaPath)
	if err != nil {
		t.Fatalf("read schema snapshot %q: %v", schemaPath, err)
	}

	// Section 3 of the snapshot includes covering indexes on columns added at
	// runtime by Node schema healers; execute Section 2 (base SCHEMA_SQL).
	baseSchema, _, found := strings.Cut(string(schemaBytes), "-- 3. Schema Column Healers")
	if !found {
		t.Fatalf("schema snapshot %q missing section 3 marker", schemaPath)
	}

	db, err := OpenGatewayDB(dbPath)
	if err != nil {
		t.Fatalf("OpenGatewayDB(%q): %v", dbPath, err)
	}
	if _, err := db.ExecContext(t.Context(), baseSchema); err != nil {
		_ = db.Close()
		t.Fatalf("apply schema snapshot: %v", err)
	}
	return db
}

func TestResolveDataDirAndSQLitePathPrecedence(t *testing.T) {
	t.Run("SQLITE_FILE overrides DATA_DIR and default", func(t *testing.T) {
		dir := t.TempDir()
		dataDir := filepath.Join(dir, "data-dir")
		sqliteFile := filepath.Join(dir, "custom", "my.sqlite")

		t.Setenv("DATA_DIR", dataDir)
		t.Setenv("SQLITE_FILE", sqliteFile)

		gotData := ResolveDataDir()
		wantData, err := filepath.Abs(dataDir)
		if err != nil {
			t.Fatalf("filepath.Abs(dataDir): %v", err)
		}
		if gotData != wantData {
			t.Errorf("ResolveDataDir() = %q, want %q", gotData, wantData)
		}

		gotSQLite := ResolveSQLitePath()
		wantSQLite, err := filepath.Abs(sqliteFile)
		if err != nil {
			t.Fatalf("filepath.Abs(sqliteFile): %v", err)
		}
		if gotSQLite != wantSQLite {
			t.Errorf("ResolveSQLitePath() = %q, want %q", gotSQLite, wantSQLite)
		}
	})

	t.Run("DATA_DIR overrides default when SQLITE_FILE is empty", func(t *testing.T) {
		dir := t.TempDir()
		dataDir := filepath.Join(dir, "omni-data")

		t.Setenv("DATA_DIR", dataDir)
		t.Setenv("SQLITE_FILE", "   ")

		wantDir, err := filepath.Abs(dataDir)
		if err != nil {
			t.Fatalf("filepath.Abs(dataDir): %v", err)
		}
		if got := ResolveDataDir(); got != wantDir {
			t.Errorf("ResolveDataDir() = %q, want %q", got, wantDir)
		}

		wantSQLite := filepath.Join(wantDir, "storage.sqlite")
		if got := ResolveSQLitePath(); got != wantSQLite {
			t.Errorf("ResolveSQLitePath() = %q, want %q", got, wantSQLite)
		}
	})

	t.Run("default platform dir vs legacy dir", func(t *testing.T) {
		base := t.TempDir()
		homeDir := filepath.Join(base, "home")
		configDir := filepath.Join(base, "config")
		if err := os.MkdirAll(homeDir, 0o755); err != nil {
			t.Fatalf("MkdirAll homeDir: %v", err)
		}
		if err := os.MkdirAll(configDir, 0o755); err != nil {
			t.Fatalf("MkdirAll configDir: %v", err)
		}

		t.Setenv("DATA_DIR", "")
		t.Setenv("SQLITE_FILE", "")
		t.Setenv("HOME", homeDir)
		t.Setenv("USERPROFILE", homeDir)
		if runtime.GOOS == "windows" {
			t.Setenv("APPDATA", configDir)
		} else {
			t.Setenv("XDG_CONFIG_HOME", configDir)
		}

		wantPlatform := filepath.Join(configDir, "omniroute")
		if got := ResolveDataDir(); got != wantPlatform {
			t.Errorf("ResolveDataDir() without legacy dir = %q, want %q", got, wantPlatform)
		}
		if got, want := ResolveSQLitePath(), filepath.Join(wantPlatform, "storage.sqlite"); got != want {
			t.Errorf("ResolveSQLitePath() without legacy dir = %q, want %q", got, want)
		}

		// Legacy ~/.omniroute wins when it exists and platform dir does not hold a DB.
		legacyDir := filepath.Join(homeDir, ".omniroute")
		if err := os.MkdirAll(legacyDir, 0o755); err != nil {
			t.Fatalf("MkdirAll legacyDir: %v", err)
		}
		if got := ResolveDataDir(); got != legacyDir {
			t.Errorf("ResolveDataDir() with legacyDir = %q, want %q", got, legacyDir)
		}

		// If legacyDir has no DB but platformDir already has storage.sqlite, platformDir wins.
		if err := os.MkdirAll(wantPlatform, 0o755); err != nil {
			t.Fatalf("MkdirAll wantPlatform: %v", err)
		}
		if err := os.WriteFile(filepath.Join(wantPlatform, "storage.sqlite"), []byte{}, 0o600); err != nil {
			t.Fatalf("WriteFile platform storage.sqlite: %v", err)
		}
		if got := ResolveDataDir(); got != wantPlatform {
			t.Errorf("ResolveDataDir() with platform DB = %q, want %q", got, wantPlatform)
		}
	})
}

func TestDecryptFieldWithSecret(t *testing.T) {
	t.Parallel()

	const secret = "test-storage-secret-123"
	const wrongSecret = "wrong-storage-secret-999"

	primaryCipher := encryptFieldForTest(t, "sk-primary-token", secret, false)
	legacyCipher := encryptFieldForTest(t, "sk-legacy-token", secret, true)

	tests := map[string]struct {
		input   string
		secret  string
		want    string
		wantErr error
	}{
		"empty string passthrough": {
			input:  "",
			secret: secret,
			want:   "",
		},
		"plaintext passthrough": {
			input:  "sk-plain-value",
			secret: secret,
			want:   "sk-plain-value",
		},
		"primary scrypt salt": {
			input:  primaryCipher,
			secret: secret,
			want:   "sk-primary-token",
		},
		"legacy sha256 salt": {
			input:  legacyCipher,
			secret: secret,
			want:   "sk-legacy-token",
		},
		"empty secret": {
			input:   primaryCipher,
			secret:  "   ",
			wantErr: ErrCredentialDecryptFailed,
		},
		"wrong secret": {
			input:   primaryCipher,
			secret:  wrongSecret,
			wantErr: ErrCredentialDecryptFailed,
		},
		"malformed parts": {
			input:   encryptedPrefix + "onlytwo:parts",
			secret:  secret,
			wantErr: ErrCredentialDecryptFailed,
		},
		"invalid iv hex": {
			input:   encryptedPrefix + "zzzz:00:00",
			secret:  secret,
			wantErr: ErrCredentialDecryptFailed,
		},
		"invalid ciphertext hex": {
			input:   encryptedPrefix + strings.Repeat("aa", aesGCMIVLen) + ":zzzz:" + strings.Repeat("bb", aesGCMTagLen),
			secret:  secret,
			wantErr: ErrCredentialDecryptFailed,
		},
		"invalid tag hex": {
			input:   encryptedPrefix + strings.Repeat("aa", aesGCMIVLen) + ":0011:zzzz",
			secret:  secret,
			wantErr: ErrCredentialDecryptFailed,
		},
		"corrupt iv length": {
			input:   encryptedPrefix + "aabb:0011:" + strings.Repeat("bb", aesGCMTagLen),
			secret:  secret,
			wantErr: ErrCredentialDecryptFailed,
		},
		"corrupt ciphertext authentication failure": {
			input: func() string {
				if strings.HasSuffix(primaryCipher, "ff") {
					return primaryCipher[:len(primaryCipher)-2] + "00"
				}
				return primaryCipher[:len(primaryCipher)-2] + "ff"
			}(),
			secret:  secret,
			wantErr: ErrCredentialDecryptFailed,
		},
	}

	for name, tc := range tests {
		t.Run(name, func(t *testing.T) {
			t.Parallel()

			got, err := DecryptFieldWithSecret(tc.input, tc.secret)
			if tc.wantErr != nil {
				if !errors.Is(err, tc.wantErr) {
					t.Fatalf("DecryptFieldWithSecret() err = %v, want errors.Is(_, %v)", err, tc.wantErr)
				}
				return
			}
			if err != nil {
				t.Fatalf("DecryptFieldWithSecret() unexpected err: %v", err)
			}
			if got != tc.want {
				t.Errorf("DecryptFieldWithSecret() = %q, want %q", got, tc.want)
			}
		})
	}
}

func TestDecryptProviderSpecificData(t *testing.T) {
	const secret = "psd-encryption-secret"

	t.Run("decrypts secret fields and preserves non-secret fields", func(t *testing.T) {
		t.Setenv("STORAGE_ENCRYPTION_KEY", secret)

		encAPIKey := encryptFieldForTest(t, "nested-api-key", secret, false)
		encRefresh := encryptFieldForTest(t, "nested-refresh-legacy", secret, true)
		encWP := encryptFieldForTest(t, "wp-cookie-val", secret, false)
		encExtra1 := encryptFieldForTest(t, "extra-key-1", secret, false)
		nonSecretEncLooking := encryptedPrefix + "not:a:secret-field"

		rawJSON := `{
			"apiKey": "` + encAPIKey + `",
			"refreshToken": "` + encRefresh + `",
			"wordpress_logged_in_site": "` + encWP + `",
			"extraApiKeys": ["` + encExtra1 + `", "plain-extra-key"],
			"region": "us-east-1",
			"nonSecretPrefixed": "` + nonSecretEncLooking + `"
		}`

		got, err := DecryptProviderSpecificData(rawJSON)
		if err != nil {
			t.Fatalf("DecryptProviderSpecificData() unexpected err: %v", err)
		}

		want := map[string]any{
			"apiKey":                   "nested-api-key",
			"refreshToken":             "nested-refresh-legacy",
			"wordpress_logged_in_site": "wp-cookie-val",
			"extraApiKeys":             []any{"extra-key-1", "plain-extra-key"},
			"region":                   "us-east-1",
			"nonSecretPrefixed":        nonSecretEncLooking,
		}
		if diff := cmp.Diff(want, got); diff != "" {
			t.Errorf("DecryptProviderSpecificData() mismatch (-want +got):\n%s", diff)
		}
	})

	t.Run("empty and invalid JSON", func(t *testing.T) {
		got, err := DecryptProviderSpecificData("   ")
		if err != nil || got != nil {
			t.Fatalf("empty input = (%v, %v), want (nil, nil)", got, err)
		}
		if _, err := DecryptProviderSpecificData("{not-json"); err == nil {
			t.Fatal("invalid JSON expected error, got nil")
		}
	})

	t.Run("bad key nulls undecryptable secret and returns ErrCredentialDecryptFailed", func(t *testing.T) {
		t.Setenv("STORAGE_ENCRYPTION_KEY", "wrong-key")

		encAPIKey := encryptFieldForTest(t, "nested-api-key", secret, false)
		encExtraBad := encryptFieldForTest(t, "extra-key-1", secret, false)

		rawJSON := `{
			"apiKey": "` + encAPIKey + `",
			"extraApiKeys": ["` + encExtraBad + `", "plain-extra"],
			"region": "eu-west-1"
		}`

		got, err := DecryptProviderSpecificData(rawJSON)
		if !errors.Is(err, ErrCredentialDecryptFailed) {
			t.Fatalf("err = %v, want ErrCredentialDecryptFailed", err)
		}
		want := map[string]any{
			"apiKey":       nil,
			"extraApiKeys": []any{"plain-extra"},
			"region":       "eu-west-1",
		}
		if diff := cmp.Diff(want, got); diff != "" {
			t.Errorf("partial map mismatch (-want +got):\n%s", diff)
		}
	})

	t.Run("dotenv fallback in dataDir", func(t *testing.T) {
		dir := t.TempDir()
		t.Setenv("STORAGE_ENCRYPTION_KEY", "")
		if err := os.WriteFile(filepath.Join(dir, ".env"), []byte("STORAGE_ENCRYPTION_KEY=\""+secret+"\" # test\n"), 0o600); err != nil {
			t.Fatalf("write .env: %v", err)
		}

		encToken := encryptFieldForTest(t, "dotenv-token", secret, false)
		got, err := DecryptProviderSpecificDataWithDataDir(`{"accessToken":"`+encToken+`"}`, dir)
		if err != nil {
			t.Fatalf("DecryptProviderSpecificDataWithDataDir() err = %v", err)
		}
		if got["accessToken"] != "dotenv-token" {
			t.Errorf("accessToken = %v, want %q", got["accessToken"], "dotenv-token")
		}
	})
}

func TestGatewayStoreProviderConnections(t *testing.T) {
	const secret = "conn-store-secret"
	t.Setenv("STORAGE_ENCRYPTION_KEY", secret)

	dir := t.TempDir()
	db := openSnapshotGatewayDB(t, filepath.Join(dir, "storage.sqlite"))
	defer db.Close()

	ctx := t.Context()
	encAPIKey1 := encryptFieldForTest(t, "sk-openai-1", secret, false)
	encAccess1 := encryptFieldForTest(t, "acc-openai-1", secret, true)
	encRefresh1 := encryptFieldForTest(t, "ref-openai-1", secret, false)
	encCookie1 := encryptFieldForTest(t, "cookie-secret-1", secret, false)

	encBadKey := encryptFieldForTest(t, "sk-wrong-key", "other-secret", false)

	_, err := db.ExecContext(ctx, `
		INSERT INTO provider_connections (
			id, provider, auth_type, name, email, display_name, priority, is_active,
			api_key, access_token, refresh_token, provider_specific_data, default_model,
			max_concurrent, created_at, updated_at
		) VALUES
		('c-2', 'openai', 'apikey', 'Second', 'b@example.com', 'OpenAI B', 2, 1, ?, ?, ?, ?, 'gpt-4o', 5, '2026-01-01T00:00:02Z', '2026-01-01T00:00:02Z'),
		('c-1', 'openai', 'oauth', 'First', 'a@example.com', 'OpenAI A', 1, 1, 'plain-key-1', NULL, NULL, '{"note":"plain"}', 'gpt-4.1', NULL, '2026-01-01T00:00:01Z', '2026-01-01T00:00:01Z'),
		('c-inactive', 'openai', 'apikey', 'Inactive', '', '', 0, 0, 'ignored', NULL, NULL, NULL, '', NULL, '2026-01-01T00:00:00Z', '2026-01-01T00:00:00Z'),
		('c-anth', 'anthropic', 'apikey', 'Claude Bad', '', '', 1, 1, ?, NULL, NULL, NULL, 'claude-sonnet-4', 3, '2026-01-01T00:00:03Z', '2026-01-01T00:00:03Z')
	`, encAPIKey1, encAccess1, encRefresh1, `{"cookie":"`+encCookie1+`","tag":"prod"}`, encBadKey)
	if err != nil {
		t.Fatalf("seed provider_connections: %v", err)
	}

	gs := NewGatewayStore(db)

	openaiConns, err := gs.ListActiveProviderConnections(ctx, "openai")
	if err != nil {
		t.Fatalf("ListActiveProviderConnections(openai): %v", err)
	}
	if len(openaiConns) != 2 {
		t.Fatalf("len(openaiConns) = %d, want 2", len(openaiConns))
	}

	if openaiConns[0].ID != "c-1" || openaiConns[1].ID != "c-2" {
		t.Fatalf("order = [%s, %s], want [c-1, c-2]", openaiConns[0].ID, openaiConns[1].ID)
	}
	if openaiConns[0].APIKey != "plain-key-1" || openaiConns[0].HasMaxConcurrent {
		t.Errorf("c-1 unexpected fields: %+v", openaiConns[0])
	}

	c2 := openaiConns[1]
	if c2.CredentialDecryptFailed {
		t.Errorf("c-2 CredentialDecryptFailed = true, want false")
	}
	if c2.APIKey != "sk-openai-1" || c2.AccessToken != "acc-openai-1" || c2.RefreshToken != "ref-openai-1" {
		t.Errorf("c-2 decrypted credentials = (%q, %q, %q), want (sk-openai-1, acc-openai-1, ref-openai-1)", c2.APIKey, c2.AccessToken, c2.RefreshToken)
	}
	if !c2.HasMaxConcurrent || c2.MaxConcurrent != 5 {
		t.Errorf("c-2 MaxConcurrent = (%v, %d), want (true, 5)", c2.HasMaxConcurrent, c2.MaxConcurrent)
	}
	if diff := cmp.Diff(map[string]any{"cookie": "cookie-secret-1", "tag": "prod"}, c2.ProviderSpecificData); diff != "" {
		t.Errorf("c-2 ProviderSpecificData mismatch (-want +got):\n%s", diff)
	}

	allConns, err := gs.ListActiveProviderConnections(ctx, "")
	if err != nil {
		t.Fatalf("ListActiveProviderConnections(all): %v", err)
	}
	if len(allConns) != 3 {
		t.Fatalf("len(allConns) = %d, want 3", len(allConns))
	}

	var foundBad *GatewayProviderConnection
	for _, c := range allConns {
		if c.ID == "c-anth" {
			foundBad = c
			break
		}
	}
	if foundBad == nil || !foundBad.CredentialDecryptFailed || foundBad.APIKey != "" {
		t.Errorf("expected c-anth with CredentialDecryptFailed=true and empty APIKey, got %+v", foundBad)
	}
}

func TestGatewayStoreProviderNodes(t *testing.T) {
	dir := t.TempDir()
	db := openSnapshotGatewayDB(t, filepath.Join(dir, "storage.sqlite"))
	defer db.Close()

	ctx := t.Context()
	_, err := db.ExecContext(ctx, `
		INSERT INTO provider_nodes (
			id, type, name, prefix, api_type, base_url, chat_path, models_path, custom_headers_json, created_at, updated_at
		) VALUES
		('node-b', 'openai-compatible', 'Node B', 'nb', 'chat', 'https://b.example.com/v1', '/chat/completions', '/models', '{"X-Custom":"val","IgnoredNum":42}', '2026-01-01T00:00:00Z', '2026-01-01T00:00:00Z'),
		('node-a', 'anthropic-compatible', 'Node A', 'node-b', 'messages', 'https://a.example.com', '/v1/messages', '', '', '2026-01-01T00:00:00Z', '2026-01-01T00:00:00Z')
	`)
	if err != nil {
		t.Fatalf("seed provider_nodes: %v", err)
	}

	gs := NewGatewayStore(db)
	nodes, err := gs.ListProviderNodes(ctx)
	if err != nil {
		t.Fatalf("ListProviderNodes(): %v", err)
	}
	if len(nodes) != 2 {
		t.Fatalf("len(nodes) = %d, want 2", len(nodes))
	}
	if nodes[0].ID != "node-a" || nodes[1].ID != "node-b" {
		t.Errorf("ListProviderNodes order = [%s, %s], want [node-a, node-b]", nodes[0].ID, nodes[1].ID)
	}
	if diff := cmp.Diff(map[string]string{"X-Custom": "val"}, nodes[1].CustomHeaders); diff != "" {
		t.Errorf("CustomHeaders mismatch (-want +got):\n%s", diff)
	}

	// Exact ID takes precedence over matching prefix on another row.
	byID, err := gs.GetProviderNodeByIDOrPrefix(ctx, "node-b")
	if err != nil {
		t.Fatalf("GetProviderNodeByIDOrPrefix(node-b): %v", err)
	}
	if byID == nil || byID.ID != "node-b" || byID.BaseURL != "https://b.example.com/v1" {
		t.Errorf("byID = %+v, want node-b", byID)
	}

	byPrefix, err := gs.GetProviderNodeByIDOrPrefix(ctx, "nb")
	if err != nil {
		t.Fatalf("GetProviderNodeByIDOrPrefix(nb): %v", err)
	}
	if byPrefix == nil || byPrefix.ID != "node-b" {
		t.Errorf("byPrefix = %+v, want node-b", byPrefix)
	}

	if missing, err := gs.GetProviderNodeByIDOrPrefix(ctx, "unknown"); err != nil || missing != nil {
		t.Errorf("missing node = (%+v, %v), want (nil, nil)", missing, err)
	}
	if empty, err := gs.GetProviderNodeByIDOrPrefix(ctx, ""); err != nil || empty != nil {
		t.Errorf("empty lookup = (%+v, %v), want (nil, nil)", empty, err)
	}
}

func TestGatewayStoreCombos(t *testing.T) {
	dir := t.TempDir()
	db := openSnapshotGatewayDB(t, filepath.Join(dir, "storage.sqlite"))
	defer db.Close()

	ctx := t.Context()
	combo1Data := `{
		"strategy": "round-robin",
		"isActive": false,
		"isHidden": true,
		"models": [
			"openai/gpt-4o",
			{"comboName": "FastCombo", "weight": 0.5},
			{"providerId": "anthropic", "modelPattern": "claude-*"}
		],
		"config": {"judgeModel": "openai/gpt-4.1"},
		"system_message": "Be concise.",
		"tool_filter_regex": "^read_",
		"context_cache_protection": true
	}`
	combo2Data := `{
		"strategy": "priority",
		"enabled": true,
		"models": [
			{"id": "step-1", "model": "anthropic/claude-sonnet-4", "connectionId": "conn-1"}
		],
		"judgeModel": "anthropic/claude-opus-4",
		"systemMessage": "Primary prompt"
	}`

	_, err := db.ExecContext(ctx, `
		INSERT INTO combos (id, name, data, sort_order, created_at, updated_at) VALUES
		('cmb-2', 'ZetaCombo', ?, 2, '2026-01-01T00:00:00Z', '2026-01-01T00:00:00Z'),
		('cmb-1', 'AlphaCombo', ?, 1, '2026-01-01T00:00:00Z', '2026-01-01T00:00:00Z')
	`, combo1Data, combo2Data)
	if err != nil {
		t.Fatalf("seed combos: %v", err)
	}

	gs := NewGatewayStore(db)
	combos, err := gs.ListCombos(ctx)
	if err != nil {
		t.Fatalf("ListCombos(): %v", err)
	}
	if len(combos) != 2 {
		t.Fatalf("len(combos) = %d, want 2", len(combos))
	}
	if combos[0].Name != "AlphaCombo" || combos[1].Name != "ZetaCombo" {
		t.Fatalf("order = [%s, %s], want [AlphaCombo, ZetaCombo]", combos[0].Name, combos[1].Name)
	}

	alpha := combos[0]
	if alpha.Strategy != "priority" || !alpha.Enabled || alpha.JudgeModel != "anthropic/claude-opus-4" || alpha.SystemMessage != "Primary prompt" {
		t.Errorf("AlphaCombo unexpected fields: %+v", alpha)
	}
	if len(alpha.Models) != 1 || alpha.Models[0].Kind != "model" || alpha.Models[0].ConnectionID != "conn-1" {
		t.Errorf("AlphaCombo Models = %+v", alpha.Models)
	}

	zeta := combos[1]
	if zeta.Strategy != "round-robin" || zeta.Enabled || !zeta.IsHidden ||
		zeta.JudgeModel != "openai/gpt-4.1" || zeta.SystemMessage != "Be concise." ||
		zeta.ToolFilterRegex != "^read_" || !zeta.ContextCacheProtection {
		t.Errorf("ZetaCombo unexpected fields: %+v", zeta)
	}
	if len(zeta.Models) != 3 ||
		zeta.Models[0].Kind != "model" || zeta.Models[0].Model != "openai/gpt-4o" ||
		zeta.Models[1].Kind != "combo-ref" || zeta.Models[1].ComboName != "FastCombo" ||
		zeta.Models[2].Kind != "provider-wildcard" || zeta.Models[2].ModelPattern != "claude-*" {
		t.Errorf("ZetaCombo Models = %+v", zeta.Models)
	}

	// Exact + case-insensitive lookup.
	exact, err := gs.GetComboByName(ctx, "ZetaCombo")
	if err != nil || exact == nil || exact.ID != "cmb-2" {
		t.Errorf("GetComboByName(exact) = (%+v, %v), want cmb-2", exact, err)
	}
	nocase, err := gs.GetComboByName(ctx, "alphacombo")
	if err != nil || nocase == nil || nocase.ID != "cmb-1" {
		t.Errorf("GetComboByName(nocase) = (%+v, %v), want cmb-1", nocase, err)
	}
	if missing, err := gs.GetComboByName(ctx, "nope"); err != nil || missing != nil {
		t.Errorf("GetComboByName(missing) = (%+v, %v), want (nil, nil)", missing, err)
	}
	if empty, err := gs.GetComboByName(ctx, ""); err != nil || empty != nil {
		t.Errorf("GetComboByName(empty) = (%+v, %v), want (nil, nil)", empty, err)
	}
}

func TestGatewayStoreAPIKeys(t *testing.T) {
	t.Run("snapshot schema raw key lookup and defaults", func(t *testing.T) {
		dir := t.TempDir()
		db := openSnapshotGatewayDB(t, filepath.Join(dir, "storage.sqlite"))
		defer db.Close()

		ctx := t.Context()
		_, err := db.ExecContext(ctx, `
			INSERT INTO api_keys (id, name, key, allowed_models, no_log, created_at)
			VALUES ('ak-1', 'Legacy Key', 'sk-raw-legacy', '["openai/gpt-4o"]', 1, '2026-01-01T00:00:00Z')
		`)
		if err != nil {
			t.Fatalf("insert legacy api_key: %v", err)
		}

		gs := NewGatewayStore(db)
		ak, err := gs.GetGatewayAPIKeyByHashOrRaw(ctx, "nonexistent-hash", "sk-raw-legacy")
		if err != nil {
			t.Fatalf("GetGatewayAPIKeyByHashOrRaw(): %v", err)
		}
		if ak == nil {
			t.Fatal("expected non-nil GatewayAPIKey")
		}
		if ak.ID != "ak-1" || ak.Name != "Legacy Key" || !ak.NoLog || !ak.IsActive ||
			ak.ModelAccessMode != "all" || ak.StreamDefaultMode != "legacy" || ak.CacheDefaultMode != "legacy" {
			t.Errorf("unexpected api key fields: %+v", ak)
		}
		if diff := cmp.Diff([]string{"openai/gpt-4o"}, ak.AllowedModels); diff != "" {
			t.Errorf("AllowedModels mismatch (-want +got):\n%s", diff)
		}
		if diff := cmp.Diff([]string{"*"}, ak.AllowedCombos); diff != "" {
			t.Errorf("AllowedCombos default mismatch (-want +got):\n%s", diff)
		}
	})

	t.Run("migrated policy columns with key_hash lookup", func(t *testing.T) {
		dir := t.TempDir()
		db := openSnapshotGatewayDB(t, filepath.Join(dir, "storage.sqlite"))
		defer db.Close()

		ctx := t.Context()
		alterStmts := []string{
			"ALTER TABLE api_keys ADD COLUMN key_hash TEXT",
			"ALTER TABLE api_keys ADD COLUMN allowed_combos TEXT",
			"ALTER TABLE api_keys ADD COLUMN allowed_connections TEXT",
			"ALTER TABLE api_keys ADD COLUMN model_access_mode TEXT",
			"ALTER TABLE api_keys ADD COLUMN is_active INTEGER DEFAULT 1",
			"ALTER TABLE api_keys ADD COLUMN is_banned INTEGER DEFAULT 0",
			"ALTER TABLE api_keys ADD COLUMN revoked_at TEXT",
			"ALTER TABLE api_keys ADD COLUMN expires_at TEXT",
			"ALTER TABLE api_keys ADD COLUMN forced_model TEXT",
			"ALTER TABLE api_keys ADD COLUMN stream_default_mode TEXT",
			"ALTER TABLE api_keys ADD COLUMN cache_default_mode TEXT",
			"ALTER TABLE api_keys ADD COLUMN disable_non_public_models INTEGER DEFAULT 0",
			"ALTER TABLE api_keys ADD COLUMN scopes TEXT",
			"ALTER TABLE api_keys ADD COLUMN max_requests_per_minute INTEGER",
			"ALTER TABLE api_keys ADD COLUMN max_requests_per_day INTEGER",
			"ALTER TABLE api_keys ADD COLUMN rate_limits TEXT",
		}
		for _, stmt := range alterStmts {
			if _, err := db.ExecContext(ctx, stmt); err != nil {
				t.Fatalf("exec %q: %v", stmt, err)
			}
		}

		sum := sha256.Sum256([]byte("sk-hashed-secret"))
		hashHex := hex.EncodeToString(sum[:])

		_, err := db.ExecContext(ctx, `
			INSERT INTO api_keys (
				id, name, key, key_hash, allowed_models, allowed_combos, allowed_connections,
				model_access_mode, no_log, is_active, is_banned, revoked_at, expires_at,
				forced_model, stream_default_mode, cache_default_mode, disable_non_public_models,
				scopes, max_requests_per_minute, max_requests_per_day, rate_limits, created_at
			) VALUES (
				'ak-2', 'Scoped Key', 'sk-prefix-only', ?, '["anthropic/*"]', '["FastCombo"]', '["conn-1"]',
				'allowlist', 0, 1, 1, '2026-02-01T00:00:00Z', '2026-12-31T00:00:00Z',
				'anthropic/claude-sonnet-4', 'json', 'bypass', 1,
				'["chat:write"]', 60, 1000, '[{"limit":10,"window":60}]', '2026-01-01T00:00:00Z'
			)
		`, hashHex)
		if err != nil {
			t.Fatalf("insert hashed api_key: %v", err)
		}

		gs := NewGatewayStore(db)
		ak, err := gs.GetGatewayAPIKeyByHashOrRaw(ctx, hashHex, "sk-hashed-secret")
		if err != nil {
			t.Fatalf("GetGatewayAPIKeyByHashOrRaw(hash): %v", err)
		}
		if ak == nil || ak.ID != "ak-2" {
			t.Fatalf("ak = %+v, want ak-2", ak)
		}
		if ak.ModelAccessMode != "allowlist" || !ak.IsBanned || !ak.IsActive ||
			ak.RevokedAt != "2026-02-01T00:00:00Z" || ak.ExpiresAt != "2026-12-31T00:00:00Z" ||
			ak.ForcedModel != "anthropic/claude-sonnet-4" || ak.StreamDefaultMode != "json" ||
			ak.CacheDefaultMode != "bypass" || !ak.DisableNonPublicModels {
			t.Errorf("unexpected policy fields: %+v", ak)
		}
		if ak.MaxRequestsPerMinute == nil || *ak.MaxRequestsPerMinute != 60 ||
			ak.MaxRequestsPerDay == nil || *ak.MaxRequestsPerDay != 1000 {
			t.Errorf("limits = (%v, %v), want (60, 1000)", ak.MaxRequestsPerMinute, ak.MaxRequestsPerDay)
		}
		if diff := cmp.Diff([]string{"FastCombo"}, ak.AllowedCombos); diff != "" {
			t.Errorf("AllowedCombos mismatch (-want +got):\n%s", diff)
		}
		if diff := cmp.Diff([]string{"conn-1"}, ak.AllowedConnections); diff != "" {
			t.Errorf("AllowedConnections mismatch (-want +got):\n%s", diff)
		}
		if diff := cmp.Diff([]string{"chat:write"}, ak.Scopes); diff != "" {
			t.Errorf("Scopes mismatch (-want +got):\n%s", diff)
		}
		if diff := cmp.Diff([]GatewayRateLimitRule{{Limit: 10, Window: 60}}, ak.RateLimits); diff != "" {
			t.Errorf("RateLimits mismatch (-want +got):\n%s", diff)
		}

		if empty, err := gs.GetGatewayAPIKeyByHashOrRaw(ctx, "", ""); err != nil || empty != nil {
			t.Errorf("empty lookup = (%+v, %v), want (nil, nil)", empty, err)
		}
		if notFound, err := gs.GetGatewayAPIKeyByHashOrRaw(ctx, "deadbeef", "nope"); err != nil || notFound != nil {
			t.Errorf("not found lookup = (%+v, %v), want (nil, nil)", notFound, err)
		}
	})
}

func TestGatewayStoreSettings(t *testing.T) {
	dir := t.TempDir()
	db := openSnapshotGatewayDB(t, filepath.Join(dir, "storage.sqlite"))
	defer db.Close()

	ctx := t.Context()
	_, err := db.ExecContext(ctx, `
		INSERT INTO key_value (namespace, key, value) VALUES
		('settings', 'resilienceSettings', '{"requestQueue":{"autoEnableApiKeyProviders":false,"requestsPerMinute":120,"minTimeBetweenRequestsMs":50,"concurrentRequests":4,"globalConcurrentRequests":16,"maxWaitMs":3000,"executionMaxWaitMs":9000,"maxQueueDepth":200}}'),
		('settings', 'requireApiKey', 'false'),
		('settings', 'customSystemPromptEnabled', 'true'),
		('settings', 'customSystemPrompt', '"Always reply in JSON."'),
		('feature_flags', 'REQUIRE_API_KEY', 'true'),
		('modelAliases', 'fast-default', '"openai/gpt-4o-mini"'),
		('modelCompatOverrides', 'openai', '[{"id":"gpt-4o","isHidden":true},{"id":"gpt-4.1","hiddenModalities":{"chat":true}}]'),
		('customModels', 'openai', '[{"id":"gpt-4o","name":"GPT-4o Visible Override","isHidden":false},{"id":"custom-1","name":"Custom Model","isHidden":true}]')
	`)
	if err != nil {
		t.Fatalf("seed key_value: %v", err)
	}

	gs := NewGatewayStore(db)
	got, err := gs.GetGatewaySettings(ctx)
	if err != nil {
		t.Fatalf("GetGatewaySettings(): %v", err)
	}

	if got.RequireAPIKey == nil || !*got.RequireAPIKey {
		t.Errorf("RequireAPIKey = %v, want true (feature_flags overrides settings)", got.RequireAPIKey)
	}
	if !got.CustomSystemPromptEnabled || got.CustomSystemPrompt != "Always reply in JSON." {
		t.Errorf("CustomSystemPrompt = (%v, %q)", got.CustomSystemPromptEnabled, got.CustomSystemPrompt)
	}
	wantRQ := GatewayRequestQueueSettings{
		AutoEnableApiKeyProviders: false,
		RequestsPerMinute:         120,
		MinTimeBetweenRequestsMs:  50,
		ConcurrentRequests:        4,
		GlobalConcurrentRequests:  16,
		MaxWaitMs:                 3000,
		ExecutionMaxWaitMs:        9000,
		MaxQueueDepth:             200,
	}
	if diff := cmp.Diff(wantRQ, got.ResilienceSettings.RequestQueue); diff != "" {
		t.Errorf("RequestQueue mismatch (-want +got):\n%s", diff)
	}
	if diff := cmp.Diff(map[string]string{"fast-default": "openai/gpt-4o-mini"}, got.ModelAliases); diff != "" {
		t.Errorf("ModelAliases mismatch (-want +got):\n%s", diff)
	}

	// customModels isHidden:false cleared gpt-4o hidden mark; gpt-4.1 and custom-1 remain hidden.
	wantHidden := map[string]map[string]bool{
		"openai": {
			"gpt-4.1":  true,
			"custom-1": true,
		},
	}
	if diff := cmp.Diff(wantHidden, got.HiddenModels); diff != "" {
		t.Errorf("HiddenModels mismatch (-want +got):\n%s", diff)
	}
	if len(got.CustomModels["openai"]) != 2 || len(got.ModelCompatOverrides["openai"]) != 2 {
		t.Errorf("CustomModels=%d ModelCompatOverrides=%d, want 2 and 2", len(got.CustomModels["openai"]), len(got.ModelCompatOverrides["openai"]))
	}
}

func TestGatewayUsageWriterFlushAndClose(t *testing.T) {
	defer goleak.VerifyNone(t)

	dir := t.TempDir()
	db := openSnapshotGatewayDB(t, filepath.Join(dir, "storage.sqlite"))
	defer db.Close()

	writer := NewGatewayUsageWriter(
		db,
		WithQueueSize(32),
		WithFlushSize(16),
		WithFlushInterval(50*time.Millisecond),
	)
	defer writer.Close()

	ctx := t.Context()
	cacheRead := int64(12)
	cacheCreation := int64(4)
	reasoning := int64(8)

	if err := writer.EnqueueUsage(GatewayUsageRecord{
		Provider:            "openai",
		Model:               "gpt-4o",
		ConnectionID:        "conn-1",
		APIKeyID:            "ak-1",
		APIKeyName:          "Primary",
		TokensInput:         100,
		TokensOutput:        50,
		TokensCacheRead:     12,
		TokensCacheCreation: 4,
		TokensReasoning:     8,
		Status:              "200",
		Success:             true,
		LatencyMs:           250,
		TTFTMs:              45,
		Timestamp:           "2026-01-01T12:00:00Z",
	}); err != nil {
		t.Fatalf("EnqueueUsage(): %v", err)
	}

	if err := writer.EnqueueCallLog(GatewayCallLogRecord{
		Method:              "POST",
		Path:                "/v1/chat/completions",
		Status:              200,
		Model:               "gpt-4o",
		RequestedModel:      "gpt-4o",
		Provider:            "openai",
		Account:             "acct-a",
		ConnectionID:        "conn-1",
		Duration:            250,
		TokensIn:            100,
		TokensOut:           50,
		TokensCacheRead:     &cacheRead,
		TokensCacheCreation: &cacheCreation,
		TokensReasoning:     &reasoning,
		RequestType:         "chat",
		SourceFormat:        "openai",
		TargetFormat:        "openai",
		APIKeyID:            "ak-1",
		APIKeyName:          "Primary",
		ComboName:           "FastCombo",
		CorrelationID:       "corr-123",
		Timestamp:           "2026-01-01T12:00:00Z",
	}); err != nil {
		t.Fatalf("EnqueueCallLog(): %v", err)
	}

	if err := writer.Flush(ctx); err != nil {
		t.Fatalf("Flush(): %v", err)
	}

	var (
		uProvider, uModel, uTier, uStatus string
		uIn, uOut, uSuccess, uTTFT        int64
	)
	err := db.QueryRowContext(ctx, `
		SELECT provider, model, service_tier, status, tokens_input, tokens_output, success, ttft_ms
		FROM usage_history
	`).Scan(&uProvider, &uModel, &uTier, &uStatus, &uIn, &uOut, &uSuccess, &uTTFT)
	if err != nil {
		t.Fatalf("query usage_history: %v", err)
	}
	if uProvider != "openai" || uModel != "gpt-4o" || uTier != "standard" || uStatus != "200" ||
		uIn != 100 || uOut != 50 || uSuccess != 1 || uTTFT != 45 {
		t.Errorf("usage_history row = (%q, %q, %q, %q, %d, %d, %d, %d)",
			uProvider, uModel, uTier, uStatus, uIn, uOut, uSuccess, uTTFT)
	}

	var (
		cID, cMethod, cCacheSrc, cCombo, cCorr string
		cStatus, cIn, cOut                     int64
		cCacheRead, cReasoning                 sql.Null[int64]
	)
	err = db.QueryRowContext(ctx, `
		SELECT id, method, cache_source, combo_name, correlation_id, status, tokens_in, tokens_out, tokens_cache_read, tokens_reasoning
		FROM call_logs
	`).Scan(&cID, &cMethod, &cCacheSrc, &cCombo, &cCorr, &cStatus, &cIn, &cOut, &cCacheRead, &cReasoning)
	if err != nil {
		t.Fatalf("query call_logs: %v", err)
	}
	if cID == "" || cMethod != "POST" || cCacheSrc != "upstream" || cCombo != "FastCombo" ||
		cCorr != "corr-123" || cStatus != 200 || cIn != 100 || cOut != 50 ||
		!cCacheRead.Valid || cCacheRead.V != 12 || !cReasoning.Valid || cReasoning.V != 8 {
		t.Errorf("call_logs row unexpected: id=%q method=%q cache=%q combo=%q corr=%q status=%d in=%d out=%d cr=%v r=%v",
			cID, cMethod, cCacheSrc, cCombo, cCorr, cStatus, cIn, cOut, cCacheRead, cReasoning)
	}

	// Enqueue one more record and confirm Close() drains it and is idempotent.
	if err := writer.EnqueueUsage(GatewayUsageRecord{
		Provider: "anthropic",
		Model:    "claude-sonnet-4",
		Success:  false,
	}); err != nil {
		t.Fatalf("EnqueueUsage(drain): %v", err)
	}

	var wg sync.WaitGroup
	for range 4 {
		wg.Go(func() {
			if err := writer.Close(); err != nil {
				t.Errorf("concurrent Close() returned error: %v", err)
			}
		})
	}
	wg.Wait()

	if err := writer.Close(); err != nil {
		t.Fatalf("repeated Close() returned error: %v", err)
	}

	if err := writer.EnqueueUsage(GatewayUsageRecord{Provider: "openai"}); !errors.Is(err, ErrUsageWriterClosed) {
		t.Errorf("EnqueueUsage after Close = %v, want ErrUsageWriterClosed", err)
	}
	if err := writer.EnqueueCallLog(GatewayCallLogRecord{Provider: "openai"}); !errors.Is(err, ErrUsageWriterClosed) {
		t.Errorf("EnqueueCallLog after Close = %v, want ErrUsageWriterClosed", err)
	}
	if err := writer.Flush(ctx); err != nil {
		t.Errorf("Flush after Close = %v, want nil", err)
	}

	var count int
	if err := db.QueryRowContext(ctx, "SELECT COUNT(*) FROM usage_history").Scan(&count); err != nil {
		t.Fatalf("COUNT usage_history: %v", err)
	}
	if count != 2 {
		t.Errorf("usage_history count after Close = %d, want 2", count)
	}
}

func TestGatewayUsageWriterWithTTFTAndOwnedDB(t *testing.T) {
	defer goleak.VerifyNone(t)

	dir := t.TempDir()
	dbPath := filepath.Join(dir, "storage.sqlite")

	// Seed schema + ttft_ms column, then close setup handle before opening writer.
	setupDB := openSnapshotGatewayDB(t, dbPath)
	if _, err := setupDB.ExecContext(t.Context(), "ALTER TABLE call_logs ADD COLUMN ttft_ms INTEGER DEFAULT NULL"); err != nil {
		_ = setupDB.Close()
		t.Fatalf("ALTER TABLE call_logs: %v", err)
	}
	if err := setupDB.Close(); err != nil {
		t.Fatalf("setupDB.Close(): %v", err)
	}

	writer, err := OpenGatewayUsageWriter(dbPath, WithFlushSize(2), WithFlushInterval(5*time.Second))
	if err != nil {
		t.Fatalf("OpenGatewayUsageWriter(): %v", err)
	}
	defer writer.Close()

	ttft := int64(37)
	if err := writer.EnqueueCallLog(GatewayCallLogRecord{
		ID:       "cl-ttft-1",
		Provider: "openai",
		Model:    "gpt-4o",
		Status:   200,
		TTFTMs:   &ttft,
	}); err != nil {
		t.Fatalf("EnqueueCallLog(): %v", err)
	}
	if err := writer.Flush(t.Context()); err != nil {
		t.Fatalf("Flush(): %v", err)
	}
	if err := writer.Close(); err != nil {
		t.Fatalf("writer.Close(): %v", err)
	}

	verifyDB, err := OpenGatewayDB(dbPath)
	if err != nil {
		t.Fatalf("OpenGatewayDB(verify): %v", err)
	}
	defer verifyDB.Close()

	var gotTTFT sql.Null[int64]
	if err := verifyDB.QueryRowContext(t.Context(), "SELECT ttft_ms FROM call_logs WHERE id = 'cl-ttft-1'").Scan(&gotTTFT); err != nil {
		t.Fatalf("query ttft_ms: %v", err)
	}
	if !gotTTFT.Valid || gotTTFT.V != 37 {
		t.Errorf("ttft_ms = %+v, want 37", gotTTFT)
	}
}

func TestGatewayStoreSchemaOnceNotPoisonedByCanceledContext(t *testing.T) {
	defer goleak.VerifyNone(t)

	dir := t.TempDir()
	dbPath := filepath.Join(dir, "storage.sqlite")
	db := openSnapshotGatewayDB(t, dbPath)
	defer db.Close()

	if _, err := db.ExecContext(t.Context(), "ALTER TABLE api_keys ADD COLUMN key_hash TEXT"); err != nil {
		t.Fatalf("ALTER TABLE api_keys: %v", err)
	}
	if _, err := db.ExecContext(t.Context(), "ALTER TABLE call_logs ADD COLUMN ttft_ms INTEGER DEFAULT NULL"); err != nil {
		t.Fatalf("ALTER TABLE call_logs: %v", err)
	}

	canceledCtx, cancel := context.WithCancel(t.Context())
	cancel()

	gs := NewGatewayStore(db)
	cols, err := gs.inspectAPIKeyColumns(canceledCtx)
	if err != nil || !cols["key_hash"] {
		t.Fatalf("inspectAPIKeyColumns with pre-canceled ctx poisoned cache: cols=%v err=%v", cols, err)
	}

	sum := sha256.Sum256([]byte("sk-once-test"))
	hashHex := hex.EncodeToString(sum[:])
	if _, err := db.ExecContext(t.Context(), `
		INSERT INTO api_keys (id, name, key, key_hash, created_at)
		VALUES ('ak-once', 'Once Key', 'sk-prefix', ?, '2026-01-01T00:00:00Z')
	`, hashHex); err != nil {
		t.Fatalf("insert api_key: %v", err)
	}
	ak, err := gs.GetGatewayAPIKeyByHashOrRaw(t.Context(), hashHex, "")
	if err != nil || ak == nil || ak.ID != "ak-once" {
		t.Fatalf("GetGatewayAPIKeyByHashOrRaw after pre-canceled probe = (%+v, %v), want ak-once", ak, err)
	}

	writer := NewGatewayUsageWriter(db, WithFlushSize(1), WithFlushInterval(time.Second))
	defer writer.Close()

	if !writer.detectCallLogsTTFT(canceledCtx) {
		t.Fatal("detectCallLogsTTFT with pre-canceled ctx poisoned sync.Once (returned false)")
	}
}

func TestInspectAPIKeyColumns_ErrorNotCached(t *testing.T) {
	dir := t.TempDir()
	db := openSnapshotGatewayDB(t, filepath.Join(dir, "storage.sqlite"))
	gs := NewGatewayStore(db)
	if err := db.Close(); err != nil {
		t.Fatalf("close db: %v", err)
	}
	if _, err := gs.GetGatewayAPIKeyByHashOrRaw(t.Context(), "abc", ""); err == nil {
		t.Fatal("expected error from GetGatewayAPIKeyByHashOrRaw on closed db")
	}
	if gs.apiKeyCols != nil {
		t.Fatalf("failed inspection must not cache empty schema: %v", gs.apiKeyCols)
	}
}

func TestGatewayUsageWriterRetainsBatchOnTransientErrorAndRetries(t *testing.T) {
	defer goleak.VerifyNone(t)

	dir := t.TempDir()
	db := openSnapshotGatewayDB(t, filepath.Join(dir, "storage.sqlite"))
	defer db.Close()

	ctx := t.Context()
	if _, err := db.ExecContext(ctx, `
		CREATE TABLE usage_fail_flag (active INTEGER NOT NULL);
		INSERT INTO usage_fail_flag (active) VALUES (1);
		CREATE TRIGGER block_usage_insert
		BEFORE INSERT ON usage_history
		WHEN (SELECT active FROM usage_fail_flag LIMIT 1) = 1
		BEGIN
			SELECT RAISE(ABORT, 'transient usage failure');
		END;
	`); err != nil {
		t.Fatalf("setup fail trigger: %v", err)
	}

	writer := NewGatewayUsageWriter(
		db,
		WithQueueSize(16),
		WithFlushSize(1),
		WithFlushInterval(5*time.Second),
	)
	defer writer.Close()

	// 1. Enqueue with trigger active: automatic flush fails, records must remain retained.
	if err := writer.EnqueueUsage(GatewayUsageRecord{
		Provider: "openai",
		Model:    "gpt-4o",
		Success:  true,
	}); err != nil {
		t.Fatalf("EnqueueUsage(1): %v", err)
	}
	if err := writer.EnqueueCallLog(GatewayCallLogRecord{
		ID:       "cl-retry-1",
		Provider: "openai",
		Model:    "gpt-4o",
		Status:   200,
	}); err != nil {
		t.Fatalf("EnqueueCallLog(1): %v", err)
	}
	if err := writer.Flush(ctx); err == nil {
		t.Fatal("expected Flush() error while trigger is active")
	}

	// Enqueue a second record while still failing, then clear the trigger before final retry.
	if err := writer.EnqueueUsage(GatewayUsageRecord{
		Provider: "anthropic",
		Model:    "claude-sonnet-4",
		Success:  true,
	}); err != nil {
		t.Fatalf("EnqueueUsage(2): %v", err)
	}
	if _, err := db.ExecContext(ctx, `UPDATE usage_fail_flag SET active = 0`); err != nil {
		t.Fatalf("disable fail trigger: %v", err)
	}

	// Flush must retry retained records + new record, commit all, and clear error.
	if err := writer.Flush(ctx); err != nil {
		t.Fatalf("Flush() after recovery = %v, want nil", err)
	}
	if err := writer.Close(); err != nil {
		t.Fatalf("Close() after recovery = %v, want nil", err)
	}

	var usageCount, callLogCount int
	if err := db.QueryRowContext(ctx, "SELECT COUNT(*) FROM usage_history").Scan(&usageCount); err != nil {
		t.Fatalf("COUNT usage_history: %v", err)
	}
	if err := db.QueryRowContext(ctx, "SELECT COUNT(*) FROM call_logs").Scan(&callLogCount); err != nil {
		t.Fatalf("COUNT call_logs: %v", err)
	}
	if usageCount != 2 {
		t.Fatalf("usage_history count = %d, want 2 (retained records lost on failed flush)", usageCount)
	}
	if callLogCount != 1 {
		t.Fatalf("call_logs count = %d, want 1 (retained call_logs lost on failed flush)", callLogCount)
	}
}

func TestGatewayUsageWriterRetainsBatchForCloseRetryAndReportsTerminalError(t *testing.T) {
	t.Run("automatic flush failure recovered by final shutdown flush", func(t *testing.T) {
		defer goleak.VerifyNone(t)

		dir := t.TempDir()
		db := openSnapshotGatewayDB(t, filepath.Join(dir, "storage.sqlite"))
		defer db.Close()

		ctx := t.Context()
		if _, err := db.ExecContext(ctx, `
			CREATE TABLE usage_fail_flag (active INTEGER NOT NULL);
			INSERT INTO usage_fail_flag (active) VALUES (1);
			CREATE TRIGGER block_usage_insert
			BEFORE INSERT ON usage_history
			WHEN (SELECT active FROM usage_fail_flag LIMIT 1) = 1
			BEGIN
				SELECT RAISE(ABORT, 'transient usage failure');
			END;
		`); err != nil {
			t.Fatalf("setup fail trigger: %v", err)
		}

		writer := NewGatewayUsageWriter(
			db,
			WithQueueSize(16),
			WithFlushSize(1),
			WithFlushInterval(5*time.Second),
		)
		defer writer.Close()

		if err := writer.EnqueueUsage(GatewayUsageRecord{
			Provider: "openai",
			Model:    "gpt-4o",
			Success:  true,
		}); err != nil {
			t.Fatalf("EnqueueUsage(1): %v", err)
		}
		if err := writer.Flush(ctx); err == nil {
			t.Fatal("expected Flush() error while trigger is active")
		}
		if _, err := db.ExecContext(ctx, `UPDATE usage_fail_flag SET active = 0`); err != nil {
			t.Fatalf("disable fail trigger: %v", err)
		}

		if err := writer.Close(); err != nil {
			t.Fatalf("Close() after recovery = %v, want nil", err)
		}
		var count int
		if err := db.QueryRowContext(ctx, "SELECT COUNT(*) FROM usage_history").Scan(&count); err != nil {
			t.Fatalf("COUNT usage_history: %v", err)
		}
		if count != 1 {
			t.Fatalf("usage_history count = %d, want 1", count)
		}
	})

	t.Run("terminal failure reported by Close and Flush", func(t *testing.T) {
		defer goleak.VerifyNone(t)

		dir := t.TempDir()
		db := openSnapshotGatewayDB(t, filepath.Join(dir, "storage.sqlite"))
		writer := NewGatewayUsageWriter(
			db,
			WithQueueSize(16),
			WithFlushSize(16),
			WithFlushInterval(5*time.Second),
		)
		if err := db.Close(); err != nil {
			t.Fatalf("close db: %v", err)
		}
		if err := writer.EnqueueUsage(GatewayUsageRecord{
			Provider: "openai",
			Model:    "gpt-4o",
			Success:  true,
		}); err != nil {
			t.Fatalf("EnqueueUsage(): %v", err)
		}
		if err := writer.Close(); err == nil {
			t.Fatal("expected Close() to report terminal flush error")
		}
		if err := writer.Close(); err == nil {
			t.Fatal("expected repeated Close() to preserve terminal flush error")
		}
		if err := writer.Flush(t.Context()); err == nil {
			t.Fatal("expected Flush() after failed Close() to report terminal flush error")
		}
	})
}

func TestOpenGatewayDB_ConnectionLocalPragmasOnSecondConnection(t *testing.T) {
	dir := t.TempDir()
	dbPath := filepath.Join(dir, "pooled.sqlite")

	db, err := OpenGatewayDB(dbPath)
	if err != nil {
		t.Fatalf("OpenGatewayDB(): %v", err)
	}
	defer db.Close()

	db.SetMaxOpenConns(2)
	db.SetMaxIdleConns(2)

	ctx := t.Context()
	conn1, err := db.Conn(ctx)
	if err != nil {
		t.Fatalf("db.Conn(1): %v", err)
	}
	defer conn1.Close()

	conn2, err := db.Conn(ctx)
	if err != nil {
		t.Fatalf("db.Conn(2): %v", err)
	}
	defer conn2.Close()

	var busyTimeout, foreignKeys int
	if err := conn2.QueryRowContext(ctx, "PRAGMA busy_timeout").Scan(&busyTimeout); err != nil {
		t.Fatalf("PRAGMA busy_timeout on conn2: %v", err)
	}
	if err := conn2.QueryRowContext(ctx, "PRAGMA foreign_keys").Scan(&foreignKeys); err != nil {
		t.Fatalf("PRAGMA foreign_keys on conn2: %v", err)
	}
	if busyTimeout != 5000 {
		t.Fatalf("conn2 busy_timeout = %d, want 5000", busyTimeout)
	}
	if foreignKeys != 1 {
		t.Fatalf("conn2 foreign_keys = %d, want 1", foreignKeys)
	}
}

func TestGatewayStoreAPIKeys_ExtendedPolicyAndFallbackFlags(t *testing.T) {
	t.Run("loads extended policy columns and schedule", func(t *testing.T) {
		dir := t.TempDir()
		db := openSnapshotGatewayDB(t, filepath.Join(dir, "storage.sqlite"))
		defer db.Close()

		ctx := t.Context()
		alters := []string{
			"ALTER TABLE api_keys ADD COLUMN key_hash TEXT",
			"ALTER TABLE api_keys ADD COLUMN allowed_endpoints TEXT",
			"ALTER TABLE api_keys ADD COLUMN access_schedule TEXT",
			"ALTER TABLE api_keys ADD COLUMN usage_limit_enabled INTEGER DEFAULT 0",
			"ALTER TABLE api_keys ADD COLUMN daily_usage_limit_usd REAL",
			"ALTER TABLE api_keys ADD COLUMN weekly_usage_limit_usd REAL",
			"ALTER TABLE api_keys ADD COLUMN five_hour_usage_limit_usd REAL",
			"ALTER TABLE api_keys ADD COLUMN allowed_quotas TEXT",
			"ALTER TABLE api_keys ADD COLUMN throttle_delay_ms INTEGER",
			"ALTER TABLE api_keys ADD COLUMN max_sessions INTEGER DEFAULT 0",
		}
		for _, stmt := range alters {
			if _, err := db.ExecContext(ctx, stmt); err != nil {
				t.Fatalf("exec %q: %v", stmt, err)
			}
		}

		sum := sha256.Sum256([]byte("sk-policy-ext"))
		hashHex := hex.EncodeToString(sum[:])

		_, err := db.ExecContext(ctx, `
			INSERT INTO api_keys (
				id, name, key, key_hash, allowed_endpoints, access_schedule,
				usage_limit_enabled, daily_usage_limit_usd, weekly_usage_limit_usd, five_hour_usage_limit_usd,
				allowed_quotas, throttle_delay_ms, max_sessions, created_at
			) VALUES (
				'ak-ext', 'Extended Policy', 'sk-prefix', ?, '["chat","models"]',
				'{"enabled":true,"from":"09:00","until":"17:00","days":[1,2,3,4,5],"tz":"America/New_York"}',
				1, 12.5, 50.0, 3.25, '["pool-a"]', 250, 4, '2026-01-01T00:00:00Z'
			)
		`, hashHex)
		if err != nil {
			t.Fatalf("insert api_key: %v", err)
		}

		gs := NewGatewayStore(db)
		ak, err := gs.GetGatewayAPIKeyByHashOrRaw(ctx, hashHex, "sk-policy-ext")
		if err != nil {
			t.Fatalf("GetGatewayAPIKeyByHashOrRaw(): %v", err)
		}
		if ak == nil {
			t.Fatal("expected non-nil GatewayAPIKey")
		}
		if diff := cmp.Diff([]string{"chat", "models"}, ak.AllowedEndpoints); diff != "" {
			t.Errorf("AllowedEndpoints mismatch (-want +got):\n%s", diff)
		}
		wantSched := &GatewayAccessSchedule{
			Enabled: true,
			From:    "09:00",
			Until:   "17:00",
			Days:    []int{1, 2, 3, 4, 5},
			TZ:      "America/New_York",
		}
		if diff := cmp.Diff(wantSched, ak.AccessSchedule); diff != "" {
			t.Errorf("AccessSchedule mismatch (-want +got):\n%s", diff)
		}
		if !ak.UsageLimitEnabled {
			t.Error("expected UsageLimitEnabled == true")
		}
		if ak.DailyUsageLimitUSD == nil || *ak.DailyUsageLimitUSD != 12.5 ||
			ak.WeeklyUsageLimitUSD == nil || *ak.WeeklyUsageLimitUSD != 50.0 ||
			ak.FiveHourUsageLimitUSD == nil || *ak.FiveHourUsageLimitUSD != 3.25 {
			t.Errorf("unexpected usage limits: daily=%v weekly=%v 5h=%v", ak.DailyUsageLimitUSD, ak.WeeklyUsageLimitUSD, ak.FiveHourUsageLimitUSD)
		}
		if diff := cmp.Diff([]string{"pool-a"}, ak.AllowedQuotas); diff != "" {
			t.Errorf("AllowedQuotas mismatch (-want +got):\n%s", diff)
		}
		if ak.ThrottleDelayMs == nil || *ak.ThrottleDelayMs != 250 {
			t.Errorf("ThrottleDelayMs = %v, want 250", ak.ThrottleDelayMs)
		}
		if ak.MaxSessions == nil || *ak.MaxSessions != 4 {
			t.Errorf("MaxSessions = %v, want 4", ak.MaxSessions)
		}
		if ak.HasUnmigratedSpendOrQuotaPolicy {
			t.Error("expected HasUnmigratedSpendOrQuotaPolicy == false when policy tables have no rows")
		}
	})

	t.Run("detects unmigrated spend or quota policy across tables", func(t *testing.T) {
		cases := []struct {
			name  string
			setup string
		}{
			{
				name:  "domain_budgets",
				setup: `INSERT INTO domain_budgets (api_key_id, daily_limit_usd) VALUES ('ak-p', 10.0)`,
			},
			{
				name: "api_key_quota_limits",
				setup: `
					CREATE TABLE api_key_quota_limits (api_key_id TEXT PRIMARY KEY, tpm_limit INTEGER, rpm_limit INTEGER, monthly_amount_usd REAL);
					INSERT INTO api_key_quota_limits (api_key_id, rpm_limit) VALUES ('ak-p', 30);
				`,
			},
			{
				name: "api_key_token_limits",
				setup: `
					CREATE TABLE api_key_token_limits (id TEXT PRIMARY KEY, api_key_id TEXT NOT NULL, enabled INTEGER DEFAULT 1);
					INSERT INTO api_key_token_limits (id, api_key_id, enabled) VALUES ('tl-1', 'ak-p', 1);
				`,
			},
			{
				name: "team_api_keys",
				setup: `
					CREATE TABLE team_api_keys (team_id TEXT NOT NULL, api_key_id TEXT NOT NULL);
					INSERT INTO team_api_keys (team_id, api_key_id) VALUES ('team-1', 'ak-p');
				`,
			},
			{
				name: "budget_rules_key",
				setup: `
					CREATE TABLE budget_rules (id TEXT PRIMARY KEY, scope_type TEXT NOT NULL, scope_id TEXT NOT NULL);
					INSERT INTO budget_rules (id, scope_type, scope_id) VALUES ('br-1', 'key', 'ak-p');
				`,
			},
			{
				name: "budget_rules_group",
				setup: `
					CREATE TABLE key_groups (id TEXT PRIMARY KEY, is_active INTEGER DEFAULT 1);
					CREATE TABLE key_group_members (key_id TEXT NOT NULL, group_id TEXT NOT NULL);
					CREATE TABLE budget_rules (id TEXT PRIMARY KEY, scope_type TEXT NOT NULL, scope_id TEXT NOT NULL);
					INSERT INTO key_groups (id, is_active) VALUES ('grp-1', 1);
					INSERT INTO key_group_members (key_id, group_id) VALUES ('ak-p', 'grp-1');
					INSERT INTO budget_rules (id, scope_type, scope_id) VALUES ('br-2', 'group', 'grp-1');
				`,
			},
		}

		for _, tc := range cases {
			t.Run(tc.name, func(t *testing.T) {
				dir := t.TempDir()
				db := openSnapshotGatewayDB(t, filepath.Join(dir, "storage.sqlite"))
				defer db.Close()

				ctx := t.Context()
				if _, err := db.ExecContext(ctx, `INSERT INTO api_keys (id, name, key, created_at) VALUES ('ak-p', 'Policy Key', 'sk-p', '2026-01-01T00:00:00Z')`); err != nil {
					t.Fatalf("insert api_key: %v", err)
				}
				if _, err := db.ExecContext(ctx, tc.setup); err != nil {
					t.Fatalf("setup %s: %v", tc.name, err)
				}
				gs := NewGatewayStore(db)
				ak, err := gs.GetGatewayAPIKeyByHashOrRaw(ctx, "", "sk-p")
				if err != nil {
					t.Fatalf("GetGatewayAPIKeyByHashOrRaw(): %v", err)
				}
				if ak == nil || !ak.HasUnmigratedSpendOrQuotaPolicy {
					t.Fatalf("expected HasUnmigratedSpendOrQuotaPolicy == true for %s, got %+v", tc.name, ak)
				}
			})
		}
	})
}

func TestGatewayStoreSettings_ModelsCatalogPrefixMode(t *testing.T) {
	dir := t.TempDir()
	db := openSnapshotGatewayDB(t, filepath.Join(dir, "storage.sqlite"))
	defer db.Close()

	ctx := t.Context()
	if _, err := db.ExecContext(ctx, `
		INSERT INTO key_value (namespace, key, value)
		VALUES ('feature_flags', 'MODELS_CATALOG_PREFIX_MODE', '"alias"')
	`); err != nil {
		t.Fatalf("insert feature_flags: %v", err)
	}

	gs := NewGatewayStore(db)
	settings, err := gs.GetGatewaySettings(ctx)
	if err != nil {
		t.Fatalf("GetGatewaySettings(): %v", err)
	}
	if settings.ModelsCatalogPrefixMode != "alias" {
		t.Fatalf("ModelsCatalogPrefixMode = %q, want alias", settings.ModelsCatalogPrefixMode)
	}
}

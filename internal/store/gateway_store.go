package store

import (
	"context"
	"crypto/aes"
	"crypto/cipher"
	"crypto/sha256"
	"database/sql"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"regexp"
	"runtime"
	"strconv"
	"strings"
	"sync"
	"time"

	"golang.org/x/crypto/scrypt"
)

const (
	appNameGateway       = "omniroute"
	encryptedPrefix      = "enc:v1:"
	staticSalt           = "omniroute-field-encryption-v1"
	scryptN              = 16384
	scryptR              = 8
	scryptP              = 1
	scryptKeyLen         = 32
	aesGCMIVLen          = 16
	aesGCMTagLen         = 16
	oldReadingEnvFlag    = "OMNIROUTE_DOTENV_KEY_OLD_READING"
	allCombosAccessRule  = "*"
	defaultGatewayDBMax  = 8
	defaultGatewayDBIdle = 8
)

// ErrCredentialDecryptFailed indicates that at least one enc:v1: credential
// could not be decrypted with the configured STORAGE_ENCRYPTION_KEY.
var ErrCredentialDecryptFailed = errors.New("store: credential decryption failed")

var (
	singleQuotedEnvValueRe = regexp.MustCompile(`^'([\s\S]*)'\s*(?:#.*)?$`)
	doubleQuotedEnvValueRe = regexp.MustCompile(`^"([\s\S]*)"\s*(?:#.*)?$`)
	inlineCommentRe        = regexp.MustCompile(`\s#`)
)

type derivedKeyPair struct {
	static [scryptKeyLen]byte
	legacy [scryptKeyLen]byte
}

var (
	derivedKeyCacheMu sync.RWMutex
	derivedKeyCache   = make(map[string]derivedKeyPair)
)

// providerSpecificSecretFields mirrors PROVIDER_SPECIFIC_SECRET_FIELDS in
// src/lib/db/providers/providerSpecificDataSecrets.ts.
var providerSpecificSecretFields = map[string]struct{}{
	"consoleApiKey":                      {},
	"alibabaConsoleCookie":               {},
	"alibabaConsoleSecToken":             {},
	"xiaomiMimoConsoleCookie":            {},
	"qwenCloudCookie":                    {},
	"qwenCloudSecToken":                  {},
	"volcConsoleCookie":                  {},
	"volcCsrfToken":                      {},
	"ollamaUsageCookie":                  {},
	"ollamaCloudUsageCookie":             {},
	"ollamaCloudCookie":                  {},
	"usageCookie":                        {},
	"sensenovaRefreshToken":              {},
	"sensenovaAccessToken":               {},
	"accessToken":                        {},
	"refreshToken":                       {},
	"idToken":                            {},
	"apiKey":                             {},
	"secretAccessKey":                    {},
	"awsSecretAccessKey":                 {},
	"sessionToken":                       {},
	"awsSessionToken":                    {},
	"openCodeGoAuthCookie":               {},
	"opencodeGoAuthCookie":               {},
	"authCookie":                         {},
	"extraApiKeys":                       {},
	"billingPortalUrl":                   {},
	"copilotToken":                       {},
	"dcaToken":                           {},
	"clientSecret":                       {},
	"recaptchaV3Token":                   {},
	"cookie":                             {},
	"cookies":                            {},
	"storageState":                       {},
	"origins":                            {},
	"token":                              {},
	"token_v2":                           {},
	"userToken":                          {},
	"access_token":                       {},
	"refresh_token":                      {},
	"jwt":                                {},
	"sso":                                {},
	"sso-rw":                             {},
	"session":                            {},
	"session-token":                      {},
	"sessionCookie":                      {},
	"sessionKey":                         {},
	"sessionid":                          {},
	"__Secure-next-auth.session-token":   {},
	"__Secure-authjs.session-token":      {},
	"__Secure-better-auth.session_token": {},
	"__Secure-1PSID":                     {},
	"__Secure-1PSIDTS":                   {},
	"__client":                           {},
	"__session":                          {},
	"__vercel_session":                   {},
	"app-config-uuid":                    {},
	"hy_token":                           {},
	"hf-chat":                            {},
	"p-b":                                {},
	"kimi-auth":                          {},
	"duckai":                             {},
	"chatglm_session":                    {},
	"manus_session":                      {},
	"ecto_1_sess":                        {},
	"abra_sess":                          {},
	"convex-session-id":                  {},
	"convexSessionId":                    {},
	"nt_session":                         {},
	"si_ses_id":                          {},
	"ttwid":                              {},
	"arena-auth-prod-v1":                 {},
	"arena-auth-prod-v1.0":               {},
	"arena-auth-prod-v1.1":               {},
	"maxaiAccessToken":                   {},
	"ucCookies":                          {},
	"ucClientCookie":                     {},
	"clientCookie":                       {},
	"wordpress_logged_in":                {},
}

func isWordPressLoggedInKey(key string) bool {
	return key == "wordpress_logged_in" || strings.HasPrefix(key, "wordpress_logged_in_")
}

func safeHomeDir() string {
	if home, err := os.UserHomeDir(); err == nil && strings.TrimSpace(home) != "" {
		return home
	}
	if envHome := strings.TrimSpace(os.Getenv("HOME")); envHome != "" {
		if abs, err := filepath.Abs(envHome); err == nil {
			return abs
		}
		return envHome
	}
	if envProfile := strings.TrimSpace(os.Getenv("USERPROFILE")); envProfile != "" {
		if abs, err := filepath.Abs(envProfile); err == nil {
			return abs
		}
		return envProfile
	}
	return os.TempDir()
}

func hasDatabaseFile(dir string) bool {
	info, err := os.Stat(filepath.Join(dir, "storage.sqlite"))
	return err == nil && !info.IsDir()
}

// ResolveDataDir resolves OmniRoute's data directory matching src/lib/dataPaths.ts:43-81.
func ResolveDataDir() string {
	if configured := strings.TrimSpace(os.Getenv("DATA_DIR")); configured != "" {
		if abs, err := filepath.Abs(configured); err == nil {
			return abs
		}
		return configured
	}

	homeDir := safeHomeDir()
	legacyDir := filepath.Join(homeDir, "."+appNameGateway)
	legacyInfo, err := os.Stat(legacyDir)
	legacyIsDir := err == nil && legacyInfo.IsDir()

	var platformDir string
	if runtime.GOOS == "windows" {
		if appData := strings.TrimSpace(os.Getenv("APPDATA")); appData != "" {
			platformDir = filepath.Join(appData, appNameGateway)
		}
	} else if xdgConfigHome := strings.TrimSpace(os.Getenv("XDG_CONFIG_HOME")); xdgConfigHome != "" {
		if abs, absErr := filepath.Abs(xdgConfigHome); absErr == nil {
			platformDir = filepath.Join(abs, appNameGateway)
		} else {
			platformDir = filepath.Join(xdgConfigHome, appNameGateway)
		}
	}

	if legacyIsDir && !(platformDir != "" && !hasDatabaseFile(legacyDir) && hasDatabaseFile(platformDir)) {
		return legacyDir
	}
	if platformDir != "" {
		return platformDir
	}
	return legacyDir
}

// ResolveSQLitePath resolves the SQLite database file path matching src/lib/dataPaths.ts:43-81:
// explicit SQLITE_FILE first, then DATA_DIR/storage.sqlite, falling back to
// %APPDATA%\omniroute\storage.sqlite on Windows (when APPDATA is set) or
// ~/.omniroute/storage.sqlite elsewhere.
func ResolveSQLitePath() string {
	if explicit := strings.TrimSpace(os.Getenv("SQLITE_FILE")); explicit != "" {
		if abs, err := filepath.Abs(explicit); err == nil {
			return abs
		}
		return explicit
	}
	return filepath.Join(ResolveDataDir(), "storage.sqlite")
}

// OpenGatewayDB opens the SQLite database at path (or ResolveSQLitePath() if empty)
// with dual-process WAL PRAGMAs (busy_timeout=5000 before journal_mode=WAL,
// synchronous=NORMAL, foreign_keys=ON, mmap_size=0) and verifies reachability.
// It never executes PRAGMA wal_checkpoint(TRUNCATE).
func OpenGatewayDB(path string) (*DB, error) {
	if strings.TrimSpace(path) == "" {
		path = ResolveSQLitePath()
	}

	abs, err := filepath.Abs(path)
	if err != nil {
		return nil, fmt.Errorf("gateway_store: resolve path: %w", err)
	}

	if dir := filepath.Dir(abs); dir != "" {
		if err := os.MkdirAll(dir, 0o755); err != nil {
			return nil, fmt.Errorf("gateway_store: mkdir %q: %w", dir, err)
		}
	}

	dsn := sqliteDSN(abs,
		"busy_timeout(5000)",
		"synchronous(NORMAL)",
		"foreign_keys(1)",
		"mmap_size(0)",
	)
	sqlDB, err := sql.Open("sqlite", dsn)
	if err != nil {
		return nil, fmt.Errorf("gateway_store: open %q: %w", abs, err)
	}

	sqlDB.SetMaxOpenConns(defaultGatewayDBMax)
	sqlDB.SetMaxIdleConns(defaultGatewayDBIdle)
	sqlDB.SetConnMaxIdleTime(5 * time.Minute)
	sqlDB.SetConnMaxLifetime(30 * time.Minute)

	// journal_mode=WAL is persistent at the database level; busy_timeout is
	// already installed on every pooled connection via the DSN _pragma above.
	if _, err := sqlDB.Exec("PRAGMA journal_mode=WAL"); err != nil {
		_ = sqlDB.Close()
		return nil, fmt.Errorf("gateway_store: pragma %q: %w", "PRAGMA journal_mode=WAL", err)
	}

	pingCtx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()
	if err := sqlDB.PingContext(pingCtx); err != nil {
		_ = sqlDB.Close()
		return nil, fmt.Errorf("gateway_store: ping %q: %w", abs, err)
	}

	return &DB{DB: sqlDB, path: abs}, nil
}

func parseEnvValue(raw string) string {
	value := strings.TrimSpace(raw)
	if m := singleQuotedEnvValueRe.FindStringSubmatch(value); len(m) == 2 {
		return m[1]
	}
	if m := doubleQuotedEnvValueRe.FindStringSubmatch(value); len(m) == 2 {
		return m[1]
	}
	if loc := inlineCommentRe.FindStringIndex(value); loc != nil {
		value = value[:loc[0]]
	}
	return strings.TrimSpace(value)
}

func readValueBeforeFirstEqualsFix(trimmed string) string {
	if !strings.HasPrefix(trimmed, "STORAGE_ENCRYPTION_KEY=") {
		return ""
	}
	_, after, ok := strings.Cut(trimmed, "=")
	if !ok {
		return ""
	}
	val := strings.TrimSpace(after)
	if len(val) >= 2 && ((val[0] == '"' && val[len(val)-1] == '"') || (val[0] == '\'' && val[len(val)-1] == '\'')) {
		val = val[1 : len(val)-1]
	}
	return val
}

func readDotEnvStorageKey(dataDir string) (current string, beforeFix string) {
	if dataDir == "" {
		dataDir = ResolveDataDir()
	}
	cwd, _ := os.Getwd()
	candidates := make([]string, 0, 3)
	if dataDir != "" {
		candidates = append(candidates, filepath.Join(dataDir, ".env"))
	}
	if cwd != "" {
		candidates = append(candidates, filepath.Join(cwd, ".env"))
	}
	candidates = append(candidates, filepath.Join(safeHomeDir(), ".hermes", ".env"))

	found := false
	for _, envPath := range candidates {
		data, err := os.ReadFile(envPath)
		if err != nil {
			continue
		}
		for line := range strings.SplitSeq(string(data), "\n") {
			trimmed := strings.TrimSpace(line)
			if beforeFix == "" {
				beforeFix = readValueBeforeFirstEqualsFix(trimmed)
			}
			if found {
				continue
			}
			eqIdx := strings.IndexByte(trimmed, '=')
			if eqIdx < 1 || strings.TrimSpace(trimmed[:eqIdx]) != "STORAGE_ENCRYPTION_KEY" {
				continue
			}
			val := parseEnvValue(trimmed[eqIdx+1:])
			if val == "" {
				continue
			}
			found = true
			if strings.TrimSpace(val) != "" {
				current = val
			}
		}
	}
	return current, beforeFix
}

func resolveStorageEncryptionSecrets(dataDir string) (active string, beforeFix string) {
	if envSecret := os.Getenv("STORAGE_ENCRYPTION_KEY"); envSecret != "" {
		if os.Getenv(oldReadingEnvFlag) == "1" {
			cur, old := readDotEnvStorageKey(dataDir)
			fromFile := cur
			if fromFile == "" {
				fromFile = old
			}
			if fromFile == envSecret && strings.TrimSpace(old) != "" && old != envSecret {
				return envSecret, old
			}
		}
		return envSecret, ""
	}

	cur, old := readDotEnvStorageKey(dataDir)
	secret := cur
	if secret == "" {
		secret = old
	}
	if secret == "" {
		return "", ""
	}
	if strings.TrimSpace(old) != "" && old != secret {
		return secret, old
	}
	return secret, ""
}

func getDerivedKeys(secret string) (derivedKeyPair, error) {
	derivedKeyCacheMu.RLock()
	pair, ok := derivedKeyCache[secret]
	derivedKeyCacheMu.RUnlock()
	if ok {
		return pair, nil
	}

	staticDerived, err := scrypt.Key([]byte(secret), []byte(staticSalt), scryptN, scryptR, scryptP, scryptKeyLen)
	if err != nil {
		return derivedKeyPair{}, fmt.Errorf("gateway_store: derive static key: %w", err)
	}
	dynSalt := sha256.Sum256([]byte(secret))
	legacyDerived, err := scrypt.Key([]byte(secret), dynSalt[:16], scryptN, scryptR, scryptP, scryptKeyLen)
	if err != nil {
		return derivedKeyPair{}, fmt.Errorf("gateway_store: derive legacy key: %w", err)
	}

	var out derivedKeyPair
	copy(out.static[:], staticDerived)
	copy(out.legacy[:], legacyDerived)

	derivedKeyCacheMu.Lock()
	if len(derivedKeyCache) > 64 {
		clear(derivedKeyCache)
	}
	derivedKeyCache[secret] = out
	derivedKeyCacheMu.Unlock()

	return out, nil
}

func aesGCMDecrypt(key []byte, iv, ciphertext, tag []byte) (string, error) {
	if len(iv) != aesGCMIVLen || len(tag) != aesGCMTagLen {
		return "", errors.New("gateway_store: invalid AES-GCM iv or tag length")
	}
	block, err := aes.NewCipher(key)
	if err != nil {
		return "", fmt.Errorf("gateway_store: new cipher: %w", err)
	}
	aead, err := cipher.NewGCMWithNonceSize(block, len(iv))
	if err != nil {
		return "", fmt.Errorf("gateway_store: new gcm: %w", err)
	}
	combined := make([]byte, len(ciphertext)+len(tag))
	copy(combined, ciphertext)
	copy(combined[len(ciphertext):], tag)
	plain, err := aead.Open(nil, iv, combined, nil)
	if err != nil {
		return "", fmt.Errorf("gateway_store: gcm open: %w", err)
	}
	return string(plain), nil
}

// DecryptField decrypts an `enc:v1:<iv_hex>:<ct_hex>:<tag_hex>` credential string
// using STORAGE_ENCRYPTION_KEY (with .env fallback in ResolveDataDir()/cwd).
// Non-encrypted strings pass through unchanged.
func DecryptField(ciphertext string) (string, error) {
	return DecryptFieldWithDataDir(ciphertext, "")
}

// DecryptFieldWithDataDir behaves like DecryptField, searching dataDir/.env before cwd/.env.
func DecryptFieldWithDataDir(ciphertext, dataDir string) (string, error) {
	if ciphertext == "" || !strings.HasPrefix(ciphertext, encryptedPrefix) {
		return ciphertext, nil
	}
	activeSecret, beforeFixSecret := resolveStorageEncryptionSecrets(dataDir)
	if strings.TrimSpace(activeSecret) == "" {
		return "", fmt.Errorf("%w: STORAGE_ENCRYPTION_KEY is not configured", ErrCredentialDecryptFailed)
	}
	return decryptFieldWithSecrets(ciphertext, activeSecret, beforeFixSecret)
}

// DecryptFieldWithSecret decrypts an `enc:v1:...` string using an explicit secret.
func DecryptFieldWithSecret(ciphertext, secret string) (string, error) {
	if ciphertext == "" || !strings.HasPrefix(ciphertext, encryptedPrefix) {
		return ciphertext, nil
	}
	if strings.TrimSpace(secret) == "" {
		return "", fmt.Errorf("%w: empty encryption secret", ErrCredentialDecryptFailed)
	}
	return decryptFieldWithSecrets(ciphertext, secret, "")
}

func decryptFieldWithSecrets(ciphertext, activeSecret, beforeFixSecret string) (string, error) {
	body := strings.TrimPrefix(ciphertext, encryptedPrefix)
	parts := strings.Split(body, ":")
	if len(parts) != 3 {
		return "", fmt.Errorf("%w: malformed encrypted value", ErrCredentialDecryptFailed)
	}
	iv, err := hex.DecodeString(parts[0])
	if err != nil {
		return "", fmt.Errorf("%w: invalid iv hex", ErrCredentialDecryptFailed)
	}
	ct, err := hex.DecodeString(parts[1])
	if err != nil {
		return "", fmt.Errorf("%w: invalid ciphertext hex", ErrCredentialDecryptFailed)
	}
	tag, err := hex.DecodeString(parts[2])
	if err != nil {
		return "", fmt.Errorf("%w: invalid tag hex", ErrCredentialDecryptFailed)
	}

	keys, err := getDerivedKeys(activeSecret)
	if err != nil {
		return "", err
	}
	if plain, err := aesGCMDecrypt(keys.static[:], iv, ct, tag); err == nil {
		return plain, nil
	}
	if plain, err := aesGCMDecrypt(keys.legacy[:], iv, ct, tag); err == nil {
		return plain, nil
	}

	if strings.TrimSpace(beforeFixSecret) != "" && beforeFixSecret != activeSecret {
		oldKeys, err := getDerivedKeys(beforeFixSecret)
		if err == nil {
			if plain, err := aesGCMDecrypt(oldKeys.static[:], iv, ct, tag); err == nil {
				return plain, nil
			}
			if plain, err := aesGCMDecrypt(oldKeys.legacy[:], iv, ct, tag); err == nil {
				return plain, nil
			}
		}
	}

	return "", fmt.Errorf("%w: authentication failed", ErrCredentialDecryptFailed)
}

// DecryptProviderSpecificData parses provider_specific_data JSON and decrypts any
// declared secret fields (including extraApiKeys elements). If any encrypted secret
// cannot be decrypted, it removes/nulls the undecryptable value and returns the
// remaining map alongside ErrCredentialDecryptFailed.
func DecryptProviderSpecificData(raw string) (map[string]any, error) {
	return DecryptProviderSpecificDataWithDataDir(raw, "")
}

// DecryptProviderSpecificDataWithDataDir parses and decrypts provider_specific_data JSON
// using dataDir for .env fallback when STORAGE_ENCRYPTION_KEY is not in the environment.
func DecryptProviderSpecificDataWithDataDir(raw, dataDir string) (map[string]any, error) {
	trimmed := strings.TrimSpace(raw)
	if trimmed == "" {
		return nil, nil
	}

	var parsed map[string]any
	if err := json.Unmarshal([]byte(trimmed), &parsed); err != nil {
		return nil, fmt.Errorf("gateway_store: invalid provider_specific_data JSON: %w", err)
	}
	if parsed == nil {
		return nil, nil
	}

	var decryptFailed bool
	for key, val := range parsed {
		if _, isDeclared := providerSpecificSecretFields[key]; !isDeclared && !isWordPressLoggedInKey(key) {
			continue
		}

		switch typed := val.(type) {
		case string:
			if typed == "" || !strings.HasPrefix(typed, encryptedPrefix) {
				continue
			}
			plain, err := DecryptFieldWithDataDir(typed, dataDir)
			if err != nil {
				decryptFailed = true
				parsed[key] = nil
			} else {
				parsed[key] = plain
			}
		case []any:
			next := make([]any, 0, len(typed))
			for _, item := range typed {
				s, ok := item.(string)
				if !ok || s == "" {
					next = append(next, item)
					continue
				}
				if !strings.HasPrefix(s, encryptedPrefix) {
					next = append(next, s)
					continue
				}
				plain, err := DecryptFieldWithDataDir(s, dataDir)
				if err != nil {
					decryptFailed = true
					continue
				}
				next = append(next, plain)
			}
			parsed[key] = next
		}
	}

	if decryptFailed {
		return parsed, ErrCredentialDecryptFailed
	}
	return parsed, nil
}

// GatewayStore provides schema-aligned read/query access to OmniRoute's SQLite store.
type GatewayStore struct {
	db      *DB
	dataDir string

	apiKeyColsMu sync.Mutex
	apiKeyCols   map[string]bool
}

// NewGatewayStore creates a GatewayStore backed by db.
func NewGatewayStore(db *DB) *GatewayStore {
	dataDir := ""
	if db != nil && db.Path() != "" {
		dataDir = filepath.Dir(db.Path())
	} else {
		dataDir = ResolveDataDir()
	}
	return &GatewayStore{
		db:      db,
		dataDir: dataDir,
	}
}

// NewGatewayStoreWithDataDir creates a GatewayStore with an explicit dataDir for .env key lookup.
func NewGatewayStoreWithDataDir(db *DB, dataDir string) *GatewayStore {
	if dataDir == "" {
		dataDir = ResolveDataDir()
	}
	return &GatewayStore{
		db:      db,
		dataDir: dataDir,
	}
}

// DB returns the underlying *DB handle.
func (s *GatewayStore) DB() *DB {
	return s.db
}

// GatewayProviderConnection represents an active provider_connections row with
// decrypted credentials.
type GatewayProviderConnection struct {
	ID                      string
	Provider                string
	AuthType                string
	Name                    string
	Email                   string
	DisplayName             string
	Priority                int
	IsActive                bool
	APIKey                  string
	AccessToken             string
	RefreshToken            string
	ExpiresAt               string
	TokenExpiresAt          string
	ProjectID               string
	TestStatus              string
	ErrorCode               string
	BackoffLevel            int
	RateLimitedUntil        string
	ProviderSpecificDataRaw string
	ProviderSpecificData    map[string]any
	DefaultModel            string
	MaxConcurrent           int
	HasMaxConcurrent        bool
	CredentialDecryptFailed bool
}

// ListActiveProviderConnections returns active provider_connections ordered by
// priority ASC, created_at ASC. If provider is non-empty, filters by provider.
func (s *GatewayStore) ListActiveProviderConnections(ctx context.Context, provider string) ([]*GatewayProviderConnection, error) {
	if s == nil || s.db == nil {
		return nil, errors.New("gateway_store: nil store or db")
	}

	const baseSelect = `SELECT id, provider, auth_type, name, email, display_name, priority, is_active,
		api_key, access_token, refresh_token, expires_at, token_expires_at, project_id,
		test_status, error_code, backoff_level, rate_limited_until, provider_specific_data,
		default_model, max_concurrent
		FROM provider_connections WHERE is_active = 1`

	var (
		rows *sql.Rows
		err  error
	)
	if provider != "" {
		rows, err = s.db.QueryContext(ctx, baseSelect+` AND provider = ? ORDER BY priority ASC, created_at ASC`, provider)
	} else {
		rows, err = s.db.QueryContext(ctx, baseSelect+` ORDER BY priority ASC, created_at ASC`)
	}
	if err != nil {
		return nil, fmt.Errorf("gateway_store: list active connections: %w", err)
	}
	defer rows.Close()

	conns := make([]*GatewayProviderConnection, 0)
	for rows.Next() {
		var (
			id, prov                             string
			authType, name, email, displayName   sql.Null[string]
			priority, isActive                   sql.Null[int64]
			apiKey, accessToken, refreshToken    sql.Null[string]
			expiresAt, tokenExpiresAt, projectID sql.Null[string]
			testStatus, errorCode                sql.Null[string]
			backoffLevel                         sql.Null[int64]
			rateLimitedUntil, psdRaw             sql.Null[string]
			defaultModel                         sql.Null[string]
			maxConcurrent                        sql.Null[int64]
		)
		if err := rows.Scan(
			&id, &prov, &authType, &name, &email, &displayName, &priority, &isActive,
			&apiKey, &accessToken, &refreshToken, &expiresAt, &tokenExpiresAt, &projectID,
			&testStatus, &errorCode, &backoffLevel, &rateLimitedUntil, &psdRaw,
			&defaultModel, &maxConcurrent,
		); err != nil {
			return nil, fmt.Errorf("gateway_store: scan connection: %w", err)
		}

		c := &GatewayProviderConnection{
			ID:                      id,
			Provider:                prov,
			AuthType:                authType.V,
			Name:                    name.V,
			Email:                   email.V,
			DisplayName:             displayName.V,
			Priority:                int(priority.V),
			IsActive:                !isActive.Valid || isActive.V != 0,
			ExpiresAt:               expiresAt.V,
			TokenExpiresAt:          tokenExpiresAt.V,
			ProjectID:               projectID.V,
			TestStatus:              testStatus.V,
			ErrorCode:               errorCode.V,
			BackoffLevel:            int(backoffLevel.V),
			RateLimitedUntil:        rateLimitedUntil.V,
			ProviderSpecificDataRaw: psdRaw.V,
			DefaultModel:            defaultModel.V,
			HasMaxConcurrent:        maxConcurrent.Valid,
			MaxConcurrent:           int(maxConcurrent.V),
		}

		if apiKey.Valid && apiKey.V != "" {
			plain, decErr := DecryptFieldWithDataDir(apiKey.V, s.dataDir)
			if decErr != nil {
				c.CredentialDecryptFailed = true
			} else {
				c.APIKey = plain
			}
		}
		if accessToken.Valid && accessToken.V != "" {
			plain, decErr := DecryptFieldWithDataDir(accessToken.V, s.dataDir)
			if decErr != nil {
				c.CredentialDecryptFailed = true
			} else {
				c.AccessToken = plain
			}
		}
		if refreshToken.Valid && refreshToken.V != "" {
			plain, decErr := DecryptFieldWithDataDir(refreshToken.V, s.dataDir)
			if decErr != nil {
				c.CredentialDecryptFailed = true
			} else {
				c.RefreshToken = plain
			}
		}
		if psdRaw.Valid && strings.TrimSpace(psdRaw.V) != "" {
			psd, decErr := DecryptProviderSpecificDataWithDataDir(psdRaw.V, s.dataDir)
			if errors.Is(decErr, ErrCredentialDecryptFailed) {
				c.CredentialDecryptFailed = true
			}
			if psd != nil {
				c.ProviderSpecificData = psd
			}
		}

		conns = append(conns, c)
	}
	if err := rows.Err(); err != nil {
		return nil, fmt.Errorf("gateway_store: iterate connections: %w", err)
	}
	return conns, nil
}

// GatewayProviderNode represents a row in provider_nodes.
type GatewayProviderNode struct {
	ID            string
	Type          string
	Name          string
	Prefix        string
	APIType       string
	BaseURL       string
	ChatPath      string
	ModelsPath    string
	CustomHeaders map[string]string
}

func scanProviderNode(row interface{ Scan(dest ...any) error }) (*GatewayProviderNode, error) {
	var (
		id, nodeType, name                                   string
		prefix, apiType, baseURL, chatPath, modelsPath, hdrs sql.Null[string]
	)
	if err := row.Scan(&id, &nodeType, &name, &prefix, &apiType, &baseURL, &chatPath, &modelsPath, &hdrs); err != nil {
		return nil, err
	}
	node := &GatewayProviderNode{
		ID:         id,
		Type:       nodeType,
		Name:       name,
		Prefix:     prefix.V,
		APIType:    apiType.V,
		BaseURL:    baseURL.V,
		ChatPath:   chatPath.V,
		ModelsPath: modelsPath.V,
	}
	if hdrs.Valid && strings.TrimSpace(hdrs.V) != "" {
		var parsed map[string]any
		if json.Unmarshal([]byte(hdrs.V), &parsed) == nil && len(parsed) > 0 {
			headers := make(map[string]string, len(parsed))
			for k, v := range parsed {
				if sv, ok := v.(string); ok {
					headers[k] = sv
				}
			}
			if len(headers) > 0 {
				node.CustomHeaders = headers
			}
		}
	}
	return node, nil
}

// ListProviderNodes returns all provider_nodes ordered by id ASC.
func (s *GatewayStore) ListProviderNodes(ctx context.Context) ([]*GatewayProviderNode, error) {
	if s == nil || s.db == nil {
		return nil, errors.New("gateway_store: nil store or db")
	}

	rows, err := s.db.QueryContext(ctx, `
		SELECT id, type, name, prefix, api_type, base_url, chat_path, models_path, custom_headers_json
		FROM provider_nodes
		ORDER BY id ASC
	`)
	if err != nil {
		return nil, fmt.Errorf("gateway_store: list provider nodes: %w", err)
	}
	defer rows.Close()

	nodes := make([]*GatewayProviderNode, 0)
	for rows.Next() {
		node, err := scanProviderNode(rows)
		if err != nil {
			return nil, fmt.Errorf("gateway_store: scan provider node: %w", err)
		}
		nodes = append(nodes, node)
	}
	if err := rows.Err(); err != nil {
		return nil, fmt.Errorf("gateway_store: iterate provider nodes: %w", err)
	}
	return nodes, nil
}

// GetProviderNodeByIDOrPrefix looks up a provider node by exact id first, then by prefix.
func (s *GatewayStore) GetProviderNodeByIDOrPrefix(ctx context.Context, idOrPrefix string) (*GatewayProviderNode, error) {
	if s == nil || s.db == nil {
		return nil, errors.New("gateway_store: nil store or db")
	}
	if idOrPrefix == "" {
		return nil, nil
	}

	const qByID = `SELECT id, type, name, prefix, api_type, base_url, chat_path, models_path, custom_headers_json
		FROM provider_nodes WHERE id = ? LIMIT 1`
	node, err := scanProviderNode(s.db.QueryRowContext(ctx, qByID, idOrPrefix))
	if err == nil {
		return node, nil
	}
	if !errors.Is(err, sql.ErrNoRows) {
		return nil, fmt.Errorf("gateway_store: get provider node by id: %w", err)
	}

	const qByPrefix = `SELECT id, type, name, prefix, api_type, base_url, chat_path, models_path, custom_headers_json
		FROM provider_nodes WHERE prefix = ? LIMIT 1`
	node, err = scanProviderNode(s.db.QueryRowContext(ctx, qByPrefix, idOrPrefix))
	if err == nil {
		return node, nil
	}
	if errors.Is(err, sql.ErrNoRows) {
		return nil, nil
	}
	return nil, fmt.Errorf("gateway_store: get provider node by prefix: %w", err)
}

// GatewayComboStep represents one step inside a combo's models array.
type GatewayComboStep struct {
	ID                            string         `json:"id,omitempty"`
	Kind                          string         `json:"kind,omitempty"`
	Model                         string         `json:"model,omitempty"`
	ProviderID                    string         `json:"providerId,omitempty"`
	ConnectionID                  string         `json:"connectionId,omitempty"`
	AllowedConnectionIDs          []string       `json:"allowedConnectionIds,omitempty"`
	ComboName                     string         `json:"comboName,omitempty"`
	ModelPattern                  string         `json:"modelPattern,omitempty"`
	Weight                        float64        `json:"weight,omitempty"`
	Label                         string         `json:"label,omitempty"`
	Prompt                        string         `json:"prompt,omitempty"`
	Tags                          []string       `json:"tags,omitempty"`
	FallbackOnlyOnQuotaExhaustion bool           `json:"fallbackOnlyOnQuotaExhaustion,omitempty"`
	Raw                           map[string]any `json:"-"`
}

// UnmarshalJSON accepts either a plain string model spec or a structured step object.
func (cs *GatewayComboStep) UnmarshalJSON(data []byte) error {
	trimmed := strings.TrimSpace(string(data))
	if trimmed == "" || trimmed == "null" {
		return nil
	}
	if strings.HasPrefix(trimmed, `"`) {
		var modelStr string
		if err := json.Unmarshal(data, &modelStr); err != nil {
			return err
		}
		cs.Kind = "model"
		cs.Model = modelStr
		return nil
	}
	type alias GatewayComboStep
	var decoded alias
	if err := json.Unmarshal(data, &decoded); err != nil {
		return err
	}
	*cs = GatewayComboStep(decoded)
	var raw map[string]any
	if err := json.Unmarshal(data, &raw); err == nil {
		cs.Raw = raw
	}
	if cs.Kind == "" {
		if cs.ComboName != "" {
			cs.Kind = "combo-ref"
		} else if cs.ModelPattern != "" {
			cs.Kind = "provider-wildcard"
		} else {
			cs.Kind = "model"
		}
	}
	return nil
}

// GatewayCombo represents a combo row with its JSON data unmarshaled.
type GatewayCombo struct {
	ID                     string
	Name                   string
	SortOrder              int
	Strategy               string
	Enabled                bool
	IsHidden               bool
	Models                 []GatewayComboStep
	Config                 map[string]any
	JudgeModel             string
	SystemMessage          string
	ToolFilterRegex        string
	ContextCacheProtection bool
	RawData                map[string]any
}

func decodeComboRow(id, name, dataJSON string, sortOrder int) (*GatewayCombo, error) {
	c := &GatewayCombo{
		ID:        id,
		Name:      name,
		SortOrder: sortOrder,
		Strategy:  "priority",
		Enabled:   true,
	}

	if strings.TrimSpace(dataJSON) == "" {
		return c, nil
	}

	var raw map[string]any
	if err := json.Unmarshal([]byte(dataJSON), &raw); err != nil {
		return nil, fmt.Errorf("gateway_store: decode combo %q data: %w", name, err)
	}
	c.RawData = raw

	var payload struct {
		Strategy               string             `json:"strategy"`
		Enabled                *bool              `json:"enabled"`
		IsActive               *bool              `json:"isActive"`
		IsHidden               bool               `json:"isHidden"`
		Models                 []GatewayComboStep `json:"models"`
		Config                 map[string]any     `json:"config"`
		JudgeModel             string             `json:"judgeModel"`
		SystemMessage          string             `json:"systemMessage"`
		SystemMessageSnake     string             `json:"system_message"`
		ToolFilterRegex        string             `json:"toolFilterRegex"`
		ToolFilterRegexSnake   string             `json:"tool_filter_regex"`
		ContextCacheProtection bool               `json:"contextCacheProtection"`
		ContextCacheSnake      bool               `json:"context_cache_protection"`
	}
	if err := json.Unmarshal([]byte(dataJSON), &payload); err != nil {
		return nil, fmt.Errorf("gateway_store: decode combo %q payload: %w", name, err)
	}

	if payload.Strategy != "" {
		c.Strategy = payload.Strategy
	}
	if payload.Enabled != nil {
		c.Enabled = *payload.Enabled
	} else if payload.IsActive != nil {
		c.Enabled = *payload.IsActive
	}
	c.IsHidden = payload.IsHidden
	c.Models = payload.Models
	c.Config = payload.Config
	c.JudgeModel = payload.JudgeModel
	if c.JudgeModel == "" && c.Config != nil {
		if jm, ok := c.Config["judgeModel"].(string); ok {
			c.JudgeModel = jm
		}
	}
	c.SystemMessage = payload.SystemMessage
	if c.SystemMessage == "" {
		c.SystemMessage = payload.SystemMessageSnake
	}
	c.ToolFilterRegex = payload.ToolFilterRegex
	if c.ToolFilterRegex == "" {
		c.ToolFilterRegex = payload.ToolFilterRegexSnake
	}
	c.ContextCacheProtection = payload.ContextCacheProtection || payload.ContextCacheSnake

	return c, nil
}

// ListCombos returns all combos ordered by sort_order ASC, name ASC.
func (s *GatewayStore) ListCombos(ctx context.Context) ([]*GatewayCombo, error) {
	if s == nil || s.db == nil {
		return nil, errors.New("gateway_store: nil store or db")
	}

	rows, err := s.db.QueryContext(ctx, `
		SELECT id, name, data, sort_order
		FROM combos
		ORDER BY sort_order ASC, name ASC
	`)
	if err != nil {
		return nil, fmt.Errorf("gateway_store: list combos: %w", err)
	}
	defer rows.Close()

	combos := make([]*GatewayCombo, 0)
	for rows.Next() {
		var (
			id, name, dataJSON string
			sortOrder          sql.Null[int64]
		)
		if err := rows.Scan(&id, &name, &dataJSON, &sortOrder); err != nil {
			return nil, fmt.Errorf("gateway_store: scan combo: %w", err)
		}
		c, err := decodeComboRow(id, name, dataJSON, int(sortOrder.V))
		if err != nil {
			return nil, err
		}
		combos = append(combos, c)
	}
	if err := rows.Err(); err != nil {
		return nil, fmt.Errorf("gateway_store: iterate combos: %w", err)
	}
	return combos, nil
}

// GetComboByName fetches a combo by exact name, falling back to case-insensitive match.
func (s *GatewayStore) GetComboByName(ctx context.Context, name string) (*GatewayCombo, error) {
	if s == nil || s.db == nil {
		return nil, errors.New("gateway_store: nil store or db")
	}
	if name == "" {
		return nil, nil
	}

	var id, rowName, dataJSON string
	var sortOrder sql.Null[int64]
	err := s.db.QueryRowContext(ctx, `
		SELECT id, name, data, sort_order FROM combos WHERE name = ? LIMIT 1
	`, name).Scan(&id, &rowName, &dataJSON, &sortOrder)
	if errors.Is(err, sql.ErrNoRows) {
		err = s.db.QueryRowContext(ctx, `
			SELECT id, name, data, sort_order FROM combos WHERE name = ? COLLATE NOCASE LIMIT 1
		`, name).Scan(&id, &rowName, &dataJSON, &sortOrder)
	}
	if errors.Is(err, sql.ErrNoRows) {
		return nil, nil
	}
	if err != nil {
		return nil, fmt.Errorf("gateway_store: get combo by name: %w", err)
	}
	return decodeComboRow(id, rowName, dataJSON, int(sortOrder.V))
}

// GatewayRateLimitRule represents a parsed rate limit rule on an API key.
type GatewayRateLimitRule struct {
	Limit  int `json:"limit"`
	Window int `json:"window"`
}

// GatewayAccessSchedule mirrors AccessSchedule in src/shared/utils/apiKeyPolicy.ts.
type GatewayAccessSchedule struct {
	Enabled bool   `json:"enabled"`
	From    string `json:"from"`
	Until   string `json:"until"`
	Days    []int  `json:"days"`
	TZ      string `json:"tz"`
}

// GatewayAPIKey represents an api_keys row with all policy and status fields.
type GatewayAPIKey struct {
	ID                              string
	Name                            string
	AllowedModels                   []string
	BlockedModels                   []string
	AllowedCombos                   []string
	AllowedConnections              []string
	AllowedEndpoints                []string
	ModelAccessMode                 string
	NoLog                           bool
	IsActive                        bool
	IsBanned                        bool
	RevokedAt                       string
	ExpiresAt                       string
	ForcedModel                     string
	StreamDefaultMode               string
	CacheDefaultMode                string
	DisableNonPublicModels          bool
	Scopes                          []string
	MaxRequestsPerMinute            *int64
	MaxRequestsPerDay               *int64
	RateLimits                      []GatewayRateLimitRule
	AccessScheduleRaw               string
	AccessSchedule                  *GatewayAccessSchedule
	UsageLimitEnabled               bool
	DailyUsageLimitUSD              *float64
	WeeklyUsageLimitUSD             *float64
	FiveHourUsageLimitUSD           *float64
	AllowedQuotas                   []string
	ThrottleDelayMs                 *int64
	MaxSessions                     *int64
	HasUnmigratedSpendOrQuotaPolicy bool
}

func (s *GatewayStore) inspectAPIKeyColumns(_ context.Context) (map[string]bool, error) {
	s.apiKeyColsMu.Lock()
	defer s.apiKeyColsMu.Unlock()
	if s.apiKeyCols != nil {
		return s.apiKeyCols, nil
	}
	probeCtx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()
	rows, err := s.db.QueryContext(probeCtx, "PRAGMA table_info(api_keys)")
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	cols := make(map[string]bool)
	for rows.Next() {
		var (
			cid       int
			name      string
			colType   string
			notNull   int
			dfltValue sql.Null[string]
			pk        int
		)
		if scanErr := rows.Scan(&cid, &name, &colType, &notNull, &dfltValue, &pk); scanErr != nil {
			return nil, scanErr
		}
		cols[name] = true
	}
	if err := rows.Err(); err != nil {
		return nil, err
	}
	s.apiKeyCols = cols
	return cols, nil
}

func parseJSONStringSlice(raw string) []string {
	trimmed := strings.TrimSpace(raw)
	if trimmed == "" {
		return nil
	}
	var out []string
	if err := json.Unmarshal([]byte(trimmed), &out); err != nil {
		return nil
	}
	return out
}

func parseGatewayRateLimits(raw string) []GatewayRateLimitRule {
	trimmed := strings.TrimSpace(raw)
	if trimmed == "" {
		return nil
	}
	var out []GatewayRateLimitRule
	if err := json.Unmarshal([]byte(trimmed), &out); err != nil {
		return nil
	}
	return out
}

func parseGatewayAccessSchedule(raw string) *GatewayAccessSchedule {
	trimmed := strings.TrimSpace(raw)
	if trimmed == "" {
		return nil
	}
	var obj map[string]any
	if err := json.Unmarshal([]byte(trimmed), &obj); err != nil || obj == nil {
		return nil
	}
	enabled, ok := obj["enabled"].(bool)
	if !ok {
		return nil
	}
	from, ok := obj["from"].(string)
	if !ok {
		return nil
	}
	until, ok := obj["until"].(string)
	if !ok {
		return nil
	}
	tz, ok := obj["tz"].(string)
	if !ok {
		return nil
	}
	rawDays, ok := obj["days"].([]any)
	if !ok {
		return nil
	}
	days := make([]int, 0, len(rawDays))
	for _, d := range rawDays {
		f, isNum := d.(float64)
		if !isNum || f != float64(int(f)) {
			continue
		}
		di := int(f)
		if di >= 0 && di <= 6 {
			days = append(days, di)
		}
	}
	return &GatewayAccessSchedule{
		Enabled: enabled,
		From:    from,
		Until:   until,
		Days:    days,
		TZ:      tz,
	}
}

func (s *GatewayStore) hasUnmigratedSpendOrQuotaPolicy(ctx context.Context, apiKeyID string) bool {
	if s == nil || s.db == nil || apiKeyID == "" {
		return false
	}

	rows, err := s.db.QueryContext(ctx, `
		SELECT name FROM sqlite_master
		WHERE type = 'table' AND name IN (
			'domain_budgets',
			'api_key_quota_limits',
			'api_key_token_limits',
			'team_api_keys',
			'api_key_billing_team_history',
			'budget_rules',
			'key_group_members',
			'key_groups'
		)
	`)
	if err != nil {
		// Fail closed if policy table existence cannot be verified.
		return true
	}
	existing := make(map[string]bool)
	for rows.Next() {
		var name string
		if scanErr := rows.Scan(&name); scanErr != nil {
			_ = rows.Close()
			return true
		}
		existing[name] = true
	}
	if err := rows.Err(); err != nil {
		_ = rows.Close()
		return true
	}
	_ = rows.Close()

	checkRow := func(query string, args ...any) (exists bool, ok bool) {
		var dummy int
		qErr := s.db.QueryRowContext(ctx, query, args...).Scan(&dummy)
		if errors.Is(qErr, sql.ErrNoRows) {
			return false, true
		}
		if qErr != nil {
			return true, false
		}
		return true, true
	}

	if existing["domain_budgets"] {
		if found, ok := checkRow(`SELECT 1 FROM domain_budgets WHERE api_key_id = ? LIMIT 1`, apiKeyID); !ok || found {
			return true
		}
	}
	if existing["api_key_quota_limits"] {
		if found, ok := checkRow(`
			SELECT 1 FROM api_key_quota_limits
			WHERE api_key_id = ?
			  AND (COALESCE(tpm_limit, 0) > 0 OR COALESCE(rpm_limit, 0) > 0 OR COALESCE(monthly_amount_usd, 0) > 0)
			LIMIT 1
		`, apiKeyID); !ok || found {
			return true
		}
	}
	if existing["api_key_token_limits"] {
		if found, ok := checkRow(`
			SELECT 1 FROM api_key_token_limits
			WHERE api_key_id = ? AND COALESCE(enabled, 1) != 0
			LIMIT 1
		`, apiKeyID); !ok || found {
			return true
		}
	}
	if existing["team_api_keys"] {
		if found, ok := checkRow(`SELECT 1 FROM team_api_keys WHERE api_key_id = ? LIMIT 1`, apiKeyID); !ok || found {
			return true
		}
	}
	if existing["api_key_billing_team_history"] {
		if found, ok := checkRow(`SELECT 1 FROM api_key_billing_team_history WHERE api_key_id = ? AND valid_to IS NULL LIMIT 1`, apiKeyID); !ok || found {
			return true
		}
	}
	if existing["budget_rules"] {
		if found, ok := checkRow(`SELECT 1 FROM budget_rules WHERE scope_type = 'key' AND scope_id = ? LIMIT 1`, apiKeyID); !ok || found {
			return true
		}
		if existing["key_group_members"] {
			query := `
				SELECT 1 FROM key_group_members m
				JOIN budget_rules r ON r.scope_type = 'group' AND r.scope_id = m.group_id
				WHERE m.key_id = ? LIMIT 1
			`
			if existing["key_groups"] {
				query = `
					SELECT 1 FROM key_group_members m
					JOIN key_groups g ON g.id = m.group_id AND COALESCE(g.is_active, 1) != 0
					JOIN budget_rules r ON r.scope_type = 'group' AND r.scope_id = g.id
					WHERE m.key_id = ? LIMIT 1
				`
			}
			if found, ok := checkRow(query, apiKeyID); !ok || found {
				return true
			}
		}
	}

	return false
}

// GetGatewayAPIKeyByHashOrRaw looks up an API key by key_hash (64-char SHA-256 hex)
// with fallback to key = rawKey for legacy unhashed rows.
func (s *GatewayStore) GetGatewayAPIKeyByHashOrRaw(ctx context.Context, sha256Hex, rawKey string) (*GatewayAPIKey, error) {
	if s == nil || s.db == nil {
		return nil, errors.New("gateway_store: nil store or db")
	}
	if sha256Hex == "" && rawKey == "" {
		return nil, nil
	}

	cols, err := s.inspectAPIKeyColumns(ctx)
	if err != nil {
		return nil, err
	}
	orderedCols := []string{
		"id", "name", "allowed_models", "blocked_models", "allowed_combos", "allowed_connections",
		"allowed_endpoints", "model_access_mode", "no_log", "is_active", "is_banned",
		"revoked_at", "expires_at", "forced_model", "stream_default_mode",
		"cache_default_mode", "disable_non_public_models", "scopes",
		"max_requests_per_minute", "max_requests_per_day", "rate_limits",
		"access_schedule", "usage_limit_enabled", "daily_usage_limit_usd",
		"weekly_usage_limit_usd", "five_hour_usage_limit_usd", "allowed_quotas",
		"throttle_delay_ms", "max_sessions",
	}

	var selectExprs []string
	for _, col := range orderedCols {
		if cols[col] {
			selectExprs = append(selectExprs, col)
		} else {
			selectExprs = append(selectExprs, "NULL AS "+col)
		}
	}
	baseSQL := "SELECT " + strings.Join(selectExprs, ", ") + " FROM api_keys WHERE "

	queryOne := func(whereClause, arg string) (*GatewayAPIKey, error) {
		var (
			id, name                                         sql.Null[string]
			allowedModels, blockedModels                     sql.Null[string]
			allowedCombos, allowedConnections                sql.Null[string]
			allowedEndpoints                                 sql.Null[string]
			modelAccessMode                                  sql.Null[string]
			noLog, isActive, isBanned                        sql.Null[int64]
			revokedAt, expiresAt, forcedModel                sql.Null[string]
			streamDefaultMode, cacheDefaultMode              sql.Null[string]
			disableNonPublicModels                           sql.Null[int64]
			scopes                                           sql.Null[string]
			maxRPM, maxRPD                                   sql.Null[int64]
			rateLimits                                       sql.Null[string]
			accessScheduleRaw                                sql.Null[string]
			usageLimitEnabled                                sql.Null[int64]
			dailyUsageUSD, weeklyUsageUSD, fiveHourUsageUSD  sql.Null[float64]
			allowedQuotas                                    sql.Null[string]
			throttleDelayMs, maxSessions                     sql.Null[int64]
		)
		err := s.db.QueryRowContext(ctx, baseSQL+whereClause+" LIMIT 1", arg).Scan(
			&id, &name, &allowedModels, &blockedModels, &allowedCombos, &allowedConnections,
			&allowedEndpoints, &modelAccessMode, &noLog, &isActive, &isBanned,
			&revokedAt, &expiresAt, &forcedModel, &streamDefaultMode,
			&cacheDefaultMode, &disableNonPublicModels, &scopes,
			&maxRPM, &maxRPD, &rateLimits,
			&accessScheduleRaw, &usageLimitEnabled, &dailyUsageUSD,
			&weeklyUsageUSD, &fiveHourUsageUSD, &allowedQuotas,
			&throttleDelayMs, &maxSessions,
		)
		if err != nil {
			return nil, err
		}

		ak := &GatewayAPIKey{
			ID:                     id.V,
			Name:                   name.V,
			AllowedModels:          parseJSONStringSlice(allowedModels.V),
			BlockedModels:          parseJSONStringSlice(blockedModels.V),
			AllowedConnections:     parseJSONStringSlice(allowedConnections.V),
			AllowedEndpoints:       parseJSONStringSlice(allowedEndpoints.V),
			ModelAccessMode:        strings.TrimSpace(modelAccessMode.V),
			NoLog:                  noLog.Valid && noLog.V != 0,
			IsActive:               !isActive.Valid || isActive.V != 0,
			IsBanned:               isBanned.Valid && isBanned.V != 0,
			RevokedAt:              strings.TrimSpace(revokedAt.V),
			ExpiresAt:              strings.TrimSpace(expiresAt.V),
			ForcedModel:            strings.TrimSpace(forcedModel.V),
			StreamDefaultMode:      streamDefaultMode.V,
			CacheDefaultMode:       cacheDefaultMode.V,
			DisableNonPublicModels: disableNonPublicModels.Valid && disableNonPublicModels.V != 0,
			Scopes:                 parseJSONStringSlice(scopes.V),
			RateLimits:             parseGatewayRateLimits(rateLimits.V),
			AccessScheduleRaw:      strings.TrimSpace(accessScheduleRaw.V),
			AccessSchedule:         parseGatewayAccessSchedule(accessScheduleRaw.V),
			UsageLimitEnabled:      usageLimitEnabled.Valid && usageLimitEnabled.V != 0,
			AllowedQuotas:          parseJSONStringSlice(allowedQuotas.V),
		}
		if ak.ModelAccessMode == "" {
			ak.ModelAccessMode = "all"
		}
		if ak.StreamDefaultMode != "json" {
			ak.StreamDefaultMode = "legacy"
		}
		if ak.CacheDefaultMode != "bypass" {
			ak.CacheDefaultMode = "legacy"
		}
		if !allowedCombos.Valid {
			ak.AllowedCombos = []string{allCombosAccessRule}
		} else {
			ak.AllowedCombos = parseJSONStringSlice(allowedCombos.V)
			if ak.AllowedCombos == nil {
				ak.AllowedCombos = []string{}
			}
		}
		if maxRPM.Valid {
			v := maxRPM.V
			ak.MaxRequestsPerMinute = &v
		}
		if maxRPD.Valid {
			v := maxRPD.V
			ak.MaxRequestsPerDay = &v
		}
		if dailyUsageUSD.Valid {
			v := dailyUsageUSD.V
			ak.DailyUsageLimitUSD = &v
		}
		if weeklyUsageUSD.Valid {
			v := weeklyUsageUSD.V
			ak.WeeklyUsageLimitUSD = &v
		}
		if fiveHourUsageUSD.Valid {
			v := fiveHourUsageUSD.V
			ak.FiveHourUsageLimitUSD = &v
		}
		if throttleDelayMs.Valid {
			v := throttleDelayMs.V
			ak.ThrottleDelayMs = &v
		}
		if maxSessions.Valid {
			v := maxSessions.V
			ak.MaxSessions = &v
		}
		ak.HasUnmigratedSpendOrQuotaPolicy = s.hasUnmigratedSpendOrQuotaPolicy(ctx, ak.ID)
		return ak, nil
	}

	if sha256Hex != "" && cols["key_hash"] {
		ak, err := queryOne("key_hash = ?", sha256Hex)
		if err == nil {
			return ak, nil
		}
		if !errors.Is(err, sql.ErrNoRows) {
			return nil, fmt.Errorf("gateway_store: get api key by hash: %w", err)
		}
	}

	if rawKey != "" && cols["key"] {
		ak, err := queryOne("key = ?", rawKey)
		if err == nil {
			return ak, nil
		}
		if !errors.Is(err, sql.ErrNoRows) {
			return nil, fmt.Errorf("gateway_store: get api key by raw: %w", err)
		}
	}

	return nil, nil
}

// GatewayRequestQueueSettings mirrors requestQueue inside resilienceSettings.
type GatewayRequestQueueSettings struct {
	AutoEnableApiKeyProviders bool `json:"autoEnableApiKeyProviders"`
	RequestsPerMinute         int  `json:"requestsPerMinute"`
	MinTimeBetweenRequestsMs  int  `json:"minTimeBetweenRequestsMs"`
	ConcurrentRequests        int  `json:"concurrentRequests"`
	GlobalConcurrentRequests  int  `json:"globalConcurrentRequests"`
	MaxWaitMs                 int  `json:"maxWaitMs"`
	ExecutionMaxWaitMs        int  `json:"executionMaxWaitMs"`
	MaxQueueDepth             int  `json:"maxQueueDepth"`
}

// GatewayResilienceSettings holds resilienceSettings loaded from key_value.
type GatewayResilienceSettings struct {
	RequestQueue GatewayRequestQueueSettings `json:"requestQueue"`
	Raw          map[string]any              `json:"-"`
}

// GatewayCustomModel represents a customModels entry stored in key_value.
type GatewayCustomModel struct {
	ID                 string         `json:"id"`
	Name               string         `json:"name,omitempty"`
	Source             string         `json:"source,omitempty"`
	APIFormat          string         `json:"apiFormat,omitempty"`
	SupportedEndpoints []string       `json:"supportedEndpoints,omitempty"`
	TargetFormat       string         `json:"targetFormat,omitempty"`
	InputTokenLimit    *int           `json:"inputTokenLimit,omitempty"`
	OutputTokenLimit   *int           `json:"outputTokenLimit,omitempty"`
	SupportsVision     *bool          `json:"supportsVision,omitempty"`
	SupportsThinking   *bool          `json:"supportsThinking,omitempty"`
	IsHidden           bool           `json:"isHidden,omitempty"`
	IsFree             *bool          `json:"isFree,omitempty"`
	Raw                map[string]any `json:"-"`
}

// GatewayModelCompatOverride represents an entry in modelCompatOverrides.
type GatewayModelCompatOverride struct {
	ID                          string                    `json:"id"`
	NormalizeToolCallID         *bool                     `json:"normalizeToolCallId,omitempty"`
	PreserveOpenAIDeveloperRole *bool                     `json:"preserveOpenAIDeveloperRole,omitempty"`
	PreserveVideoURL            *bool                     `json:"preserveVideoUrl,omitempty"`
	UpstreamHeaders             map[string]string         `json:"upstreamHeaders,omitempty"`
	IsHidden                    *bool                     `json:"isHidden,omitempty"`
	HiddenModalities            map[string]bool           `json:"hiddenModalities,omitempty"`
	APIFormat                   string                    `json:"apiFormat,omitempty"`
	TargetFormat                string                    `json:"targetFormat,omitempty"`
	SupportsVision              *bool                     `json:"supportsVision,omitempty"`
	ThinkingReplay              string                    `json:"thinkingReplay,omitempty"`
	CompatByProtocol            map[string]map[string]any `json:"compatByProtocol,omitempty"`
	Raw                         map[string]any            `json:"-"`
}

// GatewaySettings aggregates settings, customModels, modelAliases, hiddenModels,
// and modelCompatOverrides from key_value.
type GatewaySettings struct {
	ResilienceSettings        GatewayResilienceSettings
	RequireAPIKey             *bool
	InjectionGuardMode        string
	ModelsCatalogPrefixMode   string
	PIIRedactionEnabled       bool
	PIIResponseSanitization   bool
	CustomSystemPromptEnabled bool
	CustomSystemPrompt        string
	HidePaidModels            bool
	ExposeCombosOnly          bool
	HideAutoCombos            bool
	AutoRoutingEnabled        *bool
	LeanCatalog               bool
	CustomModels              map[string][]GatewayCustomModel
	ModelAliases              map[string]string
	HiddenModels              map[string]map[string]bool
	ModelCompatOverrides      map[string][]GatewayModelCompatOverride
	RawSettings               map[string]any
}

func parseRequireAPIKeyRaw(val string) bool {
	trimmed := strings.TrimSpace(strings.ToLower(val))
	trimmed = strings.Trim(trimmed, `"`)
	return trimmed == "true" || trimmed == "1" || trimmed == "yes"
}

func markHiddenModel(hidden map[string]map[string]bool, provider, model string, isHidden bool) {
	if provider == "" || model == "" {
		return
	}
	if !isHidden {
		if m := hidden[provider]; m != nil {
			delete(m, model)
			if len(m) == 0 {
				delete(hidden, provider)
			}
		}
		return
	}
	if hidden[provider] == nil {
		hidden[provider] = make(map[string]bool)
	}
	hidden[provider][model] = true
}

// GetGatewaySettings reads key_value for namespaces settings, feature_flags,
// customModels, modelAliases, and modelCompatOverrides.
func (s *GatewayStore) GetGatewaySettings(ctx context.Context) (*GatewaySettings, error) {
	if s == nil || s.db == nil {
		return nil, errors.New("gateway_store: nil store or db")
	}

	rows, err := s.db.QueryContext(ctx, `
		SELECT namespace, key, value
		FROM key_value
		WHERE namespace IN ('settings', 'feature_flags', 'customModels', 'modelAliases', 'modelCompatOverrides')
	`)
	if err != nil {
		return nil, fmt.Errorf("gateway_store: query settings: %w", err)
	}
	defer rows.Close()

	gs := &GatewaySettings{
		ResilienceSettings: GatewayResilienceSettings{
			RequestQueue: GatewayRequestQueueSettings{
				AutoEnableApiKeyProviders: true,
			},
		},
		CustomModels:         make(map[string][]GatewayCustomModel),
		ModelAliases:         make(map[string]string),
		HiddenModels:         make(map[string]map[string]bool),
		ModelCompatOverrides: make(map[string][]GatewayModelCompatOverride),
		RawSettings:          make(map[string]any),
	}

	// Track per-provider compat vs customModels visibility so customModels wins if set,
	// matching src/lib/db/models.ts:1176-1226.
	type rawRow struct {
		namespace string
		key       string
		value     string
	}
	var allRows []rawRow
	for rows.Next() {
		var r rawRow
		if err := rows.Scan(&r.namespace, &r.key, &r.value); err != nil {
			return nil, fmt.Errorf("gateway_store: scan key_value: %w", err)
		}
		allRows = append(allRows, r)
	}
	if err := rows.Err(); err != nil {
		return nil, fmt.Errorf("gateway_store: iterate key_value: %w", err)
	}

	var featureFlagRequireKey *bool
	var settingRequireKey *bool

	for _, r := range allRows {
		switch r.namespace {
		case "feature_flags":
			switch r.key {
			case "REQUIRE_API_KEY":
				v := parseRequireAPIKeyRaw(r.value)
				featureFlagRequireKey = &v
			case "INJECTION_GUARD_MODE":
				gs.InjectionGuardMode = strings.Trim(strings.TrimSpace(r.value), `"`)
			case "MODELS_CATALOG_PREFIX_MODE":
				gs.ModelsCatalogPrefixMode = strings.Trim(strings.TrimSpace(r.value), `"`)
			case "PII_REDACTION_ENABLED":
				gs.PIIRedactionEnabled = parseRequireAPIKeyRaw(r.value)
			case "PII_RESPONSE_SANITIZATION":
				gs.PIIResponseSanitization = parseRequireAPIKeyRaw(r.value)
			}
		case "settings":
			var decoded any
			if err := json.Unmarshal([]byte(r.value), &decoded); err != nil {
				decoded = r.value
			}
			gs.RawSettings[r.key] = decoded

			switch r.key {
			case "resilienceSettings":
				if m, ok := decoded.(map[string]any); ok {
					gs.ResilienceSettings.Raw = m
				}
				var parsed struct {
					RequestQueue struct {
						AutoEnableApiKeyProviders *bool `json:"autoEnableApiKeyProviders"`
						RequestsPerMinute         int   `json:"requestsPerMinute"`
						MinTimeBetweenRequestsMs  int   `json:"minTimeBetweenRequestsMs"`
						ConcurrentRequests        int   `json:"concurrentRequests"`
						GlobalConcurrentRequests  int   `json:"globalConcurrentRequests"`
						MaxWaitMs                 int   `json:"maxWaitMs"`
						ExecutionMaxWaitMs        int   `json:"executionMaxWaitMs"`
						MaxQueueDepth             int   `json:"maxQueueDepth"`
					} `json:"requestQueue"`
				}
				if json.Unmarshal([]byte(r.value), &parsed) == nil {
					if parsed.RequestQueue.AutoEnableApiKeyProviders != nil {
						gs.ResilienceSettings.RequestQueue.AutoEnableApiKeyProviders = *parsed.RequestQueue.AutoEnableApiKeyProviders
					}
					gs.ResilienceSettings.RequestQueue.RequestsPerMinute = parsed.RequestQueue.RequestsPerMinute
					gs.ResilienceSettings.RequestQueue.MinTimeBetweenRequestsMs = parsed.RequestQueue.MinTimeBetweenRequestsMs
					gs.ResilienceSettings.RequestQueue.ConcurrentRequests = parsed.RequestQueue.ConcurrentRequests
					gs.ResilienceSettings.RequestQueue.GlobalConcurrentRequests = parsed.RequestQueue.GlobalConcurrentRequests
					gs.ResilienceSettings.RequestQueue.MaxWaitMs = parsed.RequestQueue.MaxWaitMs
					gs.ResilienceSettings.RequestQueue.ExecutionMaxWaitMs = parsed.RequestQueue.ExecutionMaxWaitMs
					gs.ResilienceSettings.RequestQueue.MaxQueueDepth = parsed.RequestQueue.MaxQueueDepth
				}
			case "requireApiKey", "REQUIRE_API_KEY":
				switch v := decoded.(type) {
				case bool:
					b := v
					settingRequireKey = &b
				case string:
					b := parseRequireAPIKeyRaw(v)
					settingRequireKey = &b
				case float64:
					b := v != 0
					settingRequireKey = &b
				}
			case "customSystemPromptEnabled":
				if b, ok := decoded.(bool); ok {
					gs.CustomSystemPromptEnabled = b
				} else if sv, ok := decoded.(string); ok {
					b, _ := strconv.ParseBool(sv)
					gs.CustomSystemPromptEnabled = b
				}
			case "customSystemPrompt":
				if sv, ok := decoded.(string); ok {
					gs.CustomSystemPrompt = sv
				}
			case "hidePaidModels":
				if b, ok := decoded.(bool); ok {
					gs.HidePaidModels = b
				} else if sv, ok := decoded.(string); ok {
					gs.HidePaidModels = parseRequireAPIKeyRaw(sv)
				}
			case "exposeCombosOnly":
				if b, ok := decoded.(bool); ok {
					gs.ExposeCombosOnly = b
				} else if sv, ok := decoded.(string); ok {
					gs.ExposeCombosOnly = parseRequireAPIKeyRaw(sv)
				}
			case "hideAutoCombos":
				if b, ok := decoded.(bool); ok {
					gs.HideAutoCombos = b
				} else if sv, ok := decoded.(string); ok {
					gs.HideAutoCombos = parseRequireAPIKeyRaw(sv)
				}
			case "autoRoutingEnabled":
				switch v := decoded.(type) {
				case bool:
					b := v
					gs.AutoRoutingEnabled = &b
				case string:
					b := parseRequireAPIKeyRaw(v)
					gs.AutoRoutingEnabled = &b
				}
			case "leanCatalog":
				if b, ok := decoded.(bool); ok {
					gs.LeanCatalog = b
				} else if sv, ok := decoded.(string); ok {
					gs.LeanCatalog = parseRequireAPIKeyRaw(sv)
				}
			}

		case "modelAliases":
			var target string
			if err := json.Unmarshal([]byte(r.value), &target); err == nil {
				gs.ModelAliases[r.key] = target
			} else if strings.TrimSpace(r.value) != "" {
				gs.ModelAliases[r.key] = r.value
			}

		case "modelCompatOverrides":
			var rawEntries []json.RawMessage
			if json.Unmarshal([]byte(r.value), &rawEntries) != nil {
				continue
			}
			overrides := make([]GatewayModelCompatOverride, 0, len(rawEntries))
			for _, rawEntry := range rawEntries {
				var entry GatewayModelCompatOverride
				if json.Unmarshal(rawEntry, &entry) != nil || entry.ID == "" {
					continue
				}
				var rawMap map[string]any
				if json.Unmarshal(rawEntry, &rawMap) == nil {
					entry.Raw = rawMap
				}
				overrides = append(overrides, entry)
				if chatHidden, ok := entry.HiddenModalities["chat"]; ok {
					markHiddenModel(gs.HiddenModels, r.key, entry.ID, chatHidden)
				} else if entry.IsHidden != nil {
					markHiddenModel(gs.HiddenModels, r.key, entry.ID, *entry.IsHidden)
				}
			}
			if len(overrides) > 0 {
				gs.ModelCompatOverrides[r.key] = overrides
			}
		}
	}

	// Process customModels after modelCompatOverrides so customModels visibility overrides compat.
	for _, r := range allRows {
		if r.namespace != "customModels" {
			continue
		}
		var rawEntries []json.RawMessage
		if json.Unmarshal([]byte(r.value), &rawEntries) != nil {
			continue
		}
		models := make([]GatewayCustomModel, 0, len(rawEntries))
		for _, rawEntry := range rawEntries {
			var entry GatewayCustomModel
			if json.Unmarshal(rawEntry, &entry) != nil || entry.ID == "" {
				continue
			}
			var rawMap map[string]any
			if json.Unmarshal(rawEntry, &rawMap) == nil {
				entry.Raw = rawMap
			}
			models = append(models, entry)
			if rawMap != nil {
				if _, hasHidden := rawMap["isHidden"]; hasHidden {
					markHiddenModel(gs.HiddenModels, r.key, entry.ID, entry.IsHidden)
				}
			}
		}
		if len(models) > 0 {
			gs.CustomModels[r.key] = models
		}
	}

	if featureFlagRequireKey != nil {
		gs.RequireAPIKey = featureFlagRequireKey
	} else if settingRequireKey != nil {
		gs.RequireAPIKey = settingRequireKey
	}

	return gs, nil
}

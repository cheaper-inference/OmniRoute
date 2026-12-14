package config

import (
	"encoding/json"
	"os"
	"path/filepath"
	"sync"
	"time"
)

// CredentialField is a field that can be overridden per provider.
type CredentialField string

const (
	ClientID     CredentialField = "clientId"
	ClientSecret CredentialField = "clientSecret"
	TokenURL     CredentialField = "tokenUrl"
	AuthURL      CredentialField = "authUrl"
	RefreshURL   CredentialField = "refreshUrl"
)

// AllCredentialFields is the list of overridable credential fields.
var AllCredentialFields = []CredentialField{
	ClientID,
	ClientSecret,
	TokenURL,
	AuthURL,
	RefreshURL,
}

// ProviderCredentialOverrides is a map of field name to override value.
type ProviderCredentialOverrides map[CredentialField]interface{}

// CredentialsLoader loads provider credentials from an external JSON file and
// merges them over hardcoded defaults. This keeps credentials out of source
// control while maintaining backwards compatibility (hardcoded values serve
// as defaults when the file is absent).
//
// Expected JSON structure:
//
//	{
//	  "claude": { "clientId": "..." },
//	  "gemini": { "clientId": "...", "clientSecret": "..." },
//	  ...
//	}
type CredentialsLoader struct {
	mu              sync.RWMutex
	credentials     map[string]ProviderCredentialOverrides
	lastLoadTime    time.Time
	cacheTTL        time.Duration
	noFileLogged    bool
	credentialsPath string
}

const defaultConfigTTL = 60 * time.Second

// NewCredentialsLoader creates a loader that reads from the given path.
func NewCredentialsLoader(credentialsPath string) *CredentialsLoader {
	return &CredentialsLoader{
		credentials:     make(map[string]ProviderCredentialOverrides),
		cacheTTL:        defaultConfigTTL,
		credentialsPath: credentialsPath,
	}
}

// Load merges external credential overrides over the given defaults and returns
// the merged provider map. The defaults map is keyed by provider ID with values
// being maps of field name to value.
//
// The result is cached for cacheTTL; subsequent calls within the TTL return the
// cached result without re-reading disk.
func (cl *CredentialsLoader) Load(defaults map[string]map[string]interface{}) (map[string]map[string]interface{}, error) {
	cl.mu.Lock()
	defer cl.mu.Unlock()

	if time.Since(cl.lastLoadTime) < cl.cacheTTL && len(cl.credentials) > 0 {
		return cl.merge(defaults), nil
	}

	cl.lastLoadTime = time.Now()

	data, err := os.ReadFile(cl.credentialsPath)
	if err != nil {
		if os.IsNotExist(err) {
			if !cl.noFileLogged {
				cl.noFileLogged = true
				// Log once: no external credentials file found, using defaults.
			}
			cl.credentials = make(map[string]ProviderCredentialOverrides)
			return cl.merge(defaults), nil
		}
		return nil, err
	}

	var external map[string]interface{}
	if err := json.Unmarshal(data, &external); err != nil {
		return nil, err
	}

	overrides := make(map[string]ProviderCredentialOverrides)
	overrideCount := 0

	for providerKey, creds := range external {
		if _, exists := defaults[providerKey]; !exists {
			// Unknown provider in credentials file, skip.
			continue
		}

		credsMap, ok := creds.(map[string]interface{})
		if !ok {
			// Provider value must be an object, skip.
			continue
		}

		providerOverrides := make(ProviderCredentialOverrides)
		for _, field := range AllCredentialFields {
			if val, ok := credsMap[string(field)]; ok {
				providerOverrides[field] = val
				overrideCount++
			}
		}

		if len(providerOverrides) > 0 {
			overrides[providerKey] = providerOverrides
		}
	}

	cl.credentials = overrides
	return cl.merge(defaults), nil
}

// merge applies the loaded credential overrides over the defaults and returns
// a new map. The defaults map is not modified.
func (cl *CredentialsLoader) merge(defaults map[string]map[string]interface{}) map[string]map[string]interface{} {
	result := make(map[string]map[string]interface{}, len(defaults))
	for providerKey, defaultFields := range defaults {
		merged := make(map[string]interface{}, len(defaultFields))
		for k, v := range defaultFields {
			merged[k] = v
		}
		if overrides, ok := cl.credentials[providerKey]; ok {
			for field, val := range overrides {
				merged[string(field)] = val
			}
		}
		result[providerKey] = merged
	}
	return result
}

// ResolveCredentialsPath resolves the credentials file path, falling back to
// a default location if the DATA_DIR module is unavailable.
func ResolveCredentialsPath() string {
	dataDir := os.Getenv("DATA_DIR")
	if dataDir == "" {
		wd, err := os.Getwd()
		if err == nil {
			dataDir = filepath.Join(wd, "data")
		} else {
			dataDir = "data"
		}
	}
	return filepath.Join(dataDir, "provider-credentials.json")
}

// DefaultCredentialsLoader is the process-wide loader instance.
var DefaultCredentialsLoader = NewCredentialsLoader(ResolveCredentialsPath())

// LoadProviderCredentials is a package-level convenience function that loads
// credential overrides over the given defaults using the default loader.
func LoadProviderCredentials(defaults map[string]map[string]interface{}) (map[string]map[string]interface{}, error) {
	return DefaultCredentialsLoader.Load(defaults)
}

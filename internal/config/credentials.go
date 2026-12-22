package config

import (
	"encoding/json"
	"errors"
	"fmt"
	"maps"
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
type ProviderCredentialOverrides map[CredentialField]any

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
	loaded          bool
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
func (cl *CredentialsLoader) Load(defaults map[string]map[string]any) (map[string]map[string]any, error) {
	cl.mu.RLock()
	if cl.loaded && !cl.lastLoadTime.IsZero() && time.Since(cl.lastLoadTime) < cl.cacheTTL {
		merged := cl.merge(defaults)
		cl.mu.RUnlock()
		return merged, nil
	}
	credPath := cl.credentialsPath
	cl.mu.RUnlock()

	data, err := os.ReadFile(credPath)
	if err != nil {
		if errors.Is(err, os.ErrNotExist) {
			cl.mu.Lock()
			if !cl.noFileLogged {
				cl.noFileLogged = true
				// Log once: no external credentials file found, using defaults.
			}
			cl.credentials = make(map[string]ProviderCredentialOverrides)
			cl.loaded = true
			cl.lastLoadTime = time.Now()
			merged := cl.merge(defaults)
			cl.mu.Unlock()
			return merged, nil
		}
		return nil, fmt.Errorf("config: read credentials %q: %w", credPath, err)
	}

	var external map[string]any
	if err := json.Unmarshal(data, &external); err != nil {
		return nil, fmt.Errorf("config: parse credentials %q: %w", credPath, err)
	}

	overrides := make(map[string]ProviderCredentialOverrides)
	for providerKey, creds := range external {
		if _, exists := defaults[providerKey]; !exists {
			// Unknown provider in credentials file, skip.
			continue
		}

		credsMap, ok := creds.(map[string]any)
		if !ok {
			// Provider value must be an object, skip.
			continue
		}

		providerOverrides := make(ProviderCredentialOverrides)
		for _, field := range AllCredentialFields {
			if val, ok := credsMap[string(field)]; ok {
				providerOverrides[field] = val
			}
		}

		if len(providerOverrides) > 0 {
			overrides[providerKey] = providerOverrides
		}
	}

	cl.mu.Lock()
	cl.credentials = overrides
	cl.loaded = true
	cl.lastLoadTime = time.Now()
	merged := cl.merge(defaults)
	cl.mu.Unlock()
	return merged, nil
}

// merge applies the loaded credential overrides over the defaults and returns
// a new map. The defaults map is not modified.
func (cl *CredentialsLoader) merge(defaults map[string]map[string]any) map[string]map[string]any {
	result := make(map[string]map[string]any, len(defaults))
	for providerKey, defaultFields := range defaults {
		merged := make(map[string]any, len(defaultFields))
		maps.Copy(merged, defaultFields)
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
func LoadProviderCredentials(defaults map[string]map[string]any) (map[string]map[string]any, error) {
	return DefaultCredentialsLoader.Load(defaults)
}

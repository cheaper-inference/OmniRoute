package config

import (
	_ "embed"
	"encoding/json"
	"slices"
	"sync"
)

// ZeroConfigProvider is a single zero-config provider entry from the registry.
type ZeroConfigProvider struct {
	ID                     string `json:"id"`
	Alias                  string `json:"alias"`
	Name                   string `json:"name"`
	Bucket                 string `json:"bucket"`
	CredentialRequirement  string `json:"credentialRequirement"`
	RegistryAuthType       string `json:"registryAuthType"`
	AuthHeader             string `json:"authHeader"`
	Executor               string `json:"executor"`
	BaseURL                string `json:"baseUrl"`
	ModelsURL              string `json:"modelsUrl"`
	HasAnonymousKey        bool   `json:"hasAnonymousApiKey"`
	RequiresProviderPrefix bool   `json:"requiresProviderPrefix"`
}

// ZeroConfigData is the top-level structure of zero-config-providers.json.
type ZeroConfigData struct {
	GeneratedAt                     string               `json:"generatedAt"`
	TotalAuditedProviders           int                  `json:"totalAuditedProviders"`
	TotalRegistryProviders          int                  `json:"totalRegistryProviders"`
	RecommendedAutoEnableDefaultIds []string             `json:"recommendedAutoEnableDefaultIds"`
	Providers                       []ZeroConfigProvider `json:"providers"`
}

var (
	zeroConfigOnce sync.Once
	zeroConfigData *ZeroConfigData
)

//go:embed embed/zero-config-providers.json
var zeroConfigProvidersJSON []byte

// GetZeroConfigData returns the parsed zero-config providers data.
func GetZeroConfigData() *ZeroConfigData {
	zeroConfigOnce.Do(func() {
		zeroConfigData = &ZeroConfigData{}
		if err := json.Unmarshal(zeroConfigProvidersJSON, zeroConfigData); err != nil {
			panic("config: failed to parse zero-config-providers.json: " + err.Error())
		}
	})
	return zeroConfigData
}

// RecommendedAutoEnableIDs returns the provider IDs recommended for auto-enable.
func RecommendedAutoEnableIDs() []string {
	return slices.Clone(GetZeroConfigData().RecommendedAutoEnableDefaultIds)
}

// ProviderByID returns the zero-config provider entry for the given ID, or nil.
func ProviderByID(id string) *ZeroConfigProvider {
	data := GetZeroConfigData()
	for i := range data.Providers {
		if data.Providers[i].ID == id {
			return &data.Providers[i]
		}
	}
	return nil
}

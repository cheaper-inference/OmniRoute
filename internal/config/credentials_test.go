package config

import (
	"os"
	"path/filepath"
	"sync"
	"testing"
	"time"
)

func TestCredentialsLoaderNoFile(t *testing.T) {
	dir := t.TempDir()
	loader := NewCredentialsLoader(filepath.Join(dir, "nonexistent.json"))

	defaults := map[string]map[string]any{
		"claude": {"clientId": "default-id", "clientSecret": "default-secret"},
	}

	result, err := loader.Load(defaults)
	if err != nil {
		t.Fatalf("Load() returned error: %v", err)
	}

	claude, ok := result["claude"]
	if !ok {
		t.Fatal("claude missing from result")
	}
	if claude["clientId"] != "default-id" {
		t.Errorf("clientId = %v, want default-id", claude["clientId"])
	}
	if claude["clientSecret"] != "default-secret" {
		t.Errorf("clientSecret = %v, want default-secret", claude["clientSecret"])
	}
}

func TestCredentialsLoaderWithFile(t *testing.T) {
	dir := t.TempDir()
	credPath := filepath.Join(dir, "provider-credentials.json")

	// Write external credentials file.
	creds := `{
		"claude": { "clientId": "external-id" },
		"gemini": { "clientId": "gemini-id", "clientSecret": "gemini-secret" }
	}`
	if err := os.WriteFile(credPath, []byte(creds), 0644); err != nil {
		t.Fatalf("WriteFile: %v", err)
	}

	loader := NewCredentialsLoader(credPath)

	defaults := map[string]map[string]any{
		"claude": {"clientId": "default-id", "clientSecret": "default-secret"},
		"gemini": {"clientId": "default-gemini", "clientSecret": "default-gemini-secret"},
	}

	result, err := loader.Load(defaults)
	if err != nil {
		t.Fatalf("Load() returned error: %v", err)
	}

	// claude: clientId overridden, clientSecret kept from default.
	claude, ok := result["claude"]
	if !ok {
		t.Fatal("claude missing from result")
	}
	if claude["clientId"] != "external-id" {
		t.Errorf("claude.clientId = %v, want external-id", claude["clientId"])
	}
	if claude["clientSecret"] != "default-secret" {
		t.Errorf("claude.clientSecret = %v, want default-secret", claude["clientSecret"])
	}

	// gemini: both fields overridden.
	gemini, ok := result["gemini"]
	if !ok {
		t.Fatal("gemini missing from result")
	}
	if gemini["clientId"] != "gemini-id" {
		t.Errorf("gemini.clientId = %v, want gemini-id", gemini["clientId"])
	}
	if gemini["clientSecret"] != "gemini-secret" {
		t.Errorf("gemini.clientSecret = %v, want gemini-secret", gemini["clientSecret"])
	}
}

func TestCredentialsLoaderUnknownProvider(t *testing.T) {
	dir := t.TempDir()
	credPath := filepath.Join(dir, "provider-credentials.json")

	creds := `{
		"unknown-provider": { "clientId": "should-be-ignored" }
	}`
	if err := os.WriteFile(credPath, []byte(creds), 0644); err != nil {
		t.Fatalf("WriteFile: %v", err)
	}

	loader := NewCredentialsLoader(credPath)

	defaults := map[string]map[string]any{
		"claude": {"clientId": "default-id"},
	}

	result, err := loader.Load(defaults)
	if err != nil {
		t.Fatalf("Load() returned error: %v", err)
	}

	if _, ok := result["unknown-provider"]; ok {
		t.Error("unknown-provider should not be in result")
	}
	if result["claude"]["clientId"] != "default-id" {
		t.Error("claude should keep default when not in credentials file")
	}
}

func TestCredentialsLoaderInvalidJSON(t *testing.T) {
	dir := t.TempDir()
	credPath := filepath.Join(dir, "provider-credentials.json")

	if err := os.WriteFile(credPath, []byte("{invalid json"), 0644); err != nil {
		t.Fatalf("WriteFile: %v", err)
	}

	loader := NewCredentialsLoader(credPath)

	defaults := map[string]map[string]any{
		"claude": {"clientId": "default-id"},
	}

	_, err := loader.Load(defaults)
	if err == nil {
		t.Error("Load() should return error for invalid JSON")
	}
}

func TestLoadProviderCredentialsPackageLevel(t *testing.T) {
	saved := DefaultCredentialsLoader
	tempLoader := NewCredentialsLoader(filepath.Join(t.TempDir(), "provider-credentials.json"))
	DefaultCredentialsLoader = tempLoader
	t.Cleanup(func() {
		DefaultCredentialsLoader = saved
	})

	// Test the package-level convenience function.
	defaults := map[string]map[string]any{
		"claude": {"clientId": "default-id"},
	}

	result, err := LoadProviderCredentials(defaults)
	if err != nil {
		t.Fatalf("LoadProviderCredentials() returned error: %v", err)
	}
	if result["claude"]["clientId"] != "default-id" {
		t.Error("claude should keep default when no credentials file exists")
	}
}

func TestCredentialsLoaderConcurrentLoad(t *testing.T) {
	dir := t.TempDir()
	credPath := filepath.Join(dir, "provider-credentials.json")
	if err := os.WriteFile(credPath, []byte(`{"claude":{"clientId":"ext-1"}}`), 0644); err != nil {
		t.Fatalf("WriteFile: %v", err)
	}

	loader := NewCredentialsLoader(credPath)
	loader.mu.Lock()
	loader.cacheTTL = time.Millisecond
	loader.mu.Unlock()

	defaults := map[string]map[string]any{
		"claude": {"clientId": "default-id", "clientSecret": "default-secret"},
	}

	var wg sync.WaitGroup
	for range 16 {
		wg.Go(func() {
			for range 10 {
				res, err := loader.Load(defaults)
				if err != nil {
					t.Errorf("Load() error: %v", err)
					return
				}
				if res["claude"]["clientId"] != "ext-1" {
					t.Errorf("clientId = %v, want ext-1", res["claude"]["clientId"])
				}
			}
		})
	}
	wg.Wait()

	if defaults["claude"]["clientId"] != "default-id" {
		t.Errorf("defaults mutated: %v", defaults["claude"]["clientId"])
	}
}

func TestCredentialsLoaderFailedReloadDoesNotPoisonTTL(t *testing.T) {
	dir := t.TempDir()
	credPath := filepath.Join(dir, "provider-credentials.json")
	defaults := map[string]map[string]any{
		"claude": {"clientId": "default-id"},
	}

	// Failed initial load with long TTL must not set lastLoadTime.
	if err := os.WriteFile(credPath, []byte("{bad-json"), 0644); err != nil {
		t.Fatalf("WriteFile bad: %v", err)
	}
	loader := NewCredentialsLoader(credPath)
	if _, err := loader.Load(defaults); err == nil {
		t.Fatal("expected error on invalid JSON")
	}

	if err := os.WriteFile(credPath, []byte(`{"claude":{"clientId":"v1"}}`), 0644); err != nil {
		t.Fatalf("WriteFile v1: %v", err)
	}
	res, err := loader.Load(defaults)
	if err != nil {
		t.Fatalf("Load(v1) error: %v", err)
	}
	if res["claude"]["clientId"] != "v1" {
		t.Fatalf("clientId = %v, want v1", res["claude"]["clientId"])
	}

	// Expire TTL, fail reload, then recover: failed reload must not refresh lastLoadTime.
	loader.mu.Lock()
	loader.cacheTTL = time.Hour
	loader.lastLoadTime = time.Now().Add(-2 * time.Hour)
	loader.mu.Unlock()

	if err := os.WriteFile(credPath, []byte("{bad-json-2"), 0644); err != nil {
		t.Fatalf("WriteFile bad2: %v", err)
	}
	if _, err := loader.Load(defaults); err == nil {
		t.Fatal("expected error on invalid JSON reload")
	}

	if err := os.WriteFile(credPath, []byte(`{"claude":{"clientId":"v2"}}`), 0644); err != nil {
		t.Fatalf("WriteFile v2: %v", err)
	}
	res, err = loader.Load(defaults)
	if err != nil {
		t.Fatalf("Load(v2) error: %v", err)
	}
	if res["claude"]["clientId"] != "v2" {
		t.Fatalf("clientId = %v, want v2", res["claude"]["clientId"])
	}
}

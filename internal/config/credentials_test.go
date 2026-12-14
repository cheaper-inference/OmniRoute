package config

import (
	"os"
	"path/filepath"
	"testing"
)

func TestCredentialsLoaderNoFile(t *testing.T) {
	dir := t.TempDir()
	loader := NewCredentialsLoader(filepath.Join(dir, "nonexistent.json"))

	defaults := map[string]map[string]interface{}{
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

	defaults := map[string]map[string]interface{}{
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

	defaults := map[string]map[string]interface{}{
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

	defaults := map[string]map[string]interface{}{
		"claude": {"clientId": "default-id"},
	}

	_, err := loader.Load(defaults)
	if err == nil {
		t.Error("Load() should return error for invalid JSON")
	}
}

func TestLoadProviderCredentialsPackageLevel(t *testing.T) {
	// Test the package-level convenience function.
	defaults := map[string]map[string]interface{}{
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

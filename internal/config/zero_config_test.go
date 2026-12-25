package config

import (
	"slices"
	"testing"
)

func TestZeroConfigData(t *testing.T) {
	data := GetZeroConfigData()
	if data == nil {
		t.Fatal("GetZeroConfigData() returned nil")
	}
	if data.TotalAuditedProviders == 0 {
		t.Error("TotalAuditedProviders should be > 0")
	}
	if len(data.RecommendedAutoEnableDefaultIds) == 0 {
		t.Error("RecommendedAutoEnableDefaultIds should not be empty")
	}
	// Verify the 4 expected providers are in the recommended list.
	expected := []string{"kilo-gateway", "kilocode", "aihorde", "bilibili-index-translate"}
	for _, id := range expected {
		found := slices.Contains(data.RecommendedAutoEnableDefaultIds, id)
		if !found {
			t.Errorf("%q not in RecommendedAutoEnableDefaultIds", id)
		}
	}
}

func TestZeroConfigProviders(t *testing.T) {
	data := GetZeroConfigData()
	if len(data.Providers) == 0 {
		t.Fatal("Providers should not be empty")
	}

	// Build a map by ID for lookup.
	byID := make(map[string]ZeroConfigProvider)
	for _, p := range data.Providers {
		byID[p.ID] = p
	}

	// Verify kilo-gateway.
	kg, ok := byID["kilo-gateway"]
	if !ok {
		t.Fatal("kilo-gateway not in providers")
	}
	if kg.AuthHeader != "bearer" {
		t.Errorf("kilo-gateway.AuthHeader = %q, want bearer", kg.AuthHeader)
	}

	// Verify kilocode.
	kc, ok := byID["kilocode"]
	if !ok {
		t.Fatal("kilocode not in providers")
	}
	if kc.AuthHeader != "Authorization" {
		t.Errorf("kilocode.AuthHeader = %q, want Authorization", kc.AuthHeader)
	}

	// Verify aihorde.
	ah, ok := byID["aihorde"]
	if !ok {
		t.Fatal("aihorde not in providers")
	}
	if ah.AuthHeader != "bearer" {
		t.Errorf("aihorde.AuthHeader = %q, want bearer", ah.AuthHeader)
	}

	// Verify bilibili-index-translate.
	bi, ok := byID["bilibili-index-translate"]
	if !ok {
		t.Fatal("bilibili-index-translate not in providers")
	}
	if bi.AuthHeader != "none" {
		t.Errorf("bilibili-index-translate.AuthHeader = %q, want none", bi.AuthHeader)
	}
}

func TestRecommendedAutoEnableIDs(t *testing.T) {
	ids := RecommendedAutoEnableIDs()
	if len(ids) != 4 {
		t.Errorf("RecommendedAutoEnableIDs() returned %d IDs, want 4", len(ids))
	}
	origFirst := ids[0]
	ids[0] = "mutated-id"

	fresh := RecommendedAutoEnableIDs()
	if fresh[0] != origFirst {
		t.Errorf("mutating returned slice affected subsequent call: got %q, want %q", fresh[0], origFirst)
	}
	if GetZeroConfigData().RecommendedAutoEnableDefaultIds[0] != origFirst {
		t.Errorf("mutating returned slice affected singleton data: got %q, want %q", GetZeroConfigData().RecommendedAutoEnableDefaultIds[0], origFirst)
	}
}

func TestProviderByID(t *testing.T) {
	ids := RecommendedAutoEnableIDs()
	if len(ids) == 0 {
		t.Fatal("expected at least one recommended zero-config provider")
	}
	got := ProviderByID(ids[0])
	if got == nil || got.ID != ids[0] {
		t.Fatalf("ProviderByID(%q) = %+v, want matching provider", ids[0], got)
	}
	if missing := ProviderByID("nonexistent-provider-id-xyz"); missing != nil {
		t.Fatalf("ProviderByID(unknown) = %+v, want nil", missing)
	}
}

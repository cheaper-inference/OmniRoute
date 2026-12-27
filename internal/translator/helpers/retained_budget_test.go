package helpers

import (
	"testing"
)

func TestRetainedBudget_EnforcesCumulativeCapAndZeroDisables(t *testing.T) {
	t.Run("cumulative cap enforced and sticky once exceeded", func(t *testing.T) {
		t.Setenv("OMNIROUTE_MAX_STREAM_RETAINED_BYTES", "10")
		state := make(map[string]any)
		if !ChargeRetained(state, 6) {
			t.Fatal("expected charge of 6 within cap 10 to succeed")
		}
		if ChargeRetained(state, 5) {
			t.Fatal("expected cumulative charge of 11 to exceed cap 10")
		}
		if !GetOrCreateRetainedBudget(state).Exceeded() {
			t.Fatal("expected budget to be marked exceeded")
		}
		if ChargeRetained(state, 1) {
			t.Fatal("expected further charges after exceeded to fail")
		}
	})

	t.Run("zero disables cap", func(t *testing.T) {
		t.Setenv("OMNIROUTE_MAX_STREAM_RETAINED_BYTES", "0")
		b := NewRetainedBudget()
		if !ChargeRetained(b, 100*1024*1024) {
			t.Fatal("expected cap=0 to disable limit")
		}
		if b.Exceeded() {
			t.Fatal("budget should not be exceeded when cap=0")
		}
	})

	t.Run("invalid and negative values fall back to default", func(t *testing.T) {
		for _, raw := range []string{"", "not-a-number", "-5"} {
			t.Setenv("OMNIROUTE_MAX_STREAM_RETAINED_BYTES", raw)
			if got := GetMaxStreamRetainedBytes(); got != DefaultMaxStreamRetainedBytes {
				t.Fatalf("raw=%q: got %d, want %d", raw, got, DefaultMaxStreamRetainedBytes)
			}
		}
	})

	t.Run("cap is captured once per budget", func(t *testing.T) {
		t.Setenv("OMNIROUTE_MAX_STREAM_RETAINED_BYTES", "10")
		b := NewRetainedBudget()
		t.Setenv("OMNIROUTE_MAX_STREAM_RETAINED_BYTES", "1000")
		if b.Charge(11) {
			t.Fatal("expected active budget to retain initial cap of 10")
		}
	})
}

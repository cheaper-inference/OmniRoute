package translator

import (
	"sync"
	"testing"
)

func TestTranslateResponsePreservesStateAcrossChunks(t *testing.T) {
	Register("stateful-test-source", "stateful-test-target", nil, func(_ map[string]any, state map[string]any) (map[string]any, error) {
		count, _ := state["count"].(int)
		count++
		state["count"] = count
		return map[string]any{"count": count}, nil
	})

	state := NewTranslatorState()
	state.Set("count", 4)
	for _, want := range []int{5, 6} {
		result, err := TranslateResponse(
			"stateful-test-source", "stateful-test-target", map[string]any{}, state,
		)
		if err != nil {
			t.Fatalf("TranslateResponse failed: %v", err)
		}
		if result["count"] != want {
			t.Fatalf("translated count = %v, want %d", result["count"], want)
		}
	}

	if got, ok := state.Get("count"); !ok || got != 6 {
		t.Fatalf("persisted count = %v, present=%t; want 6", got, ok)
	}
}

func TestConcurrentTranslateResponseAndRegisterInitializer(t *testing.T) {
	Register("concurrent-src", "concurrent-dst", nil, func(chunk map[string]any, state map[string]any) (map[string]any, error) {
		state["seen"] = chunk["id"]
		delete(state, "ephemeral")
		return map[string]any{"echo": chunk["id"]}, nil
	})

	state := NewTranslatorState()
	state.Set("ephemeral", "temp")

	var wg sync.WaitGroup
	for i := range 16 {
		wg.Go(func() {
			RegisterInitializer(func() {})
			RegisterInitializer(nil)
			res, err := TranslateResponse("concurrent-src", "concurrent-dst", map[string]any{"id": i}, state)
			if err != nil {
				t.Errorf("TranslateResponse error: %v", err)
				return
			}
			if res["echo"] != i {
				t.Errorf("echo = %v, want %d", res["echo"], i)
			}
			_, _ = state.Get("seen")
		})
	}
	wg.Wait()

	if _, exists := state.Get("ephemeral"); exists {
		t.Error("ephemeral key deleted inside translator callback should be removed from state")
	}
	if _, exists := state.Get("seen"); !exists {
		t.Error("seen key set inside translator callback should be persisted in state")
	}
}

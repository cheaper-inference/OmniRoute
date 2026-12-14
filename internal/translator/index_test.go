package translator

import "testing"

func TestTranslateResponsePreservesStateAcrossChunks(t *testing.T) {
	Register("stateful-test-source", "stateful-test-target", nil, func(_ map[string]interface{}, state map[string]interface{}) (map[string]interface{}, error) {
		count, _ := state["count"].(int)
		count++
		state["count"] = count
		return map[string]interface{}{"count": count}, nil
	})

	state := NewTranslatorState()
	state.Set("count", 4)
	for _, want := range []int{5, 6} {
		result, err := TranslateResponse(
			"stateful-test-source", "stateful-test-target", map[string]interface{}{}, state,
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

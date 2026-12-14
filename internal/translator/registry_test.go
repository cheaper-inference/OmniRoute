package translator

import (
	"testing"
)

func TestRegistryRegisterAndGet(t *testing.T) {
	// Register a test translator.
	requestFn := func(model string, body map[string]interface{}, stream bool, credentials map[string]interface{}) (map[string]interface{}, error) {
		return map[string]interface{}{"translated": true}, nil
	}
	responseFn := func(chunk map[string]interface{}, state map[string]interface{}) (map[string]interface{}, error) {
		return map[string]interface{}{"translated": true}, nil
	}

	Register("test-from", "test-to", requestFn, responseFn)

	// Get the translators.
	reqTranslator := GetRequestTranslator("test-from", "test-to")
	respTranslator := GetResponseTranslator("test-from", "test-to")

	if reqTranslator == nil {
		t.Fatal("GetRequestTranslator returned nil for registered pair")
	}
	if respTranslator == nil {
		t.Fatal("GetResponseTranslator returned nil for registered pair")
	}

	// Test calling the translators.
	reqResult, err := reqTranslator("test-model", map[string]interface{}{}, false, nil)
	if err != nil {
		t.Fatalf("Request translator error: %v", err)
	}
	if reqResult["translated"] != true {
		t.Errorf("Request translator result = %v, want translated=true", reqResult)
	}

	respResult, err := respTranslator(map[string]interface{}{}, map[string]interface{}{})
	if err != nil {
		t.Fatalf("Response translator error: %v", err)
	}
	if respResult["translated"] != true {
		t.Errorf("Response translator result = %v, want translated=true", respResult)
	}
}

func TestRegistryUnregisteredPair(t *testing.T) {
	reqTranslator := GetRequestTranslator("unknown", "format")
	respTranslator := GetResponseTranslator("unknown", "format")

	if reqTranslator != nil {
		t.Errorf("GetRequestTranslator should return nil for unregistered pair, got %v", reqTranslator)
	}
	if respTranslator != nil {
		t.Errorf("GetResponseTranslator should return nil for unregistered pair, got %v", respTranslator)
	}
}

func TestRegistrySameFormat(t *testing.T) {
	// Same format should not need translation (handled by TranslateRequest/TranslateResponse).
	// But registry should still work if someone registers it.
	Register("same", "same", nil, nil)

	reqTranslator := GetRequestTranslator("same", "same")
	respTranslator := GetResponseTranslator("same", "same")

	if reqTranslator != nil {
		t.Errorf("Expected nil for same format with nil registration")
	}
	if respTranslator != nil {
		t.Errorf("Expected nil for same format with nil registration")
	}
}

func TestRegisteredPairs(t *testing.T) {
	Register("from1", "to1", func(model string, body map[string]interface{}, stream bool, credentials map[string]interface{}) (map[string]interface{}, error) {
		return nil, nil
	}, nil)

	Register("from2", "to2", nil, func(chunk map[string]interface{}, state map[string]interface{}) (map[string]interface{}, error) {
		return nil, nil
	})

	reqPairs := RegisteredRequestPairs()
	respPairs := RegisteredResponsePairs()

	foundReq := false
	for _, p := range reqPairs {
		if p == "from1:to1" {
			foundReq = true
			break
		}
	}
	if !foundReq {
		t.Errorf("RegisteredRequestPairs missing from1:to1, got %v", reqPairs)
	}

	foundResp := false
	for _, p := range respPairs {
		if p == "from2:to2" {
			foundResp = true
			break
		}
	}
	if !foundResp {
		t.Errorf("RegisteredResponsePairs missing from2:to2, got %v", respPairs)
	}
}

func TestConcurrentRegistryAccess(t *testing.T) {
	// Test that registry is safe for concurrent access.
	done := make(chan bool, 100)

	// Concurrent writers.
	for i := 0; i < 50; i++ {
		go func(n int) {
			Register("from"+string(rune('0'+n%10)), "to"+string(rune('0'+n%10)),
				func(model string, body map[string]interface{}, stream bool, credentials map[string]interface{}) (map[string]interface{}, error) {
					return nil, nil
				}, nil)
			done <- true
		}(i)
	}

	// Concurrent readers.
	for i := 0; i < 50; i++ {
		go func() {
			GetRequestTranslator("from0", "to0")
			GetResponseTranslator("from0", "to0")
			done <- true
		}()
	}

	// Wait for all goroutines.
	for i := 0; i < 100; i++ {
		<-done
	}
}

// BenchmarkGetRequestTranslator benchmarks request translator lookup (T2.1 microbenchmark).
func BenchmarkGetRequestTranslator(b *testing.B) {
	// Pre-register some translators.
	for i := 0; i < 20; i++ {
		Register("from"+string(rune('0'+i%10)), "to"+string(rune('0'+i%10)),
			func(model string, body map[string]interface{}, stream bool, credentials map[string]interface{}) (map[string]interface{}, error) {
				return nil, nil
			}, nil)
	}

	b.ResetTimer()
	for i := 0; i < b.N; i++ {
		GetRequestTranslator("from0", "to0")
	}
}

// BenchmarkGetResponseTranslator benchmarks response translator lookup (T2.1 microbenchmark).
func BenchmarkGetResponseTranslator(b *testing.B) {
	// Pre-register some translators.
	for i := 0; i < 20; i++ {
		Register("from"+string(rune('0'+i%10)), "to"+string(rune('0'+i%10)),
			nil,
			func(chunk map[string]interface{}, state map[string]interface{}) (map[string]interface{}, error) {
				return nil, nil
			})
	}

	b.ResetTimer()
	for i := 0; i < b.N; i++ {
		GetResponseTranslator("from0", "to0")
	}
}

// BenchmarkRegistryConcurrentRead benchmarks concurrent registry reads (T2.1 microbenchmark).
func BenchmarkRegistryConcurrentRead(b *testing.B) {
	// Pre-register translators.
	for i := 0; i < 20; i++ {
		Register("from"+string(rune('0'+i%10)), "to"+string(rune('0'+i%10)),
			func(model string, body map[string]interface{}, stream bool, credentials map[string]interface{}) (map[string]interface{}, error) {
				return nil, nil
			},
			func(chunk map[string]interface{}, state map[string]interface{}) (map[string]interface{}, error) {
				return nil, nil
			})
	}

	b.ResetTimer()
	b.RunParallel(func(pb *testing.PB) {
		for pb.Next() {
			GetRequestTranslator("from0", "to0")
			GetResponseTranslator("from0", "to0")
		}
	})
}

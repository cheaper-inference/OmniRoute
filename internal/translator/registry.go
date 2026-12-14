package translator

import (
	"sync"
)

// RequestTranslator is a function that translates a request from one format to another.
type RequestTranslator func(
	model string,
	body map[string]interface{},
	stream bool,
	credentials map[string]interface{},
) (map[string]interface{}, error)

// ResponseTranslator is a function that translates a response chunk from one format to another.
type ResponseTranslator func(
	chunk map[string]interface{},
	state map[string]interface{},
) (map[string]interface{}, error)

var (
	requestRegistry  = make(map[string]RequestTranslator)
	responseRegistry = make(map[string]ResponseTranslator)
	registryMu       sync.RWMutex
)

// makeKey creates a registry key from source and target formats.
func makeKey(from, to string) string {
	return from + ":" + to
}

// Register registers a request and/or response translator for a format pair.
func Register(from, to string, requestFn RequestTranslator, responseFn ResponseTranslator) {
	key := makeKey(from, to)
	registryMu.Lock()
	defer registryMu.Unlock()
	if requestFn != nil {
		requestRegistry[key] = requestFn
	}
	if responseFn != nil {
		responseRegistry[key] = responseFn
	}
}

// GetRequestTranslator returns the request translator for a format pair, or nil if not registered.
func GetRequestTranslator(from, to string) RequestTranslator {
	key := makeKey(from, to)
	registryMu.RLock()
	defer registryMu.RUnlock()
	return requestRegistry[key]
}

// GetResponseTranslator returns the response translator for a format pair, or nil if not registered.
func GetResponseTranslator(from, to string) ResponseTranslator {
	key := makeKey(from, to)
	registryMu.RLock()
	defer registryMu.RUnlock()
	return responseRegistry[key]
}

// RegisteredRequestPairs returns all registered request format pairs.
func RegisteredRequestPairs() []string {
	registryMu.RLock()
	defer registryMu.RUnlock()
	keys := make([]string, 0, len(requestRegistry))
	for k := range requestRegistry {
		keys = append(keys, k)
	}
	return keys
}

// RegisteredResponsePairs returns all registered response format pairs.
func RegisteredResponsePairs() []string {
	registryMu.RLock()
	defer registryMu.RUnlock()
	keys := make([]string, 0, len(responseRegistry))
	for k := range responseRegistry {
		keys = append(keys, k)
	}
	return keys
}

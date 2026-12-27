package translator

import (
	"encoding/json"
	"errors"
	"maps"
	"slices"
	"sync"
)

// TranslatorState holds per-request state for response translation.
// Each request gets its own state to avoid cross-request contamination.
type TranslatorState struct {
	mu            sync.Mutex
	data          map[string]any
	toolCallIndex int
}

// NewTranslatorState creates a new translator state.
func NewTranslatorState() *TranslatorState {
	return &TranslatorState{
		data: make(map[string]any),
	}
}

// Get retrieves a value from the state.
func (s *TranslatorState) Get(key string) (any, bool) {
	s.mu.Lock()
	defer s.mu.Unlock()
	v, ok := s.data[key]
	return v, ok
}

// Set stores a value in the state.
func (s *TranslatorState) Set(key string, value any) {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.data[key] = value
}

// Delete removes a value from the state.
func (s *TranslatorState) Delete(key string) {
	s.mu.Lock()
	defer s.mu.Unlock()
	delete(s.data, key)
}

// TranslateRequest translates a request from source format to target format.
// Returns the translated request body, or an error if no translator is registered.
func TranslateRequest(
	sourceFormat, targetFormat, model string,
	body map[string]any,
	stream bool,
	credentials map[string]any,
) (map[string]any, error) {
	if sourceFormat == targetFormat {
		return body, nil
	}

	translator := GetRequestTranslator(sourceFormat, targetFormat)
	if translator == nil {
		return nil, ErrNoTranslator{From: sourceFormat, To: targetFormat}
	}

	return translator(model, body, stream, credentials)
}

// TranslateResponse translates a response chunk from source format to target format.
// Returns the translated chunk, or an error if no translator is registered.
// The state parameter is per-request and must not be shared across requests.
func TranslateResponse(
	sourceFormat, targetFormat string,
	chunk map[string]any,
	state *TranslatorState,
) (map[string]any, error) {
	if sourceFormat == targetFormat {
		return chunk, nil
	}

	translator := GetResponseTranslator(sourceFormat, targetFormat)
	if translator == nil {
		return nil, ErrNoTranslator{From: sourceFormat, To: targetFormat}
	}

	if state == nil {
		return translator(chunk, make(map[string]any))
	}

	state.mu.Lock()
	if state.data == nil {
		state.data = make(map[string]any)
	}
	stateMap := maps.Clone(state.data)
	beforeKeys := make(map[string]struct{}, len(state.data))
	for k := range state.data {
		beforeKeys[k] = struct{}{}
	}
	state.mu.Unlock()

	res, err := translator(chunk, stateMap)

	state.mu.Lock()
	if state.data == nil {
		state.data = make(map[string]any)
	}
	for k := range beforeKeys {
		if _, ok := stateMap[k]; !ok {
			delete(state.data, k)
		}
	}
	maps.Copy(state.data, stateMap)
	state.mu.Unlock()

	return res, err
}

// ErrNoTranslator is returned when no translator is registered for a format pair.
type ErrNoTranslator struct {
	From string
	To   string
}

func (e ErrNoTranslator) Error() string {
	return "no translator registered from " + e.From + " to " + e.To
}

// IsErrNoTranslator checks if an error is ErrNoTranslator.
func IsErrNoTranslator(err error) bool {
	_, ok := errors.AsType[ErrNoTranslator](err)
	return ok
}

// NeedsTranslation returns true if translation is needed between the formats.
func NeedsTranslation(sourceFormat, targetFormat string) bool {
	return sourceFormat != targetFormat
}

// InitState creates a new translator state for a request.
func InitState(sourceFormat string) *TranslatorState {
	return NewTranslatorState()
}

// TranslatorInitializer is a function that registers translators.
type TranslatorInitializer func()

var (
	initializers     []TranslatorInitializer
	initializersMu   sync.Mutex
	initializersOnce sync.Once
)

// RegisterInitializer registers a translator initializer to be called by InitTranslators.
func RegisterInitializer(init TranslatorInitializer) {
	if init == nil {
		return
	}
	initializersMu.Lock()
	initializers = append(initializers, init)
	initializersMu.Unlock()
}

// InitTranslators calls all registered initializers to bootstrap the translator registry.
// This should be called once at startup.
func InitTranslators() {
	initializersOnce.Do(func() {
		initializersMu.Lock()
		inits := slices.Clone(initializers)
		initializersMu.Unlock()
		for _, init := range inits {
			init()
		}
	})
}

// JSONRawMessage is a helper for passing through unknown JSON fields.
// Used to preserve fields that the translator doesn't explicitly handle.
type JSONRawMessage = json.RawMessage

// TranslatorExtraFields is a map of extra fields that should be passed through unchanged.
type TranslatorExtraFields map[string]JSONRawMessage

// MergeExtraFields merges extra fields into a target map.
func MergeExtraFields(target map[string]any, extra TranslatorExtraFields) {
	for k, v := range extra {
		target[k] = v
	}
}

// ExtractExtraFields extracts unknown fields from a source map into extra fields.
func ExtractExtraFields(source map[string]any, knownFields []string) TranslatorExtraFields {
	known := make(map[string]bool)
	for _, f := range knownFields {
		known[f] = true
	}

	extra := make(TranslatorExtraFields)
	for k, v := range source {
		if !known[k] {
			// Marshal the value to preserve it exactly.
			if data, err := json.Marshal(v); err == nil {
				extra[k] = data
			}
		}
	}
	return extra
}

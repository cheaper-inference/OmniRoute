// Package resilience provides concurrency control, circuit breaking, rate limiting,
// request deduplication, and authentication utilities for the OmniRoute gateway.
package resilience

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"sync"
	"time"

	"github.com/hashicorp/golang-lru/v2"
	"golang.org/x/sync/singleflight"
)

// DedupConfig holds configuration for request deduplication.
type DedupConfig struct {
	Enabled            bool
	MaxTemperature     float64
	Timeout            time.Duration
	MaxInFlight        int
	ReplayCacheSize    int
	ReplayCacheTTL     time.Duration
}

// DefaultDedupConfig returns the default deduplication configuration.
func DefaultDedupConfig() DedupConfig {
	return DedupConfig{
		Enabled:         true,
		MaxTemperature:  0.1,
		Timeout:         60 * time.Second,
		MaxInFlight:     1000,
		ReplayCacheSize: 1000,
		ReplayCacheTTL:  5 * time.Second,
	}
}

// DedupResult represents the result of a deduplicated request.
type DedupResult[T any] struct {
	Result           T
	WasDeduplicated  bool
	Hash             string
}

// RequestDeduplicator handles request deduplication using singleflight and replay cache.
type RequestDeduplicator struct {
	config        DedupConfig
	inflight      *singleflight.Group
	replayCache   *lru.Cache[string, *cachedResponse]
	replayCacheTTL time.Duration
	mu            sync.Mutex
	inflightKeys  map[string]bool // Track keys for size limiting
}

// cachedResponse holds a cached response with expiration.
type cachedResponse struct {
	data      []byte
	status    int
	expiresAt int64 // Unix milli
}

// NewRequestDeduplicator creates a new request deduplicator.
func NewRequestDeduplicator(config DedupConfig) *RequestDeduplicator {
	if config.MaxInFlight <= 0 {
		config.MaxInFlight = 1000
	}
	if config.ReplayCacheSize <= 0 {
		config.ReplayCacheSize = 1000
	}
	if config.ReplayCacheTTL <= 0 {
		config.ReplayCacheTTL = 5 * time.Second
	}

	cache, _ := lru.New[string, *cachedResponse](config.ReplayCacheSize)
	return &RequestDeduplicator{
		config:         config,
		inflight:       &singleflight.Group{},
		replayCache:    cache,
		replayCacheTTL: config.ReplayCacheTTL,
		inflightKeys:   make(map[string]bool),
	}
}

// ComputeRequestHash computes a deterministic hash for a request body.
// Includes: model, messages, system, temperature, tools, tool_choice, max_tokens variants,
// response_format, top_p, frequency_penalty, presence_penalty, tenantId.
// Excludes: stream, user, metadata.
func ComputeRequestHash(requestBody []byte, tenantId string) (string, error) {
	var body map[string]interface{}
	if err := json.Unmarshal(requestBody, &body); err != nil {
		return "", fmt.Errorf("failed to unmarshal request body: %w", err)
	}

	canonical := map[string]interface{}{
		"model":               body["model"],
		"messages":            extractPromptContent(body),
		"system":              extractSystemContent(body),
		"temperature":         getFloatOrDefault(body, "temperature", 1.0),
		"tools":               body["tools"],
		"tool_choice":         body["tool_choice"],
		"max_tokens":          body["max_tokens"],
		"max_completion_tokens": body["max_completion_tokens"],
		"max_output_tokens":   body["max_output_tokens"],
		"response_format":     body["response_format"],
		"top_p":               body["top_p"],
		"frequency_penalty":   body["frequency_penalty"],
		"presence_penalty":    body["presence_penalty"],
	}

	// Add tenantId as prefix if provided
	var canonicalBytes []byte
	var err error
	if tenantId != "" {
		canonical["tenant_id"] = tenantId
		canonicalBytes, err = json.Marshal(canonical)
		if err != nil {
			return "", fmt.Errorf("failed to marshal canonical request: %w", err)
		}
	} else {
		canonicalBytes, err = json.Marshal(canonical)
		if err != nil {
			return "", fmt.Errorf("failed to marshal canonical request: %w", err)
		}
	}

	hash := sha256.Sum256(canonicalBytes)
	return hex.EncodeToString(hash[:])[:16], nil
}

// extractPromptContent extracts the prompt content from various request formats.
func extractPromptContent(body map[string]interface{}) interface{} {
	// OpenAI format
	if messages, ok := body["messages"]; ok {
		return messages
	}
	// Gemini format
	if contents, ok := body["contents"]; ok {
		return contents
	}
	// Responses API format
	if input, ok := body["input"]; ok {
		return input
	}
	// Antigravity format: { request: { contents, ... } }
	if request, ok := body["request"].(map[string]interface{}); ok {
		if contents, ok := request["contents"]; ok {
			return contents
		}
	}
	// Kiro format: { conversationState: { currentMessage: { userInputMessage: { content } }, history } }
	if convState, ok := body["conversationState"].(map[string]interface{}); ok {
		result := map[string]interface{}{}
		if currentMsg, ok := convState["currentMessage"].(map[string]interface{}); ok {
			if userInput, ok := currentMsg["userInputMessage"].(map[string]interface{}); ok {
				if content, ok := userInput["content"]; ok {
					result["content"] = content
				}
			}
		}
		if history, ok := convState["history"]; ok {
			result["history"] = history
		}
		if len(result) > 0 {
			return result
		}
	}
	return nil
}

// extractSystemContent extracts system/instruction content from various request formats.
func extractSystemContent(body map[string]interface{}) interface{} {
	// Claude format
	if system, ok := body["system"]; ok {
		return system
	}
	// Responses API format
	if instructions, ok := body["instructions"]; ok {
		return instructions
	}
	// Gemini format
	if sysInstr, ok := body["systemInstruction"]; ok {
		return sysInstr
	}
	// Antigravity format: { request: { systemInstruction } }
	if request, ok := body["request"].(map[string]interface{}); ok {
		if sysInstr, ok := request["systemInstruction"]; ok {
			return sysInstr
		}
	}
	return nil
}

func getFloatOrDefault(body map[string]interface{}, key string, defaultVal float64) float64 {
	if val, ok := body[key]; ok {
		switch v := val.(type) {
		case float64:
			return v
		case int:
			return float64(v)
		case int64:
			return float64(v)
		}
	}
	return defaultVal
}

// ShouldDeduplicate determines if a request should be deduplicated.
func ShouldDeduplicate(requestBody []byte, config DedupConfig) (bool, error) {
	if !config.Enabled {
		return false, nil
	}

	var body map[string]interface{}
	if err := json.Unmarshal(requestBody, &body); err != nil {
		return false, fmt.Errorf("failed to unmarshal request body: %w", err)
	}

	// Don't deduplicate streaming requests
	if stream, ok := body["stream"].(bool); ok && stream {
		return false, nil
	}

	// Don't deduplicate high temperature requests
	temp := getFloatOrDefault(body, "temperature", 1.0)
	if temp > config.MaxTemperature {
		return false, nil
	}

	return true, nil
}

// Deduplicate executes a request with deduplication.
// Concurrent identical requests share one upstream call.
// Returns cached response from replay cache if within TTL.
// The leader (first caller) gets WasDeduplicated=false, followers get WasDeduplicated=true.
func (d *RequestDeduplicator) Deduplicate(ctx context.Context, hash string, fn func() ([]byte, int, error)) (DedupResult[[]byte], error) {
	if !d.config.Enabled {
		data, _, err := fn()
		return DedupResult[[]byte]{Result: data, WasDeduplicated: false, Hash: hash}, err
	}

	// Check replay cache first (check expiresAt on read, no background ticker)
	if cached, ok := d.replayCache.Get(hash); ok {
		if time.Now().UnixMilli() < cached.expiresAt {
			return DedupResult[[]byte]{
				Result:          cached.data,
				WasDeduplicated: true,
				Hash:            hash,
			}, nil
		}
		// Expired - remove and continue
		d.replayCache.Remove(hash)
	}

	// Use singleflight to deduplicate in-flight requests
	d.mu.Lock()
	// Enforce max in-flight limit
	if len(d.inflightKeys) >= d.config.MaxInFlight {
		// Remove oldest key (simple FIFO eviction)
		for k := range d.inflightKeys {
			delete(d.inflightKeys, k)
			break
		}
	}
	d.inflightKeys[hash] = true
	d.mu.Unlock()

	// Use stack-local executed flag to distinguish leader (false) from followers (true)
	// This is the race-safe pattern per go-skill/go-concurrency-patterns
	executed := false
	result, err, _ := d.inflight.Do(hash, func() (interface{}, error) {
		executed = true // Only the leader executes this
		data, status, err := fn()
		if err != nil {
			return nil, err
		}
		// Cache successful response in replay cache
		cached := &cachedResponse{
			data:      data,
			status:    status,
			expiresAt: time.Now().Add(d.config.ReplayCacheTTL).UnixMilli(),
		}
		d.replayCache.Add(hash, cached)
		return data, nil
	})

	d.mu.Lock()
	delete(d.inflightKeys, hash)
	d.mu.Unlock()

	if err != nil {
		return DedupResult[[]byte]{Hash: hash}, err
	}

	data, ok := result.([]byte)
	if !ok {
		return DedupResult[[]byte]{Hash: hash}, errors.New("unexpected result type from singleflight")
	}

	// Leader (executed=true) gets WasDeduplicated=false, followers get true
	return DedupResult[[]byte]{
		Result:          data,
		WasDeduplicated: !executed,
		Hash:            hash,
	}, nil
}

// GetInflightCount returns the number of in-flight requests.
func (d *RequestDeduplicator) GetInflightCount() int {
	d.mu.Lock()
	defer d.mu.Unlock()
	return len(d.inflightKeys)
}

// GetReplayCacheStats returns replay cache statistics.
func (d *RequestDeduplicator) GetReplayCacheStats() (size int, capacity int) {
	return d.replayCache.Len(), d.config.ReplayCacheSize
}

// Clear clears all in-flight and cached entries.
func (d *RequestDeduplicator) Clear() {
	d.mu.Lock()
	d.inflightKeys = make(map[string]bool)
	d.mu.Unlock()
	d.replayCache.Purge()
}

// IdempotencyLayer provides idempotency key-based deduplication.
// Uses SHA-256 of the idempotency key with 5s TTL replay cache.
type IdempotencyLayer struct {
	cache     *lru.Cache[string, *idempotencyEntry]
	capacity  int
	ttl       time.Duration
	mu        sync.Mutex
}

type idempotencyEntry struct {
	response  []byte
	status    int
	expiresAt int64
}

// NewIdempotencyLayer creates a new idempotency layer with the given cache size and TTL.
func NewIdempotencyLayer(cacheSize int, ttl time.Duration) *IdempotencyLayer {
	if cacheSize <= 0 {
		cacheSize = 1000
	}
	if ttl <= 0 {
		ttl = 5 * time.Second
	}
	cache, _ := lru.New[string, *idempotencyEntry](cacheSize)
	return &IdempotencyLayer{
		cache:    cache,
		capacity: cacheSize,
		ttl:      ttl,
	}
}

// Check checks if a response exists for the given idempotency key.
// Returns the cached response and status if found and not expired.
func (i *IdempotencyLayer) Check(key string) ([]byte, int, bool) {
	if key == "" {
		return nil, 0, false
	}

	// Hash the idempotency key with SHA-256
	hash := sha256.Sum256([]byte(key))
	hashStr := hex.EncodeToString(hash[:])

	if entry, ok := i.cache.Get(hashStr); ok {
		if time.Now().UnixMilli() < entry.expiresAt {
			return entry.response, entry.status, true
		}
		// Expired - remove
		i.cache.Remove(hashStr)
	}
	return nil, 0, false
}

// Save saves a response for the given idempotency key.
func (i *IdempotencyLayer) Save(key string, response []byte, status int, ttl time.Duration) {
	if key == "" {
		return
	}

	hash := sha256.Sum256([]byte(key))
	hashStr := hex.EncodeToString(hash[:])

	if ttl <= 0 {
		ttl = 5 * time.Second
	}

	entry := &idempotencyEntry{
		response:  response,
		status:    status,
		expiresAt: time.Now().Add(ttl).UnixMilli(),
	}
	i.cache.Add(hashStr, entry)
}

// Clear clears all idempotency entries.
func (i *IdempotencyLayer) Clear() {
	i.cache.Purge()
}

// Stats returns idempotency layer statistics.
func (i *IdempotencyLayer) Stats() (size int, capacity int) {
	return i.cache.Len(), i.capacity
}
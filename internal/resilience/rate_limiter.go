// Package resilience provides concurrency control, circuit breaking, rate limiting,
// request deduplication, and authentication utilities for the OmniRoute gateway.
package resilience

import (
	"context"
	"errors"
	"fmt"
	"os"
	"strconv"
	"strings"
	"sync"
	"sync/atomic"
	"time"

	"github.com/redis/go-redis/v9"
)

// RateLimitRule defines a rate limit rule with a limit and window.
type RateLimitRule struct {
	Limit  int
	Window time.Duration
}

// RateLimitResult represents the result of a rate limit check.
type RateLimitResult struct {
	Allowed    bool
	FailedRule *RateLimitRule
	ResetAt    time.Time
}

// RateLimiter defines the interface for rate limiting.
type RateLimiter interface {
	Check(ctx context.Context, key string, rules []RateLimitRule) (RateLimitResult, error)
	Close() error
}

type fixedWindowCounter struct {
	count     int
	expiresAt time.Time
}

// InMemoryRateLimiter implements fixed-window rate limiting in memory.
type InMemoryRateLimiter struct {
	mu            sync.RWMutex
	buckets       map[string]*fixedWindowCounter
	nextCleanupAt time.Time
	now           func() time.Time
	rate          float64
	burst         int
}

const cleanupBucketThreshold = 10000

// NewInMemoryRateLimiter creates a new in-memory rate limiter.
func NewInMemoryRateLimiter(rateLimit float64, burst int) *InMemoryRateLimiter {
	rl := &InMemoryRateLimiter{
		buckets: make(map[string]*fixedWindowCounter),
		now:     time.Now,
		rate:    rateLimit,
		burst:   burst,
	}
	return rl
}

// lazyCleanup removes expired window buckets only when the map exceeds the
// threshold and the earliest known expiration has been reached.
func (r *InMemoryRateLimiter) lazyCleanup(now time.Time) {
	if len(r.buckets) <= cleanupBucketThreshold {
		r.nextCleanupAt = time.Time{}
		return
	}
	if !r.nextCleanupAt.IsZero() && now.Before(r.nextCleanupAt) {
		return
	}
	var earliest time.Time
	for k, bucket := range r.buckets {
		if !now.Before(bucket.expiresAt) {
			delete(r.buckets, k)
			continue
		}
		if earliest.IsZero() || bucket.expiresAt.Before(earliest) {
			earliest = bucket.expiresAt
		}
	}
	if len(r.buckets) <= cleanupBucketThreshold {
		r.nextCleanupAt = time.Time{}
		return
	}
	r.nextCleanupAt = earliest
}

// Check checks if the request is allowed under the rate limit rules.
// Uses two passes so a rejection on a later rule never consumes earlier rule counters.
func (r *InMemoryRateLimiter) Check(ctx context.Context, key string, rules []RateLimitRule) (RateLimitResult, error) {
	if len(rules) == 0 {
		return RateLimitResult{Allowed: true}, nil
	}

	r.mu.Lock()
	defer r.mu.Unlock()
	nowFn := r.now
	if nowFn == nil {
		nowFn = time.Now
	}
	now := nowFn()
	r.lazyCleanup(now)

	type resolvedBucket struct {
		key       string
		bucket    *fixedWindowCounter
		expiresAt time.Time
	}
	resolved := make([]resolvedBucket, len(rules))
	nowMs := now.UnixMilli()

	// Pass 1: check every rule before incrementing any counter.
	for i, rule := range rules {
		windowMs := rule.Window.Milliseconds()
		if windowMs <= 0 {
			windowMs = 1
		}
		windowIdx := nowMs / windowMs
		bucketKey := fmt.Sprintf("%s:%d:%d", key, windowMs, windowIdx)
		expiresAt := time.UnixMilli((windowIdx + 1) * windowMs)
		bucket := r.buckets[bucketKey]
		if bucket != nil && !now.Before(bucket.expiresAt) {
			bucket = nil
		}
		if bucket != nil && bucket.count >= rule.Limit {
			ruleCopy := rule
			return RateLimitResult{
				Allowed:    false,
				FailedRule: &ruleCopy,
				ResetAt:    expiresAt,
			}, nil
		}
		resolved[i] = resolvedBucket{key: bucketKey, bucket: bucket, expiresAt: expiresAt}
	}

	// Pass 2: all rules passed — increment every counter.
	for _, entry := range resolved {
		if entry.bucket == nil {
			entry.bucket = &fixedWindowCounter{expiresAt: entry.expiresAt}
			r.buckets[entry.key] = entry.bucket
			if !r.nextCleanupAt.IsZero() && entry.expiresAt.Before(r.nextCleanupAt) {
				r.nextCleanupAt = entry.expiresAt
			}
		}
		entry.bucket.count++
	}
	return RateLimitResult{Allowed: true}, nil
}

// Close is a no-op (no background goroutine to stop).
// Kept for backward compatibility.
func (r *InMemoryRateLimiter) Close() error {
	return nil
}

// RedisRateLimiter implements rate limiting using Redis with Lua script.
type RedisRateLimiter struct {
	client *redis.Client
	script *redis.Script
	prefix string
}

// NewRedisRateLimiter creates a new Redis-backed rate limiter.
// Returns nil if Redis is not configured or unavailable.
func NewRedisRateLimiter(ctx context.Context, addr, prefix string) (*RedisRateLimiter, error) {
	if addr == "" {
		return nil, errors.New("redis address not configured")
	}

	opts := &redis.Options{Addr: addr}
	if strings.Contains(addr, "://") {
		parsed, err := redis.ParseURL(addr)
		if err != nil {
			return nil, fmt.Errorf("invalid REDIS_URL: %w", err)
		}
		opts = parsed
	}
	opts.MaxRetries = 3
	opts.DialTimeout = 500 * time.Millisecond
	opts.ReadTimeout = 500 * time.Millisecond
	opts.WriteTimeout = 500 * time.Millisecond
	client := redis.NewClient(opts)

	// Test connection
	if err := client.Ping(ctx).Err(); err != nil {
		if closeErr := client.Close(); closeErr != nil {
			return nil, fmt.Errorf("redis connection failed: %w", errors.Join(err, closeErr))
		}
		return nil, fmt.Errorf("redis connection failed: %w", err)
	}

	script := redis.NewScript(rateLimitLuaScript)
	return &RedisRateLimiter{
		client: client,
		script: script,
		prefix: prefix,
	}, nil
}

// Rate limit Lua script for fixed-window rate limiting
const rateLimitLuaScript = `
local key_prefix = KEYS[1]
local current_time = tonumber(ARGV[1])

local rules = {}
for i = 2, #ARGV, 2 do
  table.insert(rules, {
    limit = tonumber(ARGV[i]),
    window = tonumber(ARGV[i+1])
  })
end

-- First pass: check if any limit is exceeded
for i, rule in ipairs(rules) do
  local current_window = math.floor(current_time / rule.window)
  local window_key = key_prefix .. ":" .. rule.window .. ":" .. current_window

  local count = tonumber(redis.call("GET", window_key) or "0")
  if count >= rule.limit then
    local reset_at = (current_window + 1) * rule.window * 1000
    return { 0, rule.window, reset_at }
  end
end

-- Second pass: increment all rules
for i, rule in ipairs(rules) do
  local current_window = math.floor(current_time / rule.window)
  local window_key = key_prefix .. ":" .. rule.window .. ":" .. current_window

  local count = redis.call("INCR", window_key)
  if count == 1 then
    redis.call("EXPIRE", window_key, rule.window * 2)
  end
end

return { 1, 0 }
`

// Check checks if the request is allowed under the rate limit rules.
func (r *RedisRateLimiter) Check(ctx context.Context, key string, rules []RateLimitRule) (RateLimitResult, error) {
	if len(rules) == 0 {
		return RateLimitResult{Allowed: true}, nil
	}

	nowSec := time.Now().Unix()
	args := []any{nowSec}
	for _, rule := range rules {
		args = append(args, rule.Limit, int64(rule.Window.Seconds()))
	}

	keyPrefix := r.prefix + "rl:api_key:" + key
	result, err := r.script.Run(ctx, r.client, []string{keyPrefix}, args...).Slice()
	if err != nil {
		return RateLimitResult{}, err
	}

	if len(result) < 2 {
		return RateLimitResult{}, errors.New("unexpected redis script result")
	}

	allowed, ok := result[0].(int64)
	if !ok || allowed == 0 {
		failedWindowSec, _ := result[1].(int64)
		resetAtMs, _ := result[2].(int64)
		var failedRule *RateLimitRule
		for _, rule := range rules {
			if int64(rule.Window.Seconds()) == failedWindowSec {
				failedRule = &rule
				break
			}
		}
		return RateLimitResult{
			Allowed:    false,
			FailedRule: failedRule,
			ResetAt:    time.UnixMilli(resetAtMs),
		}, nil
	}

	return RateLimitResult{Allowed: true}, nil
}

// Close closes the Redis connection.
func (r *RedisRateLimiter) Close() error {
	return r.client.Close()
}

// CompositeRateLimiter combines in-memory and Redis rate limiters with fallback.
type CompositeRateLimiter struct {
	redis    *RedisRateLimiter
	memory   *InMemoryRateLimiter
	useRedis atomic.Bool
}

// NewCompositeRateLimiter creates a new composite rate limiter.
// If Redis is configured (REDIS_URL env var), it will be used with in-memory fallback.
func NewCompositeRateLimiter(ctx context.Context) (*CompositeRateLimiter, error) {
	redisURL := os.Getenv("REDIS_URL")
	redisPrefix := os.Getenv("REDIS_KEY_PREFIX")
	if redisPrefix == "" {
		redisPrefix = "omniroute:"
	}

	var redisLimiter *RedisRateLimiter
	if redisURL != "" {
		rl, err := NewRedisRateLimiter(ctx, redisURL, redisPrefix)
		if err != nil {
			// Log warning but continue with in-memory only
			fmt.Fprintf(os.Stderr, "[RATE_LIMITER] Redis unavailable, using in-memory only: %v\n", err)
		} else {
			redisLimiter = rl
		}
	}

	memoryLimiter := NewInMemoryRateLimiter(1000, 100) // Default rate/burst

	composite := &CompositeRateLimiter{
		redis:  redisLimiter,
		memory: memoryLimiter,
	}
	if redisLimiter != nil {
		composite.useRedis.Store(true)
	}
	return composite, nil
}

// Check checks if the request is allowed under the rate limit rules.
func (c *CompositeRateLimiter) Check(ctx context.Context, key string, rules []RateLimitRule) (RateLimitResult, error) {
	if c.useRedis.Load() && c.redis != nil {
		result, err := c.redis.Check(ctx, key, rules)
		if err == nil {
			return result, nil
		}
		// Redis error - fall back to in-memory
		fmt.Fprintf(os.Stderr, "[RATE_LIMITER] Redis check failed, falling back to in-memory: %v\n", err)
		c.useRedis.Store(false)
	}
	return c.memory.Check(ctx, key, rules)
}

// Close closes both rate limiters.
func (c *CompositeRateLimiter) Close() error {
	var errs []error
	if c.redis != nil {
		if err := c.redis.Close(); err != nil {
			errs = append(errs, err)
		}
	}
	if err := c.memory.Close(); err != nil {
		errs = append(errs, err)
	}
	return errors.Join(errs...)
}

type semaphoreWaiter struct {
	ch        chan struct{}
	granted   bool
	cancelled bool
}

// Semaphore implements a concurrency semaphore with FIFO queue.
type Semaphore struct {
	mu               sync.Mutex
	maxConcurrency   int
	current          int
	queue            []*semaphoreWaiter
	rateLimitedUntil time.Time
	cooldownTimer    *time.Timer
	cooldownGen      uint64
	closed           bool
}

// NewSemaphore creates a new semaphore with the given max concurrency.
func NewSemaphore(maxConcurrency int) *Semaphore {
	return &Semaphore{
		maxConcurrency: maxConcurrency,
	}
}

// Acquire acquires a semaphore slot, blocking until available or context cancelled.
func (s *Semaphore) Acquire(ctx context.Context) (release func(), err error) {
	s.mu.Lock()

	// Check if rate limited
	if !s.rateLimitedUntil.IsZero() && time.Now().Before(s.rateLimitedUntil) {
		s.mu.Unlock()
		return nil, errors.New("semaphore: rate limited")
	}
	if !s.rateLimitedUntil.IsZero() && !time.Now().Before(s.rateLimitedUntil) {
		s.rateLimitedUntil = time.Time{}
	}

	makeRelease := func() func() {
		var once sync.Once
		return func() {
			once.Do(func() {
				s.mu.Lock()
				s.current--
				s.drainQueue()
				s.mu.Unlock()
			})
		}
	}

	// Fast path: slot available (only when no live waiter is ahead)
	s.trimCancelledHeadLocked()
	if len(s.queue) == 0 && s.current < s.maxConcurrency {
		s.current++
		s.mu.Unlock()
		return makeRelease(), nil
	}

	// Slow path: wait in queue
	if len(s.queue) >= 1000 {
		s.compactCancelledLocked()
		if len(s.queue) >= 1000 {
			s.mu.Unlock()
			return nil, errors.New("semaphore: queue full")
		}
	}

	w := &semaphoreWaiter{ch: make(chan struct{})}
	s.queue = append(s.queue, w)
	s.mu.Unlock()

	select {
	case <-w.ch:
		return makeRelease(), nil
	case <-ctx.Done():
		s.mu.Lock()
		if w.granted {
			s.current--
			s.drainQueue()
			s.mu.Unlock()
			return nil, ctx.Err()
		}
		w.cancelled = true
		s.drainQueue()
		s.mu.Unlock()
		return nil, ctx.Err()
	}
}

// MarkRateLimited marks the semaphore as rate limited for the given duration.
func (s *Semaphore) MarkRateLimited(duration time.Duration) {
	s.mu.Lock()
	defer s.mu.Unlock()

	if s.closed {
		return
	}

	newUntil := time.Now().Add(duration)
	if s.rateLimitedUntil.IsZero() || newUntil.After(s.rateLimitedUntil) {
		s.rateLimitedUntil = newUntil
	}

	s.cooldownGen++
	gen := s.cooldownGen
	if s.cooldownTimer != nil {
		s.cooldownTimer.Stop()
	}
	s.cooldownTimer = time.AfterFunc(duration, func() {
		s.mu.Lock()
		defer s.mu.Unlock()
		if s.closed || s.cooldownGen != gen {
			return
		}
		s.cooldownTimer = nil
		if !s.rateLimitedUntil.IsZero() && !time.Now().Before(s.rateLimitedUntil) {
			s.rateLimitedUntil = time.Time{}
			s.drainQueue()
		}
	})
}

// Stop stops any active cooldown timer on the semaphore.
func (s *Semaphore) Stop() {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.closed = true
	s.cooldownGen++
	if s.cooldownTimer != nil {
		s.cooldownTimer.Stop()
		s.cooldownTimer = nil
	}
}

// Close stops any active cooldown timer and releases semaphore resources.
func (s *Semaphore) Close() error {
	s.Stop()
	return nil
}

func (s *Semaphore) trimCancelledHeadLocked() {
	for len(s.queue) > 0 && s.queue[0].cancelled {
		s.queue[0] = nil
		s.queue = s.queue[1:]
	}
	if len(s.queue) == 0 {
		s.queue = nil
	}
}

func (s *Semaphore) compactCancelledLocked() {
	n := 0
	for _, w := range s.queue {
		if !w.cancelled {
			s.queue[n] = w
			n++
		}
	}
	for i := n; i < len(s.queue); i++ {
		s.queue[i] = nil
	}
	s.queue = s.queue[:n]
	if len(s.queue) == 0 {
		s.queue = nil
	}
}

// drainQueue drains the queue when slots become available. Must be called with s.mu held.
func (s *Semaphore) drainQueue() {
	s.trimCancelledHeadLocked()
	if !s.rateLimitedUntil.IsZero() && !time.Now().Before(s.rateLimitedUntil) {
		s.rateLimitedUntil = time.Time{}
	}
	for len(s.queue) > 0 && s.current < s.maxConcurrency && s.rateLimitedUntil.IsZero() {
		w := s.queue[0]
		s.queue[0] = nil
		s.queue = s.queue[1:]
		if w.cancelled {
			continue
		}
		w.granted = true
		s.current++
		close(w.ch)
	}
	if len(s.queue) == 0 {
		s.queue = nil
	}
}

// Stats returns semaphore statistics.
func (s *Semaphore) Stats() (running, queued, max int) {
	s.mu.Lock()
	defer s.mu.Unlock()
	activeQueued := 0
	for _, w := range s.queue {
		if !w.cancelled {
			activeQueued++
		}
	}
	return s.current, activeQueued, s.maxConcurrency
}

// SetMaxConcurrency updates the maximum concurrency.
func (s *Semaphore) SetMaxConcurrency(max int) {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.maxConcurrency = max
	s.drainQueue()
}

// SemaphoreManager manages semaphores per model.
type SemaphoreManager struct {
	mu         sync.RWMutex
	semaphores map[string]*Semaphore
	defaultMax int
}

// NewSemaphoreManager creates a new semaphore manager.
func NewSemaphoreManager(defaultMax int) *SemaphoreManager {
	return &SemaphoreManager{
		semaphores: make(map[string]*Semaphore),
		defaultMax: defaultMax,
	}
}

// GetSemaphore gets or creates a semaphore for the given model.
func (m *SemaphoreManager) GetSemaphore(model string, maxConcurrency int) *Semaphore {
	m.mu.Lock()
	defer m.mu.Unlock()

	if maxConcurrency <= 0 {
		maxConcurrency = m.defaultMax
	}

	if sem, ok := m.semaphores[model]; ok {
		sem.SetMaxConcurrency(maxConcurrency)
		return sem
	}

	sem := NewSemaphore(maxConcurrency)
	m.semaphores[model] = sem
	return sem
}

// MarkRateLimited marks a model as rate limited.
func (m *SemaphoreManager) MarkRateLimited(model string, duration time.Duration) {
	m.mu.RLock()
	sem, ok := m.semaphores[model]
	m.mu.RUnlock()

	if ok {
		sem.MarkRateLimited(duration)
	}
}

// GetStats returns stats for all semaphores.
func (m *SemaphoreManager) GetStats() map[string][3]int {
	m.mu.RLock()
	defer m.mu.RUnlock()

	stats := make(map[string][3]int)
	for model, sem := range m.semaphores {
		running, queued, max := sem.Stats()
		stats[model] = [3]int{running, queued, max}
	}
	return stats
}

// ResetAll resets all semaphores (for testing).
func (m *SemaphoreManager) ResetAll() {
	m.mu.Lock()
	sems := make([]*Semaphore, 0, len(m.semaphores))
	for _, sem := range m.semaphores {
		sems = append(sems, sem)
	}
	m.semaphores = make(map[string]*Semaphore)
	m.mu.Unlock()

	for _, sem := range sems {
		sem.Stop()
	}
}

// Close stops all managed semaphores and clears the manager.
func (m *SemaphoreManager) Close() error {
	m.ResetAll()
	return nil
}

// DefaultSemaphoreManager is the global semaphore manager instance.
var DefaultSemaphoreManager = NewSemaphoreManager(3)

// ParseRateLimitRules parses rate limit rules from environment variables.
// Format: "limit1:window1s,limit2:window2s" (e.g., "60:60s,1000:3600s")
func ParseRateLimitRules(s string) ([]RateLimitRule, error) {
	if s == "" {
		return nil, nil
	}

	var rules []RateLimitRule
	for part := range strings.SplitSeq(s, ",") {
		if part == "" {
			continue
		}
		limitStr, windowStr, ok := strings.Cut(part, ":")
		if !ok {
			return nil, fmt.Errorf("invalid rate limit rule: %s", part)
		}
		limit, err := strconv.Atoi(limitStr)
		if err != nil {
			return nil, fmt.Errorf("invalid limit in rule %s: %w", part, err)
		}
		window, err := time.ParseDuration(windowStr)
		if err != nil {
			return nil, fmt.Errorf("invalid window in rule %s: %w", part, err)
		}
		rules = append(rules, RateLimitRule{Limit: limit, Window: window})
	}
	return rules, nil
}

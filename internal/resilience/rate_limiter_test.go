package resilience

import (
	"bufio"
	"context"
	"fmt"
	"io"
	"net"
	"os"
	"strconv"
	"strings"
	"sync"
	"sync/atomic"
	"testing"
	"time"

	"go.uber.org/goleak"
	"golang.org/x/sync/errgroup"
)

func TestInMemoryRateLimiter_Basic(t *testing.T) {
	defer goleak.VerifyNone(t)

	rl := NewInMemoryRateLimiter(10, 10) // 10 req/s, burst 10
	defer rl.Close()

	ctx := t.Context()
	rules := []RateLimitRule{{Limit: 5, Window: time.Second}}

	// First 5 requests should be allowed
	for i := range 5 {
		result, err := rl.Check(ctx, "key1", rules)
		if err != nil {
			t.Fatalf("Check error: %v", err)
		}
		if !result.Allowed {
			t.Errorf("Request %d should be allowed", i+1)
		}
	}

	// 6th request should be denied
	result, err := rl.Check(ctx, "key1", rules)
	if err != nil {
		t.Fatalf("Check error: %v", err)
	}
	if result.Allowed {
		t.Error("6th request should be denied")
	}
	if result.FailedRule == nil || result.FailedRule.Limit != 5 {
		t.Errorf("FailedRule should be set: %+v", result.FailedRule)
	}
	if result.ResetAt.IsZero() {
		t.Error("ResetAt should be set")
	}
}

func TestInMemoryRateLimiter_DifferentKeys(t *testing.T) {
	defer goleak.VerifyNone(t)

	rl := NewInMemoryRateLimiter(10, 10)
	defer rl.Close()

	ctx := t.Context()
	rules := []RateLimitRule{{Limit: 2, Window: time.Second}}

	// Key1: 2 requests allowed
	result, _ := rl.Check(ctx, "key1", rules)
	if !result.Allowed {
		t.Error("key1 request 1 should be allowed")
	}
	result, _ = rl.Check(ctx, "key1", rules)
	if !result.Allowed {
		t.Error("key1 request 2 should be allowed")
	}
	result, _ = rl.Check(ctx, "key1", rules)
	if result.Allowed {
		t.Error("key1 request 3 should be denied")
	}

	// Key2: should have its own limit
	result, _ = rl.Check(ctx, "key2", rules)
	if !result.Allowed {
		t.Error("key2 request 1 should be allowed")
	}
	result, _ = rl.Check(ctx, "key2", rules)
	if !result.Allowed {
		t.Error("key2 request 2 should be allowed")
	}
	result, _ = rl.Check(ctx, "key2", rules)
	if result.Allowed {
		t.Error("key2 request 3 should be denied")
	}
}

func TestInMemoryRateLimiter_MultipleRules(t *testing.T) {
	defer goleak.VerifyNone(t)

	rl := NewInMemoryRateLimiter(100, 100)
	defer rl.Close()

	ctx := t.Context()
	// 5 req/s and 10 req/10s
	rules := []RateLimitRule{
		{Limit: 5, Window: time.Second},
		{Limit: 10, Window: 10 * time.Second},
	}

	// First 5 requests allowed (limited by 5/s rule)
	for i := range 5 {
		result, _ := rl.Check(ctx, "key1", rules)
		if !result.Allowed {
			t.Errorf("Request %d should be allowed", i+1)
		}
	}

	// 6th request denied by 5/s rule
	result, _ := rl.Check(ctx, "key1", rules)
	if result.Allowed {
		t.Error("6th request should be denied by 5/s rule")
	}
	if result.FailedRule == nil || result.FailedRule.Window != time.Second {
		t.Errorf("Failed rule should be the 5/s rule: %+v", result.FailedRule)
	}
}

func TestInMemoryRateLimiter_WindowReset(t *testing.T) {
	defer goleak.VerifyNone(t)

	rl := NewInMemoryRateLimiter(10, 10)
	defer rl.Close()

	ctx := t.Context()
	rules := []RateLimitRule{{Limit: 2, Window: 100 * time.Millisecond}}

	// Use up the limit
	rl.Check(ctx, "key1", rules)
	rl.Check(ctx, "key1", rules)
	result, _ := rl.Check(ctx, "key1", rules)
	if result.Allowed {
		t.Error("3rd request should be denied")
	}

	// Wait for window to reset
	time.Sleep(150 * time.Millisecond)

	// Should be allowed again
	result, _ = rl.Check(ctx, "key1", rules)
	if !result.Allowed {
		t.Error("Request after window reset should be allowed")
	}
}

func TestInMemoryRateLimiter_Concurrent(t *testing.T) {
	defer goleak.VerifyNone(t)

	rl := NewInMemoryRateLimiter(1000, 1000)
	defer rl.Close()

	ctx := t.Context()
	rules := []RateLimitRule{{Limit: 100, Window: time.Second}}

	var wg sync.WaitGroup
	allowed := 0
	denied := 0
	var mu sync.Mutex

	for range 10 {
		wg.Go(func() {
			for range 20 {
				result, _ := rl.Check(ctx, "concurrent-key", rules)
				mu.Lock()
				if result.Allowed {
					allowed++
				} else {
					denied++
				}
				mu.Unlock()
			}
		})
	}

	wg.Wait()

	// Should have exactly 100 allowed (the limit)
	if allowed != 100 {
		t.Errorf("Expected 100 allowed, got %d (denied: %d)", allowed, denied)
	}
}

func TestInMemoryRateLimiter_EmptyRules(t *testing.T) {
	defer goleak.VerifyNone(t)

	rl := NewInMemoryRateLimiter(10, 10)
	defer rl.Close()

	ctx := t.Context()
	result, err := rl.Check(ctx, "key1", nil)
	if err != nil {
		t.Fatalf("Check error: %v", err)
	}
	if !result.Allowed {
		t.Error("Empty rules should allow all requests")
	}
}

func TestCompositeRateLimiter_InMemoryOnly(t *testing.T) {
	defer goleak.VerifyNone(t)

	ctx := t.Context()
	// No REDIS_URL set, should use in-memory only
	rl, err := NewCompositeRateLimiter(ctx)
	if err != nil {
		t.Fatalf("NewCompositeRateLimiter error: %v", err)
	}
	defer rl.Close()

	rules := []RateLimitRule{{Limit: 3, Window: time.Second}}

	for i := range 3 {
		result, err := rl.Check(ctx, "composite-key", rules)
		if err != nil {
			t.Fatalf("Check error: %v", err)
		}
		if !result.Allowed {
			t.Errorf("Request %d should be allowed", i+1)
		}
	}

	result, err := rl.Check(ctx, "composite-key", rules)
	if err != nil {
		t.Fatalf("Check error: %v", err)
	}
	if result.Allowed {
		t.Error("4th request should be denied")
	}
}

func TestSemaphore_Basic(t *testing.T) {
	defer goleak.VerifyNone(t)

	sem := NewSemaphore(3)
	defer sem.Close()
	ctx := t.Context()

	// Acquire 3 slots
	releases := make([]func(), 3)
	for i := range 3 {
		release, err := sem.Acquire(ctx)
		if err != nil {
			t.Fatalf("Acquire %d error: %v", i, err)
		}
		releases[i] = release
	}

	// 4th should queue (queue has capacity 1000)
	done := make(chan error, 1)
	go func() {
		release, err := sem.Acquire(ctx)
		done <- err
		if err == nil {
			release()
		}
	}()

	// Give it a moment to queue
	time.Sleep(10 * time.Millisecond)

	// Release one
	releases[0]()

	// The queued acquire should now succeed
	select {
	case err := <-done:
		if err != nil {
			t.Errorf("Queued acquire should succeed after release: %v", err)
		}
	case <-time.After(time.Second):
		t.Error("Queued acquire did not complete")
	}
}

func TestSemaphore_ContextCancellation(t *testing.T) {
	defer goleak.VerifyNone(t)

	sem := NewSemaphore(1)
	defer sem.Close()
	ctx, cancel := context.WithCancel(t.Context())

	// Acquire the only slot
	release, err := sem.Acquire(ctx)
	if err != nil {
		t.Fatalf("First acquire error: %v", err)
	}

	// Try to acquire second - will queue
	done := make(chan error, 1)
	go func() {
		_, err := sem.Acquire(ctx)
		done <- err
	}()

	// Cancel context
	cancel()

	// Wait for goroutine to finish
	select {
	case err := <-done:
		if err != context.Canceled {
			t.Errorf("Expected context.Canceled, got %v", err)
		}
	case <-time.After(time.Second):
		t.Error("Goroutine did not return after context cancellation")
	}

	release()
}

func TestSemaphore_CancelledQueuedWaiterDoesNotLeakPermit(t *testing.T) {
	defer goleak.VerifyNone(t)

	sem := NewSemaphore(1)
	defer sem.Close()
	rel1, err := sem.Acquire(t.Context())
	if err != nil {
		t.Fatalf("initial Acquire error: %v", err)
	}

	const waiters = 5
	waitCtx, cancelWaiters := context.WithCancel(t.Context())
	errs := make(chan error, waiters)
	var wg sync.WaitGroup
	for range waiters {
		wg.Go(func() {
			rel, aErr := sem.Acquire(waitCtx)
			if aErr == nil && rel != nil {
				rel()
			}
			errs <- aErr
		})
	}

	// Wait until all 5 waiters are queued
	deadline := time.Now().Add(2 * time.Second)
	for time.Now().Before(deadline) {
		_, queued, _ := sem.Stats()
		if queued == waiters {
			break
		}
		time.Sleep(time.Millisecond)
	}

	cancelWaiters()
	wg.Wait()
	close(errs)

	for wErr := range errs {
		if wErr != context.Canceled {
			t.Fatalf("expected context.Canceled, got %v", wErr)
		}
	}

	// Also test cancellation while rate-limited window is active
	sem.MarkRateLimited(30 * time.Millisecond)
	rel1()

	// Wait for rate limit cooldown to expire
	time.Sleep(50 * time.Millisecond)

	sem.mu.Lock()
	cur := sem.current
	sem.mu.Unlock()
	if cur != 0 {
		t.Fatalf("expected sem.current == 0 after releasing active holder and cancelling queued waiters, got %d", cur)
	}

	// Subsequent Acquire must succeed immediately without blocking
	immCtx, immCancel := context.WithTimeout(t.Context(), 200*time.Millisecond)
	defer immCancel()
	rel2, err := sem.Acquire(immCtx)
	if err != nil {
		t.Fatalf("subsequent Acquire failed (permit leaked?): %v", err)
	}
	rel2()

	running, queued, _ := sem.Stats()
	if running != 0 || queued != 0 {
		t.Fatalf("expected running=0, queued=0, got running=%d queued=%d", running, queued)
	}
}

func TestSemaphore_MarkRateLimited(t *testing.T) {
	defer goleak.VerifyNone(t)

	sem := NewSemaphore(3)
	defer sem.Close()
	ctx := t.Context()

	// Acquire all slots
	releases := make([]func(), 3)
	for i := range 3 {
		release, err := sem.Acquire(ctx)
		if err != nil {
			t.Fatalf("Acquire %d error: %v", i, err)
		}
		releases[i] = release
	}

	// Mark as rate limited
	sem.MarkRateLimited(100 * time.Millisecond)

	// New acquires should fail
	_, err := sem.Acquire(ctx)
	if err == nil {
		t.Error("Acquire should fail when rate limited")
	}

	// Wait for cooldown to expire
	time.Sleep(150 * time.Millisecond)

	// Release one slot
	releases[0]()

	// Should be able to acquire now
	release, err := sem.Acquire(ctx)
	if err != nil {
		t.Fatalf("Acquire after cooldown error: %v", err)
	}
	release()
}

func TestSemaphoreManager_Basic(t *testing.T) {
	defer goleak.VerifyNone(t)

	mgr := NewSemaphoreManager(2)
	defer mgr.Close()

	sem1 := mgr.GetSemaphore("model1", 3)
	_ = mgr.GetSemaphore("model2", 2)

	// Same model should return same semaphore
	sem1Again := mgr.GetSemaphore("model1", 5)
	if sem1 != sem1Again {
		t.Error("Same model should return same semaphore")
	}
	// But max concurrency should be updated
	if sem1Again.maxConcurrency != 5 {
		t.Errorf("Max concurrency should be updated to 5, got %d", sem1Again.maxConcurrency)
	}

	// Test stats
	stats := mgr.GetStats()
	if len(stats) != 2 {
		t.Errorf("Expected 2 models in stats, got %d", len(stats))
	}
}

func TestSemaphoreManager_MarkRateLimited(t *testing.T) {
	defer goleak.VerifyNone(t)

	mgr := NewSemaphoreManager(3)
	defer mgr.Close()
	ctx := t.Context()

	sem := mgr.GetSemaphore("model1", 3)

	// Acquire all slots
	for range 3 {
		release, _ := sem.Acquire(ctx)
		release()
	}

	// Mark rate limited via manager
	mgr.MarkRateLimited("model1", 50*time.Millisecond)

	// Should fail
	_, err := sem.Acquire(ctx)
	if err == nil {
		t.Error("Acquire should fail when rate limited via manager")
	}

	// Wait for cooldown
	time.Sleep(100 * time.Millisecond)

	// Should work now
	release, err := sem.Acquire(ctx)
	if err != nil {
		t.Fatalf("Acquire after cooldown error: %v", err)
	}
	release()
}

func TestSemaphoreManager_ResetAll(t *testing.T) {
	defer goleak.VerifyNone(t)

	mgr := NewSemaphoreManager(3)
	defer mgr.Close()
	ctx := t.Context()

	sem := mgr.GetSemaphore("model1", 3)
	release, _ := sem.Acquire(ctx)
	release()

	mgr.ResetAll()

	stats := mgr.GetStats()
	if len(stats) != 0 {
		t.Errorf("Expected 0 models after reset, got %d", len(stats))
	}
}

func TestParseRateLimitRules(t *testing.T) {
	tests := []struct {
		input    string
		expected []RateLimitRule
		wantErr  bool
	}{
		{"", nil, false},
		{"60:60s", []RateLimitRule{{Limit: 60, Window: 60 * time.Second}}, false},
		{"60:60s,1000:3600s", []RateLimitRule{{Limit: 60, Window: 60 * time.Second}, {Limit: 1000, Window: 3600 * time.Second}}, false},
		{"10:1s,20:2s,30:3s", []RateLimitRule{{Limit: 10, Window: time.Second}, {Limit: 20, Window: 2 * time.Second}, {Limit: 30, Window: 3 * time.Second}}, false},
		{"invalid", nil, true},
		{"10:", nil, true},
		{":10s", nil, true},
	}

	for _, tt := range tests {
		rules, err := ParseRateLimitRules(tt.input)
		if tt.wantErr {
			if err == nil {
				t.Errorf("ParseRateLimitRules(%q): expected error, got nil", tt.input)
			}
		} else {
			if err != nil {
				t.Errorf("ParseRateLimitRules(%q): unexpected error: %v", tt.input, err)
			}
			if len(rules) != len(tt.expected) {
				t.Errorf("ParseRateLimitRules(%q): expected %d rules, got %d", tt.input, len(tt.expected), len(rules))
			}
			for i, rule := range rules {
				if rule.Limit != tt.expected[i].Limit || rule.Window != tt.expected[i].Window {
					t.Errorf("ParseRateLimitRules(%q): rule %d mismatch: got %+v, want %+v", tt.input, i, rule, tt.expected[i])
				}
			}
		}
	}
}

type fakeRedisServer struct {
	addr     string
	listener net.Listener
	mu       sync.Mutex
	conns    map[net.Conn]struct{}
	counts   map[string]int64
	closed   bool
	wg       sync.WaitGroup
}

func startFakeRedisServer(t *testing.T) *fakeRedisServer {
	t.Helper()
	ln, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		t.Fatalf("net.Listen: %v", err)
	}
	s := &fakeRedisServer{
		addr:     ln.Addr().String(),
		listener: ln,
		conns:    make(map[net.Conn]struct{}),
		counts:   make(map[string]int64),
	}
	s.wg.Go(func() {
		for {
			conn, err := ln.Accept()
			if err != nil {
				return
			}
			s.mu.Lock()
			if s.closed {
				s.mu.Unlock()
				_ = conn.Close()
				return
			}
			s.conns[conn] = struct{}{}
			s.mu.Unlock()

			s.wg.Go(func() {
				s.serveConn(conn)
			})
		}
	})
	t.Cleanup(s.Close)
	return s
}

func (s *fakeRedisServer) Close() {
	s.mu.Lock()
	if s.closed {
		s.mu.Unlock()
		s.wg.Wait()
		return
	}
	s.closed = true
	_ = s.listener.Close()
	for c := range s.conns {
		_ = c.Close()
	}
	s.mu.Unlock()
	s.wg.Wait()
}

func readRESPCommand(r *bufio.Reader) ([]string, error) {
	line, err := r.ReadString('\n')
	if err != nil {
		return nil, err
	}
	line = strings.TrimSuffix(strings.TrimSuffix(line, "\n"), "\r")
	if !strings.HasPrefix(line, "*") {
		return strings.Fields(line), nil
	}
	n, err := strconv.Atoi(line[1:])
	if err != nil || n <= 0 {
		return nil, fmt.Errorf("invalid resp array count %q", line)
	}
	args := make([]string, 0, n)
	for range n {
		hdr, err := r.ReadString('\n')
		if err != nil {
			return nil, err
		}
		hdr = strings.TrimSuffix(strings.TrimSuffix(hdr, "\n"), "\r")
		if !strings.HasPrefix(hdr, "$") {
			return nil, fmt.Errorf("expected bulk string, got %q", hdr)
		}
		sz, err := strconv.Atoi(hdr[1:])
		if err != nil || sz < 0 {
			return nil, fmt.Errorf("invalid bulk size %q", hdr)
		}
		buf := make([]byte, sz+2)
		if _, err := io.ReadFull(r, buf); err != nil {
			return nil, err
		}
		args = append(args, string(buf[:sz]))
	}
	return args, nil
}

func (s *fakeRedisServer) serveConn(conn net.Conn) {
	defer func() {
		s.mu.Lock()
		delete(s.conns, conn)
		s.mu.Unlock()
		_ = conn.Close()
	}()

	r := bufio.NewReader(conn)
	for {
		args, err := readRESPCommand(r)
		if err != nil {
			return
		}
		if len(args) == 0 {
			continue
		}
		cmd := strings.ToUpper(args[0])
		var resp string
		switch cmd {
		case "HELLO":
			resp = "-ERR unknown command 'HELLO'\r\n"
		case "CLIENT", "AUTH", "SELECT":
			resp = "+OK\r\n"
		case "PING":
			resp = "+PONG\r\n"
		case "EVALSHA":
			resp = "-NOSCRIPT No matching script. Please use EVAL.\r\n"
		case "EVAL":
			// EVAL <script> <numkeys> <key> <now> <limit1> <window1> ...
			if len(args) >= 7 {
				keyPrefix := args[3]
				limit, _ := strconv.ParseInt(args[5], 10, 64)
				windowSec, _ := strconv.ParseInt(args[6], 10, 64)
				s.mu.Lock()
				s.counts[keyPrefix]++
				count := s.counts[keyPrefix]
				s.mu.Unlock()
				if count > limit {
					resetMs := (time.Now().Unix() + windowSec) * 1000
					resp = fmt.Sprintf("*3\r\n:0\r\n:%d\r\n:%d\r\n", windowSec, resetMs)
				} else {
					resp = "*2\r\n:1\r\n:0\r\n"
				}
			} else {
				resp = "*2\r\n:1\r\n:0\r\n"
			}
		default:
			resp = "-ERR unsupported command\r\n"
		}
		if _, err := io.WriteString(conn, resp); err != nil {
			return
		}
	}
}

// TestRedisRateLimiter_Integration tests RedisRateLimiter against REDIS_ADDR if configured,
// or an in-process loopback RESP2 server otherwise.
func TestRedisRateLimiter_Integration(t *testing.T) {
	defer goleak.VerifyNone(t)

	ctx := t.Context()
	redisAddr := os.Getenv("REDIS_ADDR")
	if redisAddr == "" {
		srv := startFakeRedisServer(t)
		defer srv.Close()
		redisAddr = srv.addr
	}

	rl, err := NewRedisRateLimiter(ctx, redisAddr, "test:")
	if err != nil {
		t.Fatalf("NewRedisRateLimiter error: %v", err)
	}
	defer rl.Close()

	rules := []RateLimitRule{{Limit: 5, Window: time.Second}}

	for i := range 5 {
		result, err := rl.Check(ctx, "redis-key", rules)
		if err != nil {
			t.Fatalf("Check error: %v", err)
		}
		if !result.Allowed {
			t.Errorf("Request %d should be allowed", i+1)
		}
	}

	result, err := rl.Check(ctx, "redis-key", rules)
	if err != nil {
		t.Fatalf("Check error: %v", err)
	}
	if result.Allowed {
		t.Error("6th request should be denied")
	}
}

func TestCompositeRateLimiter_Fallback(t *testing.T) {
	t.Run("unreachable loopback falls back to in-memory without goroutine leaks", func(t *testing.T) {
		defer goleak.VerifyNone(t)

		ln, err := net.Listen("tcp", "127.0.0.1:0")
		if err != nil {
			t.Fatalf("net.Listen: %v", err)
		}
		closedAddr := ln.Addr().String()
		_ = ln.Close()

		t.Setenv("REDIS_URL", closedAddr)
		rl, err := NewCompositeRateLimiter(t.Context())
		if err != nil {
			t.Fatalf("NewCompositeRateLimiter error: %v", err)
		}
		defer rl.Close()

		if rl.useRedis.Load() {
			t.Fatal("expected useRedis=false when loopback Redis port is closed")
		}

		rules := []RateLimitRule{{Limit: 2, Window: time.Second}}
		for i := range 2 {
			res, err := rl.Check(t.Context(), "fallback-key", rules)
			if err != nil || !res.Allowed {
				t.Fatalf("request %d = (%+v, %v), want allowed", i+1, res, err)
			}
		}
		res, err := rl.Check(t.Context(), "fallback-key", rules)
		if err != nil || res.Allowed {
			t.Fatalf("3rd request = (%+v, %v), want denied", res, err)
		}
	})

	t.Run("runtime redis failure falls back to in-memory", func(t *testing.T) {
		defer goleak.VerifyNone(t)

		srv := startFakeRedisServer(t)
		t.Setenv("REDIS_URL", srv.addr)

		rl, err := NewCompositeRateLimiter(t.Context())
		if err != nil {
			t.Fatalf("NewCompositeRateLimiter error: %v", err)
		}
		defer rl.Close()

		if !rl.useRedis.Load() {
			t.Fatal("expected useRedis=true when fake Redis server is reachable")
		}

		rules := []RateLimitRule{{Limit: 2, Window: time.Second}}
		res, err := rl.Check(t.Context(), "runtime-fallback", rules)
		if err != nil || !res.Allowed {
			t.Fatalf("initial Redis Check = (%+v, %v), want allowed", res, err)
		}

		// Shut down Redis mid-flight to trigger runtime fallback on next Check.
		srv.Close()
		res, err = rl.Check(t.Context(), "runtime-fallback", rules)
		if err != nil || !res.Allowed {
			t.Fatalf("fallback Check after Redis shutdown = (%+v, %v), want allowed via in-memory", res, err)
		}
		if rl.useRedis.Load() {
			t.Fatal("expected useRedis=false after Redis check failed")
		}
	})
}

func TestRateLimiter_ConcurrentStress(t *testing.T) {
	defer goleak.VerifyNone(t)

	// Use bucket size equal to limit to prevent bursts
	rl := NewInMemoryRateLimiter(1000, 1000)
	defer rl.Close()

	ctx := t.Context()
	rules := []RateLimitRule{{Limit: 1000, Window: time.Second}}

	var g errgroup.Group
	allowed := int64(0)
	denied := int64(0)

	for range 50 {
		g.Go(func() error {
			for range 50 {
				result, err := rl.Check(ctx, "stress-key", rules)
				if err != nil {
					return err
				}
				if result.Allowed {
					atomic.AddInt64(&allowed, 1)
				} else {
					atomic.AddInt64(&denied, 1)
				}
			}
			return nil
		})
	}

	if err := g.Wait(); err != nil {
		t.Fatalf("Stress test error: %v", err)
	}

	// Token bucket refills over time during test execution, so more than 1000 may be allowed
	// Allow wide tolerance since test runs concurrently and bucket refills
	if allowed < 800 || allowed > 1200 {
		t.Errorf("Expected ~1000 allowed, got %d (denied: %d)", allowed, denied)
	}
}

func TestInMemoryRateLimiter_FixedWindowAtomicMultiRuleAndCleanup(t *testing.T) {
	defer goleak.VerifyNone(t)
	ctx := t.Context()

	t.Run("later rule rejection does not consume earlier rule counter", func(t *testing.T) {
		currentTime := time.Date(2026, 1, 1, 0, 0, 10, 0, time.UTC)
		rl := NewInMemoryRateLimiter(10, 10)
		rl.now = func() time.Time { return currentTime }
		defer rl.Close()
		rules := []RateLimitRule{
			{Limit: 2, Window: time.Minute},
			{Limit: 1, Window: time.Second},
		}
		// Request 1 passes both rules.
		r1, err := rl.Check(ctx, "k-atomic", rules)
		if err != nil || !r1.Allowed {
			t.Fatalf("req 1 should pass: %+v err=%v", r1, err)
		}
		// Request 2 fails the 1/s rule and must NOT consume the 2/min bucket.
		r2, err := rl.Check(ctx, "k-atomic", rules)
		if err != nil || r2.Allowed || r2.FailedRule == nil || r2.FailedRule.Window != time.Second {
			t.Fatalf("req 2 should fail 1s rule: %+v err=%v", r2, err)
		}
		// Advance past the 1s boundary while keeping the minute window unchanged.
		currentTime = currentTime.Add(1100 * time.Millisecond)
		r3, err := rl.Check(ctx, "k-atomic", rules)
		if err != nil || !r3.Allowed {
			t.Fatalf("req 3 should pass after 1s window resets: %+v err=%v", r3, err)
		}
		// Request 4 now hits the 2/min limit.
		r4, err := rl.Check(ctx, "k-atomic", rules)
		if err != nil || r4.Allowed || r4.FailedRule == nil || r4.FailedRule.Window != time.Minute {
			t.Fatalf("req 4 should fail 1m rule: %+v err=%v", r4, err)
		}
	})

	t.Run("lazyCleanup keeps active buckets and deletes expired ones", func(t *testing.T) {
		rl := NewInMemoryRateLimiter(10, 10)
		defer rl.Close()
		now := time.Date(2026, 12, 27, 12, 0, 0, 0, time.UTC)
		rl.now = func() time.Time { return now }
		for i := range 10001 {
			rl.buckets[fmt.Sprintf("expired-%d", i)] = &fixedWindowCounter{count: 1, expiresAt: now.Add(-time.Second)}
		}
		rl.buckets["active"] = &fixedWindowCounter{count: 5, expiresAt: now.Add(time.Minute)}
		rl.lazyCleanup(now)
		if _, ok := rl.buckets["active"]; !ok {
			t.Fatal("lazyCleanup deleted an active bucket")
		}
		if len(rl.buckets) != 1 {
			t.Fatalf("expected only active bucket left, got %d", len(rl.buckets))
		}
	})

	t.Run("lazyCleanup skips rescans until earliest active expiration", func(t *testing.T) {
		rl := NewInMemoryRateLimiter(10, 10)
		defer rl.Close()
		now := time.Date(2026, 12, 27, 12, 0, 0, 0, time.UTC)
		rl.now = func() time.Time { return now }
		earliest := now.Add(30 * time.Second)
		for i := range cleanupBucketThreshold + 1 {
			rl.buckets[fmt.Sprintf("active-%d", i)] = &fixedWindowCounter{count: 1, expiresAt: now.Add(time.Minute)}
		}
		rl.buckets["earliest"] = &fixedWindowCounter{count: 1, expiresAt: earliest}

		// Initial sweep computes nextCleanupAt = earliest.
		rl.lazyCleanup(now)
		if !rl.nextCleanupAt.Equal(earliest) {
			t.Fatalf("nextCleanupAt = %v, want %v", rl.nextCleanupAt, earliest)
		}

		// Before earliest, an already-expired entry added directly must NOT trigger a scan.
		rl.buckets["probe-expired"] = &fixedWindowCounter{count: 1, expiresAt: now.Add(-time.Second)}
		rl.lazyCleanup(now.Add(5 * time.Second))
		if _, ok := rl.buckets["probe-expired"]; !ok {
			t.Fatal("lazyCleanup performed an unexpected full-map scan before nextCleanupAt")
		}

		// Rejected Check before nextCleanupAt also skips full-map scan.
		rl.mu.Lock()
		rejectRules := []RateLimitRule{{Limit: 1, Window: time.Minute}}
		winMs := rejectRules[0].Window.Milliseconds()
		winIdx := now.UnixMilli() / winMs
		rl.buckets[fmt.Sprintf("k-rej:%d:%d", winMs, winIdx)] = &fixedWindowCounter{count: 1, expiresAt: now.Add(time.Minute)}
		rl.mu.Unlock()
		res, err := rl.Check(ctx, "k-rej", rejectRules)
		if err != nil || res.Allowed {
			t.Fatalf("expected rejected check, got res=%+v err=%v", res, err)
		}
		if _, ok := rl.buckets["probe-expired"]; !ok {
			t.Fatal("rejected Check performed an unexpected full-map scan before nextCleanupAt")
		}

		// Once nextCleanupAt is reached, expired entries are evicted and active ones kept.
		rl.lazyCleanup(earliest)
		if _, ok := rl.buckets["probe-expired"]; ok {
			t.Fatal("expected expired entry deleted once nextCleanupAt was reached")
		}
		if _, ok := rl.buckets["earliest"]; ok {
			t.Fatal("expected earliest bucket deleted at expiration")
		}
		if _, ok := rl.buckets["active-0"]; !ok {
			t.Fatal("expected active bucket preserved")
		}
	})

	t.Run("NewRedisRateLimiter rejects malformed REDIS_URL with parse error", func(t *testing.T) {
		_, err := NewRedisRateLimiter(ctx, "redis://[::1", "test:")
		if err == nil || !strings.Contains(err.Error(), "invalid REDIS_URL") {
			t.Fatalf("expected invalid REDIS_URL error, got %v", err)
		}
	})
}

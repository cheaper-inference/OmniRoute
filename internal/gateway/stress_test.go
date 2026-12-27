package gateway

import (
	"bufio"
	"bytes"
	"context"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
	"runtime"
	"strings"
	"sync"
	"sync/atomic"
	"testing"
	"time"

	"go.uber.org/goleak"

	"omniroute/internal/store"
)

func newStressGatewayServer(t *testing.T, upstreamURL string, withWriter bool) (*Gateway, *store.DB, *store.GatewayUsageWriter, *httptest.Server) {
	t.Helper()
	db, _ := openGatewayTestDB(t)
	addCallLogsTTFTColumnForTest(t, db)
	insertNodeWithBaseURL(t, db, "node-stress", "openai-compatible", "nst", "chat", upstreamURL+"/v1", "conn-stress", "sk-stress", 1)

	var writer *store.GatewayUsageWriter
	if withWriter {
		writer = store.NewGatewayUsageWriter(db, store.WithQueueSize(1024), store.WithFlushSize(64), store.WithFlushInterval(50*time.Millisecond))
	}

	gw := NewGateway(GatewayDeps{
		DB:                   db,
		Store:                store.NewGatewayStore(db),
		UsageWriter:          writer,
		DisableFallbackProxy: true,
		OwnsRateLimiter:      true,
	})
	gwSrv := httptest.NewServer(NewRouter(gw))
	return gw, db, writer, gwSrv
}

func TestStress_ConcurrentChatCompletionsJSON_C50(t *testing.T) {
	defer goleak.VerifyNone(t)
	t.Setenv("RATE_LIMIT_AUTO_ENABLE", "false")

	upstream := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		_ = json.NewEncoder(w).Encode(map[string]any{
			"id":      "cmpl-stress-json",
			"object":  "chat.completion",
			"model":   "gpt-4o",
			"choices": []any{map[string]any{"index": 0, "message": map[string]any{"role": "assistant", "content": "ok"}, "finish_reason": "stop"}},
			"usage":   map[string]any{"prompt_tokens": 5, "completion_tokens": 2, "total_tokens": 7},
		})
	}))
	defer upstream.Close()

	gw, db, writer, gwSrv := newStressGatewayServer(t, upstream.URL, true)
	defer db.Close()
	defer gwSrv.Close()
	defer gw.Close()
	defer writer.Close()

	client := &http.Client{
		Timeout: 15 * time.Second,
		Transport: &http.Transport{
			MaxIdleConns:        100,
			MaxIdleConnsPerHost: 100,
		},
	}
	defer client.CloseIdleConnections()

	const (
		concurrency   = 50
		totalRequests = 200
	)
	var nextIdx atomic.Int32
	var errCount atomic.Int32
	var wg sync.WaitGroup

	for range concurrency {
		wg.Go(func() {
			for {
				idx := int(nextIdx.Add(1)) - 1
				if idx >= totalRequests {
					return
				}
				payload := fmt.Sprintf(`{"model":"nst/gpt-4o","temperature":0.7,"messages":[{"role":"user","content":"stress-json-%d"}]}`, idx)
				req, err := http.NewRequestWithContext(t.Context(), http.MethodPost, gwSrv.URL+"/api/v1/chat/completions", strings.NewReader(payload))
				if err != nil {
					errCount.Add(1)
					continue
				}
				req.Header.Set("Content-Type", "application/json")
				resp, err := client.Do(req)
				if err != nil {
					errCount.Add(1)
					continue
				}
				body, readErr := io.ReadAll(resp.Body)
				_ = resp.Body.Close()
				if readErr != nil || resp.StatusCode != http.StatusOK || !bytes.Contains(body, []byte(`"ok"`)) {
					errCount.Add(1)
				}
			}
		})
	}
	wg.Wait()

	if got := errCount.Load(); got != 0 {
		t.Fatalf("C=%d JSON stress had %d errors across %d requests, want 0", concurrency, got, totalRequests)
	}
	if err := writer.Flush(t.Context()); err != nil {
		t.Fatalf("writer.Flush: %v", err)
	}
	var count int
	if err := db.QueryRowContext(t.Context(), "SELECT COUNT(*) FROM usage_history").Scan(&count); err != nil {
		t.Fatalf("count usage_history: %v", err)
	}
	if count != totalRequests {
		t.Fatalf("usage_history count = %d, want %d", count, totalRequests)
	}
	t.Logf("chat_completions_json C=%d N=%d errors=0 usage_rows=%d", concurrency, totalRequests, count)
}

func TestStress_ConcurrentChatCompletionsSSE_C50(t *testing.T) {
	defer goleak.VerifyNone(t)
	t.Setenv("RATE_LIMIT_AUTO_ENABLE", "false")

	upstream := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "text/event-stream")
		w.WriteHeader(http.StatusOK)
		flusher, _ := w.(http.Flusher)
		for i := range 3 {
			_, _ = fmt.Fprintf(w, "data: {\"id\":\"cmpl-s\",\"object\":\"chat.completion.chunk\",\"model\":\"gpt-4o\",\"choices\":[{\"index\":0,\"delta\":{\"content\":\"tok-%d\"},\"finish_reason\":null}]}\n\n", i)
			if flusher != nil {
				flusher.Flush()
			}
		}
		_, _ = io.WriteString(w, "data: [DONE]\n\n")
		if flusher != nil {
			flusher.Flush()
		}
	}))
	defer upstream.Close()

	gw, db, _, gwSrv := newStressGatewayServer(t, upstream.URL, false)
	defer db.Close()
	defer gwSrv.Close()
	defer gw.Close()

	client := &http.Client{
		Timeout: 15 * time.Second,
		Transport: &http.Transport{
			MaxIdleConns:        100,
			MaxIdleConnsPerHost: 100,
		},
	}
	defer client.CloseIdleConnections()

	const (
		concurrency   = 50
		totalRequests = 100
	)
	var nextIdx atomic.Int32
	var errCount atomic.Int32
	var wg sync.WaitGroup

	for range concurrency {
		wg.Go(func() {
			for {
				idx := int(nextIdx.Add(1)) - 1
				if idx >= totalRequests {
					return
				}
				payload := fmt.Sprintf(`{"model":"nst/gpt-4o","stream":true,"messages":[{"role":"user","content":"stress-sse-%d"}]}`, idx)
				req, err := http.NewRequestWithContext(t.Context(), http.MethodPost, gwSrv.URL+"/api/v1/chat/completions", strings.NewReader(payload))
				if err != nil {
					errCount.Add(1)
					continue
				}
				req.Header.Set("Content-Type", "application/json")
				resp, err := client.Do(req)
				if err != nil {
					errCount.Add(1)
					continue
				}
				body, readErr := io.ReadAll(resp.Body)
				_ = resp.Body.Close()
				if readErr != nil || resp.StatusCode != http.StatusOK || !bytes.Contains(body, []byte("data: [DONE]")) {
					errCount.Add(1)
				}
			}
		})
	}
	wg.Wait()

	if got := errCount.Load(); got != 0 {
		t.Fatalf("C=%d SSE stress had %d errors across %d requests, want 0", concurrency, got, totalRequests)
	}
	t.Logf("chat_completions_sse C=%d N=%d errors=0", concurrency, totalRequests)
}

func TestStress_200ConcurrentSlowStreamsWithRandomAborts(t *testing.T) {
	defer goleak.VerifyNone(t)
	t.Setenv("RATE_LIMIT_AUTO_ENABLE", "false")

	upstream := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "text/event-stream")
		w.WriteHeader(http.StatusOK)
		flusher, _ := w.(http.Flusher)

		for i := range 6 {
			select {
			case <-r.Context().Done():
				return
			default:
			}
			_, err := fmt.Fprintf(w, "data: {\"id\":\"cmpl-slow\",\"object\":\"chat.completion.chunk\",\"model\":\"gpt-4o\",\"choices\":[{\"index\":0,\"delta\":{\"content\":\"chunk-%d\"},\"finish_reason\":null}]}\n\n", i)
			if err != nil {
				return
			}
			if flusher != nil {
				flusher.Flush()
			}
			select {
			case <-r.Context().Done():
				return
			case <-time.After(8 * time.Millisecond):
			}
		}
		_, _ = io.WriteString(w, "data: [DONE]\n\n")
		if flusher != nil {
			flusher.Flush()
		}
	}))
	defer upstream.Close()

	gw, db, writer, gwSrv := newStressGatewayServer(t, upstream.URL, true)
	defer db.Close()
	defer gwSrv.Close()
	defer gw.Close()
	defer writer.Close()

	client := &http.Client{
		Timeout: 20 * time.Second,
		Transport: &http.Transport{
			MaxIdleConns:        256,
			MaxIdleConnsPerHost: 256,
		},
	}
	defer client.CloseIdleConnections()

	baselineGoroutines := runtime.NumGoroutine()

	const totalStreams = 200
	var abortedCount atomic.Int32
	var completedCount atomic.Int32
	var unexpectedErrs atomic.Int32
	var wg sync.WaitGroup

	for i := range totalStreams {
		wg.Go(func() {
			shouldAbort := i%5 == 0 // 20% = 40 client aborts
			reqCtx, cancel := context.WithCancel(t.Context())
			defer cancel()

			payload := fmt.Sprintf(`{"model":"nst/gpt-4o","stream":true,"messages":[{"role":"user","content":"slow-%d"}]}`, i)
			req, err := http.NewRequestWithContext(reqCtx, http.MethodPost, gwSrv.URL+"/api/v1/chat/completions", strings.NewReader(payload))
			if err != nil {
				unexpectedErrs.Add(1)
				return
			}
			req.Header.Set("Content-Type", "application/json")
			resp, err := client.Do(req)
			if err != nil {
				unexpectedErrs.Add(1)
				return
			}
			if resp.StatusCode != http.StatusOK {
				_ = resp.Body.Close()
				unexpectedErrs.Add(1)
				return
			}

			if shouldAbort {
				reader := bufio.NewReader(resp.Body)
				_, _ = reader.ReadString('\n')
				cancel()
				_ = resp.Body.Close()
				abortedCount.Add(1)
				return
			}

			body, readErr := io.ReadAll(resp.Body)
			_ = resp.Body.Close()
			if readErr != nil || !bytes.Contains(body, []byte("data: [DONE]")) {
				unexpectedErrs.Add(1)
				return
			}
			completedCount.Add(1)
		})
	}
	wg.Wait()

	if got := unexpectedErrs.Load(); got != 0 {
		t.Fatalf("unexpected stream errors = %d (completed=%d aborted=%d)", got, completedCount.Load(), abortedCount.Load())
	}
	if completedCount.Load() != 160 || abortedCount.Load() != 40 {
		t.Fatalf("counts completed=%d aborted=%d, want 160 and 40", completedCount.Load(), abortedCount.Load())
	}

	// Tear down servers/clients/writer/DB before measuring goroutine delta and running goleak.
	client.CloseIdleConnections()
	_ = writer.Flush(t.Context())
	_ = writer.Close()
	_ = gw.Close()
	_ = db.Close()
	gwSrv.Close()
	upstream.Close()

	// Allow net/http connection teardown goroutines to exit before sampling NumGoroutine.
	deadline := time.Now().Add(500 * time.Millisecond)
	var afterGoroutines int
	for {
		runtime.Gosched()
		afterGoroutines = runtime.NumGoroutine()
		if afterGoroutines-baselineGoroutines <= 2 || time.Now().After(deadline) {
			break
		}
		time.Sleep(10 * time.Millisecond)
	}
	delta := afterGoroutines - baselineGoroutines
	t.Logf("200 slow streams (40 aborted, 160 completed): goroutines before=%d after=%d delta=%d",
		baselineGoroutines, afterGoroutines, delta)

	if delta > 4 {
		t.Fatalf("goroutine count elevated after cleanup: before=%d after=%d delta=%d", baselineGoroutines, afterGoroutines, delta)
	}
}

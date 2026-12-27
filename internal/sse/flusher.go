package sse

import (
	"context"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"runtime"
	"strings"
	"sync"
	"sync/atomic"
	"time"
)

// Flusher handles HTTP response flushing for SSE streams
type Flusher struct {
	flusher           http.Flusher
	rc                *http.ResponseController
	writer            io.Writer
	ctx               context.Context
	cancel            context.CancelFunc
	stopAfter         func() bool
	wg                sync.WaitGroup
	closed            atomic.Bool
	leakCheck         bool
	initialGoroutines int
}

// NewFlusher creates a new Flusher for the given ResponseWriter
func NewFlusher(w http.ResponseWriter, leakCheck bool) *Flusher {
	return newFlusher(context.Background(), w, leakCheck)
}

func newFlusher(parent context.Context, w http.ResponseWriter, leakCheck bool) *Flusher {
	if parent == nil {
		parent = context.Background()
	}
	ctx, cancel := context.WithCancel(parent)

	var rc *http.ResponseController
	var f http.Flusher
	if w != nil {
		rc = http.NewResponseController(w)
		if fl, ok := w.(http.Flusher); ok {
			f = fl
		} else {
			f = &noopFlusher{}
		}
	} else {
		f = &noopFlusher{}
	}

	initialGoroutines := 0
	if leakCheck {
		runtime.GC()
		initialGoroutines = runtime.NumGoroutine()
	}

	return &Flusher{
		flusher:           f,
		rc:                rc,
		writer:            w,
		ctx:               ctx,
		cancel:            cancel,
		leakCheck:         leakCheck,
		initialGoroutines: initialGoroutines,
	}
}

// Write writes data to the response and flushes immediately
func (f *Flusher) Write(data []byte) (int, error) {
	if f.closed.Load() {
		return 0, fmt.Errorf("flusher is closed")
	}

	select {
	case <-f.ctx.Done():
		return 0, f.ctx.Err()
	default:
	}

	n, err := f.writer.Write(data)
	if err != nil {
		return n, err
	}

	f.Flush()
	return n, nil
}

// WriteString writes a string to the response and flushes immediately
func (f *Flusher) WriteString(s string) (int, error) {
	return f.Write([]byte(s))
}

// WriteChunk writes an SSE chunk (data: <json>\n\n) and flushes
func (f *Flusher) WriteChunk(event, data string) error {
	if f.closed.Load() {
		return fmt.Errorf("flusher is closed")
	}

	select {
	case <-f.ctx.Done():
		return f.ctx.Err()
	default:
	}

	var chunk string
	if event != "" {
		chunk = "event: " + event + "\n"
	}
	chunk += "data: " + data + "\n\n"

	_, err := f.WriteString(chunk)
	return err
}

// WriteRawChunk writes a raw SSE chunk and flushes
func (f *Flusher) WriteRawChunk(chunk string) error {
	if f.closed.Load() {
		return fmt.Errorf("flusher is closed")
	}

	select {
	case <-f.ctx.Done():
		return f.ctx.Err()
	default:
	}

	// Ensure chunk ends with double newline
	if !strings.HasSuffix(chunk, "\n\n") {
		chunk = strings.TrimRight(chunk, "\n") + "\n\n"
	}

	_, err := f.WriteString(chunk)
	return err
}

// Context returns the flusher's context
func (f *Flusher) Context() context.Context {
	return f.ctx
}

// Close closes the flusher and cancels the context
func (f *Flusher) Close() error {
	if f.closed.Swap(true) {
		return nil // Already closed
	}

	if f.stopAfter != nil {
		f.stopAfter()
	}
	f.cancel()

	// Wait for any pending writes to complete
	f.wg.Wait()

	// Check for goroutine leaks if enabled
	if f.leakCheck {
		f.checkGoroutineLeak()
	}

	return nil
}

// checkGoroutineLeak verifies no goroutines were leaked
func (f *Flusher) checkGoroutineLeak() {
	// Give some time for goroutines to clean up
	time.Sleep(10 * time.Millisecond)
	runtime.GC()

	currentGoroutines := runtime.NumGoroutine()
	if currentGoroutines > f.initialGoroutines {
		// Log the leak but don't fail - this is for testing
		fmt.Printf("WARNING: Potential goroutine leak detected. Initial: %d, Current: %d, Diff: %d\n",
			f.initialGoroutines, currentGoroutines, currentGoroutines-f.initialGoroutines)
	}
}

// Flush flushes the underlying flusher
func (f *Flusher) Flush() {
	if f.rc != nil {
		_ = f.rc.SetWriteDeadline(time.Time{})
		_ = f.rc.Flush()
		return
	}
	f.flusher.Flush()
}

// noopFlusher is a no-op flusher for ResponseWriters that don't support flushing
type noopFlusher struct{}

func (n *noopFlusher) Flush() {}

// FlusherWithContext creates a flusher that respects context cancellation
func FlusherWithContext(ctx context.Context, w http.ResponseWriter) *Flusher {
	flusher := newFlusher(ctx, w, false)
	if ctx != nil {
		flusher.stopAfter = context.AfterFunc(ctx, func() {
			_ = flusher.Close()
		})
	}
	return flusher
}

// StreamHandler handles SSE streaming with proper flushing and cancellation
type StreamHandler struct {
	flusher *Flusher
	encoder *json.Encoder
	done    chan struct{}
	once    sync.Once
}

// NewStreamHandler creates a new StreamHandler
func NewStreamHandler(w http.ResponseWriter) *StreamHandler {
	flusher := NewFlusher(w, false)
	encoder := json.NewEncoder(flusher)

	return &StreamHandler{
		flusher: flusher,
		encoder: encoder,
		done:    make(chan struct{}),
	}
}

// SendEvent sends an SSE event with JSON data
func (h *StreamHandler) SendEvent(event string, data any) error {
	select {
	case <-h.flusher.Context().Done():
		return h.flusher.Context().Err()
	default:
	}

	if event != "" {
		if _, err := h.flusher.WriteString("event: " + event + "\n"); err != nil {
			return err
		}
	}

	// Encode data as JSON
	jsonData, err := json.Marshal(data)
	if err != nil {
		return err
	}

	if _, err := h.flusher.WriteString("data: " + string(jsonData) + "\n\n"); err != nil {
		return err
	}

	h.flusher.Flush()
	return nil
}

// SendData sends raw data as an SSE data field
func (h *StreamHandler) SendData(data string) error {
	select {
	case <-h.flusher.Context().Done():
		return h.flusher.Context().Err()
	default:
	}

	if _, err := h.flusher.WriteString("data: " + data + "\n\n"); err != nil {
		return err
	}

	h.flusher.Flush()
	return nil
}

// SendDone sends the [DONE] marker
func (h *StreamHandler) SendDone() error {
	_, err := h.flusher.WriteString("data: [DONE]\n\n")
	return err
}

// Close closes the stream handler
func (h *StreamHandler) Close() error {
	h.once.Do(func() {
		close(h.done)
	})
	return h.flusher.Close()
}

// Done returns a channel that closes when the handler is closed
func (h *StreamHandler) Done() <-chan struct{} {
	return h.done
}

// ClientDisconnectHandler handles client disconnection with graceful cleanup
type ClientDisconnectHandler struct {
	ctx          context.Context
	cancel       context.CancelFunc
	flusher      *Flusher
	gracePeriod  time.Duration
	cleanupFunc  func()
	completed    atomic.Bool
	disconnected atomic.Bool
}

// NewClientDisconnectHandler creates a new ClientDisconnectHandler
func NewClientDisconnectHandler(ctx context.Context, w http.ResponseWriter, gracePeriod time.Duration, cleanupFunc func()) *ClientDisconnectHandler {
	if ctx == nil {
		ctx = context.Background()
	}
	cctx, cancel := context.WithCancel(ctx)
	flusher := NewFlusher(w, false)

	return &ClientDisconnectHandler{
		ctx:         cctx,
		cancel:      cancel,
		flusher:     flusher,
		gracePeriod: gracePeriod,
		cleanupFunc: cleanupFunc,
	}
}

// Context returns the handler's context
func (h *ClientDisconnectHandler) Context() context.Context {
	return h.ctx
}

// Flusher returns the underlying flusher
func (h *ClientDisconnectHandler) Flusher() *Flusher {
	return h.flusher
}

// WaitForDisconnect waits for client disconnect or context cancellation
func (h *ClientDisconnectHandler) WaitForDisconnect() <-chan struct{} {
	done := make(chan struct{})
	context.AfterFunc(h.ctx, func() {
		h.disconnected.Store(true)
		close(done)
	})
	return done
}

// HandleDisconnect handles client disconnect with grace period
func (h *ClientDisconnectHandler) HandleDisconnect(reason string) {
	if h.completed.Load() {
		return
	}

	h.disconnected.Store(true)

	// Wait for grace period to allow genuine completion to land
	select {
	case <-time.After(h.gracePeriod):
		// Grace period elapsed, finalize as client disconnect
		if h.cleanupFunc != nil {
			h.cleanupFunc()
		}
	case <-h.ctx.Done():
		// Context cancelled (e.g., stream completed)
	}
}

// MarkCompleted marks the stream as completed successfully
func (h *ClientDisconnectHandler) MarkCompleted() {
	h.completed.Store(true)
	h.cancel()
}

// IsDisconnected returns true if the client has disconnected
func (h *ClientDisconnectHandler) IsDisconnected() bool {
	return h.disconnected.Load()
}

// IsCompleted returns true if the stream completed successfully
func (h *ClientDisconnectHandler) IsCompleted() bool {
	return h.completed.Load()
}

// GoroutineLeakTest helps test for goroutine leaks in streaming handlers
type GoroutineLeakTest struct {
	initialCount int
}

// Start begins the leak test
func (g *GoroutineLeakTest) Start() {
	runtime.GC()
	g.initialCount = runtime.NumGoroutine()
}

// Check verifies no goroutines were leaked
func (g *GoroutineLeakTest) Check() (leaked int, ok bool) {
	runtime.GC()
	time.Sleep(10 * time.Millisecond)
	runtime.GC()

	currentCount := runtime.NumGoroutine()
	leaked = currentCount - g.initialCount
	ok = leaked <= 0
	return leaked, ok
}

// AssertNoLeak asserts no goroutines were leaked (for testing)
func (g *GoroutineLeakTest) AssertNoLeak() {
	leaked, ok := g.Check()
	if !ok {
		panic(fmt.Sprintf("Goroutine leak detected: %d leaked goroutines", leaked))
	}
}

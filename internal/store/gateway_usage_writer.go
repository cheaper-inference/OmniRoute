package store

import (
	"context"
	"database/sql"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"strings"
	"sync"
	"time"

	"github.com/google/uuid"
)

const (
	defaultGatewayWriterQueueSize          = 4096
	defaultGatewayWriterFlushSize          = 64
	defaultGatewayWriterFlushInterval      = 100 * time.Millisecond
	defaultGatewayWriterMaxFlushAttempts   = 3
	defaultGatewayWriterShutdownRetryDelay = 10 * time.Millisecond
)

var (
	// ErrUsageWriterClosed is returned when enqueueing after Close().
	ErrUsageWriterClosed = errors.New("gateway_usage_writer: closed")
	// ErrUsageQueueFull is returned when the async buffer is full (non-blocking enqueue).
	ErrUsageQueueFull = errors.New("gateway_usage_writer: queue full")
)

// GatewayUsageRecord maps to OmniRoute's real usage_history schema.
type GatewayUsageRecord struct {
	Provider            string
	Model               string
	ConnectionID        string
	APIKeyID            string
	APIKeyName          string
	TokensInput         int64
	TokensOutput        int64
	TokensCacheRead     int64
	TokensCacheCreation int64
	TokensReasoning     int64
	ServiceTier         string
	Status              string
	Success             bool
	LatencyMs           int64
	TTFTMs              int64
	ErrorCode           string
	Timestamp           string
}

// GatewayCallLogRecord maps to OmniRoute's real call_logs schema.
type GatewayCallLogRecord struct {
	ID                  string
	Timestamp           string
	Method              string
	Path                string
	Status              int
	Model               string
	RequestedModel      string
	Provider            string
	Account             string
	ConnectionID        string
	Duration            int64
	TokensIn            int64
	TokensOut           int64
	TokensCacheRead     *int64
	TokensCacheCreation *int64
	TokensReasoning     *int64
	CacheSource         string
	RequestType         string
	SourceFormat        string
	TargetFormat        string
	APIKeyID            string
	APIKeyName          string
	ComboName           string
	ErrorSummary        string
	CorrelationID       string
	TTFTMs              *int64
}

// GatewayUsageWriterOption configures a GatewayUsageWriter.
type GatewayUsageWriterOption func(*gatewayUsageWriterConfig)

type gatewayUsageWriterConfig struct {
	queueSize     int
	flushSize     int
	flushInterval time.Duration
	ownsDB        bool
	ownsDBSet     bool
}

// WithQueueSize sets the buffered channel capacity for pending records.
func WithQueueSize(n int) GatewayUsageWriterOption {
	return func(c *gatewayUsageWriterConfig) {
		if n > 0 {
			c.queueSize = n
		}
	}
}

// WithFlushSize sets the batch threshold before triggering an immediate flush.
func WithFlushSize(n int) GatewayUsageWriterOption {
	return func(c *gatewayUsageWriterConfig) {
		if n > 0 {
			c.flushSize = n
		}
	}
}

// WithFlushInterval sets the periodic flush interval.
func WithFlushInterval(d time.Duration) GatewayUsageWriterOption {
	return func(c *gatewayUsageWriterConfig) {
		if d > 0 {
			c.flushInterval = d
		}
	}
}

// WithOwnsDB controls whether Close() closes the underlying *DB handle.
func WithOwnsDB(owns bool) GatewayUsageWriterOption {
	return func(c *gatewayUsageWriterConfig) {
		c.ownsDB = owns
		c.ownsDBSet = true
	}
}

type gatewayWriterItem struct {
	usage     *GatewayUsageRecord
	callLog   *GatewayCallLogRecord
	flushDone chan error
}

// GatewayUsageWriter is an async single-writer batch inserter for usage_history
// and call_logs. It funnels all writes through a single SQLite connection
// (SetMaxOpenConns(1)) with busy_timeout=5000 and never blocks HTTP callers.
type GatewayUsageWriter struct {
	db            *DB
	ownsDB        bool
	flushSize     int
	flushInterval time.Duration

	ch     chan gatewayWriterItem
	stopCh chan struct{}
	done   chan struct{}

	mu           sync.RWMutex
	closed       bool
	lastFlushErr error
	closeOnce    sync.Once
	closeErr     error

	callLogsColsOnce sync.Once
	callLogsHasTTFT  bool
}

// OpenGatewayUsageWriter opens a dedicated single-connection write pool for path
// (or ResolveSQLitePath() when path is empty) with WAL + busy_timeout=5000 +
// mmap_size=0 and returns a running GatewayUsageWriter that owns and closes the DB.
// It never executes PRAGMA wal_checkpoint(TRUNCATE).
func OpenGatewayUsageWriter(path string, opts ...GatewayUsageWriterOption) (*GatewayUsageWriter, error) {
	if strings.TrimSpace(path) == "" {
		path = ResolveSQLitePath()
	}

	abs, err := filepath.Abs(path)
	if err != nil {
		return nil, fmt.Errorf("gateway_usage_writer: resolve path: %w", err)
	}
	if dir := filepath.Dir(abs); dir != "" {
		if err := os.MkdirAll(dir, 0o755); err != nil {
			return nil, fmt.Errorf("gateway_usage_writer: mkdir %q: %w", dir, err)
		}
	}

	sqlDB, err := sql.Open("sqlite", abs)
	if err != nil {
		return nil, fmt.Errorf("gateway_usage_writer: open %q: %w", abs, err)
	}

	sqlDB.SetMaxOpenConns(1)
	sqlDB.SetMaxIdleConns(1)
	sqlDB.SetConnMaxIdleTime(5 * time.Minute)
	sqlDB.SetConnMaxLifetime(30 * time.Minute)

	for _, stmt := range []string{
		"PRAGMA busy_timeout=5000",
		"PRAGMA journal_mode=WAL",
		"PRAGMA synchronous=NORMAL",
		"PRAGMA foreign_keys=ON",
		"PRAGMA mmap_size=0",
	} {
		if _, err := sqlDB.Exec(stmt); err != nil {
			_ = sqlDB.Close()
			return nil, fmt.Errorf("gateway_usage_writer: pragma %q: %w", stmt, err)
		}
	}

	pingCtx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()
	if err := sqlDB.PingContext(pingCtx); err != nil {
		_ = sqlDB.Close()
		return nil, fmt.Errorf("gateway_usage_writer: ping %q: %w", abs, err)
	}

	db := &DB{DB: sqlDB, path: abs}
	allOpts := append([]GatewayUsageWriterOption{WithOwnsDB(true)}, opts...)
	return NewGatewayUsageWriter(db, allOpts...), nil
}

// NewGatewayUsageWriter creates a GatewayUsageWriter over db, configuring
// SetMaxOpenConns(1) and SetMaxIdleConns(1). By default it does not close db
// on Close() unless WithOwnsDB(true) is passed.
func NewGatewayUsageWriter(db *DB, opts ...GatewayUsageWriterOption) *GatewayUsageWriter {
	cfg := gatewayUsageWriterConfig{
		queueSize:     defaultGatewayWriterQueueSize,
		flushSize:     defaultGatewayWriterFlushSize,
		flushInterval: defaultGatewayWriterFlushInterval,
	}
	for _, opt := range opts {
		if opt != nil {
			opt(&cfg)
		}
	}

	if db != nil && db.DB != nil {
		db.DB.SetMaxOpenConns(1)
		db.DB.SetMaxIdleConns(1)
	}

	w := &GatewayUsageWriter{
		db:            db,
		ownsDB:        cfg.ownsDB,
		flushSize:     cfg.flushSize,
		flushInterval: cfg.flushInterval,
		ch:            make(chan gatewayWriterItem, cfg.queueSize),
		stopCh:        make(chan struct{}),
		done:          make(chan struct{}),
	}
	go w.run()
	return w
}

// EnqueueUsage enqueues a usage_history row without blocking.
func (w *GatewayUsageWriter) EnqueueUsage(rec GatewayUsageRecord) error {
	if w == nil {
		return ErrUsageWriterClosed
	}
	w.mu.RLock()
	defer w.mu.RUnlock()
	if w.closed {
		return ErrUsageWriterClosed
	}
	select {
	case w.ch <- gatewayWriterItem{usage: &rec}:
		return nil
	default:
		return ErrUsageQueueFull
	}
}

// EnqueueCallLog enqueues a call_logs row without blocking.
func (w *GatewayUsageWriter) EnqueueCallLog(rec GatewayCallLogRecord) error {
	if w == nil {
		return ErrUsageWriterClosed
	}
	w.mu.RLock()
	defer w.mu.RUnlock()
	if w.closed {
		return ErrUsageWriterClosed
	}
	select {
	case w.ch <- gatewayWriterItem{callLog: &rec}:
		return nil
	default:
		return ErrUsageQueueFull
	}
}

func (w *GatewayUsageWriter) setLastFlushErr(err error) {
	w.mu.Lock()
	w.lastFlushErr = err
	w.mu.Unlock()
}

func (w *GatewayUsageWriter) getLastFlushErr() error {
	w.mu.RLock()
	err := w.lastFlushErr
	w.mu.RUnlock()
	return err
}

// Flush blocks until all previously enqueued records have been committed to
// SQLite, or until ctx is canceled.
func (w *GatewayUsageWriter) Flush(ctx context.Context) error {
	if w == nil {
		return ErrUsageWriterClosed
	}
	if ctx == nil {
		ctx = context.Background()
	}

	w.mu.RLock()
	if w.closed {
		w.mu.RUnlock()
		select {
		case <-w.done:
			return w.getLastFlushErr()
		case <-ctx.Done():
			return ctx.Err()
		}
	}
	doneCh := make(chan error, 1)
	item := gatewayWriterItem{flushDone: doneCh}
	w.mu.RUnlock()

	select {
	case w.ch <- item:
	case <-w.stopCh:
		select {
		case <-w.done:
			return w.getLastFlushErr()
		case <-ctx.Done():
			return ctx.Err()
		}
	case <-ctx.Done():
		return ctx.Err()
	}

	select {
	case err := <-doneCh:
		return err
	case <-w.done:
		return w.getLastFlushErr()
	case <-ctx.Done():
		return ctx.Err()
	}
}

// Close stops the writer idempotently, drains and flushes all pending rows,
// waits for the background goroutine to exit, and closes the dedicated DB if owned.
func (w *GatewayUsageWriter) Close() error {
	if w == nil {
		return nil
	}
	w.closeOnce.Do(func() {
		w.mu.Lock()
		w.closed = true
		w.mu.Unlock()

		close(w.stopCh)
		<-w.done

		var dbCloseErr error
		if w.ownsDB && w.db != nil {
			dbCloseErr = w.db.Close()
		}
		w.closeErr = errors.Join(w.getLastFlushErr(), dbCloseErr)
	})
	<-w.done
	return w.closeErr
}

func (w *GatewayUsageWriter) run() {
	defer close(w.done)

	timer := time.NewTimer(w.flushInterval)
	defer timer.Stop()

	usageBatch := make([]GatewayUsageRecord, 0, w.flushSize)
	callLogBatch := make([]GatewayCallLogRecord, 0, w.flushSize)
	failedAttempts := 0

	flush := func() error {
		if len(usageBatch) == 0 && len(callLogBatch) == 0 {
			return w.getLastFlushErr()
		}
		err := w.flushBatches(usageBatch, callLogBatch)
		if err != nil {
			failedAttempts++
			w.setLastFlushErr(err)
			if failedAttempts >= defaultGatewayWriterMaxFlushAttempts {
				usageBatch = usageBatch[:0]
				callLogBatch = callLogBatch[:0]
				failedAttempts = 0
			}
			return err
		}
		usageBatch = usageBatch[:0]
		callLogBatch = callLogBatch[:0]
		failedAttempts = 0
		w.setLastFlushErr(nil)
		return nil
	}

	flushFinal := func() {
		for len(usageBatch) > 0 || len(callLogBatch) > 0 {
			if err := flush(); err != nil {
				fmt.Fprintf(os.Stderr, "gateway_usage_writer: final flush error: %v\n", err)
				if failedAttempts == 0 {
					return
				}
				time.Sleep(defaultGatewayWriterShutdownRetryDelay)
				continue
			}
			return
		}
	}

	handleItem := func(item gatewayWriterItem) {
		if item.usage != nil {
			usageBatch = append(usageBatch, *item.usage)
		}
		if item.callLog != nil {
			callLogBatch = append(callLogBatch, *item.callLog)
		}
		if item.flushDone != nil {
			item.flushDone <- flush()
			return
		}
		if len(usageBatch)+len(callLogBatch) >= w.flushSize && failedAttempts == 0 {
			if err := flush(); err != nil {
				fmt.Fprintf(os.Stderr, "gateway_usage_writer: batch flush error: %v\n", err)
			}
		}
	}

	for {
		select {
		case item := <-w.ch:
			handleItem(item)
		case <-timer.C:
			if len(usageBatch) > 0 || len(callLogBatch) > 0 {
				if err := flush(); err != nil {
					fmt.Fprintf(os.Stderr, "gateway_usage_writer: interval flush error: %v\n", err)
				}
			}
			timer.Reset(w.flushInterval)
		case <-w.stopCh:
			for {
				select {
				case item := <-w.ch:
					handleItem(item)
				default:
					flushFinal()
					return
				}
			}
		}
	}
}

func (w *GatewayUsageWriter) detectCallLogsTTFT(_ context.Context) bool {
	w.callLogsColsOnce.Do(func() {
		if w.db == nil || w.db.DB == nil {
			return
		}
		probeCtx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
		defer cancel()
		rows, err := w.db.QueryContext(probeCtx, "PRAGMA table_info(call_logs)")
		if err != nil {
			return
		}
		defer rows.Close()
		for rows.Next() {
			var (
				cid       int
				name      string
				colType   string
				notNull   int
				dfltValue sql.Null[string]
				pk        int
			)
			if rows.Scan(&cid, &name, &colType, &notNull, &dfltValue, &pk) == nil && name == "ttft_ms" {
				w.callLogsHasTTFT = true
				break
			}
		}
		if err := rows.Err(); err != nil {
			fmt.Fprintf(os.Stderr, "gateway_usage_writer: inspect call_logs: %v\n", err)
		}
	})
	return w.callLogsHasTTFT
}

func nullIfEmpty(s string) any {
	if s == "" {
		return nil
	}
	return s
}

func nullInt64Ptr(v *int64) any {
	if v == nil {
		return nil
	}
	return *v
}

func (w *GatewayUsageWriter) flushBatches(usage []GatewayUsageRecord, callLogs []GatewayCallLogRecord) error {
	if w.db == nil || w.db.DB == nil {
		return errors.New("gateway_usage_writer: nil db")
	}

	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()

	hasTTFT := false
	if len(callLogs) > 0 {
		hasTTFT = w.detectCallLogsTTFT(ctx)
	}

	tx, err := w.db.BeginTx(ctx, nil)
	if err != nil {
		return fmt.Errorf("gateway_usage_writer: begin tx: %w", err)
	}
	defer func() {
		if tx != nil {
			_ = tx.Rollback()
		}
	}()

	if len(usage) > 0 {
		stmt, err := tx.PrepareContext(ctx, `
			INSERT INTO usage_history (
				provider, model, connection_id, api_key_id, api_key_name,
				tokens_input, tokens_output, tokens_cache_read, tokens_cache_creation, tokens_reasoning,
				service_tier, status, success, latency_ms, ttft_ms, error_code, timestamp
			) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
		`)
		if err != nil {
			return fmt.Errorf("gateway_usage_writer: prepare usage_history: %w", err)
		}
		for i := range usage {
			r := &usage[i]
			ts := r.Timestamp
			if ts == "" {
				ts = time.Now().UTC().Format(time.RFC3339Nano)
			}
			tier := r.ServiceTier
			if tier == "" {
				tier = "standard"
			}
			successInt := 0
			if r.Success {
				successInt = 1
			}
			if _, err := stmt.ExecContext(
				ctx,
				nullIfEmpty(r.Provider),
				nullIfEmpty(r.Model),
				nullIfEmpty(r.ConnectionID),
				nullIfEmpty(r.APIKeyID),
				nullIfEmpty(r.APIKeyName),
				r.TokensInput,
				r.TokensOutput,
				r.TokensCacheRead,
				r.TokensCacheCreation,
				r.TokensReasoning,
				tier,
				nullIfEmpty(r.Status),
				successInt,
				r.LatencyMs,
				r.TTFTMs,
				nullIfEmpty(r.ErrorCode),
				ts,
			); err != nil {
				_ = stmt.Close()
				return fmt.Errorf("gateway_usage_writer: insert usage_history: %w", err)
			}
		}
		if err := stmt.Close(); err != nil {
			return fmt.Errorf("gateway_usage_writer: close usage_history stmt: %w", err)
		}
	}

	if len(callLogs) > 0 {
		var insertSQL string
		if hasTTFT {
			insertSQL = `
				INSERT INTO call_logs (
					id, timestamp, method, path, status, model, requested_model, provider,
					account, connection_id, duration, tokens_in, tokens_out,
					tokens_cache_read, tokens_cache_creation, tokens_reasoning,
					cache_source, request_type, source_format, target_format,
					api_key_id, api_key_name, combo_name, error_summary, correlation_id, ttft_ms
				) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
			`
		} else {
			insertSQL = `
				INSERT INTO call_logs (
					id, timestamp, method, path, status, model, requested_model, provider,
					account, connection_id, duration, tokens_in, tokens_out,
					tokens_cache_read, tokens_cache_creation, tokens_reasoning,
					cache_source, request_type, source_format, target_format,
					api_key_id, api_key_name, combo_name, error_summary, correlation_id
				) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
			`
		}
		stmt, err := tx.PrepareContext(ctx, insertSQL)
		if err != nil {
			return fmt.Errorf("gateway_usage_writer: prepare call_logs: %w", err)
		}
		for i := range callLogs {
			r := &callLogs[i]
			id := r.ID
			if id == "" {
				id = uuid.NewString()
			}
			ts := r.Timestamp
			if ts == "" {
				ts = time.Now().UTC().Format(time.RFC3339Nano)
			}
			cacheSource := r.CacheSource
			if cacheSource == "" {
				cacheSource = "upstream"
			}
			args := []any{
				id,
				ts,
				nullIfEmpty(r.Method),
				nullIfEmpty(r.Path),
				r.Status,
				nullIfEmpty(r.Model),
				nullIfEmpty(r.RequestedModel),
				nullIfEmpty(r.Provider),
				nullIfEmpty(r.Account),
				nullIfEmpty(r.ConnectionID),
				r.Duration,
				r.TokensIn,
				r.TokensOut,
				nullInt64Ptr(r.TokensCacheRead),
				nullInt64Ptr(r.TokensCacheCreation),
				nullInt64Ptr(r.TokensReasoning),
				cacheSource,
				nullIfEmpty(r.RequestType),
				nullIfEmpty(r.SourceFormat),
				nullIfEmpty(r.TargetFormat),
				nullIfEmpty(r.APIKeyID),
				nullIfEmpty(r.APIKeyName),
				nullIfEmpty(r.ComboName),
				nullIfEmpty(r.ErrorSummary),
				nullIfEmpty(r.CorrelationID),
			}
			if hasTTFT {
				args = append(args, nullInt64Ptr(r.TTFTMs))
			}
			if _, err := stmt.ExecContext(ctx, args...); err != nil {
				_ = stmt.Close()
				return fmt.Errorf("gateway_usage_writer: insert call_logs: %w", err)
			}
		}
		if err := stmt.Close(); err != nil {
			return fmt.Errorf("gateway_usage_writer: close call_logs stmt: %w", err)
		}
	}

	if err := tx.Commit(); err != nil {
		return fmt.Errorf("gateway_usage_writer: commit: %w", err)
	}
	tx = nil
	return nil
}

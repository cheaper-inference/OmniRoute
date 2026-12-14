package store

import (
	"fmt"
	"os"
	"sync"
	"time"
)

// UsageRow is a single row to be written to the usage/call_log table.
type UsageRow struct {
	Timestamp    string
	Provider     string
	Model        string
	TokensIn     int
	TokensOut    int
	CostMicro    int
	StatusCode   int
	LatencyMs    int
	ConnectionID string
}

// UsageWriter is an async batch writer for usage/call-log rows. It funnels
// all writes through a single connection (SetMaxOpenConns(1)) to avoid
// SQLITE_BUSY errors when Node and Go write to the same database.
//
// Rows are buffered in a channel and flushed either when the batch reaches
// flushSize rows or after flushInterval elapses, whichever comes first.
// Close() drains the buffer before closing the connection.
type UsageWriter struct {
	db     *DB
	ch     chan UsageRow
	wg     sync.WaitGroup
	mu     sync.Mutex
	closed bool

	flushSize     int
	flushInterval time.Duration
}

// NewUsageWriter creates a UsageWriter backed by a dedicated single-connection
// pool. The writer starts a background goroutine that batches and flushes rows.
func NewUsageWriter(db *DB, flushSize int, flushInterval time.Duration) *UsageWriter {
	// Single-writer pool: only one connection at a time to avoid SQLITE_BUSY.
	db.DB.SetMaxOpenConns(1)
	db.DB.SetMaxIdleConns(1)

	w := &UsageWriter{
		db:            db,
		ch:            make(chan UsageRow, flushSize*2),
		flushSize:     flushSize,
		flushInterval: flushInterval,
	}
	w.wg.Add(1)
	go w.run()
	return w
}

// run is the background flush loop. It batches rows and writes them in
// transactions.
func (w *UsageWriter) run() {
	defer w.wg.Done()

	batch := make([]UsageRow, 0, w.flushSize)
	ticker := time.NewTicker(w.flushInterval)
	defer ticker.Stop()

	flush := func() error {
		if len(batch) == 0 {
			return nil
		}
		tx, err := w.db.Begin()
		if err != nil {
			return fmt.Errorf("usage_writer: begin tx: %w", err)
		}
		stmt, err := tx.Prepare(`
			INSERT INTO call_logs (timestamp, provider, model, tokens_in, tokens_out, cost_micro, status_code, latency_ms, connection_id)
			VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
		`)
		if err != nil {
			tx.Rollback()
			return fmt.Errorf("usage_writer: prepare: %w", err)
		}
		for _, row := range batch {
			if _, err := stmt.Exec(
				row.Timestamp, row.Provider, row.Model, row.TokensIn,
				row.TokensOut, row.CostMicro, row.StatusCode, row.LatencyMs, row.ConnectionID,
			); err != nil {
				stmt.Close()
				tx.Rollback()
				return fmt.Errorf("usage_writer: exec: %w", err)
			}
		}
		stmt.Close()
		if err := tx.Commit(); err != nil {
			return fmt.Errorf("usage_writer: commit: %w", err)
		}
		batch = batch[:0]
		return nil
	}

	for {
		select {
		case row, ok := <-w.ch:
			if !ok {
				// Channel closed: flush remaining and exit.
				if err := flush(); err != nil {
					fmt.Fprintf(os.Stderr, "usage_writer: final flush error: %v\n", err)
				}
				return
			}
			batch = append(batch, row)
			if len(batch) >= w.flushSize {
				if err := flush(); err != nil {
					fmt.Fprintf(os.Stderr, "usage_writer: batch flush error: %v\n", err)
				}
			}
		case <-ticker.C:
			if err := flush(); err != nil {
				fmt.Fprintf(os.Stderr, "usage_writer: interval flush error: %v\n", err)
			}
		}
	}
}

// Write enqueues a row for async writing. Returns an error if the writer is
// closed.
func (w *UsageWriter) Write(row UsageRow) error {
	w.mu.Lock()
	if w.closed {
		w.mu.Unlock()
		return fmt.Errorf("usage_writer: closed")
	}
	w.mu.Unlock()
	w.ch <- row
	return nil
}

// Close stops the writer, drains the buffer, and closes the database
// connection. It blocks until all pending rows are written.
func (w *UsageWriter) Close() error {
	w.mu.Lock()
	if w.closed {
		w.mu.Unlock()
		return nil
	}
	w.closed = true
	w.mu.Unlock()

	close(w.ch)
	w.wg.Wait()
	return w.db.Close()
}

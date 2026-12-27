package store

import (
	"database/sql"
	"errors"
	"fmt"
	"os"
	"sync"
	"time"

	"github.com/google/uuid"
)

// UsageRow is a single row to be written to the call_logs table matching the
// tracked sqlite_schema_snapshot.sql schema.
type UsageRow struct {
	ID           string
	Timestamp    string
	Provider     string
	Model        string
	TokensIn     int
	TokensOut    int
	Status       int
	Duration     int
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
	stopCh chan struct{}
	done   chan struct{}
	wg     sync.WaitGroup
	sendWG sync.WaitGroup

	mu            sync.RWMutex
	closed        bool
	finalFlushErr error
	closeOnce     sync.Once
	closeErr      error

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
		stopCh:        make(chan struct{}),
		done:          make(chan struct{}),
		flushSize:     flushSize,
		flushInterval: flushInterval,
	}
	w.wg.Go(w.run)
	return w
}

// run is the background flush loop. It batches rows and writes them in
// transactions.
func (w *UsageWriter) run() {
	batch := make([]UsageRow, 0, w.flushSize)
	timer := time.NewTimer(w.flushInterval)
	defer timer.Stop()

	flush := func() (err error) {
		if len(batch) == 0 {
			return nil
		}
		tx, err := w.db.Begin()
		if err != nil {
			return fmt.Errorf("usage_writer: begin tx: %w", err)
		}
		defer func() {
			if rbErr := tx.Rollback(); rbErr != nil && !errors.Is(rbErr, sql.ErrTxDone) {
				err = errors.Join(err, fmt.Errorf("usage_writer: rollback: %w", rbErr))
			}
		}()
		stmt, err := tx.Prepare(`
			INSERT INTO call_logs (id, timestamp, provider, model, tokens_in, tokens_out, status, duration, connection_id)
			VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
		`)
		if err != nil {
			return fmt.Errorf("usage_writer: prepare: %w", err)
		}
		for _, row := range batch {
			id := row.ID
			if id == "" {
				id = uuid.NewString()
			}
			if _, err := stmt.Exec(
				id, row.Timestamp, row.Provider, row.Model, row.TokensIn,
				row.TokensOut, row.Status, row.Duration, row.ConnectionID,
			); err != nil {
				return errors.Join(fmt.Errorf("usage_writer: exec: %w", err), stmt.Close())
			}
		}
		if err := stmt.Close(); err != nil {
			return fmt.Errorf("usage_writer: close stmt: %w", err)
		}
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
				if err := flush(); err != nil {
					w.mu.Lock()
					w.finalFlushErr = err
					w.mu.Unlock()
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
		case <-timer.C:
			if err := flush(); err != nil {
				fmt.Fprintf(os.Stderr, "usage_writer: interval flush error: %v\n", err)
			}
			timer.Reset(w.flushInterval)
		}
	}
}

// Write enqueues a row for async writing. Returns an error if the writer is
// closed.
func (w *UsageWriter) Write(row UsageRow) error {
	w.mu.RLock()
	if w.closed {
		w.mu.RUnlock()
		return fmt.Errorf("usage_writer: closed")
	}
	w.sendWG.Add(1)
	w.mu.RUnlock()
	defer w.sendWG.Done()

	select {
	case <-w.stopCh:
		return fmt.Errorf("usage_writer: closed")
	case w.ch <- row:
		return nil
	}
}

// Close stops the writer, drains the buffer, and closes the database
// connection. It blocks until all pending rows are written.
func (w *UsageWriter) Close() error {
	w.closeOnce.Do(func() {
		w.mu.Lock()
		w.closed = true
		close(w.stopCh)
		w.mu.Unlock()

		w.sendWG.Wait()
		close(w.ch)
		w.wg.Wait()
		dbCloseErr := w.db.Close()
		w.mu.RLock()
		flushErr := w.finalFlushErr
		w.mu.RUnlock()
		w.closeErr = errors.Join(flushErr, dbCloseErr)
		close(w.done)
	})
	<-w.done
	return w.closeErr
}

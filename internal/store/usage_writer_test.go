package store

import (
	"database/sql"
	"path/filepath"
	"sync"
	"sync/atomic"
	"testing"
	"time"

	"go.uber.org/goleak"
)

func waitForCallLogsCount(t *testing.T, db *DB, want int, timeout time.Duration) {
	t.Helper()
	deadline := time.Now().Add(timeout)
	for {
		var count int
		if err := db.QueryRow("SELECT COUNT(*) FROM call_logs").Scan(&count); err != nil {
			t.Fatalf("COUNT query: %v", err)
		}
		if count == want {
			return
		}
		if time.Now().After(deadline) {
			t.Fatalf("call_logs count = %d, want %d after %v", count, want, timeout)
		}
		time.Sleep(5 * time.Millisecond)
	}
}

func TestUsageWriterWriteAndClose(t *testing.T) {
	defer goleak.VerifyNone(t)

	dir := t.TempDir()
	path := filepath.Join(dir, "test.sqlite")
	db, err := Open(path)
	if err != nil {
		t.Fatalf("Open() returned error: %v", err)
	}
	defer func() { _ = db.Close() }()

	// Create the call_logs table.
	if _, err := db.Exec(`
		CREATE TABLE IF NOT EXISTS call_logs (
			id INTEGER PRIMARY KEY AUTOINCREMENT,
			timestamp TEXT NOT NULL,
			provider TEXT NOT NULL,
			model TEXT NOT NULL,
			tokens_in INTEGER DEFAULT 0,
			tokens_out INTEGER DEFAULT 0,
			cost_micro INTEGER DEFAULT 0,
			status_code INTEGER DEFAULT 200,
			latency_ms INTEGER DEFAULT 0,
			connection_id TEXT
		)
	`); err != nil {
		t.Fatalf("CREATE TABLE: %v", err)
	}

	writer := NewUsageWriter(db, 10, 50*time.Millisecond)
	defer func() { _ = writer.Close() }()

	// Write some rows.
	for range 5 {
		if err := writer.Write(UsageRow{
			Timestamp:    "2026-12-13T18:00:00Z",
			Provider:     "test-provider",
			Model:        "test-model",
			TokensIn:     100,
			TokensOut:    50,
			CostMicro:    10,
			StatusCode:   200,
			LatencyMs:    42,
			ConnectionID: "conn-1",
		}); err != nil {
			t.Fatalf("Write() returned error: %v", err)
		}
	}

	// Wait deterministically for async flush.
	waitForCallLogsCount(t, db, 5, 2*time.Second)
}

func TestUsageWriterBatchFlush(t *testing.T) {
	defer goleak.VerifyNone(t)

	dir := t.TempDir()
	path := filepath.Join(dir, "test.sqlite")
	db, err := Open(path)
	if err != nil {
		t.Fatalf("Open() returned error: %v", err)
	}
	defer func() { _ = db.Close() }()

	if _, err := db.Exec(`
		CREATE TABLE IF NOT EXISTS call_logs (
			id INTEGER PRIMARY KEY AUTOINCREMENT,
			timestamp TEXT NOT NULL,
			provider TEXT NOT NULL,
			model TEXT NOT NULL,
			tokens_in INTEGER DEFAULT 0,
			tokens_out INTEGER DEFAULT 0,
			cost_micro INTEGER DEFAULT 0,
			status_code INTEGER DEFAULT 200,
			latency_ms INTEGER DEFAULT 0,
			connection_id TEXT
		)
	`); err != nil {
		t.Fatalf("CREATE TABLE: %v", err)
	}

	// flushSize=2 means flush after 2 rows.
	writer := NewUsageWriter(db, 2, 5*time.Second)
	defer func() { _ = writer.Close() }()

	// Write 3 rows - first 2 should trigger batch flush.
	if err := writer.Write(UsageRow{Provider: "p1", Model: "m1"}); err != nil {
		t.Fatalf("Write(): %v", err)
	}
	if err := writer.Write(UsageRow{Provider: "p2", Model: "m2"}); err != nil {
		t.Fatalf("Write(): %v", err)
	}

	// Wait deterministically for batch flush.
	waitForCallLogsCount(t, db, 2, 2*time.Second)

	// Write one more - should be flushed on Close.
	if err := writer.Write(UsageRow{Provider: "p3", Model: "m3"}); err != nil {
		t.Fatalf("Write(): %v", err)
	}

	// Query before Close - the 3rd row is still in buffer, not yet flushed.
	var countBefore int
	if err := db.QueryRow("SELECT COUNT(*) FROM call_logs").Scan(&countBefore); err != nil {
		t.Fatalf("COUNT query: %v", err)
	}
	if countBefore != 2 {
		t.Errorf("call_logs count before close = %d, want 2 (3rd row buffered)", countBefore)
	}

	if err := writer.Close(); err != nil {
		t.Fatalf("Close(): %v", err)
	}

	// Re-open to verify the drained row was persisted.
	db2, err := Open(path)
	if err != nil {
		t.Fatalf("Open() returned error: %v", err)
	}
	defer db2.Close()

	var countFinal int
	if err := db2.QueryRow("SELECT COUNT(*) FROM call_logs").Scan(&countFinal); err != nil {
		t.Fatalf("COUNT query: %v", err)
	}
	if countFinal != 3 {
		t.Errorf("call_logs count after close = %d, want 3", countFinal)
	}
}

func TestUsageWriterWriteAfterClose(t *testing.T) {
	defer goleak.VerifyNone(t)

	dir := t.TempDir()
	path := filepath.Join(dir, "test.sqlite")
	db, err := Open(path)
	if err != nil {
		t.Fatalf("Open() returned error: %v", err)
	}
	defer func() { _ = db.Close() }()

	writer := NewUsageWriter(db, 10, time.Second)
	if err := writer.Close(); err != nil {
		t.Fatalf("Close(): %v", err)
	}

	if err := writer.Write(UsageRow{Provider: "p1"}); err == nil {
		t.Error("Write() after Close() should return error")
	}
}

func TestUsageWriterConcurrentWriteAndClose(t *testing.T) {
	defer goleak.VerifyNone(t)

	dir := t.TempDir()
	path := filepath.Join(dir, "concurrent.sqlite")
	db, err := Open(path)
	if err != nil {
		t.Fatalf("Open() returned error: %v", err)
	}
	defer func() { _ = db.Close() }()

	if _, err := db.Exec(`
		CREATE TABLE IF NOT EXISTS call_logs (
			id INTEGER PRIMARY KEY AUTOINCREMENT,
			timestamp TEXT NOT NULL,
			provider TEXT NOT NULL,
			model TEXT NOT NULL,
			tokens_in INTEGER DEFAULT 0,
			tokens_out INTEGER DEFAULT 0,
			cost_micro INTEGER DEFAULT 0,
			status_code INTEGER DEFAULT 200,
			latency_ms INTEGER DEFAULT 0,
			connection_id TEXT
		)
	`); err != nil {
		t.Fatalf("CREATE TABLE: %v", err)
	}

	writer := NewUsageWriter(db, 4, 10*time.Millisecond)
	defer func() { _ = writer.Close() }()

	var accepted atomic.Int64
	var wg sync.WaitGroup
	startCh := make(chan struct{})

	for range 8 {
		wg.Go(func() {
			<-startCh
			for range 20 {
				if err := writer.Write(UsageRow{
					Timestamp: "2026-12-16T00:00:00Z",
					Provider:  "openai",
					Model:     "gpt-4o",
				}); err == nil {
					accepted.Add(1)
				}
			}
		})
	}

	close(startCh)
	// Concurrently close from two goroutines while writers are active.
	var closeWG sync.WaitGroup
	for range 2 {
		closeWG.Go(func() {
			if err := writer.Close(); err != nil {
				t.Errorf("Close() error: %v", err)
			}
		})
	}
	wg.Wait()
	closeWG.Wait()

	verifyDB, err := Open(path)
	if err != nil {
		t.Fatalf("Open(verify) error: %v", err)
	}
	defer verifyDB.Close()

	var count int64
	if err := verifyDB.QueryRow("SELECT COUNT(*) FROM call_logs").Scan(&count); err != nil {
		t.Fatalf("COUNT query: %v", err)
	}
	if count != accepted.Load() {
		t.Errorf("persisted rows = %d, want %d accepted writes", count, accepted.Load())
	}
}

func TestUsageWriterConcurrentCloseWhileBufferFull(t *testing.T) {
	defer goleak.VerifyNone(t)

	dir := t.TempDir()
	path := filepath.Join(dir, "full_buffer_close.sqlite")
	db, err := Open(path)
	if err != nil {
		t.Fatalf("Open() returned error: %v", err)
	}
	defer func() { _ = db.Close() }()

	if _, err := db.Exec(`
		CREATE TABLE IF NOT EXISTS call_logs (
			id INTEGER PRIMARY KEY AUTOINCREMENT,
			timestamp TEXT NOT NULL,
			provider TEXT NOT NULL,
			model TEXT NOT NULL,
			tokens_in INTEGER DEFAULT 0,
			tokens_out INTEGER DEFAULT 0,
			cost_micro INTEGER DEFAULT 0,
			status_code INTEGER DEFAULT 200,
			latency_ms INTEGER DEFAULT 0,
			connection_id TEXT
		)
	`); err != nil {
		t.Fatalf("CREATE TABLE: %v", err)
	}

	// Small buffer (cap = 2) with many concurrent writers forces sends to contend/block on w.ch.
	writer := NewUsageWriter(db, 1, time.Hour)
	defer func() { _ = writer.Close() }()

	const (
		numWriters = 16
		numClosers = 6
	)
	var accepted atomic.Int64
	var writeErrors atomic.Int64
	firstWriteCh := make(chan struct{})
	var firstOnce sync.Once
	startCh := make(chan struct{})

	var writerWG sync.WaitGroup
	for range numWriters {
		writerWG.Go(func() {
			<-startCh
			for {
				if err := writer.Write(UsageRow{
					Timestamp: "2026-12-17T00:00:00Z",
					Provider:  "openai",
					Model:     "gpt-4o",
				}); err != nil {
					writeErrors.Add(1)
					return
				}
				accepted.Add(1)
				firstOnce.Do(func() { close(firstWriteCh) })
			}
		})
	}

	close(startCh)
	<-firstWriteCh

	var closerWG sync.WaitGroup
	for range numClosers {
		closerWG.Go(func() {
			if err := writer.Close(); err != nil {
				t.Errorf("concurrent Close() error: %v", err)
			}
			if pingErr := db.Ping(); pingErr == nil {
				t.Error("concurrent Close() returned before db.Close() completed")
			}
		})
	}

	allDone := make(chan struct{})
	go func() {
		closerWG.Wait()
		writerWG.Wait()
		close(allDone)
	}()

	select {
	case <-allDone:
	case <-time.After(10 * time.Second):
		t.Fatal("deadlock waiting for concurrent writers and Close() callers")
	}

	if writeErrors.Load() != numWriters {
		t.Errorf("writer exit errors = %d, want %d", writeErrors.Load(), numWriters)
	}
	if err := writer.Write(UsageRow{Provider: "openai", Model: "gpt-4o"}); err == nil {
		t.Error("Write() after Close() should return error")
	}

	verifyDB, err := Open(path)
	if err != nil {
		t.Fatalf("Open(verify) error: %v", err)
	}
	defer verifyDB.Close()

	var count int64
	if err := verifyDB.QueryRow("SELECT COUNT(*) FROM call_logs").Scan(&count); err != nil {
		t.Fatalf("COUNT query: %v", err)
	}
	if count != accepted.Load() {
		t.Errorf("persisted rows = %d, want %d accepted writes", count, accepted.Load())
	}
}

var _ = sql.NullString{}

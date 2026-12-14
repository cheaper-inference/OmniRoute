package store

import (
	"database/sql"
	"path/filepath"
	"testing"
	"time"
)

func TestUsageWriterWriteAndClose(t *testing.T) {
	dir := t.TempDir()
	path := filepath.Join(dir, "test.sqlite")
	db, err := Open(path)
	if err != nil {
		t.Fatalf("Open() returned error: %v", err)
	}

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
	defer writer.Close()

	// Write some rows.
	for i := 0; i < 5; i++ {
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

	// Wait for async flush.
	time.Sleep(200 * time.Millisecond)

	// Verify rows were written.
	var count int
	if err := db.QueryRow("SELECT COUNT(*) FROM call_logs").Scan(&count); err != nil {
		t.Fatalf("COUNT query: %v", err)
	}
	if count != 5 {
		t.Errorf("call_logs count = %d, want 5", count)
	}
}

func TestUsageWriterBatchFlush(t *testing.T) {
	dir := t.TempDir()
	path := filepath.Join(dir, "test.sqlite")
	db, err := Open(path)
	if err != nil {
		t.Fatalf("Open() returned error: %v", err)
	}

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
	defer writer.Close()

	// Write 3 rows - first 2 should trigger batch flush.
	if err := writer.Write(UsageRow{Provider: "p1", Model: "m1"}); err != nil {
		t.Fatalf("Write(): %v", err)
	}
	if err := writer.Write(UsageRow{Provider: "p2", Model: "m2"}); err != nil {
		t.Fatalf("Write(): %v", err)
	}

	// Wait for batch flush.
	time.Sleep(100 * time.Millisecond)

	var count int
	if err := db.QueryRow("SELECT COUNT(*) FROM call_logs").Scan(&count); err != nil {
		t.Fatalf("COUNT query: %v", err)
	}
	if count != 2 {
		t.Errorf("call_logs count = %d, want 2 (batch flush at size 2)", count)
	}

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
	dir := t.TempDir()
	path := filepath.Join(dir, "test.sqlite")
	db, err := Open(path)
	if err != nil {
		t.Fatalf("Open() returned error: %v", err)
	}

	writer := NewUsageWriter(db, 10, time.Second)
	if err := writer.Close(); err != nil {
		t.Fatalf("Close(): %v", err)
	}

	if err := writer.Write(UsageRow{Provider: "p1"}); err == nil {
		t.Error("Write() after Close() should return error")
	}
}

var _ = sql.NullString{}

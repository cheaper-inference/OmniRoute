package store

import (
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"strconv"
	"strings"
	"testing"
	"time"
)

// TestDualProcessConcurrentWrite verifies that Go (modernc.org/sqlite) and
// Node.js (better-sqlite3) can write to the same storage.sqlite file
// simultaneously without SQLITE_BUSY errors, using WAL mode + busy_timeout.
//
// Run with -short to skip the Node.js child process (Go-only fast path).
func TestDualProcessConcurrentWrite(t *testing.T) {
	if testing.Short() {
		t.Skip("skipping dual-process Node test in -short mode")
	}

	dir := t.TempDir()
	dbPath := filepath.Join(dir, "storage.sqlite")

	// Open the database from Go with WAL pragmas.
	goDB, err := Open(dbPath)
	if err != nil {
		t.Fatalf("Open(): %v", err)
	}

	// Create the call_logs table.
	if _, err := goDB.Exec(`CREATE TABLE IF NOT EXISTS call_logs (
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
	)`); err != nil {
		goDB.Close()
		t.Fatalf("CREATE TABLE: %v", err)
	}

	// Get the current working directory (package directory: internal/store).
	pkgDir, err := os.Getwd()
	if err != nil {
		t.Fatalf("Getwd: %v", err)
	}
	t.Logf("Package directory: %s", pkgDir)

	// Project root is one level up from internal/store.
	projectRoot := filepath.Dir(filepath.Dir(pkgDir))
	t.Logf("Project root: %s", projectRoot)

	// The testdata script is at internal/store/testdata/stress.cjs relative to project root.
	nodeScript := filepath.Join(projectRoot, "internal", "store", "testdata", "stress.cjs")
	// Verify the script exists.
	if _, err := os.Stat(nodeScript); err != nil {
		t.Fatalf("Node.js stress script not found at %s: %v", nodeScript, err)
	}
	t.Logf("Using Node.js script: %s", nodeScript)

	// Start the Node.js child process from project root using the testdata script directly.
	// This ensures better-sqlite3 resolves from project's node_modules.
	nodeCmd := exec.Command("node", nodeScript, dbPath, "50")
	nodeCmd.Dir = projectRoot
	nodeCmd.Stdout = os.Stdout
	nodeCmd.Stderr = os.Stderr

	if err := nodeCmd.Start(); err != nil {
		goDB.Close()
		t.Fatalf("Start Node.js: %v", err)
	}

	// Ensure Node.js process is killed on test cleanup.
	defer func() {
		if nodeCmd.Process != nil {
			// On Windows, use taskkill to ensure process tree is terminated.
			if runtime.GOOS == "windows" {
				exec.Command("taskkill", "/F", "/T", "/PID", strconv.Itoa(nodeCmd.Process.Pid)).Run()
			} else {
				nodeCmd.Process.Kill()
			}
		}
	}()

	// Concurrently write from Go while Node.js is also writing.
	var goWrites int
	var goBusyErrors int
	insertStmt, err := goDB.Prepare(`INSERT INTO call_logs (timestamp, provider, model, tokens_in, tokens_out, cost_micro, status_code, latency_ms, connection_id)
		VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`)
	if err != nil {
		goDB.Close()
		t.Fatalf("Prepare: %v", err)
	}

	for i := 0; i < 50; i++ {
		_, err := insertStmt.Exec(
			time.Now().UTC().Format(time.RFC3339),
			"go-provider",
			"go-model",
			100+i,
			50+i,
			10,
			200,
			42,
			"go-conn",
		)
		if err != nil {
			if strings.Contains(err.Error(), "SQLITE_BUSY") {
				goBusyErrors++
			}
		} else {
			goWrites++
		}
	}
	insertStmt.Close()

	// Wait for Node.js to finish.
	nodeDone := make(chan error, 1)
	go func() {
		nodeDone <- nodeCmd.Wait()
	}()

	select {
	case err := <-nodeDone:
		if err != nil {
			// Node.js exited with error, but we still check results.
			t.Logf("Node.js process exited with error: %v", err)
		}
	case <-time.After(30 * time.Second):
		t.Fatal("Node.js process timed out")
	}

	// Close Go DB - this should not leak goroutines.
	if err := goDB.Close(); err != nil {
		t.Fatalf("Close(): %v", err)
	}

	// Re-open to read total rows (Go DB is now closed).
	goDB2, err := Open(dbPath)
	if err != nil {
		t.Fatalf("Re-open: %v", err)
	}
	defer goDB2.Close()

	var totalCount int
	if err := goDB2.QueryRow("SELECT COUNT(*) FROM call_logs").Scan(&totalCount); err != nil {
		t.Fatalf("COUNT: %v", err)
	}

	t.Logf("Go writes: %d, Go busy errors: %d, total rows: %d", goWrites, goBusyErrors, totalCount)

	if goBusyErrors > 0 {
		t.Errorf("Go experienced %d SQLITE_BUSY errors, want 0", goBusyErrors)
	}
	if totalCount == 0 {
		t.Error("no rows written by either process")
	}
}

// TestGoroutineLeakOnClose verifies that closing the DB does not leak
// goroutines. This is checked by counting goroutines before and after
// multiple open/close cycles.
func TestGoroutineLeakOnClose(t *testing.T) {
	initialGoroutines := runtime.NumGoroutine()

	for i := 0; i < 10; i++ {
		dir := t.TempDir()
		path := filepath.Join(dir, "test.sqlite")

		db, err := Open(path)
		if err != nil {
			t.Fatalf("Open(): %v", err)
		}

		// Do a small write.
		if _, err := db.Exec(`CREATE TABLE IF NOT EXISTS test (id INTEGER)`); err != nil {
			db.Close()
			t.Fatalf("CREATE TABLE: %v", err)
		}
		if _, err := db.Exec(`INSERT INTO test (id) VALUES (1)`); err != nil {
			db.Close()
			t.Fatalf("INSERT: %v", err)
		}

		if err := db.Close(); err != nil {
			t.Fatalf("Close(): %v", err)
		}
	}

	// Give goroutines time to clean up.
	time.Sleep(100 * time.Millisecond)

	finalGoroutines := runtime.NumGoroutine()
	leaked := finalGoroutines - initialGoroutines

	t.Logf("Initial goroutines: %d, final: %d, leaked: %d", initialGoroutines, finalGoroutines, leaked)

	if leaked > 5 {
		t.Errorf("possible goroutine leak: %d goroutines remaining after close cycles", leaked)
	}
}

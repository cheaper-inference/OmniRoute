package store

import (
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"strconv"
	"strings"
	"sync"
	"sync/atomic"
	"testing"
	"time"

	"go.uber.org/goleak"
)

// TestDualProcessConcurrentWrite verifies that Go (modernc.org/sqlite) and
// Node.js (better-sqlite3) can write to the same storage.sqlite file
// simultaneously without SQLITE_BUSY errors, using WAL mode + busy_timeout.
//
// In -short mode, runs Go-side multi-goroutine concurrent WAL write stress without
// spawning the Node.js child process.
func TestDualProcessConcurrentWrite(t *testing.T) {
	defer goleak.VerifyNone(t)

	dir := t.TempDir()
	dbPath := filepath.Join(dir, "storage.sqlite")

	// Open the database from Go with WAL pragmas.
	goDB, err := Open(dbPath)
	if err != nil {
		t.Fatalf("Open(): %v", err)
	}
	defer func() { _ = goDB.Close() }()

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
		t.Fatalf("CREATE TABLE: %v", err)
	}

	if testing.Short() {
		// Mirror single-writer-per-handle WAL concurrency (each handle keeps its PRAGMA busy_timeout=5000 connection).
		goDB.SetMaxOpenConns(1)
		goDBPeer, err := Open(dbPath)
		if err != nil {
			t.Fatalf("Open(peer): %v", err)
		}
		defer func() { _ = goDBPeer.Close() }()
		goDBPeer.SetMaxOpenConns(1)

		const writesPerHandle = 50
		var goWrites atomic.Int64
		var goBusyErrors atomic.Int64
		var wg sync.WaitGroup

		for hIdx, handle := range []*DB{goDB, goDBPeer} {
			wg.Go(func() {
				for i := range writesPerHandle {
					_, execErr := handle.Exec(`INSERT INTO call_logs (timestamp, provider, model, tokens_in, tokens_out, cost_micro, status_code, latency_ms, connection_id)
						VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
						time.Now().UTC().Format(time.RFC3339),
						"go-provider",
						"go-model",
						100+i,
						50+hIdx,
						10,
						200,
						42,
						"go-conn",
					)
					if execErr != nil {
						if strings.Contains(execErr.Error(), "SQLITE_BUSY") {
							goBusyErrors.Add(1)
						} else {
							t.Errorf("handle %d insert error: %v", hIdx, execErr)
						}
					} else {
						goWrites.Add(1)
					}
				}
			})
		}
		wg.Wait()

		if err := goDBPeer.Close(); err != nil {
			t.Fatalf("Close(peer): %v", err)
		}
		if err := goDB.Close(); err != nil {
			t.Fatalf("Close(): %v", err)
		}

		goDB2, err := Open(dbPath)
		if err != nil {
			t.Fatalf("Re-open: %v", err)
		}
		defer goDB2.Close()

		var totalCount int64
		if err := goDB2.QueryRow("SELECT COUNT(*) FROM call_logs").Scan(&totalCount); err != nil {
			t.Fatalf("COUNT: %v", err)
		}
		if goBusyErrors.Load() > 0 {
			t.Errorf("Go experienced %d SQLITE_BUSY errors, want 0", goBusyErrors.Load())
		}
		if totalCount != 2*writesPerHandle {
			t.Errorf("total rows = %d, want %d (writes=%d)", totalCount, 2*writesPerHandle, goWrites.Load())
		}
		return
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
	var nodeOut, nodeErr strings.Builder
	nodeCmd := exec.Command("node", nodeScript, dbPath, "50")
	nodeCmd.Dir = projectRoot
	nodeCmd.Stdout = &nodeOut
	nodeCmd.Stderr = &nodeErr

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
	var goOtherErrors []string
	insertStmt, err := goDB.Prepare(`INSERT INTO call_logs (timestamp, provider, model, tokens_in, tokens_out, cost_micro, status_code, latency_ms, connection_id)
		VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`)
	if err != nil {
		goDB.Close()
		t.Fatalf("Prepare: %v", err)
	}

	for i := range 50 {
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
			} else {
				goOtherErrors = append(goOtherErrors, err.Error())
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
			t.Fatalf("Node.js process exited with error: %v\nstdout: %s\nstderr: %s", err, nodeOut.String(), nodeErr.String())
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

	t.Logf("Go writes: %d, Go busy errors: %d, total rows: %d, node stdout: %s", goWrites, goBusyErrors, totalCount, strings.TrimSpace(nodeOut.String()))

	if goBusyErrors > 0 {
		t.Errorf("Go experienced %d SQLITE_BUSY errors, want 0", goBusyErrors)
	}
	if len(goOtherErrors) > 0 {
		t.Errorf("Go experienced %d non-busy insert errors: %v", len(goOtherErrors), goOtherErrors)
	}
	if strings.Contains(nodeOut.String(), "busyErrors") && !strings.Contains(nodeOut.String(), `"busyErrors":0`) && !strings.Contains(nodeOut.String(), "busyErrors: 0") {
		t.Errorf("Node.js reported busy errors: %s", nodeOut.String())
	}
	if goWrites != 50 {
		t.Errorf("Go writes = %d, want 50", goWrites)
	}
	if totalCount != 100 {
		t.Errorf("total rows = %d, want 100 (50 Go + 50 Node)", totalCount)
	}
}

// TestGoroutineLeakOnClose verifies that closing the DB does not leak
// goroutines. This is checked by counting goroutines before and after
// multiple open/close cycles.
func TestGoroutineLeakOnClose(t *testing.T) {
	defer goleak.VerifyNone(t)

	initialGoroutines := runtime.NumGoroutine()

	for range 10 {
		dir := t.TempDir()
		path := filepath.Join(dir, "test.sqlite")

		db, err := Open(path)
		if err != nil {
			t.Fatalf("Open(): %v", err)
		}

		// Do a small write.
		if _, err := db.Exec(`CREATE TABLE IF NOT EXISTS test (id INTEGER)`); err != nil {
			_ = db.Close()
			t.Fatalf("CREATE TABLE: %v", err)
		}
		if _, err := db.Exec(`INSERT INTO test (id) VALUES (1)`); err != nil {
			_ = db.Close()
			t.Fatalf("INSERT: %v", err)
		}

		if err := db.Close(); err != nil {
			t.Fatalf("Close(): %v", err)
		}
	}

	deadline := time.Now().Add(200 * time.Millisecond)
	finalGoroutines := runtime.NumGoroutine()
	for finalGoroutines-initialGoroutines > 5 && time.Now().Before(deadline) {
		time.Sleep(5 * time.Millisecond)
		finalGoroutines = runtime.NumGoroutine()
	}
	leaked := finalGoroutines - initialGoroutines

	t.Logf("Initial goroutines: %d, final: %d, leaked: %d", initialGoroutines, finalGoroutines, leaked)

	if leaked > 5 {
		t.Errorf("possible goroutine leak: %d goroutines remaining after close cycles", leaked)
	}
}

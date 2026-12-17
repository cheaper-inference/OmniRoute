package store

import (
	"database/sql"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"sync"

	_ "modernc.org/sqlite"
)

// DB wraps a *sql.DB with modernc.org/sqlite driver and applies the required
// PRAGMAs on open. It is safe for concurrent use.
type DB struct {
	*sql.DB
	path string
	mu   sync.Mutex
}

// Open opens (or creates) a SQLite database at the given path with the
// required WAL pragmas. Callers must defer Close().
func Open(path string) (*DB, error) {
	abs, err := filepath.Abs(path)
	if err != nil {
		return nil, fmt.Errorf("sqlite: resolve path: %w", err)
	}

	// Ensure the directory exists.
	if dir := filepath.Dir(abs); dir != "" {
		if err := os.MkdirAll(dir, 0o755); err != nil {
			return nil, fmt.Errorf("sqlite: mkdir %q: %w", dir, err)
		}
	}

	db, err := sql.Open("sqlite", abs)
	if err != nil {
		return nil, fmt.Errorf("sqlite: open %q: %w", abs, err)
	}

	// Apply PRAGMAs.
	for _, stmt := range []string{
		"PRAGMA journal_mode=WAL",
		"PRAGMA busy_timeout=5000",
		"PRAGMA synchronous=NORMAL",
		"PRAGMA foreign_keys=ON",
		"PRAGMA mmap_size=0",
	} {
		if _, err := db.Exec(stmt); err != nil {
			if closeErr := db.Close(); closeErr != nil {
				return nil, fmt.Errorf("sqlite: pragma %q: %w", stmt, errors.Join(err, closeErr))
			}
			return nil, fmt.Errorf("sqlite: pragma %q: %w", stmt, err)
		}
	}

	return &DB{DB: db, path: abs}, nil
}

// Close closes the database connection. It is safe to call multiple times.
func (db *DB) Close() error {
	db.mu.Lock()
	defer db.mu.Unlock()
	return db.DB.Close()
}

// Path returns the absolute path of the database file.
func (db *DB) Path() string {
	return db.path
}

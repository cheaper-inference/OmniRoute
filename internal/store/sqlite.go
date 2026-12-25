package store

import (
	"database/sql"
	"errors"
	"fmt"
	"net/url"
	"os"
	"path/filepath"
	"strings"
	"sync"

	_ "modernc.org/sqlite"
)

// sqliteDSN builds a modernc.org/sqlite file: URI carrying connection-local
// _pragma query parameters so every pooled or replacement connection inherits
// the same settings (Windows drive-letter paths included).
func sqliteDSN(absPath string, pragmas ...string) string {
	slashPath := filepath.ToSlash(absPath)
	if !strings.HasPrefix(slashPath, "/") {
		slashPath = "/" + slashPath
	}
	u := url.URL{
		Scheme: "file",
		Path:   slashPath,
	}
	q := u.Query()
	for _, p := range pragmas {
		q.Add("_pragma", p)
	}
	u.RawQuery = q.Encode()
	return u.String()
}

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

	dsn := sqliteDSN(abs,
		"busy_timeout(5000)",
		"synchronous(NORMAL)",
		"foreign_keys(1)",
		"mmap_size(0)",
	)
	db, err := sql.Open("sqlite", dsn)
	if err != nil {
		return nil, fmt.Errorf("sqlite: open %q: %w", abs, err)
	}

	// journal_mode=WAL is persistent at the database level; busy_timeout is
	// already active on every connection via the DSN _pragma above.
	if _, err := db.Exec("PRAGMA journal_mode=WAL"); err != nil {
		if closeErr := db.Close(); closeErr != nil {
			return nil, fmt.Errorf("sqlite: pragma %q: %w", "PRAGMA journal_mode=WAL", errors.Join(err, closeErr))
		}
		return nil, fmt.Errorf("sqlite: pragma %q: %w", "PRAGMA journal_mode=WAL", err)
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

package store

import (
	"fmt"

	"github.com/google/uuid"
)

// CallLog represents a call log row matching OmniRoute's real call_logs schema.
type CallLog struct {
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

// InsertCallLog inserts a single call log row.
func InsertCallLog(db *DB, log *CallLog) (string, error) {
	id := log.ID
	if id == "" {
		id = uuid.NewString()
	}
	if _, err := db.Exec(`
		INSERT INTO call_logs (id, timestamp, provider, model, tokens_in, tokens_out, status, duration, connection_id)
		VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
	`, id, log.Timestamp, log.Provider, log.Model, log.TokensIn, log.TokensOut, log.Status, log.Duration, log.ConnectionID); err != nil {
		return "", fmt.Errorf("logs: insert: %w", err)
	}
	return id, nil
}

// GetCallLogsByProvider returns call logs for a given provider, ordered by timestamp desc.
func GetCallLogsByProvider(db *DB, provider string, limit int) ([]*CallLog, error) {
	rows, err := db.Query(`
		SELECT id, timestamp, provider, model, tokens_in, tokens_out, COALESCE(status, 0), COALESCE(duration, 0), COALESCE(connection_id, '')
		FROM call_logs WHERE provider = ? ORDER BY timestamp DESC LIMIT ?
	`, provider, limit)
	if err != nil {
		return nil, fmt.Errorf("logs: get by provider: %w", err)
	}
	defer rows.Close()

	logs := make([]*CallLog, 0)
	for rows.Next() {
		var l CallLog
		if err := rows.Scan(&l.ID, &l.Timestamp, &l.Provider, &l.Model, &l.TokensIn, &l.TokensOut, &l.Status, &l.Duration, &l.ConnectionID); err != nil {
			return nil, fmt.Errorf("logs: scan: %w", err)
		}
		logs = append(logs, &l)
	}
	if err := rows.Err(); err != nil {
		return nil, fmt.Errorf("logs: iterate: %w", err)
	}
	return logs, nil
}

package store

import (
	"fmt"
)

// CallLog represents a call log row.
type CallLog struct {
	ID         int64
	Timestamp  string
	Provider   string
	Model      string
	TokensIn   int
	TokensOut  int
	CostMicro  int
	StatusCode int
	LatencyMs  int
}

// InsertCallLog inserts a single call log row.
func InsertCallLog(db *DB, log *CallLog) (int64, error) {
	result, err := db.Exec(`
		INSERT INTO call_logs (timestamp, provider, model, tokens_in, tokens_out, cost_micro, status_code, latency_ms)
		VALUES (?, ?, ?, ?, ?, ?, ?, ?)
	`, log.Timestamp, log.Provider, log.Model, log.TokensIn, log.TokensOut, log.CostMicro, log.StatusCode, log.LatencyMs)
	if err != nil {
		return 0, fmt.Errorf("logs: insert: %w", err)
	}
	id, err := result.LastInsertId()
	if err != nil {
		return 0, fmt.Errorf("logs: last insert id: %w", err)
	}
	return id, nil
}

// GetCallLogsByProvider returns call logs for a given provider, ordered by timestamp desc.
func GetCallLogsByProvider(db *DB, provider string, limit int) ([]*CallLog, error) {
	rows, err := db.Query(`
		SELECT id, timestamp, provider, model, tokens_in, tokens_out, cost_micro, status_code, latency_ms
		FROM call_logs WHERE provider = ? ORDER BY timestamp DESC LIMIT ?
	`, provider, limit)
	if err != nil {
		return nil, fmt.Errorf("logs: get by provider: %w", err)
	}
	defer rows.Close()

	logs := make([]*CallLog, 0)
	for rows.Next() {
		var l CallLog
		if err := rows.Scan(&l.ID, &l.Timestamp, &l.Provider, &l.Model, &l.TokensIn, &l.TokensOut, &l.CostMicro, &l.StatusCode, &l.LatencyMs); err != nil {
			return nil, fmt.Errorf("logs: scan: %w", err)
		}
		logs = append(logs, &l)
	}
	if err := rows.Err(); err != nil {
		return nil, fmt.Errorf("logs: iterate: %w", err)
	}
	return logs, nil
}

-- Bounded context window measurements. No prompts or objective text.
CREATE TABLE IF NOT EXISTS rollover_samples (
  seq INTEGER PRIMARY KEY,
  request_id TEXT UNIQUE NOT NULL,
  at INTEGER NOT NULL,
  snapshot TEXT NOT NULL,
  result TEXT
);

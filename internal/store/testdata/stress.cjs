const Database = require("better-sqlite3");
const path = process.argv[2];
const iterations = parseInt(process.argv[3] || "50", 10);

let busyErrors = 0;
let writes = 0;

const db = new Database(path, { readonly: false, fileMustExist: false });
db.pragma("journal_mode = WAL");
db.pragma("busy_timeout = 5000");
db.pragma("synchronous = NORMAL");
db.pragma("foreign_keys = ON");
db.pragma("mmap_size = 0");

db.exec(`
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
`);

const insert = db.prepare(`
  INSERT INTO call_logs (timestamp, provider, model, tokens_in, tokens_out, cost_micro, status_code, latency_ms, connection_id)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

for (let i = 0; i < iterations; i++) {
  try {
    insert.run(
      new Date().toISOString(),
      "node-provider",
      "node-model",
      100 + i,
      50 + i,
      10,
      200,
      42,
      "node-conn"
    );
    writes++;
  } catch (err) {
    if (err.message && err.message.includes("SQLITE_BUSY")) {
      busyErrors++;
    }
  }
}

db.close();
process.stdout.write(JSON.stringify({ busyErrors, writes }));

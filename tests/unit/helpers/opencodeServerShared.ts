// Shared by tests/unit/opencode-server-executor.test.ts (v1 server) and
// tests/unit/opencode-server-executor-v2.test.ts (v2 server). Keep it free of app
// imports: each suite sets its own DATA_DIR before loading the executor.

export type Json = Record<string, unknown>;

// Walks a parsed JSON value without `any`: returns undefined on any missing hop.
export function dig(value: unknown, ...path: Array<string | number>): unknown {
  let current = value;
  for (const key of path) {
    if (current === null || typeof current !== "object") return undefined;
    current = (current as Record<string | number, unknown>)[key];
  }
  return current;
}

export type Captured = { method: string; url: string; body: Json | null };

export const LEAKY_UPSTREAM_BODY =
  "Error: boom at /home/operator/.local/share/opencode/auth.json sk-live-SECRETSECRETSECRET12345 (stack: at Object.<anonymous> /srv/app.js:1:1)";

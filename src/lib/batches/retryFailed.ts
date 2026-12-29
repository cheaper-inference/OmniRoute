import type { RetryPlan } from "./types";

function parseCustomId(line: string): string | null {
  let parsed: unknown;
  try {
    parsed = JSON.parse(line);
  } catch {
    // Malformed rows cannot identify a request to retry.
    return null;
  }
  if (typeof parsed !== "object" || parsed === null || !("custom_id" in parsed)) return null;
  const id = parsed.custom_id;
  return typeof id === "string" && id.length > 0 ? id : null;
}

/**
 * Parse the error JSONL (output of a failed batch) and return a Set of custom_ids
 * that had errors.
 *
 * Each line of the error file has the shape:
 *   { "id": "...", "custom_id": "...", "error": { "code": "...", "message": "..." } }
 */
function parseErrorIds(errorJsonl: string): Set<string> {
  const out = new Set<string>();
  for (const line of errorJsonl.split(/\r?\n/)) {
    if (line.trim().length === 0) continue;
    const id = parseCustomId(line);
    if (id !== null) out.add(id);
  }
  return out;
}

/**
 * Build a retry plan: filter the original input JSONL to keep only the requests
 * whose `custom_id` appears in the error JSONL.
 *
 * This helper is **pure** — it does not fetch, read files, or write to disk.
 * The caller is responsible for:
 *   1. Fetching `GET /v1/files/{inputFileId}/content` → inputJsonl
 *   2. Fetching `GET /v1/files/{errorFileId}/content`  → errorJsonl
 *   3. Calling buildRetryPlan({ inputJsonl, errorJsonl })
 *   4. Uploading newJsonl via `POST /v1/files`
 *   5. Creating a new batch via `POST /v1/batches`
 */
export function buildRetryPlan(input: { inputJsonl: string; errorJsonl: string }): RetryPlan {
  const failed = parseErrorIds(input.errorJsonl);

  if (failed.size === 0) {
    return {
      failedCustomIds: [],
      retriableLines: 0,
      skippedLines: 0,
      newJsonl: "",
    };
  }

  const out: string[] = [];
  let skipped = 0;

  for (const line of input.inputJsonl.split(/\r?\n/)) {
    if (line.trim().length === 0) continue;
    const id = parseCustomId(line);
    if (id !== null && failed.has(id)) {
      out.push(line);
    } else {
      skipped++;
    }
  }

  return {
    failedCustomIds: Array.from(failed),
    retriableLines: out.length,
    skippedLines: skipped,
    newJsonl: out.join("\n") + (out.length > 0 ? "\n" : ""),
  };
}

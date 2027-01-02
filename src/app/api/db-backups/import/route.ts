import { NextResponse } from "next/server";
import path from "path";
import fs from "fs";
import os from "os";
import { SQLITE_FILE } from "@/lib/db/core";
import { DbFileInUseError } from "@/lib/db/restoreFileGuard";
import { openDatabaseAsync } from "@/lib/db/adapters/driverFactory";
import type { SqliteAdapter } from "@/lib/db/adapters/types";
import {
  backupDbFileAwaited,
  checkBeforeDbReplacementBackup,
  getTableNamesFromAdapter,
  countImportedRows,
  summarizeImportCandidate,
  replaceDbFile,
} from "@/lib/db/backup";
import {
  CREDENTIAL_IMPORT_FORBIDDEN_MESSAGE,
  requireOperatorCredential,
} from "@/lib/api/operatorCredential";
import { getSettings } from "@/lib/db/settings";
import { requireCurrentPassword } from "@/server/auth/currentPasswordGate";
import { setSystemPromptConfig } from "@omniroute/open-sse/services/systemPrompt.ts";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error";
import {
  readRequestBodyWithLimit,
  RequestBodyTooLargeError,
} from "@/shared/middleware/bodySizeGuard";

const DEFAULT_MAX_UPLOAD_MB = 100;
// Hard ceiling so a misconfigured/hostile value can't ask the route to buffer an
// unbounded file into memory.
const MAX_UPLOAD_MB_CEILING = 4096;

/**
 * Resolve the maximum accepted backup size (bytes) from the environment.
 *
 * Real databases bloat well past the historical 100 MB cap (#4719 — a 156 MB file that
 * VACUUMs down to 5 MB still can't be re-imported), so the limit is now operator-tunable
 * via `OMNIROUTE_DB_IMPORT_MAX_MB`. Invalid / out-of-range values fall back to the 100 MB
 * default and are clamped to a 4 GB ceiling.
 */
export function resolveMaxUploadSizeBytes(env: NodeJS.ProcessEnv = process.env): number {
  const raw = env.OMNIROUTE_DB_IMPORT_MAX_MB;
  const parsed = raw === undefined ? NaN : Number(raw);
  const mb =
    Number.isFinite(parsed) && parsed >= 1
      ? Math.min(Math.floor(parsed), MAX_UPLOAD_MB_CEILING)
      : DEFAULT_MAX_UPLOAD_MB;
  return mb * 1024 * 1024;
}

// Required tables that must exist in a valid OmniRoute database
const REQUIRED_TABLES = ["provider_connections", "provider_nodes", "combos", "api_keys"];

const DRY_RUN_TRUE = /^(1|true|yes)$/i;

/** `dryRun` is read from the query string or, for multipart uploads, a form field. */
export function isDryRunValue(value: unknown): boolean {
  return typeof value === "string" && DRY_RUN_TRUE.test(value.trim());
}

function badRequest(error: string): Response {
  return NextResponse.json({ error }, { status: 400 });
}

type Upload = { fileBuffer: Buffer; fileName: string; dryRun: boolean };

export async function readUpload(request: Request): Promise<Upload | Response> {
  const url = new URL(request.url);
  const queryDryRun = isDryRunValue(url.searchParams.get("dryRun"));
  const contentType = request.headers.get("content-type") || "";

  if (contentType.includes("multipart/form-data")) {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    if (!file) return badRequest("No file provided. Upload a .sqlite file.");
    return {
      fileBuffer: Buffer.from(await file.arrayBuffer()),
      fileName: file.name,
      dryRun: queryDryRun || isDryRunValue(formData.get("dryRun")),
    };
  }

  // Direct binary transfer to bypass Reverse Proxy / Next.js FormData parsing errors under chunked encoding (Bug #770)
  // Counted while streaming: a body without Content-Length skips the pipeline's
  // header check entirely, so this branch still needs a real ceiling.
  let buffer: Uint8Array;
  try {
    buffer = await readRequestBodyWithLimit(request, resolveMaxUploadSizeBytes());
  } catch (error) {
    if (error instanceof RequestBodyTooLargeError) {
      return tooLargeResponse();
    }
    throw error;
  }
  if (buffer.byteLength === 0) return badRequest("No file content provided.");
  return {
    fileBuffer: Buffer.from(buffer),
    fileName: url.searchParams.get("filename") || "import.sqlite",
    dryRun: queryDryRun,
  };
}

function tooLargeResponse(): Response {
  const maxUploadSize = resolveMaxUploadSizeBytes();
  return NextResponse.json(
    {
      error:
        `File too large. Maximum allowed size is ${maxUploadSize / (1024 * 1024)} MB. ` +
        `Set OMNIROUTE_DB_IMPORT_MAX_MB to raise it, or VACUUM the database before exporting.`,
    },
    { status: 413 }
  );
}

function validateUploadShape(fileName: string, fileSize: number): Response | null {
  if (!fileName.endsWith(".sqlite")) {
    return badRequest("Invalid file type. Only .sqlite files are accepted.");
  }
  const maxUploadSize = resolveMaxUploadSizeBytes();
  if (fileSize > maxUploadSize) {
    return tooLargeResponse();
  }
  if (fileSize < 4096) return badRequest("File too small to be a valid SQLite database.");
  return null;
}

type CandidateSummary = ReturnType<typeof summarizeImportCandidate>;

/**
 * Open the uploaded file read-only and validate it: SQLite integrity and the required
 * OmniRoute tables. Returns what a real import would load, or the 400 to send.
 *
 * Uses the resilient driver factory (better-sqlite3 → node:sqlite → sql.js) rather than a
 * direct `better-sqlite3` import: in the packaged Electron app that native module is absent
 * from the standalone server's node_modules (#3025).
 */
async function inspectCandidate(tmpPath: string): Promise<CandidateSummary | Response> {
  let testDb: SqliteAdapter | null = null;
  try {
    testDb = await openDatabaseAsync(tmpPath, { readonly: true });
    const result = testDb.pragma("integrity_check") as Array<{ integrity_check?: string }>;
    if (result[0]?.integrity_check !== "ok") {
      return badRequest("Database integrity check failed. The file may be corrupted.");
    }

    const tables = getTableNamesFromAdapter(testDb);
    const missingTables = REQUIRED_TABLES.filter((t) => !tables.includes(t));
    if (missingTables.length > 0) {
      return badRequest(`Invalid OmniRoute database. Missing tables: ${missingTables.join(", ")}`);
    }
    return summarizeImportCandidate(testDb, tables);
  } catch (e) {
    return badRequest(`Invalid database file: ${sanitizeErrorMessage(e)}`);
  } finally {
    if (testDb) testDb.close();
  }
}

/** Swap the validated upload in for the live database and report what is now loaded. */
async function replaceLiveDatabase(tmpPath: string, fileName: string): Promise<Response> {
  await checkBeforeDbReplacementBackup();

  // Take the pre-import snapshot and wait for it to finish. It is mandatory (routine
  // backup switches and the hourly throttle do not apply), and a failure aborts the
  // import before any live data is touched.
  const safetyCopy = await backupDbFileAwaited("pre-import", { mandatory: true });

  try {
    await replaceDbFile(tmpPath, SQLITE_FILE!);
  } catch (error) {
    if (error instanceof DbFileInUseError) throw error;
    console.error("[API] Error replacing the database during import:", error);
    const recovery = safetyCopy
      ? ` A safety copy of the previous database was saved as ${safetyCopy.filename}.`
      : "";
    return NextResponse.json(
      { error: `Import failed: ${sanitizeErrorMessage(error)}.${recovery}` },
      { status: 500 }
    );
  }
  const { connCount, nodeCount, comboCount, keyCount } = countImportedRows();

  console.log(
    `[DB] Imported database from upload: ${connCount} connections, ${nodeCount} nodes, ${comboCount} combos, ${keyCount} API keys`
  );

  // The DB was replaced wholesale — re-hydrate the in-memory Global System Prompt so it
  // reflects the imported settings without requiring a restart (#2470).
  try {
    const importedSettings = await getSettings();
    if (importedSettings.systemPrompt) {
      setSystemPromptConfig(importedSettings.systemPrompt);
    }
  } catch {
    // non-fatal: import succeeded; system prompt will hydrate on next restart
  }

  return NextResponse.json({
    imported: true,
    filename: fileName,
    connectionCount: connCount,
    nodeCount,
    comboCount,
    apiKeyCount: keyCount,
  });
}

/**
 * POST /api/db-backups/import — Upload a .sqlite file to replace the current database.
 *
 * Accepts multipart/form-data with a single "file" field containing the .sqlite backup,
 * or the raw file bytes (`?filename=` names it). Validates integrity, schema, and required
 * tables before replacing the active database.
 *
 * `dryRun=true` (query string, or a multipart `dryRun` field) runs the same validation and
 * returns what WOULD be imported, without the pre-import backup or touching the live
 * database.
 *
 * 🔒 Operator-only: dashboard session, the machine-bound local CLI credential (so
 *    `omniroute sync import` on the server host needs no API key), or login disabled. API
 *    keys of any scope and `oma_` access tokens get 403 — same boundary as the exports: a
 *    machine credential must not be able to replace the database. The dry run goes through
 *    the same guard. The upload brings its own login settings, so a dashboard session also
 *    sends the current password (`x-omniroute-current-password`, percent-encoded) when one is
 *    set; the dry run does not need it.
 */
export async function POST(request: Request) {
  const operatorVerdict = await requireOperatorCredential(request, {
    forbiddenMessage: CREDENTIAL_IMPORT_FORBIDDEN_MESSAGE,
  });
  if (operatorVerdict.ok === false) return operatorVerdict.response;
  let tmpDir: string | null = null;

  try {
    const upload = await readUpload(request);
    if (upload instanceof Response) return upload;
    const { fileBuffer, fileName, dryRun } = upload;

    const shapeError = validateUploadShape(fileName, fileBuffer.length);
    if (shapeError) return shapeError;

    if (!dryRun) {
      const denied = await requireCurrentPassword(
        request,
        operatorVerdict.operator,
        "db_backup.import"
      );
      if (denied) return denied;
    }

    // Stage the upload in a fresh private directory (mkdtemp: random name, mode 0700),
    // like the export routes. A fixed name under the shared tmpdir could be guessed and
    // pre-created or symlinked by another local user; "wx" refuses to reuse or follow
    // anything already at the final path component, and 0600 keeps the copied
    // credentials private.
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-import-"));
    const tmpPath = path.join(tmpDir, "import.sqlite");
    fs.writeFileSync(tmpPath, fileBuffer, { mode: 0o600, flag: "wx" });

    const summary = await inspectCandidate(tmpPath);
    if (summary instanceof Response) return summary;

    if (dryRun) {
      return NextResponse.json({
        dryRun: true,
        valid: true,
        imported: false,
        filename: fileName,
        sizeBytes: fileBuffer.length,
        connectionCount: summary.connCount,
        nodeCount: summary.nodeCount,
        comboCount: summary.comboCount,
        apiKeyCount: summary.keyCount,
        schemaVersion: summary.schemaVersion,
      });
    }

    return await replaceLiveDatabase(tmpPath, fileName);
  } catch (error) {
    if (error instanceof DbFileInUseError) {
      return NextResponse.json({ error: sanitizeErrorMessage(error) }, { status: 409 });
    }
    console.error("[API] Error importing database:", error);
    return NextResponse.json({ error: sanitizeErrorMessage(error) }, { status: 500 });
  } finally {
    // Remove the staging directory and everything in it.
    if (tmpDir) {
      try {
        fs.rmSync(tmpDir, { recursive: true, force: true });
      } catch {
        /* best effort */
      }
    }
  }
}

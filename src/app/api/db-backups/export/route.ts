import { NextResponse } from "next/server";
import path from "path";
import fs from "fs";
import os from "os";
import {
  scrubSystemApiKeySecretsInCopy,
  tryAcquireExportCopySlot,
} from "@/lib/db/exportCopyRunner";
import { getDbInstance, SQLITE_FILE } from "@/lib/db/core";
import {
  CREDENTIAL_EXPORT_FORBIDDEN_MESSAGE,
  requireOperatorCredential,
} from "@/lib/api/operatorCredential";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error";

/**
 * GET /api/db-backups/export — Download the current database as a .sqlite file.
 *
 * Uses SQLite's native backup API to create a consistent snapshot,
 * removes system API key secrets and prefixes, then streams the attachment.
 *
 * 🔒 Operator-only: dashboard session, local CLI, or login disabled. API keys (any scope)
 *    and `oma_` access tokens get 403. The file carries all other stored credentials.
 */
export async function GET(request: Request) {
  const operatorVerdict = await requireOperatorCredential(request, {
    forbiddenMessage: CREDENTIAL_EXPORT_FORBIDDEN_MESSAGE,
  });
  if (operatorVerdict.ok === false) return operatorVerdict.response;
  const releaseExportSlot = tryAcquireExportCopySlot();
  if (!releaseExportSlot) {
    return NextResponse.json(
      { error: "Another database export is already running" },
      { status: 429, headers: { "Retry-After": "60" } }
    );
  }
  try {
    if (!SQLITE_FILE || !fs.existsSync(SQLITE_FILE)) {
      return NextResponse.json({ error: "Database file not found" }, { status: 404 });
    }

    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    const exportFilename = `omniroute-backup-${timestamp}.sqlite`;
    // Use mkdtempSync (exclusive creation, random suffix) instead of a
    // deterministic timestamp path — a predictable path lets a local
    // attacker pre-place a symlink and redirect the write (TOCTOU).
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-backup-"));
    const tmpPath = path.join(tmpDir, "backup.sqlite");

    try {
      await getDbInstance().backup(tmpPath);
      await scrubSystemApiKeySecretsInCopy(tmpPath, request.signal);
    } catch (backupError) {
      fs.rmSync(tmpDir, { recursive: true, force: true });
      throw backupError;
    }

    const { size: fileSize } = fs.statSync(tmpPath);
    const readStream = fs.createReadStream(tmpPath);

    // Cleanup temp dir (and everything in it) on completion, error, or client abort
    const cleanup = () => {
      readStream.destroy();
      fs.rm(tmpDir, { recursive: true, force: true }, () => {});
    };
    request.signal.addEventListener("abort", cleanup, { once: true });

    const webStream = new ReadableStream({
      start(controller) {
        readStream.on("data", (chunk) => controller.enqueue(chunk));
        readStream.on("end", () => {
          controller.close();
          cleanup();
        });
        readStream.on("error", (err) => {
          controller.error(err);
          cleanup();
        });
      },
      cancel() {
        cleanup();
      },
    });

    return new Response(webStream, {
      status: 200,
      headers: {
        "Content-Type": "application/octet-stream",
        "Content-Disposition": `attachment; filename="${exportFilename}"`,
        "Content-Length": String(fileSize),
        "Cache-Control": "no-cache, no-store",
      },
    });
  } catch (error) {
    console.error("[API] Error exporting database:", error);
    return NextResponse.json({ error: sanitizeErrorMessage(error) }, { status: 500 });
  } finally {
    releaseExportSlot();
  }
}

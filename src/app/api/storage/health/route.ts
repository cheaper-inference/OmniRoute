import { NextResponse } from "next/server";
import path from "path";
import { readdir, stat } from "fs/promises";
import { resolveDataDir } from "@/lib/dataPaths";
import {
  getAppLogRetentionDays,
  getCallLogMaxTotalBytes,
  getCallLogsTableMaxRows,
  getProxyLogsTableMaxRows,
} from "@/lib/logEnv";
import { getDbBackupMaxFiles, getDbBackupRetentionDays } from "@/lib/db/backup";
import { resolveCallLogRetentionDays } from "@/lib/usage/callLogRetention";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error";

/**
 * GET /api/storage/health — Return database storage information.
 * Provides: driver, dbPath, sizeBytes, lastBackupAt, retentionDays
 */
export async function GET() {
  try {
    const dataDir = resolveDataDir({});
    const dbFilePath = path.join(dataDir, "storage.sqlite");
    const backupsDir = path.join(dataDir, "db_backups");

    // Get DB file size
    let sizeBytes = 0;
    try {
      const fileStat = await stat(dbFilePath);
      sizeBytes = fileStat.size;
    } catch {
      /* ignore */
    }

    // Get last backup info
    let lastBackupAt = null;
    let backupCount = 0;
    try {
      const files = (await readdir(backupsDir))
        .filter((f) => f.startsWith("db_") && f.endsWith(".sqlite"))
        .sort()
        .reverse();
      backupCount = files.length;
      if (files.length > 0) {
        const latestStat = await stat(path.join(backupsDir, files[0]));
        lastBackupAt = latestStat.mtime.toISOString();
      }
    } catch {
      /* ignore */
    }

    // Get the display path (abbreviated with ~)
    const homeDir = process.env.HOME || process.env.USERPROFILE || "";
    const displayPath = dbFilePath.startsWith(homeDir)
      ? "~" + dbFilePath.slice(homeDir.length)
      : dbFilePath;

    return NextResponse.json({
      driver: "sqlite",
      dbPath: displayPath,
      sizeBytes,
      lastBackupAt,
      backupCount,
      retentionDays: {
        app: getAppLogRetentionDays(),
        call: resolveCallLogRetentionDays(),
      },
      tableMaxRows: {
        callLogs: getCallLogsTableMaxRows(),
        proxyLogs: getProxyLogsTableMaxRows(),
      },
      callLogsMaxTotalBytes: getCallLogMaxTotalBytes(),
      backupRetention: {
        maxFiles: getDbBackupMaxFiles(),
        days: getDbBackupRetentionDays(),
      },
      dataDir: dataDir.startsWith(homeDir) ? "~" + dataDir.slice(homeDir.length) : dataDir,
    });
  } catch (error) {
    console.error("[API] Error getting storage health:", error);
    return NextResponse.json({ error: sanitizeErrorMessage(error) }, { status: 500 });
  }
}

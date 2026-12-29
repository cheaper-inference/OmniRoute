import fs from "fs";
import path from "path";
import { execSync } from "child_process";
import { eraseRefusalReason, resolveDataDir } from "../../bin/cli/data-dir.mjs";

const args = process.argv.slice(2);
const fullUninstall = args.includes("--full");
const uninstallAlreadyInProgress =
  process.env.OMNIROUTE_SKIP_UNINSTALL_HOOK === "1" ||
  process.env.npm_lifecycle_event === "uninstall";

console.log("🛑 OmniRoute Uninstaller");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");

// Same resolution as the app: DATA_DIR, then ~/.omniroute, %APPDATA%\omniroute or
// $XDG_CONFIG_HOME/omniroute (bin/cli/data-dir.mjs mirrors src/lib/dataPaths.ts).
const dataDir = resolveDataDir();

// --full erases dataDir recursively. Stop before anything runs when that would take a
// filesystem root or the home directory with it.
const eraseRefusal = fullUninstall ? eraseRefusalReason(dataDir) : null;
if (eraseRefusal) {
  console.error(`⛔ Refusing to erase ${dataDir}: ${eraseRefusal}. Nothing was changed.`);
  console.error("   Point DATA_DIR at the OmniRoute data directory, then run this again.");
  process.exit(1);
}

// 1. Stop PM2 process if it exists
try {
  console.log("Stopping and removing background PM2 processes...");
  execSync("pm2 delete omniroute 2>/dev/null", { stdio: "ignore" });
} catch {
  // It's perfectly fine if pm2 is not installed or the process doesn't exist.
}

// 2. Local AppData / Config Folder cleanup (Only on Full Uninstall)

/**
 * True for a <file>.meta.json written by src/shared/services/backupService.ts. A file that is
 * not JSON is not one of them; a file that cannot be read throws, so the caller keeps the data
 * directory instead of erasing backups it could not inspect.
 */
function isClientBackupMeta(metaPath) {
  const raw = fs.readFileSync(metaPath, "utf8");
  let meta;
  try {
    meta = JSON.parse(raw);
  } catch {
    return false;
  }
  return typeof meta?.toolId === "string" && typeof meta?.originalPath === "string";
}

/**
 * The client configuration backups the dashboard writes before Apply and Reset, one folder
 * per tool under <DATA_DIR>/backups/. Database backups share that folder and are left out.
 */
function findClientBackupDirs(dir) {
  const root = path.join(dir, "backups");
  let entries;
  try {
    entries = fs.readdirSync(root, { withFileTypes: true });
  } catch (error) {
    // Only a missing backups folder means there is nothing to keep.
    if (error?.code === "ENOENT") return [];
    throw error;
  }
  return entries
    .filter((entry) => entry.isDirectory())
    .map((entry) => path.join(root, entry.name))
    .filter((toolDir) =>
      fs
        .readdirSync(toolDir)
        .some((name) => name.endsWith(".meta.json") && isClientBackupMeta(path.join(toolDir, name)))
    )
    .sort();
}

function restrictToOwner(target) {
  const stat = fs.lstatSync(target);
  if (stat.isSymbolicLink()) return;
  if (stat.isDirectory()) {
    fs.chmodSync(target, 0o700);
    for (const name of fs.readdirSync(target)) restrictToOwner(path.join(target, name));
  } else {
    fs.chmodSync(target, 0o600);
  }
}

/**
 * Copies the client backups to a folder next to the data directory, readable only by the
 * user, and returns where they went. Nothing is restored: a backup replaces the whole file,
 * which could undo edits made after it was taken.
 */
function keepClientBackups(dir) {
  const sources = findClientBackupDirs(dir);
  if (sources.length === 0) return null;
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const destination = path.join(path.dirname(dir), `${path.basename(dir)}-client-backups-${stamp}`);
  fs.mkdirSync(destination, { recursive: true, mode: 0o700 });
  for (const source of sources) {
    fs.cpSync(source, path.join(destination, path.basename(source)), { recursive: true });
  }
  restrictToOwner(destination);
  return { destination, tools: sources.map((source) => path.basename(source)) };
}

if (fullUninstall) {
  console.log(`🧹 Full Uninstall selected. Erasing database and files at: ${dataDir}`);
  if (!fs.existsSync(dataDir)) {
    console.log("ℹ️ Data directory did not exist. Skipping.");
  } else {
    let kept = null;
    let keepFailed = false;
    try {
      kept = keepClientBackups(dataDir);
    } catch (error) {
      keepFailed = true;
      process.exitCode = 1;
      console.warn(
        `⚠️ Could not copy the client configuration backups out of ${dataDir}: ${error.message}`
      );
      console.warn(
        "   The data directory was left in place. Copy its backups folder, then run this again."
      );
    }
    if (kept) {
      console.log(
        `📦 Kept the client configuration backups (${kept.tools.join(", ")}) at: ${kept.destination}`
      );
      console.log(
        "   They were not restored. They can hold API keys and tokens: delete the folder when you no longer need it."
      );
    }
    if (!keepFailed) {
      try {
        fs.rmSync(dataDir, { recursive: true, force: true });
        console.log("✅ Data directory removed.");
      } catch (error) {
        process.exitCode = 1;
        console.warn("⚠️ Failed to remove data directory:", error.message);
      }
    }
  }
} else {
  console.log(`💾 Keeping data files at: ${dataDir} intact.`);
}

// 3. NPM uninstall
if (uninstallAlreadyInProgress) {
  console.log("ℹ️ npm uninstall is already in progress. Skipping nested uninstall command.");
} else {
  console.log("🗑️ Removing npm package...");
  try {
    execSync("npm uninstall -g omniroute", {
      stdio: "inherit",
      env: {
        ...process.env,
        OMNIROUTE_SKIP_UNINSTALL_HOOK: "1",
      },
    });
    console.log("\n✅ OmniRoute has been successfully uninstalled from your system.");
    if (!fullUninstall) {
      console.log(`ℹ️ Your configurations and databases were preserved in ${dataDir}.`);
    }
  } catch (error) {
    process.exitCode = 1;
    console.warn(
      "⚠️ Failed to remove npm package. You might need to run this command with 'sudo'."
    );
  }
}

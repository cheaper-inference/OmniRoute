import { t } from "../i18n.mjs";

type Level = "DEBUG" | "INFO" | "WARNING" | "ERROR";

/** Only catalog messages belong in diagnostics. Keep structured results on stdout. */
export function logFork(key: string, level: Level = "INFO", quiet = false) {
  if (level === "DEBUG" && process.env.OMNIROUTE_FORK_DEBUG !== "1") return;
  if (quiet && (level === "INFO" || level === "DEBUG")) return;
  process.stderr.write(new Date().toISOString() + " " + level + " " + t("fork." + key) + "\n");
}

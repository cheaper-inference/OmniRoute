function parseBooleanSetting(value: unknown, mode: "strict" | "import"): boolean | null {
  if (typeof value === "boolean") return value;
  if (typeof value === "number") return !Number.isNaN(value) && value !== 0;
  if (typeof value !== "string") return null;

  const normalized = value.trim().toLowerCase();
  if (normalized === "1" || normalized === "true") return true;
  if (normalized === "0" || normalized === "false") return false;
  if (mode === "import") {
    if (normalized === "yes" || normalized === "on") return true;
    if (normalized === "no" || normalized === "off") return false;
  }
  return null;
}

/**
 * Lenient boolean parsing shared by the settings readers.
 *
 * The dashboard (`getUserDatabaseSettings`) and the request path
 * (`resolveCallLogPipelineEnabled`) must agree on what a stored value means,
 * otherwise the panel can show a toggle as on while requests ignore it.
 * Returns null when the value is not a recognizable boolean.
 */
export function toBooleanSetting(value: unknown): boolean | null {
  return parseBooleanSetting(value, "import");
}

/**
 * Strict reader for settings whose truthiness turns on data collection.
 *
 * The lenient parser above accepts "yes" and "on", which is right for an
 * explicit import but wrong for a read path: a non-canonical value left in the
 * database would start capture without anyone saving the setting. Reading the
 * panel and the request path through this parser keeps them in agreement while
 * leaving the previous effective behaviour (off) in place until an operator
 * writes the setting again.
 */
export function toStrictBooleanSetting(value: unknown): boolean | null {
  return parseBooleanSetting(value, "strict");
}

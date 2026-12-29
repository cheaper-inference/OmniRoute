import { getDbInstance } from "../core";

/** Every key_value namespace that can hide a model, whatever its modality. */
const HIDDEN_STATE_NAMESPACES = ["modelCompatOverrides", "customModels"] as const;

function mayHideModel(entry: unknown): boolean {
  if (!entry || typeof entry !== "object") return true;
  const { isHidden, hiddenModalities } = entry as {
    isHidden?: unknown;
    hiddenModalities?: unknown;
  };
  if (isHidden) return true;
  if (!hiddenModalities) return false;
  return typeof hiddenModalities !== "object" || Object.values(hiddenModalities).some(Boolean);
}

/**
 * False only when no stored override and no custom model hides anything, for any modality.
 * A row that cannot be read counts as hidden, so a caller that skips work on `false` never
 * drops a hidden model.
 */
export function hasAnyHiddenModel(): boolean {
  try {
    const rows = getDbInstance()
      .prepare("SELECT value FROM key_value WHERE namespace IN (?, ?)")
      .all(...HIDDEN_STATE_NAMESPACES) as Array<{ value: string }>;
    return rows.some(({ value }) => {
      const entries: unknown = JSON.parse(value);
      return !Array.isArray(entries) || entries.some(mayHideModel);
    });
  } catch {
    return true;
  }
}

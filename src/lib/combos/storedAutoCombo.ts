import {
  isBuiltInAutoRoute,
  yieldsToSavedCombo,
} from "@omniroute/open-sse/services/autoCombo/builtinCatalog";
import { getCachedComboByName } from "@/lib/db/readCache";
import { isReservedComboName } from "./autoNames";

export async function getStoredAutoComboByName(name: string) {
  const exact = await getCachedComboByName(name);
  if (Array.isArray(exact?.models) && exact.models.length > 0) return exact;
  const { getComboByNameInsensitive } = await import("@/lib/db/combos");
  const insensitive = await getComboByNameInsensitive(name);
  return Array.isArray(insensitive?.models) && insensitive.models.length > 0 ? insensitive : null;
}

/** Whether a saved combo can answer for this reserved name. */
export function canStoredComboServe(model: string): boolean {
  return isReservedComboName(model) && (!isBuiltInAutoRoute(model) || yieldsToSavedCombo(model));
}

/** The names a saved combo can have to answer for `model`, in order. */
function storedAutoComboNames(model: string): string[] {
  return [model, `auto/best-${model.slice("auto/".length)}`];
}

/** The built-in ids to list: an id that one of the saved combos answers for is left out. */
export function withoutSavedComboIds(
  ids: Iterable<string>,
  savedCombos: readonly { name?: unknown; models?: unknown }[]
): string[] {
  const savedNames = new Set(
    savedCombos
      .filter(({ models }) => Array.isArray(models) && models.length > 0)
      .map(({ name }) => String(name).toLowerCase())
  );
  const isSaved = (id: string) => storedAutoComboNames(id).some((name) => savedNames.has(name));
  return [...ids].filter((id) => !yieldsToSavedCombo(id) || !isSaved(id));
}

/**
 * Resolve a reserved request that is served by a saved route. Whoever needs to know what answers for
 * a name asks here: null leaves the name to the built-in router, or to nobody.
 */
export async function resolveStoredAutoCombo(model: string) {
  if (!canStoredComboServe(model)) return null;
  for (const name of storedAutoComboNames(model)) {
    const combo = await getStoredAutoComboByName(name);
    if (combo) return combo;
  }
  return null;
}

/** The saved combo that answers in place of the built-in route of its name. */
export async function getComboOverBuiltInRoute(model: string) {
  return yieldsToSavedCombo(model) ? resolveStoredAutoCombo(model) : null;
}

/** Whether the built-in router serves `model`. */
export async function isServedByBuiltInRoute(model: string): Promise<boolean> {
  return isBuiltInAutoRoute(model) && !(await getComboOverBuiltInRoute(model));
}

/**
 * Whether the media of a request keeps to the accounts and costs of the built-in route `model`.
 * It also does when the saved combo cannot be read: anyone else could be a paid account.
 */
export async function followsBuiltInRoute(model: string): Promise<boolean> {
  return isServedByBuiltInRoute(model).catch(() => true);
}

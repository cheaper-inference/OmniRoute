import { getRequestConfig } from "next-intl/server";
import { cookies, headers } from "next/headers";
import { LOCALES, DEFAULT_LOCALE, LOCALE_COOKIE, LOCALE_ALIASES } from "./config";
import { resolveRequestedLocale } from "./resolveRequestedLocale";

const FALLBACK_LOCALE = "en";

/**
 * Sentinel prefix written by `scripts/i18n/sync-ui-keys.mjs` when backfilling a
 * locale file with an untranslated key: `__MISSING__:<english value>`. Kept in
 * sync manually with the scripts (plain .mjs, no shared TS module) — see
 * `scripts/i18n/sync-ui-keys.mjs` and `scripts/i18n/check-ui-keys-coverage.mjs`.
 */
export const PLACEHOLDER_PREFIX = "__MISSING__:";

function isUntranslatedPlaceholder(value: unknown): boolean {
  return typeof value === "string" && value.startsWith(PLACEHOLDER_PREFIX);
}

/**
 * Deep merge that mutates `target` with values from `source`.
 * If both have an object at the same key, recurse.
 * Otherwise prefer the existing value in `target` (locale-specific wins) —
 * unless the target value is an untranslated `__MISSING__:` sentinel written
 * by the i18n sync script, in which case it is treated as absent so the
 * clean English fallback value wins instead (#7258).
 */
export function deepMergeFallback(
  target: Record<string, unknown>,
  source: Record<string, unknown>
): Record<string, unknown> {
  for (const [key, sourceValue] of Object.entries(source)) {
    // Guard against prototype pollution from a crafted locale message tree.
    if (key === "__proto__" || key === "constructor" || key === "prototype") continue;
    const targetValue = target[key];
    if (
      sourceValue !== null &&
      typeof sourceValue === "object" &&
      !Array.isArray(sourceValue) &&
      targetValue !== null &&
      typeof targetValue === "object" &&
      !Array.isArray(targetValue)
    ) {
      deepMergeFallback(
        targetValue as Record<string, unknown>,
        sourceValue as Record<string, unknown>
      );
    } else if (targetValue === undefined || isUntranslatedPlaceholder(targetValue)) {
      target[key] = sourceValue;
    }
  }
  return target;
}

function setNestedValue(target: Record<string, unknown>, dottedKey: string, value: unknown): void {
  const segments = dottedKey.split(".");
  let cursor: Record<string, unknown> = target;

  for (let index = 0; index < segments.length; index += 1) {
    const segment = segments[index];
    if (
      !segment ||
      segment === "__proto__" ||
      segment === "constructor" ||
      segment === "prototype"
    ) {
      return;
    }

    if (index === segments.length - 1) {
      cursor[segment] = value;
      return;
    }

    const next = cursor[segment];
    if (next && typeof next === "object" && !Array.isArray(next)) {
      cursor = next as Record<string, unknown>;
      continue;
    }

    const created: Record<string, unknown> = {};
    cursor[segment] = created;
    cursor = created;
  }
}

export function normalizeComplianceEventTypes(
  messages: Record<string, unknown>
): Record<string, unknown> {
  const compliance =
    messages.compliance &&
    typeof messages.compliance === "object" &&
    !Array.isArray(messages.compliance)
      ? (messages.compliance as Record<string, unknown>)
      : null;
  const eventTypes =
    compliance?.eventTypes &&
    typeof compliance.eventTypes === "object" &&
    !Array.isArray(compliance.eventTypes)
      ? (compliance.eventTypes as Record<string, unknown>)
      : null;

  if (!compliance || !eventTypes) return messages;

  const normalizedEventTypes: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(eventTypes)) {
    if (key.includes(".")) {
      setNestedValue(normalizedEventTypes, key, value);
    } else {
      normalizedEventTypes[key] = value;
    }
  }

  return {
    ...messages,
    compliance: {
      ...compliance,
      eventTypes: normalizedEventTypes,
    },
  };
}

/**
 * Webpack builds load each locale catalog as its raw JSON text (`asset/source`
 * rule in next.config.mjs) so the compiler does not hold every catalog as an
 * object tree; Turbopack, tsx and Node still hand back the parsed object.
 * Accept both.
 */
export function parseLocaleMessages(source: unknown): Record<string, unknown> {
  return (typeof source === "string" ? JSON.parse(source) : source) as Record<string, unknown>;
}

type CatalogImporter = (locale: string) => Promise<unknown>;

/**
 * Parses each locale's catalog once and then returns the same object for the
 * life of the process, the lifetime the module cache gave the parsed JSON
 * before. In `next dev` an edited catalog still shows up: the rebuild
 * re-evaluates this module, and with it the cache.
 */
export function createLocaleMessagesLoader(importCatalog: CatalogImporter) {
  const parsed = new Map<string, Record<string, unknown>>();
  return async function loadLocaleMessages(locale: string): Promise<Record<string, unknown>> {
    const cached = parsed.get(locale);
    if (cached) return cached;
    const messages = parseLocaleMessages(await importCatalog(locale));
    parsed.set(locale, messages);
    return messages;
  };
}

const loadLocaleMessages = createLocaleMessagesLoader(
  async (locale) => (await import(`./messages/${locale}.json`)).default
);

const normalizedCache = new WeakMap<Record<string, unknown>, Record<string, unknown>>();

export function getNormalizedLocaleMessages(
  messages: Record<string, unknown>
): Record<string, unknown> {
  const cached = normalizedCache.get(messages);
  if (cached) return cached;
  let normalized = normalizeComplianceEventTypes(messages);
  const analytics = normalized.analytics;
  if (analytics && typeof analytics === "object" && "searchAnalyticsFreeTier" in analytics) {
    const note = analytics.searchAnalyticsFreeTier;
    // Use the English quota message until the locale has both interpolation parameters.
    if (typeof note === "string" && (!note.includes("{list}") || !note.includes("{total}"))) {
      normalized = {
        ...normalized,
        analytics: { ...analytics, searchAnalyticsFreeTier: undefined },
      };
    }
  }
  normalizedCache.set(messages, normalized);
  return normalized;
}

export default getRequestConfig(async () => {
  const cookieStore = await cookies();
  let locale: string = cookieStore.get(LOCALE_COOKIE)?.value || "";

  if (!locale) {
    const headerStore = await headers();
    locale = headerStore.get("x-locale") || "";
  }

  locale = resolveRequestedLocale(locale, LOCALES, LOCALE_ALIASES, DEFAULT_LOCALE);

  const rawLocaleMessages = await loadLocaleMessages(locale);
  const localeMessages = getNormalizedLocaleMessages(rawLocaleMessages);

  // When the active locale is the fallback (EN), return immediately without cloning or merging
  if (locale === FALLBACK_LOCALE) {
    return {
      locale,
      messages: localeMessages,
    };
  }

  // G1: fall back to EN for any missing key. EN is loaded only once per request
  // and only when the active locale is not EN itself (no-op).
  const rawFallbackMessages = await loadLocaleMessages(FALLBACK_LOCALE);
  const fallbackMessages = getNormalizedLocaleMessages(rawFallbackMessages);
  let messages = deepMergeFallback({ ...localeMessages }, fallbackMessages);

  // 4. Merge EN as namespace-level fallback for locales that are missing new namespaces.
  //    Only applied when the active locale is not EN (avoids a redundant import).
  //    Merging is shallow at the top-level namespace key — if a namespace is already
  //    present in the locale file it is kept as-is; missing namespaces fall back to EN.
  //    This ensures new namespaces (e.g. cliCode, cliAgents, acpAgents, cliCommon added
  //    in plan 14 F9) are displayed in English for the 39 non-EN/non-pt-BR locales until
  //    translations are shipped.
  if (locale !== DEFAULT_LOCALE && DEFAULT_LOCALE !== FALLBACK_LOCALE) {
    const rawEnMessages = await loadLocaleMessages(DEFAULT_LOCALE);
    const enMessages = getNormalizedLocaleMessages(rawEnMessages);
    messages = { ...enMessages, ...messages };
  }

  return {
    locale,
    messages,
  };
});

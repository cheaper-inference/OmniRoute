/**
 * How an API answer shows a stored proxy, and the inverse step for a client that sends the answer
 * back. No database and no environment here: the dashboard imports this file too.
 */
type JsonRecord = Record<string, unknown>;

/** What a stored proxy credential reads as in an API answer. */
export const REDACTED_SECRET = "***";
const PROXY_SECRET_FIELDS = ["username", "password", "relayAuth"] as const;
const PROXY_SCHEME_RE = /^\s*[a-z][a-z0-9+.-]*:\/\//i;

function asRecord(value: unknown): JsonRecord | null {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : null;
}

/**
 * A proxy address with the username and password of its sign-in part redacted. It works on the
 * text, so an address that is not a valid URL is redacted as well.
 */
export function redactProxyUrl(value: string): string {
  const start = PROXY_SCHEME_RE.exec(value)?.[0].length ?? 0;
  const end = value.lastIndexOf("@");
  if (end < start) return value;
  const signIn = value
    .slice(start, end)
    .split(/:(.*)/s, 2)
    .map((part) => (part ? REDACTED_SECRET : ""))
    .join(":");
  return `${value.slice(0, start)}${signIn}${value.slice(end)}`;
}

/** A proxy value as an API answer shows it. It is a copy: the stored value keeps its credentials. */
export function redactProxyValue(proxy: unknown): unknown {
  if (typeof proxy === "string") return redactProxyUrl(proxy);
  const stored = asRecord(proxy);
  if (!stored) return proxy;
  const out: JsonRecord = { ...stored };
  for (const field of PROXY_SECRET_FIELDS) {
    if (out[field]) out[field] = REDACTED_SECRET;
  }
  return out;
}

/** `providerSpecificData.accountProxies` as an API answer shows it. */
export function redactAccountProxies(entries: unknown[]): unknown[] {
  return entries.map((entry) => {
    const account = asRecord(entry);
    return account?.proxy ? { ...account, proxy: redactProxyValue(account.proxy) } : entry;
  });
}

/** Whether two proxies have the same type, host and port, as the form or the database has them. */
export function isSameProxyAddress(one: JsonRecord, other: JsonRecord): boolean {
  const text = (value: unknown) =>
    String(value ?? "")
      .trim()
      .toLowerCase();
  return ["type", "host", "port"].every((field) => text(one[field]) === text(other[field]));
}

/**
 * The account proxies that a client sends back. A placeholder becomes the stored value of the same
 * account while the proxy address is the same. Otherwise it is dropped, so a stored password never
 * goes to another address. Entries with one account and one address are told apart by their order,
 * counted from the last one, which is the one in use.
 */
export function keepStoredAccountProxySecrets(incoming: unknown, stored: unknown): unknown {
  if (!Array.isArray(incoming)) return incoming;
  const accounts = Array.isArray(stored) ? stored : [];
  return incoming.map((entry, index) => {
    const account = asRecord(entry);
    const proxy = asRecord(account?.proxy);
    if (!account || !proxy) return entry;
    const isSameEntry = (item: unknown) =>
      asRecord(item)?.fingerprint === account.fingerprint &&
      isSameProxyAddress(proxy, asRecord(asRecord(item)?.proxy) ?? {});
    const later = incoming.slice(index + 1).filter(isSameEntry).length;
    const known = asRecord(asRecord(accounts.filter(isSameEntry).at(-1 - later))?.proxy);
    const kept: JsonRecord = { ...proxy };
    for (const field of PROXY_SECRET_FIELDS) {
      if (kept[field] !== REDACTED_SECRET) continue;
      if (known?.[field]) kept[field] = known[field];
      else delete kept[field];
    }
    return { ...account, proxy: kept };
  });
}

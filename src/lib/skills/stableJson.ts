import { createHash } from "node:crypto";

const REJECT_MSG = "Value cannot be represented as canonical JSON";

function usesTwoUnits(code: number, index: number, length: number): boolean {
  // Preserve the existing treatment of a leading surrogate with any following unit.
  return code >= 0xd800 && code <= 0xdbff && index + 1 < length;
}

function codePointCompare(a: string, b: string): number {
  let index = 0;
  while (index < a.length && index < b.length) {
    const left = a.charCodeAt(index);
    const right = b.charCodeAt(index);
    const leftPair = usesTwoUnits(left, index, a.length);
    const rightPair = usesTwoUnits(right, index, b.length);
    if (leftPair !== rightPair) return leftPair ? 1 : -1;
    const difference = leftPair
      ? (left - right) * 0x400 + a.charCodeAt(index + 1) - b.charCodeAt(index + 1)
      : left - right;
    if (difference !== 0) return difference;
    index += leftPair ? 2 : 1;
  }
  return a.length - b.length;
}

function rejectAccessor(value: object, key: string | number): void {
  const descriptor = Object.getOwnPropertyDescriptor(value, key);
  if (descriptor && (descriptor.get || descriptor.set)) throw new TypeError(REJECT_MSG);
}

function stringifyArray(value: unknown[], seen: Set<unknown>): string {
  const len = value.length;
  for (let i = 0; i < len; i++) {
    if (!(i in value)) throw new TypeError(REJECT_MSG);
  }
  for (let i = 0; i < len; i++) rejectAccessor(value, i);
  const items = value.map((v) => canonicalStringify(v, seen));
  seen.delete(value);
  return `[${items.join(",")}]`;
}

function stringifyObject(value: object, seen: Set<unknown>): string {
  // Reject non-plain objects: Date, Map, Set, class instances, etc.
  const proto = Object.getPrototypeOf(value);
  if (proto !== Object.prototype && proto !== null) {
    throw new TypeError(REJECT_MSG);
  }

  // Plain object: check for accessors on any own key, then sort by code point
  const keys = Object.keys(value);
  for (const key of keys) rejectAccessor(value, key);
  keys.sort(codePointCompare);
  const pairs = keys.map(
    (k) => `${JSON.stringify(k)}:${canonicalStringify((value as Record<string, unknown>)[k], seen)}`
  );
  seen.delete(value);
  return `{${pairs.join(",")}}`;
}

function canonicalStringify(value: unknown, seen: Set<unknown>): string {
  if (typeof value === "number") {
    // Normalize -0 to 0
    const normalized = Object.is(value, -0) ? 0 : value;
    if (!Number.isFinite(normalized)) throw new TypeError(REJECT_MSG);
    return String(normalized);
  }

  if (typeof value === "string") return JSON.stringify(value);
  if (typeof value === "boolean") return String(value);
  if (value === null) return "null";

  if (typeof value === "object") {
    if (seen.has(value)) throw new TypeError(REJECT_MSG);
    seen.add(value);

    return Array.isArray(value) ? stringifyArray(value, seen) : stringifyObject(value, seen);
  }

  throw new TypeError(REJECT_MSG);
}

export function canonicalJson(value: unknown): string {
  return canonicalStringify(value, new Set());
}

export function canonicalJsonSha256(value: unknown): string {
  const json = canonicalJson(value);
  return createHash("sha256").update(json, "utf8").digest("hex");
}

export function deriveToolRequestIdentity(input: {
  apiKeyId: string;
  stableClientRequestId: string | null;
  skillRequestId: string;
  postInjectionBody: Record<string, unknown>;
}): string {
  const stableKey = input.stableClientRequestId ?? input.skillRequestId;
  const bodyDigest = canonicalJsonSha256(input.postInjectionBody);
  return `${input.apiKeyId}:${stableKey}:${bodyDigest}`;
}

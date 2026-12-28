import { AsyncLocalStorage } from "node:async_hooks";
import { randomBytes } from "node:crypto";

export interface HardwareScope {
  summary: () => { intranet: number; official: number; relay: number };
  protect: (
    provider: string,
    connection: string | undefined,
    url: string,
    init: RequestInit
  ) => RequestInit;
  bind: (caller: unknown, session: string | null | undefined) => void;
  recordOmission: (text: string) => string;
  restoreOmissionsInJson: (jsonText: string) => string;
  stripOmissionsInJson: (jsonText: string) => string;
}

const OMISSION_MARKER_RE = /\{\{HW_OMIT_[0-9a-f]{16}_\d+\}\}/g;
const MAX_SCOPE_OMISSIONS = 4096;
const OMITTED_LITERAL = "[hardware omitted]";

// Keeps unsealable hardware segments in request memory only. Payloads carry unguessable
// markers instead of raw text, so direct-fetch executors never receive raw hardware.
export function createOmissionLedger() {
  const scopeSalt = randomBytes(8).toString("hex");
  const entries = new Map<string, string>();
  let seq = 0;
  const record = (text: string): string => {
    if (entries.size >= MAX_SCOPE_OMISSIONS) return OMITTED_LITERAL;
    const marker = `{{HW_OMIT_${scopeSalt}_${++seq}}}`;
    entries.set(marker, text);
    return marker;
  };
  const restoreInJson = (jsonText: string): string =>
    jsonText.replace(OMISSION_MARKER_RE, (marker) => {
      const value = entries.get(marker);
      if (value === undefined) return marker;
      return JSON.stringify(value).slice(1, -1);
    });
  const stripInJson = (jsonText: string): string =>
    jsonText.replace(OMISSION_MARKER_RE, (marker) =>
      entries.has(marker) ? OMITTED_LITERAL : marker
    );
  return { record, restoreInJson, stripInJson };
}

// The same request can cross several separately bundled server modules.
const key = Symbol.for("omniroute.hardware.request.v1");
const host = globalThis as typeof globalThis & { [key]?: AsyncLocalStorage<HardwareScope> };
const storage = (host[key] ??= new AsyncLocalStorage<HardwareScope>());

export const currentHardwareScope = () => storage.getStore();

export function withHardwareScope<T>(policy: HardwareScope, handler: () => T): T {
  return storage.run(policy, handler);
}

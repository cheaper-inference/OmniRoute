import { closeSync, constants, fstatSync, openSync, readSync } from "node:fs";
import { isAbsolute } from "node:path";
import { z } from "zod";
import {
  createOmissionLedger,
  currentHardwareScope,
  withHardwareScope,
  type HardwareScope,
} from "@omniroute/open-sse/utils/hardwareScope.ts";
import { getActiveRequestTokenVault } from "@/lib/pii/tokenVault";
import { hardwareRulesSchema, type HardwareMask } from "./hardwarePrivacy";
import {
  cloneAndMaskRequestPayload,
  reversibleVaultPiiTokenize,
  PIIMaskerGuardrail,
} from "./piiMasker";
import { redactCredentials } from "./credentialMasker";
import { getProcessStore } from "@/shared/utils/processSingleton";

const destination = z.strictObject({
  provider: z.string().min(1),
  connectionId: z.string().min(1),
  endpoint: z.string().url(),
  tier: z.union([z.literal(0), z.literal(1)]),
});
const policySchema = hardwareRulesSchema.extend({
  destinations: z.array(destination).max(256).optional(),
});
export type HardwarePolicy = z.infer<typeof policySchema>;

/** Read once per server startup, never from a caller-supplied path. */
export function readHardwarePolicy(path: string): HardwarePolicy {
  if (!isAbsolute(path)) throw new Error("Expected an absolute hardware policy path");
  let fd: number | null = null;
  try {
    fd = openSync(path, constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK);
    const file = fstatSync(fd);
    if (
      !file.isFile() ||
      file.size > 2 ** 20 ||
      file.size === 0 ||
      (file.mode & 0o077) !== 0 ||
      (file.uid !== 0 && file.uid !== process.getuid?.())
    )
      throw new Error();
    const data = Buffer.alloc(file.size + 1);
    if (readSync(fd, data, 0, data.length, 0) !== file.size) throw new Error();
    return policySchema.parse(JSON.parse(data.toString("utf8", 0, file.size)));
  } catch {
    throw new Error("Invalid or insecure hardware policy file");
  } finally {
    if (fd !== null) closeSync(fd);
  }
}

function identity(provider: string, connection: string, url: string) {
  return JSON.stringify([provider, connection, url]);
}

interface HardwareRuntimeStore {
  active: ReturnType<typeof prepareHardwarePolicy> | null;
  pinnedGuards: WeakMap<HardwareScope, PIIMaskerGuardrail>;
}

// First caller's factory initializes the shared box once; later module copies reuse it.
function runtimeStore(): HardwareRuntimeStore {
  return getProcessStore<HardwareRuntimeStore>("hardware.policy.runtime.v1", () => ({
    active: null,
    pinnedGuards: new WeakMap<HardwareScope, PIIMaskerGuardrail>(),
  }));
}

function parseHardwareInit(init: RequestInit): { body: Record<string, unknown>; headers: Headers } {
  if (typeof init.body !== "string") throw new Error("Expected hardware-protected JSON");
  const headers = new Headers(init.headers);
  if (headers.has("content-encoding")) throw new Error("Expected uncompressed request");
  let body: unknown;
  try {
    body = JSON.parse(init.body);
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error();
  } catch {
    throw new Error("Invalid hardware-protected JSON");
  }
  return { body: body as Record<string, unknown>, headers };
}

function resolveTargetTier(
  approved: Map<string, number>,
  provider: string,
  connection: string | undefined,
  url: string
) {
  return connection ? (approved.get(identity(provider, connection, url)) ?? 2) : 2;
}

function selectHardwareMask(
  scan: HardwareMask,
  vault: ReturnType<typeof getActiveRequestTokenVault>,
  tier: number,
  bound: boolean,
  principal: string | undefined
): HardwareMask {
  if (tier === 0 && vault && bound && principal) {
    return (text, pii) => vault.restoreHardware(pii(redactCredentials(text).text));
  }
  return scan;
}

function buildMaskedInit(
  init: RequestInit,
  headers: Headers,
  payload: unknown,
  modified: boolean,
  mapOmission?: (value: string, jsonMode: boolean) => string
): RequestInit {
  if (!modified && !mapOmission) return { ...init, redirect: "error" };
  let replaced = false;
  // The outer serializer escapes restored text exactly once. An arguments string
  // contains another JSON document, so its replacement also needs inner escaping.
  // Using a replacer preserves data properties and avoids cloning the whole body.
  const body = JSON.stringify(payload, (key, value: unknown) => {
    if (typeof value !== "string" || !mapOmission) return value;
    const next = mapOmission(value, key === "arguments" || key === "partial_json");
    replaced ||= next !== value;
    return next;
  });
  if (!modified && !replaced) return { ...init, redirect: "error" };
  headers.delete("content-length");
  return { ...init, headers, body, redirect: "error" };
}

export function requestHardwareGuard() {
  const scope = currentHardwareScope();
  return scope && runtimeStore().pinnedGuards.get(scope);
}

function prepareHardwarePolicy(input: HardwarePolicy) {
  const { destinations = [], ...rules } = policySchema.parse(input);
  const approved = new Map<string, number>();
  for (const row of destinations) {
    const url = new URL(row.endpoint);
    const key = identity(row.provider, row.connectionId, row.endpoint);
    if (
      url.username ||
      url.password ||
      url.search ||
      url.hash ||
      url.href !== row.endpoint ||
      (url.protocol !== "https:" && !(row.tier === 0 && url.protocol === "http:")) ||
      approved.has(key)
    )
      throw new Error("Invalid hardware destination");
    approved.set(key, row.tier);
  }
  const guard = new PIIMaskerGuardrail({ hardware: rules });
  function createScope(): HardwareScope {
    let principal: string | undefined;
    let session: string | undefined;
    let bound = false;
    const counts = { intranet: 0, official: 0, relay: 0 };
    const ledger = createOmissionLedger();
    return {
      summary: () => ({ ...counts }),
      recordOmission: ledger.record,
      bind(caller, label) {
        if (bound) return;
        bound = true;
        principal = typeof caller === "string" ? caller : undefined;
        session = label ?? undefined;
      },
      protect(provider, connection, url, init) {
        const { body, headers } = parseHardwareInit(init);
        const tier = resolveTargetTier(approved, provider, connection, url);
        const vault = getActiveRequestTokenVault();
        const scan = guard.forHardwareRequest({
          apiKeyInfo: { id: principal },
          clientSessionId: session,
          tokenVault: vault,
        });
        const mask = selectHardwareMask(scan, vault, tier, bound, principal);
        const result = cloneAndMaskRequestPayload(
          body,
          reversibleVaultPiiTokenize(vault),
          mask,
          true
        );
        const tierZeroRestore = tier === 0 && Boolean(vault) && bound && Boolean(principal);
        const mapOmission = ledger.hasEntries()
          ? tierZeroRestore
            ? ledger.restoreValue
            : ledger.stripValue
          : undefined;
        counts[tier === 0 ? "intranet" : tier === 1 ? "official" : "relay"]++;
        return buildMaskedInit(init, headers, result.payload, result.modified, mapOmission);
      },
    };
  }
  return { guard, createScope };
}

export function installHardwarePolicy(
  input: HardwarePolicy | null,
  register: (guard: PIIMaskerGuardrail) => void
) {
  const next = input === null ? null : prepareHardwarePolicy(input);
  register(next?.guard ?? new PIIMaskerGuardrail());
  runtimeStore().active = next;
}

export function withHardwarePrivacy<T>(handler: () => T): T {
  const store = runtimeStore();
  if (!store.active || currentHardwareScope()) return handler();
  const scope = store.active.createScope();
  store.pinnedGuards.set(scope, store.active.guard);
  return withHardwareScope(scope, handler);
}

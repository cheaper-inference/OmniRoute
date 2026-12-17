import { resolveFeatureFlag } from "@/shared/utils/featureFlags";
import { AsyncLocalStorage } from "node:async_hooks";
import { getProcessStore } from "@/shared/utils/processSingleton";
import type { LocalToolRefusalState } from "@omniroute/open-sse/utils/noReplayResponse";
import type { GuardrailContext, GuardrailToolCall, InboundGuardMode } from "../base";
import { type WorkspaceHint, type WorkspaceRootSource, noWorkspaceHint } from "./workspace";

const flag = "INBOUND_TOOL_GUARD_MODE";

function isInboundGuardMode(value: unknown): value is InboundGuardMode {
  return value === "off" || value === "monitor" || value === "block" || value === "neutralize";
}

function readInboundGuardMode(): InboundGuardMode {
  const value = resolveFeatureFlag(flag);
  if (isInboundGuardMode(value)) return value;
  try {
    console.warn(flag, { count: 1 });
  } catch {
    // A diagnostic must not change the configured fallback.
  }
  return "off";
}

export const inboundGuardName = "inbound-tool-guard";
type Entry = {
  pipeline: NonNullable<GuardrailContext["inboundGuardPipeline"]>;
  format: Exclude<GuardrailToolCall["protocol"], "internal">;
};
type EnabledMode = Exclude<InboundGuardMode, "off">;
/**
 * The request's fixed inspection basis. `mode`, `workspaceRoot` and `rootSource` are captured from
 * the original request before any masking, so a later flag flip or rewritten body cannot widen
 * what this request is inspected against. `disabled` is expressed by the scope's absence.
 */
type InboundSnapshot = Readonly<
  Entry & {
    mode: EnabledMode;
    workspaceRoot: string | null;
    rootSource: WorkspaceRootSource | null;
  }
>;
type InboundScope = Readonly<{
  snapshot: InboundSnapshot;
  refusal: LocalToolRefusalState;
  policyAbort?: AbortController;
}>;

type Pending = Entry & {
  mode: EnabledMode;
  refusal: LocalToolRefusalState;
  // Undefined until authorization. Null means this request was exempted.
  sealed?: InboundScope | null;
};

// An off marker pins the initial decision without allocating inspection state. The store is
// resolved on first use so importing this module allocates nothing.
const requestStore = () =>
  getProcessStore("inboundToolGuardRequests", () => new AsyncLocalStorage<Pending | "off">());

export function withInboundGuardScope<T>(entry: Entry, dispatch: () => T): T {
  if (requestStore().getStore() !== undefined) return dispatch();
  const mode = readInboundGuardMode();
  if (mode === "off") return requestStore().run("off", dispatch);
  const { pipeline, format } = entry;
  return requestStore().run({ pipeline, format, mode, refusal: { reason: null } }, dispatch);
}

export function sealInboundScope(
  disabled: readonly string[],
  hint: WorkspaceHint | (() => WorkspaceHint) = noWorkspaceHint
): InboundScope | undefined {
  const request = requestStore().getStore();
  if (!request || request === "off") return undefined;
  if (request.sealed !== undefined) return request.sealed ?? undefined;
  if (disabled.includes(inboundGuardName)) {
    request.sealed = null;
    return undefined;
  }
  // A lazy hint keeps request-driven work off the disabled and off paths entirely.
  const resolved = typeof hint === "function" ? hint() : hint;
  const { pipeline, format, mode, refusal } = request;
  request.sealed = Object.freeze({
    snapshot: Object.freeze({
      pipeline,
      format,
      mode,
      workspaceRoot: resolved.root,
      rootSource: resolved.source,
    }),
    refusal,
    policyAbort: mode === "monitor" ? undefined : new AbortController(),
  });
  return request.sealed;
}

export function currentInboundScope(): InboundScope | undefined {
  const request = requestStore().getStore();
  return request && request !== "off" ? (request.sealed ?? undefined) : undefined;
}

export function scopedInboundMode(): InboundGuardMode | undefined {
  const request = requestStore().getStore();
  if (request === undefined) return undefined;
  if (request === "off" || request.sealed === null) return "off";
  return request.mode;
}

export function nativeInboundMode(disabled: readonly string[]): InboundGuardMode {
  if (disabled.includes(inboundGuardName)) return "off";
  return scopedInboundMode() ?? readInboundGuardMode();
}

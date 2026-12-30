/**
 * chatCore plugin onRequest gate (chatCore god-file decomposition, slice 2 — design after #15709).
 *
 * Wraps runPluginOnRequestHook (pluginOnRequest.ts) with the handler-side outcome that used to be
 * inline in handleChatCore: a blocked request becomes the labelled 403 `plugin_block` result, and
 * a hook-rewritten body replaces the request body only when the hook returned a truthy body.
 * The hook result is a patch with fixed scope: `stream` keeps its admitted value, and a changed
 * `model` must be one the API key may use, else the request is blocked.
 */

import { runPluginOnRequestHook } from "./pluginOnRequest.ts";

export type PluginRequestGateResult<TBody> =
  | {
      blocked: true;
      result: {
        success: boolean;
        status: number;
        errorType: string;
        errorCode: string;
        error: string;
        response: Response;
      };
    }
  | { blocked: false; body: TBody | unknown };

// Account failover calls handleChatCore again for the same client request, and a plugin counts
// client requests, not attempts. A plain pass-through is therefore remembered per client request
// (the headers snapshot chat.ts builds once) and target. A block or a rewrite is never remembered:
// the next attempt gets the plugin's answer again.
// A hook that rewrites the body in place and returns the same object is a rewrite too: a
// failover attempt can get its own top-level copy of the body (chat.ts copies it when it rewrites
// the model), which would miss the edit. It is detected by comparing the body's top-level property
// references before and after the hook (cheap, no serialization). Nested in-place edits are shared
// with such a copy, so they still reach the next attempt.
// shortcut: a caller with no headers snapshot is never remembered; upgrade if one needs it.
const passedThrough = new WeakMap<object, Set<string>>();

function topLevelSnapshot(body: unknown): unknown[] | null {
  if (!body || typeof body !== "object") return null;
  return Object.entries(body as Record<string, unknown>).flat();
}

function keepsTopLevel(before: unknown[] | null, body: unknown): boolean {
  const after = topLevelSnapshot(body);
  if (before === null || after === null) return before === after;
  return before.length === after.length && before.every((value, i) => Object.is(value, after[i]));
}

type GateArgs = Parameters<typeof runPluginOnRequestHook>[0];

// Label the source: this 403 is our own policy decision, not the provider rejecting us.
// Unlabelled, it is indistinguishable from a real upstream 403 and gets the connection banned.
function pluginBlock(response: Response) {
  return {
    blocked: true as const,
    result: {
      success: false,
      status: 403,
      errorType: "plugin_block",
      errorCode: "plugin_block",
      error: "Request blocked by plugin",
      response,
    },
  };
}

const modelDeniedResponse = () =>
  new Response(
    JSON.stringify({ error: { message: "Request blocked by plugin", type: "plugin_block" } }),
    { status: 403, headers: { "Content-Type": "application/json" } }
  );

async function modelPatchAllowed(apiKeyInfo: unknown, model: unknown): Promise<boolean> {
  if (!apiKeyInfo) return true; // no key, no model policy
  try {
    const { isModelAllowedForKeyInfo } = await import("@/lib/db/apiKeys");
    return await isModelAllowedForKeyInfo(
      apiKeyInfo as Parameters<typeof isModelAllowedForKeyInfo>[0],
      String(model)
    );
  } catch {
    return false; // fail closed
  }
}

function restoreField(out: Record<string, unknown>, key: string, value: unknown) {
  if (value === undefined) delete out[key];
  else out[key] = value;
}

/** The patched body, or null when it names a model the key may not use. */
async function scopePatch(
  patched: unknown,
  inPlace: boolean,
  admitted: { stream: unknown; model: unknown },
  args: GateArgs
): Promise<unknown> {
  if (!patched || typeof patched !== "object") return patched;
  const cur = patched as Record<string, unknown>;
  if (cur.stream === admitted.stream && cur.model === admitted.model) return patched;
  const deny = (what: string) =>
    args.log?.info?.("PLUGIN", `plugin_body_patch_denied: onRequest hook changed ${what}`);
  if (cur.model !== admitted.model && cur.model != null) {
    if (!(await modelPatchAllowed(args.apiKeyInfo, cur.model))) {
      deny("model to one the API key may not use");
      return null;
    }
  }
  const out = inPlace ? cur : { ...cur };
  if (cur.stream !== admitted.stream) {
    deny("stream; admitted value kept");
    restoreField(out, "stream", admitted.stream);
  }
  if (cur.model == null && admitted.model != null) {
    deny("model to nothing; admitted value kept");
    restoreField(out, "model", admitted.model);
  }
  return out;
}

export async function runPluginRequestGate<TBody>(
  args: Omit<GateArgs, "body"> & { body: TBody }
): Promise<PluginRequestGateResult<TBody>> {
  const owner = args.headers ?? null;
  const key = `${args.provider}\u0000${args.model}`;
  if (owner && passedThrough.get(owner)?.has(key)) return { blocked: false, body: args.body };
  const before = owner ? topLevelSnapshot(args.body) : null;
  // Snapshot before the hooks run: a hook can also mutate the shared body in place.
  const shared = (args.body ?? {}) as Record<string, unknown>;
  const admitted = { stream: shared.stream, model: shared.model };
  const pluginGate = await runPluginOnRequestHook(args);
  if (pluginGate.blocked === true) return pluginBlock(pluginGate.response);
  const patched = pluginGate.body || args.body;
  const scoped = await scopePatch(patched, patched === args.body, admitted, args);
  if (scoped === null) return pluginBlock(modelDeniedResponse());
  if (patched !== args.body) return { blocked: false, body: scoped };
  if (owner && keepsTopLevel(before, args.body)) {
    passedThrough.set(owner, (passedThrough.get(owner) ?? new Set()).add(key));
  }
  return { blocked: false, body: args.body };
}

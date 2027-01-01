import { createHash } from "node:crypto";
import { getMemorySettings } from "@/lib/memory/settings";
import { memoriesCurrent, type MemoryRef } from "@/lib/memory/snapshot";
import { skillRegistry } from "@/lib/skills/registry";
import { allowsAutomaticPrefixCaching } from "../../utils/cacheControlPolicy.ts";
import type { injectMemoryAndSkills } from "./memorySkillsInjection.ts";

type Inject = typeof injectMemoryAndSkills;
type Input = Parameters<Inject>[0];
type Scope = {
  session?: string | null;
  principal?: string | null;
  enabled: boolean;
};
type Snapshot = { stamp: string; expires: number; data: string; refs: MemoryRef[] };
const prefixes = new Map<string, Snapshot>();
const idle = 60 * 60 * 1000;
const hash = (value: unknown) => createHash("sha256").update(JSON.stringify(value)).digest("hex");

async function policy(owner: string) {
  const settings = await getMemorySettings();
  if (settings.skillsEnabled) await skillRegistry.loadFromDatabase(owner);
  const skills = settings.skillsEnabled
    ? skillRegistry.list(owner).map((s) => [s.id, s.version, s.enabled, s.mode, s.updatedAt])
    : [];
  return { settings, revision: hash([settings, skills]) };
}

function incompatible(input: Input) {
  const { provider, body } = input;
  return (
    input.backgroundReason ||
    provider !== "llama-cpp" ||
    input.sourceFormat !== "openai" ||
    input.targetFormat !== "openai" ||
    !allowsAutomaticPrefixCaching(input.connectionCacheOverride) ||
    body.cache_prompt === false ||
    !Array.isArray(body.messages) ||
    body.system != null ||
    (body.tools != null && !Array.isArray(body.tools))
  );
}
type Policy = Awaited<ReturnType<typeof policy>>;
function snapshot(
  result: Awaited<ReturnType<Inject>>,
  current: Policy,
  tools: unknown[],
  messages: unknown[]
) {
  const { messages: out, tools: merged = [] } = result.body;
  if (
    !Array.isArray(out) ||
    !Array.isArray(merged) ||
    !result.memorySettings ||
    result.memorySettings.enabled !== current.settings.enabled ||
    result.memorySettings.skillsEnabled !== current.settings.skillsEnabled ||
    !sameTools(merged, tools)
  )
    return null;
  let cursor = 0;
  const extra: unknown[] = [];
  for (const m of out) {
    if (cursor < messages.length && m === messages[cursor]) cursor++;
    else if (m?.role === "system" && typeof m.content === "string") extra.push(m);
    else return null;
  }
  if (cursor !== messages.length) return null;
  return JSON.stringify({
    extra,
    memoryIndex: extra.indexOf(result.memorySlot),
    added: merged.slice(tools.length),
    memoryText: result.memoryText,
    builtinToolNames: result.builtinToolNames,
    injectedCustomSkillNames: result.injectedCustomSkillNames,
  });
}
function reusablePrefix(
  key: string,
  stamp: string,
  owner: string,
  audit: { refreshed: boolean; missing: number }
) {
  const cached = prefixes.get(key);
  if (cached?.stamp === stamp) {
    if (memoriesCurrent(owner, cached.refs, audit)) return cached;
    audit.refreshed = true;
  }
  prefixes.delete(key);
  return null;
}

function newPrefix(data: string | null, stamp: string, refs: MemoryRef[] = []) {
  if (!data || Buffer.byteLength(data) + Buffer.byteLength(JSON.stringify(refs)) > 128 * 1024)
    return null;
  return { data, stamp, refs, expires: 0 };
}

function firstTurn(messages: Record<string, unknown>[]) {
  const first = messages.findIndex((m) => m?.role === "user");
  if (first < 0) return -1;
  const content = messages.findLast((m) => m?.role === "user")?.content;
  const latest = Array.isArray(content) ? content.map((p) => p?.text ?? "").join("") : content;
  if (typeof latest === "string" && /^\s*\/skills?\b/i.test(latest)) return -1;

  return first;
}
// Only snapshot additions made by the injector. Never retain the client's history,
// promote messages by matching their text, or reuse a previous request body.
export async function grevPrefix(
  inject: Inject,
  scope: Scope,
  input: Input,
  check = policy
): ReturnType<Inject> {
  const { body, memoryOwnerId: owner, provider, effectiveModel } = input;
  const messages = body.messages;
  if (!enabled(scope, input) || !owner || incompatible(input) || !Array.isArray(messages))
    return inject(input);
  const first = firstTurn(messages);
  if (first < 0) return inject(input);
  const now = Date.now();
  expirePrefixes(now);
  const key = hash([
    scope.principal,
    owner,
    scope.session,
    provider,
    effectiveModel,
    body.stream === true,
  ]);
  const current = await check(owner).catch(() => null);
  if (!current) {
    prefixes.delete(key);
    return inject(input);
  }
  const tools = Array.isArray(body.tools) ? body.tools : [];
  const stamp = hash([current.revision, messages.slice(0, first + 1), tools]);
  const audit = { refreshed: false, missing: 0 };
  let cached = reusablePrefix(key, stamp, owner, audit);
  if (!cached) {
    const result = await inject({ ...input, grevCachingEnabled: true });
    cached = newPrefix(snapshot(result, current, tools, messages), stamp, result.memoryRefs);
    if (!cached) return result;
  }
  prefixes.delete(key);
  if (prefixes.size >= 128) prefixes.delete(prefixes.keys().next().value!);
  cached.expires = now + idle;
  prefixes.set(key, cached);
  const { extra, added, memoryIndex, ...metadata } = JSON.parse(cached.data);
  return {
    ...metadata,
    ...(memoryIndex >= 0 ? { memorySlot: extra[memoryIndex] } : {}),
    ...audit,
    memorySettings: current.settings,
    body: {
      ...body,
      messages: [...messages.slice(0, first), ...extra, ...messages.slice(first)],
      ...(added.length ? { tools: [...tools, ...added] } : {}),
    },
  };
}

function enabled(scope: Scope, input: Input) {
  return (
    !!scope.enabled && input.grevCachingEnabled !== false && !!scope.principal && !!scope.session
  );
}
function sameTools(merged: unknown[], tools: unknown[]) {
  return merged.length >= tools.length && tools.every((tool, i) => tool === merged[i]);
}
function expirePrefixes(now: number) {
  for (const [key, entry] of prefixes) if (entry.expires <= now) prefixes.delete(key);
}

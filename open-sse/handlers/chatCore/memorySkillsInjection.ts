import { retrieveMemories } from "@/lib/memory/retrieval";
import { injectedMemoryRefs, type MemoryRef } from "@/lib/memory/snapshot";
import {
  getMemorySettings,
  DEFAULT_MEMORY_SETTINGS,
  toMemoryRetrievalConfig,
} from "@/lib/memory/settings";
import {
  formatMemoryContext,
  injectMemory,
  shouldInjectMemory,
  type InjectMemoryOptions,
} from "@/lib/memory/injection";
import { injectSkillsWithMetadata } from "@/lib/skills/injection";
import { buildMemoryToolsForProvider } from "@/lib/skills/memoryBuiltins";
import { skillRegistry } from "@/lib/skills/registry";
import { FORMATS } from "../../translator/formats.ts";
import { chatStrictForResponses } from "../../translator/helpers/toolStrict.ts";
import {
  detectCachingContext,
  type CachingDetectionContext,
} from "../../services/compression/cachingAware.ts";
import {
  allowsAutomaticPrefixCaching,
  type ConnectionCacheOverride,
  type GeminiPromptCacheMode,
} from "../../utils/cacheControlPolicy.ts";

type MemorySkillsLogger = { debug?: (...args: unknown[]) => void } | null | undefined;

export interface MemorySkillsInjectionResult {
  body: Record<string, unknown>;
  memorySettings: { enabled: boolean; skillsEnabled: boolean; maxTokens: number } | null;
  builtinToolNames: string[];
  injectedCustomSkillNames: string[];
  memoryText?: string;
  memoryRefs?: MemoryRef[];
  memorySlot?: unknown;
  refreshed?: boolean;
  missing?: number;
}

function getToolName(tool: unknown): string {
  if (!tool || typeof tool !== "object") return "";
  const r = tool as Record<string, unknown>;
  if (typeof r.name === "string") return r.name;
  if (r.function && typeof r.function === "object") {
    const fn = r.function as Record<string, unknown>;
    if (typeof fn.name === "string") return fn.name;
  }
  return "";
}

export function sortToolsByName<T>(tools: T[]): T[] {
  if (!Array.isArray(tools) || tools.length <= 1) return tools;
  return [...tools].sort((a, b) => getToolName(a).localeCompare(getToolName(b)));
}

// #12234: injected tools (memory / skills) are sorted by name so the prompt-cache prefix
// is deterministic; they follow the client's tools, which keep the client's own order.
function orderToolsForCaching<T>(tools: T[], clientToolNames: Set<string>): T[] {
  const fromClient = tools.filter((tool) => clientToolNames.has(getToolName(tool)));
  const injected = tools.filter((tool) => !clientToolNames.has(getToolName(tool)));
  return [...fromClient, ...sortToolsByName(injected)];
}

/**
 * Memory / skill builders emit Chat-shaped function tools (`{type, function: {...}}`).
 * A Responses body declares them flat (`{type, name, parameters}`). The Chat shape only
 * worked while a Responses -> Chat translation normalized it; on a native Responses
 * passthrough it reaches the upstream, and strict ones reject it (Mistral /v1/responses:
 * 400 "tools.0.FunctionTool.name: Field required"). Same mapping as the Chat -> Responses
 * request translator (translator/request/openai-responses/toResponses.ts).
 */
function toResponsesFunctionTool(tool: unknown): unknown {
  if (!tool || typeof tool !== "object") return tool;
  const record = tool as Record<string, unknown>;
  const fn = record.function;
  if (record.type !== "function" || !fn || typeof fn !== "object") return tool;
  const fnRecord = fn as Record<string, unknown>;
  return {
    type: "function",
    name: fnRecord.name,
    ...(typeof fnRecord.description === "string" ? { description: fnRecord.description } : {}),
    parameters: fnRecord.parameters ?? { type: "object", properties: {} },
    strict: chatStrictForResponses(fnRecord),
  };
}

function shapeInjectedTools(tools: unknown[], sourceFormat: string): unknown[] {
  return sourceFormat === FORMATS.OPENAI_RESPONSES ? tools.map(toResponsesFunctionTool) : tools;
}

export function getSkillsProviderForFormat(
  format: string
): "openai" | "anthropic" | "google" | "other" {
  switch (format) {
    case FORMATS.CLAUDE:
      return "anthropic";
    case FORMATS.GEMINI:
      return "google";
    default:
      return "openai";
  }
}

function memoryPlacement(
  body: Record<string, unknown>,
  {
    provider,
    targetFormat,
    model,
    geminiPromptCacheMode,
    connectionCacheOverride,
  }: CachingDetectionContext,
  grevCachingEnabled = false
): InjectMemoryOptions {
  // Keep Gemini's model check scoped to implicit caching. Compatible Chat
  // endpoints can opt in per connection. Every provider can opt out.
  const implicitGemini = targetFormat === FORMATS.GEMINI && geminiPromptCacheMode === "implicit";
  // Same prefix check as the other chatCore modules: open-sse must not import src/.
  const compatible =
    targetFormat === FORMATS.OPENAI && provider?.startsWith("openai-compatible-") === true;
  const context = detectCachingContext(body, {
    provider,
    targetFormat,
    ...(implicitGemini && { model, geminiPromptCacheMode }),
    connectionCacheOverride: compatible || implicitGemini ? connectionCacheOverride : null,
  });
  const automatic =
    context.usesAutomaticPrefixCaching && allowsAutomaticPrefixCaching(connectionCacheOverride);
  const llamaPrefix =
    grevCachingEnabled &&
    supportsLlamaPrefix(body, { provider, targetFormat, connectionCacheOverride });
  return {
    cacheSafe: context.hasCacheControl || automatic || llamaPrefix,
    appendToSystem: automatic && (implicitGemini || context.provider === "deepseek" || compatible),
  };
}

export async function injectMemoryAndSkills({
  grevCachingEnabled = false,
  body,
  memoryOwnerId,
  provider,
  effectiveModel,
  geminiPromptCacheMode,
  connectionCacheOverride,
  sourceFormat,
  targetFormat,
  backgroundReason,
  log,
}: {
  body: Record<string, unknown>;
  memoryOwnerId: string | null;
  grevCachingEnabled?: boolean;
  provider: string;
  effectiveModel: string;
  geminiPromptCacheMode?: GeminiPromptCacheMode | null;
  connectionCacheOverride?: ConnectionCacheOverride | null;
  sourceFormat: string;
  targetFormat: string;
  backgroundReason: string | null;
  log: MemorySkillsLogger;
}): Promise<MemorySkillsInjectionResult> {
  const memorySettings = memoryOwnerId
    ? await getMemorySettings().catch((error) => {
        // Defaults mean "memory off" for this request; leave a trace so that is not silent.
        log?.debug?.(
          "MEMORY",
          `settings read failed, memory off for this request: ${
            error instanceof Error ? error.message : String(error)
          }`
        );
        return DEFAULT_MEMORY_SETTINGS;
      })
    : null;

  // Tools the client sent keep their order: a later cap (upstreamBody) keeps the head of
  // the list, so sorting client tools alphabetically made it drop the built-ins (#18120).
  const clientToolNames = new Set(
    Array.isArray(body.tools) ? body.tools.map((tool) => getToolName(tool)) : []
  );
  const builtinOwnerSet: string[] = [];
  const injectedCustomSkillNames: string[] = [];
  let memoryText: string | undefined;
  let memoryRefs: MemoryRef[] | undefined;
  let memorySlot: unknown;

  if (
    memoryOwnerId &&
    memorySettings &&
    shouldInjectMemory(body as Parameters<typeof shouldInjectMemory>[0], {
      enabled: memorySettings.enabled && memorySettings.maxTokens > 0,
    })
  ) {
    try {
      const lastUserQuery = ((): string => {
        const NON_USER_TYPES = new Set([
          "function_call",
          "function_call_output",
          "tool_call",
          "tool_call_output",
          "reasoning",
          "computer_call",
          "computer_call_output",
          "web_search_call",
          "file_search_call",
        ]);

        function pickFrom(arr: unknown[]): string {
          for (let i = arr.length - 1; i >= 0; i--) {
            const item = arr[i] as Record<string, unknown> | undefined;
            if (!item) continue;
            if (item.role !== undefined && item.role !== "user") continue;
            if (item.role === undefined && typeof item.type === "string") {
              if (NON_USER_TYPES.has(item.type)) continue;
            }
            const content = item.content ?? item.text;
            if (typeof content === "string" && content.trim().length > 0) {
              return content;
            }
            if (Array.isArray(content)) {
              const parts: string[] = [];
              for (const p of content) {
                if (typeof p === "string") {
                  parts.push(p);
                } else if (p && typeof p === "object") {
                  const pp = p as Record<string, unknown>;
                  const ptype = typeof pp.type === "string" ? pp.type : "";
                  if (
                    ptype &&
                    ptype !== "text" &&
                    ptype !== "input_text" &&
                    ptype !== "output_text"
                  ) {
                    continue;
                  }
                  const t = pp.text ?? pp.input_text;
                  if (typeof t === "string") parts.push(t);
                }
              }
              if (parts.length > 0) return parts.join(" ").trim();
            }
          }
          return "";
        }

        if (Array.isArray(body.messages)) {
          const r = pickFrom(body.messages);
          if (r) return r;
        }
        if (Array.isArray(body.input)) {
          const r = pickFrom(body.input);
          if (r) return r;
        }
        return "";
      })();

      const memories = await retrieveMemories(
        memoryOwnerId,
        toMemoryRetrievalConfig(memorySettings, { query: lastUserQuery })
      );
      if (memories.length > 0) {
        const injected = injectMemory(
          body as Parameters<typeof injectMemory>[0],
          memories,
          provider,
          memoryPlacement(
            body,
            {
              provider,
              targetFormat,
              model: effectiveModel,
              geminiPromptCacheMode,
              connectionCacheOverride,
            },
            grevCachingEnabled
          )
        );
        if (injected !== body) {
          memoryText = formatMemoryContext(memories);
          if (grevCachingEnabled) {
            memoryRefs = injectedMemoryRefs(memories);
            const original = Array.isArray(body.messages) ? body.messages : [];
            memorySlot = injected.messages?.find(
              (m) => !original.includes(m) && m.role === "system" && m.content === memoryText
            );
          }
        }
        body = injected as typeof body;
        log?.debug?.("MEMORY", `Injected ${memories.length} memories for key=${memoryOwnerId}`);
      }
    } catch (memErr) {
      log?.debug?.(
        "MEMORY",
        `Memory injection skipped: ${memErr instanceof Error ? memErr.message : String(memErr)}`
      );
    }
  }

  if (memoryOwnerId && memorySettings?.enabled && body.stream !== true) {
    // Server-side builtin memory tools (memory_save/update/search/delete) are
    // executed by the gateway's tool-call interception, which runs only on the
    // non-stream path. Stream clients (opencode etc.) execute tools client-side,
    // so for them these tools would be announced but never executed; they should
    // use the MCP memory tools (omniroute_memory_*) instead.
    const existingTools = Array.isArray(body.tools) ? body.tools : [];
    const existingToolNames = new Set(
      existingTools.flatMap((tool) => {
        const record = tool as Record<string, unknown> | null;
        if (!record || typeof record !== "object") return [];
        const fn = record.function as Record<string, unknown> | undefined;
        if (typeof fn?.name === "string") return [fn.name];
        if (typeof record.name === "string") return [record.name];
        return [];
      })
    );
    const newMemoryTools = shapeInjectedTools(
      buildMemoryToolsForProvider(getSkillsProviderForFormat(sourceFormat)),
      sourceFormat
    ).filter((tool) => {
      const record = tool as Record<string, unknown>;
      const name = (record.function as Record<string, unknown> | undefined)?.name ?? record.name;
      return typeof name === "string" && !existingToolNames.has(name);
    });
    if (newMemoryTools.length > 0) {
      body = {
        ...body,
        tools: [...existingTools, ...newMemoryTools],
      };
      // Track the names of newly injected memory tools for the owner set.
      builtinOwnerSet.push(
        ...newMemoryTools
          .map((tool) => {
            const record = tool as Record<string, unknown>;
            const name =
              (record.function as Record<string, unknown> | undefined)?.name ?? record.name;
            return typeof name === "string" ? name : "";
          })
          .filter(Boolean)
      );
      log?.debug?.(
        "MEMORY",
        `Injected ${newMemoryTools.length} memory tool(s) for key=${memoryOwnerId}`
      );
    }
  }

  if (memoryOwnerId && memorySettings?.skillsEnabled && body.stream !== true) {
    // Ensure the registry cache is warm before listing: on a cold/fresh
    // process skills that exist only in the DB would be missed (false
    // negative -> silent skip). loadFromDatabase() is a no-op when the cache
    // is already warm (TTL = 60 s), so repeated calls are cheap. Mirrors the
    // pattern in src/lib/skills/interception.ts (#2815).
    // Memory builtins and registered Skills are only executed by the
    // non-streaming server-owned tool loop; stream clients execute tools
    // client-side, so we skip injection for stream requests.
    let skillsLoaded = true;
    try {
      await skillRegistry.loadFromDatabase(memoryOwnerId);
    } catch (skillsErr) {
      // Skills are optional extras: a failed load (one corrupt row) must not fail the request.
      // The registry may still hold an earlier load's entries (a removed or changed skill), so
      // this request injects no custom skill; client and memory tools are left as they are.
      skillsLoaded = false;
      log?.debug?.(
        "SKILLS",
        `Skills load skipped: ${skillsErr instanceof Error ? skillsErr.message : String(skillsErr)}`
      );
    }
    const existingTools = Array.isArray(body.tools) ? body.tools : [];
    const { tools: mergedTools, injectedNames } = !skillsLoaded
      ? { tools: existingTools, injectedNames: [] as string[] }
      : injectSkillsWithMetadata({
          provider: getSkillsProviderForFormat(sourceFormat),
          existingTools,
          apiKeyId: memoryOwnerId,
          model: typeof effectiveModel === "string" ? effectiveModel : undefined,
          sourceFormat,
          targetFormat,
          backgroundReason,
          messages: Array.isArray(body.messages)
            ? body.messages
            : Array.isArray(body.input)
              ? body.input
              : undefined,
        });

    if (mergedTools.length > existingTools.length) {
      body = {
        ...body,
        // Only the injected skills are reshaped; the client's tools keep their own form.
        tools: mergedTools.map((tool) =>
          existingTools.includes(tool) ? tool : shapeInjectedTools([tool], sourceFormat)[0]
        ),
      };
      injectedCustomSkillNames.push(...injectedNames);
      log?.debug?.("SKILLS", `Injected ${mergedTools.length - existingTools.length} skills`);
    }
  }

  if (Array.isArray(body.tools) && body.tools.length > 1) {
    body = {
      ...body,
      tools: orderToolsForCaching(body.tools, clientToolNames),
    };
  }

  return {
    body,
    memorySettings,
    builtinToolNames: builtinOwnerSet,
    injectedCustomSkillNames,
    memoryText,
    ...(memoryRefs ? { memoryRefs, memorySlot } : {}),
  };
}

interface FallbackPlan {
  enabled: boolean;
  toolName: string | null;
  convertedToolCount: number;
}

/**
 * Pure helper: merge web-search/web-fetch fallback tool names into the
 * builtin owner set. Adds a name only when plan.enabled===true,
 * plan.convertedToolCount>0, plan.toolName is non-null, and that name
 * did not already exist in the pre-conversion client tools (builtinToolNames)
 * OR in the original client tool names captured before fallback injection.
 * Does not mutate its input; returns a new result.
 */
export function mergeInjectedFallbackOwnerNames(
  injectionResult: { builtinToolNames: string[] },
  plans: FallbackPlan[],
  preConversionClientToolNames?: string[]
): { builtinToolNames: string[] } {
  const existing = new Set(injectionResult.builtinToolNames);
  if (preConversionClientToolNames) {
    for (const name of preConversionClientToolNames) {
      existing.add(name);
    }
  }
  const extraNames: string[] = [];
  for (const plan of plans) {
    if (
      plan.enabled &&
      plan.convertedToolCount > 0 &&
      plan.toolName &&
      !existing.has(plan.toolName)
    ) {
      extraNames.push(plan.toolName);
      existing.add(plan.toolName);
    }
  }
  return { builtinToolNames: [...injectionResult.builtinToolNames, ...extraNames] };
}

function supportsLlamaPrefix(
  body: Record<string, unknown>,
  {
    provider,
    targetFormat,
    connectionCacheOverride,
  }: Pick<CachingDetectionContext, "provider" | "targetFormat" | "connectionCacheOverride">
) {
  return (
    provider === "llama-cpp" &&
    targetFormat === FORMATS.OPENAI &&
    body.cache_prompt !== false &&
    allowsAutomaticPrefixCaching(connectionCacheOverride)
  );
}

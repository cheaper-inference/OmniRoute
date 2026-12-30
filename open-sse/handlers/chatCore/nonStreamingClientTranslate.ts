/**
 * Client translation for non-streaming responses.
 * Extracted from chatCore.ts (lines ~5098-5195) by symbol boundaries.
 *
 * Handles: translate, tool-name restore, finish-reason normalization, sanitize,
 * reasoning replay capture, and client usage buffer application.
 *
 * Phase distinction:
 * - "final": applies applyClientUsageBuffer (normalizes visible usage fields)
 * - "intermediate": skips usage buffer (raw usage preserved for aggregation)
 */

import type {
  NonStreamingClientTranslateInput,
  NonStreamingClientTranslateResult,
} from "@/lib/skills/toolLoopTypes.ts";
import { needsTranslation } from "../../translator/index.ts";
import { FORMATS } from "../../translator/formats.ts";
import { translateNonStreamingResponse } from "../responseTranslator.ts";
import { textualToolGateForRequest } from "../../translator/helpers/textualToolGate.ts";
import { extractToolSchemaMap } from "../../translator/response/openai-responses/toolSchemas.ts";
import { unfenceJsonOutput } from "../../utils/jsonFence.ts";
import { normalizeArrayContentCompletion } from "../../utils/arrayContentDelta.ts";
import { isMistralProvider } from "../../config/mistralProvider.ts";
import { normalizeOpenAIToolFinishReasons } from "./passthroughToolNames.ts";
import {
  cacheReasoningFromAssistantMessage,
  requiresReasoningReplay,
} from "../../services/reasoningCache.ts";
import {
  sanitizeOpenAIResponse,
  sanitizeResponsesApiResponse,
  shouldParseTextualReasoningTags,
} from "../responseSanitizer.ts";
import { isStripReasoningRequested } from "./headers.ts";
import { applyClientUsageBuffer } from "./clientUsageBuffer.ts";
import { storeClaudeThinkingFromResponse } from "../../services/claudeThinkingStore.ts";
import { sessionScopeOf } from "../../services/reasoningCache.ts";
import { resolveRequestToolIdentity } from "../../translator/response/openai-responses/requestToolIdentity.ts";
import { matchesCustomToolDeclaration } from "../../utils/toolCallName.ts";
import { buildCompletedResponsesToolSearchCallItem } from "../../translator/response/responsesToolItem.ts";
import { plaintextCollaborationFields } from "../../translator/response/openai-responses/collaborationPlaintextMarker.ts";
import { finalizeResponsesTerminalStatus } from "../../translator/helpers/responsesTerminalStatus.ts";
import { restoreResponsesToolNames } from "../../translator/helpers/responsesToolNameRestore.ts";
import {
  canonicalizeDeclaredToolName,
  collectDeclaredToolNames,
  mergeDeclaredToolNames,
  toolNameSideChannelNames,
} from "../../translator/response/openai-responses/declaredToolName.ts";

type ResponsesToolIdentity = { namespace: string; name: string };
type ToolSchemaMap = Map<string, Record<string, unknown>>;

function toResponsesToolIdentity(value: unknown): ResponsesToolIdentity | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const identity = value as Record<string, unknown>;
  return typeof identity.namespace === "string" &&
    typeof identity.name === "string" &&
    identity.name.length > 0
    ? { namespace: identity.namespace, name: identity.name }
    : null;
}

function runtimeLedger(value: unknown): ReadonlyMap<unknown, unknown> | null {
  return value instanceof Map ? value : null;
}

function addFlatAliasNames(
  names: Set<string>,
  aliasLedger: ReadonlyMap<unknown, unknown>,
  identityLedger: ReadonlyMap<unknown, unknown> | null
): void {
  for (const [wireName, alias] of aliasLedger) {
    if (typeof wireName !== "string" || typeof alias !== "string" || !alias) continue;
    const identity = toResponsesToolIdentity(identityLedger?.get(wireName));
    if (!identity || identity.namespace === "") names.add(identity?.name ?? alias);
  }
}

function addFlatIdentityNames(
  names: Set<string>,
  identityLedger: ReadonlyMap<unknown, unknown>
): void {
  for (const [wireName, value] of identityLedger) {
    if (typeof wireName !== "string") continue;
    const identity = toResponsesToolIdentity(value);
    if (identity?.namespace === "") names.add(identity.name);
  }
}

function collectExplicitFlatResponsesToolNames(
  schemas: ToolSchemaMap | null,
  aliases: ReadonlyMap<string, string> | null,
  identities: ReadonlyMap<string, unknown> | null
): Set<string> {
  const names = new Set(schemas?.keys() ?? []);
  const aliasLedger = runtimeLedger(aliases);
  const identityLedger = runtimeLedger(identities);

  if (aliasLedger) addFlatAliasNames(names, aliasLedger, identityLedger);
  if (identityLedger) addFlatIdentityNames(names, identityLedger);
  return names;
}

function addRestoredResponsesToolSchemas(
  schemas: ToolSchemaMap | null,
  aliases: ReadonlyMap<string, string> | null,
  identities: ReadonlyMap<string, unknown> | null
): ToolSchemaMap | null {
  if (!schemas) return null;
  const aliasLedger = runtimeLedger(aliases);
  const identityLedger = runtimeLedger(identities);

  for (const [wireName, schema] of [...schemas]) {
    const identity = toResponsesToolIdentity(identityLedger?.get(wireName));
    const alias = aliasLedger?.get(wireName);
    const restoredName = identity?.name ?? (typeof alias === "string" && alias ? alias : null);
    if (restoredName && !schemas.has(restoredName)) schemas.set(restoredName, schema);
  }
  return schemas;
}

export type { NonStreamingClientTranslateInput, NonStreamingClientTranslateResult };

/**
 * Translate a non-streaming provider response to the client's expected format.
 *
 * All of: translate, tool-name identity restore, finish-reason normalization,
 * and sanitize are applied every round (both intermediate and final).
 * `applyClientUsageBuffer` is applied only for `phase === "final"`.
 * Reasoning replay capture runs every round.
 */
export function translateNonStreamingClientResponse(
  input: NonStreamingClientTranslateInput
): NonStreamingClientTranslateResult {
  const {
    responseBody,
    responsePayloadFormat,
    clientResponseFormat,
    provider,
    model,
    requestBody,
    responseToolNameMap,
    customToolNames,
    toolSearchToolNames,
    requestToolIdentityMap,
    reasoningCacheScope,
    reasoningCacheModel,
    clientHeaders,
    isClaudeCodeCompatible,
    requestedThinking,
    phase,
  } = input;
  const canonicalReasoningModel = reasoningCacheModel ?? model;

  if (isMistralProvider(provider) && responsePayloadFormat === FORMATS.OPENAI) {
    normalizeArrayContentCompletion(responseBody);
  }

  // ── Extract tool schemas for schema-aware translation ──────────────────────
  const finalBody = requestBody as Record<string, unknown> | null;
  let responseToolSchemas =
    (clientResponseFormat === FORMATS.CLAUDE || clientResponseFormat === FORMATS.OPENAI
      ? extractToolSchemaMap(input.clientRequestBody)
      : null) ?? extractToolSchemaMap(finalBody || responseBody);
  const restoresNativeResponses = responsePayloadFormat === FORMATS.OPENAI_RESPONSES;
  // Capture flat declarations before schema aliases are added: a namespaced leaf
  // needs its schema for argument cleanup but must not masquerade as a flat tool.
  const explicitFlatToolNames = collectExplicitFlatResponsesToolNames(
    responseToolSchemas,
    restoresNativeResponses ? responseToolNameMap : null,
    restoresNativeResponses ? requestToolIdentityMap : null
  );

  // Native Responses passthrough and Responses -> Chat/Claude conversion both
  // consume this body below. Restore provider wire aliases first, while the
  // independent alias and namespace-identity ledgers are still available.
  if (restoresNativeResponses) {
    responseToolSchemas = addRestoredResponsesToolSchemas(
      responseToolSchemas,
      responseToolNameMap,
      requestToolIdentityMap
    );
    restoreResponsesToolNames(responseBody, responseToolNameMap, requestToolIdentityMap);
  }

  // ── Claude signed-thinking continuity ─────────────────────────────────────
  // A non-Claude client never holds the signed thinking blocks of this tool turn;
  // keep them server-side so openai-to-claude can restore them next turn.
  // Never retained for a response that may echo video transcript cues.
  if (
    responsePayloadFormat === FORMATS.CLAUDE &&
    clientResponseFormat !== FORMATS.CLAUDE &&
    !input.videoTranscriptSensitive
  ) {
    try {
      storeClaudeThinkingFromResponse(responseBody, {
        provider,
        model,
        connectionId: input.connectionId,
        sessionKey: sessionScopeOf(reasoningCacheScope),
      });
    } catch {
      // Continuity capture is best-effort — never block the response
    }
  }

  // ── Translate response to client's expected format ─────────────────────────
  const textualToolGate = textualToolGateForRequest(input.clientRequestBody, responseToolNameMap);
  let translatedResponse = needsTranslation(responsePayloadFormat, clientResponseFormat)
    ? translateNonStreamingResponse(
        responseBody,
        responsePayloadFormat,
        clientResponseFormat,
        responseToolNameMap,
        responseToolSchemas,
        requestedThinking,
        (input.clientRequestBody as Record<string, unknown> | null | undefined)?.tools ?? null,
        { signatureNamespace: input.signatureNamespace ?? null, textualToolGate }
      )
    : responseBody;
  const responseForMemoryExtraction = translatedResponse;

  // ── T18: Normalize finish_reason to 'tool_calls' if tool calls present ─────
  normalizeOpenAIToolFinishReasons(translatedResponse);

  // ── Reasoning Replay Cache (#1628) ────────────────────────────────────────
  // Capture reasoning_content from non-streaming responses with tool_calls
  // so it can be replayed on subsequent turns.
  try {
    if (requiresReasoningReplay({ provider, model: canonicalReasoningModel })) {
      const cacheResponse = translatedResponse?.choices?.[0]
        ? translatedResponse
        : needsTranslation(responsePayloadFormat, FORMATS.OPENAI)
          ? translateNonStreamingResponse(
              responseBody,
              responsePayloadFormat,
              FORMATS.OPENAI,
              responseToolNameMap,
              responseToolSchemas,
              undefined,
              undefined,
              { signatureNamespace: input.signatureNamespace ?? null }
            )
          : responseBody;
      const firstChoice = cacheResponse?.choices?.[0];
      const msg = firstChoice?.message;
      // Prefer explicit historyMessages (parent: translatedBody.messages). Do not
      // overload requestBody — Responses-shaped finalBody has `input`, not `messages`.
      const historyMessages = Array.isArray(input.historyMessages)
        ? input.historyMessages
        : (finalBody as { messages?: unknown[] } | null | undefined)?.messages;
      cacheReasoningFromAssistantMessage(msg, provider, canonicalReasoningModel, {
        scope: reasoningCacheScope,
        historyMessages: Array.isArray(historyMessages) ? historyMessages : [],
        videoTranscriptSensitive: input.videoTranscriptSensitive,
      });
    }
  } catch {
    // Cache capture is non-critical — never block the response
  }
  // ── Sanitize response for SDK compatibility ────────────────────────────────
  if (clientResponseFormat === FORMATS.OPENAI_RESPONSES) {
    // A Chat body's truncation or filter must reach the client as status
    // "incomplete", as the streaming path does (#14806).
    const chatFinishReason = translatedResponse?.choices?.[0]?.finish_reason;
    translatedResponse = sanitizeResponsesApiResponse(translatedResponse);
    if (chatFinishReason) finalizeResponsesTerminalStatus(translatedResponse, chatFinishReason);
    const sanitizedOutput = translatedResponse?.output;
    // Map provider-injected prefixes (`functions.exec`) back to a declared tool
    // name — same rule as the streaming translator. Runs before custom
    // classification and identity restore, which both key on declared names.
    if (responsePayloadFormat !== FORMATS.OPENAI_RESPONSES && Array.isArray(sanitizedOutput)) {
      const declaredToolNames = mergeDeclaredToolNames(
        collectDeclaredToolNames(finalBody),
        customToolNames,
        toolNameSideChannelNames(requestToolIdentityMap),
        toolNameSideChannelNames(responseToolNameMap)
      );
      for (const item of sanitizedOutput) {
        if (item?.type !== "function_call" || typeof item.name !== "string") continue;
        if (
          resolveRequestToolIdentity(requestToolIdentityMap, item.name, {
            explicitNames: explicitFlatToolNames,
          })
        )
          continue;
        item.name = canonicalizeDeclaredToolName(item.name, declaredToolNames).name;
      }
    }
    if (customToolNames && Array.isArray(sanitizedOutput)) {
      for (const item of sanitizedOutput) {
        // Accept the qualified (`functions__exec`), dotted (`functions.exec`) and
        // unique-bare (`exec`) spellings so a provider that dropped the namespace
        // prefix still yields a custom_tool_call with raw input instead of a
        // function_call with JSON arguments. A flat declaration of the same bare
        // name keeps its own identity (explicit-flat declaration guard).
        if (
          item?.type !== "function_call" ||
          !matchesCustomToolDeclaration({
            customToolNames,
            declaredFunctionSchemas: explicitFlatToolNames,
            toolName: item.name,
          })
        )
          continue;

        let rawInput = item.arguments;
        if (typeof item.arguments === "string") {
          try {
            const parsed = JSON.parse(item.arguments);
            if (parsed && typeof parsed.input === "string") rawInput = parsed.input;
          } catch {
            // Non-JSON arguments are already the best available raw input.
          }
        } else if (
          item.arguments &&
          typeof item.arguments === "object" &&
          typeof item.arguments.input === "string"
        ) {
          rawInput = item.arguments.input;
        }

        item.type = "custom_tool_call";
        item.input = typeof rawInput === "string" ? rawInput : JSON.stringify(rawInput ?? "");
        item.status ??= "completed";
        delete item.arguments;
      }
    }
    if (Array.isArray(sanitizedOutput)) {
      const explicitToolSearch = toolSearchToolNames ?? null;
      for (let idx = 0; idx < sanitizedOutput.length; idx += 1) {
        const item = sanitizedOutput[idx];
        if (item?.type !== "function_call" || typeof item.name !== "string") continue;
        const isToolSearch =
          explicitToolSearch !== null
            ? explicitToolSearch.has(item.name)
            : item.name === "tool_search";
        if (!isToolSearch) continue;
        const callId =
          typeof item.call_id === "string" && item.call_id ? item.call_id : `call_${idx}`;
        sanitizedOutput[idx] = buildCompletedResponsesToolSearchCallItem({
          callId,
          rawArgs: item.arguments,
        });
      }
    }

    // Restore {namespace, name} on function_call / custom_tool_call items for round-trip
    // closure — only after custom classification above, which uses wire names.
    // (#7936). Falls back to splitting the flattened `mcp__`-namespaced wire
    // name itself when the per-request identity map has no entry — e.g. a
    // follow-up turn in the same session that didn't re-declare its
    // `type:"namespace"` tools (#12996).
    if (Array.isArray(sanitizedOutput)) {
      for (const item of sanitizedOutput) {
        if (item?.type !== "function_call" && item?.type !== "custom_tool_call") continue;
        // `requestToolIdentityMap` is typed as Map<string, NamespaceIdentity>, but
        // extractRequestToolIdentityMap() (chatCore/requestToolIdentity.ts) falls
        // back to `_toolNameMap` when no namespace tools were present — and that
        // side channel is a plain Map<string, string> alias table published by the
        // openai->gemini/claude pivot (#9780), not {namespace, name} identities.
        // Applying that fallback unconditionally overwrote a perfectly valid
        // `item.name` (e.g. "shell") with `("shell").name === undefined`, which
        // JSON.stringify then drops the key entirely (#12370) — Codex receives a
        // function_call with no name and cannot dispatch it. resolveRequestToolIdentity()
        // returns only values that carry the full {namespace, name} shape, so the
        // alias table can no longer reach the restore below.
        const identity = resolveRequestToolIdentity(requestToolIdentityMap, item.name, {
          explicitNames: explicitFlatToolNames,
        });
        if (identity) {
          item.namespace = identity.namespace;
          item.name = identity.name;
        }
        // #15088 - the empty marker means "this call was translated from
        // plaintext Chat Completions". A native Responses body already carries
        // the protocol's own encrypted_function_args (present or absent).
        if (responsePayloadFormat !== FORMATS.OPENAI_RESPONSES) {
          Object.assign(item, plaintextCollaborationFields(item.namespace, item.name));
        }
      }
    }
  } else if (clientResponseFormat === FORMATS.OPENAI) {
    const stripReasoning = isStripReasoningRequested(clientHeaders ?? null);
    translatedResponse = sanitizeOpenAIResponse(translatedResponse, {
      stripReasoning,
      parseTextualReasoningTags: shouldParseTextualReasoningTags(provider, model),
      textualToolGate,
    });
  }

  // ── JSON mode: unwrap a ```json fence the provider put around the object ──
  // Prompt-instructed structured output (Claude-backed targets especially) often
  // comes back fenced, which breaks clients that JSON.parse the content. Gated on
  // the CLIENT's request (the upstream body may no longer carry response_format),
  // every choice / output_text part, whole-content fences only.
  unfenceJsonOutput(input.clientRequestBody ?? finalBody, translatedResponse);

  // ── Client usage buffer (#8331) ───────────────────────────────────────────
  // Only apply for final phase; intermediate preserves raw usage for aggregation.
  if (phase === "final") {
    applyClientUsageBuffer(translatedResponse, finalBody || responseBody, clientResponseFormat, {
      preserveContextBudgetInVisibleUsage: isClaudeCodeCompatible,
    });
  }

  return {
    response: translatedResponse,
    responseForMemoryExtraction,
  };
}

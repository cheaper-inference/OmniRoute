import { register } from "../registry.ts";
import { FORMATS } from "../formats.ts";
import { ANTIGRAVITY_DEFAULT_SYSTEM } from "../../config/constants.ts";
import {
  buildGeminiThoughtSignatureKey,
  resolveGeminiThoughtSignature,
} from "../../services/geminiThoughtSignatureStore.ts";
import {
  generateAntigravityRequestId,
  getAntigravityEnvelopeUserAgent,
  getAntigravityConversationSessionId,
} from "../../services/antigravityIdentity.ts";
import { fixToolPairs } from "../../services/contextManager.ts";
import {
  capMaxOutputTokens,
  capThinkingBudget,
  getDefaultThinkingBudget,
} from "../../../src/lib/modelCapabilities.ts";
import {
  getModelSpec,
  modelRejectsForcedToolChoice,
} from "../../../src/shared/constants/modelSpecs.ts";
import { isRegisteredFeatureFlagEnabled } from "../../utils/registeredFeatureFlag.ts";
import {
  gemini38ThinkingConfig,
  isGemini4PlusModel,
  isGeminiThinkingLevelModel,
  resolveNativeGeminiThinking,
} from "../../services/thinkingBudget.ts";

import {
  DEFAULT_SAFETY_SETTINGS,
  buildGeminiThinkingConfig,
  geminiModelRejectsThinkingConfig,
  convertOpenAIContentToParts,
  extractTextContent,
  tryParseJSON,
  cleanJSONSchemaForAntigravity,
} from "../helpers/geminiHelper.ts";
import { buildGeminiTools, sanitizeGeminiToolName } from "../helpers/geminiToolsSanitizer.ts";
import { filterAllowedTools, resolveAllowedToolsChoice } from "../helpers/geminiAllowedTools.ts";
import { capNonStreamingOutput } from "../helpers/geminiNonStreamingOutput.ts";
import { buildClaudeJsonInstruction } from "../helpers/claudeOutputFormat.ts";
import { assertSchemaNestingDepth, createSchemaBudget } from "../helpers/schemaBudget.ts";
import {
  isAntigravityEffortTierSelectionEnabled,
  resolveAntigravityModelId,
} from "../../config/antigravityModelAliases.ts";
import {
  isGeminiTrailingModelTurnRejectingModel,
  stripTrailingGeminiModelTurns,
} from "../helpers/geminiTrailingModelTurn.ts";
import {
  normalizeGeminiToolCallIds,
  validateChronologicalToolCallIds,
} from "./openai-to-gemini/toolCallIds.ts";
import {
  type GeminiGenerationConfig,
  isVertexGeminiProvider,
  buildChangedToolNameMap,
  extractClientThoughtSignature,
  deepCleanUndefined,
  applyAntigravityGenerationDefaults,
  stringifyHistoricalToolArguments,
  buildInertHistoricalToolCallText,
  buildInertHistoricalToolResponseText,
  escapeHistoricalContextAttribute,
  escapeHistoricalContextContent,
  buildHistoricalToolResultContext,
  type GeminiPart,
  type GeminiContent,
  mergeConsecutiveSameRoleContents,
  moveFunctionResponsesLast,
  ensureHistoryDoesNotOpenWithFunctionCall,
  foldUserTextIntoToolResult,
  sanitizeFunctionResponseData,
  jsonModeBlockedByFunctionTools,
} from "./openai-to-gemini/helpers.ts";
import { replayedToolCallSignature } from "../helpers/geminiToolCallSignature.ts";

export {
  mergeConsecutiveSameRoleContents,
  ensureHistoryDoesNotOpenWithFunctionCall,
  type GeminiContent,
  type GeminiPart,
};

// Observed Antigravity wrapper output cap, not an underlying model capability.
// Keep this bridge-local: Antigravity currently caps visible output around 16K.
// See: https://github.com/keisksw/antigravity-output-analysis
const ANTIGRAVITY_CLAUDE_MAX_OUTPUT_TOKENS = 16_384;

// Gemini built-in tool names that Antigravity's v1internal endpoint rejects with a
// 400 when they are mixed with functionDeclarations in the same request. These must
// be stripped from the Cloud Code envelope's functionDeclarations.
const GEMINI_BUILTIN_TOOL_NAMES = new Set<string>([
  "google_search",
  "web_search",
  "search_web",
  "googleSearch",
]);

type GeminiFunctionDeclaration = {
  name: string;
  description: string;
  parameters: unknown;
};

type GeminiFunctionCallingConfig = {
  mode: string;
  allowedFunctionNames?: string[];
};

type GeminiRequest = {
  model: string;
  contents?: GeminiContent[];
  [key: string]: unknown;
  generationConfig: GeminiGenerationConfig;
  safetySettings?: unknown;
  systemInstruction?: GeminiContent;
  tools?: Array<{
    functionDeclarations?: GeminiFunctionDeclaration[];
    googleSearch?: Record<string, unknown>;
  }>;
  toolConfig?: { functionCallingConfig: GeminiFunctionCallingConfig };
  cachedContent?: string;
  _toolNameMap?: Map<string, string>;
};

// Convert OpenAI tool_choice into Gemini's functionCallingConfig mode. Mirrors
// convertOpenAIToolChoice in openai-to-claude.ts (same enum shapes from the client).
// Gemini's modes: AUTO (model decides), ANY (must call a function — OpenAI's
// "required"), NONE (never call), VALIDATED (may call a function OR respond with
// plain text, but any call it makes is schema-validated — this was the unconditional
// hardcoded default before tool_choice was wired up at all, so it stays the fallback
// for "auto"/unset to avoid changing existing behavior for the common case).
//
// Live investigation: gemini-3.1-flash-lite frequently narrates an intended tool call
// in plain text ("I'm running python3 now...") instead of actually emitting one
// (dashboard log id 1784591483850-49c408) — VALIDATED mode never forces a call, so
// the model is always free to just talk instead of act. tool_choice: "required" (->
// ANY) is the lever a caller has to prevent that, but it was silently ignored until
// this fix — body.tool_choice was never read anywhere in this file.
function convertOpenAIToolChoiceToGemini(choice: unknown): GeminiFunctionCallingConfig {
  if (!choice) return { mode: "VALIDATED" };
  if (typeof choice === "string") {
    if (choice === "none") return { mode: "NONE" };
    if (choice === "required" || choice === "any") return { mode: "ANY" };
    return { mode: "VALIDATED" }; // "auto" or unrecognized string
  }
  if (typeof choice === "object") {
    const c = choice as { type?: string; function?: { name?: string } };
    if (c.type === "function" && c.function?.name) {
      return { mode: "ANY", allowedFunctionNames: [c.function.name] };
    }
    if (c.type === "none") return { mode: "NONE" };
    if (c.type === "required" || c.type === "any") return { mode: "ANY" };
  }
  return { mode: "VALIDATED" };
}

// A tool message content may be an array of text parts. Gemini should see the text itself,
// not a JSON list of {type, text} objects. Arrays with any other part stay as they are.
function joinToolTextParts(content: unknown): unknown {
  if (!Array.isArray(content) || content.length === 0) return content;
  const texts: string[] = [];
  for (const part of content) {
    const record = part as { type?: unknown; text?: unknown } | null;
    if (record?.type !== "text" || typeof record.text !== "string") return content;
    texts.push(record.text);
  }
  return texts.join("\n");
}

type CloudCodeEnvelope = {
  project: string;
  model?: string;
  user_prompt_id?: string;
  userAgent?: string;
  requestId?: string;
  requestType?: string;
  enabledCreditTypes?: string[];
  request: {
    session_id?: string;
    sessionId?: string;
    contents?: GeminiContent[];
    [key: string]: unknown;
    systemInstruction?: GeminiContent;
    generationConfig: GeminiGenerationConfig;
    tools?: Array<{
      functionDeclarations?: GeminiFunctionDeclaration[];
      googleSearch?: Record<string, unknown>;
    }>;
    safetySettings?: unknown;
    toolConfig?: {
      functionCallingConfig: { mode: string };
    };
  };
  _toolNameMap?: Map<string, string>;
};

type GeminiToolNameOptions = {
  stripNamespace?: boolean;
  signatureNamespace?: string | null;
  signaturelessToolCallMode?: "native" | "text" | "context";
  // Vertex AI's FunctionCall/FunctionResponse protos have no `id` field; emitting it
  // makes Vertex reject the request with 400 "Unknown name id" (#3440). The public
  // Gemini API DOES use `id` for Gemini 3+ signature matching, so this is scoped to
  // the vertex provider only.
  stripFunctionCallId?: boolean;
  /** Antigravity supports the thoughtSignature field. Standard Gemini rejects it with 400. */
  supportsSignatureBypass?: boolean;
};

const GEMINI_FOLD_FLAG = "GEMINI_FOLD_USER_AFTER_TOOL_RESULT_ENABLED";

const GEMINI_SIGNATURE_SENTINEL_FLAG = "GEMINI_SIGNATURE_SENTINEL_ENABLED";
// Models that return and check thought signatures: Gemini 2.5 and every major version >= 3.
const GEMINI_SIGNING_MODEL = /(?:^|\/)gemini-(?:2\.5|[3-9]|[1-9]\d+)(?:$|[-.])/i;

const TIERED_GEMINI_FLASH_MODEL = /(?:^|\/)gemini-3\.[678]-flash(?:-(?:tiered|low|medium|high))?$/i;

function floorGeminiFlashThinkingLevel(model: string, level: string): string {
  // These Flash families and Gemini 4+ accept low, medium and high as thinking levels.
  return typeof level === "string" &&
    level.toLowerCase() === "minimal" &&
    (TIERED_GEMINI_FLASH_MODEL.test(model) || isGemini4PlusModel(model))
    ? "low"
    : level;
}

// Gemini 3.x replaced the numeric `thinkingBudget` with the string enum
// `thinkingConfig.thinkingLevel` (low|medium|high). Extract an explicit level
// from the incoming OpenAI-format body, honoring both the camelCase and
// snake_case spellings at the top level and nested under
// generationConfig.thinkingConfig (the operator payload-override surface).
// Native thinking-level models require supported enum values. Preserve the
// pre-existing passthrough for models that do not use native thinking levels.
function extractExplicitThinkingLevel(body: Record<string, unknown>, model: string): string | null {
  const validatesNativeLevel = isGeminiThinkingLevelModel(model);
  const gc = body.generationConfig as Record<string, unknown> | undefined;
  const tc = gc?.thinkingConfig as Record<string, unknown> | undefined;
  const tcSnake = gc?.thinking_config as Record<string, unknown> | undefined;
  const candidates = [
    tc?.thinkingLevel,
    tcSnake?.thinkingLevel,
    body.thinkingLevel,
    body.thinking_level,
  ];
  for (const candidate of candidates) {
    if (typeof candidate !== "string") continue;
    const trimmed = candidate.trim();
    if (!trimmed) continue;
    if (!validatesNativeLevel) return floorGeminiFlashThinkingLevel(model, trimmed);
    const level = trimmed.toLowerCase();
    if (level === "minimal" || level === "low" || level === "medium" || level === "high") {
      return floorGeminiFlashThinkingLevel(model, level);
    }
  }
  return null;
}

type GeminiBaseOptions = {
  // Antigravity/Cloud Code only (#16567): keep a function-declared google_search
  // callable instead of promoting it to native grounding when other callable
  // functions are declared. Plain Gemini (AI Studio / Gemini CLI) keeps the
  // historical promotion, so it stays off unless the Cloud Code caller sets it.
  keepMixedGoogleSearchCallable?: boolean;
};

const BILLING_LINE_RE = /^x-anthropic-billing-header:[^\n]*(?:\r?\n)?/i;

/**
 * Drop Claude Code's `x-anthropic-billing-header:` line from a system message. It rotates every
 * turn, so it breaks the prompt prefix cache, and it means nothing to Gemini. Strip each text part
 * on its own: extractTextContent joins parts without a separator.
 */
function stripBillingLine(content: unknown): unknown {
  if (typeof content === "string") return content.replace(BILLING_LINE_RE, "");
  if (!Array.isArray(content)) return content;
  return content.map((part) =>
    part && typeof part === "object" && typeof (part as { text?: unknown }).text === "string"
      ? { ...part, text: (part as { text: string }).text.replace(BILLING_LINE_RE, "") }
      : part
  );
}

// Core: Convert OpenAI request to Gemini format (base for all variants)
function openaiToGeminiBase(
  model: string,
  body: Record<string, unknown>,
  stream: boolean,
  toolNameOptions: GeminiToolNameOptions = {},
  baseOptions: GeminiBaseOptions = {}
) {
  const result: GeminiRequest = {
    model: model,
    contents: [],
    generationConfig: {},
    safetySettings: body.safetySettings || body._omnirouteSafetySettings || DEFAULT_SAFETY_SETTINGS,
  };
  // Gemini 3.x: an explicit thinkingLevel (from an operator payload override
  // targeting generationConfig.thinkingConfig.thinkingLevel, or supplied
  // directly) makes the numeric budget injected below redundant — and Google's
  // 3.x migration guidance documents `thinkingBudget` as deprecated — so the
  // level wins and no budget is set. Only the string level is forwarded.
  const explicitThinkingLevel = extractExplicitThinkingLevel(body, model);
  const toolNameMap = new Map<string, string>();
  const sanitizeToolName = (name: string) =>
    sanitizeGeminiToolName(name, {
      ...toolNameOptions,
      toolNameMap,
    });

  // Preserve cachedContent if provided by client (for explicit Gemini caching)
  if (body.cachedContent) {
    result.cachedContent = body.cachedContent as string;
  }

  // Generation config
  const allowSampling = !/(?:^|\/)gemini-4(?:$|[-.])/i.test(model);
  if (allowSampling && body.temperature !== undefined) {
    result.generationConfig.temperature = body.temperature;
  }
  if (allowSampling && body.top_p !== undefined) {
    result.generationConfig.topP = body.top_p;
  }
  if (allowSampling && body.top_k !== undefined) {
    result.generationConfig.topK = body.top_k;
  }
  // `stop: null` is how many OpenAI-compatible clients serialize "no stop"; wrapping it
  // would send `stopSequences: [null]`, which Gemini rejects with a 400.
  const stopSequences = (Array.isArray(body.stop) ? body.stop : [body.stop]).filter(
    (value) => typeof value === "string" && value !== ""
  );
  if (stopSequences.length > 0) {
    result.generationConfig.stopSequences = stopSequences;
  }
  const maxOutputTokens = capMaxOutputTokens(
    model,
    (body.max_tokens ?? body.max_completion_tokens) as number | undefined
  );
  if (maxOutputTokens !== null) {
    result.generationConfig.maxOutputTokens = maxOutputTokens;
  }

  // Thinking / Reasoning support (Google Gemini 2.0+ Thinking models)
  // gemma-4 models return - 400: Thinking budget is not supported for this model.
  // Mirrors the same guard in claude-to-gemini.ts. Port of the thinkingConfig
  // guard half of decolua/9router#2480 (the signature-replay half of that PR
  // is out of scope and not ported here).
  // Models without thinking support (TTS, transcription, gemini-2.5-flash-image)
  // 400 on ANY thinkingConfig, so every path below skips them (#16928).
  const rejectsThinkingConfig = geminiModelRejectsThinkingConfig(model);
  const nativeThinking = rejectsThinkingConfig ? null : resolveNativeGeminiThinking(model, body);
  if (nativeThinking !== null) {
    result.generationConfig.thinkingConfig = nativeThinking;
  } else if (model.startsWith("gemma-4") || rejectsThinkingConfig) {
    // gemma-4 models returns - 400: Thinking budget is not supported for this model
  } else {
    // 1. OpenAI format: reasoning_effort (none/low/medium/high/auto/max/xhigh)
    // "auto", "max", and "xhigh" are clamped to the high-tier budget because Gemini
    // does not accept these strings directly. "auto" signals "use max reasonable effort"
    // which maps to high. "max"/"xhigh" exceed Gemini's accepted range and are clamped.
    // "none" maps to budget 0 — an explicit, documented off-switch (#6813 defect 2),
    // distinct from the no-knob-at-all default-injection case below (#4170).
    // Port of decolua/9router#2043 by @nguyenxvotanminh3.
    if (body.reasoning_effort) {
      const highBudget = capThinkingBudget(model, 32768);
      const budgetMap: Record<string, number> = {
        none: 0,
        low: capThinkingBudget(model, 1024),
        medium: capThinkingBudget(model, getDefaultThinkingBudget(model) || 8192),
        high: highBudget,
        auto: highBudget,
        max: highBudget,
        xhigh: highBudget,
      };
      const effort = floorGeminiFlashThinkingLevel(model, body.reasoning_effort as string);
      const budget =
        budgetMap[effort] ?? capThinkingBudget(model, getDefaultThinkingBudget(model) ?? 8192);
      // Always send thinkingConfig on this path — including for models with
      // thinkingBudgetCap:0 (e.g. gemini-3-flash), where the cap collapses the
      // requested budget down to 0. Omitting thinkingConfig entirely here regressed
      // the pre-#6943 native-defaults contract (thinkingBudget 0 / includeThoughts
      // false must still be present) and crashed callers that read
      // .thinkingConfig.thinkingBudget unconditionally. Flash-Lite models are the
      // exception: AI Studio 400s on thinkingBudget 0, so it is omitted there.
      // Gemini 3.x exception: an explicit thinkingLevel makes the numeric budget
      // redundant (the deprecated field is dropped when the level is forwarded), so
      // only include thinkingBudget when no explicit level was supplied.
      result.generationConfig.thinkingConfig = explicitThinkingLevel
        ? { includeThoughts: budget !== 0 }
        : isGeminiThinkingLevelModel(model)
          ? gemini38ThinkingConfig(model, budget, body)
          : buildGeminiThinkingConfig(model, budget, budget !== 0);
    }
    // 2. Claude format: thinking (type: enabled, budget_tokens)
    // Use an explicit numeric check (not truthy) so an explicit `budget_tokens: 0` — the
    // natural way to disable thinking — is honored as thinkingBudget 0 instead of being
    // dropped and falling through to the default injection below (#6813). A zero budget
    // yields no thoughts, so includeThoughts is only set for a non-zero budget.
    const thinking = body.thinking as { type?: string; budget_tokens?: number } | undefined;
    if (thinking?.type === "enabled" && typeof thinking.budget_tokens === "number") {
      // typeof check ensures only numeric budget_tokens triggers thinking path;
      // non-numeric values (e.g. string "auto") fall through to the effort-based path.
      const cappedBudget = capThinkingBudget(model, thinking.budget_tokens);
      // Only send thinkingConfig if the model supports thinking via budget.
      // Models with thinkingBudgetCap:0 (e.g. gemini-3-flash) reject
      // thinkingConfig even when capped to 0. The supportsThinking flag
      // tracks thinkingLevel support, not thinkingBudget; use thinkingBudgetCap
      // as the reliable indicator (gemini-2.5-flash has supportsThinking:false
      // but thinkingBudgetCap:24576, meaning it supports thinking via budget).
      // Models not in MODEL_SPECS (thinkingBudgetCap=undefined) default to allowed.
      if (cappedBudget > 0 || getModelSpec(model)?.thinkingBudgetCap !== 0) {
        result.generationConfig.thinkingConfig = explicitThinkingLevel
          ? { includeThoughts: cappedBudget !== 0 }
          : isGeminiThinkingLevelModel(model)
            ? gemini38ThinkingConfig(model, cappedBudget, body)
            : buildGeminiThinkingConfig(model, cappedBudget, cappedBudget !== 0);
      }
    }
  }

  // 3. Default: all modern Gemini models (2.5+) have thinking capability.
  // If the client didn't explicitly request thinking (via reasoning_effort or
  // thinking.type), still set includeThoughts so the upstream marks thought
  // parts with thought:true. Without this, the model's reasoning leaks into
  // visible content instead of being routed to reasoning_content by the
  // response translator. (#4170) — this default-injection case is intentionally
  // unconditional (no-knob-at-all still gets includeThoughts:true); the explicit
  // "reasoning_effort: none" off-switch above (#6813) is the supported opt-out.
  // Gemini 3.x: with an explicit thinkingLevel, only includeThoughts is injected —
  // the deprecated numeric budget is omitted entirely.
  if (!result.generationConfig.thinkingConfig && !rejectsThinkingConfig) {
    const modelLower = model.toLowerCase();
    if (
      modelLower.includes("gemini") &&
      !modelLower.includes("gemini-1") &&
      (!modelLower.includes("gemini-2.0") || modelLower.includes("thinking")) &&
      // Skip thinkingConfig for models that don't support thinking via budget.
      // Models with thinkingBudgetCap:0 (e.g. gemini-3-flash) reject
      // thinkingConfig. Use thinkingBudgetCap (not supportsThinking) as the
      // reliable indicator; gemini-2.5-flash has supportsThinking:false but
      // thinkingBudgetCap:24576, meaning it supports thinking via budget.
      // Models not in MODEL_SPECS (thinkingBudgetCap=undefined) default to allowed.
      getModelSpec(model)?.thinkingBudgetCap !== 0
    ) {
      let defaultBudget = getDefaultThinkingBudget(model) || capThinkingBudget(model, 24576);
      // Gemini counts thinking tokens against maxOutputTokens. This budget was not
      // requested by the client, so it must not be allowed to swallow the whole output
      // cap: with max_tokens 50 and an injected budget of 24576 the model can spend
      // every token thinking and return an empty `content`. Keep at most half of the
      // cap for thoughts. Explicit client budgets (paths 1 and 2) are left untouched.
      // Google documents a minimum budget for some tiers (2.5 Pro 128, 2.5 Flash-Lite
      // 512) and a value under it may be rejected, so never shrink below that minimum.
      const outputCap = result.generationConfig.maxOutputTokens;
      if (typeof outputCap === "number" && outputCap > 0 && defaultBudget >= outputCap) {
        const tierMinimum = modelLower.includes("flash-lite")
          ? 512
          : modelLower.includes("pro")
            ? 128
            : 0;
        defaultBudget = Math.min(defaultBudget, Math.max(Math.floor(outputCap / 2), tierMinimum));
      }
      result.generationConfig.thinkingConfig = explicitThinkingLevel
        ? { includeThoughts: true }
        : isGeminiThinkingLevelModel(model)
          ? gemini38ThinkingConfig(model, defaultBudget, body)
          : { thinkingBudget: defaultBudget, includeThoughts: true };
    }
  }

  // 4. Forward an explicitly-supplied Gemini 3.x thinkingLevel into the request.
  // extractExplicitThinkingLevel (above) already resolved every supported supply
  // surface: camelCase and snake_case spellings, at both the top level and nested
  // under generationConfig.thinkingConfig (the operator payload-override surface).
  // The deprecated numeric thinkingBudget is never emitted alongside the level.
  if (
    explicitThinkingLevel &&
    !rejectsThinkingConfig &&
    !result.generationConfig.thinkingConfig?.thinkingLevel
  ) {
    result.generationConfig.thinkingConfig = {
      ...result.generationConfig.thinkingConfig,
      thinkingLevel: explicitThinkingLevel,
    };
  }

  // Build tool_call_id -> name map
  const tcID2Name: Record<string, string> = {};
  // #7752: strip any non-trailing tool_call whose id has no matching tool_result
  // anywhere in history — same guard `BaseExecutor.execute()` applies for the mainline
  // Claude path (#2382/#4714) and `antigravityToOpenAIRequest` applies for the mirror
  // incoming direction (#6026). Without this, an orphaned tool_call (e.g. left behind by
  // OpenCode's known abort/cancel bug) reaches Google's Cloud Code envelope as an unpaired
  // functionCall, which Vertex's Claude backend rejects with HTTP 400.
  const rawMessages = body.messages as Array<Record<string, unknown>> | undefined;
  validateChronologicalToolCallIds(rawMessages);
  const messages =
    rawMessages && Array.isArray(rawMessages)
      ? (fixToolPairs(rawMessages) as Array<Record<string, unknown>>)
      : rawMessages;
  if (messages && Array.isArray(messages)) {
    for (const msg of messages) {
      const toolCalls = msg.tool_calls as Array<Record<string, unknown>> | undefined;
      if (msg.role === "assistant" && toolCalls) {
        for (const tc of toolCalls) {
          const fn = tc.function as { name?: string } | undefined;
          if (tc.type === "function" && tc.id && fn?.name) {
            tcID2Name[tc.id as string] = fn.name;
          }
        }
      }
    }
  }

  // Build tool responses cache
  const toolResponses: Record<string, unknown> = {};
  if (messages && Array.isArray(messages)) {
    for (const msg of messages) {
      if (msg.role === "tool" && msg.tool_call_id) {
        toolResponses[msg.tool_call_id as string] = joinToolTextParts(msg.content);
      }
    }
  }

  // Convert messages
  if (messages && Array.isArray(messages)) {
    for (let msgIndex = 0; msgIndex < messages.length; msgIndex++) {
      const msg = messages[msgIndex];
      const role = msg.role;
      const content = msg.content;

      if (role === "system" && messages.length > 1) {
        const systemText = extractTextContent(stripBillingLine(content));
        if (systemText) {
          if (!result.systemInstruction) {
            result.systemInstruction = {
              role: "system",
              parts: [{ text: systemText }],
            };
          } else {
            result.systemInstruction.parts.push({ text: systemText });
          }
        }
      } else if (role === "user" || (role === "system" && messages.length === 1)) {
        const parts = convertOpenAIContentToParts(content);
        if (parts.length > 0) {
          result.contents.push({ role: "user", parts });
        }
      } else if (role === "assistant") {
        const parts: GeminiPart[] = [];

        // Thinking/reasoning → thought part with signature
        if (msg.reasoning_content) {
          parts.push({
            thought: true,
            text: msg.reasoning_content,
          });
        }

        if (content) {
          const text = typeof content === "string" ? content : extractTextContent(content);
          if (text) {
            parts.push({ text });
          }
        }

        const toolCalls = msg.tool_calls as Array<Record<string, unknown>> | undefined;
        if (toolCalls && Array.isArray(toolCalls)) {
          const toolCallIds: string[] = [];
          const resolvedSignatures = new Map<string, string>();
          for (const tc of toolCalls) {
            const id = tc.id as string;
            const resolved = resolveGeminiThoughtSignature(
              buildGeminiThoughtSignatureKey(toolNameOptions.signatureNamespace, id),
              extractClientThoughtSignature(tc) ?? replayedToolCallSignature(tc)
            );
            if (typeof resolved === "string" && resolved.length > 0) {
              resolvedSignatures.set(id, resolved);
            }
          }

          const signaturelessToolCallMode = toolNameOptions.signaturelessToolCallMode;
          const stringifySignaturelessToolCalls = signaturelessToolCallMode === "text";
          const contextualizeSignaturelessToolResponses =
            signaturelessToolCallMode === "text" || signaturelessToolCallMode === "context";
          const nativeFunctionCallIds = new Set<string>();
          let hasPrecedingSignedFunctionCall = false;

          for (const tc of toolCalls) {
            if (tc.type !== "function") continue;

            const id = tc.id as string;
            const fn = tc.function as { name: string; arguments?: string } | undefined;
            if (!fn) continue;

            const signatureForToolCall = resolvedSignatures.get(id);
            // Upstream Gemini only attaches thoughtSignature to the first functionCall
            // in a parallel tool-call turn; subsequent siblings in the same turn stay
            // native without a signature or bypass sentinel (#21395).
            const inheritsPrecedingTurnSignature =
              !signatureForToolCall &&
              hasPrecedingSignedFunctionCall &&
              signaturelessToolCallMode === "context";

            // Non-bypass paths (standard Gemini direct, mode "text"/"context")
            // cannot send a thoughtSignature and reject signature-less native tool
            // parts, so historical signature-less tool calls are represented as
            // inert text/context (#3358). The Antigravity/CLI bypass path
            // (supportsSignatureBypass) instead emits native parts carrying the
            // skip_thought_signature_validator sentinel below.
            if (!toolNameOptions.supportsSignatureBypass && !inheritsPrecedingTurnSignature) {
              if (!signatureForToolCall && contextualizeSignaturelessToolResponses) {
                if (!toolCallIds.includes(id)) toolCallIds.push(id);
              }
              if (!signatureForToolCall && stringifySignaturelessToolCalls) {
                parts.push({
                  text: buildInertHistoricalToolCallText(fn.name, fn.arguments || "{}"),
                });
                continue;
              }
              if (!signatureForToolCall && signaturelessToolCallMode === "context") {
                continue;
              }
            }

            const args = tryParseJSON(fn.arguments || "{}");
            // #11510: each functionCall part carries its OWN resolved
            // thoughtSignature — a parallel (multi tool_calls) turn can have a
            // real, individually-valid signature per tool call, and Gemini 3.x
            // rejects the request if any functionCall in the turn is missing
            // one. Previously only the first functionCall of the message kept
            // its signature; this dropped valid signatures for every
            // subsequent parallel tool call in the same turn.
            const embeddedThoughtSignature = signatureForToolCall;
            if (embeddedThoughtSignature) {
              hasPrecedingSignedFunctionCall = true;
            }

            // Gemini expects the signature on the functionCall part itself.
            // If we are in a mode where missing signatures cause 400s (and we couldn't find one),
            // safely default to the bypass string to protect against 400s. The bypass sentinel is
            // an audit-trail risk (a magic validator-bypass string upstream could log/flag), so
            // operators can disable it via ANTIGRAVITY_ALLOW_SIGNATURE_BYPASS=0 — real signatures
            // are always preferred; the sentinel only fills the gap when none is available.
            const signatureBypassEnabled =
              toolNameOptions.supportsSignatureBypass &&
              !hasPrecedingSignedFunctionCall &&
              signaturelessToolCallMode !== "text" &&
              process.env.ANTIGRAVITY_ALLOW_SIGNATURE_BYPASS !== "0";
            const finalSignature =
              embeddedThoughtSignature ||
              (signatureBypassEnabled ? "skip_thought_signature_validator" : undefined);
            parts.push({
              ...(finalSignature ? { thoughtSignature: finalSignature } : {}),
              functionCall: {
                ...(toolNameOptions.stripFunctionCallId ? {} : { id: id }),
                name: sanitizeToolName(fn.name),
                args: args,
              },
            });

            // Bypass path always emits the native response; non-bypass keeps the
            // contextualize-aware bookkeeping (signature-less ids handled as text).
            if (
              toolNameOptions.supportsSignatureBypass ||
              !contextualizeSignaturelessToolResponses ||
              signatureForToolCall ||
              inheritsPrecedingTurnSignature
            ) {
              nativeFunctionCallIds.add(id);
              toolCallIds.push(id);
            }
          }

          if (parts.length > 0) {
            result.contents.push({ role: "model", parts });
          }

          // Collect turn-specific tool responses: in standard OpenAI chat format, tool responses
          // immediately follow the assistant message that requested them.
          const turnToolResponses: Record<string, unknown> = {};
          for (let j = msgIndex + 1; j < messages.length; j++) {
            const later = messages[j];
            if (later.role === "assistant" || later.role === "user") break;
            if (later.role === "tool" && later.tool_call_id) {
              turnToolResponses[later.tool_call_id as string] = joinToolTextParts(later.content);
            }
          }

          // Build a turn-specific map of tool call IDs to function names from this assistant message's toolCalls.
          // This prevents cross-turn ID collisions where an identical tool_call_id reused in a later turn
          // would otherwise overwrite the function name and content of an earlier turn (#e59118).
          const turnTcID2Name: Record<string, string> = {};
          for (const tc of toolCalls) {
            const fn = tc.function as { name?: string } | undefined;
            if (tc.type === "function" && tc.id && fn?.name) {
              turnTcID2Name[tc.id as string] = fn.name;
            }
          }

          const resolveToolResponse = (id: string): unknown =>
            turnToolResponses[id] !== undefined ? turnToolResponses[id] : toolResponses[id];
          const hasToolResponse = (id: string): boolean => resolveToolResponse(id) !== undefined;

          // Check if there are actual tool responses in the next messages
          const hasSignaturelessTextResponses =
            contextualizeSignaturelessToolResponses &&
            toolCalls.some((tc) => {
              const id = tc.id as string;
              return (
                tc.type === "function" && !nativeFunctionCallIds.has(id) && hasToolResponse(id)
              );
            });
          const hasActualResponses =
            toolCallIds.some((fid) => hasToolResponse(fid)) || hasSignaturelessTextResponses;

          if (hasActualResponses) {
            const nonFunctionResponseParts: GeminiPart[] = [];
            const nativeFunctionResponseParts: GeminiPart[] = [];
            for (const fid of toolCallIds) {
              const resp = resolveToolResponse(fid);
              if (resp === undefined) continue;
              if (
                !toolNameOptions.supportsSignatureBypass &&
                contextualizeSignaturelessToolResponses &&
                !nativeFunctionCallIds.has(fid)
              )
                continue;

              let name = turnTcID2Name[fid] || tcID2Name[fid];
              if (!name) {
                const idParts = fid.split("-");
                if (idParts.length > 2) {
                  name = idParts.slice(0, -2).join("-");
                } else {
                  name = fid;
                }
              }
              name = sanitizeToolName(name);

              const converted = Array.isArray(resp) ? convertOpenAIContentToParts(resp) : [];
              const media = converted.filter((part) => part.inlineData || part.fileData);
              const resultData = media.length
                ? converted
                    .filter((part) => typeof part.text === "string")
                    .map((part) => part.text)
                    .join("\n")
                : resp;
              nonFunctionResponseParts.push(...media);
              nativeFunctionResponseParts.push({
                functionResponse: {
                  ...(toolNameOptions.stripFunctionCallId ? {} : { id: fid }),
                  name: name,
                  response: { result: sanitizeFunctionResponseData(resultData) },
                },
              });
            }

            if (
              !toolNameOptions.supportsSignatureBypass &&
              contextualizeSignaturelessToolResponses
            ) {
              // Signature-less historical tool responses are represented as text
              // so strict standard-Gemini endpoints don't reject them as native
              // functionResponse parts missing a matching thoughtSignature.
              // In context mode the matching historical functionCall is omitted,
              // avoiding pseudo tool-call records that Gemini Flash can repeat as
              // the visible final answer. Preserve media parts alongside context text.
              for (const tc of toolCalls) {
                const id = tc.id as string;
                if (tc.type !== "function" || !id) continue;
                const resp = resolveToolResponse(id);
                if (!nativeFunctionCallIds.has(id) && resp !== undefined) {
                  const fn = tc.function as { name?: string } | undefined;
                  const name = turnTcID2Name[id] || tcID2Name[id] || fn?.name || "unknown";
                  const converted = Array.isArray(resp) ? convertOpenAIContentToParts(resp) : [];
                  const media = converted.filter((part) => part.inlineData || part.fileData);
                  const resultData = media.length
                    ? converted
                        .filter((part) => typeof part.text === "string")
                        .map((part) => part.text)
                        .join("\n")
                    : resp;
                  nonFunctionResponseParts.push(...media, {
                    text:
                      signaturelessToolCallMode === "text"
                        ? buildInertHistoricalToolResponseText(name, resultData)
                        : buildHistoricalToolResultContext(name, resultData),
                  });
                }
              }
            }

            const toolParts = [...nonFunctionResponseParts, ...nativeFunctionResponseParts];
            if (toolParts.length > 0) {
              result.contents.push({ role: "user", parts: toolParts });
            }
          }
        } else if (parts.length > 0) {
          result.contents.push({ role: "model", parts });
        }
      }
    }
  }

  // Opt-in (default off): Gemini 4 fails turns that put user text after a function response.
  if (isGemini4PlusModel(model) && isRegisteredFeatureFlagEnabled(GEMINI_FOLD_FLAG)) {
    result.contents = foldUserTextIntoToolResult(result.contents ?? []);
  }
  // Collapse any consecutive same-role contents Gemini would reject (9router#2191).
  result.contents = mergeConsecutiveSameRoleContents(result.contents ?? [], model);
  // A tool-result turn can mix native functionResponse parts with signature-less
  // text contexts (partial thought-signature resolution on a parallel tool-call
  // batch). Gemini rejects such a turn unless it ends on a functionResponse: the
  // same rule the merge above enforces across turns (9router#4802). Claude models served
  // through Antigravity need the opposite order (tool results first, #17256), which the
  // merge above already applies, so they are left as merged.
  const claudeModel = String(model || "")
    .toLowerCase()
    .includes("claude");
  result.contents = result.contents.map((content) => {
    if (claudeModel || content.role !== "user") return content;
    if (
      !content.parts.some((part) => part && typeof part === "object" && "functionResponse" in part)
    ) {
      return content;
    }
    return { ...content, parts: moveFunctionResponsesLast(content.parts) };
  });
  // Guard the one alternation violation the merge above cannot reach: history
  // that opens with a functionCall-bearing turn instead of a user turn.
  result.contents = ensureHistoryDoesNotOpenWithFunctionCall(result.contents);
  // Gemini 3.x rejects a request ending on a model turn (prefill or an unanswered
  // tool call) — 9router#4345. Gated so models that accept prefill are untouched.
  if (isGeminiTrailingModelTurnRejectingModel(model)) {
    result.contents = stripTrailingGeminiModelTurns(result.contents);
  }
  // Signatures must be resolved using client IDs before assigning unique wire IDs (#15312).
  result.contents = normalizeGeminiToolCallIds(result.contents);

  // Convert tools
  const bodyTools = filterAllowedTools(
    body.tools as Array<Record<string, unknown>> | undefined,
    body.tool_choice
  );
  // One `$ref` expansion budget for every schema of this request (tools + response).
  const schemaBudget = createSchemaBudget();
  const geminiTools = buildGeminiTools(bodyTools, {
    ...toolNameOptions,
    toolNameMap,
    schemaBudget,
  });

  // Support for Google Search grounding if requested via 'google_search' tool
  const hasGoogleSearch = bodyTools?.some((t) => {
    const fn = t.function as { name?: string } | undefined;
    return t.type === "function" && (fn?.name === "google_search" || fn?.name === "googleSearch");
  });

  // Antigravity's v1internal endpoint (keepMixedGoogleSearchCallable, set only by
  // the Cloud Code caller) returns HTTP 400 when a native googleSearch
  // tool is mixed with functionDeclarations in the same request. Promoting a
  // function-declared google_search to native grounding is therefore only safe
  // while it is the sole tool: as soon as the caller declares any other callable
  // function (or already sent a native grounding entry), keep google_search as a
  // plain callable declaration — the endpoint accepts declaration ids using
  // builtin names, and the client executes the search itself (live-verified:
  // functionDeclarations [google_search, weather] → 200; native {googleSearch:{}
  // } + functionDeclarations → 400).
  const hasCallableFunctionTools =
    baseOptions.keepMixedGoogleSearchCallable === true &&
    geminiTools?.some(
      (t) =>
        Array.isArray(t.functionDeclarations) &&
        t.functionDeclarations.some((fn) => !GEMINI_BUILTIN_TOOL_NAMES.has(fn.name))
    );
  const hasNativeGroundingTool =
    baseOptions.keepMixedGoogleSearchCallable === true &&
    geminiTools?.some((t) => (t as { googleSearch?: unknown }).googleSearch !== undefined);

  type ToolEntry = NonNullable<GeminiRequest["tools"]>[number];

  if (geminiTools && geminiTools.length > 0) {
    result.tools = geminiTools;
    if (hasGoogleSearch && !hasCallableFunctionTools && !hasNativeGroundingTool) {
      result.tools.push({ googleSearch: {} });
    }
    if (result.tools.some((tool) => (tool.functionDeclarations?.length ?? 0) > 0)) {
      const functionCallingConfig = convertOpenAIToolChoiceToGemini(
        resolveAllowedToolsChoice(body.tool_choice)
      );
      // The forced name must match the DECLARED (sanitized) name or Gemini rejects
      // the config, so map it through the table buildGeminiTools filled above. A
      // name that matches no declared tool is left as the client sent it.
      if (functionCallingConfig.allowedFunctionNames) {
        functionCallingConfig.allowedFunctionNames = functionCallingConfig.allowedFunctionNames.map(
          (name) => {
            for (const [sanitizedName, rawName] of toolNameMap.entries()) {
              if (rawName === name) return sanitizedName;
            }
            return name;
          }
        );
      }
      // Rejecting models (Claude 5.5/5.6, Fable 5.x, Mythos 5.1) answer 400 to a forced
      // function-calling mode. Omit toolConfig for an unset/auto or forced choice there
      // (native agy sends none and the upstream auto default still exposes the declared
      // tools); keep an explicit NONE.
      const rejectsForcedMode =
        modelRejectsForcedToolChoice(model) &&
        (functionCallingConfig.mode === "VALIDATED" || functionCallingConfig.mode === "ANY");
      if (!rejectsForcedMode) {
        result.toolConfig = { functionCallingConfig };
      }
    }
  } else if (hasGoogleSearch) {
    result.tools = [{ googleSearch: {} }];
  }

  // Convert response_format to Gemini's responseMimeType/responseSchema
  const responseFormat = body.response_format as
    | {
        type?: string;
        json_schema?: { schema?: unknown; [key: string]: unknown };
      }
    | undefined;
  // On a pre-Gemini-3 model the tools win and JSON mode is dropped, as Gemini would reject both.
  // Cloud Code removes builtin-named declarations next to native grounding afterwards, so judge the tools it will send.
  const jsonModeBlockedByTools = jsonModeBlockedByFunctionTools(
    model,
    baseOptions.keepMixedGoogleSearchCallable === true
      ? dropBuiltinNamedDeclarations(result.tools)
      : result.tools
  );
  if (responseFormat && !(jsonModeBlockedByTools && responseFormat.type !== "text")) {
    if (responseFormat.type === "json_schema" && responseFormat.json_schema) {
      result.generationConfig.responseMimeType = "application/json";
      // Extract the schema (may be nested under .schema key)
      const schema = responseFormat.json_schema.schema || responseFormat.json_schema;
      if (schema && typeof schema === "object") {
        // #12308: response schemas opt in to nullability preservation; tool
        // parameters (geminiToolsSanitizer) keep the default flattening.
        result.generationConfig.responseSchema = cleanJSONSchemaForAntigravity(schema, {
          preserveNullable: true,
          budget: schemaBudget,
          location: "response_format",
        });
      }
    } else if (responseFormat.type === "json_object") {
      result.generationConfig.responseMimeType = "application/json";
    } else if (responseFormat.type === "text") {
      result.generationConfig.responseMimeType = "text/plain";
    }
  }

  const changedToolNameMap = buildChangedToolNameMap(toolNameMap);
  if (changedToolNameMap) {
    result._toolNameMap = changedToolNameMap;
  }

  deepCleanUndefined(result);

  return result;
}

// OpenAI -> Gemini (standard API)
export function openaiToGeminiRequest(
  model: string,
  body: Record<string, unknown>,
  stream: boolean,
  credentials: Record<string, unknown> | null = null,
  options: {
    signaturelessToolCallMode?: "native" | "text" | "context";
  } = {}
) {
  // Thread the signature namespace so a thinking model's thoughtSignature (cached on the
  // response turn under `<connectionId>:<toolCallId>`) is found and re-attached to the
  // functionCall on the follow-up request. Without this the streaming lookup key didn't
  // match and Gemini rejected tool calls with 400 "missing thought_signature" (#2504).
  const signatureNamespace =
    credentials && typeof credentials["_signatureNamespace"] === "string"
      ? credentials["_signatureNamespace"]
      : null;
  const stripFunctionCallId = isVertexGeminiProvider(credentials?._provider);
  const request = openaiToGeminiBase(model, body, stream, {
    signatureNamespace,
    signaturelessToolCallMode: options.signaturelessToolCallMode,
    stripFunctionCallId,
    // Opt-in: Gemini CLI, opencode and the Vercel AI SDK replay a call that has no signature
    // with Google's documented sentinel. Vertex keeps the context-text history.
    ...(!stripFunctionCallId &&
    GEMINI_SIGNING_MODEL.test(model) &&
    process.env.ANTIGRAVITY_ALLOW_SIGNATURE_BYPASS !== "0" &&
    isRegisteredFeatureFlagEnabled(GEMINI_SIGNATURE_SENTINEL_FLAG)
      ? { supportsSignatureBypass: true }
      : {}),
  });
  capNonStreamingOutput(request.generationConfig, {
    model,
    stream,
    limit: getModelSpec(model)?.maxOutputTokensNonStreaming,
    requested: body.max_tokens ?? body.max_completion_tokens,
  });
  return request;
}

type OpenAIResponseFormat = {
  type?: string;
  json_schema?: { schema?: unknown; [key: string]: unknown };
};

/** Ask for the JSON in the system prompt, with the instruction the direct Claude path sends. */
function appendJsonInstruction(request: GeminiRequest, format: OpenAIResponseFormat) {
  const schema = format.json_schema?.schema || format.json_schema;
  // The depth limit the `responseSchema` conversion applies to every other model.
  assertSchemaNestingDepth(schema, "response_format");
  const instruction = buildClaudeJsonInstruction(format.type, schema);
  if (!instruction) return;
  request.systemInstruction ??= { role: "system", parts: [] };
  request.systemInstruction.parts.push({ text: instruction });
}

// OpenAI -> Cloud Code Gemini payload used by Antigravity.
export function openaiToCloudCodeGeminiRequest(
  model: string,
  body: Record<string, unknown>,
  stream: boolean,
  options: {
    signatureNamespace?: string | null;
    signaturelessToolCallMode?: "native" | "text" | "context";
    supportsSignatureBypass?: boolean;
  } = {}
) {
  // On Claude 5.5, Cloud Code answers the 400 of #23896 to `responseSchema` alone, with no tool
  // declared (measured by another Antigravity client). So for the models that reject a forced tool,
  // the format stays out of generationConfig and goes in the prompt.
  const promptedFormat = modelRejectsForcedToolChoice(model)
    ? (body.response_format as OpenAIResponseFormat | undefined)
    : undefined;
  const request = openaiToGeminiBase(
    model,
    promptedFormat ? { ...body, response_format: undefined } : body,
    stream,
    {
      stripNamespace: true,
      signatureNamespace: options.signatureNamespace,
      signaturelessToolCallMode: options.signaturelessToolCallMode,
      supportsSignatureBypass:
        options.supportsSignatureBypass ?? options.signaturelessToolCallMode !== "context",
    },
    { keepMixedGoogleSearchCallable: true }
  );
  if (promptedFormat) appendJsonInstruction(request, promptedFormat);

  // Standard Gemini requests retain the historical all-OFF defaults, but Cloud Code
  // must receive safety policy only when the caller explicitly supplied it.
  if (!("safetySettings" in body || body._omnirouteSafetySettings)) {
    delete request.safetySettings;
  }

  return request;
}

/**
 * Prepend client system parts to the first user message so they still guide the model's
 * behavior early in the conversation (#9030). A history that opens with a model turn gets a new
 * user turn instead: a system text there would read as a model utterance.
 */
function prependClientSystemParts(
  request: CloudCodeEnvelope["request"],
  clientParts: GeminiPart[]
) {
  if (clientParts.length === 0) return;
  const first = request.contents?.[0];
  if (first && first.role === "user") {
    first.parts.unshift(...clientParts);
  } else if (first) {
    request.contents.unshift({ role: "user", parts: [...clientParts] });
  } else {
    request.contents = [{ role: "user", parts: [...clientParts] }];
  }
}

// Strip Gemini built-in tool *names* out of functionDeclarations — but only while
// a native grounding entry (e.g. `{ googleSearch: {} }`) is actually present.
// The v1internal 400 fires on the *mix* of native grounding and
// functionDeclarations, not on the declaration name: a plain declaration named
// google_search that coexists with other callable functions is accepted upstream
// and lets the model issue an ordinary functionCall the client executes. Stripping
// unconditionally would silently delete the client's search tool from every
// mixed-tools request. When grounding IS present, the builtin-named duplicate is
// redundant and is removed; a declarations entry that becomes empty is dropped.
function dropBuiltinNamedDeclarations(
  tools: NonNullable<GeminiRequest["tools"]> | undefined
): NonNullable<GeminiRequest["tools"]> | undefined {
  if (!tools || tools.length === 0) return tools;
  const hasNativeGrounding = tools.some(
    (tool) => (tool as { googleSearch?: unknown }).googleSearch !== undefined
  );
  const cleanedTools = hasNativeGrounding
    ? tools
        .map((tool) => {
          if (!Array.isArray(tool.functionDeclarations)) {
            return tool;
          }
          const customDecls = tool.functionDeclarations.filter(
            (fn) => !GEMINI_BUILTIN_TOOL_NAMES.has(fn.name)
          );
          return { ...tool, functionDeclarations: customDecls };
        })
        .filter(
          (tool) =>
            !Array.isArray(tool.functionDeclarations) || tool.functionDeclarations.length > 0
        )
    : tools;
  return cleanedTools.length > 0 ? cleanedTools : undefined;
}

function wrapInCloudCodeEnvelope(model, cloudCodeRequest, credentials = null) {
  // Fall back to providerSpecificData.projectId — some connections (and post-refresh
  // credentials) store it there rather than at the top level, which otherwise produced a
  // spurious 422 "Missing Google projectId" on the Antigravity /v1beta path (#2480).
  const providerSpecificProjectId = (
    credentials?.providerSpecificData as { projectId?: unknown } | undefined
  )?.projectId;
  let projectId =
    credentials?.projectId ||
    (typeof providerSpecificProjectId === "string" ? providerSpecificProjectId : "");

  if (!projectId) {
    console.warn(
      `[OmniRoute] Antigravity account is missing projectId. ` +
        `Attempting request with empty project — reconnect OAuth to resolve.`
    );
    projectId = "";
  }

  const cleanModel = model.includes("/") ? model.split("/").pop()! : model;

  const envelope: CloudCodeEnvelope = {
    project: projectId,
    requestId: generateAntigravityRequestId(),
    request: {
      sessionId: getAntigravityConversationSessionId(
        credentials,
        (credentials as { _antigravitySessionKey?: string } | null)?._antigravitySessionKey
      ),
      contents: cloudCodeRequest.contents,
      systemInstruction: cloudCodeRequest.systemInstruction,
      generationConfig: applyAntigravityGenerationDefaults(cloudCodeRequest.generationConfig),
      tools: cloudCodeRequest.tools,
      safetySettings: cloudCodeRequest.safetySettings,
    },
    model: cleanModel,
    userAgent: getAntigravityEnvelopeUserAgent(credentials),
    requestType: "agent",
  };
  if (cloudCodeRequest._toolNameMap instanceof Map && cloudCodeRequest._toolNameMap.size > 0) {
    envelope._toolNameMap = cloudCodeRequest._toolNameMap;
  }

  // #9030 — Client system content must NOT be combined with default in systemInstruction
  //
  // The upstream Antigravity / Cloud Code endpoint rejects oversized systemInstruction
  // with 429 RESOURCE_EXHAUSTED. Keep only the lightweight ANTIGRAVITY_DEFAULT_SYSTEM
  // in systemInstruction and relocate any client system content (which can be very
  // large — Hermes ~125k tokens) to the first user message.
  const defaultPart: GeminiPart = { text: ANTIGRAVITY_DEFAULT_SYSTEM };
  const clientParts = envelope.request.systemInstruction?.parts?.slice() ?? [];
  envelope.request.systemInstruction = { role: "system", parts: [defaultPart] };
  prependClientSystemParts(envelope.request, clientParts);

  envelope.request.tools = dropBuiltinNamedDeclarations(envelope.request.tools);

  const hasCustomTools = envelope.request.tools?.some(
    (tool) => (tool.functionDeclarations?.length ?? 0) > 0
  );
  if (hasCustomTools) {
    // Reuse the toolConfig openaiToGeminiBase already computed from the caller's
    // tool_choice (cloudCodeRequest is that function's return value) instead of
    // re-deriving a hardcoded default here — see convertOpenAIToolChoiceToGemini.
    // A rejecting model keeps its omitted toolConfig; the historical VALIDATED
    // fallback applies only to models that accept it.
    if (cloudCodeRequest.toolConfig) {
      envelope.request.toolConfig = cloudCodeRequest.toolConfig;
    } else if (!modelRejectsForcedToolChoice(model)) {
      envelope.request.toolConfig = { functionCallingConfig: { mode: "VALIDATED" } };
    }
  }

  return envelope;
}

function getAntigravityClaudeOutputTokens(model: string, body: Record<string, unknown>): number {
  const resolvedModel = resolveAntigravityModelId(model);
  const catalogCap = capMaxOutputTokens({ provider: "antigravity", model: resolvedModel });
  const ceiling =
    typeof catalogCap === "number" && Number.isFinite(catalogCap) && catalogCap > 0
      ? catalogCap
      : ANTIGRAVITY_CLAUDE_MAX_OUTPUT_TOKENS;
  const requested = body.max_tokens ?? body.max_completion_tokens;
  if (typeof requested === "number" && Number.isFinite(requested) && requested >= 1) {
    return Math.min(Math.floor(requested), ceiling);
  }
  return ceiling;
}

// OpenAI -> Antigravity (Sandbox Cloud Code with wrapper)
export function openaiToAntigravityRequest(model, body, stream, credentials = null) {
  const isClaude = model.toLowerCase().includes("claude");
  // All modern Gemini models (2.5+, 3.x, pro-agent, etc.) use thinking by default
  // and require thought_signature for multi-turn tool calls.
  // Safe default: all non-Claude models via Antigravity are thinking Gemini.
  const modelLower = model.toLowerCase();
  const isThinkingGemini =
    !isClaude &&
    (modelLower.includes("thinking") ||
      modelLower.includes("gemini-4") ||
      modelLower.includes("gemini-3") ||
      modelLower.includes("gemini-2.5") ||
      modelLower.includes("gemini-pro"));
  const signatureNamespace =
    credentials &&
    typeof credentials === "object" &&
    typeof (credentials as Record<string, unknown>)._signatureNamespace === "string"
      ? ((credentials as Record<string, unknown>)._signatureNamespace as string)
      : null;
  const allowSignatureBypass =
    process.env.ANTIGRAVITY_ALLOW_SIGNATURE_BYPASS === "1" ||
    process.env.ANTIGRAVITY_ALLOW_SIGNATURE_BYPASS?.toLowerCase() === "true";
  const cloudCodeRequest = openaiToCloudCodeGeminiRequest(model, body, stream, {
    signatureNamespace,
    signaturelessToolCallMode: isThinkingGemini ? "context" : "native",
    supportsSignatureBypass: isThinkingGemini ? allowSignatureBypass : true,
  });

  if (isClaude) {
    cloudCodeRequest.generationConfig.maxOutputTokens = getAntigravityClaudeOutputTokens(
      model,
      body
    );
  } else {
    // openaiToGeminiBase capped the budget with the provider-neutral spec. Antigravity serves
    // some models with a higher limit (Gemini 4: 262144 vs 65536), so cap again from the
    // caller's request using the resolved Antigravity catalog id (covers bare aliases too).
    const resolvedModel = resolveAntigravityModelId(model);
    const antigravityCap = capMaxOutputTokens(
      { provider: "antigravity", model: resolvedModel },
      (body.max_tokens ?? body.max_completion_tokens) as number | undefined
    );
    if (antigravityCap !== null) cloudCodeRequest.generationConfig.maxOutputTokens = antigravityCap;
  }

  const envelope = wrapInCloudCodeEnvelope(model, cloudCodeRequest, credentials);

  // Requests without an explicit limit use the native upstream default.
  const clientRequestedMaxTokens = body.max_tokens ?? body.max_completion_tokens;
  if (clientRequestedMaxTokens == null && envelope.request?.generationConfig) {
    delete envelope.request.generationConfig.maxOutputTokens;
  }

  // Claude models on Antigravity use their own native thinking — Gemini's thinkingConfig
  // is not understood by the Cloud Code Claude endpoint and must be stripped.
  if (isClaude && envelope.request?.generationConfig) {
    delete envelope.request.generationConfig.thinkingConfig;
  }

  // The executor's opt-in tier selector (ANTIGRAVITY_EFFORT_TIER_SELECTION) reads the client
  // effort from the envelope; the executor strips the key before the upstream request. Only
  // with the flag set, so the default envelope keeps its shape.
  if (isAntigravityEffortTierSelectionEnabled() && body.reasoning_effort !== undefined) {
    (envelope as Record<string, unknown>).reasoning_effort = body.reasoning_effort;
  }
  return envelope;
}

// Register
register(
  FORMATS.OPENAI,
  FORMATS.GEMINI,
  (model, body, stream = false, credentials = null) =>
    openaiToGeminiRequest(model, body, stream, credentials, {
      signaturelessToolCallMode: "context",
    }),
  null
);
register(FORMATS.OPENAI, FORMATS.ANTIGRAVITY, openaiToAntigravityRequest, null);

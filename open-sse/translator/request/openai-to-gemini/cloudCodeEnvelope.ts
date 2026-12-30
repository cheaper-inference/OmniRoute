import { ANTIGRAVITY_DEFAULT_SYSTEM } from "../../../config/constants.ts";
import {
  generateAntigravityRequestId,
  getAntigravityConversationSessionId,
  getAntigravityEnvelopeUserAgent,
} from "../../../services/antigravityIdentity.ts";
import {
  applyAntigravityGenerationDefaults,
  type GeminiContent,
  type GeminiGenerationConfig,
  type GeminiPart,
} from "./helpers.ts";

// Observed Antigravity wrapper output cap, not an underlying model capability.
// Keep this bridge-local: Antigravity currently caps visible output around 16K.
// See: https://github.com/keisksw/antigravity-output-analysis
export const ANTIGRAVITY_CLAUDE_MAX_OUTPUT_TOKENS = 16_384;

// Gemini built-in tool names that Antigravity's v1internal endpoint rejects with a
// 400 when they are mixed with functionDeclarations in the same request. These must
// be stripped from the Cloud Code envelope's functionDeclarations.
export const GEMINI_BUILTIN_TOOL_NAMES = new Set<string>([
  "google_search",
  "web_search",
  "search_web",
  "googleSearch",
]);

export type GeminiFunctionDeclaration = {
  name: string;
  description: string;
  parameters: unknown;
};

export type GeminiFunctionCallingConfig = {
  mode: string;
  allowedFunctionNames?: string[];
};

export type CloudCodeEnvelope = {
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

export type CloudCodeRequestInput = {
  contents?: GeminiContent[];
  systemInstruction?: GeminiContent;
  generationConfig: GeminiGenerationConfig;
  tools?: Array<{
    functionDeclarations?: Array<Record<string, unknown> | GeminiFunctionDeclaration>;
    googleSearch?: Record<string, unknown>;
    googleSearchRetrieval?: Record<string, unknown>;
  }>;
  safetySettings?: unknown;
  toolConfig?: { functionCallingConfig: Record<string, unknown> };
  _toolNameMap?: Map<string, string>;
};

export function isAntigravityThinkingGemini(model: string, isThinkingLevelModel: boolean): boolean {
  const modelLower = model.toLowerCase();
  return (
    !modelLower.includes("claude") &&
    (modelLower.includes("thinking") ||
      modelLower.includes("gemini-4") ||
      modelLower.includes("gemini-3") ||
      modelLower.includes("gemini-2.5") ||
      modelLower.includes("gemini-pro") ||
      isThinkingLevelModel)
  );
}

export function isAntigravitySignatureBypassAllowed(): boolean {
  return (
    process.env.ANTIGRAVITY_ALLOW_SIGNATURE_BYPASS === "1" ||
    process.env.ANTIGRAVITY_ALLOW_SIGNATURE_BYPASS?.toLowerCase() === "true"
  );
}

/**
 * Prepend client system parts to the first user message so they still guide the model's
 * behavior early in the conversation (#9030). A history that opens with a model turn gets a new
 * user turn instead: a system text there would read as a model utterance.
 */
export function prependClientSystemParts(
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
export function dropBuiltinNamedDeclarations<
  T extends { functionDeclarations?: Array<{ name?: unknown }> },
>(tools: T[] | undefined): T[] | undefined {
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
            (fn) => typeof fn.name !== "string" || !GEMINI_BUILTIN_TOOL_NAMES.has(fn.name)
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

export function wrapInCloudCodeEnvelope(
  model: string,
  cloudCodeRequest: CloudCodeRequestInput,
  credentials: Record<string, unknown> | null = null,
  options: { rejectsForcedToolChoice?: boolean } = {}
): CloudCodeEnvelope {
  // Fall back to providerSpecificData.projectId — some connections (and post-refresh
  // credentials) store it there rather than at the top level, which otherwise produced a
  // spurious 422 "Missing Google projectId" on the Antigravity /v1beta path (#2480).
  const providerSpecificProjectId = (
    credentials?.providerSpecificData as { projectId?: unknown } | undefined
  )?.projectId;
  let projectId =
    (typeof credentials?.projectId === "string" ? credentials.projectId : "") ||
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
      tools: cloudCodeRequest.tools as CloudCodeEnvelope["request"]["tools"],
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
    // Reuse the toolConfig the request translator already computed from the caller's
    // tool_choice instead of re-deriving a hardcoded default here — see
    // convertOpenAIToolChoiceToGemini. A rejecting model keeps its omitted toolConfig;
    // the historical VALIDATED fallback applies only to models that accept it.
    if (
      cloudCodeRequest.toolConfig &&
      typeof cloudCodeRequest.toolConfig.functionCallingConfig?.mode === "string"
    ) {
      envelope.request.toolConfig =
        cloudCodeRequest.toolConfig as CloudCodeEnvelope["request"]["toolConfig"];
    } else if (!options.rejectsForcedToolChoice) {
      envelope.request.toolConfig = { functionCallingConfig: { mode: "VALIDATED" } };
    }
  }

  return envelope;
}

export function getAntigravityClaudeOutputTokens(
  body: Record<string, unknown>,
  catalogCap: number | null
): number {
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

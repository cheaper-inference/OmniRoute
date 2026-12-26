import { createHash } from "node:crypto";
import { resolve } from "node:path";
import { z } from "zod";
import { canonicalJson } from "../skills/stableJson";
import type { AcpPromptResult, NativeAcpSessionOptions } from "./manager";
import { parseSpawnOptions, type AcpSpawnOptions } from "./launchConfig";
import { snapshotHttpMcpServers } from "./nativeClient";
import { getRegisteredAgentById } from "./registry";

export interface AcpConversationIdentity {
  agentId: string;
  /** Trusted application identity, never inferred authentication from client headers. */
  scope: {
    principalId: string;
    connectionId: string;
    conversationId: string;
    /** The owner advances this when effective model, instructions, tools or authorization change. */
    configurationRevision: string;
  };
}

export interface AcpConversationPromptRequest extends AcpConversationIdentity {
  turnId: string;
  previousTurnId: string | null;
  /** Only the new turn; the worker already owns the preceding conversation. */
  prompt: string;
  spawnOptions?: AcpSpawnOptions;
  nativeOptions?: NativeAcpSessionOptions;
  timeoutMs?: number;
  signal?: AbortSignal;
}

export type AcpConversationPromptResult = Extract<AcpPromptResult, { backendMode: "acp" }> & {
  sessionId: string;
  turnId: string;
  /** Reusing a worker is not evidence that the upstream prompt cache was hit. */
  reused: boolean;
  /** A replay must not be booked as another provider request or usage observation. */
  replayed: boolean;
};

type AcpConversationErrorCode =
  | "ACP_CONVERSATION_INVALID_REQUEST"
  | "ACP_CONVERSATION_UNSUPPORTED_AGENT"
  | "ACP_CONVERSATION_MANAGED_SESSION"
  | "ACP_CONVERSATION_BUSY"
  | "ACP_CONVERSATION_RESET_REQUIRED"
  | "ACP_CONVERSATION_REPLAY_CONFLICT"
  | "ACP_CONVERSATION_CAPACITY"
  | "ACP_CONVERSATION_CANCELLED"
  | "ACP_CONVERSATION_FAILED";

const ERROR_MESSAGES: Record<AcpConversationErrorCode, string> = {
  ACP_CONVERSATION_INVALID_REQUEST: "ACP conversation request is invalid",
  ACP_CONVERSATION_UNSUPPORTED_AGENT: "ACP conversations require a registered native ACP agent",
  ACP_CONVERSATION_MANAGED_SESSION:
    "ACP conversation sessions must use the conversation prompt API",
  ACP_CONVERSATION_BUSY: "ACP conversation already has an active prompt",
  ACP_CONVERSATION_RESET_REQUIRED: "ACP conversation requires an explicit reset and initial turn",
  ACP_CONVERSATION_REPLAY_CONFLICT: "ACP conversation turn does not match the completed request",
  ACP_CONVERSATION_CAPACITY: "ACP conversation capacity is occupied by active or retiring workers",
  ACP_CONVERSATION_CANCELLED: "ACP conversation prompt was cancelled",
  ACP_CONVERSATION_FAILED: "ACP conversation transport failed; reset before continuing",
};

export class AcpConversationError extends Error {
  constructor(readonly code: AcpConversationErrorCode) {
    super(ERROR_MESSAGES[code]);
    this.name = "AcpConversationError";
  }
}

const identityValue = z.string().regex(/^[A-Za-z0-9._:-]{1,256}$/);
const identitySchema = z
  .object({
    agentId: identityValue,
    scope: z
      .object({
        principalId: identityValue,
        connectionId: identityValue,
        conversationId: identityValue,
        configurationRevision: identityValue,
      })
      .strict(),
  })
  .strict();
const mcpServerSchema = z
  .object({
    name: z.string().min(1).max(256),
    url: z.string().url().max(8192),
    headers: z
      .array(
        z
          .object({
            name: z.string().min(1).max(256),
            value: z.string().max(8192),
            _meta: z.record(z.string(), z.unknown()).nullable().optional(),
          })
          .strict()
      )
      .max(64),
    type: z.literal("http").optional(),
    _meta: z.record(z.string(), z.unknown()).nullable().optional(),
  })
  .strict();
const callback = z.custom<(update: never) => void>((value) => typeof value === "function");
const requestSchema = identitySchema
  .extend({
    turnId: identityValue,
    previousTurnId: identityValue.nullable(),
    prompt: z.string().min(1),
    spawnOptions: z.unknown().optional(),
    nativeOptions: z
      .object({
        httpMcpServers: z.array(mcpServerSchema).max(32).optional(),
        onToolUpdate: callback.optional(),
        onUsageUpdate: callback.optional(),
      })
      .strict()
      .optional(),
    timeoutMs: z.number().int().positive().max(2_147_483_647).optional(),
    signal: z.instanceof(AbortSignal).optional(),
  })
  .strict();

function digest(value: unknown): string {
  return createHash("sha256").update(JSON.stringify(value)).digest("base64url");
}

/** Hash identity separately from configuration so changes require an explicit reset. */
export function conversationKey(identity: AcpConversationIdentity): string {
  const parsed = identitySchema.safeParse(identity);
  if (!parsed.success) throw new AcpConversationError("ACP_CONVERSATION_INVALID_REQUEST");
  const { agentId, scope } = parsed.data;
  return digest([
    "acp-conversation-v1",
    agentId.toLowerCase(),
    scope.principalId,
    scope.connectionId,
    scope.conversationId,
  ]);
}

/** Capture launch/grant values before the first await; callbacks remain per-turn observations. */
export function prepareConversationRequest(input: AcpConversationPromptRequest) {
  const parsed = requestSchema.safeParse(input);
  if (!parsed.success) throw new AcpConversationError("ACP_CONVERSATION_INVALID_REQUEST");
  const request = parsed.data as AcpConversationPromptRequest;
  if (request.turnId === request.previousTurnId)
    throw new AcpConversationError("ACP_CONVERSATION_INVALID_REQUEST");
  const definition = getRegisteredAgentById(request.agentId);
  if (!definition || definition.protocol !== "stdio" || definition.backendMode !== "acp")
    throw new AcpConversationError("ACP_CONVERSATION_UNSUPPORTED_AGENT");
  try {
    const parsedOptions = parseSpawnOptions(
      request.spawnOptions === undefined ? {} : request.spawnOptions
    );
    const spawnOptions = { ...parsedOptions, cwd: resolve(parsedOptions.cwd || process.cwd()) };
    const nativeOptions = {
      ...request.nativeOptions,
      httpMcpServers: snapshotHttpMcpServers(request.nativeOptions?.httpMcpServers),
    };
    // Hash the JSON sent to the worker with stable key ordering inside metadata.
    const canonicalMcpServers = canonicalJson(
      JSON.parse(JSON.stringify(nativeOptions.httpMcpServers))
    );
    const configuration = digest([
      "acp-conversation-configuration-v1",
      request.scope.configurationRevision,
      spawnOptions.cwd,
      Object.entries(spawnOptions.env || {})
        .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
        .map(([key, value]) => [key, value ?? null]),
      definition.id,
      definition.binary,
      [...definition.spawnArgs],
      canonicalMcpServers,
    ]);
    return {
      ...request,
      agentId: definition.id,
      spawnOptions,
      nativeOptions,
      key: conversationKey({ agentId: definition.id, scope: request.scope }),
      configuration,
      requestDigest: digest([
        configuration,
        request.turnId,
        request.previousTurnId,
        request.prompt,
      ]),
    };
  } catch {
    // Clone and serialization errors can contain caller-supplied values; keep the error opaque.
    throw new AcpConversationError("ACP_CONVERSATION_INVALID_REQUEST");
  }
}

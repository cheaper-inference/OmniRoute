import { canonicalJsonSha256 } from "@/lib/skills/stableJson";

import type { AgentRequestContext } from "../agentRequestContext.ts";
import type { AntigravityCredentialsLike } from "../antigravityIdentity.ts";
import { getAntigravityConversationSessionId } from "../antigravityIdentity.ts";
import { stripClaudeSystemBillingLine } from "../../utils/claudeBillingLine.ts";
import { effortRecord, readSerializedProfileEffort } from "./profileEffortWire.ts";

type Actor = Pick<AgentRequestContext, "namespaceRef" | "conversationRef" | "actorRef">;
type Phase = { role: string; phase: string } | undefined;

function orderedInstructions(chat: unknown): unknown[] {
  if (!Array.isArray(chat)) return [];
  const instructions: unknown[] = [];
  for (const raw of chat) {
    const entry = effortRecord(raw);
    if (entry.role !== "system" && entry.role !== "developer") break;
    instructions.push([entry.role, entry.content ?? null]);
  }
  return instructions;
}

function stableOutputContract(body: Record<string, unknown>): unknown[] {
  const generation = effortRecord(body.generationConfig ?? body.generation_config);
  return [
    body.response_format ??
      effortRecord(body.output_config).format ??
      effortRecord(body.text).format ??
      null,
    generation.responseMimeType ?? null,
    generation.responseJsonSchema ?? generation.responseSchema ?? null,
  ];
}

function stablePrefix(value: unknown): unknown {
  const body = effortRecord(value);
  const stableSystem = { system: body.system };
  // Scope the stable prefix without changing the protocol's attribution block on the wire.
  stripClaudeSystemBillingLine(stableSystem);
  return [
    stableSystem.system ?? null,
    body.systemInstruction ?? body.system_instruction ?? null,
    body.instructions ?? null,
    orderedInstructions(body.messages ?? body.input),
    body.tools ?? null,
    body.tool_choice ?? body.toolConfig ?? null,
    ...stableOutputContract(body),
  ];
}

export function deriveProfileCacheScope(
  actor: Actor,
  phase: Phase,
  destination: { provider: string; model: string; connectionId: string | null },
  body: unknown,
  effort: unknown
): string {
  // The selected prefix is JSON on every wire protocol. Normalize missing JS
  // properties before canonical hashing so wire-equivalent shapes share a scope.
  const prefix: unknown = JSON.parse(JSON.stringify(stablePrefix(body)));
  return canonicalJsonSha256([
    "omniroute-profile-cache-v1",
    actor.namespaceRef,
    actor.conversationRef,
    actor.actorRef,
    phase?.role ?? null,
    phase?.phase ?? null,
    destination.provider,
    destination.model,
    destination.connectionId,
    effort ?? null,
    prefix,
  ]);
}

/** Replace the existing envelope's session only when a verified profile owns this ingress. */
export function scopeAntigravityProfileEnvelope(
  body: Record<string, unknown>,
  credentials: AntigravityCredentialsLike,
  provider: string,
  actor: Actor,
  phase: Phase
): Record<string, unknown> {
  const wireModel = body.model;
  const request = effortRecord(body.request);
  if (typeof wireModel !== "string" || !Object.keys(request).length) return body;
  const wireEffort = readSerializedProfileEffort(provider, wireModel, body);
  const scope = deriveProfileCacheScope(
    actor,
    phase,
    { provider, model: wireModel, connectionId: credentials.connectionId ?? null },
    request,
    wireEffort
  );
  return {
    ...body,
    request: { ...request, sessionId: getAntigravityConversationSessionId(credentials, scope) },
  };
}

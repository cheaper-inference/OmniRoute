import type {
  AgenticOrchestrationConfig,
  OrchestrationReasoning,
  OrchestrationRole,
  OrchestrationRoleTargets,
} from "../combo/orchestrationRoles.ts";
import { isAntigravityClientEffortModel } from "../../config/antigravityClientEffort.ts";
import { isAntigravityProvider } from "../../utils/antigravityLiteralModelIds.ts";
import { isContentPolicyRefusal } from "../../utils/contentPolicyError.ts";
import { errorResponse } from "../../utils/error.ts";
import { currentAgentRequestContext } from "../agentRequestContext.ts";
import { checkFallbackError } from "../accountFallback.ts";
import { compactAgenticBody } from "../agenticCompaction.ts";
import { countCompletedToolRounds, stalledToolLoopReason } from "../agenticLoopGuard.ts";
import type { OrchestrationReference } from "../combo/orchestrationReferenceSelection.ts";
import type { ComboLogger, ResolvedComboTarget, ResolvedComboUnit } from "../combo/types.ts";
import { getNativeGeminiThinkingSpec, getResolvedModelCapabilities } from "../modelCapabilities.ts";
import {
  OrchestrationLimitError,
  runWithOrchestrationPhase,
  type OrchestrationPhase,
} from "../orchestrationRequest.ts";
import {
  buildOrchestrationBody,
  inferOrchestrationFormat,
  resolveToolSelection,
  type OrchestrationBody,
  type Phase,
  type ToolRequirement,
} from "./bodies.ts";
import { profileModelEffortCapabilities } from "./profileEffort.ts";
import {
  captureOrchestrationResponse,
  FINAL_RESPONSE_BYTES,
  inspectOrchestrationError,
  INTERNAL_RESPONSE_BYTES,
  OrchestrationOutputError,
  parsePlannerDecision,
  parseReviewerDecision,
  type CapturedOrchestrationResponse,
} from "./response.ts";

export type OrchestrationTarget = {
  unit: ResolvedComboUnit;
  /** Resolved leaves for compatibility. Referenced Combos still run as one unit. */
  members: ResolvedComboTarget[];
  references?: ReadonlyMap<string, OrchestrationReference>;
  acceptsModel?: (model: string) => boolean;
};

type RuntimeOptions = {
  body: OrchestrationBody;
  orchestrationToolHistory?: () => OrchestrationBody;
  roles: OrchestrationRoleTargets<OrchestrationTarget>;
  config: AgenticOrchestrationConfig;
  signal: AbortSignal;
  sourceFormat?: string | null;
  log: ComboLogger;
  dispatch: (request: OrchestrationBody, target: OrchestrationTarget) => Promise<Response>;
};

type Pass = {
  role: OrchestrationRole;
  phase: Phase;
  instruction: string;
  evidence?: unknown;
};

const RETRYABLE_ROLE_STATUSES = new Set([408, 425, 429, 500, 502, 503, 504]);

const PLAN = [
  "Decide whether the client should run tools or the answer is ready.",
  'Return exactly one JSON object with an action ("execute" or "finalize") and concise instructions.',
  "Use the supplied tool catalog as reference. Respond with instructions or a draft only.",
].join(" ");
const EXECUTE = [
  "Use the supplied plan as context to emit native client tool calls when needed.",
  "Use the existing tool choice and schemas. Group independent calls when the client supports it.",
].join(" ");
const FINALIZE = [
  "Answer the original user request using the returned evidence.",
  "Preserve the client's output format and distinguish unfinished work from verified results.",
].join(" ");
const REVIEW = [
  "Review the complete candidate against the original request and available evidence.",
  'Return exactly one JSON object with a verdict ("approve" or "revise") and a reason.',
  "Supply a concise actionable reason when requesting revision. Verify claims using the evidence.",
].join(" ");
const REVISE = [
  "Revise the original answer using the supplied candidate and review evidence.",
  "Keep the original output contract and accurately describe any evidence that is missing.",
].join(" ");

function invalid(status: number, code: string, message: string): Response {
  return errorResponse(status, message, { code });
}

export function orchestrationRuntimeError(error: unknown, signal: AbortSignal): Response {
  if (error instanceof OrchestrationLimitError)
    return invalid(error.status, error.code, error.message);
  if (signal.aborted) {
    return signal.reason?.name === "TimeoutError"
      ? invalid(504, "orchestration_deadline", "Orchestration deadline reached")
      : invalid(499, "orchestration_canceled", "Orchestration was canceled");
  }
  if (error instanceof OrchestrationOutputError) return invalid(502, error.code, error.message);
  return invalid(502, "orchestration_upstream_failed", "The orchestration request failed");
}

function roleFailure(role: OrchestrationRole): Response {
  return invalid(
    503,
    "orchestration_role_unavailable",
    `No configured ${role} target is available`
  );
}

function requiredToolFailure(): Response {
  return invalid(
    422,
    "orchestration_required_tool",
    "The Orchestrator could not satisfy the requested tool choice within its limits"
  );
}

function targetName(target: OrchestrationTarget): string {
  return target.unit.kind === "model" ? target.unit.modelStr : target.unit.comboName;
}

function effortSupported(
  model: string,
  effort: string,
  supported: readonly string[] | null
): boolean {
  const fixedTier = getNativeGeminiThinkingSpec(model).fixedTier;
  return fixedTier ? fixedTier === effort : supported?.includes(effort) === true;
}

function profileEffortSupported(model: string, effort: string): boolean {
  const slash = model.indexOf("/");
  // The live alias picks its concrete tier using the current account's offers during dispatch.
  if (
    slash > 0 &&
    isAntigravityProvider(model.slice(0, slash)) &&
    isAntigravityClientEffortModel(model.slice(slash + 1))
  )
    return true;
  return profileModelEffortCapabilities({ model }).supported?.includes(effort) === true;
}

function allowsRoleTools(
  role: OrchestrationRole,
  capabilities: ReturnType<typeof getResolvedModelCapabilities>
): boolean {
  return role !== "executor" || capabilities.supportsTools !== false;
}

function allowsRoleEffort(
  model: string,
  reasoning: OrchestrationReasoning,
  capabilities: ReturnType<typeof getResolvedModelCapabilities>,
  profileActive: boolean
): boolean {
  return (
    reasoning.mode !== "explicit" ||
    (profileActive
      ? profileEffortSupported(model, reasoning.effort)
      : effortSupported(model, reasoning.effort, capabilities.supportedThinkingEfforts))
  );
}

function acceptsRoleModel(
  role: OrchestrationRole,
  reasoning: OrchestrationReasoning,
  model: string,
  profileActive: boolean
): boolean {
  const capabilities = getResolvedModelCapabilities(model);
  return (
    allowsRoleTools(role, capabilities) &&
    allowsRoleEffort(model, reasoning, capabilities, profileActive)
  );
}

function assessCandidate(
  target: OrchestrationTarget,
  role: OrchestrationRole,
  reasoning: OrchestrationReasoning,
  profileActive: boolean
): { skip: string } | { target: OrchestrationTarget; structured: boolean } {
  const members = target.members.map((member) => ({
    member,
    capabilities: getResolvedModelCapabilities(member.modelStr),
  }));
  if (members.length === 0) return { skip: "target_empty" };
  const toolCapable = members.filter(({ capabilities }) => allowsRoleTools(role, capabilities));
  if (toolCapable.length === 0) return { skip: "tool_capability" };
  const compatible = toolCapable.filter(({ member, capabilities }) =>
    allowsRoleEffort(member.modelStr, reasoning, capabilities, profileActive)
  );
  if (compatible.length === 0) return { skip: "unsupported_effort" };
  return {
    target:
      target.unit.kind === "model"
        ? target
        : {
            ...target,
            members: compatible.map(({ member }) => member),
            acceptsModel: (model) => acceptsRoleModel(role, reasoning, model, profileActive),
          },
    structured: compatible.every(({ capabilities }) => capabilities.structuredOutput === true),
  };
}

function compactRole(
  options: RuntimeOptions,
  target: OrchestrationTarget,
  body: OrchestrationBody
) {
  const config = options.config.contextCompaction;
  const defaultMax = config?.defaultMaxChars ?? 400_000;
  const limit = (model: string) => config?.modelMaxChars?.[model] ?? defaultMax;
  // A referenced Combo keeps its strategy. Use the tightest configured limit of
  // its possible leaves when the final leaf cannot yet be known.
  const conservative = target.members.reduce(
    (smallest, leaf) => (limit(leaf.modelStr) < limit(smallest) ? leaf.modelStr : smallest),
    target.members[0]?.modelStr ?? targetName(target)
  );
  const profileFormat = currentAgentRequestContext()
    ? inferOrchestrationFormat(options.body, options.sourceFormat)
    : undefined;
  return compactAgenticBody(body, conservative, config, true, profileFormat);
}

function phaseReceipt(
  pass: Pass,
  target: OrchestrationTarget,
  reasoning: OrchestrationReasoning,
  fallbackReason?: string
): OrchestrationPhase {
  return {
    role: pass.role,
    phase: pass.phase,
    target: targetName(target),
    ...(reasoning.mode === "explicit" ? { requestedEffort: reasoning.effort } : {}),
    ...(currentAgentRequestContext() ? { profileReasoning: reasoning } : {}),
    ...(fallbackReason ? { fallbackReason } : {}),
  };
}

function prepareCandidate(
  ctx: RuntimeOptions,
  pass: Pass,
  target: OrchestrationTarget,
  reasoning: OrchestrationReasoning,
  structured: boolean
) {
  const phaseBody = buildOrchestrationBody({
    ...pass,
    body: ctx.body,
    format: inferOrchestrationFormat(ctx.body, ctx.sourceFormat),
    prompt: target.unit.kind === "model" ? target.unit.prompt : undefined,
    model: target.members[0]?.modelStr ?? targetName(target),
    reasoning: currentAgentRequestContext() ? { mode: "inherit" } : reasoning,
    structured,
  });
  return compactRole(ctx, target, phaseBody);
}

async function roleFallbackReason(
  response: Response,
  target: OrchestrationTarget,
  pass: Pass,
  signal: AbortSignal
): Promise<string | undefined> {
  const { status, headers } = response;
  if (headers.get("x-omniroute-orchestration-incompatible") === "1") return "target_compatibility";
  if (pass.phase === "review" && status === 413) return "context_overflow";
  if (!RETRYABLE_ROLE_STATUSES.has(status) && status !== 422) return;
  const failure = await inspectOrchestrationError(response, signal);
  if (failure.code === "orchestration_price_unavailable") return "price_unavailable";
  if (currentAgentRequestContext() && failure.code === "orchestration_unsupported_effort")
    return "unsupported_effort";
  if (status === 422 || isContentPolicyRefusal(failure)) return;
  const provider = target.unit.kind === "model" ? target.unit.provider : null;
  if (
    checkFallbackError(status, failure.message ?? null, 0, null, provider, headers, null, failure)
      .shouldFallback
  )
    return `status_${status}`;
}

function discard(response?: Response): void {
  if (response?.body) void response.body.cancel().catch(() => undefined);
}

async function dispatchRoleCandidate(
  ctx: RuntimeOptions,
  target: OrchestrationTarget,
  body: OrchestrationBody,
  phase: OrchestrationPhase
): Promise<Response> {
  try {
    const response = await runWithOrchestrationPhase(phase, () => ctx.dispatch(body, target));
    if (ctx.signal.aborted) {
      discard(response);
      ctx.signal.throwIfAborted();
    }
    return response;
  } catch (error) {
    if (ctx.signal.aborted) throw error;
    if (error instanceof OrchestrationLimitError) {
      if (
        error.code !== "orchestration_price_unavailable" &&
        !(currentAgentRequestContext() && error.code === "orchestration_unsupported_effort")
      )
        throw error;
      return invalid(error.status, error.code, error.message);
    }
    return invalid(
      502,
      "orchestration_role_dispatch_failed",
      "The role target failed before responding"
    );
  }
}

type RoleCursor = { index: number; reason?: string };

async function runRole(
  ctx: RuntimeOptions,
  pass: Pass,
  cursor: RoleCursor = { index: 0 }
): Promise<Response> {
  const route = ctx.roles[pass.role];
  if (!route) return roleFailure(pass.role);
  let fallbackReason = cursor.reason;
  let lastError: Response | undefined;
  for (; cursor.index < route.targets.length; cursor.index++) {
    const target = route.targets[cursor.index];
    ctx.signal.throwIfAborted();
    const eligibility = assessCandidate(
      target,
      pass.role,
      route.reasoning,
      !!currentAgentRequestContext()
    );
    if ("skip" in eligibility) {
      fallbackReason = eligibility.skip;
      ctx.log.warn("ORCHESTRATION", `Skipped ${pass.role} target: ${fallbackReason}`);
      continue;
    }
    const prepared = prepareCandidate(
      ctx,
      fallbackReason === "plan_repair"
        ? { ...pass, instruction: `${PLAN} Follow the JSON format exactly.` }
        : pass,
      eligibility.target,
      route.reasoning,
      eligibility.structured
    );
    if (prepared.overLimit) {
      fallbackReason = "context_overflow";
      discard(lastError);
      lastError = invalid(
        413,
        "orchestration_context_overflow",
        "Required Orchestrator context exceeds this target's character budget"
      );
      continue;
    }
    discard(lastError);
    const response = await dispatchRoleCandidate(
      ctx,
      eligibility.target,
      prepared.body,
      phaseReceipt(pass, target, route.reasoning, fallbackReason)
    );
    if (response.ok || cursor.index === route.targets.length - 1) return response;
    fallbackReason = await roleFallbackReason(response, target, pass, ctx.signal);
    if (!fallbackReason) return response;
    lastError = response;
    ctx.log.warn("ORCHESTRATION", `${pass.role} target unavailable: ${fallbackReason}`);
  }
  return (
    lastError ??
    (fallbackReason === "unsupported_effort"
      ? invalid(
          422,
          "orchestration_unsupported_effort",
          "No target supports the configured role effort"
        )
      : roleFailure(pass.role))
  );
}

async function collectCandidate(
  ctx: RuntimeOptions,
  pass: Pass,
  limit: number,
  review: boolean,
  cursor: RoleCursor
): Promise<CapturedOrchestrationResponse | Response> {
  const response = await runRole(ctx, pass, cursor);
  if (!response.ok) return response;
  const captured = await captureOrchestrationResponse(response, {
    limit,
    review,
    includeEvidence: pass.phase === "execute",
    signal: ctx.signal,
    format: inferOrchestrationFormat(ctx.body, ctx.sourceFormat),
    model: pass.role,
  });
  return pass.phase !== "execute" && captured.toolNames.length > 0
    ? invalid(
        502,
        "orchestration_unexpected_tool_call",
        "A tool-free orchestration phase returned a tool call"
      )
    : captured;
}

function invalidOutputReason(
  pass: Pass,
  result: CapturedOrchestrationResponse,
  toolRequired: boolean
): string | undefined {
  if (!result.retryableText) return;
  if (pass.phase === "plan" && !parsePlannerDecision(result.body)) return "invalid_plan";
  if (pass.phase === "review" && !parseReviewerDecision(result.body)) return "invalid_review";
  if (pass.phase === "execute" && toolRequired) return "missing_tool_call";
}

async function collectPass(
  ctx: RuntimeOptions,
  pass: Pass,
  limit: number,
  review = false,
  toolRequired = false
): Promise<CapturedOrchestrationResponse | Response> {
  const cursor: RoleCursor = { index: 0 };
  const count = ctx.roles[pass.role]?.targets.length ?? 0;
  let repairIndex = -1;
  while (true) {
    const result = await collectCandidate(ctx, pass, limit, review, cursor);
    if (result instanceof Response) return result;
    const reason = invalidOutputReason(pass, result, toolRequired);
    if (!reason) return result;
    // A repair belongs to this candidate. Never restart earlier targets or
    // apply the repair instruction to a different target after an HTTP error.
    if (reason === "invalid_plan" && cursor.index !== repairIndex) {
      repairIndex = cursor.index;
      cursor.reason = "plan_repair";
      continue;
    }
    if (cursor.index + 1 >= count) return result;
    cursor.index++;
    cursor.reason = reason;
  }
}

async function plan(
  ctx: RuntimeOptions,
  requirement: ToolRequirement
): Promise<ReturnType<typeof parsePlannerDecision> | Response> {
  const result = await collectPass(
    ctx,
    {
      role: "planner",
      phase: "plan",
      evidence: {
        toolCatalog: ctx.body.tools ?? ctx.body.functions,
        requiredToolNames: requirement.names,
        toolRequired: requirement.kind === "required",
      },
      instruction: PLAN,
    },
    INTERNAL_RESPONSE_BYTES
  );
  if (result instanceof Response) return result;
  return parsePlannerDecision(result.body);
}

async function reviewFinal(
  ctx: RuntimeOptions,
  initial: CapturedOrchestrationResponse
): Promise<Response> {
  let candidate = initial;
  const maxRevisions = ctx.config.review?.maxRevisions ?? 1;
  for (let revision = 0; revision <= maxRevisions; revision++) {
    const reviewed = await collectPass(
      ctx,
      {
        role: "reviewer",
        phase: "review",
        instruction: REVIEW,
        evidence: { candidate: candidate.reviewable },
      },
      INTERNAL_RESPONSE_BYTES
    );
    if (reviewed instanceof Response) return reviewed;
    const verdict = parseReviewerDecision(reviewed.body);
    if (!verdict)
      return invalid(502, "orchestration_review_invalid", "Reviewer returned an invalid verdict");
    if (verdict.verdict === "approve") return candidate.replay();
    if (revision === maxRevisions) break;
    const next = await collectPass(
      ctx,
      {
        role: "planner",
        phase: "revise",
        instruction: REVISE,
        evidence: { candidate: candidate.reviewable, review: verdict.reason },
      },
      FINAL_RESPONSE_BYTES,
      true
    );
    if (next instanceof Response) return next;
    candidate = next;
  }
  return invalid(
    502,
    "orchestration_review_exhausted",
    "Reviewer did not approve within the revision limit"
  );
}

async function finalize(ctx: RuntimeOptions, evidence?: unknown): Promise<Response> {
  const pass: Pass = { role: "planner", phase: "finalize", instruction: FINALIZE, evidence };
  if (!ctx.roles.reviewer) return runRole(ctx, pass);
  const result = await collectPass(ctx, pass, FINAL_RESPONSE_BYTES, true);
  if (result instanceof Response) return result;
  return reviewFinal(ctx, result);
}

function toolSatisfied(
  result: CapturedOrchestrationResponse,
  requirement: ToolRequirement
): boolean {
  return (
    result.toolNames.length > 0 &&
    (!requirement.names.length ||
      result.toolNames.every((name) => requirement.names.includes(name)))
  );
}

async function execute(
  ctx: RuntimeOptions,
  decision: NonNullable<ReturnType<typeof parsePlannerDecision>>,
  requirement: ToolRequirement
): Promise<Response> {
  const result = await collectPass(
    ctx,
    {
      role: "executor",
      phase: "execute",
      instruction: EXECUTE,
      evidence: { plan: decision.instructions },
    },
    FINAL_RESPONSE_BYTES,
    Boolean(ctx.roles.reviewer),
    requirement.kind === "required"
  );
  if (result instanceof Response) return result;
  if (toolSatisfied(result, requirement)) return result.replay();
  if (requirement.kind === "required" || result.toolNames.length > 0) return requiredToolFailure();
  return finalize(ctx, {
    executor: result.reviewable,
    plan: decision.instructions,
  });
}

function toolLoopStop(ctx: RuntimeOptions, history: OrchestrationBody): string | null {
  const observedRounds = countCompletedToolRounds(history);
  return observedRounds >= (ctx.config.maxToolRounds ?? 8)
    ? "The configured limit on observed completed tool rounds was reached."
    : stalledToolLoopReason(history);
}

async function orchestrate(options: RuntimeOptions): Promise<Response> {
  options.signal.throwIfAborted();
  const native = options.orchestrationToolHistory?.();
  const { body, requirement } = resolveToolSelection(options.body, native);
  const ctx = { ...options, body };
  const tools = ctx.body.tools ?? ctx.body.functions;
  const hasTools = Array.isArray(tools) && tools.length > 0;
  if (requirement.kind === "required" && !hasTools) return requiredToolFailure();
  if (requirement.kind === "none" || !hasTools) return finalize(ctx);

  const stopped = toolLoopStop(ctx, native ?? ctx.body);
  if (stopped) {
    if (requirement.kind === "required") return requiredToolFailure();
    return finalize(ctx, { limitation: stopped });
  }

  const decision = await plan(ctx, requirement);
  if (decision instanceof Response) return decision;
  if (!decision)
    return invalid(
      502,
      "orchestration_plan_invalid",
      "Planner returned an invalid routing decision"
    );
  if (decision.action === "execute" || requirement.kind === "required") {
    return execute(ctx, decision, requirement);
  }
  return finalize(ctx, { draft: decision.instructions });
}

export async function handleVersionTwoOrchestration(ctx: RuntimeOptions): Promise<Response> {
  try {
    if (ctx.body.previous_response_id)
      return invalid(
        400,
        "orchestration_unresolved_continuation",
        "Resolve the previous response before orchestrating"
      );
    return await orchestrate(ctx);
  } catch (error) {
    return orchestrationRuntimeError(error, ctx.signal);
  }
}

import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";

import { getTaskManager, type TaskState } from "@/lib/a2a/taskManager";
import { authorizeA2ATaskRoute } from "@/app/api/a2a/_auth";
import { createConductorTask } from "@/lib/conductor/hubProxy";
import { dashboardActivity } from "@/lib/orchestration/activityAudience";
import { getSettings } from "@/lib/db/settings";
import { isRequireApiKeyEnabled } from "@/shared/utils/featureFlags";

const VALID_TASK_STATES = new Set<TaskState>([
  "submitted",
  "working",
  "completed",
  "failed",
  "cancelled",
]);

function parseIntParam(value: string | null, fallback: number): number {
  if (typeof value !== "string") return fallback;
  const parsed = Number.parseInt(value, 10);
  if (!Number.isFinite(parsed)) return fallback;
  return parsed;
}

export async function GET(request: Request) {
  // GHSA-jcm5-6wpp-wjj8: the list route had no auth call at all. Management
  // (or the keyless posture) sees every task; a bare API key must be valid
  // and is owner-scoped.
  const auth = await authorizeA2ATaskRoute(request);
  if (auth instanceof Response) return auth;
  try {
    const { searchParams } = new URL(request.url);
    const stateParam = searchParams.get("state");
    const skill = searchParams.get("skill") || undefined;
    const limit = Math.max(1, Math.min(200, parseIntParam(searchParams.get("limit"), 50)));
    const offset = Math.max(0, parseIntParam(searchParams.get("offset"), 0));

    const state =
      typeof stateParam === "string" && VALID_TASK_STATES.has(stateParam as TaskState)
        ? (stateParam as TaskState)
        : undefined;

    const tm = getTaskManager();
    const total = tm.countTasks({ state, skill });
    const tasks = tm.listTasks({ state, skill, limit, offset }, auth.owner);

    const result = { tasks, total, limit, offset };
    if (searchParams.get("inbox") !== "1" || auth.owner !== undefined) {
      return NextResponse.json(result);
    }
    return NextResponse.json(
      { ...result, inbox: await dashboardActivity(request) },
      { headers: { "Cache-Control": "private, no-store" } }
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to list A2A tasks";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

// ============ POST — inbound delegation to the Conductor fleet (PRD Conductor RF5) ============

const delegationSchema = z.object({
  skill: z.string().default("conductor"),
  messages: z.array(z.object({ role: z.string(), content: z.string() })).min(1),
  metadata: z
    .object({
      conductor: z
        .object({
          repo: z.object({ url: z.string().min(1), base_ref: z.string().optional() }).optional(),
          mode: z.string().optional(),
          cli: z.string().optional(),
          model: z.string().optional(),
        })
        .optional(),
    })
    .optional(),
});

/**
 * Constant-time comparison of the presented bearer token against the configured
 * key. A plain `===` short-circuits on the first differing byte, leaking the
 * length of the shared prefix through response timing; `timingSafeEqual` does
 * not. It requires equal-length buffers, so mismatched lengths are rejected up
 * front (the length itself is not secret).
 *
 * Exported as a test seam only — not part of the route contract.
 */
export function tokensMatch(provided: string, expected: string): boolean {
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

/**
 * Legacy POST gate: Bearer vs OMNIROUTE_API_KEY; open when it is not set.
 * POST only applies it when REQUIRE_API_KEY is off, on top of
 * authorizeA2ATaskRoute, so that posture keeps requiring the env key.
 *
 * Exported as a test seam only — not part of the route contract.
 */
export function authenticateA2A(request: Request): boolean {
  const configuredKey = process.env.OMNIROUTE_API_KEY;
  if (!configuredKey) return true;
  const token = (request.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  return tokensMatch(token, configuredKey);
}

/**
 * Translates an external A2A task into `POST /v1/tasks` on the OmniConductor hub.
 * Only fleet skills (`conductor` / `conductor-cli-<profile>` — as advertised in the
 * Agent Card) are delegable; states return through the SSE→A2A mirror (RF1).
 */

/**
 * POST auth: the GET gate first, then the legacy OMNIROUTE_API_KEY check when
 * REQUIRE_API_KEY is off. Returns a 401 Response, or null when the caller may continue.
 */
async function authorizeConductorTaskPost(request: Request): Promise<Response | null> {
  // POST used to check only OMNIROUTE_API_KEY and ignored REQUIRE_API_KEY,
  // so it was open when that env key was unset. Run the GET gate first.
  const auth = await authorizeA2ATaskRoute(request);
  if (auth instanceof Response) return auth;
  if (!isRequireApiKeyEnabled() && !authenticateA2A(request)) {
    return NextResponse.json(
      { error: "Unauthorized: missing or invalid API key" },
      { status: 401 }
    );
  }
  return null;
}

export async function POST(request: Request) {
  const denied = await authorizeConductorTaskPost(request);
  if (denied) return denied;
  const settings = await getSettings();
  if (settings.a2aEnabled !== true) {
    return NextResponse.json(
      { error: "A2A endpoint is disabled. Enable it from the Endpoints page." },
      { status: 503 }
    );
  }

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }
  const parsed = delegationSchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid A2A task: provide messages[] (and metadata.conductor)" },
      { status: 400 }
    );
  }
  const { skill, messages, metadata } = parsed.data;
  if (skill !== "conductor" && !skill.startsWith("conductor-cli-")) {
    return NextResponse.json(
      {
        error:
          "Only Conductor fleet skills are delegable here (conductor / conductor-cli-<profile>)",
      },
      { status: 400 }
    );
  }
  const conductor = metadata?.conductor;
  if (!conductor?.repo?.url) {
    return NextResponse.json(
      { error: "Delegation requires metadata.conductor.repo.url (the fleet works on git repos)" },
      { status: 400 }
    );
  }
  const prompt =
    [...messages].reverse().find((m) => m.role === "user")?.content ??
    messages[messages.length - 1].content;

  const created = await createConductorTask({
    repoUrl: conductor.repo.url,
    baseRef: conductor.repo.base_ref,
    prompt,
    mode: conductor.mode,
    cli: skill.startsWith("conductor-cli-") ? skill.slice("conductor-cli-".length) : conductor.cli,
    model: conductor.model,
  });
  if (!created.ok) {
    return NextResponse.json(
      { error: `Conductor hub refused the delegation (HTTP ${created.status})` },
      { status: created.status }
    );
  }
  return NextResponse.json(
    {
      conductor_task_id: created.task_id,
      state: "submitted",
      note: "States flow back through the SSE→A2A mirror (GET /api/a2a/tasks, skill=conductor).",
    },
    { status: 201 }
  );
}

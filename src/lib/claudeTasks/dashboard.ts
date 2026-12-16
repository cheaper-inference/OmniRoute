import { lstatSync } from "node:fs";
import { join } from "node:path";
import { readPrivateConfigFile, writePrivateConfigFile } from "@/lib/cli-helper/privateConfigFile";
import { resolveDataDir } from "@/lib/dataPaths";
import { isDashboardSessionAuthenticated, isLoopbackRequest } from "@/shared/utils/apiAuth";
import { createLogger } from "@/shared/utils/logger";
import { currentStatus, preferenceSchema, statusSchema } from "./status";

const log = createLogger("claude-task-dashboard");

function reply(data: unknown, status = 200) {
  return Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
}

function readRecord(file: string): unknown {
  const stat = lstatSync(file, { throwIfNoEntry: false });
  if (!stat) return undefined;
  if (!stat.isFile() || stat.size > 16_384) throw new Error("Invalid task record");
  return JSON.parse(readPrivateConfigFile(file));
}

function snapshot(directory: string) {
  try {
    const raw = readRecord(join(directory, "status.json"));
    if (raw === undefined) return { status: null };
    const status = currentStatus(statusSchema.parse(raw), Date.now());
    log.debug({ state: status.state, verified: status.verified }, "Read Claude task status");
    return { status };
  } catch {
    log.warn("Claude task status unavailable");
    return { status: null, statusUnavailable: true };
  }
}

export function hasTaskSelector(request: Request) {
  return request?.url && new URL(request.url).searchParams.has("persistentTasks");
}

// Only the launch preference is writable here. The hook controller owns all run transitions.
export async function taskSettings(request: Request): Promise<Response> {
  try {
    if (!isLoopbackRequest(request) || !(await isDashboardSessionAuthenticated(request))) {
      return reply({ error: "Sign in to the local dashboard to manage persistent tasks." }, 403);
    }
    const selector = new URL(request.url).searchParams.getAll("persistentTasks");
    if (selector.length !== 1 || selector[0] !== "1")
      return reply({ error: "Invalid task selector" }, 400);
    const directory = join(resolveDataDir(), "claude-tasks");
    const entry = lstatSync(directory, { throwIfNoEntry: false });
    if (entry && !entry.isDirectory()) throw new Error("Invalid task directory");
    const file = join(directory, "preference.json");
    let enabled: boolean;
    if (request.method === "POST") {
      if (
        request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !==
        "application/json"
      ) {
        return reply({ error: "Expected a JSON preference" }, 415);
      }
      const body = preferenceSchema.safeParse(await request.json().catch(() => null));
      if (!body.success) return reply({ error: "Invalid task preference" }, 400);
      enabled = body.data.enabled;
      writePrivateConfigFile(file, JSON.stringify({ enabled }));
      log.info({ enabled }, "Updated Claude task launch preference");
    } else if (request.method === "GET") {
      const raw = readRecord(file);
      enabled = raw === undefined ? false : preferenceSchema.parse(raw).enabled;
    } else {
      return reply({ error: "Use GET or POST for persistent tasks" }, 405);
    }
    return reply({ enabled, ...snapshot(directory) });
  } catch {
    log.error("Claude task preference unavailable");
    return reply({ error: "Could not access the task preference" }, 503);
  }
}

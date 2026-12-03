import { requireCliToolsAuth } from "@/lib/api/requireCliToolsAuth";
import {
  changeClientSkillLibrary,
  clientSkillLibraryChange,
  getClientSkillLibrary,
} from "@/lib/cli-helper/clientSkillLibrary";
import { getAuditRequestContext, logAuditEvent } from "@/lib/compliance";
import { ensureCliConfigWriteAllowed } from "@/shared/services/cliRuntime";

import {
  checkLocalClientOrigin,
  localClientJson as json,
  readLocalClientJson,
} from "../clientResourceRequest";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const locality = checkLocalClientOrigin(request);
  if (locality) return locality;
  const blocked = await requireCliToolsAuth(request, { alwaysRequireAuth: true });
  if (blocked) return blocked;
  try {
    return json(getClientSkillLibrary());
  } catch {
    return json({ error: "Could not read the local skill library" }, 500);
  }
}

export async function POST(request: Request) {
  const locality = checkLocalClientOrigin(request);
  if (locality) return locality;
  const blocked = await requireCliToolsAuth(request, { alwaysRequireAuth: true });
  if (blocked) return blocked;
  const parsed = await readLocalClientJson(request, 24 * 1024);
  if (parsed.error) return parsed.error;
  const input = clientSkillLibraryChange.safeParse(parsed.body);
  if (!input.success) return json({ error: "Invalid skill library change" }, 400);
  const writeGuard = ensureCliConfigWriteAllowed();
  if (writeGuard) return json({ error: writeGuard }, 403);
  try {
    const result = changeClientSkillLibrary(input.data);
    const { ipAddress, requestId } = getAuditRequestContext(request);
    logAuditEvent({
      action: `client.skill.${input.data.action}`,
      target: input.data.client ?? "skill-library",
      resourceType: "client_skill",
      ipAddress,
      requestId,
      status: result.results.every(({ ok }) => ok) ? "success" : "failure",
    });
    return json(result);
  } catch {
    return json({ error: "Could not verify the skill library change" }, 500);
  }
}

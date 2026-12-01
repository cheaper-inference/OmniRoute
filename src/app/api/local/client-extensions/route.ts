import { requireCliToolsAuth } from "@/lib/api/requireCliToolsAuth";
import {
  clientPluginChange,
  clientSkillInstall,
  getClientExtensions,
  getClientPluginWriteTarget,
  getClientSkillDestination,
  installClientSkill,
  SkillSizeLimitError,
  updateClientPlugin,
} from "@/lib/cli-helper/clientExtensions";
import { clientInstructionsId } from "@/lib/cli-helper/clientInstructions";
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
  const client = clientInstructionsId.safeParse(new URL(request.url).searchParams.get("client"));
  if (!client.success) return json({ error: "Unsupported client" }, 400);
  const blocked = await requireCliToolsAuth(request, { alwaysRequireAuth: true });
  if (blocked) return blocked;
  try {
    return json(await getClientExtensions(client.data));
  } catch {
    return json({ error: "Could not read client extensions" }, 500);
  }
}

export async function PATCH(request: Request) {
  const locality = checkLocalClientOrigin(request);
  if (locality) return locality;
  const blocked = await requireCliToolsAuth(request, { alwaysRequireAuth: true });
  if (blocked) return blocked;
  const parsed = await readLocalClientJson(request, 16 * 1024);
  if (parsed.error) return parsed.error;
  const input = clientPluginChange.safeParse(parsed.body);
  if (!input.success) return json({ error: "Invalid plugin change" }, 400);
  const writeGuard = ensureCliConfigWriteAllowed();
  if (writeGuard) return json({ error: writeGuard }, 403);
  try {
    const targetGuard = ensureCliConfigWriteAllowed(getClientPluginWriteTarget(input.data.client));
    if (targetGuard) return json({ error: targetGuard }, 403);
    const result = await updateClientPlugin(input.data);
    if (!result) return json({ error: "Plugin cannot be changed here" }, 422);
    const { ipAddress, requestId } = getAuditRequestContext(request);
    logAuditEvent({
      action: "client.plugin.toggle",
      target: input.data.client,
      resourceType: "client_plugin",
      ipAddress,
      requestId,
      status: "success",
    });
    return json(result);
  } catch {
    return json({ error: "Could not verify the client plugin change" }, 500);
  }
}

export async function POST(request: Request) {
  const locality = checkLocalClientOrigin(request);
  if (locality) return locality;
  const blocked = await requireCliToolsAuth(request, { alwaysRequireAuth: true });
  if (blocked) return blocked;
  const parsed = await readLocalClientJson(request, 16 * 1024);
  if (parsed.error) return parsed.error;
  const input = clientSkillInstall.safeParse(parsed.body);
  if (!input.success) return json({ error: "Invalid skill selection" }, 400);
  const writeGuard = ensureCliConfigWriteAllowed();
  if (writeGuard) return json({ error: writeGuard }, 403);
  try {
    const targetGuard = ensureCliConfigWriteAllowed(getClientSkillDestination(input.data.client));
    if (targetGuard) return json({ error: targetGuard }, 403);
    const result = await installClientSkill(input.data);
    const { ipAddress, requestId } = getAuditRequestContext(request);
    logAuditEvent({
      action: "client.skill.install",
      target: input.data.client,
      resourceType: "client_skill",
      ipAddress,
      requestId,
      status: "success",
    });
    return json(result);
  } catch (error) {
    if (error instanceof SkillSizeLimitError) {
      return json({ error: "The shared skill exceeds the 10 MiB size limit." }, 422);
    }
    return json(
      {
        error:
          "Could not copy the shared skill. Check for an existing installation or linked files",
      },
      422
    );
  }
}

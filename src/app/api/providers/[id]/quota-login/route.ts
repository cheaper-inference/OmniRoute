import { z } from "zod";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import {
  QuotaLoginError,
  completeQuotaLogin,
  readQuotaLogin,
  removeQuotaLogin,
  startQuotaLogin,
} from "@/lib/oauth/tokenPlanQuotaLogin";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error.ts";

/**
 * /api/providers/{id}/quota-login — browser login that reads the quota of a Token Plan connection.
 *
 * POST `{}` starts a login and answers its address, POST `{ callbackUrl }` completes one whose
 * browser runs on another machine, GET answers its status, and DELETE logs out.
 */
const idSchema = z
  .string()
  .trim()
  .min(1)
  .max(200)
  .regex(/^[A-Za-z0-9._:-]+$/);
const bodySchema = z
  .object({ callbackUrl: z.string().trim().min(1).max(4096).optional() })
  .strict();

type Context = { params: Promise<{ id: string }> };

const failure = (status: number, message: string) =>
  Response.json({ error: { message: sanitizeErrorMessage(message) } }, { status });

async function handle(
  request: Request,
  context: Context,
  run: (connectionId: string) => Promise<unknown>
): Promise<Response> {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;
  const id = idSchema.safeParse((await context.params).id);
  if (!id.success) return failure(400, "Invalid connection id");
  try {
    return Response.json(await run(id.data), { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    if (error instanceof QuotaLoginError) return failure(error.status, error.message);
    return failure(500, "The quota login failed");
  }
}

export const GET = (request: Request, context: Context) => handle(request, context, readQuotaLogin);

export const POST = (request: Request, context: Context) =>
  handle(request, context, async (id) => {
    const body = bodySchema.safeParse(await request.json().catch(() => ({})));
    if (!body.success) throw new QuotaLoginError(400, "Invalid request body");
    const { callbackUrl } = body.data;
    return callbackUrl ? completeQuotaLogin(id, callbackUrl) : startQuotaLogin(id);
  });

export const DELETE = (request: Request, context: Context) =>
  handle(request, context, async (id) => {
    await removeQuotaLogin(id);
    return { status: "none", loggedIn: false };
  });

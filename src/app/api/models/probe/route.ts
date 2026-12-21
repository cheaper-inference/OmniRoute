import { z } from "zod";
import { runModelCapabilityProbeBatch } from "@/lib/api/modelCapabilityProbeBatch";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import {
  deleteModelCapabilityProbes,
  listModelCapabilityProbes,
} from "@/lib/db/modelCapabilityProbes";
import { MODEL_PROBE_BATCH_SIZE } from "@/shared/contracts/modelCapabilityProbes";
import { errorResponse } from "@omniroute/open-sse/utils/error";

export const maxDuration = 300;

const targetSchema = z
  .object({
    connectionId: z.string().trim().min(1).max(200),
    model: z
      .string()
      .trim()
      .max(512)
      .regex(/^[^/]+\/.+$/),
  })
  .strict();
const batchSchema = z
  .object({
    targets: z.array(targetSchema).min(1).max(MODEL_PROBE_BATCH_SIZE),
    probeAudio: z.boolean().default(false),
  })
  .strict();
const deleteSchema = z
  .object({ targets: z.array(targetSchema).min(1).max(100).optional() })
  .strict();
let activeBatches = 0;

export async function GET(request: Request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;
  try {
    return Response.json(
      { results: listModelCapabilityProbes() },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return errorResponse(500, "Could not read model capability probes");
  }
}

export async function POST(request: Request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;
  const parsed = batchSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return errorResponse(400, "Invalid model capability probe targets");
  activeBatches++;
  try {
    const { targets, probeAudio } = parsed.data;
    return Response.json({
      results: await runModelCapabilityProbeBatch(targets, probeAudio, request.signal),
    });
  } catch {
    return errorResponse(500, "Could not run model capability probes");
  } finally {
    activeBatches--;
  }
}

export async function DELETE(request: Request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;
  const parsed = deleteSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return errorResponse(400, "Invalid model capability probe targets");
  if (activeBatches > 0) return errorResponse(409, "A model capability scan is running");
  try {
    deleteModelCapabilityProbes(parsed.data.targets);
    return Response.json({ ok: true });
  } catch {
    return errorResponse(500, "Could not clear model capability probes");
  }
}

/**
 * POST /api/jobs/:id/disable
 *
 * Disable a job and stop its timer. LOCAL_ONLY.
 */
import { setJobEnabled } from "../setJobEnabled";

export const dynamic = "force-dynamic";

export async function POST(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  return setJobEnabled(params, false);
}

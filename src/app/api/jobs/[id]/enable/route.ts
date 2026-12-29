/**
 * POST /api/jobs/:id/enable
 *
 * Enable a disabled job and (re)start its timer. LOCAL_ONLY.
 */
import { setJobEnabled } from "../setJobEnabled";

export const dynamic = "force-dynamic";

export async function POST(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  return setJobEnabled(params, true);
}

import { handleServiceFlag } from "@/app/api/services/_shared/serviceFlagRoute";

export async function POST(request: Request): Promise<Response> {
  return handleServiceFlag(request, "llmlingua", "autoRestartAdopted");
}

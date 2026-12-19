import { buildShowPayload } from "@/lib/vscode/showModel";
import { resolveShowModel } from "@/app/api/v1/vscode/resolveShowModel";
import { getVscodeRawModelDisplayName } from "@/app/api/v1/vscode/[token]/models/route";
import { CORS_HEADERS, handleCorsOptions } from "@/shared/utils/cors";
import { expandVscodeRawModels } from "@/app/api/v1/vscode/[token]/models/route";
import { withPathTokenApiKey } from "@/app/api/v1/vscode/raw/[token]/tokenizedRequest";

export async function OPTIONS() {
  return handleCorsOptions();
}

export async function POST(
  request: Request,
  { params }: { params?: Promise<{ token: string }> | { token: string } } = {}
) {
  const resolvedParams = params ? await params : undefined;
  const authorizedRequest = withPathTokenApiKey(request, resolvedParams?.token);
  const result = await resolveShowModel(request, authorizedRequest, expandVscodeRawModels);
  if (result instanceof Response) return result;
  const { model } = result;

  return Response.json(
    buildShowPayload(
      model,
      getVscodeRawModelDisplayName(model),
      model.id || model.name || model.root || "unknown"
    ),
    {
      headers: {
        ...CORS_HEADERS,
      },
    }
  );
}

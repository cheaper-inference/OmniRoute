import { buildShowPayload } from "@/lib/vscode/showModel";
import { resolveShowModel } from "@/app/api/v1/vscode/resolveShowModel";
import { CORS_HEADERS, handleCorsOptions } from "@/shared/utils/cors";
import { getVscodeModelDisplayName } from "@/app/api/v1/vscode/[token]/modelPresentation";
import { expandVscodeServiceTierModels } from "@/app/api/v1/vscode/[token]/serviceTierVariants";
import { withPathTokenApiKey } from "@/app/api/v1/vscode/[token]/tokenizedRequest";

export async function OPTIONS() {
  return handleCorsOptions();
}

export async function POST(
  request: Request,
  { params }: { params?: Promise<{ token: string }> | { token: string } } = {}
) {
  const resolvedParams = params ? await params : undefined;
  const authorizedRequest = withPathTokenApiKey(request, resolvedParams?.token);
  const result = await resolveShowModel(request, authorizedRequest, expandVscodeServiceTierModels);
  if (result instanceof Response) return result;
  const { model, requestedName } = result;

  return Response.json(buildShowPayload(model, getVscodeModelDisplayName(model), requestedName), {
    headers: {
      ...CORS_HEADERS,
    },
  });
}

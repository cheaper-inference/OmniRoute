import { getOllamaTagsResponse } from "@/lib/vscode/ollamaTagsResponse";
import { CORS_HEADERS, handleCorsOptions } from "@/shared/utils/cors";
import { withPathTokenApiKey } from "@/app/api/v1/vscode/[token]/tokenizedRequest";

export async function OPTIONS() {
  return handleCorsOptions();
}

export async function GET(
  request: Request,
  { params }: { params?: Promise<{ token: string }> | { token: string } } = {}
) {
  const resolvedParams = params ? await params : undefined;
  const authorizedRequest = withPathTokenApiKey(request, resolvedParams?.token);
  const response = await getOllamaTagsResponse(authorizedRequest, "grouped");
  if (response.ok) return response;

  return Response.json(await response.json(), { status: response.status, headers: CORS_HEADERS });
}

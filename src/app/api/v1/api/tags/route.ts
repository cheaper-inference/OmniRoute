import { getOllamaTagsResponse } from "@/lib/vscode/ollamaTagsResponse";
import { handleCorsOptions } from "@/shared/utils/cors";

export async function OPTIONS() {
  return handleCorsOptions();
}

export async function GET(request: Request) {
  // The regular Ollama chat endpoint accepts catalog IDs directly.
  return getOllamaTagsResponse(request, "raw");
}

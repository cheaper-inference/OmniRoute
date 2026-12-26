/**
 * VS Code Combos endpoint — re-export base Ollama-compatible routes
 * and intercept GET to return combo metadata.
 *
 * The VS Code extension expects a standard Ollama server at the base URL,
 * so we re-export /api/version, /api/tags, etc. from the [token] parent route.
 */
import { comboMetadataResponse } from "@/app/api/v1/vscode/comboMetadata";

// Re-export Ollama-compatible endpoints from the parent [token] route
// so VS Code can validate the server version and list models normally
export { OPTIONS } from "@/app/api/v1/vscode/raw/[token]/route";
export async function GET(request: Request) {
  // If client requests /api/version or other Ollama endpoints, delegate to parent
  const url = new URL(request.url);
  if (url.pathname.includes("/api/version") || url.pathname.includes("/api/tags")) {
    const { GET: parentGET } = await import("@/app/api/v1/vscode/raw/[token]/route");
    return parentGET(request);
  }

  return comboMetadataResponse();
}

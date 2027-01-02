import fs from "node:fs/promises";
import path from "node:path";
import { buildErrorBody } from "@omniroute/open-sse/utils/error";
import { getKeptProviderNodePrefixes } from "@/lib/providerNodePrefixes";
import { getCliConfigPaths } from "@/shared/services/cliRuntime";
import { loadCodeModeModels } from "./codexCodeModeModels";
import { buildCodexModelCatalog, readCatalogChatModels } from "./codexModelCatalog";

export const getCodexDesktopTemplatePath = (codexDir: string) =>
  path.join(codexDir, "omniroute-catalog-template.json");

/** Convert the authorized OpenAI listing into a provider-specific Codex catalog. */
export async function codexDesktopCatalogResponse(response: Response, prioritizeCustom = true) {
  const headers = new Headers(response.headers);
  headers.delete("content-length");
  headers.delete("etag");
  headers.set("cache-control", "private, no-store");
  try {
    const codexDir = path.dirname(getCliConfigPaths("codex").config);
    const template = JSON.parse(await fs.readFile(getCodexDesktopTemplatePath(codexDir), "utf8"));
    const kept = await getKeptProviderNodePrefixes().catch(() => undefined);
    const models = readCatalogChatModels(await response.json(), prioritizeCustom, kept);
    const codeMode = await loadCodeModeModels();
    const catalog = buildCodexModelCatalog(template, models, undefined, codeMode, kept);
    return Response.json(catalog, { headers });
  } catch {
    return Response.json(buildErrorBody(503, "Codex Desktop model catalog unavailable"), {
      status: 503,
      headers,
    });
  }
}

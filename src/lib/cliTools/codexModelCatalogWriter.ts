import { randomUUID } from "node:crypto";
import fs from "fs/promises";
import path from "path";
import { buildErrorBody } from "@omniroute/open-sse/utils/error";
import { getCliConfigPaths } from "@/shared/services/cliRuntime";
import {
  buildCodexModelCatalog,
  loadBundledCodexCatalog,
  type CatalogModelInput,
  type CodexContextWindowOverride,
  type CodexModelCatalog,
} from "./codexModelCatalog";
import { readCodexContextWindow, type CodexConfigDocument } from "./codexContextWindow";

export const CODEX_CATALOG_FILENAME = "omniroute-models.json";

export const getCodexCatalogPath = (codexDir: string) =>
  path.join(codexDir, CODEX_CATALOG_FILENAME);

export const getCodexDesktopCatalogUrl = (baseUrl: string) => `${baseUrl}/models?catalog=codex`;
const desktopTemplatePath = (codexDir: string) =>
  path.join(codexDir, "omniroute-catalog-template.json");

const toTomlPath = (filePath: string) => filePath.replace(/\\/g, "/");

export function usesOmniRouteCodexCatalog(doc: CodexConfigDocument, codexDir: string): boolean {
  return (
    typeof doc.model_catalog_json === "string" &&
    toTomlPath(doc.model_catalog_json) === toTomlPath(getCodexCatalogPath(codexDir))
  );
}

export type CodexCatalogWriteResult =
  | { catalogPath: string; count: number; warning?: undefined }
  | { warning: string; catalogPath?: undefined; count?: undefined };

type CatalogListEntry = { id?: unknown; type?: unknown; context_length?: unknown };

function readCatalogChatModels(body: { data?: unknown }): CatalogModelInput[] {
  if (!Array.isArray(body?.data)) return [];
  return (body.data as CatalogListEntry[])
    .filter((m) => typeof m?.id === "string" && (!m.type || m.type === "chat"))
    .map((m) => ({ id: m.id, context_length: m.context_length }));
}

/**
 * List OmniRoute's chat models through the same unified catalog `/v1/models` serves
 * (hidden models excluded, combos included). The caller's own credentials (session
 * cookie, peer stamp, bearer) are forwarded so the catalog's auth gate sees the
 * same identity that already passed the CLI-tools management check.
 */
export async function listOmniRouteChatModels(request: Request): Promise<CatalogModelInput[]> {
  const { getUnifiedModelsResponse } = await import("@/app/api/v1/models/catalog");
  const headers = new Headers(request.headers);
  headers.delete("content-type");
  headers.delete("content-length");
  const response = await getUnifiedModelsResponse(
    new Request(new URL("/v1/models", request.url), { method: "GET", headers })
  );
  if (!response.ok) return [];
  return readCatalogChatModels(await response.json());
}

/** Capture only Codex's bundled metadata. The remote picker uses each caller's live model list. */
export async function prepareCodexDesktopCatalog(codexDir: string): Promise<void> {
  const bundled = await loadBundledCodexCatalog(codexDir);
  const target = desktopTemplatePath(codexDir);
  const temp = `${target}.${randomUUID()}.tmp`;
  try {
    await fs.writeFile(temp, JSON.stringify(bundled), { flag: "wx", mode: 0o600 });
    await fs.rename(temp, target);
  } finally {
    await fs.rm(temp, { force: true });
  }
}

/** Convert the authorized OpenAI listing into a provider-specific Codex catalog. */
export async function codexDesktopCatalogResponse(response: Response) {
  const headers = new Headers(response.headers);
  headers.delete("content-length");
  headers.delete("etag");
  headers.set("cache-control", "private, no-store");
  try {
    const codexDir = path.dirname(getCliConfigPaths("codex").config);
    const template = JSON.parse(await fs.readFile(desktopTemplatePath(codexDir), "utf8"));
    const models = readCatalogChatModels(await response.json());
    const catalog = buildCodexModelCatalog(template, models);
    return Response.json(catalog, { headers });
  } catch {
    return Response.json(buildErrorBody(503, "Codex Desktop model catalog unavailable"), {
      status: 503,
      headers,
    });
  }
}

type WriteCatalogOptions = {
  codexDir: string;
  /** Models the user picked in this Apply; listed first and always included. */
  selectedModels: string[];
  contextWindowOverride?: CodexContextWindowOverride;
  listModels: () => Promise<CatalogModelInput[]>;
  loadBundled?: (codexHome: string) => Promise<CodexModelCatalog>;
};

function prioritizeSelectedModels(selectedModels: string[], listed: CatalogModelInput[]) {
  const byId = new Map<string, CatalogModelInput>();
  for (const entry of listed) {
    if (entry && typeof entry === "object" && typeof entry.id === "string") {
      byId.set(entry.id, entry);
    }
  }

  // Keep selected and custom models ahead of the catalog size cap.
  const selected = selectedModels.flatMap((rawId) => {
    const id = typeof rawId === "string" ? rawId.trim() : "";
    return id ? [byId.get(id) ?? id] : [];
  });
  return [...selected, ...listed];
}

/**
 * Write the OmniRoute model catalog so Codex's `/model` picker lists routable,
 * provider-prefixed ids instead of bare bundled slugs.
 *
 * Fail-open: every failure returns `{ warning }` instead of throwing, so Apply still
 * succeeds without the catalog. Catalog content is never logged.
 */
export async function writeCodexModelCatalog({
  codexDir,
  selectedModels,
  contextWindowOverride,
  listModels,
  loadBundled = loadBundledCodexCatalog,
}: WriteCatalogOptions): Promise<CodexCatalogWriteResult> {
  let bundled: CodexModelCatalog;
  try {
    bundled = await loadBundled(codexDir);
  } catch (error) {
    console.log(
      "Codex bundled model catalog unavailable:",
      error instanceof Error ? error.message : String(error)
    );
    return {
      warning: "Could not read Codex's bundled model catalog; the /model picker was not updated",
    };
  }

  let listed: CatalogModelInput[] = [];
  try {
    listed = await listModels();
  } catch (error) {
    console.log(
      "Could not build the OmniRoute model list for Codex:",
      error instanceof Error ? error.message : String(error)
    );
  }

  const models = prioritizeSelectedModels(selectedModels, listed);

  if (models.length === 0) {
    return { warning: "No OmniRoute models available; the /model picker was not updated" };
  }

  const catalog = buildCodexModelCatalog(bundled, models, contextWindowOverride);
  const count = catalog.models.filter((m) => m.visibility === "list").length;
  if (count === 0) {
    return {
      warning: "Codex's bundled catalog has no usable template; the /model picker was not updated",
    };
  }

  const catalogPath = getCodexCatalogPath(codexDir);
  const temporaryPath = `${catalogPath}.${randomUUID()}.tmp`;
  try {
    await fs.writeFile(temporaryPath, JSON.stringify(catalog));
    await fs.rename(temporaryPath, catalogPath);
  } catch (error) {
    await fs.rm(temporaryPath, { force: true }).catch(() => {});
    console.log(
      "Could not write the Codex model catalog:",
      error instanceof Error ? error.message : String(error)
    );
    return {
      warning: "Could not write the Codex model catalog; the /model picker was not updated",
    };
  }
  return { catalogPath, count };
}

/** Rebuild the managed picker from the model and aliases in the active configuration. */
export async function syncCodexConfigCatalog(
  request: Request,
  codexDir: string,
  doc: CodexConfigDocument
): Promise<CodexCatalogWriteResult> {
  const model = typeof doc.model === "string" ? doc.model.trim() : "";
  const tokens = readCodexContextWindow(doc);
  const notice = doc.notice as { model_migrations?: Record<string, unknown> } | undefined;
  const aliases = Object.values(notice?.model_migrations ?? {}).filter(
    (alias): alias is string => typeof alias === "string"
  );
  const result = await writeCodexModelCatalog({
    codexDir,
    selectedModels: [model, ...aliases],
    contextWindowOverride: model && tokens !== null ? { model, tokens } : undefined,
    listModels: () => listOmniRouteChatModels(request),
  });
  if (result.catalogPath) doc.model_catalog_json = toTomlPath(result.catalogPath);
  return result;
}

async function removeCatalogFile(filePath: string): Promise<void> {
  try {
    await fs.unlink(filePath);
  } catch (error) {
    const code = (error as NodeJS.ErrnoException)?.code;
    if (code !== "ENOENT") {
      console.log(
        "Could not remove the Codex model catalog:",
        error instanceof Error ? error.message : String(error)
      );
    }
  }
}

export async function removeCodexModelCatalog(codexDir: string): Promise<void> {
  await Promise.all([
    removeCatalogFile(getCodexCatalogPath(codexDir)),
    removeCatalogFile(desktopTemplatePath(codexDir)),
  ]);
}

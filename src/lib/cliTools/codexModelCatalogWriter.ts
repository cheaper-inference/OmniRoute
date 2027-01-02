import { randomUUID } from "node:crypto";
import fs from "fs/promises";
import path from "path";
import { getKeptProviderNodePrefixes } from "@/lib/providerNodePrefixes";
import { loadCodeModeModels } from "./codexCodeModeModels";
import {
  buildCodexModelCatalog,
  readCatalogChatModels,
  type CatalogModelInput,
  type CodexContextWindowOverride,
  type CodexModelCatalog,
} from "./codexModelCatalog";
import { readCodexContextWindow, type CodexConfigDocument } from "./codexContextWindow";
import { loadBundledCodexCatalog } from "./codexModelCatalogRuntime";
import { getCodexDesktopTemplatePath } from "./codexDesktopCatalog";

export const CODEX_CATALOG_FILENAME = "omniroute-models.json";

export const getCodexCatalogPath = (codexDir: string) =>
  path.join(codexDir, CODEX_CATALOG_FILENAME);

export const getCodexDesktopCatalogUrl = (baseUrl: string) => `${baseUrl}/models?catalog=codex`;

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

/**
 * Publish through a sibling temp file and a rename, so an interrupted write leaves the old
 * catalog whole. Identical bytes skip the write: no mtime bump for a file Codex may watch.
 */
async function publishCatalog(catalogPath: string, content: string): Promise<void> {
  const next = Buffer.from(content);
  const current = await fs.readFile(catalogPath).catch(() => null);
  if (current?.equals(next)) return;
  // A unique, exclusively created temp file: two publications never share one.
  const tempPath = `${catalogPath}.${process.pid}.${randomUUID()}.tmp`;
  try {
    await fs.writeFile(tempPath, next, { flag: "wx" });
    await fs.rename(tempPath, catalogPath);
  } catch (error) {
    await fs.rm(tempPath, { force: true }).catch(() => undefined);
    throw error;
  }
}

/** Capture only Codex's bundled metadata. The remote picker uses each caller's live model list. */
export async function prepareCodexDesktopCatalog(codexDir: string): Promise<void> {
  const bundled = await loadBundledCodexCatalog(codexDir);
  const target = getCodexDesktopTemplatePath(codexDir);
  const temp = `${target}.${randomUUID()}.tmp`;
  try {
    await fs.writeFile(temp, JSON.stringify(bundled), { flag: "wx", mode: 0o600 });
    await fs.rename(temp, target);
  } finally {
    await fs.rm(temp, { force: true });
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

  const catalog = buildCodexModelCatalog(
    bundled,
    models,
    contextWindowOverride,
    await loadCodeModeModels(),
    await getKeptProviderNodePrefixes().catch(() => undefined)
  );
  const count = catalog.models.filter((m) => m.visibility === "list").length;
  if (count === 0) {
    return {
      warning: "Codex's bundled catalog has no usable template; the /model picker was not updated",
    };
  }

  const catalogPath = getCodexCatalogPath(codexDir);
  try {
    await publishCatalog(catalogPath, JSON.stringify(catalog));
  } catch (error) {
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
    removeCatalogFile(getCodexDesktopTemplatePath(codexDir)),
  ]);
}

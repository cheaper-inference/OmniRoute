import { NextResponse } from "next/server";
import { z } from "zod";
import { getProviderModels } from "@omniroute/open-sse/config/providerModels.ts";
import { getClaudeCodeDefaultModels } from "@omniroute/open-sse/config/providerRegistry";
import { resolveWildcardAlias } from "@omniroute/open-sse/services/wildcardRouter.ts";
import { buildErrorBody } from "@omniroute/open-sse/utils/error.ts";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { syncToCloud } from "@/lib/cloudSync";
import { createCombo, getComboByNameInsensitive, getCombos } from "@/lib/db/combos";
import { getAllActiveSyncedModels } from "@/lib/db/models/activeSyncedCatalog";
import { isCloudEnabled } from "@/lib/db/settings";
import { DEFAULT_MODEL_ALIAS_SEED } from "@/lib/modelAliasSeed";
import { getConsistentMachineId } from "@/shared/utils/machineId";
import { createComboSchema } from "@/shared/validation/schemas/combo";
import { getCombinedModelAliases } from "@/sse/services/model";

const clientPresetSchema = z.object({ preset: z.enum(["cursor", "claude"]) }).strict();
type ClientPreset = z.infer<typeof clientPresetSchema>["preset"];

async function getPresetTargets(preset: ClientPreset): Promise<Map<string, string>> {
  if (preset === "cursor") {
    const { cursor = [], cu = [] } = await getAllActiveSyncedModels();
    const live = [...cursor, ...cu];
    const models: readonly { id: string }[] = live.length > 0 ? live : getProviderModels("cu");
    return new Map(models.map(({ id }) => [id, `cu/${id}`]));
  }

  const targets = new Map(getProviderModels("cc").map(({ id }) => [id, `cc/${id}`]));
  const defaults = getClaudeCodeDefaultModels();
  for (const [alias, id] of Object.entries({
    ...defaults,
    default: defaults.sonnet,
    opusplan: defaults.opus,
  })) {
    if (id && !targets.has(alias)) targets.set(alias, `cc/${id}`);
  }
  return targets;
}

function getPresetCombo(name: string, model: string) {
  // Presets use bare, client-native IDs. The create schema also excludes reserved names.
  if (!/^[a-z0-9_.-]+$/i.test(name)) return null;
  const result = createComboSchema.safeParse({ name, models: [{ kind: "model", model }] });
  return result.success ? result.data : null;
}

async function createPresetCombo(combo: NonNullable<ReturnType<typeof getPresetCombo>>) {
  try {
    await createCombo(combo);
    return "created";
  } catch (error) {
    // A concurrent request may have occupied the name after the inventory was read.
    if (await getComboByNameInsensitive(combo.name).catch(() => null)) return "skipped";
    console.error("Error creating preset combo:", error);
    return "failed";
  }
}

async function applyPreset(targets: Map<string, string>) {
  const [combos, aliases] = await Promise.all([getCombos(), getCombinedModelAliases()]);
  const occupied = new Set([
    ...combos.map(({ name }) => String(name).toLowerCase()),
    ...Object.keys({ ...DEFAULT_MODEL_ALIAS_SEED, ...aliases }).map((alias) => alias.toLowerCase()),
  ]);
  const wildcardAliases = Object.entries(aliases).flatMap(([pattern, target]) =>
    /[*?]/.test(pattern) && typeof target === "string" ? [{ pattern, target }] : []
  );
  const result: Record<"created" | "skipped" | "failed", string[]> = {
    created: [],
    skipped: [],
    failed: [],
  };

  for (const [name, target] of targets) {
    const combo = getPresetCombo(name, target);
    if (!combo) continue;
    const key = name.toLowerCase();
    const nameTaken = occupied.has(key) || resolveWildcardAlias(name, wildcardAliases);
    const outcome = nameTaken ? "skipped" : await createPresetCombo(combo);
    result[outcome].push(name);
    if (outcome !== "failed") occupied.add(key);
  }
  return result;
}

async function syncPresetChanges() {
  try {
    if (await isCloudEnabled()) await syncToCloud(await getConsistentMachineId());
  } catch (error) {
    console.error("Error syncing preset combos:", error);
  }
}

export async function POST(request: Request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  const validation = clientPresetSchema.safeParse(await request.json().catch(() => null));
  if (!validation.success) {
    return NextResponse.json(buildErrorBody(400, "Expected a Cursor or Claude preset"), {
      status: 400,
    });
  }

  try {
    const result = await applyPreset(await getPresetTargets(validation.data.preset));
    if (result.created.length > 0) await syncPresetChanges();
    return NextResponse.json(result);
  } catch (error) {
    console.error("Error applying combo preset:", error);
    return NextResponse.json(buildErrorBody(500, "Failed to apply combo preset"), { status: 500 });
  }
}

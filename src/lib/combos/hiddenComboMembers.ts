/**
 * Read-time marks for combo members the operator hid.
 *
 * Detection never writes the combo. Showing the model again drops the mark on
 * the next read. Chat steps use the same visibility snapshot as combo dispatch
 * (`getHiddenChatModels` + `isComboModelVisible`), including alias and
 * agy/antigravity identity. Other endpoint plans use that endpoint's own
 * hidden set and do not run chat model-alias canonicalization, so a chat-only
 * hide cannot mark an image (or other modality) member that shares an id.
 */

import { COMBO_ENDPOINTS } from "@omniroute/open-sse/config/comboEndpoints.ts";
import { isComboModelVisible } from "@omniroute/open-sse/services/combo/comboVisibility.ts";
import { getCombos } from "@/lib/db/combos";
import { getHiddenModelsByProvider } from "@/lib/db/models";
import { getHiddenChatModels } from "@/lib/hiddenChatModels";
import { createHiddenModelLookup } from "@/lib/hiddenModelLookup";
import { isExplicitModelStep } from "./staleModelRefs";
import { getComboModelProvider, getComboModelString } from "./steps";

export type HiddenComboMemberRef = {
  comboId: string;
  comboName: string;
  stepId: string | null;
  model: string;
  endpoint: string;
};

export type HiddenComboMember = {
  stepId: string | null;
  model: string;
  endpoint: string;
};

type ComboLike = {
  id?: unknown;
  name?: unknown;
  models?: unknown;
  routes?: unknown;
};

type HiddenLookup = (provider: string | null | undefined, model: string) => boolean;

type HiddenCheck = (endpoint: string, model: string, providerId: string | null) => boolean;

const NON_CHAT_ENDPOINTS = new Set<string>(
  COMBO_ENDPOINTS.filter((endpoint) => endpoint !== "chat")
);

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function providerFromModel(model: string): string | null {
  const slash = model.indexOf("/");
  if (slash <= 0) return null;
  const provider = model.slice(0, slash).trim();
  return provider || null;
}

/** Exact id match only. Chat alias rewriting does not apply to other modalities. */
function nonChatModelHidden(
  model: string,
  providerId: string | null,
  isHidden: HiddenLookup
): boolean {
  const provider = providerId || providerFromModel(model);
  if (!provider) return false;
  const prefix = `${provider}/`;
  const raw = model.startsWith(prefix) ? model.slice(prefix.length) : model;
  if (isHidden(provider, raw)) return true;
  return raw !== model && isHidden(provider, model);
}

async function createHiddenCheck(): Promise<HiddenCheck> {
  const chatHidden = await getHiddenChatModels();
  const nonChat = new Map<string, HiddenLookup>();
  return (endpoint, model, providerId) => {
    if (endpoint === "chat") return !isComboModelVisible(model, providerId, chatHidden);
    if (!NON_CHAT_ENDPOINTS.has(endpoint)) return false;
    let lookup = nonChat.get(endpoint);
    if (!lookup) {
      lookup = createHiddenModelLookup(getHiddenModelsByProvider(endpoint), [], endpoint);
      nonChat.set(endpoint, lookup);
    }
    return nonChatModelHidden(model, providerId, lookup);
  };
}

function isModelList(value: unknown): value is readonly unknown[] {
  return Array.isArray(value);
}

function endpointsInCombo(combo: ComboLike): string[] {
  const endpoints = ["chat"];
  if (!isRecord(combo.routes)) return endpoints;
  for (const endpoint of NON_CHAT_ENDPOINTS) {
    const route = combo.routes[endpoint];
    if (isRecord(route) && isModelList(route.models)) endpoints.push(endpoint);
  }
  return endpoints;
}

function stepsFor(combo: ComboLike, endpoint: string): readonly unknown[] {
  if (endpoint === "chat") return isModelList(combo.models) ? combo.models : [];
  if (!isRecord(combo.routes)) return [];
  const route = combo.routes[endpoint];
  return isRecord(route) && isModelList(route.models) ? route.models : [];
}

function hiddenRefForStep(
  comboId: string,
  comboName: string,
  endpoint: string,
  step: unknown,
  isHidden: HiddenCheck
): HiddenComboMemberRef | null {
  if (!isExplicitModelStep(step)) return null;
  const model = getComboModelString(step);
  if (!model) return null;
  let hidden = false;
  try {
    hidden = isHidden(endpoint, model, getComboModelProvider(step));
  } catch {
    // A malformed id is not evidence the member is hidden.
    hidden = false;
  }
  if (!hidden) return null;
  return {
    comboId,
    comboName,
    stepId: isRecord(step) && typeof step.id === "string" ? step.id : null,
    model,
    endpoint,
  };
}

export function collectHiddenComboMemberRefs(
  combos: readonly ComboLike[],
  isHidden: HiddenCheck
): HiddenComboMemberRef[] {
  const refs: HiddenComboMemberRef[] = [];
  const seen = new Set<string>();
  for (const combo of combos) {
    if (typeof combo.id !== "string") continue;
    const comboName = typeof combo.name === "string" ? combo.name : combo.id;
    for (const endpoint of endpointsInCombo(combo)) {
      appendHiddenSteps(refs, seen, combo, combo.id, comboName, endpoint, isHidden);
    }
  }
  return refs;
}

function appendHiddenSteps(
  refs: HiddenComboMemberRef[],
  seen: Set<string>,
  combo: ComboLike,
  comboId: string,
  comboName: string,
  endpoint: string,
  isHidden: HiddenCheck
) {
  for (const step of stepsFor(combo, endpoint)) {
    const ref = hiddenRefForStep(comboId, comboName, endpoint, step, isHidden);
    if (!ref) continue;
    const key = `${ref.comboId}\0${ref.endpoint}\0${ref.stepId ?? ""}\0${ref.model}`;
    if (seen.has(key)) continue;
    seen.add(key);
    refs.push(ref);
  }
}

export async function findHiddenComboMemberRefs(
  combos: readonly ComboLike[]
): Promise<HiddenComboMemberRef[]> {
  if (combos.length === 0) return [];
  return collectHiddenComboMemberRefs(combos, await createHiddenCheck());
}

export async function findAllHiddenComboMemberRefs(): Promise<HiddenComboMemberRef[]> {
  return findHiddenComboMemberRefs(await getCombos());
}

function groupHiddenMembers(
  refs: readonly HiddenComboMemberRef[]
): Map<string, HiddenComboMember[]> {
  const grouped = new Map<string, HiddenComboMember[]>();
  for (const ref of refs) {
    const list = grouped.get(ref.comboId) ?? [];
    list.push({ stepId: ref.stepId, model: ref.model, endpoint: ref.endpoint });
    grouped.set(ref.comboId, list);
  }
  return grouped;
}

function membersFor(
  grouped: Map<string, HiddenComboMember[]>,
  comboId: unknown
): HiddenComboMember[] {
  if (typeof comboId !== "string") return [];
  return grouped.get(comboId) ?? [];
}

/** Attach read-time marks. A visibility failure leaves every member unmarked. */
export async function withHiddenComboMembers<T extends { id?: unknown }>(
  combos: readonly T[]
): Promise<Array<T & { hiddenMembers: HiddenComboMember[] }>> {
  let grouped = new Map<string, HiddenComboMember[]>();
  try {
    grouped = groupHiddenMembers(await findHiddenComboMemberRefs(combos));
  } catch (error: unknown) {
    console.warn("Error flagging hidden combo members:", error);
  }
  return combos.map((combo) => ({
    ...combo,
    hiddenMembers: membersFor(grouped, combo.id),
  }));
}

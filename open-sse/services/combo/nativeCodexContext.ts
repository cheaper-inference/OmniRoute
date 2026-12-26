import { AsyncLocalStorage } from "node:async_hooks";
import { readRegisteredFeatureFlag } from "../../utils/registeredFeatureFlag.ts";
import {
  readNativeCodexContextPolicyForRouting,
  type NativeCodexContextPolicy,
} from "../../handlers/chatCore/nativeCodexCompaction.ts";
import { resolveProviderAlias } from "../providerAlias.ts";
import type { HandleComboChatOptions, HandleSingleModel, ResolvedComboTarget } from "./types.ts";

// Scope successful flag reads to a native invocation so routing and admission use the
// same mode. Children inherit parent windows, while concurrent siblings remain separate.
const comboScope = new AsyncLocalStorage<{
  names: readonly string[];
  policy: NativeCodexContextPolicy | null;
}>();

export function currentCodexComboPolicy() {
  return comboScope.getStore()?.policy ?? null;
}

export function currentCodexComboNames() {
  return comboScope.getStore()?.names ?? [];
}

/** A failed advisory read also needs the header barrier until admission finishes. */
export function needsCodexPolicyCheck() {
  const scope = comboScope.getStore();
  return !!scope && scope.policy?.transparent !== false;
}

export function deferCodexCatalogFit(target: {
  providerId?: string | null;
  provider?: string | null;
}): boolean {
  return (
    currentCodexComboPolicy()?.transparent === true &&
    resolveProviderAlias(target.providerId || target.provider) === "codex"
  );
}

export function withNativeCodexComboContext(
  options: HandleComboChatOptions,
  dispatch: (options: HandleComboChatOptions) => Promise<Response>
): Promise<Response> {
  const parent = comboScope.getStore();
  if (!parent && !options.clientManagedResponsesContext) return dispatch(options);
  // Retain the policy path even when advisory routing cannot read the feature flags.
  // A redirect through a virtual route still belongs to the stored parent.
  const policy = parent
    ? parent.policy
    : readNativeCodexContextPolicyForRouting(readRegisteredFeatureFlag);
  const names = [...(parent?.names ?? [])];
  if (!options.isVirtualAutoCombo) names.push(options.combo.name);
  return comboScope.run({ names, policy }, () =>
    dispatch({
      ...options,
      handleSingleModel(body, model, target) {
        const children =
          target && "contextComboNames" in target ? target.contextComboNames : undefined;
        const attempt = () => options.handleSingleModel(body, model, target);
        return children?.length
          ? comboScope.run({ names: [...currentCodexComboNames(), ...children], policy }, attempt)
          : attempt();
      },
    })
  );
}

/** Chaos dispatches model strings in panel order. Bind repeated names to their
 * individual paths, without merging the windows of independent panel members. */
export function bindChaosContextPaths(
  targets: ResolvedComboTarget[],
  handleSingleModel: HandleSingleModel,
  perTargetAdmission: HandleComboChatOptions["perTargetAdmission"]
): Pick<HandleComboChatOptions, "handleSingleModel" | "perTargetAdmission"> {
  if (!needsCodexPolicyCheck() || !targets.some((target) => target.contextComboNames?.length))
    return { handleSingleModel, perTargetAdmission };
  type Path = { names: string[]; admitted: boolean };
  const paths = new Map<string, Path[]>();
  for (const target of targets) {
    const queue = paths.get(target.modelStr) ?? [];
    queue.push({ names: target.contextComboNames ?? [], admitted: true });
    paths.set(target.modelStr, queue);
  }
  // Admission starts in panel order but can finish out of order. Keep each
  // decision on its original entry so a dropped sibling cannot shift the paths.
  const next = new Map<string, number>();
  return {
    perTargetAdmission:
      perTargetAdmission &&
      (async (args) => {
        const index = next.get(args.modelStr) ?? 0;
        next.set(args.modelStr, index + 1);
        const path = paths.get(args.modelStr)?.[index];
        const allowed = await perTargetAdmission(args);
        if (path) path.admitted = allowed;
        return allowed;
      }),
    handleSingleModel(body, model, target) {
      const queue = paths.get(model);
      while (queue?.length && !queue[0].admitted) queue.shift();
      const children = queue?.shift()?.names;
      const scope = comboScope.getStore();
      if (!scope || !children?.length) return handleSingleModel(body, model, target);
      return comboScope.run({ ...scope, names: [...scope.names, ...children] }, () =>
        handleSingleModel(body, model, target)
      );
    },
  };
}

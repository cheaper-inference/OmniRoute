/**
 * Ids and prefixes of providers that were merged into another one, with the id that serves them
 * now. Saved combos, clients and key rules may still use the old name.
 */
export const MERGED_PROVIDER_IDS: Readonly<Record<string, string>> = {
  // Alibaba sells one Token Plan through the Model Studio and the Qwen Cloud console.
  "bailian-coding-plan": "qwen-cloud-token-plan",
  bcp: "qwen-cloud-token-plan",
};

/** The old names, and the short alias of the id that serves them now. */
const ALL_MERGED_NAMES: Readonly<Record<string, string>> = {
  ...MERGED_PROVIDER_IDS,
  qct: "qwen-cloud-token-plan",
};

function currentId(names: Readonly<Record<string, string>>, provider: string): string {
  return Object.hasOwn(names, provider) ? names[provider] : provider;
}

function renamePrefix(names: Readonly<Record<string, string>>, model: string): string {
  const slash = model.indexOf("/");
  return slash > 0 ? `${currentId(names, model.slice(0, slash))}${model.slice(slash)}` : model;
}

/** One id for every name of a merged provider: the old ones, its id and its alias. */
export function canonicalMergedProvider(provider: string): string {
  return currentId(ALL_MERGED_NAMES, provider);
}

/** `<name>/<model>` under the one id of `canonicalMergedProvider`. Other names stay unchanged. */
export function canonicalMergedModel(model: string): string {
  return renamePrefix(ALL_MERGED_NAMES, model);
}

/** The id that serves `provider` now, followed by every old name of it. */
export function mergedProviderNames(provider: string): string[] {
  const id = currentId(MERGED_PROVIDER_IDS, provider);
  return [
    id,
    ...Object.keys(MERGED_PROVIDER_IDS).filter((name) => MERGED_PROVIDER_IDS[name] === id),
  ];
}

/** `old/<model>` under the id that serves it now. Every other string is returned unchanged. */
export function renameMergedProviderPrefix(model: string): string {
  return renamePrefix(MERGED_PROVIDER_IDS, model);
}

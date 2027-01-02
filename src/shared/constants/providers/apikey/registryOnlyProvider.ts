/** Catalog metadata for providers with live LLM discovery and no listed free offer. */
export function registryOnlyProvider<Id extends string>(
  id: Id,
  name: string,
  color: string,
  textIcon: string,
  website: string,
  freeNote: string,
  apiHint: string
) {
  return {
    id,
    alias: id,
    name,
    icon: "api",
    color,
    textIcon,
    website,
    serviceKinds: ["llm"],
    passthroughModels: true,
    hasFree: false,
    freeNote,
    apiHint,
  };
}

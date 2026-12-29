/** Extra slots are numbered after dropping blank entries, as in BaseExecutor. */
export function selectedApiKeyMaterial(
  apiKey: unknown,
  data: Record<string, unknown> | null | undefined,
  keyId: string
): string | undefined {
  if (keyId === "primary") return typeof apiKey === "string" ? apiKey : undefined;
  const match = /^extra_(0|[1-9]\d*)$/.exec(keyId);
  if (!match || !Array.isArray(data?.extraApiKeys)) return undefined;
  return data.extraApiKeys.filter(
    (key): key is string => typeof key === "string" && key.trim().length > 0
  )[Number(match[1])];
}

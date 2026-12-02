export const AZURE_DEPLOYMENT_NAME_PATTERN = /^(?!\.{1,2}$)[A-Za-z0-9._-]+$/;

export function isAzureOpenAIProvider(provider: unknown): boolean {
  return provider === "azure-openai" || provider === "azure";
}

export function normalizeAzureDeployments(values: readonly unknown[]): string[] {
  const names = values.flatMap((value) => {
    const name = typeof value === "string" ? value.trim() : "";
    return name ? [name] : [];
  });
  return [...new Set(names)];
}

export function getAzureDeployments(data: Record<string, unknown> | null | undefined): string[] {
  const names = data?.azureDeployments;
  return Array.isArray(names) ? normalizeAzureDeployments(names) : [];
}

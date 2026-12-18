type Source = { provider?: string | null; model?: string | null };
type Route = { provider: string; model: string; connectionId: string };

export interface SavingsSelection {
  modelStr: string;
  apiKeyInfo: unknown;
  request: Request | null | undefined;
  savingsCandidate?: boolean;
}

interface Checks {
  lookup: (provider: string, model: string) => Route | null;
  resolve: (target: string) => Promise<Source | null>;
  connection: (id: string) => Promise<{ provider?: unknown; isActive?: unknown } | null>;
  permits: (provider: string, model: string, target: string) => Promise<boolean>;
}

function isUnpinned(opts: SavingsSelection): boolean {
  const request = opts.request;
  if (!opts.savingsCandidate || !request || request.headers.has("x-route-model")) return false;
  if (!/^\/(?:api\/)?v1\/chat\/completions\/?$/.test(new URL(request.url).pathname)) return false;
  const key = opts.apiKeyInfo as Record<string, unknown> | null;
  if (key?.forcedModel) return false;
  return ![key?.allowedQuotas, key?.preferredConnections, key?.allowedConnections].some(
    (scope) => Array.isArray(scope) && scope.length > 0
  );
}

// The dashboard authorizes one exact source, destination and account. A matching
// bare name alone does not authorize an alias rewrite, a hidden model, or a
// different account. Re-read after asynchronous checks so Undo takes effect
// even if the preference changed while resolving the target.
export async function savingsPreference(
  opts: SavingsSelection,
  source: Source | null,
  checks: Checks
): Promise<{ target: string; connectionId: string } | null> {
  if (
    !source?.provider ||
    !source.model ||
    source.provider === "cheaperinference" ||
    source.model !== opts.modelStr ||
    opts.modelStr.includes("/") ||
    !isUnpinned(opts)
  )
    return null;
  const { provider, model } = source;
  const route = checks.lookup(provider, model);
  if (!route?.connectionId || route.provider !== "cheaperinference" || route.model !== model)
    return null;

  const target = `${route.provider}/${model}`;
  const resolved = await checks.resolve(target);
  if (resolved?.provider !== route.provider || resolved.model !== model) return null;
  const account = await checks.connection(route.connectionId);
  if (account?.provider !== route.provider || account.isActive !== true) return null;
  if (!(await checks.permits(provider, model, opts.modelStr))) return null;
  if (!(await checks.permits(route.provider, model, target))) return null;

  const current = checks.lookup(provider, model);
  if (
    current?.provider !== route.provider ||
    current.model !== model ||
    current.connectionId !== route.connectionId
  )
    return null;
  return { target, connectionId: route.connectionId };
}

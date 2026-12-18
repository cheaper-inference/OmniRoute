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

function eligibleSource(
  opts: SavingsSelection,
  source: Source | null
): source is { provider: string; model: string } {
  return Boolean(
    source?.provider &&
    source.model &&
    source.provider !== "cheaperinference" &&
    source.model === opts.modelStr &&
    !opts.modelStr.includes("/") &&
    isUnpinned(opts)
  );
}

async function targetAvailable(route: Route, target: string, checks: Checks): Promise<boolean> {
  const resolved = await checks.resolve(target);
  if (resolved?.provider !== route.provider || resolved.model !== route.model) return false;
  const account = await checks.connection(route.connectionId);
  return account?.provider === route.provider && account.isActive === true;
}

function sameRoute(current: Route | null, approved: Route): boolean {
  return (
    current?.provider === approved.provider &&
    current.model === approved.model &&
    current.connectionId === approved.connectionId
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
  if (!eligibleSource(opts, source)) return null;
  const { provider, model } = source;
  const route = checks.lookup(provider, model);
  if (!route?.connectionId || route.provider !== "cheaperinference" || route.model !== model)
    return null;

  const target = `${route.provider}/${model}`;
  if (!(await targetAvailable(route, target, checks))) return null;
  if (!(await checks.permits(provider, model, opts.modelStr))) return null;
  if (!(await checks.permits(route.provider, model, target))) return null;

  if (!sameRoute(checks.lookup(provider, model), route)) return null;
  return { target, connectionId: route.connectionId };
}

import { canonicalKimiModel } from "@omniroute/open-sse/config/kimiProvider.ts";
import { canonicalMergedModel } from "@omniroute/open-sse/config/mergedProviders.ts";

type RelayModels = { model?: unknown; models?: unknown; fallbacks?: unknown };

/** Whether a relay token that lists `rules` may use `model`, under any name of its provider. */
export function isListed(rules: string[], model: string): boolean {
  const asked = canonicalKimiModel(model);
  const names = [asked, canonicalMergedModel(asked)];
  return rules.some((entry) => {
    const rule = canonicalMergedModel(canonicalKimiModel(entry));
    return (
      names.includes(rule) ||
      (rule.endsWith("*") && names.some((name) => name.startsWith(rule.slice(0, -1))))
    );
  });
}

/** A text or `{provider, model}` as one name. Any other value gives an empty name, which no list has. */
function modelName(entry: unknown): string {
  if (typeof entry === "string") return entry;
  const { provider, model } = (entry ?? {}) as Record<string, unknown>;
  if (typeof model !== "string") return "";
  return typeof provider === "string" ? `${provider}/${model}` : model;
}

/**
 * The models that `models` and `fallbacks` add for when the first one fails. OpenRouter reads
 * `models` with its own names, so each one gets the provider of the request in front. The sidecar
 * reads `fallbacks` with the provider already in the name.
 */
function fallbackNames(served: string, body: RelayModels): string[] {
  const provider = served.slice(0, served.indexOf("/") + 1);
  const models = [body.models ?? []].flat().map(modelName);
  const fallbacks = [body.fallbacks ?? []].flat().map(modelName);
  return [...models.map((name) => name && provider + name), ...fallbacks];
}

/**
 * The model that a relay request names and the token does not list, or null.
 *
 * handleChat() serves the model of X-Route-Model when the header is present, and the sidecar
 * always serves the model of the body, so each name in the request must be in the list.
 */
export function findUnlistedRelayModel(
  allowedModels: string,
  request: Request,
  body: RelayModels
): string | null {
  const rules: string[] = JSON.parse(allowedModels);
  if (rules.length === 0 || rules.includes("*")) return null;
  const named = [typeof body.model === "string" ? body.model : ""];
  const header = request.headers.get("x-route-model")?.trim();
  if (header) named.push(header);
  named.push(...fallbackNames(header || named[0], body));
  return named.find((model) => !isListed(rules, model)) ?? null;
}

import { canonicalKimiModel } from "@omniroute/open-sse/config/kimiProvider.ts";

function isListed(rules: string[], model: string): boolean {
  const name = canonicalKimiModel(model);
  return rules.some((entry) => {
    const rule = canonicalKimiModel(entry);
    return name === rule || (rule.endsWith("*") && name.startsWith(rule.slice(0, -1)));
  });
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
  body: { model?: unknown }
): string | null {
  const rules: string[] = JSON.parse(allowedModels);
  if (rules.length === 0 || rules.includes("*")) return null;
  const named = [typeof body.model === "string" ? body.model : ""];
  const header = request.headers.get("x-route-model")?.trim();
  if (header) named.push(header);
  return named.find((model) => !isListed(rules, model)) ?? null;
}

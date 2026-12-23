import type { EmissaryRouterModel } from "@omniroute/open-sse/services/emissary/client.ts";
import { targetKey } from "@omniroute/open-sse/services/emissary/targets.ts";

/** `openrouter/anthropic/claude-haiku-5.5` and `claude-haiku-5-5` name the same model. */
function modelName(id: string): string {
  return id
    .slice(id.lastIndexOf("/") + 1)
    .toLowerCase()
    .replaceAll(".", "-");
}

/** Emissary label -> the combo's models that look like it. Each model goes to one label only. */
export function suggestMapping(
  models: EmissaryRouterModel["models"],
  modelStrs: string[]
): Record<string, string[]> {
  const labels = models.map(({ label, providers }) => ({
    label,
    names: new Set([label, ...Object.values(providers)].map(modelName)),
  }));
  const suggested = new Map<string, string[]>();
  const seen = new Set<string>();
  for (const modelStr of modelStrs) {
    const key = targetKey(modelStr);
    if (seen.has(key)) continue;
    seen.add(key);
    const match = labels.find(({ names }) => names.has(modelName(modelStr)));
    if (match) suggested.set(match.label, [...(suggested.get(match.label) ?? []), modelStr]);
  }
  return Object.fromEntries(suggested);
}

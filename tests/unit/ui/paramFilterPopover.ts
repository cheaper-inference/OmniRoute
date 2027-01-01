import { z } from "zod";

const modelFilters = z.record(
  z.string(),
  z.looseObject({
    block: z.array(z.string()),
    allow: z.array(z.string()),
  })
);

export interface ParamFilterState {
  block: string[];
  allow: string[];
  models: z.infer<typeof modelFilters>;
  autoLearn: boolean;
}

export function readModelFilters(body: RequestInit["body"]) {
  if (typeof body !== "string") throw new Error("Expected JSON parameter filters");
  const payload: unknown = JSON.parse(body);
  return z.object({ models: modelFilters.optional() }).parse(payload).models ?? {};
}

export function providerFromUrl(url: string) {
  const id = url.match(/providers\/([^/]+)\//)?.[1];
  if (!id) throw new Error("Expected a provider URL");
  return id;
}

export function blockInput() {
  const input = document.querySelector('input[placeholder="compatBlockedParamsPlaceholder"]');
  if (!(input instanceof HTMLInputElement)) throw new Error("Missing blocked parameters input");
  return input;
}

export function popoverTrigger(container: HTMLElement) {
  const button = container.querySelector("button");
  if (!button) throw new Error("Missing model compatibility button");
  return button;
}

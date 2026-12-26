// HTTP prefixing folds bare effort selectors before the handler resolves the model again.
// Keep the policy key request-local and never apply it to a header override or fallback.
const selectors = new WeakMap<object, { model: string; selector: string }>();

export function rememberCodexSelector(request: Request, model: string, selector: string) {
  selectors.set(request, { model, selector });
}

export function clearCodexSelector(request: object): void {
  selectors.delete(request);
}

export function codexSelectorForRequest(request: Request, provider: string, model: string) {
  const entry = selectors.get(request);
  return entry?.model === `${provider}/${model}` ? entry.selector : undefined;
}

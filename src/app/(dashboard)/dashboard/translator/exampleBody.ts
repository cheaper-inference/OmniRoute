/**
 * Copies an example body for the model picked in the Test Bench. The examples set
 * `reasoning_effort` for their own model; another model may reject the field, so it goes only
 * with that model, with or without a provider prefix.
 */
export function exampleBodyForModel(
  example: Record<string, unknown>,
  model: string
): Record<string, unknown> {
  const body: Record<string, unknown> = { ...example, model };
  if (model.slice(model.lastIndexOf("/") + 1) !== example.model) delete body.reasoning_effort;
  return body;
}

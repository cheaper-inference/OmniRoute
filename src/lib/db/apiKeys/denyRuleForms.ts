import { replacementTarget } from "@omniroute/open-sse/services/modelDeprecation.ts";
import { customProviderModelForms } from "./customProviderModelForms";
import { stripExtendedContextSuffix } from "./modelPermissions";

/**
 * The other names a block or deny rule has to be read against: those of the model's custom provider
 * and, for a retired or renamed id, the model that answers in its place. Never for allow rules,
 * which name what the client asks for.
 */
export function denyRuleForms(modelId: string): string[] {
  const replacement = replacementTarget(stripExtendedContextSuffix(modelId));
  if (!replacement) return customProviderModelForms(modelId);
  return [replacement, ...[modelId, replacement].flatMap(customProviderModelForms)];
}

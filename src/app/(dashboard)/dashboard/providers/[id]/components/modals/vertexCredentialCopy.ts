import { providerText, type ProviderMessageTranslator } from "../../providerPageHelpers";

/** Vertex-specific credential label/placeholder/hint for the connection modals. */
export function getVertexCredentialCopy(t: ProviderMessageTranslator) {
  return {
    label: providerText(t, "vertexCredentialOptionalLabel", "Vertex credential (optional)"),
    placeholder: t("vertexServiceAccountPlaceholder"),
    hint: providerText(
      t,
      "vertexAdcCredentialHint",
      "Leave blank to use Application Default Credentials on the OmniRoute server. A supplied credential takes precedence."
    ),
  };
}

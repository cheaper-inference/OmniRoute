import type { ByteplusEndpointMode } from "@omniroute/open-sse/config/byteplus.ts";

/**
 * Body for POST /api/providers/validate, shared by the add and edit connection modals
 * (their "Check" button and their save-time re-validation sent the same object four times).
 */
type ValidateFormFields = {
  validationModelId?: string;
  endpointMode?: ByteplusEndpointMode;
  customUserAgent: string;
  baseUrl: string;
  region: string;
  vertexProjectId?: string;
  jamaibaseProjectId?: string;
  awsAccessKeyId: string;
  awsSessionToken: string;
  cx: string;
  runtimeKey: string;
  tunnelId: string;
  connectorName: string;
  commandCodeZdrEnabled?: boolean;
  accountId?: string;
};

const trimmedOrUndefined = (value: string) => value.trim() || undefined;

/**
 * Providers whose validation warning the add/edit dialogs display. BytePlus
 * reports a plan warning on a successful check, and `mistral` reports that the
 * key belongs to the `mistral-vibe` provider (#23769). Other validators use
 * `warning` for incidental throttling notices the connection dialogs do not
 * need to repeat.
 */
const VALIDATION_WARNING_PROVIDERS = new Set(["byteplus", "mistral"]);

export function surfacesValidationWarning(provider: string | null | undefined): boolean {
  return typeof provider === "string" && VALIDATION_WARNING_PROVIDERS.has(provider);
}

function validateRegion(
  formData: ValidateFormFields,
  isAwsPolly: boolean,
  showsRegion: boolean,
  defaultRegion: string
): string | undefined {
  if (isAwsPolly) return formData.region.trim() || "us-east-1";
  return showsRegion ? formData.region.trim() || defaultRegion : undefined;
}

/** Fields that only apply to one provider family; undefined otherwise. */
function familyFields(formData: ValidateFormFields, isAwsPolly: boolean, webCodex: boolean) {
  return {
    accessKeyId: isAwsPolly ? trimmedOrUndefined(formData.awsAccessKeyId) : undefined,
    sessionToken: isAwsPolly ? trimmedOrUndefined(formData.awsSessionToken) : undefined,
    runtimeKey: webCodex ? trimmedOrUndefined(formData.runtimeKey) : undefined,
    tunnelId: webCodex ? trimmedOrUndefined(formData.tunnelId) : undefined,
    connectorName: webCodex ? trimmedOrUndefined(formData.connectorName) : undefined,
  };
}

export function buildProviderValidateRequestBody(options: {
  provider: string;
  apiKey: string;
  formData: ValidateFormFields;
  isAwsPolly: boolean;
  showsRegion: boolean;
  defaultRegion: string;
  isChatGptWebCodex: boolean;
}) {
  const { provider, apiKey, formData, isAwsPolly, showsRegion, defaultRegion } = options;
  const family = familyFields(formData, isAwsPolly, options.isChatGptWebCodex);
  return {
    provider,
    apiKey,
    validationModelId: formData.validationModelId || undefined,
    endpointMode: provider === "byteplus" ? formData.endpointMode : undefined,
    customUserAgent: trimmedOrUndefined(formData.customUserAgent),
    baseUrl: trimmedOrUndefined(formData.baseUrl),
    region: validateRegion(formData, isAwsPolly, showsRegion, defaultRegion),
    projectId:
      provider === "jamaibase"
        ? formData.jamaibaseProjectId?.trim() || undefined
        : provider === "vertex" || provider === "vertex-partner"
          ? formData.vertexProjectId?.trim() || undefined
          : undefined,
    accessKeyId: family.accessKeyId,
    sessionToken: family.sessionToken,
    cx: trimmedOrUndefined(formData.cx),
    runtimeKey: family.runtimeKey,
    tunnelId: family.tunnelId,
    connectorName: family.connectorName,
    zdrEnabled:
      provider === "command-code" && formData.commandCodeZdrEnabled === true ? true : undefined,
    accountId: formData.accountId ? trimmedOrUndefined(formData.accountId) : undefined,
  };
}

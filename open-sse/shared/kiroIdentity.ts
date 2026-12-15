import { opaqueTokenFingerprint } from "../utils/opaqueTokenFingerprint.ts";

const KIRO_IDE_VERSION = "1.4.154";
const KIRO_SDK_VERSION = "1.0.0";
const KIRO_SDK_CLIENTS = { runtime: "N,E", streaming: "E" } as const;

type KiroIdentityCredentials = {
  apiKey?: string;
  accessToken?: string | null;
  providerSpecificData?: Record<string, unknown>;
};

function nonEmptyString(value: unknown): string | undefined {
  return typeof value === "string" ? value.trim() || undefined : undefined;
}

/** Use the catalog's stable account identifier across Kiro requests. */
export function buildKiroIdentityHeaders(
  { apiKey, accessToken, providerSpecificData }: KiroIdentityCredentials,
  client: keyof typeof KIRO_SDK_CLIENTS = "runtime"
): Record<string, string> {
  // Imported API keys can be stored as accessToken and acquire a profile later.
  const key = apiKey || (providerSpecificData?.authMethod === "api_key" ? accessToken : null);
  const seed =
    nonEmptyString(key) ||
    nonEmptyString(providerSpecificData?.clientId) ||
    nonEmptyString(providerSpecificData?.profileArn) ||
    nonEmptyString(accessToken) ||
    "kiro-anonymous";
  const machineId = opaqueTokenFingerprint(seed);
  const identity = `KiroIDE-${KIRO_IDE_VERSION}-${machineId}`;
  const sdk = `aws-sdk-js/${KIRO_SDK_VERSION}`;
  return {
    "User-Agent":
      `${sdk} ua/2.1 os/windows#10.0.26200 lang/js md/nodejs#22.21.1 ` +
      `api/codewhisperer${client}#${KIRO_SDK_VERSION} m/${KIRO_SDK_CLIENTS[client]} ${identity}`,
    "x-amz-user-agent": `${sdk} ${identity}`,
  };
}

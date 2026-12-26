const BYTEPLUS_ORIGIN = "https://ark.ap-southeast.bytepluses.com";

export const BYTEPLUS_ENDPOINT_MODES = ["standard", "coding"] as const;
export type ByteplusEndpointMode = (typeof BYTEPLUS_ENDPOINT_MODES)[number];

export function resolveByteplusEndpointMode(mode: unknown): ByteplusEndpointMode {
  return mode === "coding" ? "coding" : "standard";
}

export function getByteplusBaseUrl(mode?: unknown): string {
  const path = resolveByteplusEndpointMode(mode) === "coding" ? "/api/coding/v3" : "/api/v3";
  return `${BYTEPLUS_ORIGIN}${path}`;
}

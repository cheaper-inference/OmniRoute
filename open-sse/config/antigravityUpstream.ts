export const ANTIGRAVITY_GENERATION_BASE_URLS = Object.freeze([
  "https://daily-cloudcode-pa.googleapis.com",
]);

export const ANTIGRAVITY_RUNTIME_BASE_URLS = Object.freeze([
  "https://daily-cloudcode-pa.googleapis.com",
  "https://cloudcode-pa.googleapis.com",
]);

// Quota and plan RPCs (retrieveUserQuota, retrieveUserQuotaSummary, fetchAvailableModels) go to the
// production host only, as the Gemini CLI does for retrieveUserQuota (CODE_ASSIST_ENDPOINT). The
// daily and sandbox hosts are Google's internal build channels: a third-party client that reads
// quota there is a stronger anomaly signal than any polling cadence.
export const ANTIGRAVITY_QUOTA_BASE_URLS = Object.freeze(["https://cloudcode-pa.googleapis.com"]);

export const ANTIGRAVITY_DISCOVERY_BASE_URLS = Object.freeze([
  ...ANTIGRAVITY_RUNTIME_BASE_URLS,
  "https://daily-cloudcode-pa.sandbox.googleapis.com",
]);

export const ANTIGRAVITY_BOOTSTRAP_BASE_URLS = Object.freeze([
  "https://cloudcode-pa.googleapis.com",
]);

export const ANTIGRAVITY_ONBOARD_PATH = "/v1internal:onboardUser";

export function getAntigravityOnboardUrls(): string[] {
  return ANTIGRAVITY_BOOTSTRAP_BASE_URLS.map((base) => `${base}${ANTIGRAVITY_ONBOARD_PATH}`);
}

const ANTIGRAVITY_MODELS_PATH = "/v1internal:models";
const ANTIGRAVITY_FETCH_AVAILABLE_MODELS_PATH = "/v1internal:fetchAvailableModels";

function buildAntigravityDiscoveryUrls(path: string): string[] {
  return ANTIGRAVITY_DISCOVERY_BASE_URLS.map((baseUrl) => `${baseUrl}${path}`);
}

export function getAntigravityModelsDiscoveryUrls(): string[] {
  return buildAntigravityDiscoveryUrls(ANTIGRAVITY_MODELS_PATH);
}

export function getAntigravityFetchAvailableModelsUrls(): string[] {
  return buildAntigravityDiscoveryUrls(ANTIGRAVITY_FETCH_AVAILABLE_MODELS_PATH);
}

/** fetchAvailableModels as a quota source: production host only (model discovery keeps its list). */
export function getAntigravityQuotaFetchAvailableModelsUrls(): string[] {
  return ANTIGRAVITY_QUOTA_BASE_URLS.map(
    (baseUrl) => `${baseUrl}${ANTIGRAVITY_FETCH_AVAILABLE_MODELS_PATH}`
  );
}

/** `error.code` of the refusals of /api/oauth/chatgpt/session that the operator can fix. */
export const CHATGPT_DASHBOARD_ORIGIN = "origin_rejected";
export const CHATGPT_ENCRYPTION_DISABLED = "encryption_disabled";

const LOOPBACK_HOSTNAMES = ["127.0.0.1", "localhost", "[::1]"];

/** Text key (`chatgptSignIn`) that says what to change; null keeps the server's own message. */
export function chatGptRefusalKey(
  refusal: { status: number; code?: unknown },
  dashboard: { protocol: string; hostname: string }
): "loginRequired" | "insecureAddress" | "hostMismatch" | "encryptionDisabled" | null {
  // With the dashboard login off there is no session to tie the sign-in to.
  if (refusal.status === 401) return "loginRequired";
  if (refusal.code === CHATGPT_ENCRYPTION_DISABLED) return "encryptionDisabled";
  if (refusal.code !== CHATGPT_DASHBOARD_ORIGIN) return null;
  // The route accepts HTTPS and loopback, so one of those was refused for its Host header.
  const accepted =
    dashboard.protocol === "https:" || LOOPBACK_HOSTNAMES.includes(dashboard.hostname);
  return accepted ? "hostMismatch" : "insecureAddress";
}

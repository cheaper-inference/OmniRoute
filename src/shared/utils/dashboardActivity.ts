import { DASHBOARD_ACTIVITY_COOKIE, DASHBOARD_ACTIVITY_SECONDS } from "./oidcSession";

const INPUT_EVENTS = ["pointerdown", "keydown", "wheel"] as const;
/** Input arrives in bursts; renewing the cookie this often keeps it alive while someone works. */
const RENEW_EVERY_MS = 10_000;

/**
 * Tell the server that a person is using the dashboard, by renewing a short-lived cookie on real
 * input. OIDC session revalidation reads it so that polling from an idle tab cannot keep the
 * identity provider's session alive. Returns the function that removes the listeners.
 */
export function trackDashboardActivity(): () => void {
  let renewedAt = 0;
  const renew = () => {
    const now = Date.now();
    if (now - renewedAt < RENEW_EVERY_MS) return;
    renewedAt = now;
    document.cookie = `${DASHBOARD_ACTIVITY_COOKIE}=1; path=/; max-age=${DASHBOARD_ACTIVITY_SECONDS}; samesite=lax`;
  };
  const options = { capture: true, passive: true };
  for (const event of INPUT_EVENTS) window.addEventListener(event, renew, options);
  return () => {
    for (const event of INPUT_EVENTS) window.removeEventListener(event, renew, options);
  };
}

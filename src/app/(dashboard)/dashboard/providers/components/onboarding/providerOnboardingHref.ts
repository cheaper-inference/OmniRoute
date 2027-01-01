import type { OnboardingConnection } from "./providerOnboardingApi";

export interface OnboardingSummaryAction {
  href: string | null;
  label: string;
}

/**
 * Minimum surface area required to compute the dashboard details href.
 * Accepts either a full {@link OnboardingConnection} or any partial that
 * names its `provider`.
 */
export type HrefConnection = Pick<OnboardingConnection, "id"> & {
  provider?: string;
};

/**
 * Build the "open provider details" link target for the onboarding wizard
 * success card. `/dashboard/providers/[id]` takes a provider id, not a
 * connection id: a built-in provider's id, or a custom provider's node id.
 * `connection.provider` holds it in both cases.
 *
 * Returns `null` if no usable provider id is present so callers can hide the
 * action entirely rather than linking to "Provider not found".
 */
export function buildProviderDetailsHref(
  connection: HrefConnection | null | undefined
): string | null {
  const provider = connection?.provider?.trim();
  if (!provider) return null;
  return `/dashboard/providers/${encodeURIComponent(provider)}`;
}

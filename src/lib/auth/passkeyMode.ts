/**
 * Effective passkey mode. Kept free of the WebAuthn library so password login
 * can decide "only" without loading a ceremony.
 *
 * Stored mode is `off | on | only` (default off). Effective mode can only get
 * looser than what is stored:
 * - `PASSKEY_MODE_OVERRIDE=on|off` loosens, never tightens (`only` is ignored).
 * - OIDC-only password disable forces `off`, so a passkey cannot skip the IdP.
 * - `only` with no passkey on a non-localhost RP falls back to `on`, so a stored
 *   `only` cannot lock the owner out. Localhost passkeys do not count.
 */
import { getSettings } from "@/lib/db/settings";
import { countPasskeys, countRemotePasskeys } from "@/lib/db/passkeys";
import { isOidcPasswordLoginDisabled } from "./oidcPasswordGate";

export type PasskeyMode = "off" | "on" | "only";
export type PasskeyModeReason = "override" | "oidc" | "no-remote-passkey" | null;

export const PASSKEY_ONLY_REQUIRES_REMOTE =
  "Add a passkey on the dashboard's domain name (not localhost) before enabling passkey-only login";

const RANK: Record<PasskeyMode, number> = { off: 0, on: 1, only: 2 };

export function parseStoredPasskeyMode(value: unknown): PasskeyMode {
  return value === "on" || value === "only" || value === "off" ? value : "off";
}

export interface PasskeyLoginState {
  /** Value saved in settings. Invalid values read as `off`. */
  mode: PasskeyMode;
  /** Mode that sign-in actually enforces. */
  effectiveMode: PasskeyMode;
  /** Effective mode is not off and at least one passkey exists. */
  available: boolean;
  reason: PasskeyModeReason;
  count: number;
  remoteCount: number;
}

function loosen(
  stored: PasskeyMode,
  override: string | undefined
): { mode: PasskeyMode; overridden: boolean } {
  if (override !== "on" && override !== "off") return { mode: stored, overridden: false };
  if (RANK[override] < RANK[stored]) return { mode: override, overridden: true };
  return { mode: stored, overridden: false };
}

export async function getPasskeyLoginState(): Promise<PasskeyLoginState> {
  const settings = await getSettings();
  const mode = parseStoredPasskeyMode(settings.passkeyMode);
  const count = countPasskeys();
  const remoteCount = countRemotePasskeys();

  if (isOidcPasswordLoginDisabled(settings)) {
    return {
      mode,
      effectiveMode: "off",
      available: false,
      reason: "oidc",
      count,
      remoteCount,
    };
  }

  const loosened = loosen(mode, process.env.PASSKEY_MODE_OVERRIDE?.trim());
  let effectiveMode = loosened.mode;
  let reason: PasskeyModeReason = loosened.overridden ? "override" : null;

  if (effectiveMode === "only" && remoteCount === 0) {
    effectiveMode = "on";
    reason = "no-remote-passkey";
  }

  return {
    mode,
    effectiveMode,
    available: effectiveMode !== "off" && count > 0,
    reason,
    count,
    remoteCount,
  };
}

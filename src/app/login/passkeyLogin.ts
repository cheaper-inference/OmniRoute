import type { PublicKeyCredentialRequestOptionsJSON } from "@simplewebauthn/browser";

/** The server's error text (string or `{ message }`), or the fallback. */
export function readLoginError(data: unknown, fallback: string): string {
  if (!data || typeof data !== "object") return fallback;
  const error = (data as { error?: unknown }).error;
  if (typeof error === "string" && error) return error;
  if (error && typeof error === "object" && "message" in error) {
    const message = (error as { message?: unknown }).message;
    if (typeof message === "string" && message) return message;
  }
  return fallback;
}

export type PasskeyLoginMessages = { unavailable: string; cancelled: string };
export type PasskeyLoginOutcome =
  { kind: "success" } | { kind: "mfa" } | { kind: "error"; message: string };

async function postJson(url: string, body: string) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
  });
  return { res, data: await res.json().catch(() => ({})) };
}

function optionsError(res: Response, data: unknown, fallback: string): string {
  const message = readLoginError(data, fallback);
  const retryAfter = res.status === 429 ? res.headers.get("Retry-After") : null;
  return retryAfter ? `${message} (${retryAfter})` : message;
}

function isCancelled(err: unknown): boolean {
  const name = err && typeof err === "object" && "name" in err ? String(err.name) : "";
  return name === "NotAllowedError" || name === "AbortError";
}

/** Options → browser ceremony → verify. Network errors propagate to the caller. */
export async function runPasskeyLogin(text: PasskeyLoginMessages): Promise<PasskeyLoginOutcome> {
  const options = await postJson("/api/auth/passkey/login/options", "{}");
  if (!options.res.ok) {
    return { kind: "error", message: optionsError(options.res, options.data, text.unavailable) };
  }
  const { startAuthentication } = await import("@simplewebauthn/browser");
  let assertion: unknown;
  try {
    assertion = await startAuthentication({
      optionsJSON: options.data as PublicKeyCredentialRequestOptionsJSON,
    });
  } catch (err) {
    return { kind: "error", message: isCancelled(err) ? text.cancelled : text.unavailable };
  }
  const verify = await postJson("/api/auth/passkey/login/verify", JSON.stringify(assertion));
  if (verify.res.ok && verify.data?.mfaRequired) return { kind: "mfa" };
  if (verify.res.ok && verify.data?.success) return { kind: "success" };
  return { kind: "error", message: readLoginError(verify.data, text.unavailable) };
}

/** Runs the passkey sign-in and reports back through the page's own state setters. */
export async function signInWithPasskey(ui: {
  text: PasskeyLoginMessages;
  setLoading: (loading: boolean) => void;
  setError: (message: string) => void;
  onMfa: () => void;
  onSuccess: () => void;
}): Promise<void> {
  ui.setLoading(true);
  ui.setError("");
  try {
    const outcome = await runPasskeyLogin(ui.text);
    if (outcome.kind === "mfa") ui.onMfa();
    else if (outcome.kind === "success") ui.onSuccess();
    else ui.setError(outcome.message);
  } catch {
    ui.setError(ui.text.unavailable);
  } finally {
    ui.setLoading(false);
  }
}

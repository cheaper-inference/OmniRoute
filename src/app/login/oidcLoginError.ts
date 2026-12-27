/**
 * The `auth` message key for the `oidc_error` code the OIDC callback adds to the login URL, or
 * null without one. The code comes from the URL, so it only picks a message and is never shown.
 */
export function oidcLoginErrorKey(search: string): string | null {
  const code = new URLSearchParams(search).get("oidc_error");
  if (!code) return null;
  switch (code) {
    case "role_not_allowed":
    case "subject_not_allowed":
      return "oidcAccessDenied";
    case "invalid_state":
    case "missing_code":
      return "oidcSignInIncomplete";
    case "not_configured":
    case "token_exchange":
    case "token_response":
    case "no_id_token":
    case "id_token_invalid":
    case "server_misconfigured":
      return "oidcSignInUnavailable";
    default:
      return "errorOccurredRetry";
  }
}

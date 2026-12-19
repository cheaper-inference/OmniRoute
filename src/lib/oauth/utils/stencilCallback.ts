import { STENCIL_ISSUER } from "@omniroute/open-sse/config/stencilOAuth.ts";

export function isStencilAuthorizationCode(value: unknown): value is string {
  return (
    typeof value === "string" &&
    value.length > 0 &&
    value.length <= 8192 &&
    !/[\s\p{Cc}]/u.test(value)
  );
}

export function parseStencilCallback(input: string, redirectUri: string, expectedState: string) {
  const url = input.trim();
  const queryPrefix = `${redirectUri}?`;
  if (!url.startsWith(queryPrefix) || url.includes("#")) return null;

  const params = new URLSearchParams(url.slice(queryPrefix.length));
  for (const key of params.keys()) {
    if (key !== "code" && key !== "state" && key !== "iss" && key !== "session_state") return null;
  }
  const issuers = params.getAll("iss");
  if (issuers.length > 1 || (issuers.length === 1 && issuers[0] !== STENCIL_ISSUER)) return null;
  const codes = params.getAll("code");
  const states = params.getAll("state");
  if (codes.length !== 1 || states.length !== 1) return null;
  const [code] = codes;
  const [state] = states;
  return expectedState && state === expectedState && isStencilAuthorizationCode(code)
    ? { code, state }
    : null;
}

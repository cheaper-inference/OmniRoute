// OMP's auth/stencil.kdl: the public client accepts any IPv4 loopback port.
// Stencil's identity service is distinct from the Cloud inference endpoint.
export const STENCIL_ISSUER = "https://auth.stencil.so";
export const STENCIL_AUTH = {
  authorizeUrl: `${STENCIL_ISSUER}/oauth/authorize`,
  tokenUrl: `${STENCIL_ISSUER}/oauth/token`,
  userinfoUrl: `${STENCIL_ISSUER}/oauth/userinfo`,
  scope: "openid profile email offline_access",
  codeChallengeMethod: "S256",
  loopbackPort: 54547,
  callbackHost: "127.0.0.1",
  callbackPath: "/callback",
} as const;

export const STENCIL_REDIRECT_URI = `http://${STENCIL_AUTH.callbackHost}:${STENCIL_AUTH.loopbackPort}${STENCIL_AUTH.callbackPath}`;

export function isStencilRedirectUri(value: string): boolean {
  const match = /^http:\/\/127\.0\.0\.1:([1-9]\d{0,4})\/callback$/.exec(value);
  return !!match && Number(match[1]) <= 65535;
}

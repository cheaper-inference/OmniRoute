---
title: "Dashboard passkeys"
version: 3.8.55
lastUpdated: 2026-11-30
---

# Dashboard passkeys

Opt-in WebAuthn sign-in for the dashboard. The saved setting `passkeyMode` is `off`, `on`, or `only`. The default is `off`. While it stays `off`, password login behaves as it does today. While it is `on`, a password and a passkey both work. Nothing in this feature turns itself on.

Credential rows live in the `passkeys` table (`src/lib/db/passkeys.ts`). They are not settings keys. `GET /api/settings`, settings JSON import, and the settings backup do not return the public key, the signature counter, or the transports. The public list used by the profile card returns the name, the RP ID, the device type, and timestamps.

## Modes

| Saved mode | What sign-in does                                                                                                                      |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `off`      | Password login only. Passkey login answers 404.                                                                                        |
| `on`       | Password login and passkey login.                                                                                                      |
| `only`     | A remote password login is refused with 403 before any bcrypt. A passkey is required. Password login from the host itself still works. |

The value that sign-in enforces can be looser than the saved value. It is never stricter.

- `PASSKEY_MODE_OVERRIDE=on` or `off` loosens the saved mode. `only` in that variable is ignored, so the variable cannot turn password login off. This is the Docker escape hatch when the browser is not on the server's loopback. See [ENVIRONMENT](../reference/ENVIRONMENT.md).
- When OIDC is the only password-login path (`isOidcPasswordLoginDisabled` in `src/lib/auth/oidcPasswordGate.ts`), the effective passkey mode is `off`. A passkey cannot skip the identity provider.
- Saved `only` with no passkey registered on a non-localhost RP ID is treated as `on` (`no-remote-passkey`). A passkey whose RP ID is `localhost` or `*.localhost` does not count. `PATCH /api/settings` refuses to save `only` until such a passkey exists (`409`, code `PASSKEY_REQUIRED`).

## Loopback recovery

Mode `only` refuses a password only when `isHostOperatorRequest` (`src/server/auth/loginPeer.ts`) is false. That helper is true when the peer locality is loopback and `classifyHostLocality` of the Host is also loopback. The Host can narrow a loopback peer. It cannot widen a remote peer into a recovery path. A private LAN address is not recovery.

The 403 is returned after the login lockout slot is taken and before `ensurePersistentManagementPasswordHash`. It does not call bcrypt and it does not count as a wrong password. The body is `{ error: "Password login is disabled. Sign in with a passkey.", passkeyOnly: true }`.

If the owner is locked out of a remote dashboard, open the dashboard on the server itself (`http://localhost`) and sign in with the management password, or run the CLI password reset. `resetManagementPassword` in `bin/cli/sqlite.mjs` steps a saved `only` down to `on` and leaves the passkey rows in place. The new password then works from a non-loopback address again.

A remote caller also cannot add a passkey while the management password is still the well-known default `CHANGEME`. Loopback can, so the owner can enrol from the host and then change the password.

## Challenges, origin, and RP ID

`src/lib/auth/passkey.ts` keeps login and registration challenges in separate process-local maps for five minutes. Each one is single-use: it is deleted on read, including when it is already expired or the registration session id does not match. The cookie `passkey_challenge` stores the lookup id, not the WebAuthn challenge. The cookie is httpOnly, `SameSite=Strict`, path `/api/auth/passkey`, and lives for 300 seconds.

A registration challenge is also bound to the dashboard session `jti`. A missing `jti` fails closed. Login challenges are cookie-bound. A missing, expired, or replayed challenge is 400 and does not count toward the login limiter. A failed assertion is a generic 401 and uses the same lockout as password login.

The RP ID and the origin come from the server. The `Origin` header must be exactly one `http:` or `https:` origin: no userinfo, path, query, or hash. HTTP is accepted only for `localhost` and `*.localhost`. IP hostnames are rejected. The hostname must be one of:

- the hostname of the `Host` header
- the hostname of `OMNIROUTE_PUBLIC_BASE_URL`, `NEXT_PUBLIC_BASE_URL`, or `NEXT_PUBLIC_APP_URL`
- the hostname of `x-forwarded-host`, only when `trustsForwardedHeaders` (`src/server/origin/publicOrigin.ts`) already trusts that peer

The RP ID is that hostname without a port. Verification uses the origin and RP ID stored with the challenge, and the library result must match them. A credential verifies only against the RP ID it was registered with.

## Routes

These two paths are public exact routes (not a prefix) and share the dashboard login rate limit:

- `POST /api/auth/passkey/login/options`
- `POST /api/auth/passkey/login/verify`

Login options always return `allowCredentials: []`, so the response does not list credential ids. User verification is required. Registration pins algorithms ES256 (`-7`) and RS256 (`-257`), `residentKey: required`, and attestation `none`.

These stay management routes. They require a dashboard session even when `requireLogin` is false, and adding a passkey re-checks the current password:

- `POST /api/auth/passkey/register/options`
- `POST /api/auth/passkey/register/verify`
- `GET /api/auth/passkey/credentials`
- `PATCH /api/auth/passkey/credentials/:id`
- `DELETE /api/auth/passkey/credentials/:id`

They do not spawn a process, so they are not `isLocalOnlyPath` routes. The cap is 20 passkeys. The last passkey whose RP ID is not localhost cannot be deleted while the saved mode is `only`, even if `PASSKEY_MODE_OVERRIDE` has loosened the effective mode. A localhost passkey can still be deleted.

Saving `passkeyMode` is a security-impacting settings change, so `PATCH /api/settings` asks for the current password.

## Sessions and MFA

A passkey sign-in mints the dashboard session through `mintDashboardSessionToken` with the credential id on the token. Deleting that passkey makes the verifier fail closed, so those sessions end. A password session has no passkey id and does not read the passkeys table.

If dashboard TOTP is enabled, passkey login mints the MFA-pending token (also carrying the passkey id) and returns `{ success: false, mfaRequired: true }`. The dashboard session is issued by `POST /api/auth/mfa/verify`, which forwards the passkey id. The login-failure counter is cleared on the full session, not on the pending step. `OMNIROUTE_DISABLE_MFA` still skips the second factor only for a host-operator request, the same as password login.

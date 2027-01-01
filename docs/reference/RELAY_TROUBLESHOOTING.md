---
title: "Relay Troubleshooting"
version: 3.8.56
lastUpdated: 2026-12-17
---

# Relay Troubleshooting

Relays (Vercel, Deno, Cloudflare) terminate the upstream connection on a
serverless backend so OmniRoute can egress from a stable region while keeping
the provider API key server-side. This document covers local credential
verification, direct Cloudflare challenge diagnosis, and recovery paths.

## Check the selected row first

In **Settings → Proxy Pool**, find the endpoint used by your assignment and
click **Test** (`POST /api/settings/proxy/test` with `proxyId`). When
`proxyId` is provided, the probe resolves the saved host, type, and
server-side credential together from the database instead of letting
caller-supplied fields override the destination.

| Finding                        | Meaning / `authStatus`                                                                                                               |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| Auth missing or masked         | Empty or redacted (`***`) value — `authStatus: "missing"` before contacting the relay.                                               |
| Cannot decrypt locally         | Stored `relayAuthEnc` cannot be decrypted with `STORAGE_ENCRYPTION_KEY` — `authStatus: "undecryptable"` before contacting the relay. |
| Relay rejected its credential  | Cloudflare Worker rejected the direct, target-free challenge (`x-omniroute-relay-check`) with `401` — `authStatus: "rejected"`.      |
| Relay accepted its credential  | Cloudflare Worker passed the direct challenge (`204`) — `authStatus: "accepted"` (401/403 came from hosting policy or upstream).     |
| Unknown origin of a 401 or 403 | No challenge proof returned (e.g. older Worker, Deno, Vercel) — `authStatus: "unknown"`.                                             |

Updated Cloudflare Workers bind the relay secret via the Worker `secret_text`
binding `OMNIROUTE_RELAY_AUTH` instead of embedding the token inside the
uploaded script body, and answer a direct target-free `GET` probe carrying
`x-omniroute-relay-check`.

## How relay auth is stored

When you deploy a relay from **Settings → Proxy Pool → Deploy Relay**, the
deploy flow stores the relay's auth token in the proxy `notes` JSON field:

- If `STORAGE_ENCRYPTION_KEY` is set, the token is written as `relayAuthEnc`
  (AES-encrypted at rest).
- Otherwise it is written as plaintext `relayAuth`.

At request time `extractRelayAuth(notes)` returns whichever form is present,
so the relay keeps working across restarts.

## Failure mode 1 — undecryptable token after key rotation

**Symptom:** relays that previously worked now return upstream `401`/auth
errors after an environment or secret-manager rotation of
`STORAGE_ENCRYPTION_KEY`. The stored `relayAuthEnc` blob can no longer be
decrypted, so `extractRelayAuth` returns the empty string and the relay sends
no auth.

**Recovery — repair in place (no redeploy):**

1. Open **Settings → Proxy Pool**.
2. Relay rows whose auth is missing show a yellow `auth missing` badge and a
   **Repair** button.
3. Click **Repair**. OmniRoute calls
   `POST /api/settings/proxies/[id]/repair-relay` to check local readability:
   - if a readable plaintext or encrypted credential exists, it returns
     `200 { repaired: false, mode: "noop" }` without mutating stored notes;
   - if the credential is missing or undecryptable (`STORAGE_ENCRYPTION_KEY`
     mismatch or loss), it returns `409` with `error.details.mode: "redeploy"`
     and `error.details.authState` so recovery can redeploy explicitly.

This only works if the current `STORAGE_ENCRYPTION_KEY` can still decrypt the
blob. If you rotated the key **without** a migration, the blob is
unrecoverable.

## Failure mode 2 — unrecoverable token (key rotated away)

**Symptom:** you clicked **Repair** and got
`{ repaired: false, mode: "redeploy", status: 409 }`.

**Recovery — redeploy:**

The stored token cannot be recovered with the current key. Re-deploy the relay
from the same modal you used originally (**Deploy Relay** menu → Vercel / Deno
/ Cloudflare). The deploy flow writes a fresh token (encrypted with the current
key) and the row's `auth missing` badge clears.

In the UI, the **Repair** button itself triggers the redeploy modal when the
token is unrecoverable, so you never have to hunt for it manually.

## Recovering a Cloudflare Worker in place

For Cloudflare relays, click **Repair** or **Redeploy** on the selected row to
open the Cloudflare modal bound to that `proxyId`:

1. Keep `STORAGE_ENCRYPTION_KEY`, `JWT_SECRET`, and `API_KEY_SECRET` intact.
2. Enter the same Cloudflare `accountId` and production Worker `projectName`, plus
   a fresh `apiToken`.
3. Leave **Replace credential** unchecked to retain an existing readable credential
   (which also upgrades legacy plaintext `relayAuth` storage to `relayAuthEnc`
   when storage encryption is enabled), or check it to rotate the secret.
4. If upload or verification is interrupted, OmniRoute keeps the pending credential
   in `proxy_relay_deployments` (claiming a 60-second lease per attempt). Retry with
   the same row, account, and Worker name to resume using the same pending token.
5. Delete on a row with an active pending deployment returns `409`
   (`relay_deployment_pending`) until recovery completes. If you no longer have Cloudflare access, explicitly confirm abandonment when deleting the relay in the dashboard, or use the authenticated delete endpoint with `abandonPending=1`. An active lease still blocks deletion; wait for it to expire. This deletes only local state, not the remote Worker, which may retain the pending credential.

`POST /api/settings/proxy/cloudflare-deploy` accepts `{ accountId, apiToken,
projectName, proxyId?, replaceAuth? }` and returns `{ success: true, verified: true,
poolProxyId, relayUrl }` once promoted.

## Failure mode 3 — relay reachable but unhealthy

**Symptom:** the proxy test (`speed` button) shows the relay up but requests
still fail intermittently.

Check the relay awareness headers returned by OmniRoute's auto-test probe
(see **Settings → Proxy Pool** and the `relayTested` / `relayAlive` counters):

- `x-relay-url` — which relay backend answered.
- `x-relay-mode` — `ts` | `bifrost` | `auto` for that request.
- `x-relay-attempts` — how many relay hops were tried before success.
- `x-relay-fallback` — `true` when the request fell back from the preferred
  backend to the TypeScript relay.

A high `x-relay-fallback` rate with low `relayAlive` means the sidecar
backend is unhealthy and you should either fix it or switch the relay backend
strategy to `ts` (see `RELAY_BACKEND_STRATEGY.md`).

## API reference

| Method | Path                                      | Body                    | Success                                                                                      | Failure                                                                                                   |
| ------ | ----------------------------------------- | ----------------------- | -------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `POST` | `/api/settings/proxies/[id]/repair-relay` | `{ "id": "<proxyId>" }` | `200 { repaired: false, mode: "noop" }` when plaintext or encrypted auth is readable locally | `409 { mode: "redeploy", details: { authState } }` unrecoverable; `400` not a relay type; `404` not found |

The list route `GET /api/settings/proxies` attaches a secret-free
`relayInfo: { isRelay, authMissing, repairMode, authState, userNotes }` to each item so the dashboard
can render repair affordances and edit user notes without ever exposing the token.

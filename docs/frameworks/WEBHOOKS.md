---
title: "Webhooks"
version: 3.8.40
lastUpdated: 2026-06-28
---

# Webhooks

> **Source of truth:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute can fire HTTP webhooks on platform events. Use them to integrate with
Slack, PagerDuty, Datadog, internal alerting services, or any HTTP receiver.

The dispatcher signs each delivery with HMAC-SHA256, retries on transient
failures, tracks delivery health per webhook, and auto-disables endpoints that
keep failing.

## Supported Events

The `WebhookEvent` type (`src/lib/webhooks/eventDescriptions.ts`) defines the supported events:

| Event                     | Fires when                                                                                    |
| ------------------------- | --------------------------------------------------------------------------------------------- |
| `request.completed`       | A proxied request completes successfully                                                      |
| `request.failed`          | A proxied request fails after all retries/fallback                                            |
| `quota.exceeded`          | An API key crosses a budget/quota threshold                                                   |
| `proxy.set_aside`         | A proxy pool member is set aside after repeated refusals (transition only)                    |
| `proxy.pool.exhausted`    | Every member of a proxy pool scope is set aside                                               |
| `provider.reset_redeemed` | Auto-apply banked resets redeemed a reset credit or the Claude weekly session reset           |
| `provider.exhausted`      | Every account of a provider is cooling down (at most once per provider every 10 minutes)      |
| `connection.auth_failed`  | One account failed authentication or needs re-authentication (explicit subscription required) |
| `token.refresh_failed`    | An OAuth token refresh fails for a provider connection (explicit subscription required)       |
| `test.ping`               | Synthetic event used by the test endpoint                                                     |

Subscriptions accept `"*"` for standard events. Add `"token.refresh_failed"`
explicitly to receive OAuth refresh alerts, including when subscribing with `"*"`.
Refresh alerts carry the provider, connection ID and fixed `refresh_failed`
classification. Credentials and upstream error details are excluded.

> Note: the dispatcher API is wired, but production call sites for some of the
> non-`test.ping` events are still landing. Check `grep dispatchEvent` to see
> which paths currently invoke the dispatcher in your release.

### `connection.auth_failed`

Names the one account (connection) of a provider pool that failed authentication, so an
operator learns about a revoked login while the router keeps serving clients from the
other accounts. Two sources send it:

- `stage: "request"`: a live request got a 401/403 auth verdict for this account and the
  router moved on. At most once per account every 10 minutes. A request whose token was
  refreshed in time and whose retry succeeded sends nothing.
- `needsReauth: true`: the account's status moved to `expired` (a rejected refresh token,
  a missing refresh token, a revoked login). Sent once per episode, never deduped; `stage`
  is `"request"` when a live request parked the account and `"refresh"` for background
  refreshes and health checks. A retired provider is not reported.

```json
{
  "provider": "codex",
  "connectionId": "conn-a",
  "account": "ali*******@*******com",
  "stage": "refresh",
  "status": null,
  "code": "refresh_token_reused",
  "needsReauth": true
}
```

`account` is the connection's display name, or its masked email. `code` is a short machine
code (an upstream error code or OmniRoute's error class); free text is dropped. The payload
never carries tokens, refresh tokens or upstream response bodies.

Like `token.refresh_failed`, this event is not covered by a `*` subscription: a webhook
receives it only when its event list names `connection.auth_failed`.

## Architecture

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

The worker starts with the Node.js server and resumes pending deliveries after
restart. Each queued delivery carries the same `X-Webhook-Id` on all attempts.
A restart after the receiver accepts the request and before SQLite records the
result can cause a duplicate. Receivers can use the ID to deduplicate.

## HMAC Signing

When a webhook has a `secret`, OmniRoute signs the JSON body and sends:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> Header names use the `X-Webhook-*` prefix (not `X-OmniRoute-*`). The signature
> value is `sha256=<hex>` — verify the full prefix.

If `createWebhook` is called without a secret, the DB module generates one
(`whsec_<48 hex>`) so all webhooks are signed by default.

### Verifying on the receiver

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

Always verify against the **raw** request body, before any JSON parsing.

## Retry & Failure Policy

Queued deliveries use the following policy:

- 10 second timeout per attempt (`AbortController`).
- HTTP 2xx counts as success.
- HTTP 4xx and blocked destinations fail without retry. Redirects are checked
  by the outbound URL guard at each hop.
- HTTP 5xx and network errors are retried with exponential backoff:
  `2^attempt * 1000 ms` (1s, 2s, 4s).
- After four attempts, the delivery is recorded as failed.
- Each delivery updates `last_triggered_at`, `last_status`, and either resets
  or increments `failure_count`.
- A webhook with `failure_count >= 10` is automatically disabled.

## Database

Table `webhooks` (migration `011_webhooks.sql`):

| Column              | Type    | Notes                                         |
| ------------------- | ------- | --------------------------------------------- |
| `id`                | TEXT PK | UUID                                          |
| `url`               | TEXT    | Destination URL                               |
| `events`            | TEXT    | JSON array; default `["*"]`                   |
| `secret`            | TEXT    | HMAC secret (auto-generated if not given)     |
| `enabled`           | INT     | 0/1; defaults to 1                            |
| `description`       | TEXT    | Optional human label                          |
| `created_at`        | TEXT    | `datetime('now')`                             |
| `last_triggered_at` | TEXT    | Updated on every delivery attempt             |
| `last_status`       | INT     | HTTP status of the last attempt (0 = network) |
| `failure_count`     | INT     | Resets to 0 on success, +1 on failure         |

Delivery history is persisted in the dedicated `webhook_deliveries` table
(migration `069_webhook_deliveries.sql`) when a delivery reaches a final
outcome, in addition to the aggregate counters on the `webhooks` row. The
`webhook_delivery_queue` table stores pending payloads, attempt counts and
retry schedules until completion. Kind metadata (Slack / Discord / Telegram /
custom payload transformers) was added by `070_webhooks_kind_metadata.sql`.

## REST API

All endpoints require management auth (`requireManagementAuth`).

| Endpoint                        | Method | Description                              |
| ------------------------------- | ------ | ---------------------------------------- |
| `/api/webhooks`                 | GET    | List webhooks (secrets masked)           |
| `/api/webhooks`                 | POST   | Create webhook                           |
| `/api/webhooks/[id]`            | GET    | Webhook detail (full secret)             |
| `/api/webhooks/[id]`            | PUT    | Update fields                            |
| `/api/webhooks/[id]`            | DELETE | Remove                                   |
| `/api/webhooks/[id]/test`       | POST   | Fire a `test.ping` (no retries)          |
| `/api/webhooks/[id]/deliveries` | GET    | Recent delivery attempts for one webhook |
| `/api/webhooks/validate-url`    | POST   | Pre-flight URL validation (SSRF guard)   |

`GET /api/webhooks` masks the secret to `<first 10 chars>...` to avoid leaking
on listing pages. Use the `[id]` GET when you actually need the secret.

### Create webhook

```bash
curl -X POST http://localhost:20128/api/webhooks \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://hooks.slack.com/services/...",
    "secret": "whsec_my_shared_secret",
    "events": ["quota.exceeded", "request.failed"],
    "description": "Slack alerts"
  }'
```

If `secret` is omitted, the server generates a `whsec_<hex>` secret and returns
it in the response.

### Test webhook

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

Returns `{ delivered, status, error }`. No retries are attempted — useful for
quickly validating that the receiver accepts the payload and signature.

## Dashboard

The dashboard page at `/dashboard/webhooks` (see
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) provides:

- Create/edit webhooks with an event picker
- Status indicator (active / inactive / errored) based on `enabled`,
  `failure_count`, and `last_status`
- One-click test delivery
- Manual enable/disable toggle

## Payload Examples

### request.completed

```json
{
  "event": "request.completed",
  "timestamp": "2026-05-13T20:30:00.123Z",
  "data": {
    "trace_id": "...",
    "api_key_id": "...",
    "provider": "openai",
    "model": "gpt-5",
    "status": 200,
    "tokens_in": 142,
    "tokens_out": 350,
    "cost_usd": 0.0042
  }
}
```

### test.ping

```json
{
  "event": "test.ping",
  "timestamp": "2026-05-13T20:32:00.000Z",
  "data": {
    "message": "Test webhook delivery from OmniRoute",
    "webhookId": "<uuid>"
  }
}
```

Field shapes for non-`test.ping` events are defined by the call sites that emit
them; treat the `data` object as forward-compatible (add fields, don't depend on
absence).

## Best Practices

- **Verify the signature on every delivery** against the raw body — prevents
  spoofed POSTs from anyone who guesses your webhook URL.
- **Respond 2xx within ~5 seconds** — the dispatcher times out at 10 s. Slow
  receivers will eat retries and inflate `failure_count`.
- **Make handlers idempotent** — retries and at-least-once delivery semantics
  mean duplicates are possible.
- **Subscribe minimally** — list only events you actually consume; `"*"` will
  add cost on receivers you do not control.
- **Watch `failure_count`** — endpoints are auto-disabled at 10 consecutive
  failures; reset by calling `PUT /api/webhooks/[id]` with `enabled: true`
  after fixing the receiver.
- **Rotate secrets periodically** — `PUT` a new `secret`, deploy the new value
  to the receiver, and confirm via the test endpoint.

## See Also

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — full management API surface
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — circuit breaker / cooldown
  semantics behind provider failures surfaced via `request.failed`
- Source: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`

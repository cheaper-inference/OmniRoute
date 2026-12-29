---
title: "Radar Free-Model Catalog"
version: 3.8.56
lastUpdated: 2026-12-18
---

# Radar Free-Model Catalog

> **Source of truth:** `src/lib/radar/`, `src/lib/db/radar.ts`, `src/app/api/radar/`
> **Hosted-service evidence boundary:** server-side rules described here were verified on
> 2026-12-18 against the intentionally private Radar server at exact revision
> `main@13c768c1649439566a4979a67dc0b388df09d224`. That implementation is not distributed in
> this OSS repository; hosted availability remains a separate operational state.
>
> **Public page:** [radar.omniroute.online](https://radar.omniroute.online/) shows the live
> catalog in English, with the full table at
> [radar.omniroute.online/catalogo](https://radar.omniroute.online/catalogo). The Portuguese
> page is [radar.omniroute.online/pt-br/](https://radar.omniroute.online/pt-br/).

Radar is an **optional add-on** that overlays a signed, freshly-curated free-model
catalog on top of the release baseline (`FREE_MODEL_BUDGETS` in
`open-sse/config/freeModelCatalog.data.ts`). It exists because the free-tier landscape moves
faster than release cadence — providers add, shrink, or discontinue free quotas between
releases, and the baseline catalog can only be refreshed when a new version ships.

The release catalog is available without a GitHub star. Radar refreshes limits and
status at read time and can add newly discovered models between releases. Operators
can hide and restore models locally. See [Read-time overlay merge rules](#read-time-overlay-merge-rules).

---

## Delivery status

| Area           | Client behavior                                                                                                                             |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Signed catalog | `RADAR_ENABLED` exposes Radar. Opt-in starts server-side downloads with Ed25519 verification, local caching, and read-time model overrides. |
| Referral links | A separately signed feed supplies fixed links and campaigns on its own refresh schedule.                                                    |
| Promotions     | A signed feed supplies the Promotions page. Cards show the amount, conditions, dates, and verification status.                              |
| Intel          | A separate signed feed supplies rankings, catalog freshness, and catalog movement. The Radar page links to Intel when a cache is available. |
| CLI            | The `omniroute radar status` and `omniroute radar sync` commands use the local API.                                                         |

---

## Public announcement reader

The generic announcement reader is separate from the Radar feature flag. The dashboard Home and
Changelog viewer fetch the repository's public `news.json` through a plain `GET` to
`NEWS_JSON_URL` (`src/shared/utils/releaseNotes.ts`). They send no Radar setting, prompt, provider
configuration, usage record, or local dismissal state.

`news.json` uses the closed v2 schema implemented by `parseNewsPayload()`:

- `schemaVersion: 2` and a bounded `items[]` collection;
- stable, unique announcement `id` values;
- explicit `active` and ISO `publishedAt` fields;
- required English copy with optional localized copy;
- optional credential-free HTTPS links and an allowlisted icon;
- newest-active-first selection, locale fallback to English, and per-ID local dismissal.

The parser temporarily accepts the former singular `{ active, title, message, ... }` shape so
older forks can migrate without a broken Changelog view. Invalid feeds are inert. The Radar launch
entry ships with `active: false`; changing it to `true` is a separate post-merge, post-deploy
release action and does not change `RADAR_ENABLED` or the independent feed-sync opt-in.

### Severity and expiry (v3, opt-in)

With the `ANNOUNCEMENT_SEVERITY_ENABLED` feature flag on (default off), the reader also understands
a v3 representation of the same channel, published at `public/announcements/v3.json`
(`NEWS_V3_JSON_URL` in `src/shared/utils/releaseNotes.ts`). With the flag off the dashboard reads
only `news.json`, exactly as above, and never requests the v3 file.

`parseSeverityNewsPayload()` validates the closed v3 schema:

- `schemaVersion: 3`, the same item fields as v2, plus a required `severity` of `info`, `warning`
  or `critical` and an optional `expiresAt` (ISO date-time, after `publishedAt`);
- a `critical` entry must carry `expiresAt`; there is no blocking modal, a critical entry is a
  highlighted, dismissible banner;
- the same limits as v2: unique ids, credential-free HTTPS links, an allowlisted icon, English copy
  required.

Reading rules (`fetchNewsPayload()`, `listVisibleNews()`, `selectVisibleNews()`):

- the v3 request is a credential-free `GET` with a byte limit (64 KiB) and a time limit (5 s);
- a valid v3 feed is authoritative, including an empty one, so a retraction published in v3 does
  not bring a v2 entry back; an unavailable, oversized or invalid v3 file falls back to `news.json`;
- v2 and the former singular shape keep their behavior and read as `info`;
- an entry is visible while `publishedAt <= now < expiresAt`; the dashboard re-evaluates at the next
  publish or expiry instant (`nextNewsTransitionMs()`), so a time-limited announcement leaves an
  open page without a reload or a new request;
- Home shows one announcement, ranked by severity and then by date, skipping dismissed ids
  (dismissal stays per id); the Changelog news tab keeps the chronological order and names each
  entry's severity.

The v3 file must keep the same ids and activation state as `news.json` (the Radar entries stay
`active: false`); `tests/unit/news-feed-contract.test.ts` pins that.

---

<a id="flag-radar_enabled-default-off"></a>

## Flag: `RADAR_ENABLED` (screens on by default; sync opt-in)

The `RADAR_ENABLED` feature flag shows the Radar screens by default
(`src/shared/constants/featureFlags/RADAR_ENABLED.ts`, category `policies`,
`defaultValue: "true"`). Feed downloads require separate consent.

**When the flag is explicitly off:**

- Radar API reads and writes return `404` before authentication, including
  the local model-state endpoints.
- The Radar catalog, combos, offers, and Intel pages render `notFound()`.
  Guided setup shows a flag-disabled message when it tries to load a provider.
- `getRadarCatalog()` (`src/lib/radar/index.ts`) returns the untouched baseline —
  same entry count, same values, every entry tagged `origin: "baseline"` — and never
  reads the feed cache.
- Each sync module returns `{ status: "disabled" }` before contacting the feed service.

---

## Data sync is a SEPARATE opt-in — the privacy promise

The sync opt-in is stored in `radar_settings.opt_in` (`src/lib/db/radar.ts`,
migration `136_radar_cache_settings.sql`). `syncRadar()` checks the flag and
consent before contacting the feed service:

```
Flag off      → { status: "disabled" }   — no network call
Opt-in false  → { status: "opt_out" }    — no network call
```

Before opt-in, the scheduler stays idle, the catalog serves the release baseline,
and the feed readers withhold cached data and metadata.

When the flag and opt-in are on, server-side sync downloads the published Radar feeds
over HTTPS. The catalog request uses `x-omniroute-radar-schema: 2`. Self-hosters can
publish a separately signed v1 artifact for clients that omit the schema header.

The feed service sees the source IP. If you authorize [Star unlock](#star-unlock),
OmniRoute sends the GitHub token to Radar only to verify the star. It sends the
stored pass, which contains your GitHub user ID and login, with each catalog,
promotions, offers, or Intel sync. The health and referrals requests carry no pass.

Radar sync never sends prompts, responses, conversations, provider credentials,
model traffic, uptime, latency, or local provider configuration. OmniRoute verifies
each feed response before caching its payload. See [Security model](#security-model).

The scheduler checks the catalog, legacy offers, and Intel about once a day. For these
feeds, a matching version can renew `fetchedAt` without replacing the cached payload.
Referrals and promotions have six-hour freshness windows. Referrals can also refresh on read.
Turning sync off clears the signed feed caches, the star pass, and the GitHub token.
Local model overrides are preserved.

---

## Access and safety rules shown before opt-in

The inactive dashboard shows the sync access and privacy rules before the opt-in
button. See [Star unlock](#star-unlock) for the feed server's access rules.
Promotions with an end date expire at the time carried in the feed.

---

## End-to-end activation and guided setup

1. Open `/dashboard/radar` and select **Keep the catalog updated**, or accept
   live updates on `/dashboard/free-tiers`. Both actions save consent with
   `POST /api/radar/settings` and `{ optIn: true }`.
2. Let the page sync the catalog or select **Sync now**, then confirm the displayed
   version and fetch time. An authenticated `GET /api/radar/status` shows opt-in
   and the cache state for each feed. `POST /api/radar/sync-all` can refresh all feeds.
3. Open `/dashboard/radar/setup?provider=<provider>` and follow the provider's
   setup guide. Save your connection through the Providers dashboard, return to
   Radar, and select **Test connection**.
4. Open `/dashboard/radar/combos` once compatible provider connections are active.
   Review the suggested family and create a combo.
5. Reload Radar and the setup page to confirm opt-in, the cached catalog, and the
   provider connection persist.

## Private admin-panel link

`RADAR_ADMIN_URL` optionally adds **Radar Admin ↗** immediately after the user-facing
Radar item in the Costs sidebar section. It has deliberately no default: when the variable is
unset or invalid, the static sidebar, command palette, and sidebar-customization screen contain no
admin item and no private URL.

The value is resolved server-side and relayed through the management-authenticated
`GET /api/settings` response only to an authenticated dashboard session, or to the trusted
loopback owner during a local no-login bootstrap. CLI, internal-service, and manage-scope API-key
authentication do not receive it. The browser validates the response again before materializing
the external link, which opens with `noopener noreferrer`.

Use a credential-free HTTPS tunnel/tailnet URL. Plain HTTP is accepted only for a loopback SSH
forward such as `http://127.0.0.1:9351`; other schemes, embedded credentials, malformed URLs, and
remote HTTP destinations fail closed and leave navigation inert.

---

## Security model

### Ed25519 signature over exact bytes

The feed payload is signed with Ed25519. `verifyFeedBytes()`
(`src/lib/radar/verify.ts`) verifies the signature over the **exact response bytes**
received over the wire — the payload is never re-serialized before verification, so a
byte-for-byte re-encoding cannot silently invalidate or bypass the signature check.
Verification failure (`invalid_signature`) aborts the sync before the payload is ever
parsed or cached.

### Pinned public key + rotation

The verifying public keys are pinned in `src/lib/radar/pinnedKeys.ts`
(`PINNED_FEED_PUBLIC_KEYS`). The key that signs today comes first, and an offline reserve key
is already pinned after it, so a rotation does not wait for a client release. A feed verifies when
any pinned key accepts its signature. On rotation, the new signing key moves to the front and the
old one stays until every cached feed has been re-signed. `RADAR_FEED_PUBKEY` replaces the whole
array, so a fork does not inherit the reserve key.

### Fork-friendly env overrides

Two env vars let forks and self-hosters point the client at their own feed instead of
the default OmniRoute service — see
[How to self-host a feed](#how-to-self-host-a-feed) below:

| Var                 | Purpose                                                                                                      |
| ------------------- | ------------------------------------------------------------------------------------------------------------ |
| `RADAR_FEED_URL`    | Overrides the feed base URL (default `https://radar.omniroute.online`).                                      |
| `RADAR_FEED_PUBKEY` | Overrides the pinned public key (base64-DER SPKI or PEM), replacing the built-in array with this single key. |

### Version floor

`syncRadar()` compares the signed `version` of a downloaded catalog with the cached
version. `compareVersions()` reads `YYYY.MM.DD.n` one numeric component at a time. A
higher version replaces the cache. An older or equal version returns
`{ status: "stale" }` and the cached payload stays. That keeps a compromised or
misconfigured feed endpoint from rolling a client back to an older payload. An equal
version served with the same tier still renews `fetchedAt`.

Two compatibility cases replace the cache at or below the floor:

- A catalog served as `community` replaces a cached `live` catalog, even when its
  version is older.
- A schema v2 catalog replaces a cached schema v1 catalog with the same version and
  served tier.

### Two dates, and why both are kept

A cached feed carries two distinct dates, and confusing them is the whole point of
keeping both:

| Field         | Comes from           | Answers                                    |
| ------------- | -------------------- | ------------------------------------------ |
| `generatedAt` | the signed feed body | how old the **data** is                    |
| `fetchedAt`   | this install's clock | when this install last confirmed the cache |

A feed fetched minutes ago can carry weeks-old figures, so `fetchedAt` alone cannot
tell an operator whether the overlay is fresher than the baseline it sits on. Both are
persisted in `radar_feed_cache`, returned by `getRadarCatalog().meta`, and reported
separately by `GET /api/radar/status`. A row cached before the `generated_at` column
existed (migration 163) reads back as `null` — unknown stays unknown rather than
borrowing the fetch time. `radar_referrals_cache` has kept its own `generated_at` since
migration 142.

The version floor above compares `version`, not either date.

The dashboard shows `Last fetched`. The offers and Intel caches store only
`fetchedAt`, so their entries in `GET /api/radar/status` omit `generatedAt`.

### Schema validation

The downloaded bytes are parsed and validated against `RadarFeedSchema`
(`src/lib/radar/feedSchema.ts`, a Zod schema) **after** signature verification. A
schema mismatch returns `{ status: "invalid_schema" }` and the cache is left
untouched. The cached payload is defensively re-validated again on every read
(`getRadarCatalog()`) — a corrupted or hand-edited cache row falls back to the
baseline rather than being served.

### Response size cap (10 MB)

`syncRadar()` enforces a **10 MB hard cap** on the feed response body — the signed
feed is a KB-scale JSON document, so anything past this points at a misconfigured or
hostile `RADAR_FEED_URL` (or an upstream serving garbage), not a legitimate catalog.
Enforcement is two-layered:

1. A `Content-Length` preflight check skips reading the body entirely when the
   header already declares a value over the cap.
2. A running-total check while reading the body enforces the cap even when
   `Content-Length` is absent or understates the real size — the header is never
   trusted on its own. Concatenating the accumulated chunks preserves the exact
   bytes needed for the Ed25519 signature check afterward.

Exceeding the cap returns `{ status: "too_large" }` and leaves the cache untouched,
following the same non-destructive pattern as every other sync failure
(`invalid_signature`, `invalid_schema`, `stale`).

---

## Hosting and feed contract

The official Radar host is a static site. It publishes signed JSON files and takes no
per-request decision about their content. OmniRoute verifies the Ed25519 signature
over the exact response bytes before it parses or caches a feed. See
[Security model](#security-model).

A feed host answers these requests. Only the catalog is required.

| Request                     | What OmniRoute reads                                             |
| --------------------------- | ---------------------------------------------------------------- |
| `GET /v1/catalog/latest`    | The signed free-model catalog.                                   |
| `GET /v1/referrals/latest`  | The signed referral links feed.                                  |
| `GET /v1/promotions/latest` | The signed promotions feed.                                      |
| `GET /v1/offers/latest`     | The signed legacy offers feed.                                   |
| `GET /v1/intel/latest`      | The signed Intel feed.                                           |
| `GET /health`               | The star gate status in `starGate`. This response is not signed. |

The contract uses three headers.

| Header                       | Direction       | Contract                                                                                  |
| ---------------------------- | --------------- | ----------------------------------------------------------------------------------------- |
| `x-omniroute-feed-signature` | Response        | Base64 Ed25519 signature of the exact body bytes, on every signed feed.                   |
| `x-omniroute-feed-tier`      | Response        | Compatibility label. See [Tiers](#tiers-community-and-live).                              |
| `x-omniroute-radar-schema`   | Catalog request | OmniRoute sends `2`. The official host serves the same schema v2 file with or without it. |

### Versions and publication cadence

The official publisher derives the catalog `version` from the UTC minute of
publication. The format is `YYYY.MM.DD.n`, where `n` is 100 plus the minutes elapsed
since midnight UTC. A later minute gives a higher version, so each publication passes
the [version floor](#version-floor) even when the catalog data did not change. The
official host publishes at least once a day.

After opt-in, OmniRoute checks the age of its caches every hour. It downloads the
catalog, legacy offers and Intel again after 24 hours. Referrals and promotions have a
six-hour window.

### Additive catalog fields

`totals.rowSum`, `totals.socialGatedTokensPerMonth` and `priceReference` are optional
additions to the catalog. If one of them fails validation, the client treats it as
absent and still accepts the feed. `priceReference` is an object with two positive
numbers, `yearlyUsd` and `lifetimeUsd`, and a `checkedAt` date in `YYYY-MM-DD` format.

### Rows with gates

The official publisher gives a catalog row that lists `gates` a `budget.kind` of
`rate_only`, which carries no monthly allocation. When the gated quota is known, the
row carries it separately in `gatedTokensPerMonth`, with an optional `gatedPoolId`.
OmniRoute uses that amount only when the row has a gate other than
`new-accounts-only`.

---

## Tiers: `community` and `live`

The static host publishes one signed file per feed. Every client that can fetch a feed
receives the same content. The tier is a compatibility label. The host sends
`community` with the catalog and referrals, and `live` with promotions, legacy offers
and Intel. The catalog schema still accepts both values.

With star enforcement active, a request to a star-gated feed needs a valid pass. If
the service rejects the request for lack of a valid pass, sync can return
`star_required` and keep the existing cache.

### How OmniRoute reads the served tier

The served tier comes from the `x-omniroute-feed-tier` response header. On the
official host, the signed catalog body says `live` and the header says `community`.
OmniRoute trusts the header.

For the catalog and referrals, `parseServedTierHeader()` accepts `community` or
`live`. If the header is missing or invalid, the catalog reader uses the signed body's
`tier` field and the referrals reader uses `community`. OmniRoute caches the resolved
value and shows it in the dashboard.

Promotions require `live` in the header and return `wrong_tier` for any other value.
Legacy offers and Intel do not read the header. They store `live` once they accept
the signed feed.

---

## Star unlock

The feed's `GET /health` reports `starGate` with `mode` (`off` or `enforce`) and
`enforceAfter` (a timestamp or `null`). Access changes only when the feed server
sets `mode` to `enforce` and any `enforceAfter` timestamp has been reached. With
`enforceAfter` set to `null`, enforcement starts immediately.

Once enforcement starts, live catalog updates, promotions, offers, and Intel
require a star on the [OmniRoute GitHub repository](https://github.com/cheaper-inference/OmniRoute).
The public pages, catalog totals and methodology, referrals, and feed health are
open without a star. The release catalog also stays available. Routing,
`/v1/models`, and `auto` use the release catalog.

### Authorize and verify

1. Select **Unlock with GitHub** on the Radar or Free Tiers dashboard when the
   unlock card appears. In a terminal, run `omniroute radar star`.
2. Enter the displayed code at [github.com/login/device](https://github.com/login/device)
   and authorize the device. The GitHub device flow requests no OAuth scopes.
3. OmniRoute sends the token to the Radar feed server. Radar checks your star and
   returns a signed pass. The dashboard retries sync when the check succeeds and
   sync is enabled. If Radar cannot find the star, star the repository and
   select **Check again** or use `--recheck` to reuse the stored token.

When the last `GET /health` reported `mode` as `off`, no star is needed.
`omniroute radar star` and `--recheck` say so and exit with code 0, without a GitHub
login or a request to Radar.

OmniRoute calls `POST https://github.com/login/device/code` to request the code and
`POST https://github.com/login/oauth/access_token` to poll for the token. Radar
handles the repository-star check on its feed server. During sync, OmniRoute
tries to renew a pass near expiry or after the feed reports it expired.

### Storage and removal

OmniRoute stores the pass, GitHub token, login, and pass expiry in the local
SQLite `radar_settings` table. It encrypts the pass and token at rest when
`STORAGE_ENCRYPTION_KEY` is configured. Without that key, it stores them as
plaintext. The feed server does not persist the token or pass.

To remove the authorization, run `omniroute radar star --forget`, or send an
authenticated `DELETE /api/radar/star` to the dashboard. Both clear the stored
pass and token, along with the login and pass expiry. Turning Radar sync off
clears them too.

### CLI options

| Option      | Behavior                                                    |
| ----------- | ----------------------------------------------------------- |
| `--status`  | Show the current unlock status.                             |
| `--forget`  | Clear the local authorization.                              |
| `--recheck` | Verify the star again with the stored token.                |
| `--json`    | Write the result as JSON. Send the device prompt to stderr. |

Use one of `--status`, `--forget`, or `--recheck` per invocation. `--json` can
be combined with any of them.

### Local dashboard routes

These routes require authentication and an enabled `RADAR_ENABLED` flag.

| Method   | Route                     | Behavior                                             |
| -------- | ------------------------- | ---------------------------------------------------- |
| `POST`   | `/api/radar/star/start`   | Start device authorization and return the user code. |
| `POST`   | `/api/radar/star/poll`    | Poll for authorization and verify the star.          |
| `POST`   | `/api/radar/star/recheck` | Verify the star using the saved token.               |
| `DELETE` | `/api/radar/star`         | Clear the saved authorization.                       |

`start` and `recheck` answer `409` with the code `star_not_required` when the last reported
`mode` is `off`.

---

## Read-time overlay merge rules

`applyFeed()` (`src/lib/radar/applyFeed.ts`) merges the cached feed **over** the
static baseline at **read time**, inside `getRadarCatalog()`. The baseline array
(`FREE_MODEL_BUDGETS`) is never mutated — a `MergedEntry[]` is computed fresh on every
call.

Four rules, in order of precedence:

1. **Feed never overwrites a local override.** Per-field: if the operator has
   customized a field on an entry (`localOverrides` map, keyed `provider:modelId`),
   the feed's value for that specific field is skipped — the operator's value wins.
2. **`enabled: false` disables the entry, with provenance.** A feed entry that turns
   an entry off sets `enabled: false` and `disabledBy: "radar"` on the merged result,
   so the UI can explain _why_ an entry went from available to disabled.
3. **A user-added entry not present in the feed survives untouched.** Entries that
   only exist in the baseline (or were added locally) and have no corresponding feed
   entry pass through unchanged.
4. **A tombstoned entry is never resurrected.** If the operator explicitly deleted an
   entry (`tombstones` set), the feed re-adding that `provider:modelId` in a later
   version does not bring it back.

The editable fields and tombstones are persisted in
`radar_local_model_state` (migration `153_radar_local_model_state.sql`). The public DB
adapter (`src/lib/db/radar.ts`) converts those rows into the `localOverrides` map and
`tombstones` set used by `applyFeed()`; production `getRadarCatalog()` loads that state
after the flag, cache, and schema gates pass. Only `displayName` and `enabled` are
operator-editable. Provider/model identity, feed provenance, quota, capabilities, ToS,
and setup data cannot be written through this surface.

The dashboard exposes four local actions:

- **Edit** changes the local display name and enabled state.
- **Reset local changes** clears both editable fields without changing a tombstone.
- **Hide** creates a tombstone, so later feed updates cannot recreate the row.
- **Restore** removes the tombstone; any separately-saved override remains in effect.

A feed `enabled: false` remains the safety exception: it wins over a stale local
`enabled: true`, keeps the merged entry disabled, and records `disabledBy: "radar"`.

Catalog publications use `schemaVersion: 2`. `contextWindow` and each of `tools`, `vision`, and
`thinking` are independently `number | null` / `boolean | null`: `null` means unknown, while
`false` means a D16-confirmed official provider source explicitly says the capability is absent.
Internal OmniRoute registry/model-spec flags are never promoted directly to feed facts. The client
still accepts v1 snapshots; because the old builder used `false` as an absence placeholder, v1 `false` is
normalized to unknown while v1 `true` remains factual. Unknown schema versions fail closed and the
last valid cache remains available. Every v2 model with a non-null context/capability must carry a
credential-free HTTPS `metadataEvidenceUrls[]`; otherwise schema validation fails and the cache is
not replaced. The catalog table renders all three states as `✓`, `✕`, and `?`.

### Guided combos and MCP access

Confirmed `familyId` values survive the read-time overlay and drive the pure
`buildRadarComboSuggestions()` module (`src/lib/radar/comboSuggestions.ts`). A family is suggested
only when at least two distinct providers have active connections and expose the exact curated model
ID. Disabled models, inactive providers, missing model IDs, singleton families, and ambiguous
alias/prefix matches fail closed. Suggestions use the existing `priority` strategy, ordering the
largest recurring monthly budget first; the UI creates them only through `POST /api/combos`.

The guided UI lives at `/dashboard/radar/combos`. It reads only the local
`GET /api/radar/catalog` and `GET /api/combos/builder/options` endpoints. It never triggers Radar sync,
reads provider credentials, or writes directly to the combo database.

MCP clients can read the same local projection with `omniroute_radar_catalog` (`read:radar`). The
optional `provider`, `familyId`, and `enabledOnly` filters are evaluated after one local
`GET /api/radar/catalog` read. Its closed output includes catalog metadata plus provider/model,
display name, `familyId`, quota, capabilities, enabled state, origin, and `disabledBy`; setup URLs,
steps, connections, e-mail addresses, keys, and referral data are never returned. This tool is
read-only and never invokes `/api/radar/sync`.
When the cached feed predates the installed catalog, `meta.olderThanRelease` is `true` and
the tool returns models from the installed catalog with local overrides and tombstones applied.

### Provenance markers

Every merged entry carries an `origin` field the UI renders as a badge:

- `"baseline"` — untouched from the static release catalog.
- `"radar"` — one or more fields were refreshed by the feed.
- `"local"` — the operator has at least one local override on this entry (local
  overrides always win over the feed per rule 1, regardless of what the feed says).

---

## Local surfaces — never a feed proxy

The local Radar route families below back the UI under `src/app/api/radar/`:

| Route                                 | Method | Purpose                                                                                                               |
| ------------------------------------- | ------ | --------------------------------------------------------------------------------------------------------------------- |
| `/api/radar/catalog`                  | GET    | Returns the merged catalog (`getRadarCatalog()`) from the local cache.                                                |
| `/api/radar/sync`                     | POST   | Triggers `syncRadar()` server-side; returns the resulting status.                                                     |
| `/api/radar/settings`                 | GET    | Returns `{ optIn }`.                                                                                                  |
| `/api/radar/settings`                 | POST   | Sets opt-in from `{ optIn: boolean }`.                                                                                |
| `/api/radar/referrals`                | GET    | Returns `{ fixed, campaigns, tier }` from the local cache — see [Referral links](#referral-links-free-credits) below. |
| `/api/radar/promotions`               | GET    | Returns `{ promotions, meta }` from the local promotions cache.                                                       |
| `/api/radar/promotions/sync`          | POST   | Runs `syncRadarPromotions()` server-side when opted in.                                                               |
| `/api/radar/promotions/{id}/feedback` | POST   | Submits an anonymous `works` or `ended` vote when opted in to Radar sync.                                             |
| `/api/radar/offers`                   | GET    | Returns active entries from the legacy offers cache.                                                                  |
| `/api/radar/offers/sync`              | POST   | Runs `syncRadarOffers()` server-side when opted in.                                                                   |
| `/api/radar/intel`                    | GET    | Returns verified local Intel and its cache metadata.                                                                  |
| `/api/radar/intel/sync`               | POST   | Triggers `syncRadarIntel()` server-side when opted in.                                                                |
| `/api/radar/status`                   | GET    | Returns read-only local settings/cache status for catalog, referrals, offers, and Intel, without secrets.             |
| `/api/radar/sync-all`                 | POST   | Runs server-side sync for catalog, referrals, legacy offers, promotions, and Intel. Returns a status for each feed.   |
| `/api/radar/local-model-state`        | GET    | Lists persisted overrides and tombstones for edit/restore controls.                                                   |
| `/api/radar/local-model-state`        | PATCH  | Sets or clears the validated `displayName`/`enabled` override fields.                                                 |
| `/api/radar/local-model-state`        | PUT    | Creates or removes a tombstone with `{ provider, modelId, tombstoned }`.                                              |
| `/api/radar/local-model-state`        | DELETE | Clears editable override fields while preserving any tombstone.                                                       |

The browser talks to the local OmniRoute server. Feed downloads run server-side in
`src/lib/radar/sync.ts`, `referralsSync.ts`, `offersSync.ts`, `promotionsSync.ts`, and
`intelSync.ts`.

All Radar endpoints return `404` when `RADAR_ENABLED` is off (see
[Flag](#flag-radar_enabled-default-off) above), and route error responses through
`buildErrorBody()`/`sanitizeErrorMessage()` per the repo-wide error-sanitization rule
(`docs/security/ERROR_SANITIZATION.md`).

### Authentication

All Radar endpoints require authentication via `isAuthenticated()`
(`src/shared/utils/apiAuth.ts`) — a dashboard session cookie or a management-scoped
API key, the same gate that protects the rest of `/api/settings/*`. The flag-off
`404` check always runs **before** the auth check, so an install with `RADAR_ENABLED`
off stays byte-identical (no auth prompt just to learn the surface doesn't exist);
once the flag is on, an unauthenticated request gets `401` before any DB read or
write.

`GET /api/free-tier/summary` serves the free-tier catalog used by the dashboard.
A current Radar overlay is available to every caller. The release catalog serves as
the fallback when a current overlay is unavailable.
The existing totals and `perModel` honor `?excludeTosAvoid=1`. The instance's usage
and remaining tokens are available only with authentication.

- `source` gives the catalog's `kind` (`release` or `radar`), `version`,
  `generatedAt`, and `servedAt` in UTC. For a release, `version` is `null` and
  `generatedAt` is the release catalog's curation date.
- `realTokens` counts eligible recurring tokens with each shared quota counted once,
  excluding ToS-`avoid` entries. `socialGatedTokens` reports the separate total
  behind social gates. Both use the served catalog and apply the public headline
  rules regardless of the query filter.
- `rowSum` contains the `row-sum-v1` method, `liveTokens`, `retiredTokens`,
  `totalTokens`, and `retiredShare`. It adds recurring quotas row by row, including
  eligible ended offers. `rowSumSource` identifies the feed or release calculation.
  A missing or unsupported feed method uses the release calculation. Clients
  should display the row sum alongside `realTokens` only when `rowSumSource`
  matches `source.kind`.
- `priceReference` is `{ yearlyUsd, lifetimeUsd, checkedAt }` when the served Radar
  feed includes a valid reference. It is `null` otherwise. `checkedAt` uses
  `YYYY-MM-DD`.
- Each `perModel` row includes `inRelease` for membership in the shipped free-model
  catalog and `routable` for provider membership in the local registry.
- `activePromotions` reports `{ tokens, count, nextExpiry, asOf }` from the local
  promotions cache. It is `null` when Radar is disabled or the cache is unavailable.
  The eligibility rules are listed under [Promotions](#promotions).

### How to send a promotion lead

Use the [Radar promotion lead form on GitHub](https://github.com/cheaper-inference/OmniRoute/issues/new?template=promotion_lead.yml)
to tell us about a provider offer. Enter the provider name, the offer link on its own site, and
what the offer includes. If the provider has no offer page, link to its homepage and explain
where you saw the offer in the details.

Add the end date if you know it, where you saw the offer, and a separate source link if you
have one. Complete both confirmations. The reward checkbox is optional.
The referral link and referral program terms fields are both optional and public.

A person checks each lead before any offer is published.

### Offers club policy

1. A post is a lead, not proof. We check every offer before it goes on the list. If we find it on the provider's own site, it gets a "Verified" badge and the date we checked. If we can't find it there, it can still go on the list, marked as not verified.
2. What gets in: sign-up credits, recurring credits, time-limited promotions, models that are free for a limited time, bonuses from a provider's official referral program, and deals we negotiated ourselves.
3. What never gets in: third-party codes, shared keys, shortened links, links outside the provider's domain, multi-account tricks, billing loopholes, "connect your wallet" offers, and anything that needs third-party software. Real offers only. No tricks.
4. Some links are referral links. Most are ours. If you suggest an offer we approve and send your own referral link with it, we show your link on that offer for 7 days, as long as the program's terms allow public posting. After that, the offer goes back to our link or to the official page. Every referral link says "Referral link" next to the button, with the official link beside it. We only list referral programs whose terms allow public posting.
5. Promotions don't change our free-token numbers. While a promotion is active, it shows up as a labeled extra on top of the official number, and it goes away when the promotion ends. Only promotions the provider states in tokens count toward that extra. Dollar credits stay in dollars.
6. Bots only find offers. A person approves each one, one at a time. A bot only takes an offer down when it expires or when the page we checked is down twice in a row.
7. By default we don't keep the name, handle or text of whoever sent a lead. Want a reward? Tick the box in the lead form, add your referral link, or both. The first person to send an offer that turns out to be valid gets a reward once the offer goes live. A referral link you send stays on the offer for 7 days (see point 4), and whatever the program pays for sign-ups through it goes to you. Both referral fields are public, like the rest of the issue.
8. Anyone can mark an offer "Works" or "Ended". The counts appear on the card and reset when the offer changes or a team member approves it again. Three or more "Ended" votes, outnumbering "Works", move the offer to the front of our checks and add a "We're checking" note. Votes never take an offer down. We don't store who voted. A vote keeps only a scrambled ID, and the anti-abuse limit holds a scrambled form of your IP address for 10 minutes.

---

## Promotions

Open **Promotions** in Radar to see offers from the signed `GET /v1/promotions/latest`
feed. The dashboard page is `/dashboard/radar/offers`. It hides entries at their end
time and shows start and end dates when the feed supplies them.

Each card lists the conditions, including gates such as a required card or phone number.
Offers available only inside a provider's tool carry the **Only inside the tool** badge.
Cards show **Verified on the provider's page** or **Not verified** based on `verified`.
The check date appears separately after **Checked on the provider's page on** or
**Checked manually on**, depending on the check method.
Credits stated in dollars are displayed in dollars.
When a card has a referral link, **Referral link** appears beside **Sign up**.
The **Official page (no referral)** link sits alongside it.

The browser reads `GET /api/radar/promotions` to load the local cache. It can request a
refresh through `POST /api/radar/promotions/sync`. `syncRadarPromotions()` downloads the
feed after opt-in and verifies the signature before parsing and caching the payload.
The hourly scheduler refreshes the promotions cache once it is at least six hours old.
An equal feed version updates the fetch time. A failed refresh leaves the cache available.

`GET /api/free-tier/summary` counts active promotions separately in `activePromotions`.
An offer qualifies if it has started, has a future end date, provides API tokens, and has
no gates. The sum accepts daily, monthly, and one-time token amounts. Daily amounts use
30 days. For each provider, the sum takes the largest eligible amount. Both verification
states can qualify. The recurring figure, `rowSum`, and `socialGatedTokens` are calculated
from the free-tier catalog.

Offers use their own signed artifact, `GET /v1/offers/latest`, and a separate cache.
`syncRadarOffers()` downloads the feed when the feature flag is enabled and the operator has opted
in. After the cutoff, the feed also requires a valid Radar pass.

---

## Radar Intel, supporter badge, and CLI

Intel is a signed artifact at `GET /v1/intel/latest`. The closed `RadarIntelFeedSchema` accepts
only Radar-owned ELO rankings derived by the private curator from confirmed comparisons and factual
catalog age/count deltas derived from signed catalog snapshots. The methodology is fixed at initial
rating 1000 and K=32. An empty ranking is valid when no comparison has been confirmed; the client
never synthesizes one.

`syncRadarIntel()` downloads the feed after opt-in and verifies the exact response bytes with Ed25519
before schema validation. After the cutoff, the feed also requires a valid Radar pass. A newer
version replaces the local snapshot, and an equal version updates only its fetch time. An upstream
`404` returns `{ status: "unpublished" }` and clears the Intel cache. Other HTTP errors
preserve the cache. The main Radar page shows the Intel link when local status
reports an available cache. Opening `/dashboard/radar/intel` directly shows the
empty state when no snapshot is available.

The `radar-supporter` badge recognizes early Radar supporters. Existing awards
remain recorded. Radar sync no longer issues the badge.

The CLI exposes `omniroute radar status` and `omniroute radar sync`. Both communicate
with the local OmniRoute API. `status` reads `GET /api/radar/status`. `sync` sends
one `POST /api/radar/sync-all` and prints the result for each feed.

---

## Referral links (free credits)

Radar syncs referral links from the standalone `GET /v1/referrals/latest` feed on
its own schedule. The feed is open without a GitHub star.

```ts
// GET /v1/referrals/latest response body (Ed25519-signed, same pinned key as
// the catalog feed):
{
  feed: "omniroute-radar-referrals",
  schemaVersion: 1,
  generatedAt: string,           // ISO — the time of the publication that wrote this file
  referrals: {
    fixed: RadarReferralWithDisclosure[],
    campaigns: RadarReferralWithDisclosure[],
  },
}
// RadarReferralWithDisclosure extends RadarReferral with optional disclosure fields.
```

The body carries no `tier` field. The `x-omniroute-feed-tier` response header is
the source for the served tier
(`referralsSync.ts::syncRadarReferrals`); an absent/unrecognized header degrades to
`"community"`, the least-privileged assumption. `RadarReferralsFeedSchema`
(`src/lib/radar/referralsFeedSchema.ts`) validates the whole body. Both lists use
`RadarReferralWithDisclosureSchema`, which extends `RadarReferralSchema` with optional
`officialUrl`, `userBenefit`, `projectBenefit`, and `termsUrl` fields. The parser ignores
a malformed optional field and keeps the rest of the entry. Each referral URL must use HTTPS.

The OLD catalog-embedded `referrals` field on `RadarFeedSchema` (`feedSchema.ts`) is
kept for backward-compat with already-cached catalog feeds, but `getRadarReferrals()`
no longer reads it — see [Accessor](#accessor) below.

### Sync

`syncRadarReferrals()` (`src/lib/radar/referralsSync.ts`) handles network requests for referrals. It
returns `disabled` when the flag is off and `opt_out` when sync is off. It downloads
`${RADAR_FEED_URL}/v1/referrals/latest` using the same `RADAR_FEED_URL` and `RADAR_FEED_PUBKEY` fork
overrides as the catalog. The referrals feed remains open without a Radar pass. The client verifies
the Ed25519 signature over the exact response bytes (`verifyFeedBytes`), validates the feed against
`RadarReferralsFeedSchema`, and caches it in the `radar_referrals_cache` table (migration
`142_radar_referrals_cache.sql`), separate from `radar_feed_cache`. A 10 MB response cap and a
`generatedAt` floor reject an incoming feed older than the cached one, guarding against replay of an
older signed artifact. An equal timestamp is accepted: the official host publishes one referrals file per publication,
served with the `community` tier and stamped with that publication's `generatedAt`, so fetching
the same publication again returns the same timestamp. Never throws — always returns a status object; errors never carry a stack trace
in `reason`.

Two triggers keep the referrals cache warm, both independent of the catalog's own
24h cadence:

- **Sync-on-read** — after opt-in, `GET /api/radar/referrals` calls `syncRadarReferrals()`
  inline whenever the cache is missing or at least `REFERRALS_STALE_MS` old (6h,
  `shouldSyncReferralsOnRead()`), before serving the response. This is what makes fixed
  links "always current" for the very next dashboard load, without waiting on any
  background timer.
- **Scheduler side-sync** — `radarSchedulerTick()` (`scheduler.ts`) independently
  evaluates referrals staleness on the same hourly tick used for the catalog, calling
  `syncRadarReferrals()` when due. This runs regardless of whether the catalog itself
  was due that tick, and never affects `RadarTickResult`'s shape (best-effort side
  effect only, swallowed on error).

### Accessor

`src/lib/radar/index.ts` exports two read-only accessors. They return empty results
when the flag is off, sync has no consent, or the cache is missing or invalid.

- `getRadarReferrals()` reads fixed links and campaigns from `radar_referrals_cache`
  and validates them with `RadarReferralsFeedSchema`. `filterLiveCampaigns()` keeps
  campaigns without an end date and those whose `validUntil` is in the future. A
  campaign drops from the response at its end time.
- `getDefaultReferralFor(provider)` → the `fixed` referral with `isDefault: true` for
  that provider, or `null`. Only looks at `fixed` — a campaign is never used as a
  provider's "default" link.

The actual "which referral is the default for a provider" rule lives in
`findDefaultReferral()` (`src/lib/radar/referrals.ts`), a small pure function with **no
DB import** — it is safe to import into a `"use client"` component. `getRadarReferrals`/
`getDefaultReferralFor` (in `index.ts`) pull in `@/lib/db/radar` and therefore stay
server-only; the providers dashboard imports `referrals.ts` directly instead of
`index.ts` (see below) to avoid bundling `better-sqlite3` into the browser.

### `GET /api/radar/referrals`

Follows the exact same gate order as every other Radar route: `RADAR_ENABLED` off →
`404` (checked first, byte-identical inertia); unauthenticated → `401`; otherwise
triggers a sync-on-read (see above) when stale, then `200` with
`{ fixed, campaigns, tier }` — `tier` comes straight from the (possibly just-refreshed)
cache row and is purely informative. Never
proxies the feed server directly — the route's own source contains no `fetch(` call;
the network only ever happens inside `syncRadarReferrals()`, same local-cache-only
principle as `/api/radar/catalog`.

### Dashboard UI — "Free credits" tab on `/dashboard/radar`

Reuses the existing Radar page (`src/app/(dashboard)/dashboard/radar/page.tsx`) as a
second tab instead of a new route — less routing/i18n surface for a feature that is a
variation on data the page already fetches. Once opted in, the tab bar offers
**Catalog** (existing table) and **Free credits**:

- Cards whose `requiredAction` starts with `Referral link · Prefer no referral?` show
  **Referral link** beside **Sign up**, with **Official page (no referral)** alongside it.
  The official link is primary when `userBenefit` is absent or `null`. Program terms
  have their own link when available.
- Cards whose action starts with `No referral ·` show just the official link. Legacy
  cards show their existing instructions and a **Claim credits** link.
- Campaigns show the end date when present. Links open in a new tab with `noopener noreferrer`.

### Provider header

The provider name links to the official website. When a referral is available,
`ReferralDisclosure` shows **Referral link** beside **Sign up**. The official page
is the primary action. Program terms have their own link when available.

`ProviderDetailPageClient` reads the fixed list from `GET /api/radar/referrals`.
A Radar entry supplies the header links when its kind is `fixo`, `isDefault` is true,
`referralDisclosureOf(requiredAction)` returns `"referral"`, and `officialUrl` is
present. Its official URL and referral take precedence over the catalog links.

If no Radar entry qualifies, `resolveProviderHeaderLinks()` uses the catalog
`website` and optional `referral`. This covers a disabled Radar, sync without consent, an empty cache and a provider with no default referral.
Legacy sponsor links use the catalog URL.

`ProviderSchema` validates the optional `referral` field on provider constants:

- `url` is the HTTPS referral URL.
- `userBenefitKey` is a key in the English UI messages or `null`.
- `termsUrl` is the required HTTPS URL for the program terms.

---

## How to self-host a feed

A fork or self-hoster that wants full control over the catalog can publish their own
feed without touching client code. Any static host that sets response headers per path
can serve it.

1. Build a JSON catalog that satisfies `RadarFeedSchema`
   (`src/lib/radar/feedSchema.ts`) with `schemaVersion: 2`. Give each new snapshot a
   higher `version` than the one before. See [Version floor](#version-floor).
2. Sign the exact file bytes with an Ed25519 key pair. Serve the file at
   `GET /v1/catalog/latest` with the base64 signature in the
   `x-omniroute-feed-signature` response header. Publish the file and its signature
   together, because OmniRoute rejects a body that does not match its signature. Set
   `x-omniroute-feed-tier` to `community` as well. Without that header, OmniRoute uses
   the `tier` field of the signed body. OmniRoute sends `x-omniroute-radar-schema: 2`
   with the catalog request, and a static host can ignore it.
3. Set `RADAR_FEED_URL` to the new base URL and `RADAR_FEED_PUBKEY` to the matching
   public key (base64-DER SPKI or PEM) — see the
   [env var reference](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting).
4. With the Radar screens enabled, opt in via `POST /api/radar/settings` (`{ optIn: true }`).

No other code changes are required — `verifyFeedBytes()` picks up the override
automatically (`getFeedPublicKeys()` in `src/lib/radar/pinnedKeys.ts`), and version
comparison, schema validation, and the merge rules apply identically to a self-hosted
feed.

Referral links (see [Referral links (free credits)](#referral-links-free-credits)
above) are a separate, optional artifact: a fork that only serves `/v1/catalog/latest`
still works fully — `syncRadarReferrals()` degrades to `{ status: "error" }` on a `404`
from `/v1/referrals/latest` and the cache simply stays empty, so
`GET /api/radar/referrals` keeps returning `{ fixed: [], campaigns: [], tier: null }`
instead of failing the rest of the page. To also offer referral links, serve
`GET /v1/referrals/latest` satisfying `RadarReferralsFeedSchema`
(`src/lib/radar/referralsFeedSchema.ts`) and sign it with the same Ed25519 key pair as
the catalog feed.

Promotions use the optional `GET /v1/promotions/latest` artifact. Serve the shape
accepted by `parseRadarPromotionsFeed()` in `src/lib/radar/promotionsSchema.ts`.
Set the `x-omniroute-feed-tier` response header to `live` and sign the exact bytes
with the same key.

Intel is optional in the same way. A self-hoster can serve `GET /v1/intel/latest` using
`RadarIntelFeedSchema` (`src/lib/radar/intelFeedSchema.ts`) and sign the exact bytes with
the shared Ed25519 key. A `404` from this endpoint clears the local Intel cache.

---

## Related docs

- [`docs/security/ERROR_SANITIZATION.md`](../security/ERROR_SANITIZATION.md) — the
  error-response pattern the `/api/radar/*` routes follow.
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting)
  — `RADAR_FEED_URL` / `RADAR_FEED_PUBKEY` reference.

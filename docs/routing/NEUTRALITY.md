---
title: "Routing neutrality"
version: 3.8.56
lastUpdated: 2026-12-11
---

# Routing neutrality

> **Draft.** This page is under maintainer review and is not final.

This page covers OmniRoute Community Edition at `release/v3.8.56`. Each statement names the file that implements it.

## What sponsorship changes

OmniRoute's sponsors are Kimi (Moonshot AI) and Cheaper Inference. Sponsorship changes what the dashboard shows. It gives a sponsor no extra score, rank or default in routing.

- Provider grids pin sponsors first in both editions, and the placement is paid sponsorship. The Community Edition pins Kimi first and Cheaper Inference second, with a brand accent and an "Open Source Friend" highlight (`src/app/(dashboard)/dashboard/providers/featuredProviders.ts`). The Enterprise edition pins Cheaper Inference first under a "Sponsored" label. Cheaper Inference is run by the same team that maintains OmniRoute.
- The home page shows a banner for each sponsor. Dismissing a banner hides it in that browser (`src/app/(dashboard)/dashboard/CheaperInferenceSponsorBanner.tsx`, `src/app/(dashboard)/dashboard/KimiSponsorBanner.tsx`).
- Links to sponsor sites carry a campaign or affiliate parameter. Cheaper Inference links use `utm_source=omniroute` (`src/shared/constants/providers/apikey/gateways.ts`), and Kimi links use `aff=omniroute` (`src/shared/constants/providers/apikey/regional.ts`).
- The Combos page has a Kimi Coding preset card. It creates a combo only when you click it (`src/app/(dashboard)/dashboard/combos/KimiComboPresetCard.tsx`).

## What sponsorship does not change

- Auto-Combo scoring weighs attributes of each candidate, such as quota, health, cost, latency, task fit and stability (`DEFAULT_WEIGHTS` in `open-sse/services/autoCombo/scoring.ts`). It has no sponsor term.
- Tier classification reads provider names from `open-sse/services/tierDefaults.json`. No sponsor is listed there.
- Only dashboard files import the featured-provider module. No routing, fallback or scoring code imports it.
- Cheaper Inference is an API-key provider (`authType: "apikey"` in `open-sse/config/providers/registry/cheaperinference/index.ts`). It is not a keyless provider, and no seeded combo or alias points to it. It takes part in routing only after you add a key.
- When Cheaper Inference and an existing provider offer the same bare image model id, the existing provider keeps it. Bare `nano-banana-pro` and `nano-banana-2` stay with Adobe Firefly, and the Cheaper Inference versions need the `cheaperinference/` prefix (`open-sse/config/providers/registry/cheaperinference/imageModels.ts`).

## Provider-specific behavior

- Endpoint URLs, request formats, media transport and model discovery differ per provider, so each provider has its own adapter.
- A model id without a `provider/` prefix goes to the model's own vendor where OmniRoute can tell. Fixed rules in `resolveModelByProviderInference` (`open-sse/services/model.ts`) name only Codex, OpenAI, OpenCode Zen, Claude Code, Anthropic and Gemini. No rule names a sponsor, and tests in the neutrality suite fail if one does (`tests/unit/services/neutrality/bare-model-inference-allowlist.test.ts`, `tests/unit/services/neutrality/bare-claude-maker-preference.test.ts`).
  - An id in OpenAI's catalog, such as `gpt-5.5`, goes to OpenAI even when you have no OpenAI connection. The exception is Codex. With a Codex connection active, Codex CLI's default models, such as `gpt-5.5`, go to Codex even when OpenAI is also connected, and other ids both catalogs share go to Codex when OpenAI is not connected.
  - Claude Code gets bare `claude-*` ids only when you turn on the "Claude Code default" toggle on the Claude Code provider page. It is off by default.
  - Claude Code's hyphenated ids, such as `claude-sonnet-4-6`, also match the dotted form other catalogs use (`claude-sonnet-4.6`). If one active provider serves the dotted form, it gets the request. If several do and Anthropic is one of them, Anthropic gets it. Otherwise the id is ambiguous and needs a prefix.
  - When no rule applies, the first active provider in catalog order serves the id: the order of OmniRoute's built-in model catalog, then providers whose synced model list has the id. The other active providers that serve it become failover targets. With several candidates and none active, the request fails as ambiguous.
  - A `provider/model` prefix always wins.
- Only Cheaper Inference gets a default thinking configuration today. When a request translated into Claude format goes to Cheaper Inference and makes no reasoning choice (no `reasoning_effort`, `thinking` or output effort, and no forced tool choice), OmniRoute adds thinking from the model's default reasoning effort and raises `max_tokens` to fit the thinking budget. With a catalog default of `high`, a request sent with a 4k `max_tokens` leaves with the model's full output cap, such as 64k, on the Cheaper Inference route only. Other providers that receive Claude-format requests get no such default, and a request that sets reasoning, including `reasoning_effort: "none"`, is sent as written (`canDefaultCheaperInferenceThinking` in `open-sse/handlers/chatCore/upstreamBody.ts`). This is an exception to the rule on this page. It will change to one rule for every provider that receives Claude-format requests, or be removed.
- A Cheaper Inference `429` with code `payload_upload_quota` goes back to the client with no cooldown and no fallback. The code reports upload admission for that request, not the health of the account (`src/sse/services/ciPayloadQuotaFailure.ts`).
- PDF and file inputs are not sent to Cheaper Inference when the model's file support is unknown (`open-sse/services/combo/mediaCompatibility.ts`).

## Cost ranking

- The cost factor uses prices stored in the repository. The Cheaper Inference tables state their source and capture date in a comment (`src/shared/constants/pricing/inference-hosts.ts`).
- Stored prices update automatically only when you set `PRICING_SYNC_ENABLED=true` (`src/lib/pricingSync.ts`).
- Stored prices can be out of date, and capture dates differ between providers.
- OmniRoute compares only the providers you connected. Routing inside the Cheaper Inference marketplace happens in that service, outside OmniRoute.

## Data that leaves a local install

- Prompts and responses go to the upstream provider chosen for each request.
- Three read-only requests, with no request body, are on by default:
  - The update check queries npm, GitHub, Docker Hub and GHCR. `OMNIROUTE_NO_UPDATE_NOTIFIER` turns it off (`src/lib/system/versionCheck.ts`).
  - The Arena leaderboard sync. `ARENA_ELO_SYNC_ENABLED=false` turns it off (`src/lib/arenaEloSync.ts`).
  - The OpenRouter provider statistics fetch. `OPENROUTER_PROVIDER_STATS_ENABLED=false` turns it off (`src/lib/catalog/openrouterProviderStats.ts`).
- The dashboard reads public announcements and the changelog from GitHub (`src/shared/utils/releaseNotes.ts`).
- Radar feed sync, models.dev sync, pricing sync and cloud sync are opt-in. Cloud sync also needs `CLOUD_URL` (`src/lib/cloudSync.ts`).
- Once you opt in to Radar, OmniRoute downloads signed feeds, and the feed service sees your IP address. If you unlock Radar with a GitHub star, OmniRoute sends your GitHub token once to verify the star, then a pass with your GitHub user ID and login on each sync. Voting on a promotion sends a random installation ID. See [Radar](../frameworks/RADAR.md).
- The Community Edition ships no analytics SDK.
- Credentials are encrypted at rest with AES-256-GCM when `STORAGE_ENCRYPTION_KEY` is set (`src/lib/db/encryption.ts`). The CLI, the start scripts, the Docker image and the desktop app generate the key on first run. Without it, credentials are stored in plaintext.

## Managed service

On OmniRoute Cloud, Cheaper Inference is added only if you connect it in the portal. The managed service then adds it as a provider with a key it manages, and re-checks that key so a parked connection works again once the key does. This is part of the managed service, not routing: once added, Cheaper Inference follows the same routing rules as every other provider.

Keyless providers start off on every Enterprise install for privacy. Turn on the ones you want.

## How this is enforced

The neutrality regression suite in `tests/unit/services/neutrality/` runs with the unit tests on every pull request. Each test pairs a sponsor provider id with a peer that differs only in its id. A test fails if the sponsor gets a different score, rank, combo order, tier default, auto-pool membership, fallback decision or lockout. The provider-specific behavior listed above is allowlisted by file, so new sponsor-specific code in routing fails the suite until it is listed and reviewed. A canary test checks that the suite catches an injected sponsor bonus.

> **TODO (maintainers):** decide whether changes to routing and pricing code also need a named reviewer.

## License

OmniRoute is MIT-licensed (`LICENSE`).

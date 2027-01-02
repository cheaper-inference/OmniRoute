import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import ts from "typescript";
import { settleConnectionFollowUpsAfterEachTest } from "../helpers/connectionFollowUps.ts";

settleConnectionFollowUpsAfterEachTest();

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

type InventoryKind = "connection" | "credential" | "executor";
type BypassClass = "A" | "B" | "C";

const EXPECTED: Record<InventoryKind, Record<string, number>> = {
  credential: {
    // v3.8.51 #12867 (d6f315018): the two credential-resolution sites that used to
    // live in chatCore.ts (codex 429 and antigravity 422 account rotation) were
    // extracted into the provider execution pipeline. chatCore.ts now only hands
    // `getProviderCredentials` across the seam as a dependency (a reference, not a
    // call), so the two sites are inventoried at their new home — see the
    // property-access branch in countCalls().
    // #14213 (8bf6b60a) re-added one direct call: the opt-in FLUSH_EMPTY_RETRY path picks
    // the next credential for a bounded empty-turn retry. The retry dispatches through
    // executeProviderRequest(), whose assertManagedLeaseFence(attemptConnectionId) rejects a
    // connection other than the leased one — so it is fenced centrally (class A).
    // #14914 moved that loop (and its credential rollback) into
    // chatCore/emptyTurnRetryLoop.ts; the response-path split (chatCore.ts split into
    // response-path leaves) then moved the call site into streamingTail.ts, which now
    // passes `getProviderCredentials` in as a dependency (a reference, not a call) to
    // emptyTurnRetryLoop.ts — still dispatched through executeProviderRequest(), still
    // fenced centrally (class A).
    "open-sse/handlers/chatCore/emptyTurnRetryLoop.ts": 1,
    // #18425: the codex 429 rotation now prefers the injected quota-preflight selector
    // (`connection.getProviderCredentialsWithQuotaPreflight`) and falls back to the plain
    // `connection.getProviderCredentials` when the leg does not wire it — two call
    // expressions for the same rotation site, 2->3. Same gate as before
    // (`policy.allowAccountRotation`, derived from !managedLease), so still class B.
    "open-sse/handlers/chatCore/providerExecutionPipeline.ts": 3,
    "open-sse/services/imageCombo.ts": 1,
    // #15279: the jev combo strategy reads the scoped `typesafe` credential for its
    // opt-in System One choice call (COMBO_JEV_STRATEGY_ENABLED). The call never
    // dispatches chat; the chosen targets still go through the normal path (class B).
    "open-sse/services/combo/jevAsk.ts": 1,
    // Unified decision routing: the `decision` auto-router reads the key of the decider's
    // referenced connection (or the scoped `typesafe` one) inside the API key allowlist,
    // only behind COMBO_DECISION_ROUTER_ENABLED. The call never dispatches chat; the chosen
    // model still goes through the normal path (class B, same as jevAsk).
    "open-sse/services/decision/credentials.ts": 1,
    // GHSA-3w2r: keyless providers (local zero-config defaults, keyless
    // remotes) look up an in-scope connection for a connection-scoped API key
    // before running (chat's #9057 rule) — one extra scoped lookup per site.
    "open-sse/services/speechCombo.ts": 2,
    "open-sse/services/videoCombo.ts": 2,
    // #15279: the combo test summary only checks whether a TypeSafe key exists so it
    // can say "Jev is not configured"; no request is made with it (class B).
    "src/app/api/combos/test/route.ts": 1,
    "src/app/api/compression/compare/verify/route.ts": 1,
    // Two sites: the bound-session re-read that keeps a resumed turn on its own
    // account, and the fresh selection loop that skips saturated accounts.
    "src/app/api/internal/codex-responses-ws/route.ts": 2,
    // PR #11390: rerank listing endpoint probes configured credentials so the
    // dashboard rerank selector only offers providers that can actually serve.
    "src/app/api/memory/rerank-providers/route.ts": 1,
    "src/app/api/search/providers/route.ts": 3,
    "src/app/api/v1/_shared/elevenLabsProxy.ts": 1,
    "src/app/api/v1/_shared/fishAudioProxy.ts": 1,
    // #13987: System One decisions (/v1/systemone), same
    // scoped quota-preflight credential lookup as /v1/classify (class B).
    "src/app/api/v1/_shared/systemOneRoute.ts": 1,
    // #18838 (salvage): native OpenAI Decisions (/v1/decisions), the same scoped
    // quota-preflight lookup as /v1/systemone, handed to the decision credential resolver
    // inside the key's connection scope; it posts a typed decision, never chat (class B).
    "src/app/api/v1/_shared/decisionsRoute.ts": 1,
    // GHSA-3w2r: keyless providers (local zero-config defaults, keyless
    // remotes) look up an in-scope connection for a connection-scoped API key
    // before running (chat's #9057 rule) — one extra scoped lookup per site.
    "src/app/api/v1/audio/speech/route.ts": 2,
    "src/app/api/v1/_shared/videoModelResolution.ts": 1,
    "src/app/api/v1/audio/transcriptions/route.ts": 3,
    // Codex STT fallback stays on the transcription route's API-key connection scope.
    "src/app/api/v1/audio/transcriptions/codexAccounts.ts": 1,
    "src/app/api/v1/audio/translations/route.ts": 2,
    "src/app/api/v1/classify/route.ts": 1,
    // v3.8.51 #11754: the second resolveImageRouteModel() call (a duplicate
    // of the retirement-check one hoisted before enforceApiKeyPolicy) was
    // removed as dead redundant code, 6->5. #12653 added combo target
    // resolution with the same shape as imageCombo, 5->6.
    // #15513: added Antigravity/Gemini image edits support branch, 6->7.
    // #14269: SYNTX.ai image edits branch, same quota-preflight credential lookup
    // shape as the sibling provider branches, 7->8.
    // #14619 extracted Firefly's credential lookup into adobeFireflyEdit.ts;
    // the same class-B site moves with it, 8->7 here and 0->1 in the helper.
    // #21031: the built-in OpenAI edit uses the same scoped quota-preflight selector (class B).
    "src/app/api/v1/images/edits/openAIEdit.ts": 1,
    // The built-in OpenRouter edit selects its account through the preflight helper that the
    // LunaRoute and Leonardo edits already use: same key scope, one lookup less (class B).
    // #22529 extracts an existing scoped quota-preflight lookup into the shared helper.
    // Its class-B inventory is unchanged: one site moves from the route (6->5) to the helper (0->1).
    "src/app/api/v1/images/edits/editRequestHelpers.ts": 1,
    "src/app/api/v1/images/edits/route.ts": 5,
    // #18577: Rosebud selection has its own lookup, limited to the accounts whose catalog supports
    // the model and to any pinned retry account. Same quota-preflight lookup (class B).
    "src/app/api/v1/images/generations/route.ts": 4,
    "src/app/api/v1/images/upscale/route.ts": 1,
    "src/app/api/v1/messages/count_tokens/route.ts": 1,
    "src/app/api/v1/moderations/route.ts": 1,
    // GHSA-3w2r: the local-override lookup now reuses the shared
    // resolveLocalOverrideCredentials (_shared/videoModelResolution.ts), 2->1.
    "src/app/api/v1/music/generations/route.ts": 1,
    "src/app/api/v1/ocr/route.ts": 1,
    "src/app/api/v1/providers/[provider]/embeddings/route.ts": 1,
    "src/app/api/v1/providers/[provider]/images/generations/route.ts": 1,
    "src/app/api/v1/rerank/route.ts": 2,
    "src/app/api/v1/search/route.ts": 2,
    "src/app/api/v1/segment/route.ts": 1,
    "src/app/api/v1/session-leases/route.ts": 1,
    "src/app/api/v1/videos/generations/route.ts": 2,
    // #13788: Codex native web search (/v1/alpha/search) — same quota-preflight credential
    // lookup as web/fetch (class B).
    "src/app/api/v1/alpha/search/route.ts": 1,
    "src/app/api/v1/web/fetch/route.ts": 1,
    // #15703: Firecrawl Map endpoint, same quota-preflight credential lookup as web/fetch (class B).
    "src/app/api/v1/web/map/route.ts": 1,
    // #11088/#11271: third site is the synced local-endpoint route — it resolves
    // credentials through getProviderCredentials with the connection allowlist
    // from resolveLocalSyncedEndpointRoute, and handles allRateLimited, so it is
    // fenced the same way as the two pre-existing sites.
    // #15761: local embeddings resolve credentials through the serving-connection allowlist
    // (getProviderCredentials(provider, null, servingIds)) — one more site (3 -> 4).
    // GHSA-3w2r: keyless providers (local zero-config defaults, keyless
    // remotes) look up an in-scope connection for a connection-scoped API key
    // before running (chat's #9057 rule) — one extra scoped lookup per site.
    "src/lib/embeddings/service.ts": 5,
    // Fal inference uses the scoped quota-preflight resolver; existing-job reads
    // cannot dispatch. Ownership, connection limits and later-message budgets are route-tested.
    "src/lib/fal/runtime.ts": 1,
    "src/lib/images/adobeFireflyEdit.ts": 1,
    // Direct H3 batches select one account through the image quota preflight
    // within the caller's connection scope. No independent chat dispatch (class B).
    "src/lib/images/minimaxH3Route.ts": 1,
    // PR #21478: the built-in embedding providers and the #11390 derived-provider
    // fallback now share one read-only key presence probe, hasEmbeddingProviderCredentials,
    // used to decide whether a provider may appear in the memory embedding-source dropdown, 2->1.
    "src/lib/memory/embedding/index.ts": 1,
    "src/lib/search/executeWebSearch.ts": 2,
    "src/lib/skills/webFetchExecution.ts": 1,
    "src/sse/handlers/chat.ts": 1,
    // The chat dispatch credential selection moved out of chat.ts into this helper (model
    // availability evidence, opt-in): same class-A site, same allowlist and quota preflight.
    "src/sse/handlers/chatCredentialSelection.ts": 1,
    // #23360: the fifth site chooses again when another request takes the last slot of the account
    // the strategy chose. It keeps the caller's allowlist and lease options, so the lease policy
    // and the claim run on the new account. Under a lease the first choice records nothing (class A).
    "src/sse/services/auth.ts": 5,
    "src/sse/services/imageCredentialRetry.ts": 1,
  },
  executor: {
    // The three executor.execute() sites that used to sit in chatCore.ts moved
    // with the decomposition: two into the wire-send leaf and one into the
    // streaming leg (same sites, new homes).
    "open-sse/handlers/chatCore/executeProviderRequest.ts": 2,
    "open-sse/handlers/chatCore/streamingResponse.ts": 1,
    // The dispatch and its one resend after a 400/422, like the 400 recoveries inside
    // BaseExecutor.execute(): same connection, same dispatch, fenced by the caller.
    "open-sse/handlers/chatCore/effortFallback.ts": 2,
    "open-sse/handlers/chatCore/cliproxyModelMapping.ts": 1,
    "open-sse/handlers/chatCore/cliproxyapiCredentials.ts": 1,
    // Per-connection model mapping wrapper: one execute() delegate, same shape as the
    // CLIProxyAPI mapping wrapper above; the wrapped dispatch is fenced by the caller.
    "open-sse/services/connectionModelMapping.ts": 1,
    // v3.8.51 #11754: the legacy common ChatGPT Web's synthetic
    // image-edit-continuation ChatGptWebExecutor.execute() call (the sole
    // executor.execute() site in this file) was removed with the provider;
    // no executor site remains here. The clean-room restoration delegates
    // through its adapter and does not reintroduce this bypass call site.
    // Gemini Web's own image handler+file (open-sse/handlers/imageGeneration/providers/geminiWeb.ts)
    // was already retired by #11708 (its .execute() site removed then too).
    "open-sse/handlers/videoGeneration.ts": 1,
    "open-sse/services/compression/eval/executorModelClient.ts": 1,
    "src/lib/compression/judgeModelClient.ts": 1,
    "src/lib/services/quotaAutoPing.ts": 1,
  },
  connection: {
    // The read-only auto-candidate inspector no longer re-resolves connections one by one
    // (getProviderConnectionById, 1->0): it reads one narrow, credential-free state projection
    // (id, rate_limited_until, test_status) through getRawProviderConnections for the whole
    // request. Transparency only, no credential selection and no dispatch.
    // Two of the three connection re-resolution sites moved into the streaming
    // leg with the decomposition (same sites, new home).
    "open-sse/handlers/chatCore.ts": 1,
    "open-sse/handlers/chatCore/streamingResponse.ts": 2,
    "open-sse/handlers/cursorCliProxy.ts": 1,
    "open-sse/services/alibabaFreeTier.ts": 1,
    "open-sse/services/alibabaFreeTierQuotaFetcher.ts": 1,
    // Family cooldown persist looks the row up to write PSD, not dispatch. #20481 adds
    // clearAntigravityFamilyCooldown, which reads the row to drop one saved family deadline
    // after a passing quota probe: a PSD state write as well, no dispatch. Both lookups
    // moved here from antigravityFamilyCooldown.ts when the PSD helpers were split out
    // (#23927); class C, same as before the move.
    "open-sse/services/antigravityFamilyPsd.ts": 2,
    // The quota fetcher re-reads the connection row before writing back a rotated
    // token (the same shape as the family-cooldown persist above). It never picks a
    // connection for dispatch: the caller names the connection it already holds.
    "open-sse/services/sensenovaQuotaFetcher.ts": 1,
    // #12864: on the first REQUEST_REJECTED refusal seen by this process the
    // streak seeder reads the row's lastErrorType/lastErrorAt so a crash loop
    // cannot reset the backoff count on every boot — a state read, not dispatch.
    "open-sse/handlers/chatCore/requestRejectedFailure.ts": 1,
    // #14958: after a successful search the proxy re-reads the connection row it
    // just used so clearAccountError() can wipe a stale lastError/testStatus — a
    // post-dispatch state read, not connection selection, so it stays class C.
    "open-sse/handlers/search/searchProxy.ts": 1,
    // The deep research tool reads one connection by id to take its cookie and
    // check its cooldown. The caller names the connection; this is not selection.
    "open-sse/mcp-server/tools/perplexityResearch.ts": 1,
    // v3.8.50 back-merge additions (f95b03d7): combo routing infra and the
    // volcengine-plan binding/auto-sync services query connections the same
    // way as their classified siblings.
    // v3.8.51 #12746 (6b587d004) split executeTarget out of combo.ts; the
    // persisted-cooldown gate's connection read (readConnectionForCooldownGate)
    // moved into open-sse/services/providerConnectionPool.ts (#21499), so this is
    // the same site, renamed.
    "open-sse/services/providerConnectionPool.ts": 1,
    // #15927: providerWildcard.ts no longer queries connections itself — the Alibaba
    // free-tier drained-model filter now reads through getCachedProviderPoolConnections()
    // (open-sse/services/providerConnectionPool.ts), which goes through the shared
    // getCachedProviderConnections() read cache (its getProviderConnections site is the one
    // already inventoried under src/lib/db/readCache.ts). Read-only state lookup, no dispatch, 1->0.
    // The second read checks whether the stored login rotated again after a cached rotation.
    // It reads the connection the caller already holds: no selection and no dispatch.
    "open-sse/services/tokenRefresh.ts": 2,
    // Read-only adoption for the already-selected connection; it never selects an account.
    "open-sse/services/tokenRefresh/passiveCodex.ts": 1,
    // #15138: per-account test message config/send — reads the row for its stored test model
    // and active flag; dispatch goes through runSingleModelTest, which refuses managed-lease
    // connections itself (class C).
    "src/app/api/providers/[id]/test-message/route.ts": 3,
    // Fal management reads its pinned account only for catalog/schema discovery (class C).
    "src/app/api/providers/[id]/fal/route.ts": 1,
    "src/lib/providers/volcPlanAutoSyncBackfill.ts": 1,
    "src/lib/providers/volcenginePlanBinding.ts": 1,
    "src/app/(dashboard)/dashboard/tools/agent-bridge/page.tsx": 1,
    "src/app/api/cloud/auth/route.ts": 1,
    "src/app/api/cloud/credentials/update/route.ts": 1,
    // #16747: combo import reads the connection rows only for their provider names, to warn
    // about combos whose provider has no connection; no selection or dispatch (class C).
    "src/app/api/combos/import/route.ts": 1,
    // #22103: the combo list reads the active rows and all rows only for their provider and
    // testStatus, to leave seats with no route out of the minimum computed context length;
    // no selection or dispatch (class C).
    "src/app/api/combos/route.ts": 2,
    "src/app/api/models/route.ts": 1,
    // #13487 (61198da9e): Test-all reads the provider's rows once only to reject
    // with 409 when every connection is disabled — a state read behind the
    // management route; the per-model probes it dispatches still go through the
    // fenced chat pipeline, so it never selects a connection itself (class C).
    "src/app/api/models/test-all/route.ts": 1,
    // The health payload reads every row for its counts; `?provider=<id>` reads the active rows
    // of one provider for a pool summary (counts only). Both are monitoring reads behind
    // management auth, never connection selection or dispatch (class C).
    "src/app/api/monitoring/health/route.ts": 2,
    "src/app/api/oauth/[provider]/[action]/route.ts": 4,
    // Microsoft 365 sign-in: behind the OAuth route's management guard, the authorize step reads
    // the rows only to confirm a reconnect target exists; no selection or dispatch (class C).
    "src/app/api/oauth/[provider]/[action]/m365Auth.ts": 1,
    // #15201: the ChatGPT sign-in session route reads the target connection row twice
    // (existing-registration check on start, and again on completion) behind management
    // auth — state reads, never connection selection or dispatch (class C).
    "src/app/api/oauth/chatgpt/session/route.ts": 2,
    "src/app/api/oauth/codex/import/route.ts": 1,
    "src/app/api/oauth/kiro/api-key/route.ts": 1,
    "src/app/api/oauth/kiro/auto-import/route.ts": 2,
    "src/app/api/oauth/kiro/import/route.ts": 1,
    "src/app/api/oauth/kiro/social-exchange/route.ts": 1,
    // Mistral Vibe local ~/.vibe/.env auto-import reads mistral-vibe connections behind
    // management auth only to deduplicate update-vs-create during import; no dispatch (class C).
    "src/app/api/oauth/mistral-vibe/auto-import/route.ts": 1,
    "src/app/api/playground/simulate-route/route.ts": 1,
    "src/app/api/provider-nodes/[id]/route.ts": 1,
    "src/app/api/providers/[id]/chatgpt-web-codex-doctor/route.ts": 1,
    // #25132: a manual Cursor renewal counts the Cursor connections, because a single one keeps
    // following the login on this host. The list is only counted: no selection or dispatch (class C).
    "src/app/api/providers/[id]/refresh-cursor/route.ts": 1,
    "src/app/api/providers/[id]/refresh-token/route.ts": 1,
    // #15130 / #21499: the connection test re-reads the row uncached before/during/after
    // the probe so an operator disable, ban, or active exclusive lease is honored — state
    // re-reads of the connection under test, never a connection selection (class C).
    // #23119: one more re-read decides whether a deferred Kimi probe may switch on a
    // never-tested connection, the same row under test.
    "src/app/api/providers/[id]/test/route.ts": 4,
    "src/app/api/providers/bulk/route.ts": 1,
    "src/app/api/providers/client/route.ts": 1,
    "src/app/api/providers/free-onboarding/route.ts": 2,
    "src/app/api/providers/import/route.ts": 1,
    // Base drift (already present before #11754 boarded, from earlier-merged
    // #11698/#11720 retirement PRs): a third getProviderConnections-family
    // call site landed here without a golden-inventory update at the time.
    // +1: bulk PATCH reads the row to carry the operator-disable marker in
    // providerSpecificData next to isActive — a state read, not dispatch.
    // +1: creating a key on a compatible node reads its sibling rows to copy the
    // node's "Quota check" preset — a state read, not dispatch (class C).
    "src/app/api/providers/route.ts": 5,
    // Bulk model sync lists the active connections of the selected providers to run the
    // existing per-connection import on each — a state read, not dispatch (class C).
    "src/app/api/providers/sync-models/route.ts": 1,
    "src/app/api/providers/test-batch/route.ts": 2,
    "src/app/api/rate-limits/route.ts": 1,
    "src/app/api/services/dario/admin/import-from-omniroute/route.ts": 2,
    // 7a921299 (configurable semantic-cache embeddings): the provider picker reads the connection rows once.
    "src/app/api/settings/cache-config/embeddingOptions.ts": 1,
    "src/app/api/settings/export-json/route.ts": 1,
    "src/app/api/settings/qdrant/embedding-models/route.ts": 1,
    "src/app/api/settings/route.ts": 1,
    // 18666 (token bulk refresh wave): the POST /api/token-health refresh-all
    // endpoint reads the active OAuth connection rows once to build the wave
    // (exclusions + per-connection ids). Read-only lookup behind
    // requireManagementAuth; it never selects a connection to serve a
    // request, so it stays class C.
    "src/app/api/token-health/route.ts": 2,
    "src/app/api/translator/send/route.ts": 1,
    "src/app/api/translator/translate/route.ts": 1,
    "src/app/api/usage/call-logs/route.ts": 1,
    // The reset-credit endpoint reads the requested connection to route the operation.
    // It applies management auth and checks the auxiliary lease before App Server list
    // or redeem. The other handlers enforce their own lease checks. The lookup never
    // selects a connection for inference (class C).
    "src/app/api/usage/codex-reset-credit/route.ts": 1,
    // #15201: connection-local usage summary looks the row up by id behind management
    // auth to bound the result to a real ChatGPT connection — a state read (class C).
    "src/app/api/usage/local-summary/route.ts": 1,
    "src/app/api/usage/quota/route.ts": 1,
    "src/app/api/usage/utilization/route.ts": 1,
    "src/app/api/v1beta/models/route.ts": 1,
    "src/instrumentation-node.ts": 1,
    "src/lib/a2a/skills/providerDiscovery.ts": 1,
    "src/lib/chaos/chaosExecutor.ts": 1,
    // #17999: CLIProxyAPI management compat (/v0/management/api-call) re-resolves the
    // connection named by auth_index and sends the allowlisted usage request with its
    // stored OAuth token, so it is a direct dispatch site (class B) and carries the
    // exclusive-lease auxiliary fence (see auxiliaryIsolationSources below).
    "src/lib/cliproxyCompat/managementApi.ts": 1,
    "src/lib/cloudAgent/api.ts": 1,
    "src/lib/cloudSync.ts": 1,
    "src/lib/combos/builderOptions.ts": 1,
    "src/lib/copilot/tools.ts": 1,
    // #16190: the retest of gateway-disabled connections loads the inactive rows once per
    // sweep and re-reads a row by id after its test to see whether it was switched back on.
    // State reads only: the retest dispatches through testSingleConnection, which defers
    // while an exclusive lease is active, so it never selects a connection itself (class C).
    "src/lib/credentialHealth/autoDisabledRevalidation.ts": 2,
    "src/lib/credentialHealth/scheduler.ts": 1,
    // Base drift (already present before #11754 boarded, from earlier-merged
    // #11698/#11720 retirement PRs' combined getProviderConnectionById
    // fallback in the three write-path functions): not introduced by this PR.
    // #15485: the priority-0 move-to-top edit re-reads the row by id after reorderConnections (3 -> 4).
    // #18347: after an owner-fenced Codex update, re-read the durable row instead of returning
    // the pre-write snapshot. State lookup only; it does not select or dispatch (class C).
    // The response-freshness check now uses a synchronous, single-row lookup by
    // dispatched ID. No getProviderConnectionById call, selection, or dispatch.
    // T10: cached-reader loader registrations in providers.ts add two
    // inventoried call sites (getProviderConnections/getProviderConnectionById
    // wrappers); readCache's own sites moved behind registered loaders.
    "src/lib/db/providers.ts": 7,
    // #16472: guarded session-affinity eviction resolves the failed connection's shared
    // account identity before a compare-and-delete on the optional Redis store. Read-only
    // identity lookup; it never selects a connection or dispatches (class C).
    "src/lib/db/sessionAffinity/requestEviction.ts": 1,
    // Local embedding providers: reads the active rows only to build the allowlist of
    // connections whose default model does not conflict with the requested one; the
    // connection itself is still selected by getProviderCredentials (class C).
    "src/lib/embeddings/service.ts": 1,
    // Read-only validation of a pinned Fal row. New inference still goes through
    // the credential resolver above; existing receipts never choose another account (class C).
    "src/lib/fal/runtime.ts": 1,
    "src/lib/freeProviderRankings.ts": 1,
    "src/lib/guardrails/visionBridgeCredentials.ts": 2,
    "src/lib/kimi/tokenRefresh.ts": 1,
    // Test&Add re-reads selected credentials behind the canonical auxiliary lease
    // guard. Class B: FREE lease-capable connections remain usable; ACTIVE leases
    // block the fresh lookup and every physical dispatch (behavioral runner/service tests).
    "src/lib/modelValidation/runner.ts": 1,
    // The health autopilot re-reads one row by id when a write reports nothing, to tell
    // a refused write from a deleted connection. State lookup after the caller named
    // the connection; it neither selects nor dispatches (class C).
    "src/lib/monitoring/providerHealthAutopilot.ts": 2,
    "src/lib/monitoring/providerHealthMatrix.ts": 1,
    "src/lib/oauth/connectionPersistence.ts": 1,
    "src/lib/oauth/services/persistCursorConnection.ts": 1,
    "src/lib/oauth/utils/agyAuthImport.ts": 1,
    "src/lib/oauth/utils/claudeAuthImport.ts": 1,
    "src/lib/oauth/utils/codexAuthImport.ts": 1,
    "src/lib/providerModels/managedModelImport.ts": 1,
    "src/lib/providers/codexConnectionDefaults.ts": 1,
    // Embeddings and rerank that a connection's own server does not serve: reads the active
    // rows only to build the allowlist of the next try; the connection itself is still
    // selected by the credential resolver (class C).
    "src/lib/providers/ownServerFallback.ts": 1,
    // Volcano Ark plan connect flow (commit d732cf615): both are connection *persistence*
    // sites, not dispatch. volcenginePlanBinding looks the plan connection up by name to
    // decide update-vs-create during connect (same shape as oauth/connectionPersistence);
    // volcPlanAutoSyncBackfill is a one-shot boot backfill that patches a providerSpecificData
    // flag and issues no upstream call. Neither selects a connection to serve a request, so
    // both stay class C (see CLASSIFICATION below).
    "src/lib/providers/volcPlanAutoSyncBackfill.ts": 1,
    "src/lib/providers/volcenginePlanBinding.ts": 1,
    "src/lib/proxyEgress.ts": 1,
    "src/lib/quota/connectionRecovery.ts": 2,
    // #23090: Persistent background lifecycle GET/cancel re-reads the exact bound
    // connection_id recorded for an owned response_id; it never selects across accounts
    // or runs inference fallback dispatch (class C).
    "src/lib/responses/persistentLifecycle.ts": 1,
    // #18577: reads a Rosebud connection's profile, activation and cached catalog. It selects nothing
    // for dispatch: paid image requests run only on the connection the route's fenced lookup returned,
    // so this is a state read (class C).
    "src/lib/rosebud/provider.ts": 6,
    // #18630: the opt-in reset-credit auto-spend sweep lists the active Codex OAuth
    // connections only to hand each id to spendExpiringResetCredits() in
    // codexResetCredits.ts, whose loadCodexConnection() carries the auxiliary-lease
    // fence (class B there). The listing itself never selects or dispatches (class C).
    "src/lib/services/codexResetCreditAutospend.ts": 1,
    // The daily credit sweep rechecks the auxiliary lease before any provider call.
    "src/lib/services/dailyCheckIn.ts": 1,
    "src/lib/sync/bundle.ts": 1,
    // #11495: verify-only sweep queries oauth + cookie connections
    // #13874: the health check re-reads the row inside the refresh lane to see whether
    // a Layer 2 refresh already rotated the token before it POSTs a consumed one (2 -> 3).
    // #15891: after a successful refresh, getRefreshRecoveryUpdate() re-reads the row's
    // rateLimitedUntil so it does not clear an active cooldown's diagnostics — a state
    // read, not connection selection or dispatch, class C like its siblings (3 -> 4).
    // #20809: the compare-and-swap guard re-reads the row's stored refresh token right
    // before the refresh write, to skip it when another refresh already rotated the
    // token. A state read, not connection selection or dispatch, class C (4 -> 5).
    "src/lib/tokenHealthCheck.ts": 5,
    "src/lib/tokenHealthCheckCopilot.ts": 1,
    // #25132: the scheduled Cursor renewal counts the connections the same way (class C).
    "src/lib/tokenHealthCheckCursor.ts": 1,
    // Selective provider-account transfer: one read of every connection to build the
    // catalog, the export selection and the import match set. Read-only state, no dispatch.
    "src/lib/transfer/providerTransfer.ts": 1,
    // #14728: Claude sibling of codexResetCredits.ts, same shape —
    // isConnectionUnavailableToAuxiliaryActivity() gates the lookup, so an ACTIVE
    // exclusive lease defers list/redeem (409 exclusive_lease_active).
    "src/lib/usage/claudeResetCredits.ts": 1,
    // #22278: re-read the same connection after the authenticated, lease-gated reset
    // operation to check its daemon binding before publishing quota or clearing a local
    // cooldown. This lookup neither selects credentials nor dispatches inference (class C).
    "src/lib/usage/codexAppServerReset.ts": 1,
    "src/lib/usage/codexResetCredits.ts": 1,
    // #17974: the combo health report reads the active connections once to decide which
    // targets still have an eligible, model-advertising account — a read-only monitoring
    // lookup behind the health endpoint, never connection selection or dispatch (class C).
    "src/lib/usage/comboHealth.ts": 1,
    "src/lib/usage/comboScoringInspector.ts": 1,
    // #18864: after a confirmed GLM reset-card redemption (whose caller already passed the
    // auxiliary-lease gate) the row is re-read only to confirm the captured cooldown is
    // unchanged before the compare-and-clear — a state read, never connection selection or
    // dispatch, so class C (same shape as resetCreditCooldownRelease.ts).
    "src/lib/usage/glmResetCardRecovery.ts": 1,
    "src/lib/usage/glmResetCards.ts": 1,
    // Google AI Ultra quota fetcher re-reads the named connection row before persisting
    // a rotated DPoP token; it never picks a connection for dispatch (class C).
    "src/lib/usage/googleAiUltraQuotaFetcher.ts": 1,
    // v3.8.51 #12805 (c042a5188): grok-cli sibling of codexResetCredits.ts, same
    // shape — isConnectionUnavailableToAuxiliaryActivity() gates the lookup, so an
    // ACTIVE exclusive lease defers redemption (409 exclusive_lease_active).
    "src/lib/usage/grokResetCredits.ts": 1,
    // The fifth site re-reads the row after a live usage fetch only to compare the stored API key
    // with the one the fetch used (an edit during the fetch retires the reading). It is a
    // read-back guard, never selection or dispatch, so the class stays the same.
    "src/lib/usage/providerLimits.ts": 5,
    // After clearing recovered Antigravity family locks via mergeConnectionProviderSpecificData,
    // re-reads the row by id only to return the refreshed connection state — a state read-back,
    // never connection selection or dispatch, so class C (same shape as glmResetCardRecovery.ts).
    "src/lib/usage/providerLimits/antigravityFamilyLockRecovery.ts": 1,
    // #4305 port: after a confirmed reset-credit redemption (whose caller already passed
    // the auxiliary-lease gate) the row is re-read only to check its terminal/codex-scope
    // state before lifting the local quota cooldown — a state read, never connection
    // selection or dispatch, so class C.
    "src/lib/usage/resetCreditCooldownRelease.ts": 1,
    "src/lib/usage/resilienceExplain.ts": 1,
    "src/lib/usage/usageStats.ts": 1,
    "src/lib/vncSession/service.ts": 2,
    // #17360 moved the two VS Code tag routes' connection read here (same read-only listing).
    "src/lib/vscode/tagModels.ts": 1,
    "src/lib/warmupScheduler.ts": 1,
    "src/shared/services/codexCatalogRevalidation.ts": 2,
    // #11777: the scheduled model health check lists opted-in connections and fences each
    // one with isConnectionUnavailableToAuxiliaryActivity before probing it.
    "src/shared/services/modelHealthCheckScheduler.ts": 1,
    "src/shared/services/modelSyncScheduler.ts": 1,
    // #21725: after the upstream refused an account, its row is re-read by id only to learn the
    // provider and auth type that the operator's auto-disable setting is scoped by. The caller
    // already names the connection: state read guarding a state write (class C).
    "src/shared/utils/terminalStatus.ts": 1,
    // #15234: Muse session ownership lists the active muse-code OAuth connections only to
    // pick/validate the session's owner account. It selects nothing for dispatch — every
    // attempt still resolves credentials through the class-A path in chat.ts, pinned to that
    // owner's connection id — so this is a state read (class C). Two reads: the claim, and
    // `museSessionIsOwned` deciding whether provider failover may change provider.
    "src/sse/handlers/chat/museOwnership.ts": 2,
    // #23016: the opt-in revokedCredentialFailover guard lists the provider's connections only
    // to find the revoked account's workspace siblings and add them to the selection exclusions.
    // It never picks a connection or dispatches: selection still runs through chat.ts (class C).
    "src/sse/handlers/chat/revokedCredentialFailover.ts": 1,
    // A previous_response_id the local store cannot resolve goes only to connections that store
    // Responses state. The one listing reads the active rows for their `openaiStoreEnabled` flag and
    // returns ids; chat.ts narrows the routing allowlist with them, and a managed request keeps only
    // its leased connection (narrowToStoreEnabledConnections). Selection and dispatch still run
    // through getProviderCredentials and its lease policy, so this is a state read (class C).
    "src/sse/handlers/chat/previousResponsePassthrough.ts": 1,
    "src/sse/handlers/chatHelpers.ts": 1,
    // #22515: right before an explicit-pin probe turns a recovered connection back on,
    // reactivateRecoveredConnection() re-reads that one row by id, so an operator switch-off
    // made while the probe was in flight wins. The caller already names the connection:
    // state read guarding a state write; no selection or dispatch (class C).
    "src/sse/services/explicitInactiveProbe.ts": 1,
    // After quota preflight, Astra rechecks the catalog for the already selected
    // connection. This state read (class C) cannot select or dispatch to a new account.
    "src/sse/services/astraInventory.ts": 1,
    "src/sse/services/auth.ts": 4,
    // #20525: Codex OAuth refresh reads the *already-selected* connection's row
    // before persisting a rotated token, solely to reject an owner mismatch.
    // No credential selection or model dispatch occurs here (class C).
    "src/sse/services/tokenRefresh.ts": 1,
  },
};

const CLASSIFICATION: Record<InventoryKind, Record<string, BypassClass>> = {
  credential: Object.fromEntries(
    Object.keys(EXPECTED.credential).map((file) => [
      file,
      file === "open-sse/handlers/chatCore/emptyTurnRetryLoop.ts" ||
      file === "src/app/api/v1/session-leases/route.ts" ||
      file === "src/sse/handlers/chat.ts" ||
      file === "src/sse/handlers/chatCredentialSelection.ts" ||
      file === "src/sse/services/auth.ts"
        ? "A"
        : "B",
    ])
  ),
  executor: {
    "open-sse/handlers/chatCore/executeProviderRequest.ts": "A",
    "open-sse/handlers/chatCore/streamingResponse.ts": "A",
    "open-sse/handlers/chatCore/effortFallback.ts": "A",
    "open-sse/handlers/chatCore/cliproxyModelMapping.ts": "A",
    "open-sse/handlers/chatCore/cliproxyapiCredentials.ts": "A",
    "open-sse/services/connectionModelMapping.ts": "A",
    "open-sse/handlers/videoGeneration.ts": "B",
    "open-sse/services/compression/eval/executorModelClient.ts": "B",
    "src/lib/compression/judgeModelClient.ts": "B",
    "src/lib/services/quotaAutoPing.ts": "B",
  },
  connection: Object.fromEntries(
    Object.keys(EXPECTED.connection).map((file) => [
      file,
      [
        "open-sse/handlers/chatCore.ts",
        "open-sse/handlers/chatCore/streamingResponse.ts",
        "open-sse/services/alibabaFreeTier.ts",
        "open-sse/services/alibabaFreeTierQuotaFetcher.ts",
        "open-sse/services/providerConnectionPool.ts",
        "open-sse/services/tokenRefresh.ts",
        "src/app/api/translator/send/route.ts",
        "src/lib/cliproxyCompat/managementApi.ts",
        "src/lib/credentialHealth/scheduler.ts",
        "src/lib/modelValidation/runner.ts",
        "src/lib/providers/volcPlanAutoSyncBackfill.ts",
        "src/lib/providers/volcenginePlanBinding.ts",
        "src/lib/services/dailyCheckIn.ts",
        "src/lib/services/quotaAutoPing.ts",
        "src/lib/usage/claudeResetCredits.ts",
        "src/lib/usage/codexResetCredits.ts",
        "src/lib/usage/glmResetCards.ts",
        "src/lib/usage/grokResetCredits.ts",
        "src/lib/usage/providerLimits.ts",
        "src/lib/vncSession/service.ts",
        "src/lib/warmupScheduler.ts",
        "src/shared/services/modelHealthCheckScheduler.ts",
        "src/shared/services/modelSyncScheduler.ts",
        "src/sse/services/auth.ts",
      ].includes(file)
        ? "B"
        : "C",
    ])
  ),
};

function sourceFiles(directory: string): string[] {
  const absolute = path.join(REPO_ROOT, directory);
  return fs.readdirSync(absolute, { withFileTypes: true }).flatMap((entry) => {
    const relative = path.join(directory, entry.name);
    if (entry.isDirectory()) return sourceFiles(relative);
    return /\.(?:cjs|js|mjs|ts|tsx)$/.test(entry.name) ? [relative] : [];
  });
}

function countCalls(): Record<InventoryKind, Record<string, number>> {
  const actual: Record<InventoryKind, Record<string, number>> = {
    connection: {},
    credential: {},
    executor: {},
  };
  for (const file of [...sourceFiles("src"), ...sourceFiles("open-sse"), ...sourceFiles("bin")]) {
    const text = fs.readFileSync(path.join(REPO_ROOT, file), "utf8");
    const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true);
    const increment = (kind: InventoryKind) => {
      // Normalize to forward slashes so the frozen inventory is
      // platform-independent (EXPECTED keys are POSIX-style).
      const key = file.split(path.sep).join("/");
      actual[kind][key] = (actual[kind][key] ?? 0) + 1;
    };
    const visit = (node: ts.Node): void => {
      if (ts.isCallExpression(node)) {
        const expression = node.expression;
        if (ts.isIdentifier(expression)) {
          if (
            expression.text === "getProviderCredentials" ||
            expression.text === "getProviderCredentialsWithQuotaPreflight"
          ) {
            increment("credential");
          }
          if (
            expression.text === "getProviderConnectionById" ||
            expression.text === "getProviderConnections"
          ) {
            increment("connection");
          }
        } else if (
          ts.isPropertyAccessExpression(expression) &&
          (expression.name.text === "getProviderCredentials" ||
            expression.name.text === "getProviderCredentialsWithQuotaPreflight")
        ) {
          // Injected-dependency shape. #12867 moved codex/antigravity account
          // rotation behind a seam: chatCore passes `getProviderCredentials` in and
          // the provider execution pipeline calls it off its injected `connection`
          // context. Counting bare identifier calls only would let an
          // extract-to-a-seam refactor silently drop a credential-resolution site
          // out of this inventory, which is exactly what this guard exists to catch.
          increment("credential");
        } else if (
          ts.isPropertyAccessExpression(expression) &&
          expression.name.text === "execute" &&
          ts.isIdentifier(expression.expression) &&
          ["executor", "fallbackExecutor", "providerExecutor", "streamExecutor"].includes(
            expression.expression.text
          )
        ) {
          increment("executor");
        }
      }
      ts.forEachChild(node, visit);
    };
    visit(source);
  }
  return actual;
}

test("hard-lease credential, executor, and connection-query inventory has no unclassified site", () => {
  const actual = countCalls();
  assert.deepEqual(actual, EXPECTED);
  for (const kind of Object.keys(EXPECTED) as InventoryKind[]) {
    assert.deepEqual(Object.keys(CLASSIFICATION[kind]).sort(), Object.keys(EXPECTED[kind]).sort());
    for (const classification of Object.values(CLASSIFICATION[kind])) {
      assert.match(classification, /^[ABC]$/);
    }
  }
});

test("managed request surfaces are fenced centrally or rejected before independent dispatch", () => {
  const chat = fs.readFileSync(path.join(REPO_ROOT, "src/sse/handlers/chat.ts"), "utf8");
  const ws = fs.readFileSync(
    path.join(REPO_ROOT, "src/app/api/internal/codex-responses-ws/route.ts"),
    "utf8"
  );
  const internalKeys = fs.readFileSync(path.join(REPO_ROOT, "src/lib/db/apiKeys.ts"), "utf8");
  const auxiliaryIsolationSources = [
    "src/app/api/providers/[id]/models/route.ts",
    "src/app/api/usage/codex-reset-credit/route.ts",
    "src/app/api/translator/send/route.ts",
    "src/app/api/translator/translate/route.ts",
    "src/lib/api/modelTestRunner.ts",
    "src/lib/cliproxyCompat/managementApi.ts",
    "src/lib/modelValidation/runner.ts",
    "src/lib/services/quotaAutoPing.ts",
    "src/lib/services/quotaAutoPingManual.ts",
    "src/lib/usage/claudeResetCredits.ts",
    "src/lib/usage/codexResetCredits.ts",
    "src/lib/usage/glmResetCards.ts",
    "src/lib/usage/grokResetCredits.ts",
    "src/lib/vncSession/service.ts",
    "src/lib/warmupScheduler.ts",
    "src/shared/services/modelHealthCheckScheduler.ts",
    "src/shared/services/modelSyncScheduler.ts",
  ].map((file) => fs.readFileSync(path.join(REPO_ROOT, file), "utf8"));
  const unfencedUsageRefreshSource = fs.readFileSync(
    path.join(REPO_ROOT, "src/lib/usage/providerLimits.ts"),
    "utf8"
  );

  assert.match(chat, /parseManagedLeaseRequestContext\(request\.headers\)/);
  assert.match(chat, /isManagedComboUnsupported/);
  // The fence call sites moved into the leg leaves with the decomposition.
  const eprSource = fs.readFileSync(
    path.join(REPO_ROOT, "open-sse/handlers/chatCore/executeProviderRequest.ts"),
    "utf8"
  );
  const streamingLeg = fs.readFileSync(
    path.join(REPO_ROOT, "open-sse/handlers/chatCore/streamingResponse.ts"),
    "utf8"
  );
  const nonStreamingLeg = fs.readFileSync(
    path.join(REPO_ROOT, "open-sse/handlers/chatCore/nonStreamingResponse.ts"),
    "utf8"
  );
  assert.match(eprSource, /assertManagedLeaseFence\(attemptConnectionId\)/);
  assert.match(
    streamingLeg,
    /assertManagedLeaseFence\(getExecutionConnectionId\(getExecutionCredentials\(\)\)\)/
  );
  // #12867 (d6f315018) extracted codex 429 / antigravity 422 account rotation out
  // of chatCore.ts into the provider execution pipeline. The managed-lease fence was
  // NOT dropped — it now crosses the seam as `policy.allowAccountRotation`. Pin both
  // ends so neither half can be weakened alone: chatCore must keep deriving the
  // policy from `!managedLease` on both legs, and the pipeline must keep gating the
  // codex rotation branch on it. (The antigravity 422 branch, which had no lease
  // fence at all before the extract, is now gated by the same flag.)
  const pipeline = fs.readFileSync(
    path.join(REPO_ROOT, "open-sse/handlers/chatCore/providerExecutionPipeline.ts"),
    "utf8"
  );
  const rotationPolicySites = [
    ...nonStreamingLeg.matchAll(
      /allowAccountRotation:\s*!managedLease && comboStrategy !== "context-relay" && !forcedConnectionId/g
    ),
    ...streamingLeg.matchAll(
      /allowAccountRotation:\s*!managedLease && comboStrategy !== "context-relay" && !forcedConnectionId/g
    ),
  ];
  assert.equal(
    rotationPolicySites?.length,
    2,
    "both the streaming and the non-streaming leg must derive account rotation from !managedLease and the connection pin"
  );
  assert.match(pipeline, /const canRotateAccount = policy\.allowAccountRotation && !isolateProbe;/);
  assert.match(pipeline, /canRotateAccount &&\s*target\.provider === "codex"/);
  assert.match(pipeline, /canRotateAccount &&\s*target\.provider === "antigravity"/);
  assert.match(ws, /LEASE_UNSUPPORTED_TRANSPORT/);
  assert.match(internalKeys, /!k\.scopes\?\.includes\(EXCLUSIVE_LEASE_SCOPE\)/);
  for (const source of auxiliaryIsolationSources) {
    assert.match(source, /isConnectionUnavailableToAuxiliaryActivity/);
  }
  // Usage/quota refresh is read-only admin telemetry (#11758) and must not inherit
  // the exclusive-lease auxiliary fence that blocks model tests, translation, VNC,
  // reset-credits, and warmup.
  assert.doesNotMatch(unfencedUsageRefreshSource, /isConnectionUnavailableToAuxiliaryActivity/);

  const appServerResetReadBack = fs.readFileSync(
    path.join(REPO_ROOT, "src/lib/usage/codexAppServerReset.ts"),
    "utf8"
  );
  assert.match(appServerResetReadBack, /getProviderConnectionById\(evidence\.connectionId\)/);
  assert.match(
    appServerResetReadBack,
    /codexAppServerQuotaBinding\(connection\) === evidence\.binding/
  );
});

test("SQLite claim-race retry removes only the lost candidate from the same policy-valid set", () => {
  const auth = fs.readFileSync(path.join(REPO_ROOT, "src/sse/services/auth.ts"), "utf8");

  assert.match(auth, /_leaseCandidateIds: candidateIds/);
  assert.match(auth, /excludeConnectionIds: \[\.\.\.excludedConnectionIds, connection\.id\]/);
  assert.match(
    auth,
    /pendingCredentialSelection =\s*await selectedCredentials\.selectNextLeaseCandidate\?\.\(connectionId\)/
  );
  assert.doesNotMatch(auth, /exclusiveChatRouting|exclusiveCredentialSelection/);
});

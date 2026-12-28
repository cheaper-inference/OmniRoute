---
title: "Removed Providers"
version: 3.8.56
lastUpdated: 2026-12-21
---

# Providers removed at their operator's request

Some services were integrated into OmniRoute and later removed because the people who run
them asked for it. This page is the durable record of those removals. Its only purpose is to
keep them from coming back by accident: a contributor who finds an old fork, a cached npm
tarball, an archived issue or a "restore provider X" request needs one place that says **do
not reintroduce**.

This page is **not** a list of dead or discontinued services. Those are tracked in
[`FREE_TIERS.md`](FREE_TIERS.md) ("Removed / no free tier") and can come back if the service
does. The entries below can only come back with written permission from the operator named in
the request, and that permission must be linked from the entry.

## Policy

1. **A takedown request from a service operator is honored, not negotiated.** OmniRoute is
   not affiliated with any upstream service. When the operator of a service asks for the
   integration to go, it goes, whether the integration used an official API or not.
2. **"Removed" means every surface OmniRoute controls.** Executor, registry entry, provider
   id and alias, model list, endpoints, environment variables, icon, dashboard cards, the
   generated provider reference, `FREE_TIERS.md`, the environment reference, README counts,
   `llm.txt` mirrors, dedicated tests and golden snapshots, code comments, CHANGELOG bullets
   (with a ledgered reconciliation, see `config/release/changelog-reconciliations.json`),
   GitHub Releases notes, the wiki, and the GitHub issues, discussions and pull requests whose
   subject was that provider (issues and discussions deleted; pull requests retitled, their
   description replaced and the thread locked, because GitHub cannot delete pull requests).
3. **Never reintroduce an entry on this page without written permission.** That includes
   adding the id or alias back to any provider catalog, adding the domains to an executor,
   accepting a contributor PR that "restores" it, adding it to the free-model catalog, or
   documenting a manual way to reach it through OmniRoute. Close such PRs and issues with a
   link to this page.
4. **Keep the entry minimal.** Record only what a reviewer needs to recognize a
   reintroduction: identifiers, domains, dates and the pull request that did the removal.
   Do not describe how the integration worked.
5. **The regression guard is `tests/unit/removed-providers-blocklist.test.ts`.** It fails when
   any identifier or domain below shows up again in the provider catalogs, the executor map or
   the provider registry sources. Add the new identifiers to that test in the same PR that
   adds a row here.
6. **Pointing to a removed service's own official client or site is not a reintroduction.** A
   note may tell users that a removed service offers something inside its own official client,
   for example an informational Radar offers card, if it says that OmniRoute does not route it
   and links only to the operator's official site. The note must not carry the provider id, the
   alias or an API domain from the register below, stays out of every token count and total,
   and must not describe a way to reach the service through OmniRoute.

## Register

| Removed on | Provider id            | Alias    | Domains                                                           | Requested by                                                                                                                                      | Removal PR                                                          | Notes                                                                                                                                                                                                                                                                                                                                                                                                               |
| ---------- | ---------------------- | -------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2026-08-12 | `puter`                | `pu`     | `puter.com`                                                       | Puter's owner (Nariman Jelveh)                                                                                                                    | [#10210](https://github.com/cheaper-inference/OmniRoute/pull/10210) | API-key provider. Migration `152_remove_puter_provider.sql` cleans stored config.                                                                                                                                                                                                                                                                                                                                   |
| 2026-09-02 | `theoldllm`            | `tllm`   | `theoldllm.com`, `theoldllm.vercel.app`                           | The service operator (support email)                                                                                                              | [#12440](https://github.com/cheaper-inference/OmniRoute/pull/12440) | Keyless provider. Written request received 2026-08-30. Dedicated issues and discussion deleted, PRs retitled.                                                                                                                                                                                                                                                                                                       |
| 2026-09-21 | `gemini-business`      | `gembiz` | `business.gemini.google`                                          | Project owner decision (issue [#14217](https://github.com/cheaper-inference/OmniRoute/issues/14217))                                              | [#14467](https://github.com/cheaper-inference/OmniRoute/pull/14467) | Cookie-based web provider. Google retired the `BardFrontendService/StreamGenerate` endpoint the executor targeted; the replacement (`biz-discoveryengine.googleapis.com` `widgetStreamAssist`, Bearer JWT bootstrapped from `__Secure-C_SES`/`csesidx`) cannot be built or validated without a live Gemini Enterprise/Workspace account, which the project does not have. Retired rather than rewritten unverified. |
| 2026-09-21 | `suno`                 | `suno`   | `studio-api.suno.ai`, `studio-api-prod.suno.com`                  | Project owner decision (`#14224`)                                                                                                                 | [#14468](https://github.com/cheaper-inference/OmniRoute/pull/14468) | Cookie-auth provider, not an operator takedown. `studio-api.suno.ai` was suspended (503); the live host requires a Clerk JWT exchange plus a paid hCaptcha-solving dependency that OmniRoute chose not to add for one music provider. `kie/suno-v4.0` and `kie/suno-v3.5` (kie.ai-hosted) are unaffected and remain supported.                                                                                      |
| 2026-10-10 | `opencode`             | `oc`     | `opencode.ai/zen/v1` (free tier; host shared with `opencode-zen`) | Preventive removal (project owner decision), honoring the OpenCode operator's public removal request to the upstream 9router project (2026-09-19) | [#16310](https://github.com/cheaper-inference/OmniRoute/pull/16310) | Only the keyless "OpenCode Free" provider is removed. Authenticated `opencode-zen` and `opencode-go`, all Zen catalog models and their request contracts, the OpenCode client integrations and `@omniroute/opencode-plugin*` remain. Migration `207_remove_opencode_free_provider.sql` moves legacy connections carrying an API key to Zen and cleans keyless configuration.                                        |
| 2026-12-18 | `tencent-aistudio-web` | `tasw`   | `aistudio.tencent.ai`                                             | Project owner decision (issue [#21021](https://github.com/cheaper-inference/OmniRoute/issues/21021))                                              | [#23599](https://github.com/cheaper-inference/OmniRoute/pull/23599) | Cookie-based web provider, not an operator takedown. The chat endpoint the executor targeted on `aistudio.tencent.ai` answers HTTP 405 with an HTML page, and the project has no account to find and validate a replacement. Retired rather than rewritten unverified.                                                                                                                                              |
| 2026-12-21 | `tinycms-web`          | `tcw`    | `gov.freegpt.win`, `site.tinycms.xyz`                             | Project owner decision (issue [#23000](https://github.com/cheaper-inference/OmniRoute/issues/23000))                                              | [#23716](https://github.com/cheaper-inference/OmniRoute/pull/23716) | Web provider, not an operator takedown. The upstream moved to a new request signing scheme and rejects every request the executor sent, and the project has no account to build and validate a replacement. Retired rather than rewritten unverified. Migration `20261221123643_retire_tinycms_web.sql` disables stored connections without deleting them.                                                          |
| 2026-12-27 | `megabrain`            | `mb`     | `api.getmegabrain.com`                                            | The service operator (the pull request comes from the author of the integration)                                                                  | [#24301](https://github.com/cheaper-inference/OmniRoute/pull/24301) | The operator closed the model API it called. Migration `20261227190000_retire_megabrain.sql` disables stored connections without deleting them.                                                                                                                                                                                                                                                                     |
| 2026-12-27 | `renderhour`           | —        | `renderhour.com`                                                  | The service operator (the pull request comes from the author of the integration)                                                                  | [#24313](https://github.com/cheaper-inference/OmniRoute/pull/24313) | Migration `20261227203000_retire_renderhour.sql` disables stored connections without deleting them.                                                                                                                                                                                                                                                                                                                 |

## Adding an entry

When a new takedown request arrives:

1. Confirm the request comes from the operator of the service (their support address or a
   domain they control), and keep the message privately.
2. Remove the integration following the checklist in policy item 2. Use
   [#12440](https://github.com/cheaper-inference/OmniRoute/pull/12440) as the reference for a
   keyless provider and [#10210](https://github.com/cheaper-inference/OmniRoute/pull/10210) for an
   API-key provider with stored connections (add a migration).
3. Add one row to the table above and the identifiers to
   `tests/unit/removed-providers-blocklist.test.ts`, in the same PR.
4. Reply to the operator once the PR is merged, listing what was removed and what OmniRoute
   cannot change (already-published npm and Docker versions, git history, third-party forks).

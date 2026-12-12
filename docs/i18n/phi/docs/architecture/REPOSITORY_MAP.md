# Repository Map (Filipino)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/REPOSITORY_MAP.md) · 🇪🇹 [am](../../../am/docs/architecture/REPOSITORY_MAP.md) · 🇸🇦 [ar](../../../ar/docs/architecture/REPOSITORY_MAP.md) · 🇦🇿 [az](../../../az/docs/architecture/REPOSITORY_MAP.md) · 🇧🇬 [bg](../../../bg/docs/architecture/REPOSITORY_MAP.md) · 🇧🇩 [bn](../../../bn/docs/architecture/REPOSITORY_MAP.md) · 🇧🇦 [bs](../../../bs/docs/architecture/REPOSITORY_MAP.md) · 🇨🇿 [cs](../../../cs/docs/architecture/REPOSITORY_MAP.md) · 🇩🇰 [da](../../../da/docs/architecture/REPOSITORY_MAP.md) · 🇩🇪 [de](../../../de/docs/architecture/REPOSITORY_MAP.md) · 🇬🇷 [el](../../../el/docs/architecture/REPOSITORY_MAP.md) · 🇪🇸 [es](../../../es/docs/architecture/REPOSITORY_MAP.md) · 🇪🇪 [et](../../../et/docs/architecture/REPOSITORY_MAP.md) · 🇮🇷 [fa](../../../fa/docs/architecture/REPOSITORY_MAP.md) · 🇫🇮 [fi](../../../fi/docs/architecture/REPOSITORY_MAP.md) · 🇫🇷 [fr](../../../fr/docs/architecture/REPOSITORY_MAP.md) · 🇮🇪 [ga](../../../ga/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [gu](../../../gu/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [ha](../../../ha/docs/architecture/REPOSITORY_MAP.md) · 🇮🇱 [he](../../../he/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [hi](../../../hi/docs/architecture/REPOSITORY_MAP.md) · 🇭🇷 [hr](../../../hr/docs/architecture/REPOSITORY_MAP.md) · 🇭🇺 [hu](../../../hu/docs/architecture/REPOSITORY_MAP.md) · 🇦🇲 [hy](../../../hy/docs/architecture/REPOSITORY_MAP.md) · 🇮🇩 [id](../../../id/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [ig](../../../ig/docs/architecture/REPOSITORY_MAP.md) · 🇮🇹 [it](../../../it/docs/architecture/REPOSITORY_MAP.md) · 🇯🇵 [ja](../../../ja/docs/architecture/REPOSITORY_MAP.md) · 🇬🇪 [ka](../../../ka/docs/architecture/REPOSITORY_MAP.md) · 🇰🇭 [km](../../../km/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [kn](../../../kn/docs/architecture/REPOSITORY_MAP.md) · 🇰🇷 [ko](../../../ko/docs/architecture/REPOSITORY_MAP.md) · 🇱🇹 [lt](../../../lt/docs/architecture/REPOSITORY_MAP.md) · 🇱🇻 [lv](../../../lv/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [ml](../../../ml/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [mr](../../../mr/docs/architecture/REPOSITORY_MAP.md) · 🇲🇾 [ms](../../../ms/docs/architecture/REPOSITORY_MAP.md) · 🇲🇹 [mt](../../../mt/docs/architecture/REPOSITORY_MAP.md) · 🇲🇲 [my](../../../my/docs/architecture/REPOSITORY_MAP.md) · 🇳🇵 [ne](../../../ne/docs/architecture/REPOSITORY_MAP.md) · 🇳🇱 [nl](../../../nl/docs/architecture/REPOSITORY_MAP.md) · 🇳🇴 [no](../../../no/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [or](../../../or/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [pa](../../../pa/docs/architecture/REPOSITORY_MAP.md) · 🇵🇱 [pl](../../../pl/docs/architecture/REPOSITORY_MAP.md) · 🇵🇹 [pt](../../../pt/docs/architecture/REPOSITORY_MAP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/REPOSITORY_MAP.md) · 🇷🇴 [ro](../../../ro/docs/architecture/REPOSITORY_MAP.md) · 🇷🇺 [ru](../../../ru/docs/architecture/REPOSITORY_MAP.md) · 🇱🇰 [si](../../../si/docs/architecture/REPOSITORY_MAP.md) · 🇸🇰 [sk](../../../sk/docs/architecture/REPOSITORY_MAP.md) · 🇸🇮 [sl](../../../sl/docs/architecture/REPOSITORY_MAP.md) · 🇷🇸 [sr](../../../sr/docs/architecture/REPOSITORY_MAP.md) · 🇸🇪 [sv](../../../sv/docs/architecture/REPOSITORY_MAP.md) · 🇰🇪 [sw](../../../sw/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [ta](../../../ta/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [te](../../../te/docs/architecture/REPOSITORY_MAP.md) · 🇹🇭 [th](../../../th/docs/architecture/REPOSITORY_MAP.md) · 🇹🇷 [tr](../../../tr/docs/architecture/REPOSITORY_MAP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/REPOSITORY_MAP.md) · 🇵🇰 [ur](../../../ur/docs/architecture/REPOSITORY_MAP.md) · 🇺🇿 [uz](../../../uz/docs/architecture/REPOSITORY_MAP.md) · 🇻🇳 [vi](../../../vi/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [yo](../../../yo/docs/architecture/REPOSITORY_MAP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/REPOSITORY_MAP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/REPOSITORY_MAP.md)

---

> **Ano ang naninirahan kung saan: bawat sinusubaybayang nangungunang antas na direktoryo at root file, na may layuning isang linya.**
>
> Gamitin ang mapang ito upang mahanap ang iyong paraan sa paligid ng codebase, pagkatapos ay sundin ang mga link sa mga nakalaang doc. Ang mga bilang ng file ay nagmumula sa `git ls-files` at nagbabago sa halos bawat paglabas. Tratuhin ang mga ito bilang mga order ng magnitude.

## Puno ng pinakamataas na antas

```
OmniRoute/
├── src/              # Next.js 16 app: dashboard, /api and /v1 routes, server libs, domain, i18n
├── open-sse/         # Streaming engine workspace (@omniroute/open-sse): handlers, executors, translator, services, MCP server
├── packages/         # npm workspaces: ui-kit (vendored Keak CI UI Kit) and browser-pool
├── @omniroute/       # Separately published npm packages (OpenCode plugins and provider)
├── bin/              # Published `omniroute` CLI, MCP/bridge entry points, self-host ops scripts (*.sh)
├── electron/         # Desktop app (Electron main/preload + helpers + icons)
├── public/           # Static assets served by Next.js (provider logos, PWA icons, sw.js, openapi.yaml copy)
├── skills/           # Agent Skills (SKILL.md) served by /api/agent-skills, MCP and A2A
├── tests/            # All test suites: unit, integration, e2e, homolog, fixtures, snapshots
├── scripts/          # Build, quality gates, i18n, release, ops, perf and one-off scripts (allow-listed subfolders)
├── config/           # Versioned config: i18n, payload rules, CLI manifest, quality-gate baselines, release inventories
├── changelog.d/      # Per-PR changelog fragments, aggregated into CHANGELOG.md at release time
├── docs/             # Public documentation (served at /docs via Fumadocs) + translated mirrors in docs/i18n/
├── examples/         # Example plugins and quickstart clients
├── deploy/           # Kubernetes deployment: Helm chart + Kustomize base/overlays
├── docker/           # Auxiliary container images (not the main image, which is the root Dockerfile)
├── contrib/          # Community recipes: Podman quadlets, VPS compose, Windows launchers, session-sync note
├── .github/          # GitHub Actions workflows, composite actions, issue/PR templates, CODEOWNERS, labels
├── .husky/           # Tracked git hooks: commit-msg, pre-commit, pre-push
├── .vale/            # Vale prose-lint vocabulary (styles/Vocab/OmniRoute/accept.txt)
├── .vscode/          # Shared VS Code workspace settings (settings.json)
└── (root files — see below)
```

Lokal, nabuo o pribadong mga landas (lahat ay nakilala, hindi kailanman ginawa, hindi inilarawan nang higit pa):

```
node_modules/            # npm dependencies
.build/                  # Next.js build output (default distDir .build/next, see next.config.mjs)
dist/                    # npm staging directory assembled by scripts/build/prepublish.ts
.source/                 # fumadocs-mdx output that feeds the /docs viewer
.husky/_/                # Husky runtime generated on install (core.hooksPath target)
coverage/ logs/ test-results/ playwright-report/   # coverage, runtime logs, Playwright output
.env                     # local secrets generated from .env.example
_*/                      # private local-only folders (anchored /_* ignore); never tracked
.claude/ .agents/        # local AI-assistant state and skills; never tracked
```

---

## Mga root file

Lahat ng mga sinusubaybayang file sa root ng repositoryo (`git ls-files | grep -v /`), na nakapangkat ayon sa function.

### Dokumentasyon ng proyekto

| file                     | Layunin                                                                                         |
| ------------------------ | ----------------------------------------------------------------------------------------------- |
| `README.md`              | Landing page: pangkalahatang-ideya ng tampok, mabilis na pagsisimula, mga paraan ng pag-install |
| `CHANGELOG.md`           | Per-release changelog (ang mga fragment mula sa `changelog.d/` ay nakatiklop dito)              |
| `ROADMAP.md`             | Pampublikong roadmap                                                                            |
| `LICENSE`                | MIT lisensya                                                                                    |
| `THIRD_PARTY_NOTICES.md` | Mga abiso para sa naka-bundle na third-party na code (halimbawa ang wreq-js bindings)           |
| `CONTRIBUTING.md`        | Gabay sa kontribyutor: setup, conventional commits, test matrix, PR flow                        |
| `SECURITY.md`            | Patakaran sa pag-uulat ng kahinaan                                                              |
| `CODE_OF_CONDUCT.md`     | Mga inaasahan sa pag-uugali ng komunidad                                                        |
| `llm.txt`                | Plain-text na buod ng proyekto para sa LLM crawler at assistant                                 |

### Mga tagubilin sa AI-assistant

| file        | Layunin                                                                                                                       |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `AGENTS.md` | Nag-iisang pinagmumulan ng katotohanan para sa bawat AI assistant: mga kombensiyon, de-kalidad na gate, Mahirap na Panuntunan |
| `CLAUDE.md` | Claude Code–mga tukoy na delta; nag-import `AGENTS.md`                                                                        |
| `GEMINI.md` | Mga delta na partikular sa Gemini; turo pabalik kay `AGENTS.md`                                                               |

Umiiral din ang mga nested na gabay sa tabi ng code na inilalarawan nila: `open-sse/services/AGENTS.md` at `src/lib/db/AGENTS.md`.

### Package manifests at Node toolchain

| file                       | Layunin                                                                                |
| -------------------------- | -------------------------------------------------------------------------------------- |
| `package.json`             | npm manifest: mga script, dependencies, `engines`, `workspaces`, na-publish na `files` |
| `package-lock.json`        | Naka-lock na dependency tree                                                           |
| `pnpm-workspace.yaml`      | pnpm workspace list (`packages/*`, `open-sse`) at native-build allowlist               |
| `.npmrc` / `.npmignore`    | npm config at mag-publish ng mga pagbubukod                                            |
| `.node-version` / `.nvmrc` | Mga pin ng bersyon ng node para sa mga tagapamahala ng bersyon                         |
| `flake.nix` / `flake.lock` | Nix dev shell at ang lock nito                                                         |
| `Makefile`                 | `make` shortcut na nagde-delegate sa mga npm script                                    |

### TypeScript, Next.js at docs build

| file                                      | Layunin                                                                                    |
| ----------------------------------------- | ------------------------------------------------------------------------------------------ |
| `tsconfig.json`                           | Base TypeScript config at path aliases (`@/*`, `@omniroute/open-sse`)                      |
| `tsconfig.typecheck-core.json`            | hiwa `npm run typecheck:core`                                                              |
| `tsconfig.typecheck-noimplicit-core.json` | `npm run typecheck:noimplicit:core` (mahigpit `noImplicitAny`) slice                       |
| `tsconfig.typecheck-api.json`             | API-route typecheck slice (`scripts/check/check-api-typecheck.mjs`)                        |
| `tsconfig.typecheck-dashboard.json`       | Dashboard typecheck slice (`npm run check:dashboard-typecheck`)                            |
| `tsconfig.build.json`                     | Pagsuri sa uri ng produksyon (`npm run typecheck:build`, `check:build-typecheck`)          |
| `tsconfig.mitm.json`                      | MITM build config na ginamit ng `scripts/build/buildMitm.mjs`                              |
| `next.config.mjs`                         | Next.js 16 config (standalone na output, mga build-profile alias)                          |
| `source.config.ts`                        | Fumadocs `defineDocs` config: kung aling mga seksyon `docs/` ang pinagsama-sama sa `/docs` |
| `postcss.config.mjs`                      | PostCSS / Tailwind pipeline                                                                |

### Lint at pag-format

| file                                      | Layunin                                                                                                     |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `eslint.config.mjs`                       | Pangunahing ESLint flat config (`npm run lint`, na may `config/quality/eslint-suppressions.json`)           |
| `eslint.complexity-ratchets.config.mjs`   | Standalone na config na ginagamit ng complexity at cognitive-complexity ratchet sa isang ESLint pass        |
| `eslint.complexity.config.mjs`            | Standalone na config na may lamang core `complexity` + `max-lines-per-function` (ginagamit ng mga pagsubok) |
| `prettier.config.mjs` / `.prettierignore` | mga tuntunin at pagbubukod Prettier                                                                         |
| `.editorconfig`                           | Mga default ng editor (2-space indentation)                                                                 |
| `.markdownlint.json`                      | Advisory markdown lint (`npm run lint:md`)                                                                  |
| `.vale.ini`                               | Advisory prose lint (`npm run lint:prose`), bokabularyo sa `.vale/`                                         |

### Mga pagsubok, pagsusuri at saklaw

| file                          | Layunin                                                                                              |
| ----------------------------- | ---------------------------------------------------------------------------------------------------- |
| `vitest.config.ts`            | jsdom Vitest suite: `npm run test:vitest:ui` (dashboard `.tsx`, hooks, memory/skills tests)          |
| `vitest.mcp.config.ts`        | Node Vitest suite: `npm run test:vitest` (MCP server, autoCombo, combo, API `.spec.ts`)              |
| `vitest.quarantine.config.ts` | Pinapatakbo ang mga naka-quarantine na file na nakalista sa `config/quality/vitest-exclusions.json`  |
| `vitest.e2e-live.config.ts`   | Mga live-server Vitest suite (`tests/e2e/ecosystem.test.ts`, `tests/e2e/protocol-clients.test.ts`)   |
| `playwright.config.ts`        | Playwright E2E (`tests/e2e/**/*.spec.ts`, `npm run test:e2e`)                                        |
| `stryker.conf.mjs`            | Stryker mutation testing (`npm run test:mutation`; kinukuwenta ang `tap.testFiles` mula sa `mutate`) |
| `stryker.disablebail.mjs`     | Stryker variant na walang piyansa, para sa pagsukat ng test-redundancy                               |
| `promptfooconfig.yaml`        | promptfoo LLM-security suite                                                                         |
| `codecov.yml`                 | Mga setting ng codecov patch-coverage                                                                |

### Docker at deployment

| file                              | Layunin                                                                                     |
| --------------------------------- | ------------------------------------------------------------------------------------------- |
| `Dockerfile`                      | Multi-stage na imahe (`builder` → `runner-base` → `runner-web` / `runner-cli*`)             |
| `Dockerfile.bun`                  | Alternatibong larawan sa Bun runtime (binuo ng `docker-publish.yml`)                        |
| `docker-compose.yml`              | Default na pag-email gamit ang mga profile (base, web, cli, host, memory, cliproxyapi, ...) |
| `docker-compose.prod.yml`         | Paghiwalayin ang production-snapshot instance sa port 20130                                 |
| `docker-compose.selfhost.yml`     | One-command loopback self-host (mga pares sa `.env.selfhost.example`)                       |
| `docker-compose.ollama-local.yml` | Docker OmniRoute nakikipag-usap sa isang host-native Ollama                                 |
| `.dockerignore`                   | Docker build-context na mga pagbubukod                                                      |
| `fly.toml`                        | Fly.io app config (port 20128, `/data` volume)                                              |

### Mga bot ng seguridad, supply chain at repositoryo

| file                                         | Layunin                                                                                          |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `.gitleaks.toml`                             | gitleaks ang mga panuntunan sa lihim na pag-scan at mga allowlist                                |
| `.trivyignore`                               | Mga tinatanggap na panganib na pagsugpo para sa pag-scan ng larawan ng lalagyan                  |
| `.zizmor.yml`                                | zizmor GitHub Actions security-audit config                                                      |
| `socket.yml`                                 | Socket.dev app config (binabalewala ng path; hindi isang CI gate)                                |
| `sonar-project.properties`                   | SonarQube/SonarCloud project config                                                              |
| `knip.json`                                  | Knip hindi nagamit na files/exports/deps config (mga feed `npm run check:dead-code`)             |
| `.size-limit.json`                           | Mga badyet na laki ng bundle                                                                     |
| `.mergify.yml`                               | Pagsamahin ang merge-queue config                                                                |
| `.coderabbit.yaml`                           | CodeRabbit review config                                                                         |
| `.cbmignore`                                 | Huwag pansinin ang listahan para sa codebase-memory-mcp code index                               |
| `.gitignore` / `.gitattributes` / `.mailmap` | Huwag pansinin ang mga panuntunan, LF line endings para sa mga script, canonical author identity |

### Mga template ng kapaligiran, estado at mga feed

| file                        | Layunin                                                                                 |
| --------------------------- | --------------------------------------------------------------------------------------- |
| `.env.example`              | Nakopya ang template sa `.env` sa unang pag-install; listahan ng sanggunian ng env vars |
| `.env.selfhost.example`     | Template para sa `docker-compose.selfhost.yml`                                          |
| `.env.homolog.example`      | Template para sa homologation runner (`npm run homolog`)                                |
| `.env.devin-bridge.example` | Halimbawang env file para sa setup ng Devin bridge                                      |
| `.i18n-state.json`          | Incremental na estado ng pagsasalin (pinagmulan ng mga hash bawat doc at lokal)         |
| `news.json`                 | Na-localize ang feed ng anunsyo (schema v2) na binasa ng dashboard                      |

---

## `src/` — Next.js application

Mga 4,550 na sinusubaybayang file. Path alias `@/*` → `src/*`.

```
src/
├── app/                  # App Router: pages, layouts and route handlers (file-convention loaded)
│   ├── (dashboard)/      # Route group for the dashboard: dashboard/<section>/ pages + home widgets
│   ├── api/              # HTTP routes: v1/ (OpenAI-compatible), v1beta/ (Gemini-style), management routes
│   ├── docs/             # Embedded docs viewer (lib/openapi.generated.ts is generated)
│   ├── a2a/ .well-known/ # A2A JSON-RPC entry point and Agent Card discovery
│   ├── healthz/ livez/ readyz/ status/   # Health probes and status page
│   ├── landing/ login/ auth/ authorize/ callback/ connect/   # Public, auth and OAuth pages
│   ├── miniapp/          # Telegram Mini App page
│   └── 400/ … 503/       # Static HTTP error pages
├── lib/                  # Server-side libraries and domain modules (largest folder)
├── shared/               # Code shared by server and client: components, constants, validation, utils
├── sse/                  # Next.js side of the SSE pipeline: handlers/ (chat*), services/ (auth, leases, quotas)
├── mitm/                 # MITM / TPROXY capture: cert/, dns/, handlers/, targets/, inspector/, tproxy/ (C addon)
├── server/               # Server-only: authz/ (route guard pipeline), auth/, cors/, origin/, ws/
├── domain/               # Policy engine, fallback, cost rules, lockout, quota cache, assessment/
├── i18n/                 # next-intl: messages/ (67 locales), global-error-messages/ (generated), routeNamespaces.generated.json
├── store/                # Zustand client stores (theme, notifications, …)
├── hooks/                # Client hooks (live dashboard, compression preview, breaker health)
├── types/                # Ambient and shared type declarations
├── models/               # Compatibility barrel re-exporting db functions
├── middleware/           # promptInjectionGuard.ts (facade over the guardrail system)
├── scripts/              # backfillAggregation.ts (`npm run backfill-aggregation`)
├── proxy.ts              # Next.js 16 proxy: headless gate + authz pipeline for dashboard, /api and /v1-style paths
├── instrumentation.ts    # Next.js instrumentation hook (delegates Node-only work)
└── instrumentation-node.ts   # Node-only startup work
```

### `src/app/` — App Router

| Daan                                                                | Layunin                                                                                                                                                                                                             |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `app/api/v1/`                                                       | Pampublikong OpenAI-compatible API: chat, mga pagkumpleto, mga tugon, mga mensahe, mga pag-embed, mga larawan, audio, mga video, musika, rerank, mga moderation, paghahanap, mga file, mga batch, ws, mga modelo, … |
| `app/api/v1beta/`                                                   | Mga endpoint na istilong Gemini                                                                                                                                                                                     |
| `app/api/` (iba pang mga folder)                                    | Mga ruta ng pamamahala at admin: mga provider, combo, setting, key, paggamit, log, mcp, a2a, acp, memory, kasanayan, eval, webhook, tunnel, plugin, radar, tool, …                                                  |
| `app/api/tools/agent-bridge/`                                       | AgentBridge REST API — tingnan [AGENTBRIDGE.md](../frameworks/AGENTBRIDGE.md)                                                                                                                                       |
| `app/api/tools/traffic-inspector/`                                  | Traffic Inspector REST API — tingnan [TRAFFIC_INSPECTOR.md](../frameworks/TRAFFIC_INSPECTOR.md)                                                                                                                     |
| `app/(dashboard)/dashboard/`                                        | Isang folder sa bawat seksyon ng dashboard (mga provider, combo, log, paggamit, gastos, cache, compression, memory, playground, search-tools, setting, tool, …)                                                     |
| `app/(dashboard)/home/`                                             | Home screen at mga widget nito                                                                                                                                                                                      |
| `app/docs/`                                                         | Docs viewer na nagre-render ng mga seksyong Fumadocs na nakalista sa `source.config.ts`                                                                                                                             |
| `app/layout.tsx`, `page.tsx`, `manifest.ts`, `globals.css`          | Root layout, root entry (redirects), PWA manifest, global CSS                                                                                                                                                       |
| `app/error.tsx`, `global-error.tsx`, `not-found.tsx`, `loading.tsx` | Mga hangganan ng error at fallback                                                                                                                                                                                  |

ang mga ruta API ay sumusunod sa `Route → CORS → Zod validation → optional auth → policy → handler`; tingnan [ARCHITECTURE.md](ARCHITECTURE.md) at [API_REFERENCE.md](../reference/API_REFERENCE.md).

Ang mga screen ng Radar ay makikita bilang default. Magsisimula ang pag-sync ng feed pagkatapos ng pahintulot mula sa screen ng Radar o Libreng Tier. Tingnan ang [Radar activation](../frameworks/RADAR.md#flag-radar_enabled-default-off).

### `src/lib/` — server library

Humigit-kumulang 90 subfolder at humigit-kumulang 90 top-level na mga module. Pangunahing pangkat:

| Lugar                         | Mga folder / file                                                                                                   | Malalim na pagsisid                                                                                                                            |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Database                      | `db/` — domain modules, `migrations/`, `adapters/`, `repositories/`, `migrationRunner/`                             | [`src/lib/db/AGENTS.md`](../../src/lib/db/AGENTS.md), [DATABASE_GUIDE.md](../ops/DATABASE_GUIDE.md)                                            |
| Paggamit, quota at paggastos  | `usage/`, `quota/`, `spend/`                                                                                        | [QUOTA_SHARE.md](../routing/QUOTA_SHARE.md), [COST_TRACKING.md](../guides/COST_TRACKING.md)                                                    |
| Mga provider at modelo        | `providers/`, `providerModels/`, `modelValidation/`, `catalog/`, `radar/`, `freeProxyProviders/`                    | [RADAR.md](../frameworks/RADAR.md), [MODEL-VALIDATION.md](../guides/MODEL-VALIDATION.md)                                                       |
| OAuth at mga kredensyal       | `oauth/` (mga provider/, serbisyo/, utils/), `zed-oauth/`, `copilot/`, `cursor/`, `credentialHealth/`               | `resolvePublicCred()` (doc ng operator, hindi inihatid sa publiko)                                                                             |
| Kaligtasan at pamamahala      | `guardrails/`, `compliance/`, `pii/`, `security/`                                                                   | [GUARDRAILS.md](../security/GUARDRAILS.md), [COMPLIANCE.md](../security/COMPLIANCE.md)                                                         |
| Mga tampok ng ahente          | `a2a/`, `acp/`, `cloudAgent/`, `memory/`, `skills/`, `agentSkills/`                                                 | [AGENT_PROTOCOLS_GUIDE.md](../frameworks/AGENT_PROTOCOLS_GUIDE.md), [MEMORY.md](../frameworks/MEMORY.md), [SKILLS.md](../frameworks/SKILLS.md) |
| Mga plugin at serbisyo        | `plugins/`, `services/` (mga installer at superbisor ng naka-embed na serbisyo)                                     | [PLUGINS.md](../frameworks/PLUGINS.md), [EMBEDDED-SERVICES.md](../frameworks/EMBEDDED-SERVICES.md)                                             |
| Pagruruta at katatagan        | `combos/`, `routing/`, `resilience/`, `reasoningRouting/`, `promptCache/`                                           | [RESILIENCE_GUIDE.md](RESILIENCE_GUIDE.md)                                                                                                     |
| Mga proxy at networking       | `proxyHealth/`, `proxySubscription/`, `proxyRelay/`, `proxyEvents/`, mga module ng lagusan                          | [PROXY_GUIDE.md](../ops/PROXY_GUIDE.md), [TUNNELS_GUIDE.md](../ops/TUNNELS_GUIDE.md)                                                           |
| Mga trabaho at pag-iiskedyul  | `jobs/`, `jobRegistry/`, `warmupScheduler/`                                                                         |                                                                                                                                                |
| Pagmamasid at pag-export      | `monitoring/`, `logExport/`, `webhooks/`, `audit/`, `events/`                                                       | [LOG-EXPORT.md](../frameworks/LOG-EXPORT.md), [WEBHOOKS.md](../frameworks/WEBHOOKS.md)                                                         |
| pagsasama CLI at IDE          | `cliTools/`, `cli-helper/`, `vscode/`, `inspector/`, `versionManager/`                                              | [CLI-TOOLS.md](../reference/CLI-TOOLS.md), [VSCODE-COPILOT.md](../guides/VSCODE-COPILOT.md)                                                    |
| Mga mapagkukunan ng konteksto | `localCorpus/`, `notion/`, `obsidian/`                                                                              | [LOCAL_CORPUS_CONTEXT.md](../frameworks/LOCAL_CORPUS_CONTEXT.md)                                                                               |
| Iba pang mga tampok           | `evals/`, `playground/`, `gamification/`, `telegram/`, `conductor/`, `batches/`, `deploy/`, `transfer/`, `sync/`, … | [EVALS.md](../frameworks/EVALS.md), [PLAYGROUND_STUDIO.md](../frameworks/PLAYGROUND_STUDIO.md)                                                 |

Mga nangungunang antas na module na dapat malaman:

| file                                                           | Layunin                                                                          |
| -------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `cacheLayer.ts`, `idempotencyLayer.ts`, `semanticCache.ts`     | Pag-cache ng tugon at idempotency                                                |
| `webhookDispatcher.ts`                                         | Paghahatid ng webhook na nilagdaan ng HMAC                                       |
| `cloudflaredTunnel.ts`, `ngrokTunnel.ts`, `tailscaleTunnel.ts` | Mga tagapamahala ng tunel                                                        |
| `tokenHealthCheck*.ts`, `tokenRefreshCircuit.ts`               | Mga pagsusuri sa kalusugan ng kredensyal sa background at circuit ng pag-refresh |
| `streamingPiiTransform.ts`, `streamingCredentialTransform.ts`  | Streaming response sanitizers                                                    |
| `gracefulShutdown.ts`, `serverLifecycle.ts`                    | Ikot ng buhay ng proseso                                                         |
| `*.stub.ts`                                                    | Ang mga Build-profile stub ay pinalitan ng mga alias sa `next.config.mjs`        |

### `src/lib/db/` — database

| Daan                  | Layunin                                                                                                                                             |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `db/core.ts`          | `getDbInstance()` singleton (WAL journaling)                                                                                                        |
| `db/migrations/`      | May numero, idempotent `.sql` migration (236 na file sa oras ng pagsulat; `check-migration-numbering.mjs` guards numbering)                         |
| `db/migrationRunner/` | runner ng migration                                                                                                                                 |
| `db/adapters/`        | SQLite driver adapters (better-sqlite3, node:sqlite, bun:sqlite, sql.js)                                                                            |
| `db/repositories/`    | SQLite repository na mga pagpapatupad (combos, playground preset, routing config)                                                                   |
| `db/<domain>.ts`      | Humigit-kumulang 175 na mga module ng domain (mga provider, combo, apiKeys, mga setting, paggamit, ...) palaging direktang ini-import — ang mga ito |

### `src/domain/`, `src/server/`, `src/shared/`

| Daan                                                           | Layunin                                                                                                                                                        |
| -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `domain/policyEngine.ts`                                       | Engine ng patakaran                                                                                                                                            |
| `domain/fallbackPolicy.ts`, `lockoutPolicy.ts`, `costRules.ts` | Fallback na desisyon, lockout policy, cost rules                                                                                                               |
| `domain/quotaCache*.ts`, `quotaSnapshot*.ts`                   | Quota cache at pagtitiyaga ng snapshot                                                                                                                         |
| `domain/assessment/`                                           | Pagsusuri ng modelo (assessor, categorizer, self-healer)                                                                                                       |
| `server/authz/`                                                | Awtorisasyon pipeline at bantay ng ruta (`routeGuard.ts`) — tingnan [AUTHZ_GUIDE.md](AUTHZ_GUIDE.md), [ROUTE_GUARD_TIERS.md](../security/ROUTE_GUARD_TIERS.md) |
| `server/origin/`, `server/cors/`                               | Public/MCP/WS pinanggalingan resolution at CORS — tingnan [CORS.md](../security/CORS.md)                                                                       |
| `server/ws/`                                                   | Live na dashboard WebSocket server                                                                                                                             |
| `shared/components/`                                           | Mga bahagi ng dashboard at adaptor sa `packages/ui-kit` — tingnan [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)                                                         |
| `shared/constants/`                                            | Catalog ng provider (`providers.ts`), mga diskarte sa pagruruta, CLI tool, icon map, upstream header denylist, …                                               |
| `shared/validation/`                                           | Zod schemas at mga katulong sa pagpapatunay                                                                                                                    |
| `shared/utils/`                                                | Circuit breaker, API-key auth, fetch timeout, feature flag, …                                                                                                  |
| `shared/middleware/`, `network/`, `services/`, `hooks/`        | Chat admission middleware, network helpers, client services, React hooks                                                                                       |

---

## `open-sse/` — streaming engine workspace

npm workspace `@omniroute/open-sse` (mga 2,390 sinusubaybayang file). Ginagawa nito ang pagproseso ng kahilingan at pagpapatupad ng provider. Pangkalahatang-ideya: [OPEN_SSE_ARCHITECTURE.md](../frameworks/OPEN_SSE_ARCHITECTURE.md).

```
open-sse/
├── handlers/       # Request handlers: chatCore.ts + chatCore/, responses, embeddings, audio, imageGeneration/,
│                   #   videoGeneration/, search/, fal/, mediaGeneration/, sseParser/, responseSanitizer/, …
├── executors/      # Provider-specific HTTP dispatch, registered in executors/registry.ts; base/ holds shared recovery helpers
├── translator/     # Format conversion: request/, response/, helpers/, image/, registry.ts, bootstrap.ts
├── transformer/    # responsesTransformer.ts (Responses API ↔ Chat Completions TransformStream)
├── services/       # Combo routing, rate limits, fallback, caching, usage, token refresh, compression (see below)
├── config/         # Provider registry (config/providers/registry/<id>/), constants, model/media registries
├── mcp-server/     # MCP server: tools/, schemas/, toolSearch/, transports, audit, scopes, __tests__/
├── utils/          # Stream, error, TLS, proxy-fetch and logging utilities
├── vendor/         # codex-chatgpt-web/ — vendored adapter (provenance in vendor.json)
├── lib/            # DeepSeek proof-of-work worker and hash
├── shared/         # zedAuth.ts
├── index.ts        # Workspace entry
└── package.json · tsconfig.json · types.d.ts
```

### `open-sse/services/`

| Daan                                                                                           | Layunin                                                                                                                                                           |
| ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `combo.ts` + `combo/`                                                                          | Combo routing strategies — see [AUTO-COMBO.md](../routing/AUTO-COMBO.md)                                                                                          |
| `autoCombo/`                                                                                   | Auto-Combo scoring at mode pack                                                                                                                                   |
| `accountFallback.ts` + `accountFallback/`                                                      | Cooldown ng koneksyon at lockout ng modelo — tingnan ang [RESILIENCE_GUIDE.md](RESILIENCE_GUIDE.md)                                                               |
| `rateLimitManager.ts` + `rateLimitManager/`                                                    | Rate-limit tracking at pag-parse ng header                                                                                                                        |
| `compression/`                                                                                 | Mga compression engine (`engines/`), rule pack (`rules/`), `eval/`, `harness/`, `riskGate/` — tingnan [COMPRESSION_GUIDE.md](../compression/COMPRESSION_GUIDE.md) |
| `tokenRefresh/`, `usage/`, `cache/`, `admission/`, `sessionPool/`, `codexAccount/`, `routing/` | Pag-refresh ng token, accounting sa paggamit, pag-cache, admission lane, session pool, Codex account, routing helper                                              |
| `__tests__/`                                                                                   | Co-located Vitest suites (kinuha ng mga Vitest config)                                                                                                            |
| `AGENTS.md`                                                                                    | Gabay sa ahente para sa folder na ito                                                                                                                             |

Pattern: ang isang malaking module `X.ts` sa tabi ng isang folder `X/` ay nangangahulugan na ang module ay nahati sa mas maliliit na file (`handlers/chatCore.ts` + `handlers/chatCore/`, `services/combo.ts` + `services/combo/`).

### `open-sse/mcp-server/`

| Daan                  | Layunin                                                                                                    |
| --------------------- | ---------------------------------------------------------------------------------------------------------- |
| `server.ts`           | MCP server lifecycle                                                                                       |
| `httpTransport.ts`    | Streamable HTTP at SSE na transportasyon                                                                   |
| `scopeEnforcement.ts` | Mga pagsusuri sa saklaw ng bawat tool                                                                      |
| `audit.ts`            | Tool-call audit logging                                                                                    |
| `schemas/`            | Mga kahulugan at saklaw ng tool                                                                            |
| `tools/`              | Mga pagpapatupad ng tool (memorya, kasanayan, compression, ...)                                            |
| `toolSearch/`         | Paghahanap ng gamit                                                                                        |
| `README.md`           | Mga tala sa panloob na arkitektura; ang buong catalog ay nasa [MCP-SERVER.md](../frameworks/MCP-SERVER.md) |

---

## `packages/` — npm workspaces

| Daan                     | Layunin                                                                                                                                                                                                                                                                                                                                                 |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/ui-kit/`       | `@omniroute/ui-kit`: nagbebenta ng snapshot ng Keak CI UI Kit, na ginamit bilang pinagmulan. Pins `UPSTREAM.md` ang upstream commit, inililista ng `PATCHES.md` ang mga lokal na patch. `src/` ay sini-sync lamang ng `scripts/dev/sync-ui-kit.sh` at binabantayan ng `npm run check:ui-kit-snapshot`. Tingnan ang [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) |
| `packages/browser-pool/` | `@omniroute/browser-pool`: mga interface at pagpapatupad ng browser-pool (`packages/browser-pool/src/index.ts`, `packages/browser-pool/src/interfaces.ts`). Nakalista sa `workspaces`; ang runtime browser pool na ginagamit ng gateway ay nakatira sa `open-sse/services/`                                                                             |

## `@omniroute/` — hiwalay na na-publish na mga pakete

Hindi ito mga npm workspace. Ang bawat isa ay may sariling `package.json` at lockfile; nagpapadala ang folder sa `omniroute` tarball (`files: ["@omniroute/"]`).

| Daan                             | Layunin                                                                                                                                            |
| -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@omniroute/opencode-plugin/`    | OpenCode plugin (pagtuklas ng modelo, `/connect` auth); ginagamit ng `omniroute setup-opencode` — tingnan [OPENCODE.md](../frameworks/OPENCODE.md) |
| `@omniroute/opencode-plugin-v2/` | OpenCode plugin para sa v2 Pangako API — tingnan [OPENCODE-V2-PLUGIN.md](../guides/OPENCODE-V2-PLUGIN.md)                                          |
| `@omniroute/opencode-provider/`  | Static config generator; minarkahang hindi na ginagamit sa sarili nitong `package.json` pabor sa `opencode-plugin`                                 |

---

## `bin/` — CLI at ops script

| Daan                                                                        | Layunin                                                                                               |
| --------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `omniroute.mjs`                                                             | Pangunahing CLI entry (`omniroute serve`, `setup`, `doctor`, `providers`, `combo`, …)                 |
| `reset-password.mjs`                                                        | `omniroute-reset-password` binary                                                                     |
| `mcp-server.mjs`                                                            | MCP stdio entry point                                                                                 |
| `antigravity-bridge.mjs`, `chatgpt-web-codex-mcp.mjs`                       | Pantulong na tulay / MCP entry point                                                                  |
| `aliasResolver.mjs`, `aliasResolverHook.mjs`                                | ESM solve hook na nagmamapa ng mga tsconfig path alias para sa mga pandaigdigang pag-install          |
| `nodeRuntimeSupport.mjs`                                                    | Sinusuportahang pagsusuri ng bersyon Node.js                                                          |
| `snapshot-data.sh`, `restore-data.sh`, `restore-policies.sh`, `rollback.sh` | Mga script sa pagbawi ng insidente ng self-host (share `_ops-common.sh`)                              |
| `cold-start-bench.sh`                                                       | Cold-start benchmark — tingnan [PERF_BASELINE.md](../ops/PERF_BASELINE.md)                            |
| `cli/commands/`                                                             | Isang module sa bawat CLI command (mga 100, kasama ang `setup-*` integrations)                        |
| `cli/api-commands/`                                                         | Binuo mula sa `docs/openapi.yaml` ni `npm run build:cli-api` — huwag i-edit                           |
| `cli/locales/`                                                              | CLI message catalogs (67 locale)                                                                      |
| `cli/tui/`, `cli/tui-components/`                                           | Terminal UI                                                                                           |
| `cli/tray/`                                                                 | System tray at autostart (Windows PowerShell backend, systray on macOS/Linux)                         |
| `cli/runtime/`                                                              | Native runtime resolution (`sqliteRuntime.mjs`, `magicBytes.mjs`), process supervisor                 |
| `cli/*.mjs`                                                                 | Mga nakabahaging katulong (args, API client, data dir, encryption, provider store, settings store, …) |
| `cli/README.md`, `cli/CONVENTIONS.md`                                       | CLI internals at mga kumbensyon                                                                       |

Tingnan ang [CLI-TOOLS.md](../reference/CLI-TOOLS.md) at [CLI-COMPANION.md](../guides/CLI-COMPANION.md).

## `electron/` — desktop app

| Daan                                                       | Layunin                                                                           |
| ---------------------------------------------------------- | --------------------------------------------------------------------------------- |
| `main.js`                                                  | Electron pangunahing proseso (window, naka-embed na server, tray, mga update)     |
| `preload.js`                                               | IPC bridge na nakalantad sa renderer                                              |
| `lib/`                                                     | Window lifecycle, kahandaan ng server, health watchdog, remote-server preferences |
| `remoteServerPrompt*.js`, `assets/remoteServerPrompt.html` | Remote-server prompt window                                                       |
| `processTree.js`, `sqlite-inspection.js`                   | Child-process cleanup at SQLite inspection helpers                                |
| `package.json` / `package-lock.json`                       | electron-builder config at Electron dependencies                                  |
| `assets/`                                                  | Mga icon ng app at tray (`.ico`, `.icns`, `.png`)                                 |
| `README.md`                                                | Panloob na mga tala — tingnan [ELECTRON_GUIDE.md](../guides/ELECTRON_GUIDE.md)    |

## `public/` — static na asset

| Daan                                        | Layunin                                                                                                                            |
| ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `providers/`                                | Mga logo ng provider na ni-load ng id (`/providers/<id>.svg`); pinanggalingan sa `config/quality/provider-assets-provenance.jsonl` |
| `favicon.*`, `apple-touch-icon.*`, `icon-*` | Mga icon ng browser at PWA                                                                                                         |
| `sw.js`                                     | Service worker — tingnan [PWA_GUIDE.md](../guides/PWA_GUIDE.md)                                                                    |
| `openapi.yaml`                              | Kopya ng `docs/openapi.yaml` na nabuo ng `npm run gen:public-openapi`                                                              |
| `images/`, `sponsors/`, `deyin.svg`         | Mga tier-flow diagram, banner ng sponsor, README artwork                                                                           |

## `skills/` — Mga Kasanayan sa Ahente

46 na kasanayan, isang folder bawat isa ay may `SKILL.md` (`cli-*`, `omni-*`, `config-codex-cli`, `ponytail`), plus `skills/README.md`. Binabasa sila `src/lib/agentSkills/catalog.ts` sa runtime at inilalantad ang mga ito sa pamamagitan ng `/api/agent-skills`, MCP at A2A. Karamihan sa mga manifest ay nabuo ng `src/lib/agentSkills/generator.ts` (`scripts/skills/generate-agent-skills.mjs`; `npm run check:agent-skills-sync` checks for drift). Tingnan ang [AGENT-SKILLS.md](../frameworks/AGENT-SKILLS.md).

---

## `scripts/` — build, gate at tooling

Mga 435 na sinusubaybayang file. Napupunta ang mga bagong script sa isa sa mga subfolder na pinapayagan ng `AGENTS.md`; ang one-off na code ay napupunta sa `scripts/ad-hoc/`.

```
scripts/
├── check-permissions.sh   # Container ENTRYPOINT (copied to /app by the Dockerfile)
├── postinstall.mjs        # Native-runtime warm-up run after scripts/build/postinstall.mjs
├── start-ws-server.mjs    # Starts the live-dashboard WebSocket server as a separate process
├── build/                 # Build, standalone assembly, npm pack/publish, postinstall, MITM, Electron prep
├── check/                 # Quality gates behind most `npm run check:*` scripts; lib/ holds shared helpers
├── quality/               # Ratchets, gate manifest, impact map, mutation tooling, release acceptance
├── ci/                    # Steps invoked only by workflows (Docker publish, Release-Green, scanners)
├── dev/                   # Dev runners (run-next, Playwright/protocol/ecosystem runners) and runtime helpers shipped in the package
├── docs/                  # README SVG/diagram generators, OpenAPI module, provider reference, wiki sync
├── i18n/                  # UI and docs translation pipeline, coverage checks, glossary/, lib/
├── release/               # Changelog aggregation, contributors, merge train, LTS cut, publish verification
├── ops/                   # Canary deploy, OpenCode free relay, runner janitor, allowlist sync
├── perf/                  # Benchmarks and one-off performance A/B scripts
├── cli/                   # CLI tooling (API-command generator, SSO, CLI smoke tests, media MCP)
├── homolog/               # Homologation against a running instance + promptfoo config generation
├── features/              # Feature-triage engine and its lib/
├── router-eval/           # Offline router evaluation (`npm run eval:router*`)
├── compression/           # Compression benchmark (`npm run bench:compression`, runs on Bun)
├── compression-eval/      # Compression quality evaluation (`npm run eval:compression`)
├── devin-bridge/          # Shell entry points for the Devin bridge (build, launch, tests)
├── docker/                # Base-path patching for the standalone server inside containers
├── integrations/          # MarkItDown MCP launchers — see docs/integrations/MARKITDOWN_MCP.md
├── launchers/             # Double-click launchers and desktop-shortcut creators (Windows/macOS/Linux)
├── packs/                 # Optional-pack manifest and installer (shipped in the npm package)
├── test/                  # Live smoke scripts (combo-live, OpenCode/ChatGPT Web)
├── sre/                   # On-call rotation, log redaction, TCP close analyzer
├── vps/                   # Start/stop the release runner
├── skills/                # Agent Skills generator CLI
├── research/              # Free-tier budget card SVG generator
└── ad-hoc/                # One-shot diagnostics and migrations
```

Mga madalas na ginagamit na entry point:

| Script                                                              | Layunin                                                                                                                 |
| ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `dev/run-next.mjs`                                                  | `npm run dev` / `npm start` runner                                                                                      |
| `build/build-next-isolated.mjs`                                     | Bumubuo ng Next.js pagkatapos ng native dependency check sa `npm run build` at `npm run build:fast`                     |
| `build/colocate-standalone.mjs`                                     | Bini-bundle ang mga standalone na manggagawa pagkatapos magtagumpay ang Next.js sa `npm run build`                      |
| `build/prepublish.ts`                                               | `npm run build:cli`: tinitipon ang npm `dist/`                                                                          |
| `build/postinstall.mjs`                                             | npm `postinstall` hook                                                                                                  |
| `build/publicOpenApi.mjs`                                           | `npm run gen:public-openapi`                                                                                            |
| `docs/gen-provider-reference.ts`                                    | `npm run gen:provider-reference` (muling bumubuo PROVIDER_REFERENCE.md)                                                 |
| `docs/gen-openapi-module.mjs`                                       | `npm run build:docs` (bumubuo ng `src/app/docs/lib/openapi.generated.ts`)                                               |
| `i18n/run-translation.mjs`                                          | `npm run i18n:run` (mga salamin ng doc)                                                                                 |
| `i18n/generate-route-namespaces.mjs`                                | `npm run gen:i18n-routes`                                                                                               |
| `release/aggregate-changelog.mjs`                                   | Tinupi ang mga `changelog.d/` fragment sa `CHANGELOG.md`                                                                |
| `check/check-fabricated-docs.mjs`                                   | `npm run check:fabricated-docs` (gate ng katumpakan ng doc)                                                             |
| `check/check-tracked-artifacts.mjs`                                 | `npm run check:tracked-artifacts` (bina-block ang mga sinusubaybayang root `_*` path)                                   |
| `quality/check-quality-ratchet.mjs`                                 | `npm run quality:ratchet` (metric ratchet laban sa `config/quality/`)                                                   |
| `dev/run-playwright-tests.mjs`                                      | `npm run test:e2e`                                                                                                      |
| `dev/run-protocol-clients-tests.mjs`, `dev/run-ecosystem-tests.mjs` | `npm run test:protocols:e2e`, `npm run test:ecosystem`                                                                  |
| `dev/new-worktree.sh`                                               | Lumilikha ng isang nakahiwalay na worktree ng pag-unlad — tingnan [WORKTREE_ISOLATION.md](../ops/WORKTREE_ISOLATION.md) |
| `dev/sync-ui-kit.sh`                                                | Sini-sync `packages/ui-kit/src` sa isang naka-pin na upstream commit                                                    |

Imbentaryo ng gate at mga patakaran: [QUALITY_GATES.md](QUALITY_GATES.md).

## `config/` — versioned configuration at gate state

| Daan                                     | Layunin                                                                                                                                       |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `i18n.json` / `i18n-schema.json`         | Mga sinusuportahang lokal (pinagmulan ng bilang ng lokal) at ang kanilang schema                                                              |
| `payloadRules.json`                      | Mga panuntunan sa upstream payload (`open-sse/services/payloadRules.ts`)                                                                      |
| `cli-tools-manifest.json`                | Manifest ng integrable CLI tools (`bin/cli/cli-manifest.mjs`)                                                                                 |
| `alibaba-free-tier-allowlist.json`       | Alibaba free-tier model allowlist                                                                                                             |
| `ci/toolchain.json`                      | CI toolchain na mga bersyon                                                                                                                   |
| `quality/quality-baseline.json`          | Multi-metric na ratchet baseline (saklaw, mga babala, pagdoble, …)                                                                            |
| `quality/*-baseline.json`                | Mga nakapirming baseline para sa mga indibidwal na gate (kumplikado, pagdoble, laki ng file, mga hiwa ng typecheck, pagtuklas ng pagsubok, …) |
| `quality/*-allowlist.json`               | Mga gate allowlist (mga dependency, lisensya, AI attribution, nakalimutang kapatid na pagsubok, …)                                            |
| `quality/eslint-suppressions.json`       | Inilapat ng `npm run lint` ang mga frozen na pagsugpo ESLint                                                                                  |
| `quality/gate-manifest.json`             | Ang gate manifest ay sinuri ni `scripts/quality/gate-manifest.mjs`                                                                            |
| `quality/vitest-exclusions.json`         | Imbentaryo ng quarantine para sa `vitest.quarantine.config.ts`                                                                                |
| `quality/skill-templates/`               | Ang mga template ng Canonical SKILL.md ay sinuri ng `scripts/quality/check-skill-contract.mjs`                                                |
| `quality/release-acceptance.schema.json` | Schema ng ebidensiya sa pagtanggap ng paglabas — tingnan [QUALITY_EVIDENCE_CONTRACT.md](QUALITY_EVIDENCE_CONTRACT.md)                         |
| `release/`                               | Changelog reconciliations at ang wreq-js native manifest, imbentaryo ng lisensya at mga abiso                                                 |

## `changelog.d/` — changelog fragment

Ang isang PR ay nagdaragdag ng isang fragment sa halip na i-edit `CHANGELOG.md`: `features/`, `fixes/` o `maintenance/`, pinangalanang `<PR-number>-<slug>.md`. Sa oras ng paglabas, tinitiklop `scripts/release/aggregate-changelog.mjs` ang mga ito sa `CHANGELOG.md` at tinatanggal ang mga ito; pinapatunayan sila `npm run check:changelog-integrity`. Mga detalye sa `changelog.d/README.md`.

---

## `docs/` — pampublikong dokumentasyon

Ang mga seksyong nakalista sa `source.config.ts` ay nagsasama-sama sa `/docs` site (na may ilang mga pahina ng seguridad na operator-lamang na hindi kasama); Itinatakda `docs/meta.json` ang pagkakasunod-sunod ng sidebar. Magsimula sa [README.md](../README.md).

| Daan                         | Mga nilalaman                                                                                                                                                            |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `getting-started/`           | Mabilis na pagsisimula, self-host, mga provider, libreng tier, Auto-Combo at mga gabay sa web-cookie                                                                     |
| `guides/`                    | Mga gabay sa operator at developer: setup, Docker, Electron, PWA, Termux, CLIs, i18n, pag-troubleshoot, gabay sa gumagamit                                               |
| `architecture/`              | Arkitektura, codebase reference, modification recipe, authz, resilience, quality gates, design system, this map                                                          |
| `reference/`                 | API reference, environment variable, feature flag, CLI tool, libreng tier, nabuong provider reference, inalis na provider                                                |
| `frameworks/`                | MCP, A2A, ACP, kasanayan, memorya, plugin, cloud agent, webhooks, evals, log export, Radar, Playground, …                                                                |
| `routing/`                   | Auto-Combo, reasoning replay/routing, pagbabahagi ng quota, hagdan ng subscription, mahigpit na zero-cost, …                                                             |
| `security/`                  | Mga guardrail, error sanitization, CORS, SSO, patakaran sa paglabas, mga tier ng bantay sa ruta, supply chain, …                                                         |
| `compression/`               | Gabay sa compression, mga makina, RTK, format ng panuntunan, mga pack ng wika, pag-edit ng konteksto                                                                     |
| `ops/`                       | Release flow, branching, merge train, deployment (VM, Fly.io, Kubernetes), database, mga proxy, worktree, detalye ng Hard Rules                                          |
| `providers/`                 | Mga gabay sa bawat provider (Claude Code, ChatGPT Web, Cursor, GitHub Copilot, …)                                                                                        |
| `comparison/`                | OmniRoute kumpara sa mga alternatibo                                                                                                                                     |
| `integrations/`              | Mga tala sa pagsasama (fal.ai native, MarkItDown MCP); hindi pinagsama-sama sa `/docs`                                                                                   |
| `openapi.yaml`               | OpenAPI pinagmulan; nagpapakain ng `src/app/docs/lib/openapi.generated.ts`, `public/openapi.yaml` at `bin/cli/api-commands/`                                             |
| `diagrams/`                  | Mga pinagmumulan ng sirena (`.mmd`), na-render na SVGs (`exported/`) at README SVGs mula sa `scripts/docs/gen-readme-*`                                                  |
| `assets/`                    | Language-flag SVGs at iba pang README asset                                                                                                                              |
| `screenshots/`               | Mga screenshot na ginamit ng README at mga gabay                                                                                                                         |
| `i18n/`                      | Mga isinaling salamin: isang folder sa bawat lokal (66) na may mga root doc at isang `docs/` subset; ginawa ng `npm run i18n:run` — tingnan [I18N.md](../guides/I18N.md) |
| pinakamataas na antas `*.md` | `README.md` (doc index), `DEVELOPER-ENVIRONMENT.md` at ilang mga standalone na tala                                                                                      |

Mga pangunahing entry point: [ARCHITECTURE.md](ARCHITECTURE.md), [CODEBASE_DOCUMENTATION.md](CODEBASE_DOCUMENTATION.md), [MODIFICATION_SCENARIOS.md](MODIFICATION_SCENARIOS.md), [ENVIRONMENT.md](../reference/ENVIRONMENT.md), [PROVIDER_REFERENCE.md](../reference/PROVIDER_REFERENCE.md) (binuo ng `npm run gen:provider-reference`).

---

## `tests/` — test suite

Humigit-kumulang 9,670 na sinusubaybayang mga file. Ang mga test file ay nabibilang dito, hindi sa root ng proyekto. Mga pagbubukod: ang co-located na mga `__tests__/` folder sa `src/` at `open-sse/` na kinokolekta ng mga Vitest config.

| Daan                                                   | Mga nilalaman                                                                                                                                                                                                  | mananakbo                                                                               |
| ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `tests/unit/`                                          | Mga pagsubok sa unit (mahigit 9,000 file): marami sa pinakamataas na antas, kasama ang mga folder ng domain (`ui/`, `compression/`, `build/`, `guardrails/`, `db/`, `cli/`, `api/`, `dashboard/`, `combo/`, …) | Node test runner (`npm run test:unit`); `*.tsx` sa pamamagitan ng `test:vitest:ui`      |
| `tests/unit/serial/`                                   | Ang mga pagsubok na sensitibo sa CPU ay tumatakbo nang may kasabay 1                                                                                                                                           | `npm run test:unit:serial`                                                              |
| `tests/unit/autoCombo/`, `tests/unit/api/**/*.spec.ts` | Vitest suites sa loob ng unit tree                                                                                                                                                                             | `npm run test:vitest`                                                                   |
| `tests/integration/`                                   | Multi-module at DB integration test; `combo-matrix/`, `combo-live/`, `services/`                                                                                                                               | `npm run test:integration`, `test:combo:matrix`, `test:combo:live`, `test:services:int` |
| `tests/e2e/`                                           | Playwright `*.spec.ts` + live na suite `ecosystem.test.ts`, `protocol-clients.test.ts`                                                                                                                         | `npm run test:e2e`, `test:ecosystem`, `test:protocols:e2e`                              |
| `tests/boundary/`                                      | `*.live.test.ts` laban sa isang tumatakbong instance                                                                                                                                                           | `npm run test:boundary:live`                                                            |
| `tests/homolog/`                                       | Mga homologation suite (`api/`, `ui/` na may sarili nitong Playwright config)                                                                                                                                  | `npm run homolog` — tingnan [HOMOLOGATION.md](../ops/HOMOLOGATION.md)                   |
| `tests/load/`                                          | I-load at ibabad ang mga script (k6)                                                                                                                                                                           | Gabi-gabing resilience workflow                                                         |
| `tests/_setup/`                                        | `--import` / setup file (nakahiwalay na data dir, egress guard, Vitest UI polyfills)                                                                                                                           | Kinarga ng mga runners                                                                  |
| `tests/_helpers/`, `tests/helpers/`                    | Mga nakabahaging test helper (mga gintong snapshot, session ng pamamahala, …)                                                                                                                                  | Na-import sa pamamagitan ng mga pagsubok                                                |
| `tests/fixtures/`                                      | Fixture data at child-process fixtures                                                                                                                                                                         | Na-import sa pamamagitan ng mga pagsubok                                                |
| `tests/snapshots/`                                     | Mga gintong file para sa `tests/helpers/goldenSnapshot.ts`                                                                                                                                                     | Na-import sa pamamagitan ng mga pagsubok                                                |
| `tests/manual/`                                        | `.http` file para sa mga manu-manong REST na tawag                                                                                                                                                             | Manwal                                                                                  |
| `tests/security/`                                      | Mga script ng shell ng seguridad                                                                                                                                                                               | Manual / unit-test fixtures                                                             |
| `tests/types/`                                         | Mga fixture ng kontrata sa antas ng uri                                                                                                                                                                        | —                                                                                       |

Buong matrix: `CONTRIBUTING.md` → "Mga Running Test" at [COVERAGE_PLAN.md](../ops/COVERAGE_PLAN.md).

---

## `deploy/` — Kubernetes

| Daan                                               | Layunin                                                                                                              |
| -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `deploy/helm/omniroute/`                           | Helm chart (`Chart.yaml`, `values.yaml`, mga template para sa pag-deploy, serbisyo, pagpasok, PVC, lihim, configmap) |
| `deploy/kubernetes/base/`                          | Kustomize base (namespace, deployment, serbisyo, PVC, configmap, `secret.example.yaml`)                              |
| `deploy/kubernetes/overlays/k3s/`, `overlays/k8s/` | Mga overlay na partikular sa cluster (ingress, storage class, resources, probe)                                      |

Tingnan ang [KUBERNETES_DEPLOYMENT_GUIDE.md](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).

## `docker/` — pantulong na mga larawan

| Daan                                | Layunin                                                                                                                              |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `docker/chatgpt-web-codex-browser/` | Walang ulo na imahe ng browser na may CDP proxy para sa ChatGPT Web executor — tingnan [CHATGPT_WEB.md](../providers/CHATGPT_WEB.md) |
| `docker/devin-bridge/`              | Devin bridge image, compose file, mocks at network guard                                                                             |
| `docker/vnc-browser/`               | Chromium na may VNC para sa mga interactive na session ng browser                                                                    |

Ang pangunahing larawan ay ang ugat na `Dockerfile`; tingnan [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md).

## `contrib/` — na mga recipe ng komunidad (hindi opisyal na suportado)

| Daan                    | Layunin                                                                                                                                             |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `contrib/podman/`       | Mga quadlet ng Podman (lalagyan, dami, network, Redis)                                                                                              |
| `contrib/vps/`          | VPS `compose.yaml` + `.env.example`                                                                                                                 |
| `contrib/windows/`      | `.bat` launcher para sa pagtakbo mula sa isang Windows checkout                                                                                     |
| `contrib/session-sync/` | README para sa isang third-party na session-sync na extension ng browser — tingnan [SESSION-SYNC-EXTENSION.md](../guides/SESSION-SYNC-EXTENSION.md) |

## `examples/`

| Daan                            | Layunin                                                                         |
| ------------------------------- | ------------------------------------------------------------------------------- |
| `examples/omniroute-cmd-hello/` | Minimal na command plugin — tingnan [PLUGINS.md](../frameworks/PLUGINS.md)      |
| `examples/plugins/`             | Mga halimbawang plugin: langfuse, request-logger, theme-manager, welcome-banner |
| `examples/quickstart/`          | Mga snippet ng kliyente: curl, Node.js (axios), PHP, Python                     |

---

## `.github/` — GitHub integration

| Daan                                                         | Layunin                                                                                                                                                                                                                                                                                            |
| ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `.github/workflows/`                                         | CI (`ci.yml`, `quality.yml`, `build.yml`), mga pag-scan sa seguridad (`codeql.yml`, `semgrep.yml`, `scorecard.yml`, `dast-smoke.yml`), mga naka-iskedyul na `nightly-*.yml` suite, pag-publish (`npm-publish.yml`, `docker-publish.yml`, `electron-release.yml`), release at maintenance workflows |
| `.github/actions/npm-ci-retry/`                              | Pinagsama-samang pagkilos: `npm ci` na may cache at subukang muli                                                                                                                                                                                                                                  |
| `.github/actions/prepare-unit-storage/`                      | Pinagsama-samang pagkilos: nagpapalaya ng espasyo sa disk ng runner, pagkatapos ay nag-i-install ng mga dependency                                                                                                                                                                                 |
| `.github/ISSUE_TEMPLATE/`                                    | Mga form ng isyu sa bug, feature at saklaw ng pagsubok                                                                                                                                                                                                                                             |
| `.github/pull_request_template.md`, `PULL_REQUEST_TEMPLATE/` | Default na template PR at mga variant bugfix/feature                                                                                                                                                                                                                                               |
| `.github/CODEOWNERS`, `FUNDING.yml`, `dependabot.yml`        | Mga may-ari ng code, mga link sa sponsorship, mga update sa dependency                                                                                                                                                                                                                             |
| `.github/labels.yml`                                         | Inilapat ng `npm run labels:sync` ang mga kahulugan ng label                                                                                                                                                                                                                                       |
| `.github/copilot-instructions.md`                            | GitHub Copilot na mga tagubilin (isang ibabaw ng tagubilin ng ahente)                                                                                                                                                                                                                              |

CI mapa ng trabaho: [QUALITY_GATES.md](QUALITY_GATES.md).

## `.husky/` — git hook

| file         | Layunin                                                                                                                                |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| `pre-commit` | Git identity check, lint-staged, gate manifest, docs sync, any-budget, type-scale ratchet, tracked-artifacts at ui-kit snapshot checks |
| `commit-msg` | `scripts/check/check-ai-attribution.mjs` sa commit message                                                                             |
| `pre-push`   | Sadyang magaan: isang PATH/npm sanity check na lumalabas sa 0                                                                          |

Ang hook runtime sa `.husky/_/` ay nabuo sa pag-install at hindi sinusubaybayan.

---

## Mga tip sa pag-navigate

- **Bagong kontribyutor?** `CONTRIBUTING.md` → `AGENTS.md` → [ARCHITECTURE.md](ARCHITECTURE.md) → [CODEBASE_DOCUMENTATION.md](CODEBASE_DOCUMENTATION.md).
- **Pagbabago ng isang bagay na karaniwan** (provider, ruta, DB module, MCP tool, A2A skill)? Sundin ang [MODIFICATION_SCENARIOS.md](MODIFICATION_SCENARIOS.md).
- **Pagdaragdag ng provider?** Suriin muna [REMOVED_PROVIDERS.md](../reference/REMOVED_PROVIDERS.md), pagkatapos ay i-cross-check [PROVIDER_REFERENCE.md](../reference/PROVIDER_REFERENCE.md).
- **Tumatakbo nang lokal?** [SETUP_GUIDE.md](../guides/SETUP_GUIDE.md).
- **Nagde-deploy?** [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md), [SELF_HOST_GUIDE.md](../getting-started/SELF_HOST_GUIDE.md), [VM_DEPLOYMENT_GUIDE.md](../ops/VM_DEPLOYMENT_GUIDE.md), [FLY_IO_DEPLOYMENT_GUIDE.md](../ops/FLY_IO_DEPLOYMENT_GUIDE.md), [KUBERNETES_DEPLOYMENT_GUIDE.md](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).
- **Pinakawalan?** [RELEASE_CHECKLIST.md](../ops/RELEASE_CHECKLIST.md).
- **Nabigo ang isang de-kalidad na gate?** [QUALITY_GATES.md](QUALITY_GATES.md) at [QUALITY_GATE_PLAYBOOK.md](../ops/QUALITY_GATE_PLAYBOOK.md).

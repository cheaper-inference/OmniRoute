# Repository Map (Malti)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/REPOSITORY_MAP.md) · 🇪🇹 [am](../../../am/docs/architecture/REPOSITORY_MAP.md) · 🇸🇦 [ar](../../../ar/docs/architecture/REPOSITORY_MAP.md) · 🇦🇿 [az](../../../az/docs/architecture/REPOSITORY_MAP.md) · 🇧🇬 [bg](../../../bg/docs/architecture/REPOSITORY_MAP.md) · 🇧🇩 [bn](../../../bn/docs/architecture/REPOSITORY_MAP.md) · 🇧🇦 [bs](../../../bs/docs/architecture/REPOSITORY_MAP.md) · 🇨🇿 [cs](../../../cs/docs/architecture/REPOSITORY_MAP.md) · 🇩🇰 [da](../../../da/docs/architecture/REPOSITORY_MAP.md) · 🇩🇪 [de](../../../de/docs/architecture/REPOSITORY_MAP.md) · 🇬🇷 [el](../../../el/docs/architecture/REPOSITORY_MAP.md) · 🇪🇸 [es](../../../es/docs/architecture/REPOSITORY_MAP.md) · 🇪🇪 [et](../../../et/docs/architecture/REPOSITORY_MAP.md) · 🇮🇷 [fa](../../../fa/docs/architecture/REPOSITORY_MAP.md) · 🇫🇮 [fi](../../../fi/docs/architecture/REPOSITORY_MAP.md) · 🇫🇷 [fr](../../../fr/docs/architecture/REPOSITORY_MAP.md) · 🇮🇪 [ga](../../../ga/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [gu](../../../gu/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [ha](../../../ha/docs/architecture/REPOSITORY_MAP.md) · 🇮🇱 [he](../../../he/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [hi](../../../hi/docs/architecture/REPOSITORY_MAP.md) · 🇭🇷 [hr](../../../hr/docs/architecture/REPOSITORY_MAP.md) · 🇭🇺 [hu](../../../hu/docs/architecture/REPOSITORY_MAP.md) · 🇦🇲 [hy](../../../hy/docs/architecture/REPOSITORY_MAP.md) · 🇮🇩 [id](../../../id/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [ig](../../../ig/docs/architecture/REPOSITORY_MAP.md) · 🇮🇹 [it](../../../it/docs/architecture/REPOSITORY_MAP.md) · 🇯🇵 [ja](../../../ja/docs/architecture/REPOSITORY_MAP.md) · 🇬🇪 [ka](../../../ka/docs/architecture/REPOSITORY_MAP.md) · 🇰🇭 [km](../../../km/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [kn](../../../kn/docs/architecture/REPOSITORY_MAP.md) · 🇰🇷 [ko](../../../ko/docs/architecture/REPOSITORY_MAP.md) · 🇱🇹 [lt](../../../lt/docs/architecture/REPOSITORY_MAP.md) · 🇱🇻 [lv](../../../lv/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [ml](../../../ml/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [mr](../../../mr/docs/architecture/REPOSITORY_MAP.md) · 🇲🇾 [ms](../../../ms/docs/architecture/REPOSITORY_MAP.md) · 🇲🇲 [my](../../../my/docs/architecture/REPOSITORY_MAP.md) · 🇳🇵 [ne](../../../ne/docs/architecture/REPOSITORY_MAP.md) · 🇳🇱 [nl](../../../nl/docs/architecture/REPOSITORY_MAP.md) · 🇳🇴 [no](../../../no/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [or](../../../or/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [pa](../../../pa/docs/architecture/REPOSITORY_MAP.md) · 🇵🇭 [phi](../../../phi/docs/architecture/REPOSITORY_MAP.md) · 🇵🇱 [pl](../../../pl/docs/architecture/REPOSITORY_MAP.md) · 🇵🇹 [pt](../../../pt/docs/architecture/REPOSITORY_MAP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/REPOSITORY_MAP.md) · 🇷🇴 [ro](../../../ro/docs/architecture/REPOSITORY_MAP.md) · 🇷🇺 [ru](../../../ru/docs/architecture/REPOSITORY_MAP.md) · 🇱🇰 [si](../../../si/docs/architecture/REPOSITORY_MAP.md) · 🇸🇰 [sk](../../../sk/docs/architecture/REPOSITORY_MAP.md) · 🇸🇮 [sl](../../../sl/docs/architecture/REPOSITORY_MAP.md) · 🇷🇸 [sr](../../../sr/docs/architecture/REPOSITORY_MAP.md) · 🇸🇪 [sv](../../../sv/docs/architecture/REPOSITORY_MAP.md) · 🇰🇪 [sw](../../../sw/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [ta](../../../ta/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [te](../../../te/docs/architecture/REPOSITORY_MAP.md) · 🇹🇭 [th](../../../th/docs/architecture/REPOSITORY_MAP.md) · 🇹🇷 [tr](../../../tr/docs/architecture/REPOSITORY_MAP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/REPOSITORY_MAP.md) · 🇵🇰 [ur](../../../ur/docs/architecture/REPOSITORY_MAP.md) · 🇺🇿 [uz](../../../uz/docs/architecture/REPOSITORY_MAP.md) · 🇻🇳 [vi](../../../vi/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [yo](../../../yo/docs/architecture/REPOSITORY_MAP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/REPOSITORY_MAP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/REPOSITORY_MAP.md)

---

> **Dak li jgħix fejn: kull direttorju tal-ogħla livell traċċat u fajl tal-għeruq, bi skop ta 'linja waħda.**
>
> Uża din il-mappa biex issib triqtek madwar il-codebase, imbagħad segwi l-links għad-dokumenti ddedikati. L-għadd tal-fajls jiġu minn `git ls-files` u jinbidlu ma’ kważi kull rilaxx. Ittrattahom bħala ordnijiet ta 'kobor.

## Siġra tal-ogħla livell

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

Mogħdijiet lokali, iġġenerati jew privati (kollha injorati, qatt ma ġew kommessi, mhux deskritti aktar):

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

## Fajls għeruq

Il-fajls kollha traċċati fl-għerq tar-repożitorju (`git ls-files | grep -v /`), miġbura skont il-funzjoni.

### Dokumentazzjoni tal-proġett

| Fajl                     | Għan                                                                                                   |
| ------------------------ | ------------------------------------------------------------------------------------------------------ |
| `README.md`              | Paġna ta 'destinazzjoni: ħarsa ġenerali tal-karatteristika, bidu ta' malajr, metodi ta 'installazzjoni |
| `CHANGELOG.md`           | Changelog għal kull rilaxx (frammenti minn `changelog.d/` huma mitwija hawn)                           |
| `ROADMAP.md`             | Pjan direzzjonali pubbliku                                                                             |
| `LICENSE`                | MIT licenzja                                                                                           |
| `THIRD_PARTY_NOTICES.md` | Avviżi għal kodiċi ta' parti terza miġbura (pereżempju l-irbit wreq-js)                                |
| `CONTRIBUTING.md`        | Gwida tal-kontributur: setup, kommessi konvenzjonali, matriċi tat-test, fluss PR                       |
| `SECURITY.md`            | Politika ta' rappurtar ta' vulnerabbiltà                                                               |
| `CODE_OF_CONDUCT.md`     | Aspettattivi tal-imġieba tal-Komunità                                                                  |
| `llm.txt`                | Sommarju tal-proġett b'test sempliċi għal LLM crawlers u assistenti                                    |

### Istruzzjonijiet għall-assistent AI

| Fajl        | Għan                                                                                              |
| ----------- | ------------------------------------------------------------------------------------------------- |
| `AGENTS.md` | Sors waħdieni tal-verità għal kull assistent AI : konvenzjonijiet, gradi ta' kwalità, Regoli Hard |
| `CLAUDE.md` | Claude Code-deltas speċifiċi; importazzjonijiet `AGENTS.md`                                       |
| `GEMINI.md` | Deltas speċifiċi għal Gemini; punti lura lejn `AGENTS.md`                                         |

Jeżistu wkoll gwidi mdaħħla ħdejn il-kodiċi li jiddeskrivu: `open-sse/services/AGENTS.md` u `src/lib/db/AGENTS.md`.

### Manifesti tal-pakkett u toolchain Node

| Fajl                       | Għan                                                                                                |
| -------------------------- | --------------------------------------------------------------------------------------------------- |
| `package.json`             | manifest npm: skripts, dipendenzi, `engines`, `workspaces`, `files` ippubblikat                     |
| `package-lock.json`        | Siġra tad-dipendenza msakkra                                                                        |
| `pnpm-workspace.yaml`      | Lista tal-ispazju tax-xogħol pnpm (`packages/*`, `open-sse`) u lista ta' permessi ta' bini indiġeni |
| `.npmrc` / `.npmignore`    | npm config u ippubblika esklużjonijiet                                                              |
| `.node-version` / `.nvmrc` | Pinnijiet tal-verżjoni tan-node għall-maniġers tal-verżjoni                                         |
| `flake.nix` / `flake.lock` | Nix dev shell u lock tagħha                                                                         |
| `Makefile`                 | `make` shortcuts li jiddelegaw lill-scripts npm                                                     |

### TypeScript, Next.js u docs build

| Fajl                                      | Għan                                                                                  |
| ----------------------------------------- | ------------------------------------------------------------------------------------- |
| `tsconfig.json`                           | Bażi TypeScript konfig u psewdonimi tal-passaġġ (`@/*`, `@omniroute/open-sse`)        |
| `tsconfig.typecheck-core.json`            | `npm run typecheck:core` slice                                                        |
| `tsconfig.typecheck-noimplicit-core.json` | `npm run typecheck:noimplicit:core` (strict `noImplicitAny`) slice                    |
| `tsconfig.typecheck-api.json`             | API-route typecheck slice (`scripts/check/check-api-typecheck.mjs`)                   |
| `tsconfig.typecheck-dashboard.json`       | Dashboard typecheck slice (`npm run check:dashboard-typecheck`)                       |
| `tsconfig.build.json`                     | Kontroll tat-tip tal-produzzjoni (`npm run typecheck:build`, `check:build-typecheck`) |
| `tsconfig.mitm.json`                      | MITM build config użata minn `scripts/build/buildMitm.mjs`                            |
| `next.config.mjs`                         | konfigurazzjoni Next.js 16 (output waħdu, psewdonimi tal-profil tal-bini)             |
| `source.config.ts`                        | Fumadocs `defineDocs` config: liema sezzjonijiet `docs/` jiġbru `/docs`               |
| `postcss.config.mjs`                      | PostCSS / Tailwind pipeline                                                           |

### Lint u ifformattjar

| Fajl                                      | Għan                                                                                                        |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `eslint.config.mjs`                       | Konfigurazzjoni ċatta ESLint prinċipali (`npm run lint`, ma `config/quality/eslint-suppressions.json`)      |
| `eslint.complexity-ratchets.config.mjs`   | Konfigurazzjoni waħedha użata mill-ratchets tal-kumplessità u l-kumplessità konjittiva f'pass wieħed ESLint |
| `eslint.complexity.config.mjs`            | Konfigurazzjoni waħedha bil-qalba `complexity` + `max-lines-per-function` biss (użata mit-testijiet)        |
| `prettier.config.mjs` / `.prettierignore` | Prettier regoli u esklużjonijiet                                                                            |
| `.editorconfig`                           | Defaults tal-editur (indentazzjoni ta' 2 spazji)                                                            |
| `.markdownlint.json`                      | Lint ta' markdown konsultattiv (`npm run lint:md`)                                                          |
| `.vale.ini`                               | Advisory prose lint (`npm run lint:prose`), vokabularju fiż- `.vale/`                                       |

### Testijiet, evalwazzjoni u kopertura

| Fajl                          | Għan                                                                                                 |
| ----------------------------- | ---------------------------------------------------------------------------------------------------- |
| `vitest.config.ts`            | jsdom Vitest suite: `npm run test:vitest:ui` (dashboard `.tsx`, ganċijiet, testijiet memory/skills ) |
| `vitest.mcp.config.ts`        | Node Vitest suite: `npm run test:vitest` (MCP server, autoCombo, combo, API `.spec.ts`)              |
| `vitest.quarantine.config.ts` | Imexxi l-fajls tal-kwarantina elenkati `config/quality/vitest-exclusions.json`                       |
| `vitest.e2e-live.config.ts`   | Live-server Vitest suites (`tests/e2e/ecosystem.test.ts`, `tests/e2e/protocol-clients.test.ts`)      |
| `playwright.config.ts`        | Playwright E2E (`tests/e2e/**/*.spec.ts`, `npm run test:e2e`)                                        |
| `stryker.conf.mjs`            | Ittestjar tal-mutazzjoni Stryker (`npm run test:mutation`; jikkalkula `tap.testFiles` minn `mutate`) |
| `stryker.disablebail.mjs`     | Varjant Stryker mingħajr pleġġ, għal kejl ta' redundancy test                                        |
| `promptfooconfig.yaml`        | promptfoo LLM-suite tas-sigurtà                                                                      |
| `codecov.yml`                 | Issettjar tal-kopertura tal-garża Codecov                                                            |

### Docker u deployment

| Fajl                              | Għan                                                                                  |
| --------------------------------- | ------------------------------------------------------------------------------------- |
| `Dockerfile`                      | Immaġini f'diversi stadji (`builder` → `runner-base` → `runner-web` / `runner-cli*`)  |
| `Dockerfile.bun`                  | Immaġini alternattiva fuq ir-runtime Bun (mibnija minn `docker-publish.yml`)          |
| `docker-compose.yml`              | Kompożizzjoni awtomatika bi profili (bażi, web, cli, host, memorja, cliproxyapi, ...) |
| `docker-compose.prod.yml`         | Istanza separata ta' snapshot tal-produzzjoni fuq il-port 20130                       |
| `docker-compose.selfhost.yml`     | Self-host loopback b'kmand wieħed (pari ma' `.env.selfhost.example`)                  |
| `docker-compose.ollama-local.yml` | Docker OmniRoute titkellem ma' host-native Ollama                                     |
| `.dockerignore`                   | Docker build-context esklużjonijiet                                                   |
| `fly.toml`                        | Konfigurazzjoni tal-app Fly.io (port 20128, volum `/data` )                           |

### Bots tas-sigurtà, tal-katina tal-provvista u tar-repożitorju

| Fajl                                         | Għan                                                                                     |
| -------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `.gitleaks.toml`                             | regoli u allowlists ta' gitleaks secret-scan                                             |
| `.trivyignore`                               | Soppressjonijiet tar-riskju aċċettati għall-iskannjar tal-immaġni tal-kontenitur         |
| `.zizmor.yml`                                | zizmor GitHub Azzjonijiet security-audit config                                          |
| `socket.yml`                                 | Konfigurazzjoni tal-app Socket.dev (passaġġ jinjora; mhux gate CI )                      |
| `sonar-project.properties`                   | SonarQube/SonarCloud project config                                                      |
| `knip.json`                                  | Knip mhux użata files/exports/deps config (feeds `npm run check:dead-code`)              |
| `.size-limit.json`                           | Baġits ta' daqs ta' mazz                                                                 |
| `.mergify.yml`                               | Għaqda konfigurazzjoni merge-queue                                                       |
| `.coderabbit.yaml`                           | CodeRabbit review config                                                                 |
| `.cbmignore`                                 | Injora l-lista għall-indiċi tal-kodiċi codebase-memory-mcp                               |
| `.gitignore` / `.gitattributes` / `.mailmap` | Injora r-regoli, it-truf tal-linja LF għall-iskripts, l-identitajiet tal-awturi kanoniċi |

### Mudelli tal-ambjent, stat u għalf

| Fajl                        | Għan                                                                                    |
| --------------------------- | --------------------------------------------------------------------------------------- |
| `.env.example`              | Template kkupjat għal `.env` mal-ewwel installazzjoni; lista ta' referenza ta' vars env |
| `.env.selfhost.example`     | Template `docker-compose.selfhost.yml`                                                  |
| `.env.homolog.example`      | Mudell għall-omologazzjoni runner (`npm run homolog`)                                   |
| `.env.devin-bridge.example` | Eżempju ta' fajl env għas-setup tal-pont Devin                                          |
| `.i18n-state.json`          | Stat tat-traduzzjoni inkrementali (hashes tas-sors għal kull dokument u lokali)         |
| `news.json`                 | Feed ta' tħabbir lokalizzat (skema v2) moqri mid-dashboard                              |

---

## `src/` — Next.js applikazzjoni

Madwar 4,550 fajl tracked. Path alias `@/*` → `src/*`.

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

| Mogħdija                                                            | Għan                                                                                                                                                                                                                        |
| ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `app/api/v1/`                                                       | API Pubbliku kompatibbli mal-OpenAI : chat, kompleti, tweġibiet, messaġġi, inkorporazzjonijiet, stampi, awdjo, vidjows, mużika, klassifikazzjoni mill-ġdid, moderazzjonijiet, tfittxija, fajls, lottijiet, ws, mudelli, ... |
| `app/api/v1beta/`                                                   | Punti finali ta' stil Gemini                                                                                                                                                                                                |
| `app/api/` (folders oħra)                                           | Rotot ta' ġestjoni u amministrazzjoni: fornituri, combos, settings, ċwievet, użu, zkuk, mcp, a2a, acp, memorja, ħiliet, evals, webhooks, mini, plugins, radar, għodod, ...                                                  |
| `app/api/tools/agent-bridge/`                                       | AgentBridge REST API — ara [AGENTBRIDGE.md](../frameworks/AGENTBRIDGE.md)                                                                                                                                                   |
| `app/api/tools/traffic-inspector/`                                  | Spettur tat-Traffiku REST API — ara [TRAFFIC_INSPECTOR.md](../frameworks/TRAFFIC_INSPECTOR.md)                                                                                                                              |
| `app/(dashboard)/dashboard/`                                        | Folder wieħed għal kull sezzjoni tad-daxxbord (fornituri, combos, zkuk, użu, spejjeż, cache, kompressjoni, memorja, bitħa, għodod ta’ tfittxija, settings, għodod, …)                                                       |
| `app/(dashboard)/home/`                                             | Skrin tad-dar u l-widgets tiegħu                                                                                                                                                                                            |
| `app/docs/`                                                         | Docs viewer li jirrendi t-taqsimiet tal-Fumadocs elenkati `source.config.ts`                                                                                                                                                |
| `app/layout.tsx`, `page.tsx`, `manifest.ts`, `globals.css`          | It-tqassim tal-għeruq, id-dħul tal-għerq (ridirezzjonijiet), PWA manifest, CSS globali                                                                                                                                      |
| `app/error.tsx`, `global-error.tsx`, `not-found.tsx`, `loading.tsx` | Konfini tal-iżbalji u fallbacks                                                                                                                                                                                             |

API rotot isegwu `Route → CORS → Zod validation → optional auth → policy → handler`; ara [ARCHITECTURE.md](ARCHITECTURE.md) u [API_REFERENCE.md](../reference/API_REFERENCE.md).

L-iskrins tar-radar huma viżibbli awtomatikament. Is-sinkronizzazzjoni tal-għalf tibda wara l-kunsens mill-iskrin tar-Radar jew Free Tiers. Ara [l-attivazzjoni tar-radar](../frameworks/RADAR.md#flag-radar_enabled-default-off).

### libreriji tas-server `src/lib/` —

Bejn wieħed u ieħor 90 subfolders flimkien ma 'madwar 90 modulu tal-ogħla livell. Gruppi ewlenin:

| Żona                          | Folders / fajls                                                                                                     | Għaddas fil-fond                                                                                                                               |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Database                      | `db/` — domain modules, `migrations/`, `adapters/`, `repositories/`, `migrationRunner/`                             | [`src/lib/db/AGENTS.md`](../../src/lib/db/AGENTS.md), [DATABASE_GUIDE.md](../ops/DATABASE_GUIDE.md)                                            |
| Użu, kwota u jonfqu           | `usage/`, `quota/`, `spend/`                                                                                        | [QUOTA_SHARE.md](../routing/QUOTA_SHARE.md), [COST_TRACKING.md](../guides/COST_TRACKING.md)                                                    |
| Fornituri u mudelli           | `providers/`, `providerModels/`, `modelValidation/`, `catalog/`, `radar/`, `freeProxyProviders/`                    | [RADAR.md](../frameworks/RADAR.md), [MODEL-VALIDATION.md](../guides/MODEL-VALIDATION.md)                                                       |
| OAuth u kredenzjali           | `oauth/` (fornituri/, servizzi/, utils/), `zed-oauth/`, `copilot/`, `cursor/`, `credentialHealth/`                  | `resolvePublicCred()` (dok tal-operatur, mhux innotifikat pubblikament)                                                                        |
| Sigurtà u governanza          | `guardrails/`, `compliance/`, `pii/`, `security/`                                                                   | [GUARDRAILS.md](../security/GUARDRAILS.md), [COMPLIANCE.md](../security/COMPLIANCE.md)                                                         |
| Karatteristiċi tal-aġent      | `a2a/`, `acp/`, `cloudAgent/`, `memory/`, `skills/`, `agentSkills/`                                                 | [AGENT_PROTOCOLS_GUIDE.md](../frameworks/AGENT_PROTOCOLS_GUIDE.md), [MEMORY.md](../frameworks/MEMORY.md), [SKILLS.md](../frameworks/SKILLS.md) |
| Plugins u servizzi            | `plugins/`, `services/` (installaturi u superviżur tas-servizz integrat)                                            | [PLUGINS.md](../frameworks/PLUGINS.md), [EMBEDDED-SERVICES.md](../frameworks/EMBEDDED-SERVICES.md)                                             |
| Rotot u reżiljenza            | `combos/`, `routing/`, `resilience/`, `reasoningRouting/`, `promptCache/`                                           | [RESILIENCE_GUIDE.md](RESILIENCE_GUIDE.md)                                                                                                     |
| Prokuri u netwerking          | `proxyHealth/`, `proxySubscription/`, `proxyRelay/`, `proxyEvents/`, tunnel modules                                 | [PROXY_GUIDE.md](../ops/PROXY_GUIDE.md), [TUNNELS_GUIDE.md](../ops/TUNNELS_GUIDE.md)                                                           |
| Impjiegi u skedar             | `jobs/`, `jobRegistry/`, `warmupScheduler/`                                                                         |                                                                                                                                                |
| Osservabbiltà u esportazzjoni | `monitoring/`, `logExport/`, `webhooks/`, `audit/`, `events/`                                                       | [LOG-EXPORT.md](../frameworks/LOG-EXPORT.md), [WEBHOOKS.md](../frameworks/WEBHOOKS.md)                                                         |
| CLI u IDE integrazzjoni       | `cliTools/`, `cli-helper/`, `vscode/`, `inspector/`, `versionManager/`                                              | [CLI-TOOLS.md](../reference/CLI-TOOLS.md), [VSCODE-COPILOT.md](../guides/VSCODE-COPILOT.md)                                                    |
| Sorsi tal-kuntest             | `localCorpus/`, `notion/`, `obsidian/`                                                                              | [LOCAL_CORPUS_CONTEXT.md](../frameworks/LOCAL_CORPUS_CONTEXT.md)                                                                               |
| Karatteristiċi oħra           | `evals/`, `playground/`, `gamification/`, `telegram/`, `conductor/`, `batches/`, `deploy/`, `transfer/`, `sync/`, … | [EVALS.md](../frameworks/EVALS.md), [PLAYGROUND_STUDIO.md](../frameworks/PLAYGROUND_STUDIO.md)                                                 |

Moduli tal-ogħla livell ta’ min ikun jaf:

| Fajl                                                           | Għan                                                                     |
| -------------------------------------------------------------- | ------------------------------------------------------------------------ |
| `cacheLayer.ts`, `idempotencyLayer.ts`, `semanticCache.ts`     | Rispons caching u idempotenza                                            |
| `webhookDispatcher.ts`                                         | Konsenja ta' webhook iffirmata mill-HMAC                                 |
| `cloudflaredTunnel.ts`, `ngrokTunnel.ts`, `tailscaleTunnel.ts` | Maniġers tal-mini                                                        |
| `tokenHealthCheck*.ts`, `tokenRefreshCircuit.ts`               | Kontrolli tas-saħħa tal-kredenzjali tal-isfond u ċirkwit ta 'aġġornament |
| `streamingPiiTransform.ts`, `streamingCredentialTransform.ts`  | Sanitizers ta 'rispons Streaming                                         |
| `gracefulShutdown.ts`, `serverLifecycle.ts`                    | Iċ-ċiklu tal-ħajja tal-proċess                                           |
| `*.stub.ts`                                                    | Stubs tal-profil tal-bini skambjati bi psewdonimi `next.config.mjs`      |

### `src/lib/db/` — database

| Mogħdija              | Għan                                                                                                                                 |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `db/core.ts`          | `getDbInstance()` singleton (WAL journaling )                                                                                        |
| `db/migrations/`      | Migrazzjonijiet `.sql` numerati, idempotenti (236 fajl fil-ħin tal-kitba; numerazzjoni tal-gwardji `check-migration-numbering.mjs` ) |
| `db/migrationRunner/` | Migrazzjoni runner                                                                                                                   |
| `db/adapters/`        | adapters tas-sewwieq SQLite (better-sqlite3, node:sqlite, bun:sqlite, sql.js)                                                        |
| `db/repositories/`    | Implimentazzjonijiet tar-repożitorju SQLite (combos, presets tal-bitħa, konfigurazzjoni tar-rotot)                                   |
| `db/<domain>.ts`      | Madwar 175 modulu tad-dominju (fornituri, combos, apiKeys, settings, użu, …) — dejjem jimporta dawn direttament                      |

### `src/domain/`, `src/server/`, `src/shared/`

| Mogħdija                                                       | Għan                                                                                                                                                      |
| -------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `domain/policyEngine.ts`                                       | Magna tal-politika                                                                                                                                        |
| `domain/fallbackPolicy.ts`, `lockoutPolicy.ts`, `costRules.ts` | Deċiżjonijiet ta' riżerva, politika ta' lockout, regoli tal-ispiża                                                                                        |
| `domain/quotaCache*.ts`, `quotaSnapshot*.ts`                   | Cache tal-kwota u persistenza ta' snapshot                                                                                                                |
| `domain/assessment/`                                           | Valutazzjoni tal-mudell (assessur, kategorizzatur, self-healer)                                                                                           |
| `server/authz/`                                                | Awtorizzazzjoni pipeline u route guard (`routeGuard.ts`) — ara [AUTHZ_GUIDE.md](AUTHZ_GUIDE.md), [ROUTE_GUARD_TIERS.md](../security/ROUTE_GUARD_TIERS.md) |
| `server/origin/`, `server/cors/`                               | Public/MCP/WS origin resolution u CORS — ara [CORS.md](../security/CORS.md)                                                                               |
| `server/ws/`                                                   | Live dashboard WebSocket server                                                                                                                           |
| `shared/components/`                                           | Komponenti tad-dashboard u adapters fuq `packages/ui-kit` — ara [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)                                                      |
| `shared/constants/`                                            | Katalgu tal-fornitur (`providers.ts`), strateġiji ta’ rotta, għodod CLI, mappa tal-ikoni, lista ta’ ċaħda tal-header upstream, …                          |
| `shared/validation/`                                           | skemi Zod u helpers tal-validazzjoni                                                                                                                      |
| `shared/utils/`                                                | Circuit breaker, awtorizzazzjoni API-key, fetch timeouts, bnadar tal-karatteristiċi, ...                                                                  |
| `shared/middleware/`, `network/`, `services/`, `hooks/`        | Chat ammissjoni middleware, network helpers, customer services, React hooks                                                                               |

---

## `open-sse/` — streaming engine workspace

npm workspace `@omniroute/open-sse` (madwar 2,390 fajl tracked). Jagħmel l-ipproċessar tat-talba u l-eżekuzzjoni tal-fornitur. Ħarsa ġenerali: [OPEN_SSE_ARCHITECTURE.md](../frameworks/OPEN_SSE_ARCHITECTURE.md).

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

| Mogħdija                                                                                       | Għan                                                                                                                                                                     |
| ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `combo.ts` + `combo/`                                                                          | Combo routing strateġiji — ara [AUTO-COMBO.md](../routing/AUTO-COMBO.md)                                                                                                 |
| `autoCombo/`                                                                                   | Pakketti ta' punteġġ u modalità Auto-Combo                                                                                                                               |
| `accountFallback.ts` + `accountFallback/`                                                      | Cooldown tal-konnessjoni u model lockout — ara [RESILIENCE_GUIDE.md](RESILIENCE_GUIDE.md)                                                                                |
| `rateLimitManager.ts` + `rateLimitManager/`                                                    | Rate-limit tracking u header parsing                                                                                                                                     |
| `compression/`                                                                                 | Magni tal-kompressjoni (`engines/`), pakketti ta ' regoli (`rules/`), `eval/`, `harness/`, `riskGate/` — ara [COMPRESSION_GUIDE.md](../compression/COMPRESSION_GUIDE.md) |
| `tokenRefresh/`, `usage/`, `cache/`, `admission/`, `sessionPool/`, `codexAccount/`, `routing/` | Aġġornament tat-token, kontabbiltà tal-użu, caching, korsiji tad-dħul, gruppi ta’ sessjonijiet, kontijiet Codex, helpers tar-rotot                                       |
| `__tests__/`                                                                                   | Vitest suites lokalizzati flimkien (miġbura mill-konfigurazzjonijiet Vitest )                                                                                            |
| `AGENTS.md`                                                                                    | Gwida tal-aġent għal dan il-folder                                                                                                                                       |

Mudell: modulu kbir `X.ts` ħdejn folder `X/` ifisser li l-modulu kien maqsum f'fajls iżgħar (`handlers/chatCore.ts` + `handlers/chatCore/`, `services/combo.ts` + `services/combo/`).

### `open-sse/mcp-server/`

| Mogħdija              | Għan                                                                                                  |
| --------------------- | ----------------------------------------------------------------------------------------------------- |
| `server.ts`           | ċiklu tal-ħajja tas-server MCP                                                                        |
| `httpTransport.ts`    | Trasporti HTTP u SSE Streamable                                                                       |
| `scopeEnforcement.ts` | Kontrolli tal-ambitu għal kull għodda                                                                 |
| `audit.ts`            | Logging tal-awditjar tas-sejħa tal-għodda                                                             |
| `schemas/`            | Definizzjonijiet u ambiti tal-għodda                                                                  |
| `tools/`              | Implimentazzjonijiet tal-għodda (memorja, ħiliet, kompressjoni, ...)                                  |
| `toolSearch/`         | Tfittxija tal-għodda                                                                                  |
| `README.md`           | Noti ta' arkitettura interna; il-katalgu shih jinsab fiz [MCP-SERVER.md](../frameworks/MCP-SERVER.md) |

---

## `packages/` — npm workspaces

| Mogħdija                 | Għan                                                                                                                                                                                                                                                                                                                 |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/ui-kit/`       | `@omniroute/ui-kit`: snapshot vendit tal-Kit Keak CI UI, ikkunsmat bħala sors. `UPSTREAM.md` pins il-kommit upstream, `PATCHES.md` jelenka l-irqajja lokali. `src/` huwa sinkronizzat biss minn `scripts/dev/sync-ui-kit.sh` u mħares minn `npm run check:ui-kit-snapshot`. Ara [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) |
| `packages/browser-pool/` | `@omniroute/browser-pool`: interfaces u implimentazzjoni tal-browser-pool (`packages/browser-pool/src/index.ts`, `packages/browser-pool/src/interfaces.ts`). Elenkat fi `workspaces`; il-pool tal-browser runtime użat mill-gateway jgħix `open-sse/services/`                                                       |

## `@omniroute/` — pakketti ppubblikati separatament

Dawn mhumiex spazji tax-xogħol npm. Kull wieħed għandu `package.json` u lockfile tiegħu; il-folder jintbagħat fil-tarball `omniroute` (`files: ["@omniroute/"]`).

| Mogħdija                         | Għan                                                                                                                                        |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `@omniroute/opencode-plugin/`    | plugin OpenCode (skoperta tal-mudell, `/connect` auth); użat minn `omniroute setup-opencode` — ara [OPENCODE.md](../frameworks/OPENCODE.md) |
| `@omniroute/opencode-plugin-v2/` | OpenCode plugin għall-v2 Promise API — ara [OPENCODE-V2-PLUGIN.md](../guides/OPENCODE-V2-PLUGIN.md)                                         |
| `@omniroute/opencode-provider/`  | Ġeneratur tal-konfigurazzjoni statika; immarkat deprecated `package.json` taghha stess favur `opencode-plugin`                              |

---

## `bin/` — CLI u skripts ops

| Mogħdija                                                                    | Għan                                                                                          |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `omniroute.mjs`                                                             | Dħul prinċipali CLI (`omniroute serve`, `setup`, `doctor`, `providers`, `combo`, …)           |
| `reset-password.mjs`                                                        | `omniroute-reset-password` binarju                                                            |
| `mcp-server.mjs`                                                            | MCP stdio entry point                                                                         |
| `antigravity-bridge.mjs`, `chatgpt-web-codex-mcp.mjs`                       | Pont awżiljarju / punti tad-dħul MCP                                                          |
| `aliasResolver.mjs`, `aliasResolverHook.mjs`                                | ESM isolvu ganċ li jimmappa psewdonimi tal-passaġġ tsconfig għal installazzjonijiet globali   |
| `nodeRuntimeSupport.mjs`                                                    | Iċċekkja verżjoni Node.js appoġġjata                                                          |
| `snapshot-data.sh`, `restore-data.sh`, `restore-policies.sh`, `rollback.sh` | Skripts ta' rkupru ta' inċidenti li jospitaw lilu nnifsu (share `_ops-common.sh`)             |
| `cold-start-bench.sh`                                                       | Cold-start benchmark — ara [PERF_BASELINE.md](../ops/PERF_BASELINE.md)                        |
| `cli/commands/`                                                             | Modulu wieħed għal kull kmand CLI (madwar 100, inklużi l-integrazzjonijiet `setup-*` )        |
| `cli/api-commands/`                                                         | Ġenerat minn `docs/openapi.yaml` minn `npm run build:cli-api` — ma teditjax                   |
| `cli/locales/`                                                              | katalgi tal-messaġġi CLI (67 lokalità)                                                        |
| `cli/tui/`, `cli/tui-components/`                                           | Terminal UI                                                                                   |
| `cli/tray/`                                                                 | Trej tas-sistema u awtostart (backend Windows PowerShell, systray fuq macOS/Linux)            |
| `cli/runtime/`                                                              | Riżoluzzjoni nattiva runtime (`sqliteRuntime.mjs`, `magicBytes.mjs`), superviżur tal-proċess  |
| `cli/*.mjs`                                                                 | Helpers kondiviżi (args, API client, data dir, encryption, provider store, settings store, …) |
| `cli/README.md`, `cli/CONVENTIONS.md`                                       | CLI interni u konvenzjonijiet                                                                 |

Ara [CLI-TOOLS.md](../reference/CLI-TOOLS.md) u [CLI-COMPANION.md](../guides/CLI-COMPANION.md).

## `electron/` — desktop app

| Mogħdija                                                   | Għan                                                                                              |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `main.js`                                                  | proċess prinċipali Electron (tieqa, server inkorporat, trej, aġġornamenti)                        |
| `preload.js`                                               | IPC bridge exposed to the renderer                                                                |
| `lib/`                                                     | Ċiklu tal-ħajja tat-twieqi, prontezza tas-server, għassies tas-saħħa, preferenzi ta 'server remot |
| `remoteServerPrompt*.js`, `assets/remoteServerPrompt.html` | Tieqa fil-pront ta' server remot                                                                  |
| `processTree.js`, `sqlite-inspection.js`                   | Child-process cleanup u SQLite inspection helpers                                                 |
| `package.json` / `package-lock.json`                       | electron-builder config u Electron dipendenzi                                                     |
| `assets/`                                                  | Ikoni tal-app u tat-trej (`.ico`, `.icns`, `.png`)                                                |
| `README.md`                                                | Noti interni — ara [ELECTRON_GUIDE.md](../guides/ELECTRON_GUIDE.md)                               |

## `public/` — assi statiċi

| Mogħdija                                    | Għan                                                                                                                         |
| ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `providers/`                                | Logos tal-fornitur mgħobbija b'id (`/providers/<id>.svg`); provenjenza fiż `config/quality/provider-assets-provenance.jsonl` |
| `favicon.*`, `apple-touch-icon.*`, `icon-*` | Ikoni tal-browser u PWA                                                                                                      |
| `sw.js`                                     | Service worker — ara [PWA_GUIDE.md](../guides/PWA_GUIDE.md)                                                                  |
| `openapi.yaml`                              | Kopja ta `docs/openapi.yaml` ġenerata minn `npm run gen:public-openapi`                                                      |
| `images/`, `sponsors/`, `deyin.svg`         | Tier-flow diagrams, sponsor banner, artwork README                                                                           |

## `skills/` — Agent Skills

46 ħiliet, folder wieħed kull wieħed `SKILL.md` (`cli-*`, `omni-*`, `config-codex-cli`, `ponytail`), flimkien ma' `skills/README.md`. `src/lib/agentSkills/catalog.ts` jaqrahom waqt ir-runtime u jesponihom permezz ta `/api/agent-skills`, MCP u A2A. Ħafna mill-manifesti huma ġġenerati minn `src/lib/agentSkills/generator.ts` (`scripts/skills/generate-agent-skills.mjs`; `npm run check:agent-skills-sync` kontrolli għal drift). Ara [AGENT-SKILLS.md](../frameworks/AGENT-SKILLS.md).

---

## `scripts/` — bini, gradi u għodda

Madwar 435 fajl tracked. Skripts ġodda jmorru f'wieħed mis-subfolders permessi minn `AGENTS.md`; kodiċi ta' darba jmur `scripts/ad-hoc/`.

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

Punti ta' dħul użati ta' spiss:

| Iskript                                                             | Għan                                                                                           |
| ------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `dev/run-next.mjs`                                                  | `npm run dev` / `npm start` runner                                                             |
| `build/build-next-isolated.mjs`                                     | Jibni Next.js wara l-kontroll tad-dipendenza nattiva `npm run build` u `npm run build:fast`    |
| `build/colocate-standalone.mjs`                                     | Jgħaqqad ħaddiema waħedhom wara li Next.js jirnexxi fiz- `npm run build`                       |
| `build/prepublish.ts`                                               | `npm run build:cli`: jarma l-npm `dist/`                                                       |
| `build/postinstall.mjs`                                             | npm `postinstall` hook                                                                         |
| `build/publicOpenApi.mjs`                                           | `npm run gen:public-openapi`                                                                   |
| `docs/gen-provider-reference.ts`                                    | `npm run gen:provider-reference` (jiġġenera PROVIDER_REFERENCE.md)                             |
| `docs/gen-openapi-module.mjs`                                       | `npm run build:docs` (jiġġenera `src/app/docs/lib/openapi.generated.ts`)                       |
| `i18n/run-translation.mjs`                                          | `npm run i18n:run` (doks mirja)                                                                |
| `i18n/generate-route-namespaces.mjs`                                | `npm run gen:i18n-routes`                                                                      |
| `release/aggregate-changelog.mjs`                                   | Itwi frammenti `changelog.d/` fi `CHANGELOG.md`                                                |
| `check/check-fabricated-docs.mjs`                                   | `npm run check:fabricated-docs` (dok accuracy gate)                                            |
| `check/check-tracked-artifacts.mjs`                                 | `npm run check:tracked-artifacts` (imblokka l-mogħdijiet ta' l-għeruq `_*` tracked)            |
| `quality/check-quality-ratchet.mjs`                                 | `npm run quality:ratchet` (ratchet metriku kontra `config/quality/`)                           |
| `dev/run-playwright-tests.mjs`                                      | `npm run test:e2e`                                                                             |
| `dev/run-protocol-clients-tests.mjs`, `dev/run-ecosystem-tests.mjs` | `npm run test:protocols:e2e`, `npm run test:ecosystem`                                         |
| `dev/new-worktree.sh`                                               | Johloq worktree ta' żvilupp iżolat — ara [WORKTREE_ISOLATION.md](../ops/WORKTREE_ISOLATION.md) |
| `dev/sync-ui-kit.sh`                                                | Jissinkronizza `packages/ui-kit/src` ma' kommit upstream ippinjat                              |

Inventarju tal-bieb u policies: [QUALITY_GATES.md](QUALITY_GATES.md).

## `config/` — konfigurazzjoni verżjoni u l-istat tal-bieb

| Mogħdija                                 | Għan                                                                                                                                      |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `i18n.json` / `i18n-schema.json`         | Lokalijiet appoġġjati (sors tal-għadd tal-lokal) u l-iskema tagħhom                                                                       |
| `payloadRules.json`                      | Regoli tat-tagħbija upstream (`open-sse/services/payloadRules.ts`)                                                                        |
| `cli-tools-manifest.json`                | Manifest ta' għodda CLI integrabbli (`bin/cli/cli-manifest.mjs`)                                                                          |
| `alibaba-free-tier-allowlist.json`       | Alibaba lista ta' mudell b'livell ħieles                                                                                                  |
| `ci/toolchain.json`                      | CI toolchain verżjonijiet                                                                                                                 |
| `quality/quality-baseline.json`          | Linja bażi tar-ratchet multimetrika (kopertura, twissijiet, duplikazzjoni, …)                                                             |
| `quality/*-baseline.json`                | Linji bażi ffriżati għal gradi individwali (kumplessità, duplikazzjoni, daqs tal-fajl, slices ta’ verifika tat-tip, skoperta tat-test, …) |
| `quality/*-allowlist.json`               | Listi ta’ permessi tal-bieb (dipendenzi, liċenzji, attribuzzjoni AI, testijiet ta’ aħwa minsija, …)                                       |
| `quality/eslint-suppressions.json`       | Soppressjoni ESLint iffriżata applikata minn `npm run lint`                                                                               |
| `quality/gate-manifest.json`             | Manifest tal-bieb iċċekkjat minn `scripts/quality/gate-manifest.mjs`                                                                      |
| `quality/vitest-exclusions.json`         | Inventarju ta' kwarantina ghaz `vitest.quarantine.config.ts`                                                                              |
| `quality/skill-templates/`               | Mudelli SKILL.md kanoniċi kkontrollati minn `scripts/quality/check-skill-contract.mjs`                                                    |
| `quality/release-acceptance.schema.json` | Rilaxx-aċċettazzjoni evidenza schema — ara [QUALITY_EVIDENCE_CONTRACT.md](QUALITY_EVIDENCE_CONTRACT.md)                                   |
| `release/`                               | Rikonċiljazzjoni tal-bidliet fil-log u l-manifest indiġenu wreq-js, inventarju tal-liċenzja u avviżi                                      |

## `changelog.d/` — frammenti changelog

A PR żżid framment wieħed minflok editjar `CHANGELOG.md`: `features/`, `fixes/` jew `maintenance/`, jismu `<PR-number>-<slug>.md`. Fil-ħin tar-rilaxx `scripts/release/aggregate-changelog.mjs` jintewihom `CHANGELOG.md` u jħassarhom; `npm run check:changelog-integrity` jivvalidahom. Dettalji `changelog.d/README.md`.

---

## `docs/` — dokumentazzjoni pubblika

It-taqsimiet elenkati `source.config.ts` jikkompilaw fis-sit `/docs` (bi ftit paġni tas-sigurtà tal-operatur biss esklużi); `docs/meta.json` jistabbilixxi l-ordni tal-sidebar. Ibda minn [README.md](../README.md).

| Mogħdija           | Kontenut                                                                                                                                                |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `getting-started/` | Bidu malajr, self-host, fornituri, saffi b'xejn, Auto-Combo u gwidi tal-web-cookie                                                                      |
| `guides/`          | Gwidi għall-operaturi u għall-iżviluppaturi: setup, Docker, Electron, PWA, Termux, CLIs, i18n, issolvi l-problemi, gwida għall-utent                    |
| `architecture/`    | Arkitettura, referenza tal-kodiċi tal-bażi, riċetti ta 'modifika, awthz, reżiljenza, gradi ta' kwalità, sistema tad-disinn, din il-mappa                |
| `reference/`       | referenza API, varjabbli ambjentali, bnadar tal-karatteristiċi, għodod CLI, livelli b'xejn, referenza tal-fornitur iġġenerat, fornituri mneħħija        |
| `frameworks/`      | MCP, A2A, ACP, ħiliet, memorja, plugins, cloud agents, webhooks, evals, log export, Radar, Playground, ...                                              |
| `routing/`         | Auto-Combo, raġunament replay/routing, sehem tal-kwota, sellum ta' abbonament, strett zero-cost, ...                                                    |
| `security/`        | Guardrails, sanitization ta' żball, CORS, SSO, politika ta' ħruġ, saffi ta' protezzjoni tar-rotta, katina tal-provvista, ...                            |
| `compression/`     | Gwida tal-kompressjoni, magni, RTK, format tar-regoli, pakketti tal-lingwa, editjar tal-kuntest                                                         |
| `ops/`             | Rilaxx tal-fluss, fergħat, merge train, deployment (VM, Fly.io, Kubernetes), database, prokuri, worktrees, dettall Hard Rules                           |
| `providers/`       | Gwidi għal kull fornitur (Claude Code, ChatGPT Web, Cursor, GitHub Copilot, …)                                                                          |
| `comparison/`      | OmniRoute meta mqabbla ma alternattivi                                                                                                                  |
| `integrations/`    | Integrazzjoni noti (fal.ai native, MarkItDown MCP); mhux miġbura `/docs`                                                                                |
| `openapi.yaml`     | sors OpenAPI ; feeds `src/app/docs/lib/openapi.generated.ts`, `public/openapi.yaml` u `bin/cli/api-commands/`                                           |
| `diagrams/`        | Sorsi mermaid (`.mmd`), mogħtija SVGs (`exported/`) u README SVGs minn `scripts/docs/gen-readme-*`                                                      |
| `assets/`          | Lingwa-bandiera SVGs u assi README ohra                                                                                                                 |
| `screenshots/`     | Screenshots użati miż- README u gwidi                                                                                                                   |
| `i18n/`            | Mirja tradotti: folder wieħed għal kull lokalità (66) b'docs root u subset `docs/` ; prodott minn `npm run i18n:run` — ara [I18N.md](../guides/I18N.md) |
| top-level `*.md`   | `README.md` (indiċi dok), `DEVELOPER-ENVIRONMENT.md` u ftit noti standalone                                                                             |

Punti ta' dħul ewlenin: [ARCHITECTURE.md](ARCHITECTURE.md), [CODEBASE_DOCUMENTATION.md](CODEBASE_DOCUMENTATION.md), [MODIFICATION_SCENARIOS.md](MODIFICATION_SCENARIOS.md), [ENVIRONMENT.md](../reference/ENVIRONMENT.md), [PROVIDER_REFERENCE.md](../reference/PROVIDER_REFERENCE.md) (iġġenerat minn `npm run gen:provider-reference`).

---

## `tests/` — test suites

Madwar 9,670 fajl tracked. Fajls tat-test jappartjenu hawn, mhux fl-għerq tal-proġett. Eċċezzjonijiet: il-folders `__tests__/` lokalizzati `src/` u `open-sse/` li jiġbru l-konfigurazzjonijiet Vitest.

| Mogħdija                                               | Kontenut                                                                                                                                                                                                | Runner                                                                                  |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `tests/unit/`                                          | Testijiet tal-unità (aktar minn 9,000 fajl): ħafna fl-ogħla livell, flimkien ma’ folders tad-dominju (`ui/`, `compression/`, `build/`, `guardrails/`, `db/`, `cli/`, `api/`, `dashboard/`, `combo/`, …) | Node test runner (`npm run test:unit`); `*.tsx` permezz `test:vitest:ui`                |
| `tests/unit/serial/`                                   | It-testijiet sensittivi għas-CPU jitmexxew bil-konkorrenza 1                                                                                                                                            | `npm run test:unit:serial`                                                              |
| `tests/unit/autoCombo/`, `tests/unit/api/**/*.spec.ts` | Vitest suites ġewwa l-unit tree                                                                                                                                                                         | `npm run test:vitest`                                                                   |
| `tests/integration/`                                   | Testijiet ta' integrazzjoni b'ħafna moduli u DB ; `combo-matrix/`, `combo-live/`, `services/`                                                                                                           | `npm run test:integration`, `test:combo:matrix`, `test:combo:live`, `test:services:int` |
| `tests/e2e/`                                           | Playwright `*.spec.ts` + live suites `ecosystem.test.ts`, `protocol-clients.test.ts`                                                                                                                    | `npm run test:e2e`, `test:ecosystem`, `test:protocols:e2e`                              |
| `tests/boundary/`                                      | `*.live.test.ts` kontra instance running                                                                                                                                                                | `npm run test:boundary:live`                                                            |
| `tests/homolog/`                                       | Suite ta' omologazzjoni (`api/`, `ui/` bil-konfigurazzjoni Playwright tagħha stess)                                                                                                                     | `npm run homolog` — ara [HOMOLOGATION.md](../ops/HOMOLOGATION.md)                       |
| `tests/load/`                                          | Tagħbija u xarrab skripts (k6)                                                                                                                                                                          | Fluss tax-xogħol ta 'reżiljenza filgħaxija                                              |
| `tests/_setup/`                                        | `--import` / fajls tas-setup (dir tad-dejta iżolati, gwardja tal-ħruġ, polyfills Vitest UI )                                                                                                            | Mgħobbija mir-runners                                                                   |
| `tests/_helpers/`, `tests/helpers/`                    | Helpers tat-test kondiviżi (snapshots tad-deheb, sessjoni ta’ ġestjoni, …)                                                                                                                              | Importati minn testijiet                                                                |
| `tests/fixtures/`                                      | Dejta tal-apparat u attrezzaturi tal-proċess tat-tfal                                                                                                                                                   | Importati minn testijiet                                                                |
| `tests/snapshots/`                                     | Golden files għal `tests/helpers/goldenSnapshot.ts`                                                                                                                                                     | Importati minn testijiet                                                                |
| `tests/manual/`                                        | fajls `.http` għal sejħiet REST manwali                                                                                                                                                                 | Manwal                                                                                  |
| `tests/security/`                                      | Skripts tal-qoxra tas-sigurtà                                                                                                                                                                           | Attrezzaturi manwali / unit-test                                                        |
| `tests/types/`                                         | Fixtures tal-kuntratt fil-livell tat-tip                                                                                                                                                                | —                                                                                       |

Matriċi sħiħa: `CONTRIBUTING.md` → "Running Tests" u [COVERAGE_PLAN.md](../ops/COVERAGE_PLAN.md).

---

## `deploy/` — Kubernetes

| Mogħdija                                           | Għan                                                                                                                 |
| -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `deploy/helm/omniroute/`                           | Ċart tat-tmun (`Chart.yaml`, `values.yaml`, mudelli għall-iskjerament, servizz, dħul, PVC, sigriet, konfigurazzjoni) |
| `deploy/kubernetes/base/`                          | Kustomize bażi (namespace, iskjerament, servizz, PVC, configmap, `secret.example.yaml`)                              |
| `deploy/kubernetes/overlays/k3s/`, `overlays/k8s/` | Overlays speċifiċi għall-cluster (dħul, klassi tal-ħażna, riżorsi, sondi)                                            |

Ara [KUBERNETES_DEPLOYMENT_GUIDE.md](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).

## `docker/` — immaġini awżiljarji

| Mogħdija                            | Għan                                                                                                                         |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `docker/chatgpt-web-codex-browser/` | Immaġini tal-brawżer bla ras bi proxy CDP għall-eżekutur tal-Web ChatGPT — ara [CHATGPT_WEB.md](../providers/CHATGPT_WEB.md) |
| `docker/devin-bridge/`              | immaġni tal-pont Devin, fajl kompost, mocks u gwardja tan-netwerk                                                            |
| `docker/vnc-browser/`               | Chromium ma VNC għal sessjonijiet tal-browser interattivi                                                                    |

L-immaġni prinċipali hija l-għerq `Dockerfile`; ara [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md).

## riċetti tal-komunità `contrib/` — (mhux appoġġjati uffiċjalment)

| Mogħdija                | Għan                                                                                                                                                         |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `contrib/podman/`       | Podman quadlets (kontenitur, volum, netwerk, Redis)                                                                                                          |
| `contrib/vps/`          | VPS `compose.yaml` + `.env.example`                                                                                                                          |
| `contrib/windows/`      | `.bat` launchers biex tigi minn Windows checkout                                                                                                             |
| `contrib/session-sync/` | README għal estensjoni tal-brawżer tas-sinkronizzazzjoni tas-sessjoni ta' parti terza — ara [SESSION-SYNC-EXTENSION.md](../guides/SESSION-SYNC-EXTENSION.md) |

## `examples/`

| Mogħdija                        | Għan                                                                         |
| ------------------------------- | ---------------------------------------------------------------------------- |
| `examples/omniroute-cmd-hello/` | Plugin tal-kmand minimu — ara [PLUGINS.md](../frameworks/PLUGINS.md)         |
| `examples/plugins/`             | Eżempju ta' plugins: langfuse, request-logger, theme-manager, welcome-banner |
| `examples/quickstart/`          | Siltiet tal-klijenti: curl, Node.js (axios), PHP, Python                     |

---

## `.github/` — GitHub integrazzjoni

| Mogħdija                                                     | Għan                                                                                                                                                                                                                                                                                         |
| ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `.github/workflows/`                                         | CI (`ci.yml`, `quality.yml`, `build.yml`), skans tas-sigurtà (`codeql.yml`, `semgrep.yml`, `scorecard.yml`, `dast-smoke.yml`), skedati `nightly-*.yml` suites, pubblikazzjoni (`npm-publish.yml`, `docker-publish.yml`, `electron-release.yml`), flussi ta’ xogħol ta’ rilaxx u manutenzjoni |
| `.github/actions/npm-ci-retry/`                              | Azzjoni komposta: `npm ci` bil-cache u erġa pprova                                                                                                                                                                                                                                           |
| `.github/actions/prepare-unit-storage/`                      | Azzjoni komposta: tillibera l-ispazju tad-disk tar-runner, imbagħad tinstalla dipendenzi                                                                                                                                                                                                     |
| `.github/ISSUE_TEMPLATE/`                                    | Formoli ta' ħruġ ta' bug, karatteristika u kopertura tat-test                                                                                                                                                                                                                                |
| `.github/pull_request_template.md`, `PULL_REQUEST_TEMPLATE/` | Mudell PR default flimkien mal-varjanti bugfix/feature                                                                                                                                                                                                                                       |
| `.github/CODEOWNERS`, `FUNDING.yml`, `dependabot.yml`        | Sidien tal-kodiċi, links ta 'sponsorizzazzjoni, aġġornamenti tad-dipendenza                                                                                                                                                                                                                  |
| `.github/labels.yml`                                         | Definizzjonijiet tat-tikketti applikati minn `npm run labels:sync`                                                                                                                                                                                                                           |
| `.github/copilot-instructions.md`                            | istruzzjonijiet GitHub Copilot (superfiċje tal-istruzzjoni tal-aġent)                                                                                                                                                                                                                        |

CI job map: [QUALITY_GATES.md](QUALITY_GATES.md).

## `.husky/` — git hooks

| Fajl         | Għan                                                                                                                                                     |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pre-commit` | Kontroll tal-identità Git, lint-staged, gate manifest, docs sync, kwalunkwe baġit, ratchet fuq skala tat-tip, tracked-artifacts u snapshot checks ui-kit |
| `commit-msg` | `scripts/check/check-ai-attribution.mjs` fuq il-messagg tal-kommit                                                                                       |
| `pre-push`   | Intenzjonalment ħafif: PATH/npm sanity check li joħroġ 0                                                                                                 |

Ir-runtime tal-ganċ `.husky/_/` jiġi ġġenerat waqt l-installazzjoni u ma jiġix segwit.

---

## Suġġerimenti għan-navigazzjoni

- **Kontributur ġdid?** `CONTRIBUTING.md` → `AGENTS.md` → [ARCHITECTURE.md](ARCHITECTURE.md) → [CODEBASE_DOCUMENTATION.md](CODEBASE_DOCUMENTATION.md).
- **Nibdlu xi ħaġa komuni** (fornitur, rotta, modulu DB, għodda MCP, ħila A2A )? Segwi [MODIFICATION_SCENARIOS.md](MODIFICATION_SCENARIOS.md).
- **Iżżid fornitur?** Iċċekkja [REMOVED_PROVIDERS.md](../reference/REMOVED_PROVIDERS.md) l-ewwel, imbagħad iċċekkja [PROVIDER_REFERENCE.md](../reference/PROVIDER_REFERENCE.md).
- **Tmexxi lokalment?** [SETUP_GUIDE.md](../guides/SETUP_GUIDE.md).
- **Skjerament?** [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md), [SELF_HOST_GUIDE.md](../getting-started/SELF_HOST_GUIDE.md), [VM_DEPLOYMENT_GUIDE.md](../ops/VM_DEPLOYMENT_GUIDE.md), [FLY_IO_DEPLOYMENT_GUIDE.md](../ops/FLY_IO_DEPLOYMENT_GUIDE.md), [KUBERNETES_DEPLOYMENT_GUIDE.md](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).
- **Ir-rilaxx?** [RELEASE_CHECKLIST.md](../ops/RELEASE_CHECKLIST.md).
- **A gate ta 'kwalità falliet?** [QUALITY_GATES.md](QUALITY_GATES.md) u [QUALITY_GATE_PLAYBOOK.md](../ops/QUALITY_GATE_PLAYBOOK.md).

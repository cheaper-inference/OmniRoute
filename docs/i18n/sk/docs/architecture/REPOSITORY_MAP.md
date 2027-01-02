# Repository Map (Slovenčina)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/REPOSITORY_MAP.md) · 🇪🇹 [am](../../../am/docs/architecture/REPOSITORY_MAP.md) · 🇸🇦 [ar](../../../ar/docs/architecture/REPOSITORY_MAP.md) · 🇦🇿 [az](../../../az/docs/architecture/REPOSITORY_MAP.md) · 🇧🇬 [bg](../../../bg/docs/architecture/REPOSITORY_MAP.md) · 🇧🇩 [bn](../../../bn/docs/architecture/REPOSITORY_MAP.md) · 🇧🇦 [bs](../../../bs/docs/architecture/REPOSITORY_MAP.md) · 🇨🇿 [cs](../../../cs/docs/architecture/REPOSITORY_MAP.md) · 🇩🇰 [da](../../../da/docs/architecture/REPOSITORY_MAP.md) · 🇩🇪 [de](../../../de/docs/architecture/REPOSITORY_MAP.md) · 🇬🇷 [el](../../../el/docs/architecture/REPOSITORY_MAP.md) · 🇪🇸 [es](../../../es/docs/architecture/REPOSITORY_MAP.md) · 🇪🇪 [et](../../../et/docs/architecture/REPOSITORY_MAP.md) · 🇮🇷 [fa](../../../fa/docs/architecture/REPOSITORY_MAP.md) · 🇫🇮 [fi](../../../fi/docs/architecture/REPOSITORY_MAP.md) · 🇫🇷 [fr](../../../fr/docs/architecture/REPOSITORY_MAP.md) · 🇮🇪 [ga](../../../ga/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [gu](../../../gu/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [ha](../../../ha/docs/architecture/REPOSITORY_MAP.md) · 🇮🇱 [he](../../../he/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [hi](../../../hi/docs/architecture/REPOSITORY_MAP.md) · 🇭🇷 [hr](../../../hr/docs/architecture/REPOSITORY_MAP.md) · 🇭🇺 [hu](../../../hu/docs/architecture/REPOSITORY_MAP.md) · 🇦🇲 [hy](../../../hy/docs/architecture/REPOSITORY_MAP.md) · 🇮🇩 [id](../../../id/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [ig](../../../ig/docs/architecture/REPOSITORY_MAP.md) · 🇮🇹 [it](../../../it/docs/architecture/REPOSITORY_MAP.md) · 🇯🇵 [ja](../../../ja/docs/architecture/REPOSITORY_MAP.md) · 🇬🇪 [ka](../../../ka/docs/architecture/REPOSITORY_MAP.md) · 🇰🇭 [km](../../../km/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [kn](../../../kn/docs/architecture/REPOSITORY_MAP.md) · 🇰🇷 [ko](../../../ko/docs/architecture/REPOSITORY_MAP.md) · 🇱🇹 [lt](../../../lt/docs/architecture/REPOSITORY_MAP.md) · 🇱🇻 [lv](../../../lv/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [ml](../../../ml/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [mr](../../../mr/docs/architecture/REPOSITORY_MAP.md) · 🇲🇾 [ms](../../../ms/docs/architecture/REPOSITORY_MAP.md) · 🇲🇹 [mt](../../../mt/docs/architecture/REPOSITORY_MAP.md) · 🇲🇲 [my](../../../my/docs/architecture/REPOSITORY_MAP.md) · 🇳🇵 [ne](../../../ne/docs/architecture/REPOSITORY_MAP.md) · 🇳🇱 [nl](../../../nl/docs/architecture/REPOSITORY_MAP.md) · 🇳🇴 [no](../../../no/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [or](../../../or/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [pa](../../../pa/docs/architecture/REPOSITORY_MAP.md) · 🇵🇭 [phi](../../../phi/docs/architecture/REPOSITORY_MAP.md) · 🇵🇱 [pl](../../../pl/docs/architecture/REPOSITORY_MAP.md) · 🇵🇹 [pt](../../../pt/docs/architecture/REPOSITORY_MAP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/REPOSITORY_MAP.md) · 🇷🇴 [ro](../../../ro/docs/architecture/REPOSITORY_MAP.md) · 🇷🇺 [ru](../../../ru/docs/architecture/REPOSITORY_MAP.md) · 🇱🇰 [si](../../../si/docs/architecture/REPOSITORY_MAP.md) · 🇸🇮 [sl](../../../sl/docs/architecture/REPOSITORY_MAP.md) · 🇷🇸 [sr](../../../sr/docs/architecture/REPOSITORY_MAP.md) · 🇸🇪 [sv](../../../sv/docs/architecture/REPOSITORY_MAP.md) · 🇰🇪 [sw](../../../sw/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [ta](../../../ta/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [te](../../../te/docs/architecture/REPOSITORY_MAP.md) · 🇹🇭 [th](../../../th/docs/architecture/REPOSITORY_MAP.md) · 🇹🇷 [tr](../../../tr/docs/architecture/REPOSITORY_MAP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/REPOSITORY_MAP.md) · 🇵🇰 [ur](../../../ur/docs/architecture/REPOSITORY_MAP.md) · 🇺🇿 [uz](../../../uz/docs/architecture/REPOSITORY_MAP.md) · 🇻🇳 [vi](../../../vi/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [yo](../../../yo/docs/architecture/REPOSITORY_MAP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/REPOSITORY_MAP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/REPOSITORY_MAP.md)

---

> **Čo kde žije: každý sledovaný adresár a koreňový súbor najvyššej úrovne s jednoriadkovým účelom.**
>
> Pomocou tejto mapy sa zorientujte v kódovej základni a potom postupujte podľa odkazov na vyhradené dokumenty. Počty súborov pochádzajú zo `git ls-files` a menia sa takmer s každým vydaním. Zaobchádzajte s nimi rádovo.

## Strom najvyššej úrovne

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

Miestne, vygenerované alebo súkromné cesty (všetky gitignorované, nikdy nepotvrdené, bližšie nepopísané):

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

## Koreňové súbory

Všetky sledované súbory v koreňovom adresári úložiska (`git ls-files | grep -v /`), zoskupené podľa funkcie.

### Projektová dokumentácia

| Súbor                    | Účel                                                                                   |
| ------------------------ | -------------------------------------------------------------------------------------- |
| `README.md`              | Vstupná stránka: prehľad funkcií, rýchly štart, spôsoby inštalácie                     |
| `CHANGELOG.md`           | Protokol zmien podľa vydania (tu sú zložené fragmenty z `changelog.d/` )               |
| `ROADMAP.md`             | Verejná cestovná mapa                                                                  |
| `LICENSE`                | licencia MIT                                                                           |
| `THIRD_PARTY_NOTICES.md` | Oznámenia k pribalenému kódu tretích strán (napríklad väzby wreq-js)                   |
| `CONTRIBUTING.md`        | Sprievodca prispievateľom: nastavenie, konvenčné odovzdania, testovacia matica, tok PR |
| `SECURITY.md`            | Zásady nahlasovania chýb zabezpečenia                                                  |
| `CODE_OF_CONDUCT.md`     | Očakávania správania komunity                                                          |
| `llm.txt`                | Zhrnutie projektu v čistom texte pre prehľadávače a asistentov LLM                     |

### Pokyny asistenta AI

| Súbor       | Účel                                                                                     |
| ----------- | ---------------------------------------------------------------------------------------- |
| `AGENTS.md` | Jediný zdroj pravdy pre každého asistenta AI : konvencie, kvalitné brány, tvrdé pravidlá |
| `CLAUDE.md` | Claude Code– špecifické delty; dovoz `AGENTS.md`                                         |
| `GEMINI.md` | delty špecifické pre Blížencov; body späť na `AGENTS.md`                                 |

Vedľa kódu, ktorý popisujú, existujú aj vnorené vodidlá: `open-sse/services/AGENTS.md` a `src/lib/db/AGENTS.md`.

### Manifesty balíka a reťazec nástrojov Node

| Súbor                      | Účel                                                                                                    |
| -------------------------- | ------------------------------------------------------------------------------------------------------- |
| `package.json`             | npm manifest: skripty, závislosti, `engines`, `workspaces`, zverejnené `files`                          |
| `package-lock.json`        | Uzamknutý strom závislostí                                                                              |
| `pnpm-workspace.yaml`      | zoznam pracovných priestorov pnpm (`packages/*`, `open-sse`) a zoznam povolených pre natívne zostavenie |
| `.npmrc` / `.npmignore`    | npm config a vylúčenia zverejnenia                                                                      |
| `.node-version` / `.nvmrc` | Piny verzie uzla pre správcov verzií                                                                    |
| `flake.nix` / `flake.lock` | Nix dev shell a jeho zámok                                                                              |
| `Makefile`                 | `make` skratky, ktoré delegujú na skripty npm                                                           |

### zostaviť TypeScript, Next.js a dokumenty

| Súbor                                     | Účel                                                                           |
| ----------------------------------------- | ------------------------------------------------------------------------------ |
| `tsconfig.json`                           | Základná konfigurácia TypeScript a aliasy cesty (`@/*`, `@omniroute/open-sse`) |
| `tsconfig.typecheck-core.json`            | `npm run typecheck:core` plátok                                                |
| `tsconfig.typecheck-noimplicit-core.json` | `npm run typecheck:noimplicit:core` (prísne `noImplicitAny`) plátok            |
| `tsconfig.typecheck-api.json`             | Typová kontrola rozhrania API (`scripts/check/check-api-typecheck.mjs`)        |
| `tsconfig.typecheck-dashboard.json`       | Slice kontroly typu informačného panela (`npm run check:dashboard-typecheck`)  |
| `tsconfig.build.json`                     | Typová kontrola výroby (`npm run typecheck:build`, `check:build-typecheck`)    |
| `tsconfig.mitm.json`                      | konfigurácia zostavy MITM ktorú používa `scripts/build/buildMitm.mjs`          |
| `next.config.mjs`                         | Next.js 16 config (samostatný výstup, aliasy zostaveného profilu)              |
| `source.config.ts`                        | Fumadocs `defineDocs` config: ktoré sekcie `docs/` sa skompilujú do `/docs`    |
| `postcss.config.mjs`                      | potrubie PostCSS / Tailwind                                                    |

### Prach a formátovanie

| Súbor                                     | Účel                                                                                                    |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `eslint.config.mjs`                       | Hlavná konfigurácia plochého ESLint (`npm run lint`, so `config/quality/eslint-suppressions.json`)      |
| `eslint.complexity-ratchets.config.mjs`   | Samostatná konfigurácia používaná systémom zložitosti a kognitívnej zložitosti v jednom prechode ESLint |
| `eslint.complexity.config.mjs`            | Samostatná konfigurácia iba s jadrom `complexity` + `max-lines-per-function` (používané testami)        |
| `prettier.config.mjs` / `.prettierignore` | pravidlá a výnimky Prettier                                                                             |
| `.editorconfig`                           | Predvolené nastavenia editora (2-medzerové odsadenie)                                                   |
| `.markdownlint.json`                      | Poradný markdown lint (`npm run lint:md`), súbory preskakuje v `.markdownlint-cli2.jsonc`               |
| `.vale.ini`                               | Poradenská próza lint (`npm run lint:prose`), slovná zásoba v `.vale/`                                  |

### Testy, hodnotenie a pokrytie

| Súbor                         | Účel                                                                                                |
| ----------------------------- | --------------------------------------------------------------------------------------------------- |
| `vitest.config.ts`            | jsdom Vitest suite: `npm run test:vitest:ui` ( `.tsx` palubnej dosky, háčiky, testy memory/skills ) |
| `vitest.mcp.config.ts`        | Sada uzlov Vitest : `npm run test:vitest` ( server MCP, autoCombo, combo, API `.spec.ts`)           |
| `vitest.quarantine.config.ts` | Spustí súbory v karanténe uvedené v `config/quality/vitest-exclusions.json`                         |
| `vitest.e2e-live.config.ts`   | Suity Vitest živým serverom (`tests/e2e/ecosystem.test.ts`, `tests/e2e/protocol-clients.test.ts`)   |
| `playwright.config.ts`        | Playwright E2E (`tests/e2e/**/*.spec.ts`, `npm run test:e2e`)                                       |
| `stryker.conf.mjs`            | Testovanie mutácie Stryker (`npm run test:mutation`; vypočíta `tap.testFiles` z `mutate`)           |
| `stryker.disablebail.mjs`     | Variant Stryker bez opierky, pre testovacie meranie redundancie                                     |
| `promptfooconfig.yaml`        | promptfoo LLM-bezpečnostný balík                                                                    |
| `codecov.yml`                 | Nastavenia pokrytia záplat Codecov                                                                  |

### Docker a nasadenie

| Súbor                             | Účel                                                                                         |
| --------------------------------- | -------------------------------------------------------------------------------------------- |
| `Dockerfile`                      | Viacstupňový obrázok (`builder` → `runner-base` → `runner-web` / `runner-cli*`)              |
| `Dockerfile.bun`                  | Alternatívny obrázok v Bun runtime (vytvoril `docker-publish.yml`)                           |
| `docker-compose.yml`              | Predvolené vytváranie s profilmi (base, web, cli, host, memory, cliproxyapi, ...)            |
| `docker-compose.prod.yml`         | Samostatná inštancia produkčného snímku na porte 20130                                       |
| `docker-compose.selfhost.yml`     | Samostatný hostiteľ spätnej slučky s jedným príkazom (spáruje sa so `.env.selfhost.example`) |
| `docker-compose.ollama-local.yml` | Docker OmniRoute hovorí s hostiteľom Ollama                                                  |
| `.dockerignore`                   | Docker vylúčenia kontextu zostavovania                                                       |
| `fly.toml`                        | Konfigurácia aplikácie Fly.io (port 20128, objem `/data` )                                   |

### Roboty pre bezpečnosť, dodávateľský reťazec a úložisko

| Súbor                                        | Účel                                                                                         |
| -------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `.gitleaks.toml`                             | pravidlá tajného skenovania a zoznamy povolených gitleaks                                    |
| `.trivyignore`                               | Potlačenie akceptovaného rizika pre skenovanie obrazu kontajnera                             |
| `.zizmor.yml`                                | zizmor GitHub Actions security-audit config                                                  |
| `socket.yml`                                 | Konfigurácia aplikácie Socket.dev (cesta sa ignoruje, nie brána CI )                         |
| `sonar-project.properties`                   | konfigurácia projektu SonarQube/SonarCloud                                                   |
| `knip.json`                                  | Knip nepoužitú konfiguráciu files/exports/deps (informačné kanály `npm run check:dead-code`) |
| `.size-limit.json`                           | Rozpočty vo veľkosti balíkov                                                                 |
| `.mergify.yml`                               | Zlúčiť konfiguráciu zlučovacieho frontu                                                      |
| `.coderabbit.yaml`                           | konfigurácia kontroly CodeRabbit                                                             |
| `.cbmignore`                                 | Ignorovať zoznam pre index kódu codebase-memory-mcp                                          |
| `.gitignore` / `.gitattributes` / `.mailmap` | Ignorovať pravidlá, konce riadkov LF pre skripty, kanonické identity autorov                 |

### Šablóny prostredia, stav a informačné kanály

| Súbor                       | Účel                                                                                 |
| --------------------------- | ------------------------------------------------------------------------------------ |
| `.env.example`              | Šablóna skopírovaná do `.env` pri prvej inštalácii; referenčný zoznam env vars       |
| `.env.selfhost.example`     | Šablóna pre `docker-compose.selfhost.yml`                                            |
| `.env.homolog.example`      | Šablóna pre homologizačného bežca (`npm run homolog`)                                |
| `.env.devin-bridge.example` | Príklad súboru env pre nastavenie mosta Devin                                        |
| `.i18n-state.json`          | Stav prírastkového prekladu (zdrojové hodnoty hash na dokument a miestne nastavenie) |
| `news.json`                 | Lokalizovaný informačný kanál oznámení (schéma v2) čítaný informačným panelom        |

---

## aplikácia `src/` — Next.js

Približne 4 550 sledovaných súborov. Cesta alias `@/*` → `src/*`.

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

| Cesta                                                               | Účel                                                                                                                                                                                        |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `app/api/v1/`                                                       | Verejná API kompatibilná s OpenAI: chat, dokončenia, odpovede, správy, vloženia, obrázky, zvuk, videá, hudba, prehodnotenie, moderovanie, vyhľadávanie, súbory, dávky, ws, modely, …        |
| `app/api/v1beta/`                                                   | Koncové body v štýle blížencov                                                                                                                                                              |
| `app/api/` (ďalšie priečinky)                                       | Správa a administračné cesty: poskytovatelia, kombá, nastavenia, kľúče, použitie, protokoly, mcp, a2a, acp, pamäť, zručnosti, evals, webhooky, tunely, pluginy, radar, nástroje, …          |
| `app/api/tools/agent-bridge/`                                       | AgentBridge REST API — [AGENTBRIDGE.md](../frameworks/AGENTBRIDGE.md)                                                                                                                       |
| `app/api/tools/traffic-inspector/`                                  | Dopravný inšpektor REST API — pozri [TRAFFIC_INSPECTOR.md](../frameworks/TRAFFIC_INSPECTOR.md)                                                                                              |
| `app/(dashboard)/dashboard/`                                        | Jeden priečinok na sekciu dashboardu (poskytovatelia, kombá, protokoly, využitie, náklady, vyrovnávacia pamäť, kompresia, pamäť, ihrisko, vyhľadávacie nástroje, nastavenia, nástroje, ...) |
| `app/(dashboard)/home/`                                             | Domovská obrazovka a jej widgety                                                                                                                                                            |
| `app/docs/`                                                         | Prehliadač dokumentov vykresľujúci sekcie Fumadocs uvedené v `source.config.ts`                                                                                                             |
| `app/layout.tsx`, `page.tsx`, `manifest.ts`, `globals.css`          | Rozloženie koreňa, koreňový záznam (presmerovania), manifest PWA, globálny CSS                                                                                                              |
| `app/error.tsx`, `global-error.tsx`, `not-found.tsx`, `loading.tsx` | Hranice chýb a náhrady                                                                                                                                                                      |

API trasy sledujú `Route → CORS → Zod validation → optional auth → policy → handler`; pozri [ARCHITECTURE.md](ARCHITECTURE.md) a [API_REFERENCE.md](../reference/API_REFERENCE.md).

Obrazovky radaru sú štandardne viditeľné. Synchronizácia feedu sa spustí po súhlase z obrazovky Radar alebo Free Tiers. Pozrite si [časť Aktivácia radaru](../frameworks/RADAR.md#flag-radar_enabled-default-off).

### `src/lib/` — serverové knižnice

Zhruba 90 podpriečinkov plus asi 90 modulov najvyššej úrovne. Hlavné skupiny:

| Oblasť                    | Priečinky/súbory                                                                                                    | Hlboký ponor                                                                                                                                   |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Databáza                  | `db/` — doménové moduly, `migrations/`, `adapters/`, `repositories/`, `migrationRunner/`                            | [`src/lib/db/AGENTS.md`](../../src/lib/db/AGENTS.md), [DATABASE_GUIDE.md](../ops/DATABASE_GUIDE.md)                                            |
| Využitie, kvóta a výdavky | `usage/`, `quota/`, `spend/`                                                                                        | [QUOTA_SHARE.md](../routing/QUOTA_SHARE.md), [COST_TRACKING.md](../guides/COST_TRACKING.md)                                                    |
| Poskytovatelia a modely   | `providers/`, `providerModels/`, `modelValidation/`, `catalog/`, `radar/`, `freeProxyProviders/`                    | [RADAR.md](../frameworks/RADAR.md), [MODEL-VALIDATION.md](../guides/MODEL-VALIDATION.md)                                                       |
| OAuth a poverenia         | `oauth/` (poskytovatelia/, služby/, nástroje/), `zed-oauth/`, `copilot/`, `cursor/`, `credentialHealth/`            | `resolvePublicCred()` (dokument operátora, neposkytovaný verejne)                                                                              |
| Bezpečnosť a riadenie     | `guardrails/`, `compliance/`, `pii/`, `security/`                                                                   | [GUARDRAILS.md](../security/GUARDRAILS.md), [COMPLIANCE.md](../security/COMPLIANCE.md)                                                         |
| Vlastnosti agenta         | `a2a/`, `acp/`, `cloudAgent/`, `memory/`, `skills/`, `agentSkills/`                                                 | [AGENT_PROTOCOLS_GUIDE.md](../frameworks/AGENT_PROTOCOLS_GUIDE.md), [MEMORY.md](../frameworks/MEMORY.md), [SKILLS.md](../frameworks/SKILLS.md) |
| Pluginy a služby          | `plugins/`, `services/` (inštalátori vstavaných služieb a vedúci)                                                   | [PLUGINS.md](../frameworks/PLUGINS.md), [EMBEDDED-SERVICES.md](../frameworks/EMBEDDED-SERVICES.md)                                             |
| Smerovanie a odolnosť     | `combos/`, `routing/`, `resilience/`, `reasoningRouting/`, `promptCache/`                                           | [RESILIENCE_GUIDE.md](RESILIENCE_GUIDE.md)                                                                                                     |
| Proxy a vytváranie sietí  | `proxyHealth/`, `proxySubscription/`, `proxyRelay/`, `proxyEvents/`, tunelové moduly                                | [PROXY_GUIDE.md](../ops/PROXY_GUIDE.md), [TUNNELS_GUIDE.md](../ops/TUNNELS_GUIDE.md)                                                           |
| Práca a plánovanie        | `jobs/`, `jobRegistry/`, `warmupScheduler/`                                                                         |                                                                                                                                                |
| Pozorovateľnosť a export  | `monitoring/`, `logExport/`, `webhooks/`, `audit/`, `events/`                                                       | [LOG-EXPORT.md](../frameworks/LOG-EXPORT.md), [WEBHOOKS.md](../frameworks/WEBHOOKS.md)                                                         |
| integrácia CLI a IDE      | `cliTools/`, `cli-helper/`, `vscode/`, `inspector/`, `versionManager/`                                              | [CLI-TOOLS.md](../reference/CLI-TOOLS.md), [VSCODE-COPILOT.md](../guides/VSCODE-COPILOT.md)                                                    |
| Kontextové zdroje         | `localCorpus/`, `notion/`, `obsidian/`                                                                              | [LOCAL_CORPUS_CONTEXT.md](../frameworks/LOCAL_CORPUS_CONTEXT.md)                                                                               |
| Ďalšie vlastnosti         | `evals/`, `playground/`, `gamification/`, `telegram/`, `conductor/`, `batches/`, `deploy/`, `transfer/`, `sync/`, … | [EVALS.md](../frameworks/EVALS.md), [PLAYGROUND_STUDIO.md](../frameworks/PLAYGROUND_STUDIO.md)                                                 |

Moduly najvyššej úrovne, ktoré stojí za to poznať:

| Súbor                                                          | Účel                                                    |
| -------------------------------------------------------------- | ------------------------------------------------------- |
| `cacheLayer.ts`, `idempotencyLayer.ts`, `semanticCache.ts`     | Ukladanie odozvy do vyrovnávacej pamäte a idempotencia  |
| `webhookDispatcher.ts`                                         | Doručenie webhooku podpísaného HMAC                     |
| `cloudflaredTunnel.ts`, `ngrokTunnel.ts`, `tailscaleTunnel.ts` | Správcovia tunelov                                      |
| `tokenHealthCheck*.ts`, `tokenRefreshCircuit.ts`               | Kontrola stavu poverení na pozadí a okruh obnovenia     |
| `streamingPiiTransform.ts`, `streamingCredentialTransform.ts`  | Dezinfekčné prostriedky s odozvou na streamovanie       |
| `gracefulShutdown.ts`, `serverLifecycle.ts`                    | Životný cyklus procesu                                  |
| `*.stub.ts`                                                    | Build-profil stubs zamenené aliasmi v `next.config.mjs` |

### databáza `src/lib/db/` —

| Cesta                 | Účel                                                                                                                        |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `db/core.ts`          | `getDbInstance()` singleton (WAL journaling)                                                                                |
| `db/migrations/`      | Očíslované, idempotentné migrácie `.sql` (291 súborov v čase písania; číslovanie strážcov `check-migration-numbering.mjs` ) |
| `db/migrationRunner/` | Migračný bežec                                                                                                              |
| `db/adapters/`        | adaptéry ovládačov SQLite (better-sqlite3, node:sqlite, bun:sqlite, sql.js)                                                 |
| `db/repositories/`    | implementácie úložiska SQLite (kombá, prednastavenia ihriska, konfigurácia smerovania)                                      |
| `db/<domain>.ts`      | Približne 231 doménových modulov (poskytovatelia, kombá, apiKeys, nastavenia, použitie, ...) — ich vždy importuje priamo    |

### `src/domain/`, `src/server/`, `src/shared/`

| Cesta                                                          | Účel                                                                                                                                                   |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `domain/policyEngine.ts`                                       | Nástroj politiky                                                                                                                                       |
| `domain/fallbackPolicy.ts`, `lockoutPolicy.ts`, `costRules.ts` | Záložné rozhodnutia, politika blokovania, pravidlá týkajúce sa nákladov                                                                                |
| `domain/quotaCache*.ts`, `quotaSnapshot*.ts`                   | Vyrovnávacia pamäť kvóty a trvalosť snímok                                                                                                             |
| `domain/assessment/`                                           | Hodnotenie modelu (hodnotiteľ, kategorizátor, samoliečiteľ)                                                                                            |
| `server/authz/`                                                | Autorizačný kanál a strážca trasy (`routeGuard.ts`) — pozri [AUTHZ_GUIDE.md](AUTHZ_GUIDE.md), [ROUTE_GUARD_TIERS.md](../security/ROUTE_GUARD_TIERS.md) |
| `server/origin/`, `server/cors/`                               | rozlíšenie pôvodu Public/MCP/WS a CORS — pozri [CORS.md](../security/CORS.md)                                                                          |
| `server/ws/`                                                   | Živý server dashboard WebSocket                                                                                                                        |
| `shared/components/`                                           | Komponenty palubnej dosky a adaptéry cez `packages/ui-kit` — pozri [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)                                                |
| `shared/constants/`                                            | Katalóg poskytovateľov (`providers.ts`), stratégie smerovania, nástroje CLI, mapa ikon, upstream hlavičky denylist, …                                  |
| `shared/validation/`                                           | schémy Zod a pomocníci na overenie                                                                                                                     |
| `shared/utils/`                                                | Istič, overenie kľúča API, časové limity načítania, príznaky funkcií, …                                                                                |
| `shared/middleware/`, `network/`, `services/`, `hooks/`        | Middleware na prijímanie chatu, sieťoví pomocníci, klientske služby, háčiky React                                                                      |

---

## `open-sse/` — pracovný priestor streamovacieho jadra

Pracovný priestor npm `@omniroute/open-sse` (približne 2 390 sledovaných súborov)
spracúva požiadavky a volá poskytovateľov. Prehľad je v [OPEN_SSE_ARCHITECTURE.md](../frameworks/OPEN_SSE_ARCHITECTURE.md).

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

| Cesta                                                                                          | Účel                                                                                                                                                                  |
| ---------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `combo.ts` + `combo/`                                                                          | Stratégie smerovania Combo nájdete v [AUTO-COMBO.md](../routing/AUTO-COMBO.md)                                                                                        |
| `autoCombo/`                                                                                   | Bodovanie Auto-Combo a balíky režimov                                                                                                                                 |
| `accountFallback.ts` + `accountFallback/`                                                      | Dočasné pozastavenie spojenia a zablokovanie modelu opisuje [RESILIENCE_GUIDE.md](RESILIENCE_GUIDE.md)                                                                |
| `rateLimitManager.ts` + `rateLimitManager/`                                                    | Sledovanie limitov požiadaviek a spracovanie hlavičiek                                                                                                                |
| `compression/`                                                                                 | Kompresné moduly (`engines/`), balíky pravidiel (`rules/`), `eval/`, `harness/` a `riskGate/`. Pozrite si [COMPRESSION_GUIDE.md](../compression/COMPRESSION_GUIDE.md) |
| `tokenRefresh/`, `usage/`, `cache/`, `admission/`, `sessionPool/`, `codexAccount/`, `routing/` | Obnova tokenov, evidencia využitia, vyrovnávacia pamäť, vetvy prijímania požiadaviek, skupiny relácií, účty Codex a pomocné funkcie smerovania                        |
| `__tests__/`                                                                                   | Sady Vitest uložené pri zdrojoch (vyhľadávajú sa podľa konfigurácie Vitest)                                                                                           |
| `AGENTS.md`                                                                                    | Príručka pre agentov v tomto priečinku                                                                                                                                |

Veľký modul `X.ts` vedľa priečinka `X/` je rozdelený na menšie súbory
(`handlers/chatCore.ts` + `handlers/chatCore/`, `services/combo.ts` + `services/combo/`).

### `open-sse/mcp-server/`

| Cesta                 | Účel                                                                                              |
| --------------------- | ------------------------------------------------------------------------------------------------- |
| `server.ts`           | Životný cyklus servera MCP                                                                        |
| `httpTransport.ts`    | Prenos cez Streamable HTTP a SSE                                                                  |
| `scopeEnforcement.ts` | Kontroly rozsahu oprávnení pre jednotlivé nástroje                                                |
| `audit.ts`            | Auditný záznam volaní nástrojov                                                                   |
| `schemas/`            | Definície nástrojov a rozsahy ich oprávnení                                                       |
| `tools/`              | Implementácie nástrojov (pamäť, zručnosti, kompresia a ďalšie)                                    |
| `toolSearch/`         | Vyhľadávanie nástrojov                                                                            |
| `README.md`           | Poznámky k internej architektúre. Úplný katalóg je v [MCP-SERVER.md](../frameworks/MCP-SERVER.md) |

---

## `packages/` — npm pracovné priestory

| Cesta                    | Účel                                                                                                                                                                                                                                                                                                                      |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/ui-kit/`       | `@omniroute/ui-kit`: dodávaná snímka súpravy Keak CI UI Kit, ktorá sa používa ako zdroj. `UPSTREAM.md` pripne upstream odovzdanie, `PATCHES.md` vypíše lokálne záplaty. `src/` je synchronizovaný iba `scripts/dev/sync-ui-kit.sh` a strážený `npm run check:ui-kit-snapshot`. Pozri [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) |
| `packages/browser-pool/` | `@omniroute/browser-pool`: rozhrania a implementácia fondu prehliadačov (`packages/browser-pool/src/index.ts`, `packages/browser-pool/src/interfaces.ts`). Uvedené v `workspaces`; fond prehliadača runtime, ktorý používa brána, žije v `open-sse/services/`                                                             |

## `@omniroute/` — samostatne publikované balíčky

Toto nie sú pracovné priestory npm. Každý má svoj vlastný `package.json` a lockfile; priečinok sa odošle v tarballe `omniroute` (`files: ["@omniroute/"]`).

| Cesta                            | Účel                                                                                                                                     |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `@omniroute/opencode-plugin/`    | plugin OpenCode (objavenie modelu, `/connect` auth); používa `omniroute setup-opencode` — pozri [OPENCODE.md](../frameworks/OPENCODE.md) |
| `@omniroute/opencode-plugin-v2/` | OpenCode plugin pre v2 Promise API — pozri [OPENCODE-V2-PLUGIN.md](../guides/OPENCODE-V2-PLUGIN.md)                                      |
| `@omniroute/opencode-provider/`  | generátor statickej konfigurácie; označený ako zastaraný vo vlastnom `package.json` v prospech `opencode-plugin`                         |

---

## skripty `bin/` — CLI a ops

| Cesta                                                                       | Účel                                                                                                               |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `omniroute.mjs`                                                             | Hlavný záznam CLI (`omniroute serve`, `setup`, `doctor`, `providers`, `combo`, ...)                                |
| `reset-password.mjs`                                                        | binárne `omniroute-reset-password`                                                                                 |
| `mcp-server.mjs`                                                            | vstupný bod MCP stdio                                                                                              |
| `antigravity-bridge.mjs`, `chatgpt-web-codex-mcp.mjs`                       | Pomocný most / vstupné body MCP                                                                                    |
| `aliasResolver.mjs`, `aliasResolverHook.mjs`                                | ESM resolve hook, ktorý mapuje aliasy cesty tsconfig pre globálne inštalácie                                       |
| `nodeRuntimeSupport.mjs`                                                    | Podporovaná kontrola verzie Node.js                                                                                |
| `snapshot-data.sh`, `restore-data.sh`, `restore-policies.sh`, `rollback.sh` | Samohostiteľské skripty na obnovenie incidentov (share `_ops-common.sh`)                                           |
| `cold-start-bench.sh`                                                       | Benchmark studeného štartu — pozri [PERF_BASELINE.md](../ops/PERF_BASELINE.md)                                     |
| `cli/commands/`                                                             | Jeden modul na príkaz CLI (asi 100 vrátane integrácií `setup-*` )                                                  |
| `cli/api-commands/`                                                         | Generované z `docs/openapi.yaml` pomocou `npm run build:cli-api` — neupravujte                                     |
| `cli/locales/`                                                              | katalógy správ CLI (67 miestnych nastavení)                                                                        |
| `cli/tui/`, `cli/tui-components/`                                           | Terminál UI                                                                                                        |
| `cli/tray/`                                                                 | Systémová lišta a automatické spustenie (Windows PowerShell backend, systray na macOS/Linux)                       |
| `cli/runtime/`                                                              | Natívne rozlíšenie runtime (`sqliteRuntime.mjs`, `magicBytes.mjs`), supervízor procesu                             |
| `cli/*.mjs`                                                                 | Zdieľaní pomocníci (args, API klient, dátový adresár, šifrovanie, úložisko poskytovateľa, úložisko nastavení, ...) |
| `cli/README.md`, `cli/CONVENTIONS.md`                                       | CLI vnútornosti a konvencie                                                                                        |

Pozri [CLI-TOOLS.md](../reference/CLI-TOOLS.md) a [CLI-COMPANION.md](../guides/CLI-COMPANION.md).

## počítačová aplikácia `electron/` —

| Cesta                                                      | Účel                                                                                         |
| ---------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `main.js`                                                  | hlavný proces Electron (okno, vstavaný server, zásobník, aktualizácie)                       |
| `preload.js`                                               | IPC most vystavený rendereru                                                                 |
| `lib/`                                                     | Životný cyklus okien, pripravenosť servera, strážca zdravia, preferencie vzdialeného servera |
| `remoteServerPrompt*.js`, `assets/remoteServerPrompt.html` | Okno výzvy vzdialeného servera                                                               |
| `processTree.js`, `sqlite-inspection.js`                   | Pomocníci pri čistení detského procesu a kontrole SQLite                                     |
| `package.json` / `package-lock.json`                       | electron-builder config a závislosti Electron                                                |
| `assets/`                                                  | Ikony aplikácií a panela (`.ico`, `.icns`, `.png`)                                           |
| `README.md`                                                | Interné poznámky — pozri [ELECTRON_GUIDE.md](../guides/ELECTRON_GUIDE.md)                    |

## `public/` — statické aktíva

| Cesta                                       | Účel                                                                                                                      |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `providers/`                                | Logá poskytovateľa načítané pomocou id (`/providers/<id>.svg`); pôvod v `config/quality/provider-assets-provenance.jsonl` |
| `favicon.*`, `apple-touch-icon.*`, `icon-*` | Ikony prehliadača a PWA                                                                                                   |
| `sw.js`                                     | Servisný pracovník — pozri [PWA_GUIDE.md](../guides/PWA_GUIDE.md)                                                         |
| `openapi.yaml`                              | Kópia `docs/openapi.yaml` vygenerovaná `npm run gen:public-openapi`                                                       |
| `images/`, `sponsors/`, `deyin.svg`         | Diagramy toku úrovní, banner sponzora, umelecké diela README                                                              |

## `skills/` — schopnosti agentov

46 zručností, každý jeden priečinok so `SKILL.md` (`cli-*`, `omni-*`, `config-codex-cli`, `ponytail`), plus `skills/README.md`. `src/lib/agentSkills/catalog.ts` ich číta za behu a odhaľuje ich prostredníctvom `/api/agent-skills`, MCP a A2A. Väčšinu manifestov generuje `src/lib/agentSkills/generator.ts` (`scripts/skills/generate-agent-skills.mjs`; `npm run check:agent-skills-sync` kontroluje drift). Pozri [AGENT-SKILLS.md](../frameworks/AGENT-SKILLS.md).

---

## `scripts/` — konštrukcia, brány a nástroje

Približne 435 sledovaných súborov. Nové skripty idú do jedného z podpriečinkov povolených `AGENTS.md`; jednorazový kód ide v `scripts/ad-hoc/`.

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

Často používané vstupné body:

| Skript                                                              | Účel                                                                                                    |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `dev/run-next.mjs`                                                  | `npm run dev` / `npm start` bežec                                                                       |
| `build/build-next-isolated.mjs`                                     | Zostaví Next.js po kontrole natívnej závislosti v `npm run build` a `npm run build:fast`                |
| `build/colocate-standalone.mjs`                                     | Zbalí samostatných pracovníkov po úspechu Next.js v `npm run build`                                     |
| `build/prepublish.ts`                                               | `npm run build:cli`: zostaví npm `dist/`                                                                |
| `build/postinstall.mjs`                                             | npm `postinstall` hák                                                                                   |
| `build/publicOpenApi.mjs`                                           | `npm run gen:public-openapi`                                                                            |
| `docs/gen-provider-reference.ts`                                    | `npm run gen:provider-reference` (regeneruje PROVIDER_REFERENCE.md)                                     |
| `docs/gen-openapi-module.mjs`                                       | `npm run build:docs` (generuje `src/app/docs/lib/openapi.generated.ts`)                                 |
| `i18n/run-translation.mjs`                                          | `npm run i18n:run` (zrkadlá dokumentov)                                                                 |
| `i18n/generate-route-namespaces.mjs`                                | `npm run gen:i18n-routes`                                                                               |
| `release/aggregate-changelog.mjs`                                   | Zloží fragmenty `changelog.d/` do `CHANGELOG.md`                                                        |
| `check/check-fabricated-docs.mjs`                                   | `npm run check:fabricated-docs` (brána presnosti dokumentu)                                             |
| `check/check-tracked-artifacts.mjs`                                 | `npm run check:tracked-artifacts` (blokuje sledované koreňové cesty `_*` )                              |
| `quality/check-quality-ratchet.mjs`                                 | `npm run quality:ratchet` (metrická račňa proti `config/quality/`)                                      |
| `dev/run-playwright-tests.mjs`                                      | `npm run test:e2e`                                                                                      |
| `dev/run-protocol-clients-tests.mjs`, `dev/run-ecosystem-tests.mjs` | `npm run test:protocols:e2e`, `npm run test:ecosystem`                                                  |
| `dev/new-worktree.sh`                                               | Vytvorí izolovaný vývojový pracovný strom — pozri [WORKTREE_ISOLATION.md](../ops/WORKTREE_ISOLATION.md) |
| `dev/sync-ui-kit.sh`                                                | Synchronizuje `packages/ui-kit/src` s pripnutým upstream odovzdaním                                     |

Súpis brány a zásady: [QUALITY_GATES.md](QUALITY_GATES.md).

## `config/` — konfigurácia verzie a stav brány

| Cesta                                    | Účel                                                                                                                         |
| ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `i18n.json` / `i18n-schema.json`         | Podporované miestne nastavenia (zdroj počtu miestnych nastavení) a ich schéma                                                |
| `payloadRules.json`                      | Upstream pravidlá užitočného zaťaženia (`open-sse/services/payloadRules.ts`)                                                 |
| `cli-tools-manifest.json`                | Prejav integrovateľných nástrojov CLI (`bin/cli/cli-manifest.mjs`)                                                           |
| `alibaba-free-tier-allowlist.json`       | Alibaba zoznam povolených modelov voľnej úrovne                                                                              |
| `ci/toolchain.json`                      | verzie nástrojov CI                                                                                                          |
| `quality/quality-baseline.json`          | Základná línia multimetrickej račne (pokrytie, varovania, duplikácia, ...)                                                   |
| `quality/*-baseline.json`                | Zmrazené základné čiary pre jednotlivé brány (zložitosť, duplikácia, veľkosť súboru, rezy na kontrolu typu, testovanie, ...) |
| `quality/*-allowlist.json`               | Zoznamy povolených brán (závislosti, licencie, pripisovanie AI, testy zabudnutých súrodencov, ...)                           |
| `quality/eslint-suppressions.json`       | Zmrazené potlačenia ESLint aplikované pomocou `npm run lint`                                                                 |
| `quality/gate-manifest.json`             | Manifest brány skontrolovaný `scripts/quality/gate-manifest.mjs`                                                             |
| `quality/vitest-exclusions.json`         | Karanténny inventár pre `vitest.quarantine.config.ts`                                                                        |
| `quality/release-acceptance.schema.json` | Schéma dôkazov o uvoľnení a prijatí — pozri [QUALITY_EVIDENCE_CONTRACT.md](QUALITY_EVIDENCE_CONTRACT.md)                     |
| `release/`                               | Odsúhlasenia protokolu zmien a natívny manifest wreq-js, inventár licencií a upozornenia                                     |

## fragmenty protokolu zmien `changelog.d/` —

PR pridá jeden fragment namiesto úpravy `CHANGELOG.md`: `features/`, `fixes/` alebo `maintenance/` s názvom `<PR-number>-<slug>.md`. V čase uvoľnenia ich `scripts/release/aggregate-changelog.mjs` zloží do `CHANGELOG.md` a odstráni ich; `npm run check:changelog-integrity` ich potvrdzuje. Podrobnosti v `changelog.d/README.md`.

---

## `docs/` — verejná dokumentácia

Sekcie uvedené v `source.config.ts` sa kompilujú do lokality `/docs` (s vylúčením niekoľkých stránok zabezpečenia iba pre operátora); `docs/meta.json` nastavuje poradie bočného panela. Začnite na [README.md](../README.md).

| Cesta                   | Obsah                                                                                                                                                                        |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `getting-started/`      | Rýchly štart, vlastný hostiteľ, poskytovatelia, bezplatné úrovne, Auto-Combo a sprievodcovia webovými súbormi cookie                                                         |
| `guides/`               | Príručky pre operátora a vývojára: setup, Docker, Electron, PWA, Termux, CLIs, i18n, riešenie problémov, používateľská príručka                                              |
| `architecture/`         | Architektúra, referencia kódovej základne, recepty úprav, authz, odolnosť, brány kvality, systém dizajnu, táto mapa                                                          |
| `reference/`            | referencia API, premenné prostredia, príznaky funkcií, nástroje CLI, bezplatné úrovne, vygenerovaná referencia poskytovateľa, odstránení poskytovatelia                      |
| `frameworks/`           | MCP, A2A, ACP, zručnosti, pamäť, pluginy, cloud agenti, webhooky, evals, export logu, Radar, Playground, …                                                                   |
| `routing/`              | Auto-Combo, zdôvodnenie replay/routing, podiel kvóty, rebríček predplatného, prísne nulové náklady, …                                                                        |
| `security/`             | Zábradlia, dezinfekcia chýb, CORS, SSO, úniková politika, úrovne ochrany trasy, dodávateľský reťazec, …                                                                      |
| `compression/`          | Sprievodca kompresiou, motory, RTK, formát pravidiel, jazykové balíčky, kontextové úpravy                                                                                    |
| `ops/`                  | Priebeh vydania, vetvenie, zlučovací vlak, nasadenie (VM, Fly.io, Kubernetes), databáza, proxy, pracovné stromy, podrobnosti o tvrdých pravidlách                            |
| `providers/`            | Príručky pre jednotlivých poskytovateľov (Claude Code, ChatGPT Web, Cursor, GitHub Copilot, …)                                                                               |
| `comparison/`           | OmniRoute v porovnaní s alternatívami                                                                                                                                        |
| `integrations/`         | Integračné poznámky (fal.ai native, MarkItDown MCP); nie je skompilovaný do `/docs`                                                                                          |
| `openapi.yaml`          | zdroj OpenAPI ; kanály `src/app/docs/lib/openapi.generated.ts`, `public/openapi.yaml` a `bin/cli/api-commands/`                                                              |
| `diagrams/`             | Zdroje morskej panny (`.mmd`), vykreslené SVGs (`exported/`) a README SVGs z `scripts/docs/gen-readme-*`                                                                     |
| `assets/`               | SVGs s príznakom jazyka a ďalšie aktíva README                                                                                                                               |
| `screenshots/`          | Snímky obrazovky používané README a sprievodcami                                                                                                                             |
| `i18n/`                 | Preložené zrkadlá: jeden priečinok na miestne nastavenie (66) s koreňovými dokumentmi a podmnožinou `docs/` ; vyrába `npm run i18n:run` — pozri [I18N.md](../guides/I18N.md) |
| `*.md` najvyššej úrovne | `README.md` (index dokumentu), `DEVELOPER-ENVIRONMENT.md` a niekoľko samostatných poznámok                                                                                   |

Kľúčové vstupné body: [ARCHITECTURE.md](ARCHITECTURE.md), [CODEBASE_DOCUMENTATION.md](CODEBASE_DOCUMENTATION.md), [MODIFICATION_SCENARIOS.md](MODIFICATION_SCENARIOS.md), [ENVIRONMENT.md](../reference/ENVIRONMENT.md), [PROVIDER_REFERENCE.md](../reference/PROVIDER_REFERENCE.md) (vygenerované `npm run gen:provider-reference`).

---

## testovacie súpravy `tests/` —

Približne 9 670 sledovaných súborov. Testovacie súbory patria sem, nie do koreňového adresára projektu. Výnimky: spoločne umiestnené priečinky `__tests__/` v `src/` a `open-sse/`, ktoré zhromažďujú konfigurácie Vitest.

| Cesta                                                  | Obsah                                                                                                                                                                                          | Bežec                                                                                   |
| ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `tests/unit/`                                          | Testy jednotiek (viac ako 9 000 súborov): mnohé na najvyššej úrovni plus priečinky domény (`ui/`, `compression/`, `build/`, `guardrails/`, `db/`, `cli/`, `api/`, `dashboard/`, `combo/`, ...) | Testovací bežec uzla (`npm run test:unit`); `*.tsx` cez `test:vitest:ui`                |
| `tests/unit/serial/`                                   | Testy citlivé na CPU prebiehajú súbežne 1                                                                                                                                                      | `npm run test:unit:serial`                                                              |
| `tests/unit/autoCombo/`, `tests/unit/api/**/*.spec.ts` | Vitest suity v strome jednotiek                                                                                                                                                                | `npm run test:vitest`                                                                   |
| `tests/integration/`                                   | Multimodulové a integračné testy DB ; `combo-matrix/`, `combo-live/`, `services/`                                                                                                              | `npm run test:integration`, `test:combo:matrix`, `test:combo:live`, `test:services:int` |
| `tests/e2e/`                                           | Playwright `*.spec.ts` + živé suity `ecosystem.test.ts`, `protocol-clients.test.ts`                                                                                                            | `npm run test:e2e`, `test:ecosystem`, `test:protocols:e2e`                              |
| `tests/boundary/`                                      | `*.live.test.ts` proti spustenej inštancii                                                                                                                                                     | `npm run test:boundary:live`                                                            |
| `tests/homolog/`                                       | Homologačné sady (`api/`, `ui/` s vlastnou konfiguráciou Playwright )                                                                                                                          | `npm run homolog` — pozri [HOMOLOGATION.md](../ops/HOMOLOGATION.md)                     |
| `tests/load/`                                          | Načítať a namočiť skripty (k6)                                                                                                                                                                 | Pracovný postup nočnej odolnosti                                                        |
| `tests/_setup/`                                        | `--import` / setup súbory (izolovaný dátový adresár, výstupná ochrana, Vitest UI polyfills)                                                                                                    | Naložené bežcami                                                                        |
| `tests/_helpers/`, `tests/helpers/`                    | Zdieľaní pomocníci pri testovaní (zlaté snímky, relácia správy, ...)                                                                                                                           | Dovezené testami                                                                        |
| `tests/fixtures/`                                      | Údaje o upínači a upínače podriadeného procesu                                                                                                                                                 | Dovezené testami                                                                        |
| `tests/snapshots/`                                     | Zlaté pilníky pre `tests/helpers/goldenSnapshot.ts`                                                                                                                                            | Dovezené testami                                                                        |
| `tests/manual/`                                        | `.http` súbory pre manuálne volania REST                                                                                                                                                       | manuál                                                                                  |
| `tests/security/`                                      | Bezpečnostné skripty shellu                                                                                                                                                                    | Manuálne / jednotkové testovacie prípravky                                              |
| `tests/types/`                                         | Upevnenia zmlúv na úrovni typu                                                                                                                                                                 | —                                                                                       |

Úplná matica: `CONTRIBUTING.md` → "Running Tests" a [COVERAGE_PLAN.md](../ops/COVERAGE_PLAN.md).

---

## `deploy/` — Kubernetes

| Cesta                                              | Účel                                                                                                                        |
| -------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `deploy/helm/omniroute/`                           | Helm chart (`Chart.yaml`, `values.yaml`, šablóny pre nasadenie, služba, vstup, PVC, tajné, konfiguračná mapa)               |
| `deploy/kubernetes/base/`                          | Prispôsobiť základňu (názvový priestor, nasadenie, služba, PVC, konfiguračná mapa, sieťová politika, `secret.example.yaml`) |
| `deploy/kubernetes/overlays/k3s/`, `overlays/k8s/` | Prekrytia špecifické pre klaster (trieda úložiska, zdroje, sondy)                                                           |
| `deploy/kubernetes/components/`                    | Prihlásiť Ingress pre ingress-nginx alebo Traefik, každý so svojím pravidlom povolenia NetworkPolicy                        |

Pozri [KUBERNETES_DEPLOYMENT_GUIDE.md](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).

## `docker/` — pomocné obrázky

| Cesta                               | Účel                                                                                                                    |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `docker/chatgpt-web-codex-browser/` | Bezhlavý obrázok prehliadača s proxy CDP pre ChatGPT Web executor — pozri [CHATGPT_WEB.md](../providers/CHATGPT_WEB.md) |
| `docker/devin-bridge/`              | obrázok mosta Devin, zostavenie súboru, simulácie a ochrana siete                                                       |
| `docker/vnc-browser/`               | Chromium so VNC pre interaktívne relácie prehliadača                                                                    |

Hlavný obrázok je koreň `Dockerfile`; pozri [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md).

## recepty komunity `contrib/` — (oficiálne nepodporované)

| Cesta                   | Účel                                                                                                                                               |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `contrib/podman/`       | Podman štvorkolky (kontajner, objem, sieť, Redis)                                                                                                  |
| `contrib/vps/`          | VPS `compose.yaml` + `.env.example`                                                                                                                |
| `contrib/windows/`      | spúšťače `.bat` na spustenie z pokladne Windows                                                                                                    |
| `contrib/session-sync/` | README pre rozšírenie prehliadača na synchronizáciu relácie tretej strany — pozri [SESSION-SYNC-EXTENSION.md](../guides/SESSION-SYNC-EXTENSION.md) |

## `examples/`

| Cesta                           | Účel                                                                       |
| ------------------------------- | -------------------------------------------------------------------------- |
| `examples/omniroute-cmd-hello/` | Minimálny príkazový plugin — pozri [PLUGINS.md](../frameworks/PLUGINS.md)  |
| `examples/plugins/`             | Príklady doplnkov: langfuse, request-logger, theme-manager, welcome-banner |
| `examples/quickstart/`          | Útržky klienta: curl, Node.js (axios), PHP, Python                         |

---

## `.github/` — GitHub integrácia

| Cesta                                                        | Účel                                                                                                                                                                                                                                                                                     |
| ------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `.github/workflows/`                                         | CI (`ci.yml`, `quality.yml`, `build.yml`), bezpečnostné skenovanie (`codeql.yml`, `semgrep.yml`, `scorecard.yml`, `dast-smoke.yml`), plánované sady `nightly-*.yml`, publikovanie (`npm-publish.yml`, `docker-publish.yml`, `electron-release.yml`), pracovné postupy uvoľnenia a údržby |
| `.github/actions/npm-ci-retry/`                              | Zložená akcia: `npm ci` s vyrovnávacou pamäťou a skúste to znova                                                                                                                                                                                                                         |
| `.github/actions/prepare-unit-storage/`                      | Zložená akcia: uvoľní miesto na disku runner a potom nainštaluje závislosti                                                                                                                                                                                                              |
| `.github/ISSUE_TEMPLATE/`                                    | Formuláre problémov s chybami, funkciami a testovaním                                                                                                                                                                                                                                    |
| `.github/pull_request_template.md`, `PULL_REQUEST_TEMPLATE/` | Predvolená šablóna PR plus varianty bugfix/feature                                                                                                                                                                                                                                       |
| `.github/CODEOWNERS`, `FUNDING.yml`, `dependabot.yml`        | Vlastníci kódu, sponzorské odkazy, aktualizácie závislostí                                                                                                                                                                                                                               |
| `.github/labels.yml`                                         | Definície štítkov použité `npm run labels:sync`                                                                                                                                                                                                                                          |
| `.github/copilot-instructions.md`                            | inštrukcie GitHub Copilot (povrch pokynov pre agenta)                                                                                                                                                                                                                                    |

CI mapa práce: [QUALITY_GATES.md](QUALITY_GATES.md).

## `.husky/` — git háčiky

| Súbor        | Účel                                                                                                                                                                    |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pre-commit` | Kontrola identity Git, lint-staged, gate manifest, synchronizácia dokumentov, ľubovoľný rozpočet, typová stupnica, sledované artefakty a kontroly snímok súpravy ui-kit |
| `commit-msg` | `scripts/check/check-ai-attribution.mjs` v správe odovzdania                                                                                                            |
| `pre-push`   | Zámerne ľahké: kontrola zdravého rozumu PATH/npm, ktorá končí 0                                                                                                         |

Runtime háku v `.husky/_/` sa generuje pri inštalácii a nesleduje sa.

---

## Navigačné tipy

- **Nový prispievateľ?** `CONTRIBUTING.md` → `AGENTS.md` → [ARCHITECTURE.md](ARCHITECTURE.md) → [CODEBASE_DOCUMENTATION.md](CODEBASE_DOCUMENTATION.md).
- **Zmena niečoho spoločného** (poskytovateľ, trasa, modul DB, nástroj MCP, zručnosť A2A )? Sledujte [MODIFICATION_SCENARIOS.md](MODIFICATION_SCENARIOS.md).
- **Chcete pridať poskytovateľa?** Najprv skontrolujte [REMOVED_PROVIDERS.md](../reference/REMOVED_PROVIDERS.md) a potom krížovo skontrolujte [PROVIDER_REFERENCE.md](../reference/PROVIDER_REFERENCE.md).
- **Beží lokálne?** [SETUP_GUIDE.md](../guides/SETUP_GUIDE.md).
- **Nasadenie?** [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md), [SELF_HOST_GUIDE.md](../getting-started/SELF_HOST_GUIDE.md), [VM_DEPLOYMENT_GUIDE.md](../ops/VM_DEPLOYMENT_GUIDE.md), [FLY_IO_DEPLOYMENT_GUIDE.md](../ops/FLY_IO_DEPLOYMENT_GUIDE.md), [KUBERNETES_DEPLOYMENT_GUIDE.md](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).
- **Uvoľnenie?** [RELEASE_CHECKLIST.md](../ops/RELEASE_CHECKLIST.md).
- **Zlyhala kvalitná brána?** [QUALITY_GATES.md](QUALITY_GATES.md) a [QUALITY_GATE_PLAYBOOK.md](../ops/QUALITY_GATE_PLAYBOOK.md).

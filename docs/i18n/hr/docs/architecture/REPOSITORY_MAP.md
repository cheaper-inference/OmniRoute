# Repository Map (Hrvatski)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/REPOSITORY_MAP.md) · 🇪🇹 [am](../../../am/docs/architecture/REPOSITORY_MAP.md) · 🇸🇦 [ar](../../../ar/docs/architecture/REPOSITORY_MAP.md) · 🇦🇿 [az](../../../az/docs/architecture/REPOSITORY_MAP.md) · 🇧🇬 [bg](../../../bg/docs/architecture/REPOSITORY_MAP.md) · 🇧🇩 [bn](../../../bn/docs/architecture/REPOSITORY_MAP.md) · 🇧🇦 [bs](../../../bs/docs/architecture/REPOSITORY_MAP.md) · 🇨🇿 [cs](../../../cs/docs/architecture/REPOSITORY_MAP.md) · 🇩🇰 [da](../../../da/docs/architecture/REPOSITORY_MAP.md) · 🇩🇪 [de](../../../de/docs/architecture/REPOSITORY_MAP.md) · 🇬🇷 [el](../../../el/docs/architecture/REPOSITORY_MAP.md) · 🇪🇸 [es](../../../es/docs/architecture/REPOSITORY_MAP.md) · 🇪🇪 [et](../../../et/docs/architecture/REPOSITORY_MAP.md) · 🇮🇷 [fa](../../../fa/docs/architecture/REPOSITORY_MAP.md) · 🇫🇮 [fi](../../../fi/docs/architecture/REPOSITORY_MAP.md) · 🇫🇷 [fr](../../../fr/docs/architecture/REPOSITORY_MAP.md) · 🇮🇪 [ga](../../../ga/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [gu](../../../gu/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [ha](../../../ha/docs/architecture/REPOSITORY_MAP.md) · 🇮🇱 [he](../../../he/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [hi](../../../hi/docs/architecture/REPOSITORY_MAP.md) · 🇭🇺 [hu](../../../hu/docs/architecture/REPOSITORY_MAP.md) · 🇦🇲 [hy](../../../hy/docs/architecture/REPOSITORY_MAP.md) · 🇮🇩 [id](../../../id/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [ig](../../../ig/docs/architecture/REPOSITORY_MAP.md) · 🇮🇹 [it](../../../it/docs/architecture/REPOSITORY_MAP.md) · 🇯🇵 [ja](../../../ja/docs/architecture/REPOSITORY_MAP.md) · 🇬🇪 [ka](../../../ka/docs/architecture/REPOSITORY_MAP.md) · 🇰🇭 [km](../../../km/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [kn](../../../kn/docs/architecture/REPOSITORY_MAP.md) · 🇰🇷 [ko](../../../ko/docs/architecture/REPOSITORY_MAP.md) · 🇱🇹 [lt](../../../lt/docs/architecture/REPOSITORY_MAP.md) · 🇱🇻 [lv](../../../lv/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [ml](../../../ml/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [mr](../../../mr/docs/architecture/REPOSITORY_MAP.md) · 🇲🇾 [ms](../../../ms/docs/architecture/REPOSITORY_MAP.md) · 🇲🇹 [mt](../../../mt/docs/architecture/REPOSITORY_MAP.md) · 🇲🇲 [my](../../../my/docs/architecture/REPOSITORY_MAP.md) · 🇳🇵 [ne](../../../ne/docs/architecture/REPOSITORY_MAP.md) · 🇳🇱 [nl](../../../nl/docs/architecture/REPOSITORY_MAP.md) · 🇳🇴 [no](../../../no/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [or](../../../or/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [pa](../../../pa/docs/architecture/REPOSITORY_MAP.md) · 🇵🇭 [phi](../../../phi/docs/architecture/REPOSITORY_MAP.md) · 🇵🇱 [pl](../../../pl/docs/architecture/REPOSITORY_MAP.md) · 🇵🇹 [pt](../../../pt/docs/architecture/REPOSITORY_MAP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/REPOSITORY_MAP.md) · 🇷🇴 [ro](../../../ro/docs/architecture/REPOSITORY_MAP.md) · 🇷🇺 [ru](../../../ru/docs/architecture/REPOSITORY_MAP.md) · 🇱🇰 [si](../../../si/docs/architecture/REPOSITORY_MAP.md) · 🇸🇰 [sk](../../../sk/docs/architecture/REPOSITORY_MAP.md) · 🇸🇮 [sl](../../../sl/docs/architecture/REPOSITORY_MAP.md) · 🇷🇸 [sr](../../../sr/docs/architecture/REPOSITORY_MAP.md) · 🇸🇪 [sv](../../../sv/docs/architecture/REPOSITORY_MAP.md) · 🇰🇪 [sw](../../../sw/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [ta](../../../ta/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [te](../../../te/docs/architecture/REPOSITORY_MAP.md) · 🇹🇭 [th](../../../th/docs/architecture/REPOSITORY_MAP.md) · 🇹🇷 [tr](../../../tr/docs/architecture/REPOSITORY_MAP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/REPOSITORY_MAP.md) · 🇵🇰 [ur](../../../ur/docs/architecture/REPOSITORY_MAP.md) · 🇺🇿 [uz](../../../uz/docs/architecture/REPOSITORY_MAP.md) · 🇻🇳 [vi](../../../vi/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [yo](../../../yo/docs/architecture/REPOSITORY_MAP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/REPOSITORY_MAP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/REPOSITORY_MAP.md)

---

> **Što živi gdje: svaki praćeni direktorij najviše razine i korijenska datoteka, sa svrhom u jednom retku.**
>
> Upotrijebite ovu kartu kako biste se snašli u bazi kodova, a zatim slijedite veze do namjenskih dokumenata. Brojevi datoteka dolaze iz `git ls-files` i mijenjaju se s gotovo svakim izdanjem. Tretirajte ih kao redove veličina.

## Drvo najviše razine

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

Lokalne, generirane ili privatne staze (sve ignorirane, nikad predane, nisu dalje opisane):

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

## Root datoteke

Sve praćene datoteke u korijenu repozitorija (`git ls-files | grep -v /`), grupirane po funkciji.

### Projektna dokumentacija

| File                     | Svrha                                                                              |
| ------------------------ | ---------------------------------------------------------------------------------- |
| `README.md`              | Odredišna stranica: pregled značajki, brzi početak, metode instalacije             |
| `CHANGELOG.md`           | Dnevnik promjena po izdanju (fragmenti iz `changelog.d/` presavijeni su ovdje)     |
| `ROADMAP.md`             | Javni putokaz                                                                      |
| `LICENSE`                | MIT licenca                                                                        |
| `THIRD_PARTY_NOTICES.md` | Obavijesti za paketni kod treće strane (na primjer wreq-js vezanja)                |
| `CONTRIBUTING.md`        | Vodič za suradnike: postavljanje, konvencionalna predaja, testna matrica, PR tijek |
| `SECURITY.md`            | Politika prijavljivanja ranjivosti                                                 |
| `CODE_OF_CONDUCT.md`     | Očekivanja ponašanja zajednice                                                     |
| `llm.txt`                | Sažetak projekta u čistom tekstu za LLM alate za indeksiranje i pomoćnike          |

### Upute AI-pomoćnika

| File        | Svrha                                                                                  |
| ----------- | -------------------------------------------------------------------------------------- |
| `AGENTS.md` | Jedan izvor istine za svakog AI asistenta: konvencije, vrata kvalitete, stroga pravila |
| `CLAUDE.md` | Claude Code–specifične delte; uvozi `AGENTS.md`                                        |
| `GEMINI.md` | Delte specifične za Blizance; pokazuje natrag na `AGENTS.md`                           |

Ugniježđeni vodiči također postoje pored koda koji opisuju: `open-sse/services/AGENTS.md` i `src/lib/db/AGENTS.md`.

### Manifesti paketa i lanac alata Node

| File                       | Svrha                                                                                    |
| -------------------------- | ---------------------------------------------------------------------------------------- |
| `package.json`             | npm manifest: skripte, ovisnosti, `engines`, `workspaces`, objavljeni `files`            |
| `package-lock.json`        | Zaključano stablo ovisnosti                                                              |
| `pnpm-workspace.yaml`      | pnpm popis radnog prostora (`packages/*`, `open-sse`) i popis dopuštenih izvornih izrada |
| `.npmrc` / `.npmignore`    | npm config i objavljivanje izuzetaka                                                     |
| `.node-version` / `.nvmrc` | Pribadače verzije čvora za upravitelje verzija                                           |
| `flake.nix` / `flake.lock` | Nix dev shell i njegovo zaključavanje                                                    |
| `Makefile`                 | `make` prečaci koji delegiraju npm skripte                                               |

### TypeScript, Next.js i docs build

| File                                      | Svrha                                                                               |
| ----------------------------------------- | ----------------------------------------------------------------------------------- |
| `tsconfig.json`                           | Osnovna TypeScript konfiguracija i aliasi puta (`@/*`, `@omniroute/open-sse`)       |
| `tsconfig.typecheck-core.json`            | `npm run typecheck:core` kriška                                                     |
| `tsconfig.typecheck-noimplicit-core.json` | `npm run typecheck:noimplicit:core` (strogi `noImplicitAny`) kriška                 |
| `tsconfig.typecheck-api.json`             | Odsječak provjere tipa API rute (`scripts/check/check-api-typecheck.mjs`)           |
| `tsconfig.typecheck-dashboard.json`       | Isječak provjere tipa nadzorne ploče (`npm run check:dashboard-typecheck`)          |
| `tsconfig.build.json`                     | Provjera tipa proizvodnje (`npm run typecheck:build`, `check:build-typecheck`)      |
| `tsconfig.mitm.json`                      | MITM build config koji koristi `scripts/build/buildMitm.mjs`                        |
| `next.config.mjs`                         | Next.js 16 konfiguracija (samostalni izlaz, aliasi profila izgradnje)               |
| `source.config.ts`                        | Fumadocs `defineDocs` konfiguracija: koji se `docs/` odjeljci kompiliraju u `/docs` |
| `postcss.config.mjs`                      | PostCSS / Tailwind cjevovod                                                         |

### Lint i oblikovanje

| File                                      | Svrha                                                                                                              |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `eslint.config.mjs`                       | Glavna ESLint ravna konfiguracija (`npm run lint`, sa `config/quality/eslint-suppressions.json`)                   |
| `eslint.complexity-ratchets.config.mjs`   | Samostalna konfiguracija koju upotrebljavaju čegrtaljke složenosti i kognitivne složenosti u jednom ESLint prolazu |
| `eslint.complexity.config.mjs`            | Samostalna konfiguracija samo s jezgrom `complexity` + `max-lines-per-function` (koristi se u testovima)           |
| `prettier.config.mjs` / `.prettierignore` | Prettier pravila i izuzeća                                                                                         |
| `.editorconfig`                           | Zadane postavke uređivača (uvlačenje od 2 razmaka)                                                                 |
| `.markdownlint.json`                      | Savjetodavna markdown lint (`npm run lint:md`)                                                                     |
| `.vale.ini`                               | Savjetodavna proza lint (`npm run lint:prose`), vokabular u `.vale/`                                               |

### Testovi, evaluacija i pokrivenost

| File                          | Svrha                                                                                                  |
| ----------------------------- | ------------------------------------------------------------------------------------------------------ |
| `vitest.config.ts`            | jsdom Vitest paket: `npm run test:vitest:ui` (nadzorna ploča `.tsx`, kuke, memory/skills testovi)      |
| `vitest.mcp.config.ts`        | Čvor Vitest paket: `npm run test:vitest` (MCP server, autoCombo, combo, API `.spec.ts`)                |
| `vitest.quarantine.config.ts` | Pokreće datoteke u karanteni navedene u `config/quality/vitest-exclusions.json`                        |
| `vitest.e2e-live.config.ts`   | Vitest paketi poslužitelja uživo (`tests/e2e/ecosystem.test.ts`, `tests/e2e/protocol-clients.test.ts`) |
| `playwright.config.ts`        | Playwright E2E (`tests/e2e/**/*.spec.ts`, `npm run test:e2e`)                                          |
| `stryker.conf.mjs`            | Stryker mutacijsko testiranje (`npm run test:mutation`; izračunava `tap.testFiles` iz `mutate`)        |
| `stryker.disablebail.mjs`     | Stryker varijanta bez jamstva, za mjerenje redundantnosti testa                                        |
| `promptfooconfig.yaml`        | promptfoo LLM-sigurnosni paket                                                                         |
| `codecov.yml`                 | Codecov patch-pokrivenost postavki                                                                     |

### Docker i implementacija

| File                              | Svrha                                                                             |
| --------------------------------- | --------------------------------------------------------------------------------- |
| `Dockerfile`                      | Slika u više faza (`builder` → `runner-base` → `runner-web` / `runner-cli*`)      |
| `Dockerfile.bun`                  | Alternativna slika na Bun runtimeu (izradio `docker-publish.yml`)                 |
| `docker-compose.yml`              | Zadano sastavljanje s profilima (base, web, cli, host, memory, cliproxyapi, …)    |
| `docker-compose.prod.yml`         | Odvojena instanca produkcijske snimke na portu 20130                              |
| `docker-compose.selfhost.yml`     | Samodomaćin povratne petlje s jednom naredbom (parovi sa `.env.selfhost.example`) |
| `docker-compose.ollama-local.yml` | Docker OmniRoute razgovara s domaćim Ollama-om                                    |
| `.dockerignore`                   | izuzeća konteksta izgradnje Docker                                                |
| `fly.toml`                        | Konfiguracija aplikacije Fly.io (port 20128, `/data` volumen)                     |

### Botovi za sigurnost, opskrbni lanac i repozitorij

| File                                         | Svrha                                                                                   |
| -------------------------------------------- | --------------------------------------------------------------------------------------- |
| `.gitleaks.toml`                             | gitleaks pravila tajnog skeniranja i liste dopuštenih                                   |
| `.trivyignore`                               | Suzbijanje prihvatljivog rizika za skeniranje slike spremnika                           |
| `.zizmor.yml`                                | zizmor GitHub Konfiguracija sigurnosne revizije radnji                                  |
| `socket.yml`                                 | Konfiguracija aplikacije Socket.dev (staza ignorira; nije CI vrata)                     |
| `sonar-project.properties`                   | SonarQube/SonarCloud konfiguracija projekta                                             |
| `knip.json`                                  | Isjeci neiskorištenu files/exports/deps konfiguraciju (feeds `npm run check:dead-code`) |
| `.size-limit.json`                           | Proračuni veličine paketa                                                               |
| `.mergify.yml`                               | Mergify konfiguracija reda čekanja spajanja                                             |
| `.coderabbit.yaml`                           | CodeRabbit pregled konfig                                                               |
| `.cbmignore`                                 | Popis zanemarivanja za indeks koda codebase-memory-mcp                                  |
| `.gitignore` / `.gitattributes` / `.mailmap` | Ignoriraj pravila, LF završetke redaka za skripte, kanonske identitete autora           |

### Predlošci okruženja, stanje i feedovi

| File                        | Svrha                                                                       |
| --------------------------- | --------------------------------------------------------------------------- |
| `.env.example`              | Predložak kopiran u `.env` pri prvoj instalaciji; referentni popis env vars |
| `.env.selfhost.example`     | Predložak za `docker-compose.selfhost.yml`                                  |
| `.env.homolog.example`      | Predložak za homologacijski trkač (`npm run homolog`)                       |
| `.env.devin-bridge.example` | Primjer env datoteke za postavljanje Devin mosta                            |
| `.i18n-state.json`          | Inkrementalno stanje prijevoda (izvorni raspršivači po dokumentu i jeziku)  |
| `news.json`                 | Lokalizirani feed najava (shema v2) čita nadzorna ploča                     |

---

## `src/` — Next.js aplikacija

Oko 4550 praćenih datoteka. Pseudonim puta `@/*` → `src/*`.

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

| Put                                                                 | Svrha                                                                                                                                                                                                  |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `app/api/v1/`                                                       | Javni API kompatibilan s OpenAI-om: chat, dovršeci, odgovori, poruke, ugradnje, slike, audio, video zapisi, glazba, ponovno rangiranje, moderacije, pretraživanje, datoteke, serije, ws, modeli, …     |
| `app/api/v1beta/`                                                   | Krajnje točke u stilu Blizanaca                                                                                                                                                                        |
| `app/api/` (ostale mape)                                            | Rute upravljanja i administracije: pružatelji usluga, kombinacije, postavke, ključevi, korištenje, zapisnici, mcp, a2a, acp, memorija, vještine, procjene, webhookovi, tuneli, dodaci, radar, alati, … |
| `app/api/tools/agent-bridge/`                                       | AgentBridge REST API — vidi [AGENTBRIDGE.md](../frameworks/AGENTBRIDGE.md)                                                                                                                             |
| `app/api/tools/traffic-inspector/`                                  | Prometni inspektor REST API — vidi [TRAFFIC_INSPECTOR.md](../frameworks/TRAFFIC_INSPECTOR.md)                                                                                                          |
| `app/(dashboard)/dashboard/`                                        | Jedna mapa po odjeljku nadzorne ploče (pružatelji usluga, kombinacije, zapisnici, korištenje, troškovi, predmemorija, kompresija, memorija, igralište, alati za pretraživanje, postavke, alati, …)     |
| `app/(dashboard)/home/`                                             | Početni zaslon i njegovi widgeti                                                                                                                                                                       |
| `app/docs/`                                                         | Preglednik dokumenata koji prikazuje Fumadocs odjeljke navedene u `source.config.ts`                                                                                                                   |
| `app/layout.tsx`, `page.tsx`, `manifest.ts`, `globals.css`          | Korijenski raspored, korijenski unos (preusmjeravanja), PWA manifest, globalni CSS                                                                                                                     |
| `app/error.tsx`, `global-error.tsx`, `not-found.tsx`, `loading.tsx` | Granice grešaka i rezerve                                                                                                                                                                              |

API rute slijede `Route → CORS → Zod validation → optional auth → policy → handler`; vidi [ARCHITECTURE.md](ARCHITECTURE.md) i [API_REFERENCE.md](../reference/API_REFERENCE.md).

Radarski zasloni vidljivi su prema zadanim postavkama. Sinkronizacija feedova počinje nakon pristanka sa zaslona Radar ili Free Tiers. Vidi [Aktivacija radara](../frameworks/RADAR.md#flag-radar_enabled-default-off).

### `src/lib/` — knjižnice poslužitelja

Otprilike 90 podmapa plus oko 90 modula najviše razine. Glavne grupe:

| Površina                    | Mape / datoteke                                                                                                     | Duboko zaroniti                                                                                                                                |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Baza podataka               | `db/` — domenski moduli, `migrations/`, `adapters/`, `repositories/`, `migrationRunner/`                            | [`src/lib/db/AGENTS.md`](../../src/lib/db/AGENTS.md), [DATABASE_GUIDE.md](../ops/DATABASE_GUIDE.md)                                            |
| Upotreba, kvota i potrošnja | `usage/`, `quota/`, `spend/`                                                                                        | [QUOTA_SHARE.md](../routing/QUOTA_SHARE.md), [COST_TRACKING.md](../guides/COST_TRACKING.md)                                                    |
| Pružatelji i modeli         | `providers/`, `providerModels/`, `modelValidation/`, `catalog/`, `radar/`, `freeProxyProviders/`                    | [RADAR.md](../frameworks/RADAR.md), [MODEL-VALIDATION.md](../guides/MODEL-VALIDATION.md)                                                       |
| OAuth i vjerodajnice        | `oauth/` (provideri/, usluge/, utils/), `zed-oauth/`, `copilot/`, `cursor/`, `credentialHealth/`                    | `resolvePublicCred()` (dokument operatera, nije javno objavljen)                                                                               |
| Sigurnost i upravljanje     | `guardrails/`, `compliance/`, `pii/`, `security/`                                                                   | [GUARDRAILS.md](../security/GUARDRAILS.md), [COMPLIANCE.md](../security/COMPLIANCE.md)                                                         |
| Značajke agenta             | `a2a/`, `acp/`, `cloudAgent/`, `memory/`, `skills/`, `agentSkills/`                                                 | [AGENT_PROTOCOLS_GUIDE.md](../frameworks/AGENT_PROTOCOLS_GUIDE.md), [MEMORY.md](../frameworks/MEMORY.md), [SKILLS.md](../frameworks/SKILLS.md) |
| Dodaci i usluge             | `plugins/`, `services/` (instalateri ugrađenih usluga i nadzornik)                                                  | [PLUGINS.md](../frameworks/PLUGINS.md), [EMBEDDED-SERVICES.md](../frameworks/EMBEDDED-SERVICES.md)                                             |
| Usmjeravanje i otpornost    | `combos/`, `routing/`, `resilience/`, `reasoningRouting/`, `promptCache/`                                           | [RESILIENCE_GUIDE.md](RESILIENCE_GUIDE.md)                                                                                                     |
| Proxyji i umrežavanje       | `proxyHealth/`, `proxySubscription/`, `proxyRelay/`, `proxyEvents/`, tunelski moduli                                | [PROXY_GUIDE.md](../ops/PROXY_GUIDE.md), [TUNNELS_GUIDE.md](../ops/TUNNELS_GUIDE.md)                                                           |
| Poslovi i raspored          | `jobs/`, `jobRegistry/`, `warmupScheduler/`                                                                         |                                                                                                                                                |
| Opservabilnost i izvoz      | `monitoring/`, `logExport/`, `webhooks/`, `audit/`, `events/`                                                       | [LOG-EXPORT.md](../frameworks/LOG-EXPORT.md), [WEBHOOKS.md](../frameworks/WEBHOOKS.md)                                                         |
| CLI i IDE integracija       | `cliTools/`, `cli-helper/`, `vscode/`, `inspector/`, `versionManager/`                                              | [CLI-TOOLS.md](../reference/CLI-TOOLS.md), [VSCODE-COPILOT.md](../guides/VSCODE-COPILOT.md)                                                    |
| Izvori konteksta            | `localCorpus/`, `notion/`, `obsidian/`                                                                              | [LOCAL_CORPUS_CONTEXT.md](../frameworks/LOCAL_CORPUS_CONTEXT.md)                                                                               |
| Ostale značajke             | `evals/`, `playground/`, `gamification/`, `telegram/`, `conductor/`, `batches/`, `deploy/`, `transfer/`, `sync/`, … | [EVALS.md](../frameworks/EVALS.md), [PLAYGROUND_STUDIO.md](../frameworks/PLAYGROUND_STUDIO.md)                                                 |

Moduli najviše razine koje vrijedi znati:

| File                                                           | Svrha                                                                  |
| -------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `cacheLayer.ts`, `idempotencyLayer.ts`, `semanticCache.ts`     | Predmemoriranje odgovora i idempotencija                               |
| `webhookDispatcher.ts`                                         | Isporuka webhooka s potpisom HMAC-a                                    |
| `cloudflaredTunnel.ts`, `ngrokTunnel.ts`, `tailscaleTunnel.ts` | Upravitelji tunela                                                     |
| `tokenHealthCheck*.ts`, `tokenRefreshCircuit.ts`               | Provjere ispravnosti pozadinskih vjerodajnica i krug osvježavanja      |
| `streamingPiiTransform.ts`, `streamingCredentialTransform.ts`  | Sredstva za dezinfekciju odgovora na strujanje                         |
| `gracefulShutdown.ts`, `serverLifecycle.ts`                    | Životni ciklus procesa                                                 |
| `*.stub.ts`                                                    | Završeci profila izgradnje zamijenjeni su aliasima u `next.config.mjs` |

### `src/lib/db/` — baza podataka

| Put                   | Svrha                                                                                                                        |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `db/core.ts`          | `getDbInstance()` singleton (WAL vođenje dnevnika)                                                                           |
| `db/migrations/`      | Numerirane, idempotentne `.sql` migracije (236 datoteka u vrijeme pisanja; `check-migration-numbering.mjs` čuva numeriranje) |
| `db/migrationRunner/` | Migracijski trkač                                                                                                            |
| `db/adapters/`        | SQLite driver adapteri (better-sqlite3, node:sqlite, bun:sqlite, sql.js)                                                     |
| `db/repositories/`    | implementacije SQLite repozitorija (kombinacije, unaprijed postavljene postavke igrališta, konfiguracija usmjeravanja)       |
| `db/<domain>.ts`      | Oko 175 modula domene (pružatelji, kombinacije, apiKeys, postavke, korištenje, …) — ih uvijek uvozi izravno                  |

### `src/domain/`, `src/server/`, `src/shared/`

| Put                                                            | Svrha                                                                                                                                                      |
| -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `domain/policyEngine.ts`                                       | Motor politike                                                                                                                                             |
| `domain/fallbackPolicy.ts`, `lockoutPolicy.ts`, `costRules.ts` | Rezervne odluke, politika zaključavanja, pravila o troškovima                                                                                              |
| `domain/quotaCache*.ts`, `quotaSnapshot*.ts`                   | Kvota predmemorije i postojanost snimke                                                                                                                    |
| `domain/assessment/`                                           | Model procjene (procjenitelj, kategorizator, samoiscjelitelj)                                                                                              |
| `server/authz/`                                                | Autorizacijski cjevovod i zaštita rute (`routeGuard.ts`) — vidi [AUTHZ_GUIDE.md](AUTHZ_GUIDE.md), [ROUTE_GUARD_TIERS.md](../security/ROUTE_GUARD_TIERS.md) |
| `server/origin/`, `server/cors/`                               | Public/MCP/WS izvorna rezolucija i CORS — vidi [CORS.md](../security/CORS.md)                                                                              |
| `server/ws/`                                                   | Live nadzorna ploča WebSocket poslužitelj                                                                                                                  |
| `shared/components/`                                           | Komponente nadzorne ploče i adapteri preko `packages/ui-kit` — pogledajte [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)                                             |
| `shared/constants/`                                            | Katalog pružatelja usluga (`providers.ts`), strategije usmjeravanja, CLI alati, mapa ikona, popis odbijenih uzvodnih zaglavlja, …                          |
| `shared/validation/`                                           | Zod sheme i pomoćnici za provjeru valjanosti                                                                                                               |
| `shared/utils/`                                                | Prekidač strujnog kruga, autentifikacija API-ključa, čekanja dohvaćanja, oznake značajki, …                                                                |
| `shared/middleware/`, `network/`, `services/`, `hooks/`        | Middleware za pristup chatu, mrežni pomoćnici, klijentske usluge, React kuke                                                                               |

---

## `open-sse/` — radni prostor motora za strujanje

npm radni prostor `@omniroute/open-sse` (oko 2390 praćenih datoteka). On obrađuje zahtjeve i izvršava dobavljača. Pregled: [OPEN_SSE_ARCHITECTURE.md](../frameworks/OPEN_SSE_ARCHITECTURE.md).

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

| Put                                                                                            | Svrha                                                                                                                                                                  |
| ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `combo.ts` + `combo/`                                                                          | Kombinirane strategije usmjeravanja — vidi [AUTO-COMBO.md](../routing/AUTO-COMBO.md)                                                                                   |
| `autoCombo/`                                                                                   | Auto-Combo bodovanje i paketi načina                                                                                                                                   |
| `accountFallback.ts` + `accountFallback/`                                                      | Hlađenje veze i zaključavanje modela — pogledajte [RESILIENCE_GUIDE.md](RESILIENCE_GUIDE.md)                                                                           |
| `rateLimitManager.ts` + `rateLimitManager/`                                                    | Praćenje ograničenja brzine i raščlanjivanje zaglavlja                                                                                                                 |
| `compression/`                                                                                 | Kompresijski motori (`engines/`), paketi pravila (`rules/`), `eval/`, `harness/`, `riskGate/` — pogledajte [COMPRESSION_GUIDE.md](../compression/COMPRESSION_GUIDE.md) |
| `tokenRefresh/`, `usage/`, `cache/`, `admission/`, `sessionPool/`, `codexAccount/`, `routing/` | Osvježavanje tokena, obračun korištenja, predmemorija, ulazne staze, skupovi sesija, Codex računi, pomoćnici za usmjeravanje                                           |
| `__tests__/`                                                                                   | Kolocirani Vitest paketi (prikupljeni Vitest konfiguracijama)                                                                                                          |
| `AGENTS.md`                                                                                    | Vodič za agente za ovu mapu                                                                                                                                            |

Uzorak: veliki modul `X.ts` pored mape `X/` znači da je modul podijeljen u manje datoteke (`handlers/chatCore.ts` + `handlers/chatCore/`, `services/combo.ts` + `services/combo/`).

### `open-sse/mcp-server/`

| Put                   | Svrha                                                                                               |
| --------------------- | --------------------------------------------------------------------------------------------------- |
| `server.ts`           | životni ciklus MCP poslužitelja                                                                     |
| `httpTransport.ts`    | Streamable HTTP i SSE prijenosi                                                                     |
| `scopeEnforcement.ts` | Provjere opsega po alatu                                                                            |
| `audit.ts`            | Zapisivanje revizijskog poziva alata                                                                |
| `schemas/`            | Definicije i opseg alata                                                                            |
| `tools/`              | Implementacije alata (memorija, vještine, kompresija, …)                                            |
| `toolSearch/`         | Pretraga alata                                                                                      |
| `README.md`           | Bilješke o unutarnjoj arhitekturi; cijeli katalog je u [MCP-SERVER.md](../frameworks/MCP-SERVER.md) |

---

## `packages/` — npm radni prostori

| Put                      | Svrha                                                                                                                                                                                                                                                                                                               |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/ui-kit/`       | `@omniroute/ui-kit`: snimka Keak CI UI kompleta od dobavljača, koja se koristi kao izvor. `UPSTREAM.md` pričvršćuje upstream commit, `PATCHES.md` navodi lokalne zakrpe. `src/` sinkronizira samo `scripts/dev/sync-ui-kit.sh` i čuva ga `npm run check:ui-kit-snapshot`. Vidi [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) |
| `packages/browser-pool/` | `@omniroute/browser-pool`: sučelja i implementacija skupa preglednika (`packages/browser-pool/src/index.ts`, `packages/browser-pool/src/interfaces.ts`). Navedeno u `workspaces`; skup preglednika za vrijeme izvođenja koji koristi gateway živi u `open-sse/services/`                                            |

## `@omniroute/` — zasebno objavljeni paketi

Ovo nisu npm radni prostori. Svaki ima svoj `package.json` i lockfile; mapa se šalje u `omniroute` tarball (`files: ["@omniroute/"]`).

| Put                              | Svrha                                                                                                                                     |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `@omniroute/opencode-plugin/`    | OpenCode dodatak (otkrivanje modela, `/connect` auth); koristi `omniroute setup-opencode` — vidi [OPENCODE.md](../frameworks/OPENCODE.md) |
| `@omniroute/opencode-plugin-v2/` | OpenCode dodatak za v2 Promise API — vidi [OPENCODE-V2-PLUGIN.md](../guides/OPENCODE-V2-PLUGIN.md)                                        |
| `@omniroute/opencode-provider/`  | Generator statičke konfiguracije; označen zastarjelim u vlastitom `package.json` u korist `opencode-plugin`                               |

---

## `bin/` — CLI i ops skripte

| Put                                                                         | Svrha                                                                                                                    |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `omniroute.mjs`                                                             | Glavni CLI unos (`omniroute serve`, `setup`, `doctor`, `providers`, `combo`, …)                                          |
| `reset-password.mjs`                                                        | `omniroute-reset-password` binarni                                                                                       |
| `mcp-server.mjs`                                                            | MCP stdio ulazna točka                                                                                                   |
| `antigravity-bridge.mjs`, `chatgpt-web-codex-mcp.mjs`                       | Pomoćni most / ulazne točke MCP                                                                                          |
| `aliasResolver.mjs`, `aliasResolverHook.mjs`                                | ESM resolve hook koji preslikava tsconfig pseudonime putanje za globalne instalacije                                     |
| `nodeRuntimeSupport.mjs`                                                    | Podržana provjera verzije Node.js                                                                                        |
| `snapshot-data.sh`, `restore-data.sh`, `restore-policies.sh`, `rollback.sh` | Skripte za oporavak od incidenata koje se samostalno hostiraju (dijele `_ops-common.sh`)                                 |
| `cold-start-bench.sh`                                                       | Referentna vrijednost hladnog pokretanja — vidi [PERF_BASELINE.md](../ops/PERF_BASELINE.md)                              |
| `cli/commands/`                                                             | Jedan modul po CLI naredbi (oko 100, uključujući `setup-*` integracije)                                                  |
| `cli/api-commands/`                                                         | Generirano iz `docs/openapi.yaml` od strane `npm run build:cli-api` — ne uređuj                                          |
| `cli/locales/`                                                              | CLI katalozi poruka (67 jezika)                                                                                          |
| `cli/tui/`, `cli/tui-components/`                                           | Terminal UI                                                                                                              |
| `cli/tray/`                                                                 | Sistemska traka i automatsko pokretanje (Windows PowerShell pozadina, sistemska traka na macOS/Linux)                    |
| `cli/runtime/`                                                              | Izvorna rezolucija vremena izvođenja (`sqliteRuntime.mjs`, `magicBytes.mjs`), nadzornik procesa                          |
| `cli/*.mjs`                                                                 | Zajednički pomagači (args, API klijent, direktorij podataka, enkripcija, pohrana pružatelja usluga, pohrana postavki, …) |
| `cli/README.md`, `cli/CONVENTIONS.md`                                       | CLI unutarnje i konvencije                                                                                               |

Vidi [CLI-TOOLS.md](../reference/CLI-TOOLS.md) i [CLI-COMPANION.md](../guides/CLI-COMPANION.md).

## `electron/` — aplikacija za stolna računala

| Put                                                        | Svrha                                                                                            |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `main.js`                                                  | Electron glavni proces (prozor, ugrađeni poslužitelj, tray, ažuriranja)                          |
| `preload.js`                                               | IPC most izložen rendereru                                                                       |
| `lib/`                                                     | Životni ciklus prozora, spremnost poslužitelja, nadzor zdravlja, postavke udaljenog poslužitelja |
| `remoteServerPrompt*.js`, `assets/remoteServerPrompt.html` | Prozor s upitom udaljenog poslužitelja                                                           |
| `processTree.js`, `sqlite-inspection.js`                   | Čišćenje podređenog procesa i pomoćnici SQLite inspekciji                                        |
| `package.json` / `package-lock.json`                       | konfiguracija elektroničkog graditelja i ovisnosti Electron                                      |
| `assets/`                                                  | Ikone aplikacije i trake (`.ico`, `.icns`, `.png`)                                               |
| `README.md`                                                | Interne bilješke — vidi [ELECTRON_GUIDE.md](../guides/ELECTRON_GUIDE.md)                         |

## `public/` — statička imovina

| Put                                         | Svrha                                                                                                                              |
| ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `providers/`                                | Logotipi pružatelja učitani prema ID-u (`/providers/<id>.svg`); provenijencije u `config/quality/provider-assets-provenance.jsonl` |
| `favicon.*`, `apple-touch-icon.*`, `icon-*` | Ikone preglednika i PWA                                                                                                            |
| `sw.js`                                     | Uslužni radnik — vidi [PWA_GUIDE.md](../guides/PWA_GUIDE.md)                                                                       |
| `openapi.yaml`                              | Kopija `docs/openapi.yaml` koju je generirao `npm run gen:public-openapi`                                                          |
| `images/`, `sponsors/`, `deyin.svg`         | Dijagrami toka razine, banner sponzora, umjetničko djelo README                                                                    |

## `skills/` — Vještine agenta

46 vještina, po jedna mapa sa `SKILL.md` (`cli-*`, `omni-*`, `config-codex-cli`, `ponytail`), plus `skills/README.md`. `src/lib/agentSkills/catalog.ts` ih čita tijekom izvođenja i izlaže ih kroz `/api/agent-skills`, MCP i A2A. Većinu manifesta generira `src/lib/agentSkills/generator.ts` (`scripts/skills/generate-agent-skills.mjs`; `npm run check:agent-skills-sync` provjerava drift). Vidi [AGENT-SKILLS.md](../frameworks/AGENT-SKILLS.md).

---

## `scripts/` — konstrukcija, vrata i alati

Oko 435 praćenih datoteka. Nove skripte idu u jednu od podmapa koje dopušta `AGENTS.md`; jednokratni kod ide u `scripts/ad-hoc/`.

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

Često korištene ulazne točke:

| Skripta                                                             | Svrha                                                                                               |
| ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `dev/run-next.mjs`                                                  | `npm run dev` / `npm start` trkač                                                                   |
| `build/build-next-isolated.mjs`                                     | Gradi Next.js nakon izvorne provjere ovisnosti u `npm run build` i `npm run build:fast`             |
| `build/colocate-standalone.mjs`                                     | Grupira samostalne radnike nakon što Next.js uspije u `npm run build`                               |
| `build/prepublish.ts`                                               | `npm run build:cli`: sastavlja npm `dist/`                                                          |
| `build/postinstall.mjs`                                             | npm `postinstall` kuka                                                                              |
| `build/publicOpenApi.mjs`                                           | `npm run gen:public-openapi`                                                                        |
| `docs/gen-provider-reference.ts`                                    | `npm run gen:provider-reference` (regenerira PROVIDER_REFERENCE.md)                                 |
| `docs/gen-openapi-module.mjs`                                       | `npm run build:docs` (generira `src/app/docs/lib/openapi.generated.ts`)                             |
| `i18n/run-translation.mjs`                                          | `npm run i18n:run` (docs ogledala)                                                                  |
| `i18n/generate-route-namespaces.mjs`                                | `npm run gen:i18n-routes`                                                                           |
| `release/aggregate-changelog.mjs`                                   | Savija `changelog.d/` fragmente u `CHANGELOG.md`                                                    |
| `check/check-fabricated-docs.mjs`                                   | `npm run check:fabricated-docs` (vrata točnosti dokumenta)                                          |
| `check/check-tracked-artifacts.mjs`                                 | `npm run check:tracked-artifacts` (blokira praćene korijenske `_*` staze)                           |
| `quality/check-quality-ratchet.mjs`                                 | `npm run quality:ratchet` (metrički zapor u odnosu na `config/quality/`)                            |
| `dev/run-playwright-tests.mjs`                                      | `npm run test:e2e`                                                                                  |
| `dev/run-protocol-clients-tests.mjs`, `dev/run-ecosystem-tests.mjs` | `npm run test:protocols:e2e`, `npm run test:ecosystem`                                              |
| `dev/new-worktree.sh`                                               | Stvara izolirano razvojno radno stablo — vidi [WORKTREE_ISOLATION.md](../ops/WORKTREE_ISOLATION.md) |
| `dev/sync-ui-kit.sh`                                                | Sinkronizira `packages/ui-kit/src` s prikvačenim upstream commitom                                  |

Inventar vrata i pravila: [QUALITY_GATES.md](QUALITY_GATES.md).

## `config/` — verzionirana konfiguracija i stanje vrata

| Put                                      | Svrha                                                                                                                                        |
| ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `i18n.json` / `i18n-schema.json`         | Podržani lokali (izvor broja lokaliteta) i njihova shema                                                                                     |
| `payloadRules.json`                      | Pravila za upstream korisni teret (`open-sse/services/payloadRules.ts`)                                                                      |
| `cli-tools-manifest.json`                | Manifest integrabilnih CLI alata (`bin/cli/cli-manifest.mjs`)                                                                                |
| `alibaba-free-tier-allowlist.json`       | popis dopuštenih modela besplatnog sloja Alibaba                                                                                             |
| `ci/toolchain.json`                      | CI toolchain verzije                                                                                                                         |
| `quality/quality-baseline.json`          | Multimetrička početna linija (pokrivenost, upozorenja, dupliciranje, …)                                                                      |
| `quality/*-baseline.json`                | Zamrznute osnovne linije za pojedinačna vrata (složenost, dupliciranje, veličina datoteke, odsječci za provjeru tipa, otkrivanje testova, …) |
| `quality/*-allowlist.json`               | Gate liste dopuštenih (ovisnosti, licence, AI atribucija, testovi zaboravljenog brata, …)                                                    |
| `quality/eslint-suppressions.json`       | Zamrznuta ESLint potiskivanja koja primjenjuje `npm run lint`                                                                                |
| `quality/gate-manifest.json`             | Manifest vrata provjerio `scripts/quality/gate-manifest.mjs`                                                                                 |
| `quality/vitest-exclusions.json`         | Inventar karantene za `vitest.quarantine.config.ts`                                                                                          |
| `quality/skill-templates/`               | Kanonske SKILL.md predloške provjerio `scripts/quality/check-skill-contract.mjs`                                                             |
| `quality/release-acceptance.schema.json` | Shema dokaza o puštanju u promet — vidi [QUALITY_EVIDENCE_CONTRACT.md](QUALITY_EVIDENCE_CONTRACT.md)                                         |
| `release/`                               | Usklađivanja dnevnika promjena i izvorni manifest wreq-js, inventar licenci i obavijesti                                                     |

## `changelog.d/` — fragmenti dnevnika promjena

PR dodaje jedan fragment umjesto uređivanja `CHANGELOG.md`: `features/`, `fixes/` ili `maintenance/`, nazvan `<PR-number>-<slug>.md`. U vrijeme oslobađanja `scripts/release/aggregate-changelog.mjs` ih savija u `CHANGELOG.md` i briše; `npm run check:changelog-integrity` ih potvrđuje. Detalji u `changelog.d/README.md`.

---

## `docs/` — javna isprava

Odjeljci navedeni u `source.config.ts` kompiliraju se u `/docs` stranicu (uz izuzetak nekoliko sigurnosnih stranica samo za operatera); `docs/meta.json` postavlja redoslijed bočne trake. Počnite od [README.md](../README.md).

| Put                   | Sadržaj                                                                                                                                                             |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `getting-started/`    | Brzi početak, samostalno domaćinstvo, pružatelji usluga, besplatne razine, Auto-Combo i vodiči za web-kolačiće                                                      |
| `guides/`             | Vodiči za operatere i programere: postavljanje, Docker, Electron, PWA, Termux, CLIs, i18n, rješavanje problema, korisnički vodič                                    |
| `architecture/`       | Arhitektura, referenca baze koda, recepti modifikacije, authz, otpornost, vrata kvalitete, sustav dizajna, ova karta                                                |
| `reference/`          | API referenca, varijable okoline, oznake značajki, CLI alati, besplatne razine, generirana referenca pružatelja usluga, uklonjeni pružatelji usluga                 |
| `frameworks/`         | MCP, A2A, ACP, vještine, memorija, dodaci, agenti u oblaku, webhookovi, evals, izvoz dnevnika, Radar, Playground, …                                                 |
| `routing/`            | Automatska kombinacija, obrazloženje replay/routing, dijeljenje kvote, ljestvica pretplate, stroga nulta cijena, …                                                  |
| `security/`           | Zaštitne ograde, dezinfekcija grešaka, CORS, SSO, izlazna politika, razine čuvara rute, lanac opskrbe, …                                                            |
| `compression/`        | Vodič za kompresiju, motori, RTK, format pravila, jezični paketi, uređivanje konteksta                                                                              |
| `ops/`                | Tijek izdanja, grananje, niz spajanja, implementacija (VM, Fly.io, Kubernetes), baza podataka, proxyji, radna stabla, pojedinosti o tvrdim pravilima                |
| `providers/`          | Vodiči po pružateljima (Claude Code, ChatGPT Web, Cursor, GitHub Copilot, …)                                                                                        |
| `comparison/`         | OmniRoute u usporedbi s alternativama                                                                                                                               |
| `integrations/`       | Bilješke o integraciji (fal.ai izvorni, MarkItDown MCP); nije kompajliran u `/docs`                                                                                 |
| `openapi.yaml`        | OpenAPI izvor; hrani `src/app/docs/lib/openapi.generated.ts`, `public/openapi.yaml` i `bin/cli/api-commands/`                                                       |
| `diagrams/`           | Izvori sirene (`.mmd`), prikazani SVGs (`exported/`) i README SVGs iz `scripts/docs/gen-readme-*`                                                                   |
| `assets/`             | Jezična oznaka SVGs i druga README imovina                                                                                                                          |
| `screenshots/`        | Slike zaslona koje koriste README i vodiči                                                                                                                          |
| `i18n/`               | Prevedena ogledala: jedna mapa po lokalizaciji (66) s korijenskim dokumentima i `docs/` podskupom; proizvodi `npm run i18n:run` — vidi [I18N.md](../guides/I18N.md) |
| `*.md` najviše razine | `README.md` (indeks dokumenata), `DEVELOPER-ENVIRONMENT.md` i nekoliko samostalnih bilješki                                                                         |

Ključne ulazne točke: [ARCHITECTURE.md](ARCHITECTURE.md), [CODEBASE_DOCUMENTATION.md](CODEBASE_DOCUMENTATION.md), [MODIFICATION_SCENARIOS.md](MODIFICATION_SCENARIOS.md), [ENVIRONMENT.md](../reference/ENVIRONMENT.md), [PROVIDER_REFERENCE.md](../reference/PROVIDER_REFERENCE.md) (generira `npm run gen:provider-reference`).

---

## `tests/` — paketi testova

Oko 9670 praćenih datoteka. Testne datoteke pripadaju ovdje, a ne u korijenu projekta. Iznimke: `__tests__/` mape koje se nalaze zajedno u `src/` i `open-sse/` koje Vitest konfiguracije prikupljaju.

| Put                                                    | Sadržaj                                                                                                                                                                                | Trkač                                                                                   |
| ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `tests/unit/`                                          | Jedinični testovi (preko 9000 datoteka): mnogi na najvišoj razini, plus mape domene (`ui/`, `compression/`, `build/`, `guardrails/`, `db/`, `cli/`, `api/`, `dashboard/`, `combo/`, …) | Node test runner (`npm run test:unit`); `*.tsx` preko `test:vitest:ui`                  |
| `tests/unit/serial/`                                   | Testovi osjetljivi na CPU izvode se s paralelnošću 1                                                                                                                                   | `npm run test:unit:serial`                                                              |
| `tests/unit/autoCombo/`, `tests/unit/api/**/*.spec.ts` | Vitest paketi unutar stabla jedinice                                                                                                                                                   | `npm run test:vitest`                                                                   |
| `tests/integration/`                                   | Testovi integracije više modula i DB ; `combo-matrix/`, `combo-live/`, `services/`                                                                                                     | `npm run test:integration`, `test:combo:matrix`, `test:combo:live`, `test:services:int` |
| `tests/e2e/`                                           | Playwright `*.spec.ts` + live apartmani `ecosystem.test.ts`, `protocol-clients.test.ts`                                                                                                | `npm run test:e2e`, `test:ecosystem`, `test:protocols:e2e`                              |
| `tests/boundary/`                                      | `*.live.test.ts` protiv pokrenute instance                                                                                                                                             | `npm run test:boundary:live`                                                            |
| `tests/homolog/`                                       | Homologacijski paketi (`api/`, `ui/` s vlastitom Playwright konfiguracijom)                                                                                                            | `npm run homolog` — vidi [HOMOLOGATION.md](../ops/HOMOLOGATION.md)                      |
| `tests/load/`                                          | Učitaj i potopi skripte (k6)                                                                                                                                                           | Tijek rada noćne otpornosti                                                             |
| `tests/_setup/`                                        | `--import` / datoteke za postavljanje (direktorijum izoliranih podataka, zaštita od izlaza, Vitest UI polifills)                                                                       | Opterećen trkačima                                                                      |
| `tests/_helpers/`, `tests/helpers/`                    | Zajednički pomoćnici za testiranje (zlatne snimke, sesija upravljanja, …)                                                                                                              | Uvezeno testovima                                                                       |
| `tests/fixtures/`                                      | Podaci o učvršćenju i učvršćenja podređenih procesa                                                                                                                                    | Uvezeno testovima                                                                       |
| `tests/snapshots/`                                     | Zlatne datoteke za `tests/helpers/goldenSnapshot.ts`                                                                                                                                   | Uvezeno testovima                                                                       |
| `tests/manual/`                                        | `.http` datoteke za ručne REST pozive                                                                                                                                                  | Priručnik                                                                               |
| `tests/security/`                                      | Skripte sigurnosne ljuske                                                                                                                                                              | Priručnici / uređaji za testiranje jedinica                                             |
| `tests/types/`                                         | Uvjeti ugovora na razini tipa                                                                                                                                                          | —                                                                                       |

Puna matrica: `CONTRIBUTING.md` → "Izvođenje testova" i [COVERAGE_PLAN.md](../ops/COVERAGE_PLAN.md).

---

## `deploy/` — Kubernetes

| Put                                                | Svrha                                                                                                                    |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `deploy/helm/omniroute/`                           | Helm grafikon (`Chart.yaml`, `values.yaml`, predlošci za implementaciju, servis, ulaz, PVC, tajna, konfiguracijska mapa) |
| `deploy/kubernetes/base/`                          | Prilagodite bazu (imenski prostor, implementacija, usluga, PVC, configmap, `secret.example.yaml`)                        |
| `deploy/kubernetes/overlays/k3s/`, `overlays/k8s/` | Prekrivanja specifična za klaster (ulaz, klasa pohrane, resursi, sonde)                                                  |

Vidi [KUBERNETES_DEPLOYMENT_GUIDE.md](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).

## `docker/` — pomoćne slike

| Put                                 | Svrha                                                                                                                            |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `docker/chatgpt-web-codex-browser/` | Slika preglednika bez glave sa CDP proxyjem za ChatGPT web izvršitelj — pogledajte [CHATGPT_WEB.md](../providers/CHATGPT_WEB.md) |
| `docker/devin-bridge/`              | Devin slika mosta, datoteka za sastavljanje, ismijavanje i zaštita mreže                                                         |
| `docker/vnc-browser/`               | Chromium sa VNC za interaktivne sesije preglednika                                                                               |

Glavna slika je korijen `Dockerfile`; vidi [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md).

## `contrib/` — recepti zajednice (nije službeno podržano)

| Put                     | Svrha                                                                                                                                                |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `contrib/podman/`       | Podman kvadleti (spremnik, volumen, mreža, Redis)                                                                                                    |
| `contrib/vps/`          | VPS `compose.yaml` + `.env.example`                                                                                                                  |
| `contrib/windows/`      | `.bat` pokretači za pokretanje sa Windows blagajne                                                                                                   |
| `contrib/session-sync/` | README za proširenje preglednika za sinkronizaciju sesije treće strane — pogledajte [SESSION-SYNC-EXTENSION.md](../guides/SESSION-SYNC-EXTENSION.md) |

## `examples/`

| Put                             | Svrha                                                                            |
| ------------------------------- | -------------------------------------------------------------------------------- |
| `examples/omniroute-cmd-hello/` | Dodatak za minimalne naredbe — pogledajte [PLUGINS.md](../frameworks/PLUGINS.md) |
| `examples/plugins/`             | Primjeri dodataka: langfuse, request-logger, theme-manager, welcome-banner       |
| `examples/quickstart/`          | Klijentski isječci: curl, Node.js (axios), PHP, Python                           |

---

## `.github/` — integracija s GitHubom

| Putanja                                                      | Namjena                                                                                                                                                                                                                                                                                               |
| ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `.github/workflows/`                                         | CI (`ci.yml`, `quality.yml`, `build.yml`), sigurnosna skeniranja (`codeql.yml`, `semgrep.yml`, `scorecard.yml`, `dast-smoke.yml`), zakazani paketi provjera `nightly-*.yml`, objavljivanje (`npm-publish.yml`, `docker-publish.yml`, `electron-release.yml`) te tijekovi rada za izdanja i održavanje |
| `.github/actions/npm-ci-retry/`                              | Složena akcija koja pokreće `npm ci` s predmemorijom i ponovnim pokušajima                                                                                                                                                                                                                            |
| `.github/actions/prepare-unit-storage/`                      | Složena akcija koja oslobađa prostor na radnom disku izvršitelja pa instalira ovisnosti                                                                                                                                                                                                               |
| `.github/ISSUE_TEMPLATE/`                                    | Obrasci za prijave pogrešaka, zahtjeve za funkcionalnosti i pokrivenost testovima                                                                                                                                                                                                                     |
| `.github/pull_request_template.md`, `PULL_REQUEST_TEMPLATE/` | Zadani predložak PR-a i varijante za ispravke pogrešaka i nove funkcionalnosti                                                                                                                                                                                                                        |
| `.github/CODEOWNERS`, `FUNDING.yml`, `dependabot.yml`        | Vlasnici koda, poveznice za sponzorstvo i ažuriranja ovisnosti                                                                                                                                                                                                                                        |
| `.github/labels.yml`                                         | Definicije oznaka koje primjenjuje `npm run labels:sync`                                                                                                                                                                                                                                              |
| `.github/copilot-instructions.md`                            | Upute za GitHub Copilot, koje agenti koriste kao izvor instrukcija                                                                                                                                                                                                                                    |

Karta CI poslova nalazi se u [QUALITY_GATES.md](QUALITY_GATES.md).

## `.husky/` — git kuke

| File         | Svrha                                                                                                                                      |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `pre-commit` | Git provjera identiteta, lint-staged, gate manifest, docs sync, any-budget, type-scale ratchet, tracked-artifacts i ui-kit snapshot checks |
| `commit-msg` | `scripts/check/check-ai-attribution.mjs` na poruci predaje                                                                                 |
| `pre-push`   | Namjerno svijetli: PATH/npm provjera ispravnosti koja izlazi na 0                                                                          |

Vrijeme izvođenja kuke u `.husky/_/` generira se pri instalaciji i ne prati se.

---

## Savjeti za navigaciju

- **Novi suradnik?** `CONTRIBUTING.md` → `AGENTS.md` → [ARCHITECTURE.md](ARCHITECTURE.md) → [CODEBASE_DOCUMENTATION.md](CODEBASE_DOCUMENTATION.md).
- **Promjena nečeg uobičajenog** (pružatelj, ruta, DB modul, MCP alat, A2A vještina)? Slijedite [MODIFICATION_SCENARIOS.md](MODIFICATION_SCENARIOS.md).
- **Dodavanje pružatelja usluga?** Prvo provjerite [REMOVED_PROVIDERS.md](../reference/REMOVED_PROVIDERS.md), a zatim unakrsno provjerite [PROVIDER_REFERENCE.md](../reference/PROVIDER_REFERENCE.md).
- **Trčite lokalno?** [SETUP_GUIDE.md](../guides/SETUP_GUIDE.md).
- **Implementacija?** [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md), [SELF_HOST_GUIDE.md](../getting-started/SELF_HOST_GUIDE.md), [VM_DEPLOYMENT_GUIDE.md](../ops/VM_DEPLOYMENT_GUIDE.md), [FLY_IO_DEPLOYMENT_GUIDE.md](../ops/FLY_IO_DEPLOYMENT_GUIDE.md), [KUBERNETES_DEPLOYMENT_GUIDE.md](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).
- **Oslobađanje?** [RELEASE_CHECKLIST.md](../ops/RELEASE_CHECKLIST.md).
- **Kvalitetna vrata nisu uspjela?** [QUALITY_GATES.md](QUALITY_GATES.md) i [QUALITY_GATE_PLAYBOOK.md](../ops/QUALITY_GATE_PLAYBOOK.md).

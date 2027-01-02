# Repository Map (Latviešu)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/REPOSITORY_MAP.md) · 🇪🇹 [am](../../../am/docs/architecture/REPOSITORY_MAP.md) · 🇸🇦 [ar](../../../ar/docs/architecture/REPOSITORY_MAP.md) · 🇦🇿 [az](../../../az/docs/architecture/REPOSITORY_MAP.md) · 🇧🇬 [bg](../../../bg/docs/architecture/REPOSITORY_MAP.md) · 🇧🇩 [bn](../../../bn/docs/architecture/REPOSITORY_MAP.md) · 🇧🇦 [bs](../../../bs/docs/architecture/REPOSITORY_MAP.md) · 🇨🇿 [cs](../../../cs/docs/architecture/REPOSITORY_MAP.md) · 🇩🇰 [da](../../../da/docs/architecture/REPOSITORY_MAP.md) · 🇩🇪 [de](../../../de/docs/architecture/REPOSITORY_MAP.md) · 🇬🇷 [el](../../../el/docs/architecture/REPOSITORY_MAP.md) · 🇪🇸 [es](../../../es/docs/architecture/REPOSITORY_MAP.md) · 🇪🇪 [et](../../../et/docs/architecture/REPOSITORY_MAP.md) · 🇮🇷 [fa](../../../fa/docs/architecture/REPOSITORY_MAP.md) · 🇫🇮 [fi](../../../fi/docs/architecture/REPOSITORY_MAP.md) · 🇫🇷 [fr](../../../fr/docs/architecture/REPOSITORY_MAP.md) · 🇮🇪 [ga](../../../ga/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [gu](../../../gu/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [ha](../../../ha/docs/architecture/REPOSITORY_MAP.md) · 🇮🇱 [he](../../../he/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [hi](../../../hi/docs/architecture/REPOSITORY_MAP.md) · 🇭🇷 [hr](../../../hr/docs/architecture/REPOSITORY_MAP.md) · 🇭🇺 [hu](../../../hu/docs/architecture/REPOSITORY_MAP.md) · 🇦🇲 [hy](../../../hy/docs/architecture/REPOSITORY_MAP.md) · 🇮🇩 [id](../../../id/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [ig](../../../ig/docs/architecture/REPOSITORY_MAP.md) · 🇮🇹 [it](../../../it/docs/architecture/REPOSITORY_MAP.md) · 🇯🇵 [ja](../../../ja/docs/architecture/REPOSITORY_MAP.md) · 🇬🇪 [ka](../../../ka/docs/architecture/REPOSITORY_MAP.md) · 🇰🇭 [km](../../../km/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [kn](../../../kn/docs/architecture/REPOSITORY_MAP.md) · 🇰🇷 [ko](../../../ko/docs/architecture/REPOSITORY_MAP.md) · 🇱🇹 [lt](../../../lt/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [ml](../../../ml/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [mr](../../../mr/docs/architecture/REPOSITORY_MAP.md) · 🇲🇾 [ms](../../../ms/docs/architecture/REPOSITORY_MAP.md) · 🇲🇹 [mt](../../../mt/docs/architecture/REPOSITORY_MAP.md) · 🇲🇲 [my](../../../my/docs/architecture/REPOSITORY_MAP.md) · 🇳🇵 [ne](../../../ne/docs/architecture/REPOSITORY_MAP.md) · 🇳🇱 [nl](../../../nl/docs/architecture/REPOSITORY_MAP.md) · 🇳🇴 [no](../../../no/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [or](../../../or/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [pa](../../../pa/docs/architecture/REPOSITORY_MAP.md) · 🇵🇭 [phi](../../../phi/docs/architecture/REPOSITORY_MAP.md) · 🇵🇱 [pl](../../../pl/docs/architecture/REPOSITORY_MAP.md) · 🇵🇹 [pt](../../../pt/docs/architecture/REPOSITORY_MAP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/REPOSITORY_MAP.md) · 🇷🇴 [ro](../../../ro/docs/architecture/REPOSITORY_MAP.md) · 🇷🇺 [ru](../../../ru/docs/architecture/REPOSITORY_MAP.md) · 🇱🇰 [si](../../../si/docs/architecture/REPOSITORY_MAP.md) · 🇸🇰 [sk](../../../sk/docs/architecture/REPOSITORY_MAP.md) · 🇸🇮 [sl](../../../sl/docs/architecture/REPOSITORY_MAP.md) · 🇷🇸 [sr](../../../sr/docs/architecture/REPOSITORY_MAP.md) · 🇸🇪 [sv](../../../sv/docs/architecture/REPOSITORY_MAP.md) · 🇰🇪 [sw](../../../sw/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [ta](../../../ta/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [te](../../../te/docs/architecture/REPOSITORY_MAP.md) · 🇹🇭 [th](../../../th/docs/architecture/REPOSITORY_MAP.md) · 🇹🇷 [tr](../../../tr/docs/architecture/REPOSITORY_MAP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/REPOSITORY_MAP.md) · 🇵🇰 [ur](../../../ur/docs/architecture/REPOSITORY_MAP.md) · 🇺🇿 [uz](../../../uz/docs/architecture/REPOSITORY_MAP.md) · 🇻🇳 [vi](../../../vi/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [yo](../../../yo/docs/architecture/REPOSITORY_MAP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/REPOSITORY_MAP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/REPOSITORY_MAP.md)

---

> **Kas kur dzīvo: katrs izsekotais augstākā līmeņa direktorijs un saknes fails ar vienas rindiņas mērķi.**
>
> Izmantojiet šo karti, lai orientētos kodu bāzē, pēc tam sekojiet saitēm uz īpašiem dokumentiem. Failu skaits nāk no `git ls-files` un mainās gandrīz katrā izlaidumā. Uztveriet tos kā lieluma kārtas.

## Augstākā līmeņa koks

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

Lokālie, ģenerētie vai privātie ceļi (visi ignorēti, nekad nav noteikti, nav sīkāk aprakstīti):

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

## Saknes faili

Visi izsekotie faili repozitorija saknē (`git ls-files | grep -v /`), sagrupēti pēc funkcijas.

### Projekta dokumentācija

| Fails                    | Mērķis                                                                                 |
| ------------------------ | -------------------------------------------------------------------------------------- |
| `README.md`              | Galvenā lapa: funkciju pārskats, ātrais sākums, instalēšanas metodes                   |
| `CHANGELOG.md`           | Izmaiņu žurnāls katrā izlaidumā (šeit ir salocīti fragmenti no `changelog.d/` )        |
| `ROADMAP.md`             | Publiskais ceļvedis                                                                    |
| `LICENSE`                | MIT licence                                                                            |
| `THIRD_PARTY_NOTICES.md` | Paziņojumi par komplektēto trešās puses kodu (piemēram, wreq-js saitēm)                |
| `CONTRIBUTING.md`        | Līdzstrādnieku ceļvedis: iestatīšana, parastās saistības, pārbaudes matrica, PR plūsma |
| `SECURITY.md`            | Neaizsargātības ziņošanas politika                                                     |
| `CODE_OF_CONDUCT.md`     | Sabiedrības uzvedības cerības                                                          |
| `llm.txt`                | Vienkārša teksta projekta kopsavilkums LLM rāpuļprogrammām un palīgiem                 |

### AI palīga instrukcijas

| Fails       | Mērķis                                                                                      |
| ----------- | ------------------------------------------------------------------------------------------- |
| `AGENTS.md` | Viens patiesības avots katram AI palīgam: konvencijas, kvalitatīvi vārti, stingri noteikumi |
| `CLAUDE.md` | Claude Code– specifiskas deltas; imports `AGENTS.md`                                        |
| `GEMINI.md` | Dvīņiem raksturīgas deltas; norāda atpakaļ uz `AGENTS.md`                                   |

Blakus kodam, ko tie apraksta, ir arī ligzdoti ceļveži: `open-sse/services/AGENTS.md` un `src/lib/db/AGENTS.md`.

### Pakešu manifesti un mezglu rīku ķēde

| Fails                      | Mērķis                                                                                     |
| -------------------------- | ------------------------------------------------------------------------------------------ |
| `package.json`             | npm manifests: skripti, atkarības, `engines`, `workspaces`, publicēts `files`              |
| `package-lock.json`        | Bloķēts atkarību koks                                                                      |
| `pnpm-workspace.yaml`      | pnpm darbvietu saraksts (`packages/*`, `open-sse`) un vietējās veidošanas atļauju saraksts |
| `.npmrc` / `.npmignore`    | npm config un publicēt izņēmumus                                                           |
| `.node-version` / `.nvmrc` | Mezglu versiju tapas versiju pārvaldniekiem                                                |
| `flake.nix` / `flake.lock` | Nix dev apvalks un tā slēdzene                                                             |
| `Makefile`                 | `make` saīsnes, kas deleģē npm skriptus                                                    |

### TypeScript, Next.js un docs build

| Fails                                     | Mērķis                                                                              |
| ----------------------------------------- | ----------------------------------------------------------------------------------- |
| `tsconfig.json`                           | Pamata TypeScript konfigurācija un ceļa aizstājvārdi (`@/*`, `@omniroute/open-sse`) |
| `tsconfig.typecheck-core.json`            | `npm run typecheck:core` šķēle                                                      |
| `tsconfig.typecheck-noimplicit-core.json` | `npm run typecheck:noimplicit:core` (stingra `noImplicitAny`) šķēle                 |
| `tsconfig.typecheck-api.json`             | API maršruta tipa pārbaudes sadaļa (`scripts/check/check-api-typecheck.mjs`)        |
| `tsconfig.typecheck-dashboard.json`       | Informācijas paneļa tipa pārbaudes sadaļa (`npm run check:dashboard-typecheck`)     |
| `tsconfig.build.json`                     | Ražošanas tipa pārbaude (`npm run typecheck:build`, `check:build-typecheck`)        |
| `tsconfig.mitm.json`                      | MITM build konfigurācija, ko izmanto `scripts/build/buildMitm.mjs`                  |
| `next.config.mjs`                         | Next.js 16 konfigurācija (savrupa izeja, būvprofila aizstājvārdi)                   |
| `source.config.ts`                        | Fumadocs `defineDocs` konfigurācija: kuras `docs/` sadaļas tiek apkopotas `/docs`   |
| `postcss.config.mjs`                      | PostCSS / Tailwind cauruļvads                                                       |

### Saplūkšana un formatēšana

| Fails                                     | Mērķis                                                                                                        |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `eslint.config.mjs`                       | Galvenā ESLint plakana konfigurācija (`npm run lint`, ar `config/quality/eslint-suppressions.json`)           |
| `eslint.complexity-ratchets.config.mjs`   | Atsevišķa konfigurācija, ko izmanto sarežģītības un kognitīvās sarežģītības sprūdrati vienā ESLint piegājienā |
| `eslint.complexity.config.mjs`            | Savrupa konfigurācija ar tikai kodolu `complexity` + `max-lines-per-function` (izmantota testos)              |
| `prettier.config.mjs` / `.prettierignore` | Prettier noteikumi un izņēmumi                                                                                |
| `.editorconfig`                           | Redaktora noklusējuma iestatījumi (atkāpe ar 2 atstarpēm)                                                     |
| `.markdownlint.json`                      | Konsultatīvas atzīmes savārstījums (`npm run lint:md`), faili, kurus tas izlaiž `.markdownlint-cli2.jsonc`    |
| `.vale.ini`                               | Konsultatīvās prozas lint (`npm run lint:prose`), vārdnīca `.vale/`                                           |

### Testi, novērtējums un pārklājums

| Fails                         | Mērķis                                                                                                   |
| ----------------------------- | -------------------------------------------------------------------------------------------------------- |
| `vitest.config.ts`            | jsdom Vitest komplekts: `npm run test:vitest:ui` (informācijas panelis `.tsx`, āķi, memory/skills testi) |
| `vitest.mcp.config.ts`        | Mezglu Vitest komplekts: `npm run test:vitest` (MCP serveris, autoCombo, combo, API `.spec.ts`)          |
| `vitest.quarantine.config.ts` | Palaiž karantīnā esošos failus, kas norādīti `config/quality/vitest-exclusions.json`                     |
| `vitest.e2e-live.config.ts`   | Tiešā servera Vitest komplekti (`tests/e2e/ecosystem.test.ts`, `tests/e2e/protocol-clients.test.ts`)     |
| `playwright.config.ts`        | Playwright E2E (`tests/e2e/**/*.spec.ts`, `npm run test:e2e`)                                            |
| `stryker.conf.mjs`            | Stryker mutāciju pārbaude (`npm run test:mutation`; aprēķina `tap.testFiles` no `mutate`)                |
| `stryker.disablebail.mjs`     | Stryker variants bez galviņas, testa-redundances mērīšanai                                               |
| `promptfooconfig.yaml`        | promptfoo LLM drošības komplekts                                                                         |
| `codecov.yml`                 | Codecov ielāpu pārklājuma iestatījumi                                                                    |

### Docker un izvietošana

| Fails                             | Mērķis                                                                                             |
| --------------------------------- | -------------------------------------------------------------------------------------------------- |
| `Dockerfile`                      | Daudzpakāpju attēls (`builder` → `runner-base` → `runner-web` / `runner-cli*`)                     |
| `Dockerfile.bun`                  | Alternatīvs attēls Bun izpildlaikā (izveidojis `docker-publish.yml`)                               |
| `docker-compose.yml`              | Noklusējuma rakstīšana ar profiliem (bāze, tīmeklis, klip, resursdators, atmiņa, cliproxyapi utt.) |
| `docker-compose.prod.yml`         | Atsevišķs ražošanas momentuzņēmuma gadījums portā 20130                                            |
| `docker-compose.selfhost.yml`     | Vienas komandas cilpas pašsaimnieks (pārī ar `.env.selfhost.example`)                              |
| `docker-compose.ollama-local.yml` | Docker OmniRoute sarunājas ar saimniekdatora Ollama                                                |
| `.dockerignore`                   | Docker būvniecības konteksta izņēmumi                                                              |
| `fly.toml`                        | Lietotnes Fly.io konfigurācija (ports 20128, `/data` skaļums)                                      |

### Drošības, piegādes ķēdes un repozitoriju robotprogrammatūra

| Fails                                        | Mērķis                                                                               |
| -------------------------------------------- | ------------------------------------------------------------------------------------ |
| `.gitleaks.toml`                             | gitleaks slepenās pārbaudes kārtulas un atļaušanas sarakstus                         |
| `.trivyignore`                               | Pieņemtā riska samazināšana konteinera attēla skenēšanai                             |
| `.zizmor.yml`                                | zizmor GitHub Darbību drošības audita konfigurācija                                  |
| `socket.yml`                                 | Socket.dev lietotnes konfigurācija (ceļš tiek ignorēts; nevis CI vārti)              |
| `sonar-project.properties`                   | SonarQube/SonarCloud projekta konfigurācija                                          |
| `knip.json`                                  | Knip neizmantotā files/exports/deps konfigurācija (pavada `npm run check:dead-code`) |
| `.size-limit.json`                           | Pakešu lieluma budžeti                                                               |
| `.mergify.yml`                               | Apvienot sapludināšanas rindas konfigurāciju                                         |
| `.coderabbit.yaml`                           | CodeRabbit pārskata konfigurācija                                                    |
| `.cbmignore`                                 | Ignorēt sarakstu Codebase-memory-mcp koda indeksam                                   |
| `.gitignore` / `.gitattributes` / `.mailmap` | Ignorēt noteikumus, LF rindu galotnes skriptiem, kanoniskās autoru identitātes       |

### Vides veidnes, stāvoklis un plūsmas

| Fails                       | Mērķis                                                                                       |
| --------------------------- | -------------------------------------------------------------------------------------------- |
| `.env.example`              | Pirmajā instalēšanas reizē veidne nokopēta uz `.env` ; uzziņu saraksts env vars              |
| `.env.selfhost.example`     | `docker-compose.selfhost.yml` veidne                                                         |
| `.env.homolog.example`      | Veidne homologācijas skrējējam (`npm run homolog`)                                           |
| `.env.devin-bridge.example` | Devin tilta iestatīšanas env faila piemērs                                                   |
| `.i18n-state.json`          | Tulkošanas pakāpeniskais stāvoklis (avota jaucējkodi atbilstoši dokumentam un lokalizācijai) |
| `news.json`                 | Lokalizēta paziņojumu plūsma (shēma v2), ko nolasa informācijas panelis                      |

---

## `src/` — Next.js lietojumprogramma

Apmēram 4550 izsekoto failu. Ceļa aizstājvārds `@/*` → `src/*`.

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

### `src/app/` — lietotņu maršrutētājs

| Ceļš                                                                | Mērķis                                                                                                                                                                                                            |
| ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `app/api/v1/`                                                       | Publisks ar OpenAI saderīgs API: tērzēšana, pabeigšana, atbildes, ziņojumi, iegulšana, attēli, audio, video, mūzika, pārkārtošana, regulēšana, meklēšana, faili, paketes, ws, modeļi,…                            |
| `app/api/v1beta/`                                                   | Gemini stila galapunkti                                                                                                                                                                                           |
| `app/api/` (citas mapes)                                            | Pārvaldības un administratora maršruti: pakalpojumu sniedzēji, kombinācijas, iestatījumi, atslēgas, lietojums, žurnāli, mcp, a2a, acp, atmiņa, prasmes, evals, tīmekļa aizķeres, tuneļi, spraudņi, radars, rīki,… |
| `app/api/tools/agent-bridge/`                                       | AgentBridge REST API — skatīt [AGENTBRIDGE.md](../frameworks/AGENTBRIDGE.md)                                                                                                                                      |
| `app/api/tools/traffic-inspector/`                                  | Satiksmes inspektors REST API — skatiet [TRAFFIC_INSPECTOR.md](../frameworks/TRAFFIC_INSPECTOR.md)                                                                                                                |
| `app/(dashboard)/dashboard/`                                        | Viena mape katrā informācijas paneļa sadaļā (pakalpojumu sniedzēji, kombinācijas, žurnāli, lietojums, izmaksas, kešatmiņa, saspiešana, atmiņa, rotaļu laukums, meklēšanas rīki, iestatījumi, rīki utt.)           |
| `app/(dashboard)/home/`                                             | Sākuma ekrāns un tā logrīki                                                                                                                                                                                       |
| `app/docs/`                                                         | Dokumentu skatītājs, kas atveido Fumadocs sadaļas, kas norādītas `source.config.ts`                                                                                                                               |
| `app/layout.tsx`, `page.tsx`, `manifest.ts`, `globals.css`          | Saknes izkārtojums, saknes ieraksts (novirzīšana), PWA manifests, globālais CSS                                                                                                                                   |
| `app/error.tsx`, `global-error.tsx`, `not-found.tsx`, `loading.tsx` | Kļūdu robežas un atkāpšanās                                                                                                                                                                                       |

API maršruti seko `Route → CORS → Zod validation → optional auth → policy → handler`; skatiet [ARCHITECTURE.md](ARCHITECTURE.md) un [API_REFERENCE.md](../reference/API_REFERENCE.md).

Radara ekrāni ir redzami pēc noklusējuma. Plūsmas sinhronizācija sākas pēc piekrišanas no radara vai bezmaksas līmeņu ekrāna. Skatiet [sadaļu Radara aktivizēšana](../frameworks/RADAR.md#flag-radar_enabled-default-off).

### `src/lib/` — serveru bibliotēkas

Aptuveni 90 apakšmapes un aptuveni 90 augstākā līmeņa moduļi. Galvenās grupas:

| Apgabals                            | Mapes / faili                                                                                                       | Dziļa niršana                                                                                                                                  |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Datu bāze                           | `db/` — domēna moduļi, `migrations/`, `adapters/`, `repositories/`, `migrationRunner/`                              | [`src/lib/db/AGENTS.md`](../../src/lib/db/AGENTS.md), [DATABASE_GUIDE.md](../ops/DATABASE_GUIDE.md)                                            |
| Lietojums, kvota un tēriņi          | `usage/`, `quota/`, `spend/`                                                                                        | [QUOTA_SHARE.md](../routing/QUOTA_SHARE.md), [COST_TRACKING.md](../guides/COST_TRACKING.md)                                                    |
| Pakalpojumu sniedzēji un modeļi     | `providers/`, `providerModels/`, `modelValidation/`, `catalog/`, `radar/`, `freeProxyProviders/`                    | [RADAR.md](../frameworks/RADAR.md), [MODEL-VALIDATION.md](../guides/MODEL-VALIDATION.md)                                                       |
| OAuth un akreditācijas dati         | `oauth/` (providers/, services/, utils/), `zed-oauth/`, `copilot/`, `cursor/`, `credentialHealth/`                  | `resolvePublicCred()` (operatora dokuments, netiek pasniegts publiski)                                                                         |
| Drošība un pārvaldība               | `guardrails/`, `compliance/`, `pii/`, `security/`                                                                   | [GUARDRAILS.md](../security/GUARDRAILS.md), [COMPLIANCE.md](../security/COMPLIANCE.md)                                                         |
| Aģenta īpašības                     | `a2a/`, `acp/`, `cloudAgent/`, `memory/`, `skills/`, `agentSkills/`                                                 | [AGENT_PROTOCOLS_GUIDE.md](../frameworks/AGENT_PROTOCOLS_GUIDE.md), [MEMORY.md](../frameworks/MEMORY.md), [SKILLS.md](../frameworks/SKILLS.md) |
| Spraudņi un pakalpojumi             | `plugins/`, `services/` (iegulto pakalpojumu uzstādītāji un uzraugs)                                                | [PLUGINS.md](../frameworks/PLUGINS.md), [EMBEDDED-SERVICES.md](../frameworks/EMBEDDED-SERVICES.md)                                             |
| Maršrutēšana un noturība            | `combos/`, `routing/`, `resilience/`, `reasoningRouting/`, `promptCache/`                                           | [RESILIENCE_GUIDE.md](RESILIENCE_GUIDE.md)                                                                                                     |
| Starpniekserveri un tīklu veidošana | `proxyHealth/`, `proxySubscription/`, `proxyRelay/`, `proxyEvents/`, tuneļa moduļi                                  | [PROXY_GUIDE.md](../ops/PROXY_GUIDE.md), [TUNNELS_GUIDE.md](../ops/TUNNELS_GUIDE.md)                                                           |
| Darbavietas un grafiki              | `jobs/`, `jobRegistry/`, `warmupScheduler/`                                                                         |                                                                                                                                                |
| Novērojamība un eksports            | `monitoring/`, `logExport/`, `webhooks/`, `audit/`, `events/`                                                       | [LOG-EXPORT.md](../frameworks/LOG-EXPORT.md), [WEBHOOKS.md](../frameworks/WEBHOOKS.md)                                                         |
| CLI un IDE integrācija              | `cliTools/`, `cli-helper/`, `vscode/`, `inspector/`, `versionManager/`                                              | [CLI-TOOLS.md](../reference/CLI-TOOLS.md), [VSCODE-COPILOT.md](../guides/VSCODE-COPILOT.md)                                                    |
| Konteksta avoti                     | `localCorpus/`, `notion/`, `obsidian/`                                                                              | [LOCAL_CORPUS_CONTEXT.md](../frameworks/LOCAL_CORPUS_CONTEXT.md)                                                                               |
| Citas funkcijas                     | `evals/`, `playground/`, `gamification/`, `telegram/`, `conductor/`, `batches/`, `deploy/`, `transfer/`, `sync/`, … | [EVALS.md](../frameworks/EVALS.md), [PLAYGROUND_STUDIO.md](../frameworks/PLAYGROUND_STUDIO.md)                                                 |

Augstākā līmeņa moduļi, par kuriem ir vērts zināt:

| Fails                                                          | Mērķis                                                                |
| -------------------------------------------------------------- | --------------------------------------------------------------------- |
| `cacheLayer.ts`, `idempotencyLayer.ts`, `semanticCache.ts`     | Atbildes saglabāšana kešatmiņā un idempotence                         |
| `webhookDispatcher.ts`                                         | HMAC parakstīta tīmekļa aizķeres piegāde                              |
| `cloudflaredTunnel.ts`, `ngrokTunnel.ts`, `tailscaleTunnel.ts` | Tuneļu apsaimniekotāji                                                |
| `tokenHealthCheck*.ts`, `tokenRefreshCircuit.ts`               | Fona akreditācijas datu veselības pārbaudes un atsvaidzināšanas shēma |
| `streamingPiiTransform.ts`, `streamingCredentialTransform.ts`  | Straumēšanas atbildes dezinfekcijas līdzekļi                          |
| `gracefulShutdown.ts`, `serverLifecycle.ts`                    | Procesa dzīves cikls                                                  |
| `*.stub.ts`                                                    | Būvprofila elementi ir aizstāti ar aizstājvārdiem `next.config.mjs`   |

### `src/lib/db/` — datu bāze

| Ceļš                  | Mērķis                                                                                                                              |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `db/core.ts`          | `getDbInstance()` singleton (WAL journaling)                                                                                        |
| `db/migrations/`      | Numurētas, idempotentas `.sql` migrācijas (291 fails rakstīšanas laikā; `check-migration-numbering.mjs` aizsargu numerācija)        |
| `db/migrationRunner/` | Migrācijas skrējējs                                                                                                                 |
| `db/adapters/`        | SQLite draiveru adapteri (better-sqlite3, node:sqlite, bun:sqlite, sql.js)                                                          |
| `db/repositories/`    | SQLite repozitorija implementācijas (kombinācijas, rotaļu laukuma sākotnējie iestatījumi, maršrutēšanas konfigurācija)              |
| `db/<domain>.ts`      | Aptuveni 231 domēna modulis (pakalpojumu sniedzēji, kombinācijas, apiKeys, iestatījumi, lietojums utt.) — vienmēr importē tos tieši |

### `src/domain/`, `src/server/`, `src/shared/`

| Ceļš                                                           | Mērķis                                                                                                                                                              |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `domain/policyEngine.ts`                                       | Politikas dzinējs                                                                                                                                                   |
| `domain/fallbackPolicy.ts`, `lockoutPolicy.ts`, `costRules.ts` | Atkāpšanās lēmumi, lokauta politika, izmaksu noteikumi                                                                                                              |
| `domain/quotaCache*.ts`, `quotaSnapshot*.ts`                   | Kvotas kešatmiņa un momentuzņēmuma noturība                                                                                                                         |
| `domain/assessment/`                                           | Modeļa novērtējums (vērtētājs, kategorizētājs, pašdziednieks)                                                                                                       |
| `server/authz/`                                                | Autorizācijas cauruļvads un maršruta aizsargs (`routeGuard.ts`) — skatīt [AUTHZ_GUIDE.md](AUTHZ_GUIDE.md), [ROUTE_GUARD_TIERS.md](../security/ROUTE_GUARD_TIERS.md) |
| `server/origin/`, `server/cors/`                               | Public/MCP/WS izcelsmes izšķirtspēja un CORS — skatiet [CORS.md](../security/CORS.md)                                                                               |
| `server/ws/`                                                   | Tiešraides informācijas paneļa WebSocket serveris                                                                                                                   |
| `shared/components/`                                           | Informācijas paneļa komponenti un adapteri, izmantojot `packages/ui-kit` — skatiet [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)                                             |
| `shared/constants/`                                            | Pakalpojumu sniedzēju katalogs (`providers.ts`), maršrutēšanas stratēģijas, CLI rīki, ikonu karte, augšpuses galvenes aizliegumu saraksts,…                         |
| `shared/validation/`                                           | Zod shēmas un validācijas palīgi                                                                                                                                    |
| `shared/utils/`                                                | Strāvas slēdzis, API atslēgas autentifikācija, ielādes taimauta, funkciju karodziņi,…                                                                               |
| `shared/middleware/`, `network/`, `services/`, `hooks/`        | Tērzēšanas uzņemšanas starpprogrammatūra, tīkla palīgi, klientu pakalpojumi, React āķi                                                                              |

---

## `open-sse/` — straumēšanas dzinēja darbvieta

npm darbvieta `@omniroute/open-sse` (apmēram 2390 izsekoti faili). Tas veic pieprasījuma apstrādi un pakalpojumu sniedzēja izpildi. Pārskats: [OPEN_SSE_ARCHITECTURE.md](../frameworks/OPEN_SSE_ARCHITECTURE.md).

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

| Ceļš                                                                                           | Mērķis                                                                                                                                                                |
| ---------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `combo.ts` + `combo/`                                                                          | Kombinētās maršrutēšanas stratēģijas — skatiet [AUTO-COMBO.md](../routing/AUTO-COMBO.md)                                                                              |
| `autoCombo/`                                                                                   | Auto-Combo vērtēšanas un režīmu pakotnes                                                                                                                              |
| `accountFallback.ts` + `accountFallback/`                                                      | Savienojuma dzesēšana un modeļa bloķēšana — skatiet [RESILIENCE_GUIDE.md](RESILIENCE_GUIDE.md)                                                                        |
| `rateLimitManager.ts` + `rateLimitManager/`                                                    | Likmes ierobežojuma izsekošana un galvenes parsēšana                                                                                                                  |
| `compression/`                                                                                 | Kompresijas dzinēji (`engines/`), noteikumu paketes (`rules/`), `eval/`, `harness/`, `riskGate/` — skatīt [COMPRESSION_GUIDE.md](../compression/COMPRESSION_GUIDE.md) |
| `tokenRefresh/`, `usage/`, `cache/`, `admission/`, `sessionPool/`, `codexAccount/`, `routing/` | Tokenu atsvaidzināšana, lietojuma uzskaite, kešatmiņa, uzņemšanas ceļi, sesiju kopas, Codex konti, maršrutēšanas palīgi                                               |
| `__tests__/`                                                                                   | Kopā izvietoti Vitest komplekti (savāc Vitest konfigurācijas)                                                                                                         |
| `AGENTS.md`                                                                                    | Aģenta rokasgrāmata šai mapei                                                                                                                                         |

Raksts: liels modulis `X.ts` blakus mapei `X/` nozīmē, ka modulis ir sadalīts mazākos failos (`handlers/chatCore.ts` + `handlers/chatCore/`, `services/combo.ts` + `services/combo/`).

### `open-sse/mcp-server/`

| Ceļš                  | Mērķis                                                                                                |
| --------------------- | ----------------------------------------------------------------------------------------------------- |
| `server.ts`           | MCP servera dzīves cikls                                                                              |
| `httpTransport.ts`    | Straumējami HTTP un SSE transporti                                                                    |
| `scopeEnforcement.ts` | Katra instrumenta darbības jomas pārbaudes                                                            |
| `audit.ts`            | Rīka izsaukuma audita reģistrēšana                                                                    |
| `schemas/`            | Rīku definīcijas un darbības jomas                                                                    |
| `tools/`              | Rīku ieviešanas (atmiņa, prasmes, saspiešana utt.)                                                    |
| `toolSearch/`         | Rīku meklēšana                                                                                        |
| `README.md`           | Iekšējās arhitektūras piezīmes; pilns katalogs ir [MCP-SERVER.md](../frameworks/MCP-SERVER.md) valodā |

---

## `packages/` — npm darbvietas

| Ceļš                     | Mērķis                                                                                                                                                                                                                                                                                                                                  |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/ui-kit/`       | `@omniroute/ui-kit`: piegādātājs Keak CI UI komplekta momentuzņēmums, kas tiek izmantots kā avots. `UPSTREAM.md` piesprauž augšupējo commit, `PATCHES.md` uzskaita vietējos ielāpus. `src/` sinhronizē tikai `scripts/dev/sync-ui-kit.sh`, un to aizsargā `npm run check:ui-kit-snapshot`. Skatiet [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) |
| `packages/browser-pool/` | `@omniroute/browser-pool`: pārlūkprogrammas pūla saskarnes un ieviešana (`packages/browser-pool/src/index.ts`, `packages/browser-pool/src/interfaces.ts`). Iekļauts `workspaces`; vārtejas izmantotais izpildlaika pārlūkprogrammas pūls atrodas `open-sse/services/`                                                                   |

## `@omniroute/` — atsevišķi publicētās pakotnes

Tās nav npm darbvietas. Katram no tiem ir savs `package.json` un bloķēšanas fails; mape tiek piegādāta `omniroute` tarbolā (`files: ["@omniroute/"]`).

| Ceļš                             | Mērķis                                                                                                                                        |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `@omniroute/opencode-plugin/`    | OpenCode spraudnis (modeļa atklāšana, `/connect` auth); izmanto `omniroute setup-opencode` — skatiet [OPENCODE.md](../frameworks/OPENCODE.md) |
| `@omniroute/opencode-plugin-v2/` | OpenCode spraudnis v2 Promise API — skatiet [OPENCODE-V2-PLUGIN.md](../guides/OPENCODE-V2-PLUGIN.md)                                          |
| `@omniroute/opencode-provider/`  | Statiskais konfigurācijas ģenerators; atzīmēts kā novecojis savā `package.json` par labu `opencode-plugin`                                    |

---

## `bin/` — CLI un ops skripti

| Ceļš                                                                        | Mērķis                                                                                                                         |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `omniroute.mjs`                                                             | Galvenais CLI ieraksts (`omniroute serve`, `setup`, `doctor`, `providers`, `combo`, …)                                         |
| `reset-password.mjs`                                                        | `omniroute-reset-password` binārs                                                                                              |
| `mcp-server.mjs`                                                            | MCP stdio ieejas punkts                                                                                                        |
| `antigravity-bridge.mjs`, `chatgpt-web-codex-mcp.mjs`                       | Papildu tilts / MCP ieejas punkti                                                                                              |
| `aliasResolver.mjs`, `aliasResolverHook.mjs`                                | ESM atrisināt āķis, kas kartē tsconfig ceļa aizstājvārdus globālajām instalācijām                                              |
| `nodeRuntimeSupport.mjs`                                                    | Atbalstītā Node.js versijas pārbaude                                                                                           |
| `snapshot-data.sh`, `restore-data.sh`, `restore-policies.sh`, `rollback.sh` | Pašuzņēmēja incidentu atkopšanas skripti (kopīgot `_ops-common.sh`)                                                            |
| `cold-start-bench.sh`                                                       | Aukstās palaišanas etalons — skatiet [PERF_BASELINE.md](../ops/PERF_BASELINE.md)                                               |
| `cli/commands/`                                                             | Viens modulis katrai CLI komandai (apmēram 100, ieskaitot `setup-*` integrācijas)                                              |
| `cli/api-commands/`                                                         | Ģenerēja no `docs/openapi.yaml`, `npm run build:cli-api` — nerediģēt                                                           |
| `cli/locales/`                                                              | CLI ziņojumu katalogi (67 lokalizācijas)                                                                                       |
| `cli/tui/`, `cli/tui-components/`                                           | Terminālis UI                                                                                                                  |
| `cli/tray/`                                                                 | Sistēmas tekne un automātiskā palaišana (Windows PowerShell aizmugursistēma, macOS/Linux sistēmas tekne)                       |
| `cli/runtime/`                                                              | Vietējā izpildlaika izšķirtspēja (`sqliteRuntime.mjs`, `magicBytes.mjs`), procesa vadītājs                                     |
| `cli/*.mjs`                                                                 | Koplietojamie palīgi (args, API klients, datu direktorija, šifrēšana, pakalpojumu sniedzēja veikals, iestatījumu veikals utt.) |
| `cli/README.md`, `cli/CONVENTIONS.md`                                       | CLI iekšējie elementi un konvencijas                                                                                           |

Skatiet [CLI-TOOLS.md](../reference/CLI-TOOLS.md) un [CLI-COMPANION.md](../guides/CLI-COMPANION.md).

## `electron/` — darbvirsmas lietotne

| Ceļš                                                       | Mērķis                                                                              |
| ---------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `main.js`                                                  | Electron galvenais process (logs, iegultais serveris, paplāte, atjauninājumi)       |
| `preload.js`                                               | IPC tilts pakļauts renderētājam                                                     |
| `lib/`                                                     | Logu dzīves cikls, servera gatavība, veselības sargsuns, attālā servera preferences |
| `remoteServerPrompt*.js`, `assets/remoteServerPrompt.html` | Attālā servera uzvednes logs                                                        |
| `processTree.js`, `sqlite-inspection.js`                   | Bērnu procesu tīrīšanas un SQLite pārbaudes palīgi                                  |
| `package.json` / `package-lock.json`                       | elektronu veidotāja konfigurācijas un Electron atkarības                            |
| `assets/`                                                  | Lietotņu un paplātes ikonas (`.ico`, `.icns`, `.png`)                               |
| `README.md`                                                | Iekšējās piezīmes — skatiet [ELECTRON_GUIDE.md](../guides/ELECTRON_GUIDE.md)        |

## `public/` — statiskie aktīvi

| Ceļš                                        | Mērķis                                                                                                                                 |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `providers/`                                | Pakalpojumu sniedzēja logotipi, kas ielādēti ar id (`/providers/<id>.svg`); izcelsme `config/quality/provider-assets-provenance.jsonl` |
| `favicon.*`, `apple-touch-icon.*`, `icon-*` | Pārlūka un PWA ikonas                                                                                                                  |
| `sw.js`                                     | Servisa darbinieks — skatiet [PWA_GUIDE.md](../guides/PWA_GUIDE.md)                                                                    |
| `openapi.yaml`                              | `docs/openapi.yaml` kopija, ko ģenerēja `npm run gen:public-openapi`                                                                   |
| `images/`, `sponsors/`, `deyin.svg`         | Līmeņu plūsmas diagrammas, sponsoru reklāmkarogs, README mākslas darbi                                                                 |

## `skills/` — aģenta prasmes

46 prasmes, viena mape katrā ar `SKILL.md` (`cli-*`, `omni-*`, `config-codex-cli`, `ponytail`), plus `skills/README.md`. `src/lib/agentSkills/catalog.ts` tos nolasa izpildlaikā un atklāj, izmantojot `/api/agent-skills`, MCP un A2A. Lielāko daļu manifestu ģenerē `src/lib/agentSkills/generator.ts` (`scripts/skills/generate-agent-skills.mjs`; `npm run check:agent-skills-sync` pārbauda novirzi). Skatiet [AGENT-SKILLS.md](../frameworks/AGENT-SKILLS.md).

---

## `scripts/` — konstrukcija, vārti un instrumenti

Apmēram 435 izsekotie faili. Jauni skripti nonāk vienā no `AGENTS.md` atļautajām apakšmapēm; vienreizējs kods tiek ievadīts `scripts/ad-hoc/`.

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

Bieži izmantotie ieejas punkti:

| Skripts                                                             | Mērķis                                                                                             |
| ------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `dev/run-next.mjs`                                                  | `npm run dev` / `npm start` skrējējs                                                               |
| `build/build-next-isolated.mjs`                                     | Veido Next.js pēc sākotnējās atkarības pārbaudes `npm run build` un `npm run build:fast`           |
| `build/colocate-standalone.mjs`                                     | Sagrupē atsevišķus darbiniekus pēc tam, kad Next.js gūst panākumus `npm run build`                 |
| `build/prepublish.ts`                                               | `npm run build:cli`: saliek npm `dist/`                                                            |
| `build/postinstall.mjs`                                             | npm `postinstall` āķis                                                                             |
| `build/publicOpenApi.mjs`                                           | `npm run gen:public-openapi`                                                                       |
| `docs/gen-provider-reference.ts`                                    | `npm run gen:provider-reference` (reģenerē PROVIDER_REFERENCE.md)                                  |
| `docs/gen-openapi-module.mjs`                                       | `npm run build:docs` (ģenerē `src/app/docs/lib/openapi.generated.ts`)                              |
| `i18n/run-translation.mjs`                                          | `npm run i18n:run` (dokumentu spoguļi)                                                             |
| `i18n/generate-route-namespaces.mjs`                                | `npm run gen:i18n-routes`                                                                          |
| `release/aggregate-changelog.mjs`                                   | Saloka `changelog.d/` fragmentus `CHANGELOG.md`                                                    |
| `check/check-fabricated-docs.mjs`                                   | `npm run check:fabricated-docs` (dokumenta precizitātes vārti)                                     |
| `check/check-tracked-artifacts.mjs`                                 | `npm run check:tracked-artifacts` (bloķē izsekotos saknes `_*` ceļus)                              |
| `quality/check-quality-ratchet.mjs`                                 | `npm run quality:ratchet` (metriskā sprūdrata pret `config/quality/`)                              |
| `dev/run-playwright-tests.mjs`                                      | `npm run test:e2e`                                                                                 |
| `dev/run-protocol-clients-tests.mjs`, `dev/run-ecosystem-tests.mjs` | `npm run test:protocols:e2e`, `npm run test:ecosystem`                                             |
| `dev/new-worktree.sh`                                               | Izveido izolētu izstrādes darbkoku — skatiet [WORKTREE_ISOLATION.md](../ops/WORKTREE_ISOLATION.md) |
| `dev/sync-ui-kit.sh`                                                | Sinhronizē `packages/ui-kit/src` ar piesprausto augšupējo saistību                                 |

Vārtu inventārs un politikas: [QUALITY_GATES.md](QUALITY_GATES.md).

## `config/` — versijas konfigurācija un vārtu stāvoklis

| Ceļš                                     | Mērķis                                                                                                                          |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `i18n.json` / `i18n-schema.json`         | Atbalstītās lokalizācijas (lokaliju skaita avots) un to shēma                                                                   |
| `payloadRules.json`                      | Augšējās slodzes noteikumi (`open-sse/services/payloadRules.ts`)                                                                |
| `cli-tools-manifest.json`                | Integrējamo CLI rīku (`bin/cli/cli-manifest.mjs`) manifests                                                                     |
| `alibaba-free-tier-allowlist.json`       | Alibaba brīvā līmeņa modeļu atļaušanas saraksts                                                                                 |
| `ci/toolchain.json`                      | CI rīku ķēdes versijas                                                                                                          |
| `quality/quality-baseline.json`          | Daudzmetriskā sprūdrata bāzes līnija (pārklājums, brīdinājumi, dublēšanās utt.)                                                 |
| `quality/*-baseline.json`                | Fiksētas bāzes līnijas atsevišķiem vārtiem (sarežģītība, dublēšanās, faila lielums, tipa pārbaudes daļas, testa atklāšana utt.) |
| `quality/*-allowlist.json`               | Vārtu atļaušanas saraksti (atkarības, licences, AI attiecinājums, aizmirsto brāļu un māsu testi utt.)                           |
| `quality/eslint-suppressions.json`       | `npm run lint` lietotie iesaldētie ESLint slāpējumi                                                                             |
| `quality/gate-manifest.json`             | Vārtu manifestu pārbaudīja `scripts/quality/gate-manifest.mjs`                                                                  |
| `quality/vitest-exclusions.json`         | `vitest.quarantine.config.ts` karantīnas inventārs                                                                              |
| `quality/release-acceptance.schema.json` | Izlaišanas-pieņemšanas pierādījumu shēmu — skatiet [QUALITY_EVIDENCE_CONTRACT.md](QUALITY_EVIDENCE_CONTRACT.md)                 |
| `release/`                               | Izmaiņu žurnāla saskaņošana un wreq-js vietējais manifests, licences inventārs un paziņojumi                                    |

## `changelog.d/` — izmaiņu žurnāla fragmenti

PR pievieno vienu fragmentu, nevis rediģē `CHANGELOG.md`: `features/`, `fixes/` vai `maintenance/`, ar nosaukumu `<PR-number>-<slug>.md`. Atbrīvošanas laikā `scripts/release/aggregate-changelog.mjs` tos saloka formātā `CHANGELOG.md` un izdzēš; `npm run check:changelog-integrity` tos apstiprina. Sīkāka informācija `changelog.d/README.md`.

---

## `docs/` — publiskā dokumentācija

`source.config.ts` uzskaitītās sadaļas tiek apkopotas `/docs` vietnē (izņemot dažas tikai operatora drošības lapas); `docs/meta.json` iestata sānjoslas secību. Sāciet ar [README.md](../README.md).

| Ceļš                   | Saturs                                                                                                                                                                                 |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `getting-started/`     | Ātrā palaišana, pašmitināšana, pakalpojumu sniedzēji, bezmaksas līmeņi, automātiskās kombinācijas un tīmekļa sīkfailu ceļveži                                                          |
| `guides/`              | Operatoru un izstrādātāju rokasgrāmatas: iestatīšana, Docker, Electron, PWA, Termux, CLIs, i18n, problēmu novēršana, lietotāja rokasgrāmata                                            |
| `architecture/`        | Arhitektūra, kodu bāzes atsauce, modifikāciju receptes, autentifikācija, noturība, kvalitātes vārti, dizaina sistēma, šī karte                                                         |
| `reference/`           | API atsauce, vides mainīgie, funkciju karodziņi, CLI rīki, bezmaksas līmeņi, ģenerēta pakalpojumu sniedzēja atsauce, noņemtie pakalpojumu sniedzēji                                    |
| `frameworks/`          | MCP, A2A, ACP, prasmes, atmiņa, spraudņi, mākoņaģenti, tīmekļa aizķeres, evals, žurnālu eksportēšana, radars, rotaļu laukums,…                                                         |
| `routing/`             | Automātiskā kombinācija, replay/routing argumentācija, kvotas daļa, abonēšanas kāpnes, stingra nulles maksa,…                                                                          |
| `security/`            | Aizsargmargas, kļūdu novēršana, CORS, SSO, izejas politika, maršruta apsardzes līmeņi, piegādes ķēde,…                                                                                 |
| `compression/`         | Kompresijas rokasgrāmata, dzinēji, RTK, noteikumu formāts, valodu pakotnes, konteksta rediģēšana                                                                                       |
| `ops/`                 | Atbrīvošanas plūsma, atzarošana, sapludināšanas vilciens, izvietošana (VM, Fly.io, Kubernetes), datubāze, starpniekserveri, darbkoki, detalizēta informācija par stingriem noteikumiem |
| `providers/`           | Rokasgrāmatas katram pakalpojumu sniedzējam (Claude Code, ChatGPT Web, Cursor, GitHub Copilot,…)                                                                                       |
| `comparison/`          | OmniRoute salīdzinājumā ar alternatīvām                                                                                                                                                |
| `integrations/`        | Integrācijas piezīmes (fal.ai dzimtā, MarkItDown MCP); nav apkopots `/docs`                                                                                                            |
| `openapi.yaml`         | OpenAPI avots; baro `src/app/docs/lib/openapi.generated.ts`, `public/openapi.yaml` un `bin/cli/api-commands/`                                                                          |
| `diagrams/`            | Mermaid avoti (`.mmd`), renderētie SVGs (`exported/`) un README SVGs no `scripts/docs/gen-readme-*`                                                                                    |
| `assets/`              | Valodas karodziņš SVGs un citi README līdzekļi                                                                                                                                         |
| `screenshots/`         | README un ceļveži izmantotie ekrānuzņēmumi                                                                                                                                             |
| `i18n/`                | Tulkotie spoguļi: viena mape katrā lokalizācijā (66) ar saknes dokumentiem un `docs/` apakškopu; ražo `npm run i18n:run` — skatiet [I18N.md](../guides/I18N.md)                        |
| augstākā līmeņa `*.md` | `README.md` (doc index), `DEVELOPER-ENVIRONMENT.md` un dažas atsevišķas piezīmes                                                                                                       |

Galvenie ieejas punkti: [ARCHITECTURE.md](ARCHITECTURE.md), [CODEBASE_DOCUMENTATION.md](CODEBASE_DOCUMENTATION.md), [MODIFICATION_SCENARIOS.md](MODIFICATION_SCENARIOS.md), [ENVIRONMENT.md](../reference/ENVIRONMENT.md), [PROVIDER_REFERENCE.md](../reference/PROVIDER_REFERENCE.md) (ģenerēja `npm run gen:provider-reference`).

---

## `tests/` — testu komplekti

Apmēram 9670 izsekotie faili. Testa faili pieder šeit, nevis projekta saknē. Izņēmumi: līdzās `src/` un `open-sse/` esošās `__tests__/` mapes, kuras apkopo Vitest konfigurācijas.

| Ceļš                                                   | Saturs                                                                                                                                                                                  | Skrējējs                                                                                |
| ------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `tests/unit/`                                          | Vienību testi (vairāk nekā 9000 failu): daudzas augstākā līmenī, kā arī domēnu mapes (`ui/`, `compression/`, `build/`, `guardrails/`, `db/`, `cli/`, `api/`, `dashboard/`, `combo/`, …) | Mezglu testa skrējējs (`npm run test:unit`); `*.tsx` izmantojot `test:vitest:ui`        |
| `tests/unit/serial/`                                   | CPU jutīgie testi tiek veikti ar 1. vienlaicīgumu                                                                                                                                       | `npm run test:unit:serial`                                                              |
| `tests/unit/autoCombo/`, `tests/unit/api/**/*.spec.ts` | Vitest suites vienības kokā                                                                                                                                                             | `npm run test:vitest`                                                                   |
| `tests/integration/`                                   | Vairāku moduļu un DB integrācijas testi; `combo-matrix/`, `combo-live/`, `services/`                                                                                                    | `npm run test:integration`, `test:combo:matrix`, `test:combo:live`, `test:services:int` |
| `tests/e2e/`                                           | Playwright `*.spec.ts` + tiešraides komplekti `ecosystem.test.ts`, `protocol-clients.test.ts`                                                                                           | `npm run test:e2e`, `test:ecosystem`, `test:protocols:e2e`                              |
| `tests/boundary/`                                      | `*.live.test.ts` pret darbojošos gadījumu                                                                                                                                               | `npm run test:boundary:live`                                                            |
| `tests/homolog/`                                       | Homologācijas komplekti (`api/`, `ui/` ar savu Playwright konfigurāciju)                                                                                                                | `npm run homolog` — skatiet [HOMOLOGATION.md](../ops/HOMOLOGATION.md)                   |
| `tests/load/`                                          | Ielādēt un iemērc skriptus (k6)                                                                                                                                                         | Nakts elastīguma darbplūsma                                                             |
| `tests/_setup/`                                        | `--import` / iestatīšanas faili (izolēti datu direktorijs, izejas aizsargs, Vitest UI polifills)                                                                                        | Ielādēja skrējēji                                                                       |
| `tests/_helpers/`, `tests/helpers/`                    | Koplietoti testa palīgi (zelta momentuzņēmumi, pārvaldības sesija utt.)                                                                                                                 | Importēts ar testu palīdzību                                                            |
| `tests/fixtures/`                                      | Armatūras dati un bērnu procesu ķermeņi                                                                                                                                                 | Importēts ar testu palīdzību                                                            |
| `tests/snapshots/`                                     | Zelta faili priekš `tests/helpers/goldenSnapshot.ts`                                                                                                                                    | Importēts ar testu palīdzību                                                            |
| `tests/manual/`                                        | `.http` faili manuāliem REST zvaniem                                                                                                                                                    | Rokasgrāmata                                                                            |
| `tests/security/`                                      | Drošības čaulas skripti                                                                                                                                                                 | Manuālie/vienības testa ķermeņi                                                         |
| `tests/types/`                                         | Tipa līmeņa līgumu aprīkojums                                                                                                                                                           | —                                                                                       |

Pilna matrica: `CONTRIBUTING.md` → "Running Tests" un [COVERAGE_PLAN.md](../ops/COVERAGE_PLAN.md).

---

## `deploy/` — Kubernetes

| Ceļš                                               | Mērķis                                                                                                                         |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `deploy/helm/omniroute/`                           | Stūres diagramma (`Chart.yaml`, `values.yaml`, izvietošanas veidnes, pakalpojums, ieeja, PVC, noslēpums, konfigurācijas karte) |
| `deploy/kubernetes/base/`                          | Kustomize bāze (nosaukumvieta, izvietošana, pakalpojums, PVC, konfigurācijas karte, tīkla politika, `secret.example.yaml`)     |
| `deploy/kubernetes/overlays/k3s/`, `overlays/k8s/` | Klasteriem raksturīgi pārklājumi (krātuves klase, resursi, zondes)                                                             |
| `deploy/kubernetes/components/`                    | Izvēlēties Ingress ingress-nginx vai Traefik, katrs ar savu NetworkPolicy atļauju noteikumu                                    |

Skatiet [KUBERNETES_DEPLOYMENT_GUIDE.md](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).

## `docker/` — palīgattēli

| Ceļš                                | Mērķis                                                                                                                                          |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `docker/chatgpt-web-codex-browser/` | Pārlūkprogrammas attēls bez galvas ar CDP starpniekserveri ChatGPT tīmekļa izpildītājam — skatiet [CHATGPT_WEB.md](../providers/CHATGPT_WEB.md) |
| `docker/devin-bridge/`              | Devin tilta attēls, sastādīšanas fails, ņirgāšanās un tīkla aizsargs                                                                            |
| `docker/vnc-browser/`               | Chromium ar VNC interaktīvām pārlūkprogrammas sesijām                                                                                           |

Galvenais attēls ir sakne `Dockerfile`; skatiet [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md).

## `contrib/` — kopienas receptes (nav oficiāli atbalstītas)

| Ceļš                    | Mērķis                                                                                                                                                 |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `contrib/podman/`       | Podman kvadleti (konteiners, apjoms, tīkls, Redis)                                                                                                     |
| `contrib/vps/`          | VPS `compose.yaml` + `.env.example`                                                                                                                    |
| `contrib/windows/`      | `.bat` palaišanas ierīces palaišanai no Windows kases                                                                                                  |
| `contrib/session-sync/` | README trešās puses sesijas sinhronizācijas pārlūkprogrammas paplašinājumam — skatiet [SESSION-SYNC-EXTENSION.md](../guides/SESSION-SYNC-EXTENSION.md) |

## `examples/`

| Ceļš                            | Mērķis                                                                        |
| ------------------------------- | ----------------------------------------------------------------------------- |
| `examples/omniroute-cmd-hello/` | Minimālais komandu spraudnis — skatiet [PLUGINS.md](../frameworks/PLUGINS.md) |
| `examples/plugins/`             | Spraudņu piemēri: langfuse, request-logger, theme-manager, welcome-banner     |
| `examples/quickstart/`          | Klientu fragmenti: curl, Node.js (axios), PHP, Python                         |

---

## `.github/` — GitHub integrācija

| Ceļš                                                         | Mērķis                                                                                                                                                                                                                                                                                   |
| ------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `.github/workflows/`                                         | CI (`ci.yml`, `quality.yml`, `build.yml`), drošības skenēšana (`codeql.yml`, `semgrep.yml`, `scorecard.yml`, `dast-smoke.yml`), plānotie `nightly-*.yml` komplekti, publicēšana (`npm-publish.yml`, `docker-publish.yml`, `electron-release.yml`), izlaišanas un uzturēšanas darbplūsmas |
| `.github/actions/npm-ci-retry/`                              | Saliktā darbība: `npm ci` ar kešatmiņu un mēģiniet vēlreiz                                                                                                                                                                                                                               |
| `.github/actions/prepare-unit-storage/`                      | Saliktā darbība: atbrīvo palaidēja diska vietu, pēc tam instalē atkarības                                                                                                                                                                                                                |
| `.github/ISSUE_TEMPLATE/`                                    | Kļūdu, funkciju un testa pārklājuma problēmu veidlapas                                                                                                                                                                                                                                   |
| `.github/pull_request_template.md`, `PULL_REQUEST_TEMPLATE/` | Noklusējuma PR veidne un bugfix/feature varianti                                                                                                                                                                                                                                         |
| `.github/CODEOWNERS`, `FUNDING.yml`, `dependabot.yml`        | Kodu īpašnieki, sponsorēšanas saites, atkarības atjauninājumi                                                                                                                                                                                                                            |
| `.github/labels.yml`                                         | `npm run labels:sync` lietotās etiķešu definīcijas                                                                                                                                                                                                                                       |
| `.github/copilot-instructions.md`                            | GitHub Copilot instrukcijas (aģenta instrukcijas virsma)                                                                                                                                                                                                                                 |

CI darba karte: [QUALITY_GATES.md](QUALITY_GATES.md).

## `.husky/` — git āķi

| Fails        | Mērķis                                                                                                                                                                                                   |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pre-commit` | Git identitātes pārbaude, savārstījums, vārtu manifests, dokumentu sinhronizācija, jebkura budžeta, tipa mēroga sprūdrata, izsekotu artefaktu un lietotāja interfeisa komplekta momentuzņēmumu pārbaudes |
| `commit-msg` | `scripts/check/check-ai-attribution.mjs` par apņemšanās ziņojumu                                                                                                                                         |
| `pre-push`   | Apzināti gaišs: PATH/npm saprāta pārbaude, kas iziet no 0                                                                                                                                                |

Āķa izpildlaiks programmā `.husky/_/` tiek ģenerēts instalēšanas laikā un netiek izsekots.

---

## Navigācijas padomi

- **Jauns līdzautors?** `CONTRIBUTING.md` → `AGENTS.md` → [ARCHITECTURE.md](ARCHITECTURE.md) → [CODEBASE_DOCUMENTATION.md](CODEBASE_DOCUMENTATION.md).
- **Mainot kaut ko kopīgu** (pakalpojumu sniedzējs, maršruts, DB modulis, MCP rīks, A2A prasme)? Sekojiet [MODIFICATION_SCENARIOS.md](MODIFICATION_SCENARIOS.md).
- **Vai pievienot pakalpojumu sniedzēju?** Vispirms pārbaudiet [REMOVED_PROVIDERS.md](../reference/REMOVED_PROVIDERS.md), pēc tam pārbaudiet [PROVIDER_REFERENCE.md](../reference/PROVIDER_REFERENCE.md).
- **Vai darbojas uz vietas?** [SETUP_GUIDE.md](../guides/SETUP_GUIDE.md).
- **Vai izvietojat?** [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md), [SELF_HOST_GUIDE.md](../getting-started/SELF_HOST_GUIDE.md), [VM_DEPLOYMENT_GUIDE.md](../ops/VM_DEPLOYMENT_GUIDE.md), [FLY_IO_DEPLOYMENT_GUIDE.md](../ops/FLY_IO_DEPLOYMENT_GUIDE.md), [KUBERNETES_DEPLOYMENT_GUIDE.md](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).
- **Vai atbrīvo?** [RELEASE_CHECKLIST.md](../ops/RELEASE_CHECKLIST.md).
- **Kvalitatīvi vārti neizdevās?** [QUALITY_GATES.md](QUALITY_GATES.md) un [QUALITY_GATE_PLAYBOOK.md](../ops/QUALITY_GATE_PLAYBOOK.md).

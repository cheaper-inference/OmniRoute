# Repository Map (Lietuvių)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/REPOSITORY_MAP.md) · 🇪🇹 [am](../../../am/docs/architecture/REPOSITORY_MAP.md) · 🇸🇦 [ar](../../../ar/docs/architecture/REPOSITORY_MAP.md) · 🇦🇿 [az](../../../az/docs/architecture/REPOSITORY_MAP.md) · 🇧🇬 [bg](../../../bg/docs/architecture/REPOSITORY_MAP.md) · 🇧🇩 [bn](../../../bn/docs/architecture/REPOSITORY_MAP.md) · 🇧🇦 [bs](../../../bs/docs/architecture/REPOSITORY_MAP.md) · 🇨🇿 [cs](../../../cs/docs/architecture/REPOSITORY_MAP.md) · 🇩🇰 [da](../../../da/docs/architecture/REPOSITORY_MAP.md) · 🇩🇪 [de](../../../de/docs/architecture/REPOSITORY_MAP.md) · 🇬🇷 [el](../../../el/docs/architecture/REPOSITORY_MAP.md) · 🇪🇸 [es](../../../es/docs/architecture/REPOSITORY_MAP.md) · 🇪🇪 [et](../../../et/docs/architecture/REPOSITORY_MAP.md) · 🇮🇷 [fa](../../../fa/docs/architecture/REPOSITORY_MAP.md) · 🇫🇮 [fi](../../../fi/docs/architecture/REPOSITORY_MAP.md) · 🇫🇷 [fr](../../../fr/docs/architecture/REPOSITORY_MAP.md) · 🇮🇪 [ga](../../../ga/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [gu](../../../gu/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [ha](../../../ha/docs/architecture/REPOSITORY_MAP.md) · 🇮🇱 [he](../../../he/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [hi](../../../hi/docs/architecture/REPOSITORY_MAP.md) · 🇭🇷 [hr](../../../hr/docs/architecture/REPOSITORY_MAP.md) · 🇭🇺 [hu](../../../hu/docs/architecture/REPOSITORY_MAP.md) · 🇦🇲 [hy](../../../hy/docs/architecture/REPOSITORY_MAP.md) · 🇮🇩 [id](../../../id/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [ig](../../../ig/docs/architecture/REPOSITORY_MAP.md) · 🇮🇹 [it](../../../it/docs/architecture/REPOSITORY_MAP.md) · 🇯🇵 [ja](../../../ja/docs/architecture/REPOSITORY_MAP.md) · 🇬🇪 [ka](../../../ka/docs/architecture/REPOSITORY_MAP.md) · 🇰🇭 [km](../../../km/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [kn](../../../kn/docs/architecture/REPOSITORY_MAP.md) · 🇰🇷 [ko](../../../ko/docs/architecture/REPOSITORY_MAP.md) · 🇱🇻 [lv](../../../lv/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [ml](../../../ml/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [mr](../../../mr/docs/architecture/REPOSITORY_MAP.md) · 🇲🇾 [ms](../../../ms/docs/architecture/REPOSITORY_MAP.md) · 🇲🇹 [mt](../../../mt/docs/architecture/REPOSITORY_MAP.md) · 🇲🇲 [my](../../../my/docs/architecture/REPOSITORY_MAP.md) · 🇳🇵 [ne](../../../ne/docs/architecture/REPOSITORY_MAP.md) · 🇳🇱 [nl](../../../nl/docs/architecture/REPOSITORY_MAP.md) · 🇳🇴 [no](../../../no/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [or](../../../or/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [pa](../../../pa/docs/architecture/REPOSITORY_MAP.md) · 🇵🇭 [phi](../../../phi/docs/architecture/REPOSITORY_MAP.md) · 🇵🇱 [pl](../../../pl/docs/architecture/REPOSITORY_MAP.md) · 🇵🇹 [pt](../../../pt/docs/architecture/REPOSITORY_MAP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/REPOSITORY_MAP.md) · 🇷🇴 [ro](../../../ro/docs/architecture/REPOSITORY_MAP.md) · 🇷🇺 [ru](../../../ru/docs/architecture/REPOSITORY_MAP.md) · 🇱🇰 [si](../../../si/docs/architecture/REPOSITORY_MAP.md) · 🇸🇰 [sk](../../../sk/docs/architecture/REPOSITORY_MAP.md) · 🇸🇮 [sl](../../../sl/docs/architecture/REPOSITORY_MAP.md) · 🇷🇸 [sr](../../../sr/docs/architecture/REPOSITORY_MAP.md) · 🇸🇪 [sv](../../../sv/docs/architecture/REPOSITORY_MAP.md) · 🇰🇪 [sw](../../../sw/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [ta](../../../ta/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [te](../../../te/docs/architecture/REPOSITORY_MAP.md) · 🇹🇭 [th](../../../th/docs/architecture/REPOSITORY_MAP.md) · 🇹🇷 [tr](../../../tr/docs/architecture/REPOSITORY_MAP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/REPOSITORY_MAP.md) · 🇵🇰 [ur](../../../ur/docs/architecture/REPOSITORY_MAP.md) · 🇺🇿 [uz](../../../uz/docs/architecture/REPOSITORY_MAP.md) · 🇻🇳 [vi](../../../vi/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [yo](../../../yo/docs/architecture/REPOSITORY_MAP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/REPOSITORY_MAP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/REPOSITORY_MAP.md)

---

> **Kas kur gyvena: kiekvienas stebimas aukščiausio lygio katalogas ir šakninis failas, kurio paskirtis yra viena eilutė.**
>
> Naudokite šį žemėlapį, kad surastumėte kelią kodų bazėje, tada sekite nuorodas į tam skirtus dokumentus. Failų skaičius gaunamas iš `git ls-files` ir keičiasi beveik kiekvieną kartą. Apsvarstykite juos kaip dydžio eiles.

## Aukščiausio lygio medis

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

Vietiniai, sukurti arba privatūs keliai (visi ignoruojami, niekada neįpareigoti, toliau neaprašyti):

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

## Šakniniai failai

Visi sekami failai saugyklos šaknyje (`git ls-files | grep -v /`), sugrupuoti pagal funkcijas.

### Projekto dokumentacija

| Failas                   | Tikslas                                                                               |
| ------------------------ | ------------------------------------------------------------------------------------- |
| `README.md`              | Nukreipimo puslapis: funkcijų apžvalga, greita pradžia, diegimo metodai               |
| `CHANGELOG.md`           | Vieno leidimo pakeitimų žurnalas (čia sulankstyti fragmentai iš `changelog.d/` )      |
| `ROADMAP.md`             | Viešasis planas                                                                       |
| `LICENSE`                | MIT licencija                                                                         |
| `THIRD_PARTY_NOTICES.md` | Pastabos apie susietą trečiosios šalies kodą (pvz., wreq-js įrišimus)                 |
| `CONTRIBUTING.md`        | Pagalbos vadovas: sąranka, įprastiniai įsipareigojimai, testavimo matrica, PR srautas |
| `SECURITY.md`            | Pranešimų apie pažeidžiamumą politika                                                 |
| `CODE_OF_CONDUCT.md`     | Bendruomenės elgesio lūkesčiai                                                        |
| `llm.txt`                | Paprasto teksto projekto santrauka, skirta LLM robotams ir asistentams                |

### AI asistento instrukcijos

| Failas      | Tikslas                                                                                            |
| ----------- | -------------------------------------------------------------------------------------------------- |
| `AGENTS.md` | Vienas tiesos šaltinis kiekvienam AI asistentui: susitarimai, kokybiški vartai, griežtos taisyklės |
| `CLAUDE.md` | Claude Code– specifinės deltos; importuoja `AGENTS.md`                                             |
| `GEMINI.md` | Dvyniams būdingos deltos; rodo atgal į `AGENTS.md`                                                 |

Šalia juose aprašomo kodo taip pat yra įdėtieji vadovai: `open-sse/services/AGENTS.md` ir `src/lib/db/AGENTS.md`.

### Paketo aprašai ir mazgo įrankių grandinė

| Failas                     | Tikslas                                                                                     |
| -------------------------- | ------------------------------------------------------------------------------------------- |
| `package.json`             | npm manifestas: scenarijai, priklausomybės, `engines`, `workspaces`, paskelbtas `files`     |
| `package-lock.json`        | Užrakintas priklausomybės medis                                                             |
| `pnpm-workspace.yaml`      | pnpm darbo sričių sąrašas (`packages/*`, `open-sse`) ir savosios kūrimo leidžiamųjų sąrašas |
| `.npmrc` / `.npmignore`    | npm konfigūruoti ir paskelbti išskyrimus                                                    |
| `.node-version` / `.nvmrc` | Mazgo versijos kaiščiai versijų tvarkytojams                                                |
| `flake.nix` / `flake.lock` | Nix dev apvalkalas ir jo užraktas                                                           |
| `Makefile`                 | `make` spartieji klavišai, perduodantys npm scenarijus                                      |

### TypeScript, Next.js ir docs build

| Failas                                    | Tikslas                                                                                   |
| ----------------------------------------- | ----------------------------------------------------------------------------------------- |
| `tsconfig.json`                           | Pagrindinė TypeScript konfigūracija ir kelių slapyvardžiai (`@/*`, `@omniroute/open-sse`) |
| `tsconfig.typecheck-core.json`            | `npm run typecheck:core` gabalas                                                          |
| `tsconfig.typecheck-noimplicit-core.json` | `npm run typecheck:noimplicit:core` (griežtas `noImplicitAny`) gabalas                    |
| `tsconfig.typecheck-api.json`             | API maršruto tipo tikrinimo dalis (`scripts/check/check-api-typecheck.mjs`)               |
| `tsconfig.typecheck-dashboard.json`       | Prietaisų skydelio tipo patikros dalis (`npm run check:dashboard-typecheck`)              |
| `tsconfig.build.json`                     | Gamybos tipo patikra (`npm run typecheck:build`, `check:build-typecheck`)                 |
| `tsconfig.mitm.json`                      | MITM build konfigūracija, kurią naudoja `scripts/build/buildMitm.mjs`                     |
| `next.config.mjs`                         | Next.js 16 konfigūracija (atskira išvestis, kūrimo profilio slapyvardžiai)                |
| `source.config.ts`                        | Fumadocs `defineDocs` konfigūracija: kurios `docs/` sekcijos sukompiliuojamos į `/docs`   |
| `postcss.config.mjs`                      | PostCSS / Tailwind dujotiekis                                                             |

### Pūkeliai ir formatavimas

| Failas                                    | Tikslas                                                                                                         |
| ----------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `eslint.config.mjs`                       | Pagrindinė ESLint plokščia konfigūracija (`npm run lint`, su `config/quality/eslint-suppressions.json`)         |
| `eslint.complexity-ratchets.config.mjs`   | Atskira konfigūracija, naudojama sudėtingumo ir pažinimo sudėtingumo reketams viename ESLint įraše              |
| `eslint.complexity.config.mjs`            | Atskira konfigūracija su tik pagrindiniu `complexity` + `max-lines-per-function` (naudojama atliekant bandymus) |
| `prettier.config.mjs` / `.prettierignore` | Prettier taisyklės ir išimtys                                                                                   |
| `.editorconfig`                           | Numatytieji redaktoriaus nustatymai (2 tarpų įtrauka)                                                           |
| `.markdownlint.json`                      | Patariamasis žymėjimo pūkas (`npm run lint:md`), failai, kuriuos jis praleidžia `.markdownlint-cli2.jsonc`      |
| `.vale.ini`                               | Patariamoji prozos pūkelė (`npm run lint:prose`), žodynas `.vale/`                                              |

### Testai, vertinimas ir aprėptis

| Failas                        | Tikslas                                                                                                      |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `vitest.config.ts`            | jsdom Vitest rinkinys: `npm run test:vitest:ui` (prietaisų skydelis `.tsx`, kabliukai, memory/skills testai) |
| `vitest.mcp.config.ts`        | Mazgų Vitest rinkinys: `npm run test:vitest` (MCP serveris, autoCombo, kombinuotas, API `.spec.ts`)          |
| `vitest.quarantine.config.ts` | Vykdo karantine esančius failus, išvardytus `config/quality/vitest-exclusions.json`                          |
| `vitest.e2e-live.config.ts`   | Tiesioginio serverio Vitest rinkiniai (`tests/e2e/ecosystem.test.ts`, `tests/e2e/protocol-clients.test.ts`)  |
| `playwright.config.ts`        | Playwright E2E (`tests/e2e/**/*.spec.ts`, `npm run test:e2e`)                                                |
| `stryker.conf.mjs`            | Stryker mutacijų testavimas (`npm run test:mutation`; apskaičiuoja `tap.testFiles` iš `mutate`)              |
| `stryker.disablebail.mjs`     | Stryker variantas be užstato, testiniam-redundancijos matavimui                                              |
| `promptfooconfig.yaml`        | promptfoo LLM saugos rinkinys                                                                                |
| `codecov.yml`                 | Codecov pataisų aprėpties nustatymai                                                                         |

### Docker ir dislokavimas

| Failas                            | Tikslas                                                                                                             |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `Dockerfile`                      | Daugiapakopis vaizdas (`builder` → `runner-base` → `runner-web` / `runner-cli*`)                                    |
| `Dockerfile.bun`                  | Alternatyvus Bun vykdymo laiko vaizdas (sukūrė `docker-publish.yml`)                                                |
| `docker-compose.yml`              | Numatytasis kūrimas naudojant profilius (bazė, žiniatinklis, klipas, priegloba, atmintis, klipų apibrėžimas ir kt.) |
| `docker-compose.prod.yml`         | Atskiras gamybos momentinės nuotraukos pavyzdys prievade 20130                                                      |
| `docker-compose.selfhost.yml`     | Vienos komandos kilpos savaiminis priegloba (poros su `.env.selfhost.example`)                                      |
| `docker-compose.ollama-local.yml` | Docker OmniRoute kalbasi su pagrindinio kompiuterio Ollama                                                          |
| `.dockerignore`                   | Docker kūrimo konteksto išskyrimai                                                                                  |
| `fly.toml`                        | Fly.io programos konfigūracija (20128 prievadas, `/data` tomas)                                                     |

### Saugumo, tiekimo grandinės ir saugyklų robotai

| Failas                                       | Tikslas                                                                                |
| -------------------------------------------- | -------------------------------------------------------------------------------------- |
| `.gitleaks.toml`                             | gitleaks slapto nuskaitymo taisyklės ir leidžiami sąrašai                              |
| `.trivyignore`                               | Sudėtinio vaizdo nuskaitymo priimtinos rizikos slopinimas                              |
| `.zizmor.yml`                                | zizmor GitHub Veiksmų saugos audito konfig                                             |
| `socket.yml`                                 | Socket.dev programos konfigūracija (kelio nepaisoma; ne CI vartai)                     |
| `sonar-project.properties`                   | SonarQube/SonarCloud projekto konfigūracija                                            |
| `knip.json`                                  | Knip nepanaudota files/exports/deps konfigūracija (tiekiama `npm run check:dead-code`) |
| `.size-limit.json`                           | Rinkinio dydžio biudžetai                                                              |
| `.mergify.yml`                               | Sujungti sujungimo eilės konfigūraciją                                                 |
| `.coderabbit.yaml`                           | CodeRabbit peržiūros konfig                                                            |
| `.cbmignore`                                 | Ignoruoti kodų bazės-memory-mcp kodo indekso sąrašą                                    |
| `.gitignore` / `.gitattributes` / `.mailmap` | Nepaisykite taisyklių, scenarijų eilučių LF galūnių, kanoninių autorių tapatybių       |

### Aplinkos šablonai, būsena ir sklaidos kanalai

| Failas                      | Tikslas                                                                            |
| --------------------------- | ---------------------------------------------------------------------------------- |
| `.env.example`              | Šablonas nukopijuotas į `.env` pirmą kartą įdiegus; nuorodų sąrašas env vars       |
| `.env.selfhost.example`     | `docker-compose.selfhost.yml` šablonas                                             |
| `.env.homolog.example`      | Šablonas homologacijos bėgikui (`npm run homolog`)                                 |
| `.env.devin-bridge.example` | Devin tilto sąrankos env failo pavyzdys                                            |
| `.i18n-state.json`          | Prieauginio vertimo būsena (šaltinio maišos pagal dokumentą ir lokalę)             |
| `news.json`                 | Lokalizuotas pranešimų sklaidos kanalas (schema v2), skaitomas prietaisų skydelyje |

---

## `src/` — Next.js programa

Apie 4550 sekamų failų. Kelio slapyvardis `@/*` → `src/*`.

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

| Kelias                                                              | Tikslas                                                                                                                                                                                                               |
| ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `app/api/v1/`                                                       | Viešas su OpenAI suderinamas API: pokalbiai, užbaigimai, atsakymai, pranešimai, įterpimai, vaizdai, garso įrašas, vaizdo įrašai, muzika, pervertinimas, moderavimas, paieška, failai, paketai, ws, modeliai,…         |
| `app/api/v1beta/`                                                   | Dvynių stiliaus galiniai taškai                                                                                                                                                                                       |
| `app/api/` (kiti aplankai)                                          | Valdymo ir administratoriaus maršrutai: teikėjai, deriniai, nustatymai, raktai, naudojimas, žurnalai, mcp, a2a, acp, atmintis, įgūdžiai, evals, žiniatinklio kabliukai, tuneliai, papildiniai, radaras, įrankiai, ... |
| `app/api/tools/agent-bridge/`                                       | AgentBridge REST API — žr [AGENTBRIDGE.md](../frameworks/AGENTBRIDGE.md)                                                                                                                                              |
| `app/api/tools/traffic-inspector/`                                  | Eismo inspektorius REST API — žr [TRAFFIC_INSPECTOR.md](../frameworks/TRAFFIC_INSPECTOR.md)                                                                                                                           |
| `app/(dashboard)/dashboard/`                                        | Vienas aplankas prietaisų skydelio skiltyje (teikėjai, deriniai, žurnalai, naudojimas, išlaidos, talpykla, glaudinimas, atmintis, žaidimų aikštelė, paieškos įrankiai, nustatymai, įrankiai ir kt.)                   |
| `app/(dashboard)/home/`                                             | Pagrindinis ekranas ir jo valdikliai                                                                                                                                                                                  |
| `app/docs/`                                                         | Dokumentų peržiūros priemonė, perteikianti `source.config.ts` nurodytas Fumadocs skyrius                                                                                                                              |
| `app/layout.tsx`, `page.tsx`, `manifest.ts`, `globals.css`          | Šakninis išdėstymas, šakninis įrašas (peradresavimai), PWA manifestas, visuotinis CSS                                                                                                                                 |
| `app/error.tsx`, `global-error.tsx`, `not-found.tsx`, `loading.tsx` | Klaidų ribos ir atsargos                                                                                                                                                                                              |

API maršrutai seka `Route → CORS → Zod validation → optional auth → policy → handler`; žr. [ARCHITECTURE.md](ARCHITECTURE.md) ir [API_REFERENCE.md](../reference/API_REFERENCE.md).

Radaro ekranai matomi pagal numatytuosius nustatymus. Sklaidos kanalo sinchronizavimas pradedamas gavus sutikimą iš radaro arba nemokamų lygių ekrano. Žr. [Radaro aktyvinimas](../frameworks/RADAR.md#flag-radar_enabled-default-off).

### `src/lib/` — serverio bibliotekos

Maždaug 90 poaplankių ir apie 90 aukščiausio lygio modulių. Pagrindinės grupės:

| Plotas                         | Aplankai / failai                                                                                                   | Gilus nardymas                                                                                                                                 |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Duomenų bazė                   | `db/` — domeno moduliai, `migrations/`, `adapters/`, `repositories/`, `migrationRunner/`                            | [`src/lib/db/AGENTS.md`](../../src/lib/db/AGENTS.md), [DATABASE_GUIDE.md](../ops/DATABASE_GUIDE.md)                                            |
| Naudojimas, kvota ir išlaidos  | `usage/`, `quota/`, `spend/`                                                                                        | [QUOTA_SHARE.md](../routing/QUOTA_SHARE.md), [COST_TRACKING.md](../guides/COST_TRACKING.md)                                                    |
| Tiekėjai ir modeliai           | `providers/`, `providerModels/`, `modelValidation/`, `catalog/`, `radar/`, `freeProxyProviders/`                    | [RADAR.md](../frameworks/RADAR.md), [MODEL-VALIDATION.md](../guides/MODEL-VALIDATION.md)                                                       |
| OAuth ir kredencialai          | `oauth/` (teikėjai/, paslaugos/, komunalinės paslaugos/), `zed-oauth/`, `copilot/`, `cursor/`, `credentialHealth/`  | `resolvePublicCred()` (operatoriaus dokumentas, neteikiamas viešai)                                                                            |
| Sauga ir valdymas              | `guardrails/`, `compliance/`, `pii/`, `security/`                                                                   | [GUARDRAILS.md](../security/GUARDRAILS.md), [COMPLIANCE.md](../security/COMPLIANCE.md)                                                         |
| Agento savybės                 | `a2a/`, `acp/`, `cloudAgent/`, `memory/`, `skills/`, `agentSkills/`                                                 | [AGENT_PROTOCOLS_GUIDE.md](../frameworks/AGENT_PROTOCOLS_GUIDE.md), [MEMORY.md](../frameworks/MEMORY.md), [SKILLS.md](../frameworks/SKILLS.md) |
| Papildiniai ir paslaugos       | `plugins/`, `services/` (įterptųjų paslaugų montuotojai ir prižiūrėtojas)                                           | [PLUGINS.md](../frameworks/PLUGINS.md), [EMBEDDED-SERVICES.md](../frameworks/EMBEDDED-SERVICES.md)                                             |
| Maršrutas ir atsparumas        | `combos/`, `routing/`, `resilience/`, `reasoningRouting/`, `promptCache/`                                           | [RESILIENCE_GUIDE.md](RESILIENCE_GUIDE.md)                                                                                                     |
| Tarpiniai serveriai ir tinklai | `proxyHealth/`, `proxySubscription/`, `proxyRelay/`, `proxyEvents/`, tunelio moduliai                               | [PROXY_GUIDE.md](../ops/PROXY_GUIDE.md), [TUNNELS_GUIDE.md](../ops/TUNNELS_GUIDE.md)                                                           |
| Darbai ir tvarkaraštis         | `jobs/`, `jobRegistry/`, `warmupScheduler/`                                                                         |                                                                                                                                                |
| Stebimumas ir eksportas        | `monitoring/`, `logExport/`, `webhooks/`, `audit/`, `events/`                                                       | [LOG-EXPORT.md](../frameworks/LOG-EXPORT.md), [WEBHOOKS.md](../frameworks/WEBHOOKS.md)                                                         |
| CLI ir IDE integracija         | `cliTools/`, `cli-helper/`, `vscode/`, `inspector/`, `versionManager/`                                              | [CLI-TOOLS.md](../reference/CLI-TOOLS.md), [VSCODE-COPILOT.md](../guides/VSCODE-COPILOT.md)                                                    |
| Konteksto šaltiniai            | `localCorpus/`, `notion/`, `obsidian/`                                                                              | [LOCAL_CORPUS_CONTEXT.md](../frameworks/LOCAL_CORPUS_CONTEXT.md)                                                                               |
| Kitos funkcijos                | `evals/`, `playground/`, `gamification/`, `telegram/`, `conductor/`, `batches/`, `deploy/`, `transfer/`, `sync/`, … | [EVALS.md](../frameworks/EVALS.md), [PLAYGROUND_STUDIO.md](../frameworks/PLAYGROUND_STUDIO.md)                                                 |

Aukščiausio lygio moduliai, kuriuos verta žinoti:

| Failas                                                         | Tikslas                                                                   |
| -------------------------------------------------------------- | ------------------------------------------------------------------------- |
| `cacheLayer.ts`, `idempotencyLayer.ts`, `semanticCache.ts`     | Atsakymų kaupimas talpykloje ir idempotencija                             |
| `webhookDispatcher.ts`                                         | HMAC pasirašytas „Webhook“ pristatymas                                    |
| `cloudflaredTunnel.ts`, `ngrokTunnel.ts`, `tailscaleTunnel.ts` | Tunelio valdytojai                                                        |
| `tokenHealthCheck*.ts`, `tokenRefreshCircuit.ts`               | Fono kredencialų sveikatos patikrinimai ir atnaujinimo grandinė           |
| `streamingPiiTransform.ts`, `streamingCredentialTransform.ts`  | Srautinio atsako dezinfekavimo priemonės                                  |
| `gracefulShutdown.ts`, `serverLifecycle.ts`                    | Proceso gyvavimo ciklas                                                   |
| `*.stub.ts`                                                    | Konstrukcijos profilio skiltys pakeistos slapyvardžiais `next.config.mjs` |

### `src/lib/db/` — duomenų bazė

| Kelias                | Tikslas                                                                                                                    |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `db/core.ts`          | `getDbInstance()` singleton (WAL journaling)                                                                               |
| `db/migrations/`      | Sunumeruotos, idempotentinės `.sql` migracijos (rašymo metu 291 failas; `check-migration-numbering.mjs` saugos numeracija) |
| `db/migrationRunner/` | Migracijos bėgikas                                                                                                         |
| `db/adapters/`        | SQLite tvarkyklės adapteriai (better-sqlite3, mazgas:sqlite, bun:sqlite, sql.js)                                           |
| `db/repositories/`    | SQLite saugyklos diegimas (kombinacijos, žaidimų aikštelės išankstiniai nustatymai, maršruto parinkimo konfigūracija)      |
| `db/<domain>.ts`      | Apie 231 domeno modulis (tiekėjai, deriniai, apiKeys, nustatymai, naudojimas ir kt.) — visada importuoja juos tiesiogiai   |

### `src/domain/`, `src/server/`, `src/shared/`

| Kelias                                                         | Tikslas                                                                                                                                                  |
| -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `domain/policyEngine.ts`                                       | Politikos variklis                                                                                                                                       |
| `domain/fallbackPolicy.ts`, `lockoutPolicy.ts`, `costRules.ts` | Atsarginiai sprendimai, blokavimo politika, išlaidų taisyklės                                                                                            |
| `domain/quotaCache*.ts`, `quotaSnapshot*.ts`                   | Kvotos talpyklos ir momentinių nuotraukų išlikimas                                                                                                       |
| `domain/assessment/`                                           | Modelio vertinimas (vertintojas, kategorizuotojas, savigydytojas)                                                                                        |
| `server/authz/`                                                | Leidimo vamzdynas ir maršruto apsauga (`routeGuard.ts`) — žr. [AUTHZ_GUIDE.md](AUTHZ_GUIDE.md), [ROUTE_GUARD_TIERS.md](../security/ROUTE_GUARD_TIERS.md) |
| `server/origin/`, `server/cors/`                               | Public/MCP/WS kilmės skiriamoji geba ir CORS — žr [CORS.md](../security/CORS.md)                                                                         |
| `server/ws/`                                                   | Tiesioginis prietaisų skydelio WebSocket serveris                                                                                                        |
| `shared/components/`                                           | Prietaisų skydelio komponentai ir adapteriai per `packages/ui-kit` — žr [.DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)                                            |
| `shared/constants/`                                            | Teikėjų katalogas (`providers.ts`), maršruto parinkimo strategijos, CLI įrankiai, piktogramų žemėlapis, antraštės prieš srovę atmetimo sąrašas,…         |
| `shared/validation/`                                           | Zod schemos ir patvirtinimo pagalbininkai                                                                                                                |
| `shared/utils/`                                                | Grandinės pertraukiklis, API rakto autentifikavimas, gavimo skirtasis laikas, funkcijų vėliavėlės,…                                                      |
| `shared/middleware/`, `network/`, `services/`, `hooks/`        | Pokalbių priėmimo tarpinė programinė įranga, tinklo pagalbininkai, klientų aptarnavimas, React kabliukai                                                 |

---

## `open-sse/` — srautinio perdavimo variklio darbo sritis

npm darbo sritis `@omniroute/open-sse` (apie 2390 sekamų failų). Ji apdoroja užklausą ir vykdo teikėją. Apžvalga: [OPEN_SSE_ARCHITECTURE.md](../frameworks/OPEN_SSE_ARCHITECTURE.md).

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

| Kelias                                                                                         | Tikslas                                                                                                                                                               |
| ---------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `combo.ts` + `combo/`                                                                          | Kombinuotos maršruto parinkimo strategijos — žr. [AUTO-COMBO.md](../routing/AUTO-COMBO.md)                                                                            |
| `autoCombo/`                                                                                   | „Auto-Combo“ taškų ir režimų paketai                                                                                                                                  |
| `accountFallback.ts` + `accountFallback/`                                                      | Ryšio vėsinimas ir modelio blokavimas — žr. [RESILIENCE_GUIDE.md](RESILIENCE_GUIDE.md)                                                                                |
| `rateLimitManager.ts` + `rateLimitManager/`                                                    | Normos apribojimo stebėjimas ir antraštės analizavimas                                                                                                                |
| `compression/`                                                                                 | Kompresiniai varikliai (`engines/`), taisyklių paketai (`rules/`), `eval/`, `harness/`, `riskGate/` — žr. [COMPRESSION_GUIDE.md](../compression/COMPRESSION_GUIDE.md) |
| `tokenRefresh/`, `usage/`, `cache/`, `admission/`, `sessionPool/`, `codexAccount/`, `routing/` | Žetonų atnaujinimas, naudojimo apskaita, talpyklos kaupimas, priėmimo juostos, seansų telkiniai, Codex paskyros, maršruto parinkimo pagalbininkai                     |
| `__tests__/`                                                                                   | Vienoje vietoje esantys Vitest komplektai (surinkti Vitest konfigūracijose)                                                                                           |
| `AGENTS.md`                                                                                    | Šio aplanko agento vadovas                                                                                                                                            |

Šablonas: didelis modulis `X.ts` šalia aplanko `X/` reiškia, kad modulis buvo padalintas į mažesnius failus (`handlers/chatCore.ts` + `handlers/chatCore/`, `services/combo.ts` + `services/combo/`).

### `open-sse/mcp-server/`

| Kelias                | Tikslas                                                                                          |
| --------------------- | ------------------------------------------------------------------------------------------------ |
| `server.ts`           | MCP serverio gyvavimo ciklas                                                                     |
| `httpTransport.ts`    | Srautinis HTTP ir SSE transportavimas                                                            |
| `scopeEnforcement.ts` | Patikrinimai pagal įrankį                                                                        |
| `audit.ts`            | Įrankio skambučių audito registravimas                                                           |
| `schemas/`            | Įrankių apibrėžimai ir taikymo sritys                                                            |
| `tools/`              | Įrankių diegimas (atmintis, įgūdžiai, glaudinimas ir kt.)                                        |
| `toolSearch/`         | Įrankio paieška                                                                                  |
| `README.md`           | Vidinės architektūros pastabos; visas katalogas yra [MCP-SERVER.md](../frameworks/MCP-SERVER.md) |

---

## `packages/` — npm darbo vietos

| Kelias                   | Tikslas                                                                                                                                                                                                                                                                                                                                         |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/ui-kit/`       | `@omniroute/ui-kit`: parduodamas Keak CI UI rinkinio momentinis vaizdas, naudojamas kaip šaltinis. `UPSTREAM.md` prisega prieš srovę vykdomą įvykdymą, `PATCHES.md` pateikia vietinių pataisų sąrašą. `src/` sinchronizuoja tik `scripts/dev/sync-ui-kit.sh` ir saugo `npm run check:ui-kit-snapshot`. Žr. [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) |
| `packages/browser-pool/` | `@omniroute/browser-pool`: naršyklės baseino sąsajos ir įgyvendinimas (`packages/browser-pool/src/index.ts`, `packages/browser-pool/src/interfaces.ts`). Sąrašas `workspaces`; šliuzo naudojamas vykdymo laiko naršyklės telkinys yra `open-sse/services/`                                                                                      |

## `@omniroute/` — atskirai skelbiami paketai

Tai nėra npm darbo vietos. Kiekvienas turi savo `package.json` ir užrakinimo failą; aplankas pristatomas `omniroute` tarball (`files: ["@omniroute/"]`).

| Kelias                           | Tikslas                                                                                                                                  |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `@omniroute/opencode-plugin/`    | OpenCode įskiepis (modelio atradimas, `/connect` auth); naudojo `omniroute setup-opencode` — žr [OPENCODE.md](../frameworks/OPENCODE.md) |
| `@omniroute/opencode-plugin-v2/` | OpenCode įskiepis, skirtas v2 Promise API — žr [OPENCODE-V2-PLUGIN.md](../guides/OPENCODE-V2-PLUGIN.md)                                  |
| `@omniroute/opencode-provider/`  | Statinis konfigūracijos generatorius; pažymėta pasenusi savo `package.json` naudai `opencode-plugin`                                     |

---

## `bin/` — CLI ir ops scenarijus

| Kelias                                                                      | Tikslas                                                                                                                     |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `omniroute.mjs`                                                             | Pagrindinis CLI įrašas (`omniroute serve`, `setup`, `doctor`, `providers`, `combo`, …)                                      |
| `reset-password.mjs`                                                        | `omniroute-reset-password` dvejetainis                                                                                      |
| `mcp-server.mjs`                                                            | MCP stdio įėjimo taškas                                                                                                     |
| `antigravity-bridge.mjs`, `chatgpt-web-codex-mcp.mjs`                       | Pagalbinis tiltas / MCP įėjimo taškai                                                                                       |
| `aliasResolver.mjs`, `aliasResolverHook.mjs`                                | ESM Solution Hook, kuris susieja tsconfig kelio slapyvardžius visuotiniams diegimams                                        |
| `nodeRuntimeSupport.mjs`                                                    | Palaikoma Node.js versijos patikra                                                                                          |
| `snapshot-data.sh`, `restore-data.sh`, `restore-policies.sh`, `rollback.sh` | Savarankiško prieglobos incidentų atkūrimo scenarijai (bendrinti `_ops-common.sh`)                                          |
| `cold-start-bench.sh`                                                       | Šalto paleidimo etalonas — žr. [PERF_BASELINE.md](../ops/PERF_BASELINE.md)                                                  |
| `cli/commands/`                                                             | Vienas modulis vienai CLI komandai (apie 100, įskaitant `setup-*` integracijas)                                             |
| `cli/api-commands/`                                                         | Iš `docs/openapi.yaml` sugeneravo — `npm run build:cli-api`                                                                 |
| `cli/locales/`                                                              | CLI pranešimų katalogai (67 lokalės)                                                                                        |
| `cli/tui/`, `cli/tui-components/`                                           | Terminalas UI                                                                                                               |
| `cli/tray/`                                                                 | Sistemos dėklas ir automatinis paleidimas (Windows PowerShell backend, systray on macOS/Linux)                              |
| `cli/runtime/`                                                              | Natūrali vykdymo laiko skiriamoji geba (`sqliteRuntime.mjs`, `magicBytes.mjs`), proceso vadovas                             |
| `cli/*.mjs`                                                                 | Bendrinami pagalbininkai (args, API klientas, duomenų katalogas, šifravimas, teikėjo parduotuvė, nustatymų saugykla ir kt.) |
| `cli/README.md`, `cli/CONVENTIONS.md`                                       | CLI vidinės dalys ir susitarimai                                                                                            |

Žr. [CLI-TOOLS.md](../reference/CLI-TOOLS.md) ir [CLI-COMPANION.md](../guides/CLI-COMPANION.md).

## `electron/` — darbalaukio programa

| Kelias                                                     | Tikslas                                                                                                 |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `main.js`                                                  | Electron pagrindinis procesas (langas, įdėtasis serveris, dėklas, naujinimai)                           |
| `preload.js`                                               | IPC tiltas veikiamas atvaizduotojo                                                                      |
| `lib/`                                                     | Lango gyvavimo ciklas, serverio parengtis, sveikatos priežiūros funkcija, nuotolinio serverio nuostatos |
| `remoteServerPrompt*.js`, `assets/remoteServerPrompt.html` | Nuotolinio serverio raginimo langas                                                                     |
| `processTree.js`, `sqlite-inspection.js`                   | Vaiko procesų valymo ir SQLite patikrinimo pagalbininkai                                                |
| `package.json` / `package-lock.json`                       | elektronų kūrimo priemonės konfigūracijos ir Electron priklausomybės                                    |
| `assets/`                                                  | Programos ir dėklo piktogramos (`.ico`, `.icns`, `.png`)                                                |
| `README.md`                                                | Vidinės pastabos — žr. [ELECTRON_GUIDE.md](../guides/ELECTRON_GUIDE.md)                                 |

## `public/` — statinis turtas

| Kelias                                      | Tikslas                                                                                                            |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `providers/`                                | Teikėjų logotipai įkelti pagal id (`/providers/<id>.svg`); kilmė `config/quality/provider-assets-provenance.jsonl` |
| `favicon.*`, `apple-touch-icon.*`, `icon-*` | Naršyklė ir PWA piktogramos                                                                                        |
| `sw.js`                                     | Aptarnaujantis darbuotojas — žr. [PWA_GUIDE.md](../guides/PWA_GUIDE.md)                                            |
| `openapi.yaml`                              | `docs/openapi.yaml` kopija, sukurta `npm run gen:public-openapi`                                                   |
| `images/`, `sponsors/`, `deyin.svg`         | Pakopų srauto diagramos, rėmėjo reklamjuostė, README meno kūriniai                                                 |

## `skills/` — agento įgūdžiai

46 įgūdžiai, po vieną aplanką su `SKILL.md` (`cli-*`, `omni-*`, `config-codex-cli`, `ponytail`), plius `skills/README.md`. `src/lib/agentSkills/catalog.ts` nuskaito juos vykdymo metu ir atskleidžia juos per `/api/agent-skills`, MCP ir A2A. Daugumą manifestų generuoja `src/lib/agentSkills/generator.ts` (`scripts/skills/generate-agent-skills.mjs`; `npm run check:agent-skills-sync` tikrina, ar nėra nukrypimų). Žiūrėkite [AGENT-SKILLS.md](../frameworks/AGENT-SKILLS.md).

---

## `scripts/` — konstrukcija, vartai ir įrankiai

Apie 435 sekami failai. Nauji scenarijai patenka į vieną iš poaplankių, kuriuos leidžia `AGENTS.md`; vienkartinis kodas patenka į `scripts/ad-hoc/`.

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

Dažnai naudojami įėjimo taškai:

| Scenarijus                                                          | Tikslas                                                                                         |
| ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `dev/run-next.mjs`                                                  | `npm run dev` / `npm start` bėgikas                                                             |
| `build/build-next-isolated.mjs`                                     | Sukuria Next.js po savosios priklausomybės patikros `npm run build` ir `npm run build:fast`     |
| `build/colocate-standalone.mjs`                                     | Sujungia atskirus darbuotojus po to, kai Next.js pasiseka `npm run build`                       |
| `build/prepublish.ts`                                               | `npm run build:cli`: surenka npm `dist/`                                                        |
| `build/postinstall.mjs`                                             | npm `postinstall` kabliukas                                                                     |
| `build/publicOpenApi.mjs`                                           | `npm run gen:public-openapi`                                                                    |
| `docs/gen-provider-reference.ts`                                    | `npm run gen:provider-reference` (atkuria PROVIDER_REFERENCE.md)                                |
| `docs/gen-openapi-module.mjs`                                       | `npm run build:docs` (generuoja `src/app/docs/lib/openapi.generated.ts`)                        |
| `i18n/run-translation.mjs`                                          | `npm run i18n:run` (dokumentų veidrodžiai)                                                      |
| `i18n/generate-route-namespaces.mjs`                                | `npm run gen:i18n-routes`                                                                       |
| `release/aggregate-changelog.mjs`                                   | Sulenkia `changelog.d/` fragmentus į `CHANGELOG.md`                                             |
| `check/check-fabricated-docs.mjs`                                   | `npm run check:fabricated-docs` (dok. tikslumo vartai)                                          |
| `check/check-tracked-artifacts.mjs`                                 | `npm run check:tracked-artifacts` (blokuoja sekamus šaknies `_*` kelius)                        |
| `quality/check-quality-ratchet.mjs`                                 | `npm run quality:ratchet` (metrinis reketas prieš `config/quality/`)                            |
| `dev/run-playwright-tests.mjs`                                      | `npm run test:e2e`                                                                              |
| `dev/run-protocol-clients-tests.mjs`, `dev/run-ecosystem-tests.mjs` | `npm run test:protocols:e2e`, `npm run test:ecosystem`                                          |
| `dev/new-worktree.sh`                                               | Sukuria izoliuotą kūrimo darbo medį — žr. [WORKTREE_ISOLATION.md](../ops/WORKTREE_ISOLATION.md) |
| `dev/sync-ui-kit.sh`                                                | Sinchronizuoja `packages/ui-kit/src` su prisegtu išankstiniu įsipareigojimu                     |

Vartų inventorius ir taisyklės: [QUALITY_GATES.md](QUALITY_GATES.md).

## `config/` — versijų konfigūracija ir vartų būsena

| Kelias                                   | Tikslas                                                                                                                               |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `i18n.json` / `i18n-schema.json`         | Palaikomos lokalės (lokalių skaičiaus šaltinis) ir jų schema                                                                          |
| `payloadRules.json`                      | Naudingosios apkrovos taisyklės (`open-sse/services/payloadRules.ts`)                                                                 |
| `cli-tools-manifest.json`                | Integruojamų CLI įrankių manifestas (`bin/cli/cli-manifest.mjs`)                                                                      |
| `alibaba-free-tier-allowlist.json`       | Alibaba laisvos pakopos modelių leistinas sąrašas                                                                                     |
| `ci/toolchain.json`                      | CI įrankių grandinės versijos                                                                                                         |
| `quality/quality-baseline.json`          | Daugiametrinė reketo bazinė linija (aprėptis, įspėjimai, dubliavimas ir kt.)                                                          |
| `quality/*-baseline.json`                | Užfiksuotos atskirų vartų pradinės linijos (sudėtingumas, dubliavimas, failo dydis, tipo tikrinimo skiltys, bandymo atradimas ir kt.) |
| `quality/*-allowlist.json`               | Leidžiamų vartų sąrašai (priklausomybės, licencijos, AI priskyrimas, užmirštų brolių ir seserų testai ir kt.)                         |
| `quality/eslint-suppressions.json`       | Užšaldyti ESLint slopinimai, taikomi `npm run lint`                                                                                   |
| `quality/gate-manifest.json`             | Vartų manifestą patikrino `scripts/quality/gate-manifest.mjs`                                                                         |
| `quality/vitest-exclusions.json`         | `vitest.quarantine.config.ts` karantino inventorius                                                                                   |
| `quality/release-acceptance.schema.json` | Išleidimo-priėmimo įrodymų schema — žr. [QUALITY_EVIDENCE_CONTRACT.md](QUALITY_EVIDENCE_CONTRACT.md)                                  |
| `release/`                               | Pakeitimų žurnalo suderinimai ir wreq-js vietinis manifestas, licencijų inventorius ir pranešimai                                     |

## `changelog.d/` — pakeitimų žurnalo fragmentai

PR vietoj `CHANGELOG.md` redagavimo prideda vieną fragmentą: `features/`, `fixes/` arba `maintenance/`, pavadintą `<PR-number>-<slug>.md`. Išleidimo metu `scripts/release/aggregate-changelog.mjs` sulanksto juos į `CHANGELOG.md` ir ištrina; `npm run check:changelog-integrity` juos patvirtina. Išsami informacija `changelog.d/README.md`.

---

## `docs/` — vieša dokumentacija

Skiltys, išvardytos `source.config.ts` kompiliuojamos į `/docs` svetainę (išskyrus kelis tik operatoriui skirtus saugos puslapius); `docs/meta.json` nustato šoninės juostos tvarką. Pradėkite nuo [README.md](../README.md).

| Kelias                   | Turinys                                                                                                                                                                          |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `getting-started/`       | Greita pradžia, savarankiškas priegloba, teikėjai, nemokamos pakopos, automatinio derinimo ir žiniatinklio slapukų vadovai                                                       |
| `guides/`                | Operatoriaus ir kūrėjo vadovai: sąranka, Docker, Electron, PWA, Termux, CLIs, i18n, trikčių šalinimas, vartotojo vadovas                                                         |
| `architecture/`          | Architektūra, kodų bazės nuoroda, modifikacijų receptai, autentiškumas, atsparumas, kokybės vartai, projektavimo sistema, šis žemėlapis                                          |
| `reference/`             | API nuoroda, aplinkos kintamieji, funkcijų vėliavėlės, CLI įrankiai, nemokamos pakopos, sugeneruota teikėjo nuoroda, pašalinti teikėjai                                          |
| `frameworks/`            | MCP, A2A, ACP, įgūdžiai, atmintis, papildiniai, debesų agentai, žiniatinklio kabliukai, evals, žurnalų eksportavimas, radaras, žaidimų aikštelė, ...                             |
| `routing/`               | Automatinis derinimas, replay/routing samprotavimas, kvotos dalis, prenumeratos kopėčios, griežtas nulinis mokestis,…                                                            |
| `security/`              | Apsauginiai turėklai, klaidų valymas, CORS, SSO, išėjimo politika, maršruto apsaugos pakopos, tiekimo grandinė,…                                                                 |
| `compression/`           | Suspaudimo vadovas, varikliai, RTK, taisyklių formatas, kalbos paketai, konteksto redagavimas                                                                                    |
| `ops/`                   | Išleidimo srautas, išsišakojimas, sujungimo traukinys, diegimas (VM, Fly.io, Kubernetes), duomenų bazė, tarpiniai serveriai, darbo medžiai, išsami griežtų taisyklių informacija |
| `providers/`             | Tiekėjo vadovai (Claude Code, ChatGPT Web, Cursor, GitHub Copilot, …)                                                                                                            |
| `comparison/`            | OmniRoute palyginti su alternatyvomis                                                                                                                                            |
| `integrations/`          | Integravimo pastabos (fal.ai gimtoji, MarkItDown MCP); nesudaryta į `/docs`                                                                                                      |
| `openapi.yaml`           | OpenAPI šaltinis; maitina `src/app/docs/lib/openapi.generated.ts`, `public/openapi.yaml` ir `bin/cli/api-commands/`                                                              |
| `diagrams/`              | Undinės šaltiniai (`.mmd`), pateikti SVGs (`exported/`) ir README SVGs iš `scripts/docs/gen-readme-*`                                                                            |
| `assets/`                | Kalbos vėliavėlė SVGs ir kiti README turtai                                                                                                                                      |
| `screenshots/`           | README ir vadovų naudojamos ekrano kopijos                                                                                                                                       |
| `i18n/`                  | Išversti veidrodžiai: vienas aplankas lokale (66) su šakniniais dokumentais ir `docs/` poaibiu; sukūrė `npm run i18n:run` — žr [I18N.md](../guides/I18N.md)                      |
| aukščiausio lygio `*.md` | `README.md` (doc index), `DEVELOPER-ENVIRONMENT.md` ir keletas atskirų užrašų                                                                                                    |

Pagrindiniai įėjimo taškai: [ARCHITECTURE.md](ARCHITECTURE.md), [CODEBASE_DOCUMENTATION.md](CODEBASE_DOCUMENTATION.md), [MODIFICATION_SCENARIOS.md](MODIFICATION_SCENARIOS.md), [ENVIRONMENT.md](../reference/ENVIRONMENT.md), [PROVIDER_REFERENCE.md](../reference/PROVIDER_REFERENCE.md) (sugeneruota `npm run gen:provider-reference`).

---

## `tests/` — testų rinkiniai

Apie 9 670 sekamų failų. Bandomieji failai priklauso čia, o ne projekto šaknyje. Išimtys: kartu esantys `__tests__/` aplankai `src/` ir `open-sse/`, kuriuos renka Vitest konfigūracijos.

| Kelias                                                 | Turinys                                                                                                                                                                                             | Bėgikas                                                                                 |
| ------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `tests/unit/`                                          | Vienetų testai (daugiau nei 9 000 failų): daugelis aukščiausio lygio, taip pat domenų aplankai (`ui/`, `compression/`, `build/`, `guardrails/`, `db/`, `cli/`, `api/`, `dashboard/`, `combo/`, ...) | Mazgo bandomasis bėgikas (`npm run test:unit`); `*.tsx` per `test:vitest:ui`            |
| `tests/unit/serial/`                                   | CPU jautrumo testai vykdomi su 1 lygiagretumu                                                                                                                                                       | `npm run test:unit:serial`                                                              |
| `tests/unit/autoCombo/`, `tests/unit/api/**/*.spec.ts` | Vitest apartamentai vienetų medyje                                                                                                                                                                  | `npm run test:vitest`                                                                   |
| `tests/integration/`                                   | Kelių modulių ir DB integracijos testai; `combo-matrix/`, `combo-live/`, `services/`                                                                                                                | `npm run test:integration`, `test:combo:matrix`, `test:combo:live`, `test:services:int` |
| `tests/e2e/`                                           | Playwright `*.spec.ts` + gyvi apartamentai `ecosystem.test.ts`, `protocol-clients.test.ts`                                                                                                          | `npm run test:e2e`, `test:ecosystem`, `test:protocols:e2e`                              |
| `tests/boundary/`                                      | `*.live.test.ts` prieš veikiantį egzempliorių                                                                                                                                                       | `npm run test:boundary:live`                                                            |
| `tests/homolog/`                                       | Homologavimo rinkiniai (`api/`, `ui/` su savo Playwright konfigūracija)                                                                                                                             | `npm run homolog` — žr [HOMOLOGATION.md](../ops/HOMOLOGATION.md)                        |
| `tests/load/`                                          | Scenarijų įkėlimas ir įtraukimas (k6)                                                                                                                                                               | Naktinė atsparumo darbo eiga                                                            |
| `tests/_setup/`                                        | `--import` / sąrankos failai (izoliuotas duomenų katalogas, išėjimo apsauga, Vitest UI polifills)                                                                                                   | Pakrautas bėgikų                                                                        |
| `tests/_helpers/`, `tests/helpers/`                    | Bendrinami bandymų pagalbininkai (auksinės nuotraukos, valdymo sesija ir kt.)                                                                                                                       | Importuota atlikus testus                                                               |
| `tests/fixtures/`                                      | Armatūros duomenys ir vaikų procesų įrenginiai                                                                                                                                                      | Importuota atlikus testus                                                               |
| `tests/snapshots/`                                     | Auksiniai failai, skirti `tests/helpers/goldenSnapshot.ts`                                                                                                                                          | Importuota atlikus testus                                                               |
| `tests/manual/`                                        | `.http` failai rankiniams REST skambučiams                                                                                                                                                          | vadovas                                                                                 |
| `tests/security/`                                      | Apsaugos apvalkalo scenarijai                                                                                                                                                                       | Rankiniai / vienetiniai bandymo įrenginiai                                              |
| `tests/types/`                                         | Tipo lygio sutarčių įranga                                                                                                                                                                          | —                                                                                       |

Visa matrica: `CONTRIBUTING.md` → „Vykdomi testai“ ir [COVERAGE_PLAN.md](../ops/COVERAGE_PLAN.md).

---

## `deploy/` — Kubernetes

| Kelias                                             | Tikslas                                                                                                                  |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `deploy/helm/omniroute/`                           | Vairo diagrama (`Chart.yaml`, `values.yaml`, diegimo, aptarnavimo, įėjimo, PVC, slaptumo, konfigūracijos šablonai)       |
| `deploy/kubernetes/base/`                          | Kustomize bazė (vardų sritis, diegimas, paslauga, PVC, konfigūracijos žemėlapis, tinklo politika, `secret.example.yaml`) |
| `deploy/kubernetes/overlays/k3s/`, `overlays/k8s/` | Konkrečių grupių perdangos (saugyklos klasė, ištekliai, zondai)                                                          |
| `deploy/kubernetes/components/`                    | Pasirinkite „Ingress“, skirtą „ingress-nginx“ arba „Traefik“, kiekvienas su savo NetworkPolicy leisti taisykle           |

Žr. [KUBERNETES_DEPLOYMENT_GUIDE.md](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).

## `docker/` — pagalbiniai vaizdai

| Kelias                              | Tikslas                                                                                                                                           |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `docker/chatgpt-web-codex-browser/` | Naršyklės vaizdas be galvos su CDP tarpiniu serveriu, skirtas ChatGPT žiniatinklio vykdytojui — žr [.CHATGPT_WEB.md](../providers/CHATGPT_WEB.md) |
| `docker/devin-bridge/`              | Devin tilto vaizdas, failo sudarymas, pašaipiai ir tinklo apsauga                                                                                 |
| `docker/vnc-browser/`               | „Chromium“ su VNC, skirta interaktyvioms naršyklės sesijoms                                                                                       |

Pagrindinis vaizdas yra šaknis `Dockerfile`; žr. [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md).

## `contrib/` — bendruomenės receptai (oficialiai nepalaikomi)

| Kelias                  | Tikslas                                                                                                                                      |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `contrib/podman/`       | „Podman“ keturkampiai (konteineris, tūris, tinklas, Redis)                                                                                   |
| `contrib/vps/`          | VPS `compose.yaml` + `.env.example`                                                                                                          |
| `contrib/windows/`      | `.bat` paleidimo įrenginiai, skirti paleisti iš Windows kasos                                                                                |
| `contrib/session-sync/` | README dėl trečiosios šalies seanso sinchronizavimo naršyklės plėtinio — žr [SESSION-SYNC-EXTENSION.md](../guides/SESSION-SYNC-EXTENSION.md) |

## `examples/`

| Kelias                          | Tikslas                                                                      |
| ------------------------------- | ---------------------------------------------------------------------------- |
| `examples/omniroute-cmd-hello/` | Minimalus komandų papildinys — žr. [PLUGINS.md](../frameworks/PLUGINS.md)    |
| `examples/plugins/`             | Įskiepių pavyzdžiai: langfuse, request-logger, theme-manager, welcome-banner |
| `examples/quickstart/`          | Kliento fragmentai: curl, Node.js (axios), PHP, Python                       |

---

## `.github/` — GitHub integracija

| Kelias                                                       | Tikslas                                                                                                                                                                                                                                                                              |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `.github/workflows/`                                         | CI (`ci.yml`, `quality.yml`, `build.yml`), saugos nuskaitymai (`codeql.yml`, `semgrep.yml`, `scorecard.yml`, `dast-smoke.yml`), suplanuoti `nightly-*.yml` rinkiniai, leidyba (`npm-publish.yml`, `docker-publish.yml`, `electron-release.yml`), išleidimo ir priežiūros darbo eigos |
| `.github/actions/npm-ci-retry/`                              | Sudėtinis veiksmas: `npm ci` su talpykla ir bandykite dar kartą                                                                                                                                                                                                                      |
| `.github/actions/prepare-unit-storage/`                      | Sudėtinis veiksmas: atlaisvinama vietos diske, tada įdiegiamos priklausomybės                                                                                                                                                                                                        |
| `.github/ISSUE_TEMPLATE/`                                    | Klaidų, funkcijų ir bandymų aprėpties problemų formos                                                                                                                                                                                                                                |
| `.github/pull_request_template.md`, `PULL_REQUEST_TEMPLATE/` | Numatytasis PR šablonas ir bugfix/feature variantai                                                                                                                                                                                                                                  |
| `.github/CODEOWNERS`, `FUNDING.yml`, `dependabot.yml`        | Kodo savininkai, rėmimo nuorodos, priklausomybės atnaujinimai                                                                                                                                                                                                                        |
| `.github/labels.yml`                                         | `npm run labels:sync` taikomi etikečių apibrėžimai                                                                                                                                                                                                                                   |
| `.github/copilot-instructions.md`                            | GitHub Copilot instrukcijos (agento-instrukcijos paviršius)                                                                                                                                                                                                                          |

CI darbo žemėlapis: [QUALITY_GATES.md](QUALITY_GATES.md).

## `.husky/` — git kabliukai

| Failas       | Tikslas                                                                                                                                                                                  |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pre-commit` | „Git“ tapatybės patikra, „lint“ pakopos, vartų aprašas, dokumentų sinchronizavimas, bet kokio biudžeto, tipo skalės reketas, sekami artefaktai ir „UI-kit“ momentinių nuotraukų patikros |
| `commit-msg` | `scripts/check/check-ai-attribution.mjs` įsipareigojimo pranešime                                                                                                                        |
| `pre-push`   | Tyčia šviesa: PATH/npm sveiko proto patikrinimas, kuris baigiasi 0                                                                                                                       |

Kablio vykdymo laikas `.husky/_/` sugeneruojamas diegiant ir nėra stebimas.

---

## Navigacijos patarimai

- **Naujas bendradarbis?** `CONTRIBUTING.md` → `AGENTS.md` → [ARCHITECTURE.md](ARCHITECTURE.md) → [CODEBASE_DOCUMENTATION.md](CODEBASE_DOCUMENTATION.md).
- **Keisti kažką bendro** (tiekėjas, maršrutas, DB modulis, MCP įrankis, A2A įgūdžiai)? Sekite [MODIFICATION_SCENARIOS.md](MODIFICATION_SCENARIOS.md).
- **Pridėti teikėją?** Pirmiausia patikrinkite [REMOVED_PROVIDERS.md](../reference/REMOVED_PROVIDERS.md), tada kryžminį patikrinimą [PROVIDER_REFERENCE.md](../reference/PROVIDER_REFERENCE.md).
- **Ar veikia vietoje?** [SETUP_GUIDE.md](../guides/SETUP_GUIDE.md).
- **Diegimas?** [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md), [SELF_HOST_GUIDE.md](../getting-started/SELF_HOST_GUIDE.md), [VM_DEPLOYMENT_GUIDE.md](../ops/VM_DEPLOYMENT_GUIDE.md), [FLY_IO_DEPLOYMENT_GUIDE.md](../ops/FLY_IO_DEPLOYMENT_GUIDE.md), [KUBERNETES_DEPLOYMENT_GUIDE.md](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).
- **Išleidžia?** [RELEASE_CHECKLIST.md](../ops/RELEASE_CHECKLIST.md).
- **Sugedo kokybiški vartai?** [QUALITY_GATES.md](QUALITY_GATES.md) ir [QUALITY_GATE_PLAYBOOK.md](../ops/QUALITY_GATE_PLAYBOOK.md).

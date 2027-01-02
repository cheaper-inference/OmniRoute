# Repository Map (Eesti)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/REPOSITORY_MAP.md) · 🇪🇹 [am](../../../am/docs/architecture/REPOSITORY_MAP.md) · 🇸🇦 [ar](../../../ar/docs/architecture/REPOSITORY_MAP.md) · 🇦🇿 [az](../../../az/docs/architecture/REPOSITORY_MAP.md) · 🇧🇬 [bg](../../../bg/docs/architecture/REPOSITORY_MAP.md) · 🇧🇩 [bn](../../../bn/docs/architecture/REPOSITORY_MAP.md) · 🇧🇦 [bs](../../../bs/docs/architecture/REPOSITORY_MAP.md) · 🇨🇿 [cs](../../../cs/docs/architecture/REPOSITORY_MAP.md) · 🇩🇰 [da](../../../da/docs/architecture/REPOSITORY_MAP.md) · 🇩🇪 [de](../../../de/docs/architecture/REPOSITORY_MAP.md) · 🇬🇷 [el](../../../el/docs/architecture/REPOSITORY_MAP.md) · 🇪🇸 [es](../../../es/docs/architecture/REPOSITORY_MAP.md) · 🇮🇷 [fa](../../../fa/docs/architecture/REPOSITORY_MAP.md) · 🇫🇮 [fi](../../../fi/docs/architecture/REPOSITORY_MAP.md) · 🇫🇷 [fr](../../../fr/docs/architecture/REPOSITORY_MAP.md) · 🇮🇪 [ga](../../../ga/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [gu](../../../gu/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [ha](../../../ha/docs/architecture/REPOSITORY_MAP.md) · 🇮🇱 [he](../../../he/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [hi](../../../hi/docs/architecture/REPOSITORY_MAP.md) · 🇭🇷 [hr](../../../hr/docs/architecture/REPOSITORY_MAP.md) · 🇭🇺 [hu](../../../hu/docs/architecture/REPOSITORY_MAP.md) · 🇦🇲 [hy](../../../hy/docs/architecture/REPOSITORY_MAP.md) · 🇮🇩 [id](../../../id/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [ig](../../../ig/docs/architecture/REPOSITORY_MAP.md) · 🇮🇹 [it](../../../it/docs/architecture/REPOSITORY_MAP.md) · 🇯🇵 [ja](../../../ja/docs/architecture/REPOSITORY_MAP.md) · 🇬🇪 [ka](../../../ka/docs/architecture/REPOSITORY_MAP.md) · 🇰🇭 [km](../../../km/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [kn](../../../kn/docs/architecture/REPOSITORY_MAP.md) · 🇰🇷 [ko](../../../ko/docs/architecture/REPOSITORY_MAP.md) · 🇱🇹 [lt](../../../lt/docs/architecture/REPOSITORY_MAP.md) · 🇱🇻 [lv](../../../lv/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [ml](../../../ml/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [mr](../../../mr/docs/architecture/REPOSITORY_MAP.md) · 🇲🇾 [ms](../../../ms/docs/architecture/REPOSITORY_MAP.md) · 🇲🇹 [mt](../../../mt/docs/architecture/REPOSITORY_MAP.md) · 🇲🇲 [my](../../../my/docs/architecture/REPOSITORY_MAP.md) · 🇳🇵 [ne](../../../ne/docs/architecture/REPOSITORY_MAP.md) · 🇳🇱 [nl](../../../nl/docs/architecture/REPOSITORY_MAP.md) · 🇳🇴 [no](../../../no/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [or](../../../or/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [pa](../../../pa/docs/architecture/REPOSITORY_MAP.md) · 🇵🇭 [phi](../../../phi/docs/architecture/REPOSITORY_MAP.md) · 🇵🇱 [pl](../../../pl/docs/architecture/REPOSITORY_MAP.md) · 🇵🇹 [pt](../../../pt/docs/architecture/REPOSITORY_MAP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/REPOSITORY_MAP.md) · 🇷🇴 [ro](../../../ro/docs/architecture/REPOSITORY_MAP.md) · 🇷🇺 [ru](../../../ru/docs/architecture/REPOSITORY_MAP.md) · 🇱🇰 [si](../../../si/docs/architecture/REPOSITORY_MAP.md) · 🇸🇰 [sk](../../../sk/docs/architecture/REPOSITORY_MAP.md) · 🇸🇮 [sl](../../../sl/docs/architecture/REPOSITORY_MAP.md) · 🇷🇸 [sr](../../../sr/docs/architecture/REPOSITORY_MAP.md) · 🇸🇪 [sv](../../../sv/docs/architecture/REPOSITORY_MAP.md) · 🇰🇪 [sw](../../../sw/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [ta](../../../ta/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [te](../../../te/docs/architecture/REPOSITORY_MAP.md) · 🇹🇭 [th](../../../th/docs/architecture/REPOSITORY_MAP.md) · 🇹🇷 [tr](../../../tr/docs/architecture/REPOSITORY_MAP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/REPOSITORY_MAP.md) · 🇵🇰 [ur](../../../ur/docs/architecture/REPOSITORY_MAP.md) · 🇺🇿 [uz](../../../uz/docs/architecture/REPOSITORY_MAP.md) · 🇻🇳 [vi](../../../vi/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [yo](../../../yo/docs/architecture/REPOSITORY_MAP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/REPOSITORY_MAP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/REPOSITORY_MAP.md)

---

> **Mis kus elab: iga jälgitav tippkataloog ja juurfail üherealise eesmärgiga.**
>
> Kasutage seda kaarti koodibaasis orienteerumiseks, seejärel järgige spetsiaalsete dokumentide linke. Failide arv pärineb `git ls-files` ja muutub peaaegu iga väljalasega. Käsitle neid suurusjärkudena.

## Tipptasemel puu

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

Kohalikud, loodud või privaatsed teed (kõiki eiratud, kunagi sidumata, täpsemalt kirjeldamata):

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

## Juurfailid

Kõik jälgitavad failid hoidla juurtes (`git ls-files | grep -v /`), rühmitatud funktsioonide järgi.

### Projekti dokumentatsioon

| Fail                     | Eesmärk                                                                         |
| ------------------------ | ------------------------------------------------------------------------------- |
| `README.md`              | Sihtleht: funktsioonide ülevaade, kiirkäivitus, installimeetodid                |
| `CHANGELOG.md`           | Väljalaskepõhine muudatuste logi (siia volditakse `changelog.d/` fragmendid)    |
| `ROADMAP.md`             | Avalik teekaart                                                                 |
| `LICENSE`                | MIT litsents                                                                    |
| `THIRD_PARTY_NOTICES.md` | Märkused komplekteeritud kolmanda osapoole koodide kohta (nt wreq-js sidumised) |
| `CONTRIBUTING.md`        | Kaasautori juhend: seadistamine, tavapärased sissekanded, testmaatriks, PR voog |
| `SECURITY.md`            | Haavatavuse aruandluspoliitika                                                  |
| `CODE_OF_CONDUCT.md`     | Kogukonna käitumise ootused                                                     |
| `llm.txt`                | Lihtteksti projekti kokkuvõte LLM roomikutele ja assistentidele                 |

### AI-assistendi juhised

| Fail        | Eesmärk                                                                                   |
| ----------- | ----------------------------------------------------------------------------------------- |
| `AGENTS.md` | Üks tõeallikas iga AI assistendi jaoks: kokkulepped, kvaliteetsed väravad, karmid reeglid |
| `CLAUDE.md` | Claude Code spetsiifilised deltad; import `AGENTS.md`                                     |
| `GEMINI.md` | Kaksikutele omased deltad; osutab tagasi `AGENTS.md`                                      |

Pesastatud juhised on olemas ka nendes kirjeldatud koodi kõrval: `open-sse/services/AGENTS.md` ja `src/lib/db/AGENTS.md`.

### Paketi manifestid ja sõlme tööriistaahel

| Fail                       | Eesmärk                                                                            |
| -------------------------- | ---------------------------------------------------------------------------------- |
| `package.json`             | npm manifest: skriptid, sõltuvused, `engines`, `workspaces`, avaldatud `files`     |
| `package-lock.json`        | Lukustatud sõltuvuspuu                                                             |
| `pnpm-workspace.yaml`      | pnpm tööruumide loend (`packages/*`, `open-sse`) ja loomuliku ehituse lubade loend |
| `.npmrc` / `.npmignore`    | npm config ja avaldage välistused                                                  |
| `.node-version` / `.nvmrc` | Sõlme versiooni tihvtid versioonihalduritele                                       |
| `flake.nix` / `flake.lock` | Nix dev kest ja selle lukk                                                         |
| `Makefile`                 | `make` otseteed, mis delegeerivad npm-skripte                                      |

### TypeScript, Next.js ja docs build

| Fail                                      | Eesmärk                                                                                  |
| ----------------------------------------- | ---------------------------------------------------------------------------------------- |
| `tsconfig.json`                           | TypeScript põhikonfiguratsioon ja tee varjunimed (`@/*`, `@omniroute/open-sse`)          |
| `tsconfig.typecheck-core.json`            | `npm run typecheck:core` viil                                                            |
| `tsconfig.typecheck-noimplicit-core.json` | `npm run typecheck:noimplicit:core` (range `noImplicitAny`) viil                         |
| `tsconfig.typecheck-api.json`             | API-marsruudi tüübikontrolli osa (`scripts/check/check-api-typecheck.mjs`)               |
| `tsconfig.typecheck-dashboard.json`       | Armatuurlaua tüübikontrolli osa (`npm run check:dashboard-typecheck`)                    |
| `tsconfig.build.json`                     | Tootmise tüübikontroll (`npm run typecheck:build`, `check:build-typecheck`)              |
| `tsconfig.mitm.json`                      | `scripts/build/buildMitm.mjs` kasutatav MITM build konfiguratsioon                       |
| `next.config.mjs`                         | Next.js 16 konfiguratsioon (eraldi väljund, ehitusprofiili varjunimed)                   |
| `source.config.ts`                        | Fumadocs `defineDocs` konfiguratsioon: millised `docs/` jaotised kompileeritakse `/docs` |
| `postcss.config.mjs`                      | PostCSS / Tailwind torujuhe                                                              |

### Lint ja vormindamine

| Fail                                      | Eesmärk                                                                                                            |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `eslint.config.mjs`                       | Peamine ESLint lame konfiguratsioon (`npm run lint`, `config/quality/eslint-suppressions.json`-ga)                 |
| `eslint.complexity-ratchets.config.mjs`   | Eraldiseisev konfiguratsioon, mida kasutavad keerukuse ja kognitiivse keerukuse põrkmehhanismid ühes ESLint käigus |
| `eslint.complexity.config.mjs`            | Iseseisev konfiguratsioon ainult `complexity` + `max-lines-per-function`-ga (kasutatakse testides)                 |
| `prettier.config.mjs` / `.prettierignore` | Prettier reeglid ja välistused                                                                                     |
| `.editorconfig`                           | Redaktori vaikeseaded (kahe tühikuga taane)                                                                        |
| `.markdownlint.json`                      | Nõuandev allahindlus lint (`npm run lint:md`), failid, mille see `.markdownlint-cli2.jsonc` vahele jätab           |
| `.vale.ini`                               | Nõuandev proosa lint (`npm run lint:prose`), sõnavara `.vale/` keeles                                              |

### Testid, hindamine ja katvus

| Fail                          | Eesmärk                                                                                                   |
| ----------------------------- | --------------------------------------------------------------------------------------------------------- |
| `vitest.config.ts`            | jsdom Vitest komplekt: `npm run test:vitest:ui` (armatuurlaud `.tsx`, konksud, memory/skills testid)      |
| `vitest.mcp.config.ts`        | Sõlme Vitest komplekt: `npm run test:vitest` (MCP server, autoCombo, kombineeritud, API `.spec.ts`)       |
| `vitest.quarantine.config.ts` | Käitab `config/quality/vitest-exclusions.json` loetletud karantiini pandud faile                          |
| `vitest.e2e-live.config.ts`   | Reaalajas serveri Vitest komplektid (`tests/e2e/ecosystem.test.ts`, `tests/e2e/protocol-clients.test.ts`) |
| `playwright.config.ts`        | Playwright E2E (`tests/e2e/**/*.spec.ts`, `npm run test:e2e`)                                             |
| `stryker.conf.mjs`            | Stryker mutation testing (`npm run test:mutation`; computes `tap.testFiles` from `mutate`)                |
| `stryker.disablebail.mjs`     | Stryker variant ilma kautsjonita, test-liigsuse mõõtmiseks                                                |
| `promptfooconfig.yaml`        | promptfoo LLM-turvakomplekt                                                                               |
| `codecov.yml`                 | Codecovi plaastri katvuse seaded                                                                          |

### Docker ja kasutuselevõtt

| Fail                              | Eesmärk                                                                            |
| --------------------------------- | ---------------------------------------------------------------------------------- |
| `Dockerfile`                      | Mitmeastmeline kujutis (`builder` → `runner-base` → `runner-web` / `runner-cli*`)  |
| `Dockerfile.bun`                  | Alternatiivne pilt Bun käitusajal (ehitatud `docker-publish.yml` poolt)            |
| `docker-compose.yml`              | Vaikimisi koostamine profiilidega (baas, veeb, kliki, host, mälu, cliproxyapi jne) |
| `docker-compose.prod.yml`         | Eraldi tootmise hetketõmmise eksemplar pordis 20130                                |
| `docker-compose.selfhost.yml`     | Ühe käsuga loopback isehost (paarid `.env.selfhost.example`)                       |
| `docker-compose.ollama-local.yml` | Docker OmniRoute vestleb host-native Ollama                                        |
| `.dockerignore`                   | Docker ehituskonteksti välistused                                                  |
| `fly.toml`                        | Rakenduse Fly.io konfiguratsioon (port 20128, `/data` helitugevus)                 |

### Turvalisuse, tarneahela ja hoidlate robotid

| Fail                                         | Eesmärk                                                                               |
| -------------------------------------------- | ------------------------------------------------------------------------------------- |
| `.gitleaks.toml`                             | gitleaks salajase skannimise reeglid ja lubatud loendid                               |
| `.trivyignore`                               | Konteinerkujutise skannimise puhul aktsepteeritud riskide mahasurumine                |
| `.zizmor.yml`                                | zizmor GitHub Toimingute turvaauditi konfiguratsioon                                  |
| `socket.yml`                                 | Rakenduse Socket.dev konfiguratsioon (tee ignoreerib; mitte CI värav)                 |
| `sonar-project.properties`                   | SonarQube/SonarCloud projekti konfiguratsioon                                         |
| `knip.json`                                  | Knip kasutamata files/exports/deps konfiguratsioon (toidab `npm run check:dead-code`) |
| `.size-limit.json`                           | Paki suuruses eelarved                                                                |
| `.mergify.yml`                               | Ühenda ühendamisjärjekorra konfiguratsioon                                            |
| `.coderabbit.yaml`                           | CodeRabbit ülevaate konfiguratsioon                                                   |
| `.cbmignore`                                 | Ignoreeri koodibaasi-mälu-mcp koodiindeksi loendit                                    |
| `.gitignore` / `.gitattributes` / `.mailmap` | Ignoreeri reegleid, skriptide LF realõpusid, kanoonilisi autoriidentiteete            |

### Keskkonna mallid, olek ja vood

| Fail                        | Eesmärk                                                                  |
| --------------------------- | ------------------------------------------------------------------------ |
| `.env.example`              | Mall kopeeriti esmakordsel installimisel `.env` ; viitenimekiri env vars |
| `.env.selfhost.example`     | `docker-compose.selfhost.yml`                                            |
| `.env.homolog.example`      | Homologeerimise jooksja mall (`npm run homolog`)                         |
| `.env.devin-bridge.example` | Devin silla seadistuse env-faili näide                                   |
| `.i18n-state.json`          | Tõlke järkjärguline olek (allika räsid dokumendi ja lokaadi kohta)       |
| `news.json`                 | Lokaliseeritud teadaannete voog (skeem v2), mida loeb armatuurlaud       |

---

## `src/` — Next.js rakendus

Umbes 4550 jälgitavat faili. Tee alias `@/*` → `src/*`.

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

### `src/app/` — rakenduse ruuter

| Tee                                                                 | Eesmärk                                                                                                                                                                                                  |
| ------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `app/api/v1/`                                                       | Avalik OpenAI-ga ühilduv API: vestlus, lõpetamised, vastused, sõnumid, manustused, pildid, heli, videod, muusika, ümberpaigutamine, modereerimine, otsing, failid, partiid, ws, mudelid, …               |
| `app/api/v1beta/`                                                   | Kaksikute stiilis lõpp-punktid                                                                                                                                                                           |
| `app/api/` (muud kaustad)                                           | Haldus- ja administraatorite marsruudid: pakkujad, kombinatsioonid, seaded, võtmed, kasutus, logid, mcp, a2a, acp, mälu, oskused, evals, veebihaagid, tunnelid, pistikprogrammid, radar, tööriistad, ... |
| `app/api/tools/agent-bridge/`                                       | AgentBridge REST API — [AGENTBRIDGE.md](../frameworks/AGENTBRIDGE.md)                                                                                                                                    |
| `app/api/tools/traffic-inspector/`                                  | Liiklusinspektor REST API — vt [TRAFFIC_INSPECTOR.md](../frameworks/TRAFFIC_INSPECTOR.md)                                                                                                                |
| `app/(dashboard)/dashboard/`                                        | Üks kaust armatuurlaua jaotise kohta (pakkujad, kombinatsioonid, logid, kasutus, kulud, vahemälu, tihendamine, mälu, mänguväljak, otsingutööriistad, sätted, tööriistad jne)                             |
| `app/(dashboard)/home/`                                             | Avakuva ja selle vidinad                                                                                                                                                                                 |
| `app/docs/`                                                         | Dokumendivaatur, mis renderdab `source.config.ts` loetletud Fumadocsi jaotised                                                                                                                           |
| `app/layout.tsx`, `page.tsx`, `manifest.ts`, `globals.css`          | Juurpaigutus, juurkirje (ümbersuunamised), PWA manifest, globaalne CSS                                                                                                                                   |
| `app/error.tsx`, `global-error.tsx`, `not-found.tsx`, `loading.tsx` | Veapiirid ja tagasilöögid                                                                                                                                                                                |

API marsruudid järgivad `Route → CORS → Zod validation → optional auth → policy → handler`; vt [ARCHITECTURE.md](ARCHITECTURE.md) ja [API_REFERENCE.md](../reference/API_REFERENCE.md).

Radari ekraanid on vaikimisi nähtavad. Voo sünkroonimine algab pärast nõusoleku saamist ekraanilt Radar või Free Tiers. Vt [Radari aktiveerimine](../frameworks/RADAR.md#flag-radar_enabled-default-off).

### `src/lib/` — serveri raamatukogud

Umbes 90 alamkausta pluss umbes 90 tipptaseme moodulit. Peamised rühmad:

| Piirkond                      | Kaustad / failid                                                                                                    | Sügav sukeldumine                                                                                                                              |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Andmebaas                     | `db/` — domeenimoodulid, `migrations/`, `adapters/`, `repositories/`, `migrationRunner/`                            | [`src/lib/db/AGENTS.md`](../../src/lib/db/AGENTS.md), [DATABASE_GUIDE.md](../ops/DATABASE_GUIDE.md)                                            |
| Kasutus, kvoot ja kulu        | `usage/`, `quota/`, `spend/`                                                                                        | [QUOTA_SHARE.md](../routing/QUOTA_SHARE.md), [COST_TRACKING.md](../guides/COST_TRACKING.md)                                                    |
| Pakkujad ja mudelid           | `providers/`, `providerModels/`, `modelValidation/`, `catalog/`, `radar/`, `freeProxyProviders/`                    | [RADAR.md](../frameworks/RADAR.md), [MODEL-VALIDATION.md](../guides/MODEL-VALIDATION.md)                                                       |
| OAuth ja volikirjad           | `oauth/` (providers/, services/, utils/), `zed-oauth/`, `copilot/`, `cursor/`, `credentialHealth/`                  | `resolvePublicCred()` (operaatori dokument, ei esitata avalikult)                                                                              |
| Ohutus ja juhtimine           | `guardrails/`, `compliance/`, `pii/`, `security/`                                                                   | [GUARDRAILS.md](../security/GUARDRAILS.md), [COMPLIANCE.md](../security/COMPLIANCE.md)                                                         |
| Agendi omadused               | `a2a/`, `acp/`, `cloudAgent/`, `memory/`, `skills/`, `agentSkills/`                                                 | [AGENT_PROTOCOLS_GUIDE.md](../frameworks/AGENT_PROTOCOLS_GUIDE.md), [MEMORY.md](../frameworks/MEMORY.md), [SKILLS.md](../frameworks/SKILLS.md) |
| Pluginad ja teenused          | `plugins/`, `services/` (manustatud teenuse paigaldajad ja juhendaja)                                               | [PLUGINS.md](../frameworks/PLUGINS.md), [EMBEDDED-SERVICES.md](../frameworks/EMBEDDED-SERVICES.md)                                             |
| Marsruutimine ja vastupidavus | `combos/`, `routing/`, `resilience/`, `reasoningRouting/`, `promptCache/`                                           | [RESILIENCE_GUIDE.md](RESILIENCE_GUIDE.md)                                                                                                     |
| Puhverserverid ja võrgundus   | `proxyHealth/`, `proxySubscription/`, `proxyRelay/`, `proxyEvents/`, tunnelimoodulid                                | [PROXY_GUIDE.md](../ops/PROXY_GUIDE.md), [TUNNELS_GUIDE.md](../ops/TUNNELS_GUIDE.md)                                                           |
| Tööd ja ajakava               | `jobs/`, `jobRegistry/`, `warmupScheduler/`                                                                         |                                                                                                                                                |
| Vaadeldavus ja eksport        | `monitoring/`, `logExport/`, `webhooks/`, `audit/`, `events/`                                                       | [LOG-EXPORT.md](../frameworks/LOG-EXPORT.md), [WEBHOOKS.md](../frameworks/WEBHOOKS.md)                                                         |
| CLI ja IDE integratsioon      | `cliTools/`, `cli-helper/`, `vscode/`, `inspector/`, `versionManager/`                                              | [CLI-TOOLS.md](../reference/CLI-TOOLS.md), [VSCODE-COPILOT.md](../guides/VSCODE-COPILOT.md)                                                    |
| Konteksti allikad             | `localCorpus/`, `notion/`, `obsidian/`                                                                              | [LOCAL_CORPUS_CONTEXT.md](../frameworks/LOCAL_CORPUS_CONTEXT.md)                                                                               |
| Muud omadused                 | `evals/`, `playground/`, `gamification/`, `telegram/`, `conductor/`, `batches/`, `deploy/`, `transfer/`, `sync/`, … | [EVALS.md](../frameworks/EVALS.md), [PLAYGROUND_STUDIO.md](../frameworks/PLAYGROUND_STUDIO.md)                                                 |

Tipptasemel moodulid, mida tasub teada:

| Fail                                                           | Eesmärk                                                              |
| -------------------------------------------------------------- | -------------------------------------------------------------------- |
| `cacheLayer.ts`, `idempotencyLayer.ts`, `semanticCache.ts`     | Vastuste vahemällu salvestamine ja idempotentsus                     |
| `webhookDispatcher.ts`                                         | HMAC-allkirjaga veebihaagi kohaletoimetamine                         |
| `cloudflaredTunnel.ts`, `ngrokTunnel.ts`, `tailscaleTunnel.ts` | Tunneli haldajad                                                     |
| `tokenHealthCheck*.ts`, `tokenRefreshCircuit.ts`               | Taustmandaatide tervisekontroll ja värskendusahel                    |
| `streamingPiiTransform.ts`, `streamingCredentialTransform.ts`  | Voogesitusreaktsioonide puhastusvahendid                             |
| `gracefulShutdown.ts`, `serverLifecycle.ts`                    | Protsessi elutsükkel                                                 |
| `*.stub.ts`                                                    | Ehitise profiili tünnid on `next.config.mjs` asendatud varjunimedega |

### `src/lib/db/` — andmebaas

| Tee                   | Eesmärk                                                                                                                          |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `db/core.ts`          | `getDbInstance()` singleton (WAL ajakirjandus)                                                                                   |
| `db/migrations/`      | Nummerdatud idempotentsed `.sql` migratsioonid (kirjutamise ajal 291 faili; `check-migration-numbering.mjs` valvab nummerdamist) |
| `db/migrationRunner/` | Rändejooksja                                                                                                                     |
| `db/adapters/`        | SQLite draiveri adapterid (better-sqlite3, node:sqlite, bun:sqlite, sql.js)                                                      |
| `db/repositories/`    | SQLite hoidla rakendused (kombod, mänguväljaku eelseaded, marsruutimise konfiguratsioon)                                         |
| `db/<domain>.ts`      | Umbes 231 domeenimoodulit (pakkujad, kombod, apiKeys, seaded, kasutus jne) impordib — need alati otse                            |

### `src/domain/`, `src/server/`, `src/shared/`

| Tee                                                            | Eesmärk                                                                                                                                                  |
| -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `domain/policyEngine.ts`                                       | Poliitikamootor                                                                                                                                          |
| `domain/fallbackPolicy.ts`, `lockoutPolicy.ts`, `costRules.ts` | Varuotsused, sulgemispoliitika, kulureeglid                                                                                                              |
| `domain/quotaCache*.ts`, `quotaSnapshot*.ts`                   | Kvoodi vahemälu ja hetktõmmiste püsivus                                                                                                                  |
| `domain/assessment/`                                           | Mudeli hindamine (hindaja, kategoriseerija, enesetervendaja)                                                                                             |
| `server/authz/`                                                | Autoriseerimistoru ja marsruudi valvur (`routeGuard.ts`) — vt [AUTHZ_GUIDE.md](AUTHZ_GUIDE.md), [ROUTE_GUARD_TIERS.md](../security/ROUTE_GUARD_TIERS.md) |
| `server/origin/`, `server/cors/`                               | Public/MCP/WS päritolu eraldusvõime ja CORS — vt [CORS.md](../security/CORS.md)                                                                          |
| `server/ws/`                                                   | Reaalajas armatuurlaua WebSocket server                                                                                                                  |
| `shared/components/`                                           | Armatuurlaua komponendid ja adapterid üle `packages/ui-kit` — vt [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)                                                    |
| `shared/constants/`                                            | Pakkujate kataloog (`providers.ts`), marsruutimisstrateegiad, CLI tööriistad, ikoonikaart, ülesvoolu päise keelamise loend, ...                          |
| `shared/validation/`                                           | Zod skeemid ja valideerimisabilised                                                                                                                      |
| `shared/utils/`                                                | Kaitselüliti, API-võtme autentimine, toomise ajalõpud, funktsioonide lipud, …                                                                            |
| `shared/middleware/`, `network/`, `services/`, `hooks/`        | Vestluste sissepääsu vahevara, võrguabilised, klienditeenindused, React konksud                                                                          |

---

## `open-sse/` — voogesitusmootori tööala

npm tööruum `@omniroute/open-sse` (umbes 2390 jälgitavat faili). See töötleb taotlusi ja täidab teenusepakkuja. Ülevaade: [OPEN_SSE_ARCHITECTURE.md](../frameworks/OPEN_SSE_ARCHITECTURE.md).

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

| Tee                                                                                            | Eesmärk                                                                                                                                                           |
| ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `combo.ts` + `combo/`                                                                          | Kombineeritud marsruutimise strateegiad — vt [AUTO-COMBO.md](../routing/AUTO-COMBO.md)                                                                            |
| `autoCombo/`                                                                                   | Auto-Combo punktiarvestus ja režiimipaketid                                                                                                                       |
| `accountFallback.ts` + `accountFallback/`                                                      | Ühenduse jahtumine ja mudeli lukustus — vt [RESILIENCE_GUIDE.md](RESILIENCE_GUIDE.md)                                                                             |
| `rateLimitManager.ts` + `rateLimitManager/`                                                    | Piirmäära jälgimine ja päise sõelumine                                                                                                                            |
| `compression/`                                                                                 | Kompressioonmootorid (`engines/`), reeglikomplektid (`rules/`), `eval/`, `harness/`, `riskGate/` — vt [COMPRESSION_GUIDE.md](../compression/COMPRESSION_GUIDE.md) |
| `tokenRefresh/`, `usage/`, `cache/`, `admission/`, `sessionPool/`, `codexAccount/`, `routing/` | Tokeni värskendamine, kasutusarvestus, vahemällu salvestamine, sissepääsuteed, seansikogumid, Codex kontod, marsruutimisabilised                                  |
| `__tests__/`                                                                                   | Ühisasukohaga Vitest sviidid (kogutud Vitest konfiguratsioonidega)                                                                                                |
| `AGENTS.md`                                                                                    | Agendi juhend selle kausta jaoks                                                                                                                                  |

Muster: suur moodul `X.ts` kausta `X/` kõrval tähendab, et moodul on jagatud väiksemateks failideks (`handlers/chatCore.ts` + `handlers/chatCore/`, `services/combo.ts` + `services/combo/`).

### `open-sse/mcp-server/`

| Tee                   | Eesmärk                                                                                    |
| --------------------- | ------------------------------------------------------------------------------------------ |
| `server.ts`           | MCP serveri elutsükkel                                                                     |
| `httpTransport.ts`    | Voogesitavad HTTP ja SSE transpordid                                                       |
| `scopeEnforcement.ts` | Tööriista ulatuse kontrollid                                                               |
| `audit.ts`            | Tööriistakõne auditi logimine                                                              |
| `schemas/`            | Tööriistade määratlused ja ulatused                                                        |
| `tools/`              | Tööriistade rakendused (mälu, oskused, tihendamine jne)                                    |
| `toolSearch/`         | Tööriistaotsing                                                                            |
| `README.md`           | Sisearhitektuuri märkmed; täielik kataloog on [MCP-SERVER.md](../frameworks/MCP-SERVER.md) |

---

## `packages/` — npm tööruumid

| Tee                      | Eesmärk                                                                                                                                                                                                                                                                                                                           |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/ui-kit/`       | `@omniroute/ui-kit`: Keak CI UI komplekti tarnitud hetktõmmis, mida kasutatakse allikana. `UPSTREAM.md` kinnitab ülesvoolu kinnitamise, `PATCHES.md` loetleb kohalikud paigad. `src/` sünkroonib ainult `scripts/dev/sync-ui-kit.sh` ja seda valvab `npm run check:ui-kit-snapshot`. Vaadake [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) |
| `packages/browser-pool/` | `@omniroute/browser-pool`: brauseri basseini liidesed ja teostus (`packages/browser-pool/src/index.ts`, `packages/browser-pool/src/interfaces.ts`). Loetletud `workspaces`; lüüsi kasutatav käitusaja brauseri bassein asub `open-sse/services/`                                                                                  |

## `@omniroute/` — eraldi avaldatud paketid

Need ei ole npm tööruumid. Igal neist on oma `package.json` ja lukustusfail; kaust tarnitakse `omniroute` tarballis (`files: ["@omniroute/"]`).

| Tee                              | Eesmärk                                                                                                                                |
| -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `@omniroute/opencode-plugin/`    | OpenCode plugin (mudeli avastamine, `/connect` auth); kasutab `omniroute setup-opencode` — vt [OPENCODE.md](../frameworks/OPENCODE.md) |
| `@omniroute/opencode-plugin-v2/` | OpenCode plugin v2 jaoks Promise API — vt [OPENCODE-V2-PLUGIN.md](../guides/OPENCODE-V2-PLUGIN.md)                                     |
| `@omniroute/opencode-provider/`  | Staatiline konfiguratsioonigeneraator; märgitud aegunud `package.json` `opencode-plugin` kasuks                                        |

---

## `bin/` — CLI ja ops skriptid

| Tee                                                                         | Eesmärk                                                                                           |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `omniroute.mjs`                                                             | Peamine CLI sisestus (`omniroute serve`, `setup`, `doctor`, `providers`, `combo`, …)              |
| `reset-password.mjs`                                                        | `omniroute-reset-password` kahend                                                                 |
| `mcp-server.mjs`                                                            | MCP stdio sisenemispunkt                                                                          |
| `antigravity-bridge.mjs`, `chatgpt-web-codex-mcp.mjs`                       | Abisild / MCP sisenemispunktid                                                                    |
| `aliasResolver.mjs`, `aliasResolverHook.mjs`                                | ESM lahendamiskonks, mis kaardistab tsconfigi tee varjunimed globaalsete installide jaoks         |
| `nodeRuntimeSupport.mjs`                                                    | Toetatud Node.js versioonikontroll                                                                |
| `snapshot-data.sh`, `restore-data.sh`, `restore-policies.sh`, `rollback.sh` | Isehosti intsidentide taastamise skriptid (jaga `_ops-common.sh`)                                 |
| `cold-start-bench.sh`                                                       | Külmkäivituse etalon — vt [PERF_BASELINE.md](../ops/PERF_BASELINE.md)                             |
| `cli/commands/`                                                             | Üks moodul CLI käsu kohta (umbes 100, sealhulgas `setup-*` -integratsioonid)                      |
| `cli/api-commands/`                                                         | `docs/openapi.yaml` genereeris — `npm run build:cli-api` muuda                                    |
| `cli/locales/`                                                              | CLI sõnumikataloogid (67 asukohta)                                                                |
| `cli/tui/`, `cli/tui-components/`                                           | Terminal UI                                                                                       |
| `cli/tray/`                                                                 | Süsteemi salv ja automaatkäivitus (Windows PowerShell taustaprogramm, macOS/Linux-s systray)      |
| `cli/runtime/`                                                              | Algne käitusaegne eraldusvõime (`sqliteRuntime.mjs`, `magicBytes.mjs`), protsessi juhendaja       |
| `cli/*.mjs`                                                                 | Jagatud abilised (args, API klient, andmekataloog, krüpteerimine, pakkuja pood, seadete pood jne) |
| `cli/README.md`, `cli/CONVENTIONS.md`                                       | CLI sisemised osad ja kokkulepped                                                                 |

Vt [CLI-TOOLS.md](../reference/CLI-TOOLS.md) ja [CLI-COMPANION.md](../guides/CLI-COMPANION.md).

## `electron/` — töölauarakendus

| Tee                                                        | Eesmärk                                                                 |
| ---------------------------------------------------------- | ----------------------------------------------------------------------- |
| `main.js`                                                  | Electron põhiprotsess (aken, sisseehitatud server, salv, värskendused)  |
| `preload.js`                                               | IPC sild renderdajale avatud                                            |
| `lib/`                                                     | Akna elutsükkel, serveri valmidus, tervisevalve, kaugserveri eelistused |
| `remoteServerPrompt*.js`, `assets/remoteServerPrompt.html` | Kaugserveri viipade aken                                                |
| `processTree.js`, `sqlite-inspection.js`                   | Lapsprotsesside puhastamise ja SQLite kontrolli abilised                |
| `package.json` / `package-lock.json`                       | elektronide koostaja konfiguratsiooni ja Electron sõltuvused            |
| `assets/`                                                  | Rakenduste ja salve ikoonid (`.ico`, `.icns`, `.png`)                   |
| `README.md`                                                | Sisemised märkmed — vt [ELECTRON_GUIDE.md](../guides/ELECTRON_GUIDE.md) |

## `public/` — staatilised varad

| Tee                                         | Eesmärk                                                                                                         |
| ------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `providers/`                                | Pakkuja logod laaditi ID-ga (`/providers/<id>.svg`); päritolu `config/quality/provider-assets-provenance.jsonl` |
| `favicon.*`, `apple-touch-icon.*`, `icon-*` | Brauseri ja PWA ikoonid                                                                                         |
| `sw.js`                                     | Teenindustöötaja — vt [PWA_GUIDE.md](../guides/PWA_GUIDE.md)                                                    |
| `openapi.yaml`                              | `npm run gen:public-openapi` loodud `docs/openapi.yaml` koopia                                                  |
| `images/`, `sponsors/`, `deyin.svg`         | Tier-flow diagrammid, sponsori bänner, README kunstiteos                                                        |

## `skills/` — agendi oskused

46 oskust, igaühes üks kaust `SKILL.md` (`cli-*`, `omni-*`, `config-codex-cli`, `ponytail`), pluss `skills/README.md`. `src/lib/agentSkills/catalog.ts` loeb neid käitusajal ja paljastab need `/api/agent-skills`, MCP ja A2A kaudu. Enamiku manifestidest genereerib `src/lib/agentSkills/generator.ts` (`scripts/skills/generate-agent-skills.mjs`; `npm run check:agent-skills-sync` kontrollib triivi). Vaadake [AGENT-SKILLS.md](../frameworks/AGENT-SKILLS.md).

---

## `scripts/` — ehitus, väravad ja tööriistad

Umbes 435 jälgitud faili. Uued skriptid lähevad ühte `AGENTS.md` lubatud alamkaustadest; ühekordne kood läheb `scripts/ad-hoc/` sse.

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

Sageli kasutatavad sisenemispunktid:

| Skript                                                              | Eesmärk                                                                                   |
| ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `dev/run-next.mjs`                                                  | `npm run dev` / `npm start` jooksja                                                       |
| `build/build-next-isolated.mjs`                                     | Ehitab Next.js pärast algse sõltuvuse kontrolli `npm run build` ja `npm run build:fast`   |
| `build/colocate-standalone.mjs`                                     | Pakub eraldiseisvad töötajad pärast seda, kui Next.js õnnestub `npm run build`            |
| `build/prepublish.ts`                                               | `npm run build:cli`: paneb kokku npm `dist/`                                              |
| `build/postinstall.mjs`                                             | npm `postinstall` konks                                                                   |
| `build/publicOpenApi.mjs`                                           | `npm run gen:public-openapi`                                                              |
| `docs/gen-provider-reference.ts`                                    | `npm run gen:provider-reference` (regenereerib PROVIDER_REFERENCE.md)                     |
| `docs/gen-openapi-module.mjs`                                       | `npm run build:docs` (genereerib `src/app/docs/lib/openapi.generated.ts`)                 |
| `i18n/run-translation.mjs`                                          | `npm run i18n:run` (dokumendi peeglid)                                                    |
| `i18n/generate-route-namespaces.mjs`                                | `npm run gen:i18n-routes`                                                                 |
| `release/aggregate-changelog.mjs`                                   | Voldib `changelog.d/` killud `CHANGELOG.md`                                               |
| `check/check-fabricated-docs.mjs`                                   | `npm run check:fabricated-docs` (dokumendi täpsusvärav)                                   |
| `check/check-tracked-artifacts.mjs`                                 | `npm run check:tracked-artifacts` (blokeerib jälgitavad juur `_*` teed)                   |
| `quality/check-quality-ratchet.mjs`                                 | `npm run quality:ratchet` (meetriline põrkmehhanism `config/quality/` vastu)              |
| `dev/run-playwright-tests.mjs`                                      | `npm run test:e2e`                                                                        |
| `dev/run-protocol-clients-tests.mjs`, `dev/run-ecosystem-tests.mjs` | `npm run test:protocols:e2e`, `npm run test:ecosystem`                                    |
| `dev/new-worktree.sh`                                               | Loob isoleeritud arendustööpuu — vt [WORKTREE_ISOLATION.md](../ops/WORKTREE_ISOLATION.md) |
| `dev/sync-ui-kit.sh`                                                | Sünkroonib `packages/ui-kit/src` kinnitatud ülesvoolu kinnitusega                         |

Värava inventar ja eeskirjad: [QUALITY_GATES.md](QUALITY_GATES.md).

## `config/` — versiooniga konfiguratsioon ja värava olek

| Tee                                      | Eesmärk                                                                                                                  |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `i18n.json` / `i18n-schema.json`         | Toetatud lokaadid (lokaatide arvu allikas) ja nende skeem                                                                |
| `payloadRules.json`                      | Ülesvoolu kasuliku koormuse reeglid (`open-sse/services/payloadRules.ts`)                                                |
| `cli-tools-manifest.json`                | Integreeritavate CLI tööriistade manifest (`bin/cli/cli-manifest.mjs`)                                                   |
| `alibaba-free-tier-allowlist.json`       | Alibaba vabataseme mudelite lubatud loend                                                                                |
| `ci/toolchain.json`                      | CI tööriistaketi versioonid                                                                                              |
| `quality/quality-baseline.json`          | Mitmemeetriline põrkmehhanismi baasjoon (katvus, hoiatused, dubleerimine jne)                                            |
| `quality/*-baseline.json`                | Üksikute väravate külmutatud lähtejooned (keerukus, dubleerimine, faili suurus, tüübikontrolli lõigud, testtuvastus jne) |
| `quality/*-allowlist.json`               | Väravate lubade loendid (sõltuvused, litsentsid, AI omistamine, unustatud õdede testid jne)                              |
| `quality/eslint-suppressions.json`       | `npm run lint` rakendas külmutatud ESLint -supressioonid                                                                 |
| `quality/gate-manifest.json`             | Värava manifesti kontrollis `scripts/quality/gate-manifest.mjs`                                                          |
| `quality/vitest-exclusions.json`         | `vitest.quarantine.config.ts` karantiinivaru                                                                             |
| `quality/release-acceptance.schema.json` | Väljalaske-vastuvõtmise tõendite skeem — vt [QUALITY_EVIDENCE_CONTRACT.md](QUALITY_EVIDENCE_CONTRACT.md)                 |
| `release/`                               | Muudatuste logi kooskõlastused ja wreq-js-i loomulik manifest, litsentside loend ja teatised                             |

## `changelog.d/` — muutuste logi fragmendid

PR lisab `CHANGELOG.md` redigeerimise asemel ühe fragmendi: `features/`, `fixes/` või `maintenance/`, nimega `<PR-number>-<slug>.md`. Vabastamise ajal voldib `scripts/release/aggregate-changelog.mjs` need `CHANGELOG.md` ja kustutab; `npm run check:changelog-integrity` kinnitab need. Üksikasjad `changelog.d/README.md`.

---

## `docs/` — avalik dokumentatsioon

`source.config.ts` loetletud jaotised kompileeritakse `/docs` saidile (välja arvatud mõned ainult operaatorile mõeldud turbelehed); `docs/meta.json` määrab külgriba järjekorra. Alustage [README.md](../README.md).

| Tee                | Sisu                                                                                                                                                    |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `getting-started/` | Kiirstart, isehostja, pakkujad, tasuta tasemed, automaatse kombineerimise ja veebiküpsiste juhendid                                                     |
| `guides/`          | Operaatori ja arendaja juhendid: seadistamine, Docker, Electron, PWA, Termux, CLIs, i18n, tõrkeotsing, kasutusjuhend                                    |
| `architecture/`    | Arhitektuur, koodibaasi viited, modifikatsiooniretseptid, autentsus, vastupidavus, kvaliteediväravad, disainisüsteem, see kaart                         |
| `reference/`       | API viide, keskkonnamuutujad, funktsioonide lipud, CLI tööriistad, tasuta tasemed, loodud pakkuja viide, eemaldatud pakkujad                            |
| `frameworks/`      | MCP, A2A, ACP, oskused, mälu, pistikprogrammid, pilvagendid, veebihaagid, evals, logide eksport, radar, mänguväljak, …                                  |
| `routing/`         | Automaatkombinatsioon, replay/routing arutluskäik, kvoodijaotus, märkimisredel, range nullkulu, …                                                       |
| `security/`        | Piirded, vigade desinfitseerimine, CORS, SSO, väljapääsupoliitika, marsruudi valve tasemed, tarneahel, ...                                              |
| `compression/`     | Tihendusjuhend, mootorid, RTK, reeglivorming, keelepaketid, konteksti redigeerimine                                                                     |
| `ops/`             | Väljalaskevoog, hargnemine, liitmisrong, juurutamine (VM, Fly.io, Kubernetes), andmebaas, puhverserverid, tööpuud, kõvade reeglite üksikasjad           |
| `providers/`       | Pakkujapõhised juhendid (Claude Code, ChatGPT Web, Cursor, GitHub Copilot, …)                                                                           |
| `comparison/`      | OmniRoute võrreldes alternatiividega                                                                                                                    |
| `integrations/`    | Integratsioonimärkmed (fal.ai native, MarkItDown MCP); pole `/docs`-ks kompileeritud                                                                    |
| `openapi.yaml`     | OpenAPI allikas; toidab `src/app/docs/lib/openapi.generated.ts`, `public/openapi.yaml` ja `bin/cli/api-commands/`                                       |
| `diagrams/`        | Merineitsi allikad (`.mmd`), renderdatud SVGs (`exported/`) ja README SVGs alates `scripts/docs/gen-readme-*`                                           |
| `assets/`          | Keelelipp SVGs ja muud README varad                                                                                                                     |
| `screenshots/`     | README ja juhendite kasutatud ekraanipildid                                                                                                             |
| `i18n/`            | Tõlgitud peeglid: üks kaust lokaadi kohta (66) koos juurdokumentide ja `docs/` alamhulgaga; tootja `npm run i18n:run` — vt [I18N.md](../guides/I18N.md) |
| tipptasemel `*.md` | `README.md` (doc index), `DEVELOPER-ENVIRONMENT.md` ja mõned eraldiseisvad märkmed                                                                      |

Peamised sisenemispunktid: [ARCHITECTURE.md](ARCHITECTURE.md), [CODEBASE_DOCUMENTATION.md](CODEBASE_DOCUMENTATION.md), [MODIFICATION_SCENARIOS.md](MODIFICATION_SCENARIOS.md), [ENVIRONMENT.md](../reference/ENVIRONMENT.md), [PROVIDER_REFERENCE.md](../reference/PROVIDER_REFERENCE.md) (genereeritud `npm run gen:provider-reference`).

---

## `tests/` — testikomplektid

Umbes 9670 jälgitavat faili. Testfailid kuuluvad siia, mitte projekti juure. Erandid: `src/` ja `open-sse/` asuvad `__tests__/` kaustad, mida Vitest -konfiguratsioonid koguvad.

| Tee                                                    | Sisu                                                                                                                                                                         | Jooksja                                                                                 |
| ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `tests/unit/`                                          | Ühikutestid (üle 9000 faili): paljud tipptasemel, lisaks domeenikaustad (`ui/`, `compression/`, `build/`, `guardrails/`, `db/`, `cli/`, `api/`, `dashboard/`, `combo/`, ...) | Sõlme testijooksja (`npm run test:unit`); `*.tsx` `test:vitest:ui` kaudu                |
| `tests/unit/serial/`                                   | CPU-tundlikud testid jooksevad samaaegsusega 1                                                                                                                               | `npm run test:unit:serial`                                                              |
| `tests/unit/autoCombo/`, `tests/unit/api/**/*.spec.ts` | Vitest sviidid ühikupuu sees                                                                                                                                                 | `npm run test:vitest`                                                                   |
| `tests/integration/`                                   | Mitme mooduli ja DB integratsiooni testid; `combo-matrix/`, `combo-live/`, `services/`                                                                                       | `npm run test:integration`, `test:combo:matrix`, `test:combo:live`, `test:services:int` |
| `tests/e2e/`                                           | Playwright `*.spec.ts` + live sviidid `ecosystem.test.ts`, `protocol-clients.test.ts`                                                                                        | `npm run test:e2e`, `test:ecosystem`, `test:protocols:e2e`                              |
| `tests/boundary/`                                      | `*.live.test.ts` töötava eksemplari vastu                                                                                                                                    | `npm run test:boundary:live`                                                            |
| `tests/homolog/`                                       | Homologeerimiskomplektid (`api/`, `ui/` oma Playwright -konfiguratsiooniga)                                                                                                  | `npm run homolog` — vt [HOMOLOGATION.md](../ops/HOMOLOGATION.md)                        |
| `tests/load/`                                          | Laadi ja leotage skriptid (k6)                                                                                                                                               | Öine vastupidavuse töövoog                                                              |
| `tests/_setup/`                                        | `--import` / seadistusfailid (isoleeritud andmekataloog, väljapääsukaitse, Vitest UI polütäited)                                                                             | Laaditud jooksjate poolt                                                                |
| `tests/_helpers/`, `tests/helpers/`                    | Jagatud testiabilised (kuldsed hetktõmmised, haldusseanss jne)                                                                                                               | Imporditud testidega                                                                    |
| `tests/fixtures/`                                      | Armatuuriandmed ja lapseprotsesside kinnitused                                                                                                                               | Imporditud testidega                                                                    |
| `tests/snapshots/`                                     | Kuldsed failid `tests/helpers/goldenSnapshot.ts` jaoks                                                                                                                       | Imporditud testidega                                                                    |
| `tests/manual/`                                        | `.http` failid käsitsi REST kõnede jaoks                                                                                                                                     | Käsiraamat                                                                              |
| `tests/security/`                                      | Turvakesta skriptid                                                                                                                                                          | Käsitsi/ühikkatseseadmed                                                                |
| `tests/types/`                                         | Tüübi tasemel lepingute kinnitused                                                                                                                                           | —                                                                                       |

Täismaatriks: `CONTRIBUTING.md` → "Running Tests" ja [COVERAGE_PLAN.md](../ops/COVERAGE_PLAN.md).

---

## `deploy/` — Kubernetes

| Tee                                                | Eesmärk                                                                                                                    |
| -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `deploy/helm/omniroute/`                           | Helmi diagramm (`Chart.yaml`, `values.yaml`, juurutamise mallid, teenus, sisenemine, PVC, salajane, konfiguratsioonikaart) |
| `deploy/kubernetes/base/`                          | Kustomize'i baas (nimeruum, juurutamine, teenus, PVC, konfiguratsioonikaart, võrgupoliitika, `secret.example.yaml`)        |
| `deploy/kubernetes/overlays/k3s/`, `overlays/k8s/` | Klastrispetsiifilised ülekatted (salvestusklass, ressursid, proovid)                                                       |
| `deploy/kubernetes/components/`                    | Valige ingress-nginx või Traefik, millest igaühel on oma NetworkPolicy lubamise reegel                                     |

Vaadake [KUBERNETES_DEPLOYMENT_GUIDE.md](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).

## `docker/` — abipildid

| Tee                                 | Eesmärk                                                                                                                  |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `docker/chatgpt-web-codex-browser/` | Headless browser image with a CDP proxy for the ChatGPT Web executor — see [CHATGPT_WEB.md](../providers/CHATGPT_WEB.md) |
| `docker/devin-bridge/`              | Devin silla pilt, faili koostamine, pilkamised ja võrguvalve                                                             |
| `docker/vnc-browser/`               | Chromium koos VNC interaktiivsete brauseri seansside jaoks                                                               |

Põhikujutis on juur `Dockerfile`; vaata [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md).

## `contrib/` — kogukonna retseptid (ametlikult ei toetata)

| Tee                     | Eesmärk                                                                                                                                      |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `contrib/podman/`       | Podmani quadletid (konteiner, maht, võrk, Redis)                                                                                             |
| `contrib/vps/`          | VPS `compose.yaml` + `.env.example`                                                                                                          |
| `contrib/windows/`      | `.bat` kanderaketid Windows kassast jooksmiseks                                                                                              |
| `contrib/session-sync/` | README kolmanda osapoole seansi sünkroonimise brauseri laienduse jaoks — vt [SESSION-SYNC-EXTENSION.md](../guides/SESSION-SYNC-EXTENSION.md) |

## `examples/`

| Tee                             | Eesmärk                                                                 |
| ------------------------------- | ----------------------------------------------------------------------- |
| `examples/omniroute-cmd-hello/` | Minimaalne käsuplugin — vt [PLUGINS.md](../frameworks/PLUGINS.md)       |
| `examples/plugins/`             | Näidispluginad: langfuse, request-logger, theme-manager, welcome-banner |
| `examples/quickstart/`          | Kliendilõigud: curl, Node.js (axios), PHP, Python                       |

---

## `.github/` — GitHub integratsioon

| Tee                                                          | Eesmärk                                                                                                                                                                                                                                                                         |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `.github/workflows/`                                         | CI (`ci.yml`, `quality.yml`, `build.yml`), turvakontrollid (`codeql.yml`, `semgrep.yml`, `scorecard.yml`, `dast-smoke.yml`), ajastatud `nightly-*.yml` komplektid, avaldamine (`npm-publish.yml`, `docker-publish.yml`, `electron-release.yml`), väljalaske ja hoolduse töövood |
| `.github/actions/npm-ci-retry/`                              | Komposiittoiming: `npm ci` vahemäluga ja proovi uuesti                                                                                                                                                                                                                          |
| `.github/actions/prepare-unit-storage/`                      | Komposiittoiming: vabastab jooksja kettaruumi, seejärel installib sõltuvused                                                                                                                                                                                                    |
| `.github/ISSUE_TEMPLATE/`                                    | Vea-, funktsiooni- ja testikatte probleemide vormid                                                                                                                                                                                                                             |
| `.github/pull_request_template.md`, `PULL_REQUEST_TEMPLATE/` | Vaikimisi PR mall pluss bugfix/feature variandid                                                                                                                                                                                                                                |
| `.github/CODEOWNERS`, `FUNDING.yml`, `dependabot.yml`        | Koodiomanikud, sponsorlingid, sõltuvuste värskendused                                                                                                                                                                                                                           |
| `.github/labels.yml`                                         | `npm run labels:sync` rakendatud siltide määratlused                                                                                                                                                                                                                            |
| `.github/copilot-instructions.md`                            | GitHub Copilot juhised (agendi-juhiste pind)                                                                                                                                                                                                                                    |

CI töökaart: [QUALITY_GATES.md](QUALITY_GATES.md).

## `.husky/` — git konksud

| Fail         | Eesmärk                                                                                                                                                                                              |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pre-commit` | Giti identiteedikontroll, lint-stage, värava manifest, dokumentide sünkroonimine, mis tahes eelarvega, tüübiskaalaga põrkmehhanism, jälgitavad artefaktid ja kasutajaliidese hetktõmmiste kontrollid |
| `commit-msg` | `scripts/check/check-ai-attribution.mjs` kinnitusteate kohta                                                                                                                                         |
| `pre-push`   | Tahtlikult kerge: PATH/npm mõistuse kontroll, mis väljub 0-st                                                                                                                                        |

`.husky/_/` konksu käitusaeg genereeritakse installimisel ja seda ei jälgita.

---

## Navigeerimisnõuanded

- **Uus kaastööline?** `CONTRIBUTING.md` → `AGENTS.md` → [ARCHITECTURE.md](ARCHITECTURE.md) → [CODEBASE_DOCUMENTATION.md](CODEBASE_DOCUMENTATION.md).
- **Millegi ühise muutmine** (pakkuja, marsruut, DB moodul, MCP tööriist, A2A oskus)? Jälgi [MODIFICATION_SCENARIOS.md](MODIFICATION_SCENARIOS.md).
- **Kas lisada teenusepakkuja?** Esmalt kontrollige [REMOVED_PROVIDERS.md](../reference/REMOVED_PROVIDERS.md) ja seejärel ristkontrollige [PROVIDER_REFERENCE.md](../reference/PROVIDER_REFERENCE.md).
- **Kas jooksete kohapeal?** [SETUP_GUIDE.md](../guides/SETUP_GUIDE.md).
- **Kas kasutusele võtta?** [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md), [SELF_HOST_GUIDE.md](../getting-started/SELF_HOST_GUIDE.md), [VM_DEPLOYMENT_GUIDE.md](../ops/VM_DEPLOYMENT_GUIDE.md), [FLY_IO_DEPLOYMENT_GUIDE.md](../ops/FLY_IO_DEPLOYMENT_GUIDE.md), [KUBERNETES_DEPLOYMENT_GUIDE.md](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).
- **Vabastab?** [RELEASE_CHECKLIST.md](../ops/RELEASE_CHECKLIST.md).
- **Kvaliteetne värav ebaõnnestus?** [QUALITY_GATES.md](QUALITY_GATES.md) ja [QUALITY_GATE_PLAYBOOK.md](../ops/QUALITY_GATE_PLAYBOOK.md).

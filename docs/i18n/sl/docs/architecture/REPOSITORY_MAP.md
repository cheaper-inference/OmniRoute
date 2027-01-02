# Repository Map (Slovenščina)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/REPOSITORY_MAP.md) · 🇪🇹 [am](../../../am/docs/architecture/REPOSITORY_MAP.md) · 🇸🇦 [ar](../../../ar/docs/architecture/REPOSITORY_MAP.md) · 🇦🇿 [az](../../../az/docs/architecture/REPOSITORY_MAP.md) · 🇧🇬 [bg](../../../bg/docs/architecture/REPOSITORY_MAP.md) · 🇧🇩 [bn](../../../bn/docs/architecture/REPOSITORY_MAP.md) · 🇧🇦 [bs](../../../bs/docs/architecture/REPOSITORY_MAP.md) · 🇨🇿 [cs](../../../cs/docs/architecture/REPOSITORY_MAP.md) · 🇩🇰 [da](../../../da/docs/architecture/REPOSITORY_MAP.md) · 🇩🇪 [de](../../../de/docs/architecture/REPOSITORY_MAP.md) · 🇬🇷 [el](../../../el/docs/architecture/REPOSITORY_MAP.md) · 🇪🇸 [es](../../../es/docs/architecture/REPOSITORY_MAP.md) · 🇪🇪 [et](../../../et/docs/architecture/REPOSITORY_MAP.md) · 🇮🇷 [fa](../../../fa/docs/architecture/REPOSITORY_MAP.md) · 🇫🇮 [fi](../../../fi/docs/architecture/REPOSITORY_MAP.md) · 🇫🇷 [fr](../../../fr/docs/architecture/REPOSITORY_MAP.md) · 🇮🇪 [ga](../../../ga/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [gu](../../../gu/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [ha](../../../ha/docs/architecture/REPOSITORY_MAP.md) · 🇮🇱 [he](../../../he/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [hi](../../../hi/docs/architecture/REPOSITORY_MAP.md) · 🇭🇷 [hr](../../../hr/docs/architecture/REPOSITORY_MAP.md) · 🇭🇺 [hu](../../../hu/docs/architecture/REPOSITORY_MAP.md) · 🇦🇲 [hy](../../../hy/docs/architecture/REPOSITORY_MAP.md) · 🇮🇩 [id](../../../id/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [ig](../../../ig/docs/architecture/REPOSITORY_MAP.md) · 🇮🇹 [it](../../../it/docs/architecture/REPOSITORY_MAP.md) · 🇯🇵 [ja](../../../ja/docs/architecture/REPOSITORY_MAP.md) · 🇬🇪 [ka](../../../ka/docs/architecture/REPOSITORY_MAP.md) · 🇰🇭 [km](../../../km/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [kn](../../../kn/docs/architecture/REPOSITORY_MAP.md) · 🇰🇷 [ko](../../../ko/docs/architecture/REPOSITORY_MAP.md) · 🇱🇹 [lt](../../../lt/docs/architecture/REPOSITORY_MAP.md) · 🇱🇻 [lv](../../../lv/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [ml](../../../ml/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [mr](../../../mr/docs/architecture/REPOSITORY_MAP.md) · 🇲🇾 [ms](../../../ms/docs/architecture/REPOSITORY_MAP.md) · 🇲🇹 [mt](../../../mt/docs/architecture/REPOSITORY_MAP.md) · 🇲🇲 [my](../../../my/docs/architecture/REPOSITORY_MAP.md) · 🇳🇵 [ne](../../../ne/docs/architecture/REPOSITORY_MAP.md) · 🇳🇱 [nl](../../../nl/docs/architecture/REPOSITORY_MAP.md) · 🇳🇴 [no](../../../no/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [or](../../../or/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [pa](../../../pa/docs/architecture/REPOSITORY_MAP.md) · 🇵🇭 [phi](../../../phi/docs/architecture/REPOSITORY_MAP.md) · 🇵🇱 [pl](../../../pl/docs/architecture/REPOSITORY_MAP.md) · 🇵🇹 [pt](../../../pt/docs/architecture/REPOSITORY_MAP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/REPOSITORY_MAP.md) · 🇷🇴 [ro](../../../ro/docs/architecture/REPOSITORY_MAP.md) · 🇷🇺 [ru](../../../ru/docs/architecture/REPOSITORY_MAP.md) · 🇱🇰 [si](../../../si/docs/architecture/REPOSITORY_MAP.md) · 🇸🇰 [sk](../../../sk/docs/architecture/REPOSITORY_MAP.md) · 🇷🇸 [sr](../../../sr/docs/architecture/REPOSITORY_MAP.md) · 🇸🇪 [sv](../../../sv/docs/architecture/REPOSITORY_MAP.md) · 🇰🇪 [sw](../../../sw/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [ta](../../../ta/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [te](../../../te/docs/architecture/REPOSITORY_MAP.md) · 🇹🇭 [th](../../../th/docs/architecture/REPOSITORY_MAP.md) · 🇹🇷 [tr](../../../tr/docs/architecture/REPOSITORY_MAP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/REPOSITORY_MAP.md) · 🇵🇰 [ur](../../../ur/docs/architecture/REPOSITORY_MAP.md) · 🇺🇿 [uz](../../../uz/docs/architecture/REPOSITORY_MAP.md) · 🇻🇳 [vi](../../../vi/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [yo](../../../yo/docs/architecture/REPOSITORY_MAP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/REPOSITORY_MAP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/REPOSITORY_MAP.md)

---

> **Kaj živi kje: vsak sledeni imenik najvišje ravni in korenska datoteka z namenom ene vrstice.**
>
> Uporabite ta zemljevid, da se poiščete po zbirki kode, nato sledite povezavam do namenskih dokumentov. Število datotek prihaja iz `git ls-files` in se spreminja s skoraj vsako izdajo. Obravnavajte jih kot redove velikosti.

## Drevo najvišje ravni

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

Lokalne, ustvarjene ali zasebne poti (vse prezrte, nikoli potrjene, niso dodatno opisane):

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

## Korenske datoteke

Vse sledene datoteke v korenu skladišča (`git ls-files | grep -v /`), razvrščene po funkcijah.

### Projektna dokumentacija

| Datoteka                 | Namen                                                                           |
| ------------------------ | ------------------------------------------------------------------------------- |
| `README.md`              | Ciljna stran: pregled funkcij, hiter začetek, načini namestitve                 |
| `CHANGELOG.md`           | Dnevnik sprememb za vsako izdajo (fragmenti iz `changelog.d/` so zloženi tukaj) |
| `ROADMAP.md`             | Javni načrt                                                                     |
| `LICENSE`                | licenca MIT                                                                     |
| `THIRD_PARTY_NOTICES.md` | Obvestila o priloženi kodi tretjih oseb (na primer vezave wreq-js)              |
| `CONTRIBUTING.md`        | Vodnik za prispevke: nastavitev, običajne objave, testna matrika, tok PR        |
| `SECURITY.md`            | Politika poročanja o ranljivosti                                                |
| `CODE_OF_CONDUCT.md`     | pričakovanja vedenja skupnosti                                                  |
| `llm.txt`                | Povzetek projekta z navadnim besedilom za pajke in pomočnike LLM                |

### Navodila za pomočnika AI

| Datoteka    | Namen                                                                                    |
| ----------- | ---------------------------------------------------------------------------------------- |
| `AGENTS.md` | En sam vir resnice za vsakega pomočnika AI : konvencije, vrata kakovosti, stroga pravila |
| `CLAUDE.md` | Claude Code– specifične delte; uvozi `AGENTS.md`                                         |
| `GEMINI.md` | Delte, značilne za Gemini; kaže nazaj na `AGENTS.md`                                     |

Poleg kode, ki jo opisujejo, obstajajo tudi ugnezdeni vodniki: `open-sse/services/AGENTS.md` in `src/lib/db/AGENTS.md`.

### Manifesti paketov in veriga orodij Node

| Datoteka                   | Namen                                                                                           |
| -------------------------- | ----------------------------------------------------------------------------------------------- |
| `package.json`             | npm manifest: skripti, odvisnosti, `engines`, `workspaces`, objavljeno `files`                  |
| `package-lock.json`        | Zaklenjeno drevo odvisnosti                                                                     |
| `pnpm-workspace.yaml`      | seznam delovnih prostorov pnpm (`packages/*`, `open-sse`) in seznam dovoljenih izvornih gradenj |
| `.npmrc` / `.npmignore`    | npm config in objave izključitev                                                                |
| `.node-version` / `.nvmrc` | Zatiči različic vozlišča za upravitelje različic                                                |
| `flake.nix` / `flake.lock` | Lupina Nix dev in njena ključavnica                                                             |
| `Makefile`                 | `make` bližnjice, ki prenesejo na skripte npm                                                   |

### TypeScript, Next.js in docs build

| Datoteka                                  | Namen                                                                              |
| ----------------------------------------- | ---------------------------------------------------------------------------------- |
| `tsconfig.json`                           | Osnovna konfiguracija TypeScript in vzdevki poti (`@/*`, `@omniroute/open-sse`)    |
| `tsconfig.typecheck-core.json`            | rezina `npm run typecheck:core`                                                    |
| `tsconfig.typecheck-noimplicit-core.json` | `npm run typecheck:noimplicit:core` (stroga `noImplicitAny`) rezina                |
| `tsconfig.typecheck-api.json`             | Rezina za preverjanje vrste poti API (`scripts/check/check-api-typecheck.mjs`)     |
| `tsconfig.typecheck-dashboard.json`       | Rez za preverjanje tipov nadzorne plošče (`npm run check:dashboard-typecheck`)     |
| `tsconfig.build.json`                     | Preverjanje vrste proizvodnje (`npm run typecheck:build`, `check:build-typecheck`) |
| `tsconfig.mitm.json`                      | MITM build config, ki ga uporablja `scripts/build/buildMitm.mjs`                   |
| `next.config.mjs`                         | konfiguracija Next.js 16 (samostojni izhod, vzdevki profila gradnje)               |
| `source.config.ts`                        | Fumadocs `defineDocs` config: kateri razdelki `docs/` se prevedejo v `/docs`       |
| `postcss.config.mjs`                      | cevovod PostCSS / Tailwind                                                         |

### Lint in oblikovanje

| Datoteka                                  | Namen                                                                                                               |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `eslint.config.mjs`                       | Glavna konfiguracija ESLint flat (`npm run lint`, z `config/quality/eslint-suppressions.json`)                      |
| `eslint.complexity-ratchets.config.mjs`   | Samostojna konfiguracija, ki jo uporabljajo raglje za kompleksnost in kognitivno-kompleksnost v enem prehodu ESLint |
| `eslint.complexity.config.mjs`            | Samostojna konfiguracija z jedrom `complexity` + `max-lines-per-function` (uporabljajo ga testi)                    |
| `prettier.config.mjs` / `.prettierignore` | pravila in izključitve Prettier                                                                                     |
| `.editorconfig`                           | Privzete nastavitve urejevalnika (zamik z 2 presledkoma)                                                            |
| `.markdownlint.json`                      | Svetovalni markdown lint (`npm run lint:md`), datoteke, ki jih preskoči v `.markdownlint-cli2.jsonc`                |
| `.vale.ini`                               | Svetovalna proza lint (`npm run lint:prose`), besedišče v `.vale/`                                                  |

### Testi, vrednotenje in pokritost

| Datoteka                      | Namen                                                                                                 |
| ----------------------------- | ----------------------------------------------------------------------------------------------------- |
| `vitest.config.ts`            | zbirka jsdom Vitest : `npm run test:vitest:ui` (nadzorna plošča `.tsx`, kavlji, testi memory/skills ) |
| `vitest.mcp.config.ts`        | Zbirka vozlišč Vitest : `npm run test:vitest` (strežnik MCP, autoCombo, kombinacija, API `.spec.ts`)  |
| `vitest.quarantine.config.ts` | Zažene datoteke v karanteni, navedene v `config/quality/vitest-exclusions.json`                       |
| `vitest.e2e-live.config.ts`   | Paketi strežnikov v živo Vitest (`tests/e2e/ecosystem.test.ts`, `tests/e2e/protocol-clients.test.ts`) |
| `playwright.config.ts`        | Playwright E2E (`tests/e2e/**/*.spec.ts`, `npm run test:e2e`)                                         |
| `stryker.conf.mjs`            | Strykerjevo testiranje mutacije (`npm run test:mutation`; izračuna `tap.testFiles` iz `mutate`)       |
| `stryker.disablebail.mjs`     | Različica Stryker brez varovalke, za merjenje testne redundance                                       |
| `promptfooconfig.yaml`        | promptfoo LLM-varnostni paket                                                                         |
| `codecov.yml`                 | Nastavitve pokritosti popravkov Codecov                                                               |

### Docker in uvajanje

| Datoteka                          | Namen                                                                                |
| --------------------------------- | ------------------------------------------------------------------------------------ |
| `Dockerfile`                      | Večstopenjska slika (`builder` → `runner-base` → `runner-web` / `runner-cli*`)       |
| `Dockerfile.bun`                  | Nadomestna slika v izvajalnem okolju Bun (izdelal `docker-publish.yml`)              |
| `docker-compose.yml`              | Privzeto sestavljanje s profili (base, web, cli, host, memory, cliproxyapi, …)       |
| `docker-compose.prod.yml`         | Ločen primerek produkcijskega posnetka na vratih 20130                               |
| `docker-compose.selfhost.yml`     | Samostojni gostitelj s povratno zanko z enim ukazom (pari z `.env.selfhost.example`) |
| `docker-compose.ollama-local.yml` | Docker OmniRoute se pogovarja z izvornim gostiteljem Ollama                          |
| `.dockerignore`                   | izključitve konteksta gradnje Docker                                                 |
| `fly.toml`                        | Fly.io app config (port 20128, `/data` volume)                                       |

### Boti za varnost, dobavno verigo in skladišča

| Datoteka                                     | Namen                                                                                    |
| -------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `.gitleaks.toml`                             | pravila in seznami dovoljenih za skrivno skeniranje gitleaks                             |
| `.trivyignore`                               | Zatiranje sprejemljivega tveganja za skeniranje slike vsebnika                           |
| `.zizmor.yml`                                | zizmor GitHub Konfiguracija varnostnega nadzora dejanj                                   |
| `socket.yml`                                 | Konfiguracija aplikacije Socket.dev (pot ignorira; ne vrata CI )                         |
| `sonar-project.properties`                   | konfiguracija projekta SonarQube/SonarCloud                                              |
| `knip.json`                                  | Izreži neuporabljeno konfiguracijo files/exports/deps (napaja `npm run check:dead-code`) |
| `.size-limit.json`                           | Proračuni v velikosti svežnja                                                            |
| `.mergify.yml`                               | Konfiguracija čakalne vrste spajanja Mergify                                             |
| `.coderabbit.yaml`                           | CodeRabbit pregled konf                                                                  |
| `.cbmignore`                                 | Seznam prezrtih za indeks kode codebase-memory-mcp                                       |
| `.gitignore` / `.gitattributes` / `.mailmap` | Ignoriraj pravila, končnice vrstic LF za skripte, identitete kanoničnih avtorjev         |

### Predloge okolja, stanje in viri

| Datoteka                    | Namen                                                                     |
| --------------------------- | ------------------------------------------------------------------------- |
| `.env.example`              | Predloga kopirana v `.env` ob prvi namestitvi; referenčni seznam var. env |
| `.env.selfhost.example`     | Predloga za `docker-compose.selfhost.yml`                                 |
| `.env.homolog.example`      | Predloga za homologacijski tekač (`npm run homolog`)                      |
| `.env.devin-bridge.example` | Primer datoteke env za nastavitev mostu Devin                             |
| `.i18n-state.json`          | Stanje prirastnega prevoda (zgoščene vrednosti vira na dokument in jezik) |
| `news.json`                 | Lokaliziran vir obvestil (shema v2), ki ga bere nadzorna plošča           |

---

## aplikacija `src/` — Next.js

Približno 4550 sledenih datotek. Vzdevek poti `@/*` → `src/*`.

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

| Pot                                                                 | Namen                                                                                                                                                                                |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `app/api/v1/`                                                       | Javni API, združljiv z OpenAI: klepet, dokončanja, odgovori, sporočila, vdelave, slike, zvok, videi, glasba, prerazvrščanje, moderiranje, iskanje, datoteke, serije, ws, modeli, …   |
| `app/api/v1beta/`                                                   | Končne točke v slogu Gemini                                                                                                                                                          |
| `app/api/` (druge mape)                                             | Upravljanje in skrbniške poti: ponudniki, kombinacije, nastavitve, ključi, uporaba, dnevniki, mcp, a2a, acp, pomnilnik, veščine, ocene, webhooki, tuneli, vtičniki, radar, orodja, … |
| `app/api/tools/agent-bridge/`                                       | AgentBridge REST API — glej [AGENTBRIDGE.md](../frameworks/AGENTBRIDGE.md)                                                                                                           |
| `app/api/tools/traffic-inspector/`                                  | Prometni inšpektor REST API — glej [TRAFFIC_INSPECTOR.md](../frameworks/TRAFFIC_INSPECTOR.md)                                                                                        |
| `app/(dashboard)/dashboard/`                                        | Ena mapa na razdelek nadzorne plošče (ponudniki, kombinacije, dnevniki, uporaba, stroški, predpomnilnik, stiskanje, pomnilnik, igrišče, iskalna orodja, nastavitve, orodja, …)       |
| `app/(dashboard)/home/`                                             | Domači zaslon in njegovi pripomočki                                                                                                                                                  |
| `app/docs/`                                                         | Pregledovalnik dokumentov, ki upodablja odseke Fumadocs, navedene v `source.config.ts`                                                                                               |
| `app/layout.tsx`, `page.tsx`, `manifest.ts`, `globals.css`          | Korenska postavitev, korenski vnos (preusmeritve), manifest PWA, globalni CSS                                                                                                        |
| `app/error.tsx`, `global-error.tsx`, `not-found.tsx`, `loading.tsx` | Meje napak in nadomestne vrednosti                                                                                                                                                   |

API poti sledijo `Route → CORS → Zod validation → optional auth → policy → handler`; glej [ARCHITECTURE.md](ARCHITECTURE.md) in [API_REFERENCE.md](../reference/API_REFERENCE.md).

Radarski zasloni so privzeto vidni. Sinhronizacija vira se začne po soglasju na zaslonu Radar ali Free Tiers. Glejte [Aktivacija radarja](../frameworks/RADAR.md#flag-radar_enabled-default-off).

### knjižnice strežnika `src/lib/` —

Približno 90 podmap in približno 90 modulov najvišje ravni. Glavne skupine:

| Območje                       | Mape / datoteke                                                                                                     | Globok potop                                                                                                                                   |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Baza podatkov                 | `db/` domenski moduli —, `migrations/`, `adapters/`, `repositories/`, `migrationRunner/`                            | [`src/lib/db/AGENTS.md`](../../src/lib/db/AGENTS.md), [DATABASE_GUIDE.md](../ops/DATABASE_GUIDE.md)                                            |
| Poraba, kvota in poraba       | `usage/`, `quota/`, `spend/`                                                                                        | [QUOTA_SHARE.md](../routing/QUOTA_SHARE.md), [COST_TRACKING.md](../guides/COST_TRACKING.md)                                                    |
| Ponudniki in modeli           | `providers/`, `providerModels/`, `modelValidation/`, `catalog/`, `radar/`, `freeProxyProviders/`                    | [RADAR.md](../frameworks/RADAR.md), [MODEL-VALIDATION.md](../guides/MODEL-VALIDATION.md)                                                       |
| OAuth in poverilnice          | `oauth/` (ponudniki/, storitve/, pripomočki/), `zed-oauth/`, `copilot/`, `cursor/`, `credentialHealth/`             | `resolvePublicCred()` (dokument operaterja, ni javno objavljen)                                                                                |
| Varnost in upravljanje        | `guardrails/`, `compliance/`, `pii/`, `security/`                                                                   | [GUARDRAILS.md](../security/GUARDRAILS.md), [COMPLIANCE.md](../security/COMPLIANCE.md)                                                         |
| Lastnosti agenta              | `a2a/`, `acp/`, `cloudAgent/`, `memory/`, `skills/`, `agentSkills/`                                                 | [AGENT_PROTOCOLS_GUIDE.md](../frameworks/AGENT_PROTOCOLS_GUIDE.md), [MEMORY.md](../frameworks/MEMORY.md), [SKILLS.md](../frameworks/SKILLS.md) |
| Vtičniki in storitve          | `plugins/`, `services/` (namestitve in nadzornik vgrajenih storitev)                                                | [PLUGINS.md](../frameworks/PLUGINS.md), [EMBEDDED-SERVICES.md](../frameworks/EMBEDDED-SERVICES.md)                                             |
| Usmerjanje in odpornost       | `combos/`, `routing/`, `resilience/`, `reasoningRouting/`, `promptCache/`                                           | [RESILIENCE_GUIDE.md](RESILIENCE_GUIDE.md)                                                                                                     |
| Proxyji in mreženje           | `proxyHealth/`, `proxySubscription/`, `proxyRelay/`, `proxyEvents/`, tunelski moduli                                | [PROXY_GUIDE.md](../ops/PROXY_GUIDE.md), [TUNNELS_GUIDE.md](../ops/TUNNELS_GUIDE.md)                                                           |
| Delovna mesta in razporejanje | `jobs/`, `jobRegistry/`, `warmupScheduler/`                                                                         |                                                                                                                                                |
| Opazljivost in izvoz          | `monitoring/`, `logExport/`, `webhooks/`, `audit/`, `events/`                                                       | [LOG-EXPORT.md](../frameworks/LOG-EXPORT.md), [WEBHOOKS.md](../frameworks/WEBHOOKS.md)                                                         |
| integracija CLI in IDE        | `cliTools/`, `cli-helper/`, `vscode/`, `inspector/`, `versionManager/`                                              | [CLI-TOOLS.md](../reference/CLI-TOOLS.md), [VSCODE-COPILOT.md](../guides/VSCODE-COPILOT.md)                                                    |
| Kontekstni viri               | `localCorpus/`, `notion/`, `obsidian/`                                                                              | [LOCAL_CORPUS_CONTEXT.md](../frameworks/LOCAL_CORPUS_CONTEXT.md)                                                                               |
| Druge lastnosti               | `evals/`, `playground/`, `gamification/`, `telegram/`, `conductor/`, `batches/`, `deploy/`, `transfer/`, `sync/`, … | [EVALS.md](../frameworks/EVALS.md), [PLAYGROUND_STUDIO.md](../frameworks/PLAYGROUND_STUDIO.md)                                                 |

Moduli najvišje ravni, ki jih je vredno poznati:

| Datoteka                                                       | Namen                                                             |
| -------------------------------------------------------------- | ----------------------------------------------------------------- |
| `cacheLayer.ts`, `idempotencyLayer.ts`, `semanticCache.ts`     | Predpomnjenje odziva in idempotenca                               |
| `webhookDispatcher.ts`                                         | Dostava webhooka s podpisom HMAC                                  |
| `cloudflaredTunnel.ts`, `ngrokTunnel.ts`, `tailscaleTunnel.ts` | Upravljavci predorov                                              |
| `tokenHealthCheck*.ts`, `tokenRefreshCircuit.ts`               | Preverjanje stanja poverilnic v ozadju in vezje za osveževanje    |
| `streamingPiiTransform.ts`, `streamingCredentialTransform.ts`  | Razkužila za odziv na pretakanje                                  |
| `gracefulShutdown.ts`, `serverLifecycle.ts`                    | Življenjski cikel procesa                                         |
| `*.stub.ts`                                                    | Škarbine profila gradnje, zamenjane z vzdevki v `next.config.mjs` |

### baza podatkov `src/lib/db/` —

| Pot                   | Namen                                                                                                                        |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `db/core.ts`          | `getDbInstance()` singleton ( vodenje dnevnika WAL )                                                                         |
| `db/migrations/`      | Oštevilčene, idempotentne migracije `.sql` (291 datotek v času pisanja; `check-migration-numbering.mjs` varuje oštevilčenje) |
| `db/migrationRunner/` | Selitveni tekač                                                                                                              |
| `db/adapters/`        | adapterji gonilnika SQLite (better-sqlite3, node:sqlite, bun:sqlite, sql.js)                                                 |
| `db/repositories/`    | implementacije repozitorija SQLite (kombinacije, prednastavitve igrišča, konfiguracija usmerjanja)                           |
| `db/<domain>.ts`      | Približno 231 modulov domene (ponudniki, kombinacije, apiKeys, nastavitve, uporaba, …) — jih vedno uvozi neposredno          |

### `src/domain/`, `src/server/`, `src/shared/`

| Pot                                                            | Namen                                                                                                                                                      |
| -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `domain/policyEngine.ts`                                       | Motor politike                                                                                                                                             |
| `domain/fallbackPolicy.ts`, `lockoutPolicy.ts`, `costRules.ts` | Nadomestne odločitve, politika zaklepanja, stroškovna pravila                                                                                              |
| `domain/quotaCache*.ts`, `quotaSnapshot*.ts`                   | Kvota predpomnilnika in obstojnost posnetka                                                                                                                |
| `domain/assessment/`                                           | Modelno ocenjevanje (ocenjevalec, kategorizator, samozdravilec)                                                                                            |
| `server/authz/`                                                | Avtorizacijski cevovod in zaščita poti (`routeGuard.ts`) — glej [AUTHZ_GUIDE.md](AUTHZ_GUIDE.md), [ROUTE_GUARD_TIERS.md](../security/ROUTE_GUARD_TIERS.md) |
| `server/origin/`, `server/cors/`                               | Public/MCP/WS izvorna ločljivost in CORS — glej [CORS.md](../security/CORS.md)                                                                             |
| `server/ws/`                                                   | Strežnik WebSocket nadzorne plošče v živo                                                                                                                  |
| `shared/components/`                                           | Komponente nadzorne plošče in adapterji prek `packages/ui-kit` — glejte [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)                                               |
| `shared/constants/`                                            | Katalog ponudnikov (`providers.ts`), strategije usmerjanja, orodja CLI, zemljevid ikon, zavrnitveni seznam glave navzgor, …                                |
| `shared/validation/`                                           | Zod sheme in pomočniki pri preverjanju                                                                                                                     |
| `shared/utils/`                                                | Odklopnik, preverjanje ključa API-ja, časovne omejitve pridobivanja, zastavice funkcij, …                                                                  |
| `shared/middleware/`, `network/`, `services/`, `hooks/`        | Vmesna programska oprema za sprejem klepeta, omrežni pomočniki, storitve za odjemalce, kljuke React                                                        |

---

## delovni prostor motorja za pretakanje `open-sse/` —

npm workspace `@omniroute/open-sse` (približno 2390 sledenih datotek). Izvaja obdelavo zahtev in izvajanje ponudnika. Pregled: [OPEN_SSE_ARCHITECTURE.md](../frameworks/OPEN_SSE_ARCHITECTURE.md).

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

| Pot                                                                                            | Namen                                                                                                                                                              |
| ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `combo.ts` + `combo/`                                                                          | Kombinirane strategije usmerjanja — glejte [AUTO-COMBO.md](../routing/AUTO-COMBO.md)                                                                               |
| `autoCombo/`                                                                                   | Samodejno kombinirano točkovanje in paketi načinov                                                                                                                 |
| `accountFallback.ts` + `accountFallback/`                                                      | Ohlajanje povezave in zaklepanje modela — glejte [RESILIENCE_GUIDE.md](RESILIENCE_GUIDE.md)                                                                        |
| `rateLimitManager.ts` + `rateLimitManager/`                                                    | Sledenje omejitvi hitrosti in razčlenjevanje glave                                                                                                                 |
| `compression/`                                                                                 | Kompresijski motorji (`engines/`), paketi pravil (`rules/`), `eval/`, `harness/`, `riskGate/` — glejte [COMPRESSION_GUIDE.md](../compression/COMPRESSION_GUIDE.md) |
| `tokenRefresh/`, `usage/`, `cache/`, `admission/`, `sessionPool/`, `codexAccount/`, `routing/` | Osveževanje žetonov, obračunavanje uporabe, predpomnjenje, vstopne steze, skupine sej, računi Codex, pomočniki za usmerjanje                                       |
| `__tests__/`                                                                                   | Kolocirani paketi Vitest (zbrani s konfiguracijami Vitest )                                                                                                        |
| `AGENTS.md`                                                                                    | Vodnik agenta za to mapo                                                                                                                                           |

Vzorec: velik modul `X.ts` poleg mape `X/` pomeni, da je bil modul razdeljen na manjše datoteke (`handlers/chatCore.ts` + `handlers/chatCore/`, `services/combo.ts` + `services/combo/`).

### `open-sse/mcp-server/`

| Pot                   | Namen                                                                                            |
| --------------------- | ------------------------------------------------------------------------------------------------ |
| `server.ts`           | življenjski cikel strežnika MCP                                                                  |
| `httpTransport.ts`    | Pretočni prenosi HTTP in SSE                                                                     |
| `scopeEnforcement.ts` | Preverjanje obsega posameznega orodja                                                            |
| `audit.ts`            | Revizijsko beleženje klicev orodja                                                               |
| `schemas/`            | Definicije orodij in obseg                                                                       |
| `tools/`              | Implementacije orodij (pomnilnik, spretnosti, stiskanje, …)                                      |
| `toolSearch/`         | Iskanje orodja                                                                                   |
| `README.md`           | Opombe o notranji arhitekturi; celoten katalog je v [MCP-SERVER.md](../frameworks/MCP-SERVER.md) |

---

## delovni prostori `packages/` — npm

| Pot                      | Namen                                                                                                                                                                                                                                                                                              |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/ui-kit/`       | `@omniroute/ui-kit`: posnetek kompleta Keak CI UI, uporabljen kot vir. `UPSTREAM.md` pripne potrditev navzgor, `PATCHES.md` navede lokalne popravke. `src/` sinhronizira samo `scripts/dev/sync-ui-kit.sh` in ga varuje `npm run check:ui-kit-snapshot`. Glej [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) |
| `packages/browser-pool/` | `@omniroute/browser-pool`: vmesniki in izvedba bazena brskalnika (`packages/browser-pool/src/index.ts`, `packages/browser-pool/src/interfaces.ts`). Navedeno v `workspaces`; področje izvajalnega brskalnika, ki ga uporablja prehod, živi v `open-sse/services/`                                  |

## `@omniroute/` — ločeno objavljeni paketi

To niso delovni prostori npm. Vsak ima svoj `package.json` in zaklepno datoteko; mapa je poslana v arhiv `omniroute` (`files: ["@omniroute/"]`).

| Pot                              | Namen                                                                                                                                       |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `@omniroute/opencode-plugin/`    | vtičnik OpenCode (odkrivanje modela, `/connect` auth); uporablja `omniroute setup-opencode` — glej [OPENCODE.md](../frameworks/OPENCODE.md) |
| `@omniroute/opencode-plugin-v2/` | vtičnik OpenCode za v2 Promise API — [OPENCODE-V2-PLUGIN.md](../guides/OPENCODE-V2-PLUGIN.md)                                               |
| `@omniroute/opencode-provider/`  | Generator statične konfiguracije; označeno kot zastarelo v lastnem `package.json` v korist `opencode-plugin`                                |

---

## `bin/` — CLI in ops skripti

| Pot                                                                         | Namen                                                                                                         |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `omniroute.mjs`                                                             | Glavni vnos CLI (`omniroute serve`, `setup`, `doctor`, `providers`, `combo`, …)                               |
| `reset-password.mjs`                                                        | dvojiško `omniroute-reset-password`                                                                           |
| `mcp-server.mjs`                                                            | vstopna točka MCP stdio                                                                                       |
| `antigravity-bridge.mjs`, `chatgpt-web-codex-mcp.mjs`                       | Pomožni most / vstopne točke MCP                                                                              |
| `aliasResolver.mjs`, `aliasResolverHook.mjs`                                | ESM resolve hook, ki preslika vzdevke poti tsconfig za globalne namestitve                                    |
| `nodeRuntimeSupport.mjs`                                                    | Podprto preverjanje različice Node.js                                                                         |
| `snapshot-data.sh`, `restore-data.sh`, `restore-policies.sh`, `rollback.sh` | Skripti za obnovitev incidentov pri samogostitelju (skupna raba `_ops-common.sh`)                             |
| `cold-start-bench.sh`                                                       | Primerjalno merilo hladnega zagona — glejte [PERF_BASELINE.md](../ops/PERF_BASELINE.md)                       |
| `cli/commands/`                                                             | En modul na ukaz CLI (približno 100, vključno z integracijami `setup-*` )                                     |
| `cli/api-commands/`                                                         | Ustvarjeno iz `docs/openapi.yaml` z `npm run build:cli-api` — ne urejaj                                       |
| `cli/locales/`                                                              | katalogi sporočil CLI (67 krajev)                                                                             |
| `cli/tui/`, `cli/tui-components/`                                           | Terminal UI                                                                                                   |
| `cli/tray/`                                                                 | Sistemska vrstica in samodejni zagon (zaledje Windows PowerShell, sistemska vrstica na macOS/Linux)           |
| `cli/runtime/`                                                              | Izvorna ločljivost med izvajanjem (`sqliteRuntime.mjs`, `magicBytes.mjs`), nadzornik procesa                  |
| `cli/*.mjs`                                                                 | Skupni pomočniki (argi, odjemalec API, imenik podatkov, šifriranje, shramba ponudnika, shramba nastavitev, …) |
| `cli/README.md`, `cli/CONVENTIONS.md`                                       | notranji elementi in konvencije CLI                                                                           |

Glej [CLI-TOOLS.md](../reference/CLI-TOOLS.md) in [CLI-COMPANION.md](../guides/CLI-COMPANION.md).

## namizna aplikacija `electron/` —

| Pot                                                        | Namen                                                                                                 |
| ---------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `main.js`                                                  | glavni proces Electron (okno, vgrajeni strežnik, pladenj, posodobitve)                                |
| `preload.js`                                               | most IPC, izpostavljen upodabljalniku                                                                 |
| `lib/`                                                     | Življenjski cikel okna, pripravljenost strežnika, nadzornik zdravja, nastavitve oddaljenega strežnika |
| `remoteServerPrompt*.js`, `assets/remoteServerPrompt.html` | Pozivno okno oddaljenega strežnika                                                                    |
| `processTree.js`, `sqlite-inspection.js`                   | Pomočniki za čiščenje podrejenega procesa in pregledovanje SQLite                                     |
| `package.json` / `package-lock.json`                       | konfiguracija elektron-builderja in odvisnosti Electron                                               |
| `assets/`                                                  | Ikone aplikacij in pladnja (`.ico`, `.icns`, `.png`)                                                  |
| `README.md`                                                | Interne opombe — glejte [ELECTRON_GUIDE.md](../guides/ELECTRON_GUIDE.md)                              |

## `public/` — statična sredstva

| Pot                                         | Namen                                                                                                                  |
| ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `providers/`                                | Logotipi ponudnika, naloženi z id (`/providers/<id>.svg`); poreklo v `config/quality/provider-assets-provenance.jsonl` |
| `favicon.*`, `apple-touch-icon.*`, `icon-*` | Ikone brskalnika in PWA                                                                                                |
| `sw.js`                                     | Storitveni delavec — glej [PWA_GUIDE.md](../guides/PWA_GUIDE.md)                                                       |
| `openapi.yaml`                              | Kopija `docs/openapi.yaml` ki jo je ustvaril `npm run gen:public-openapi`                                              |
| `images/`, `sponsors/`, `deyin.svg`         | Diagrami toka stopenj, pasica sponzorja, umetniško delo README                                                         |

## `skills/` — Agentske sposobnosti

46 spretnosti, po ena mapa z `SKILL.md` (`cli-*`, `omni-*`, `config-codex-cli`, `ponytail`), plus `skills/README.md`. `src/lib/agentSkills/catalog.ts` jih bere med izvajanjem in jih razkrije prek `/api/agent-skills`, MCP in A2A. Večino manifestov generira `src/lib/agentSkills/generator.ts` (`scripts/skills/generate-agent-skills.mjs`; `npm run check:agent-skills-sync` preverja zamik). Glej [AGENT-SKILLS.md](../frameworks/AGENT-SKILLS.md).

---

## `scripts/` — konstrukcija, vrata in orodje

Približno 435 sledenih datotek. Novi skripti gredo v eno od podmap, ki jih dovoljuje `AGENTS.md`; enkratna koda gre v `scripts/ad-hoc/`.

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

Pogosto uporabljene vstopne točke:

| Skripta                                                             | Namen                                                                                                   |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `dev/run-next.mjs`                                                  | `npm run dev` / `npm start` tekač                                                                       |
| `build/build-next-isolated.mjs`                                     | Zgradi Next.js po izvornem preverjanju odvisnosti v `npm run build` in `npm run build:fast`             |
| `build/colocate-standalone.mjs`                                     | Združi samostojne delavce, potem ko Next.js uspe v `npm run build`                                      |
| `build/prepublish.ts`                                               | `npm run build:cli`: sestavi npm `dist/`                                                                |
| `build/postinstall.mjs`                                             | kavelj npm `postinstall`                                                                                |
| `build/publicOpenApi.mjs`                                           | `npm run gen:public-openapi`                                                                            |
| `docs/gen-provider-reference.ts`                                    | `npm run gen:provider-reference` (regenerira PROVIDER_REFERENCE.md)                                     |
| `docs/gen-openapi-module.mjs`                                       | `npm run build:docs` (generira `src/app/docs/lib/openapi.generated.ts`)                                 |
| `i18n/run-translation.mjs`                                          | `npm run i18n:run` (ogledala dokumentov)                                                                |
| `i18n/generate-route-namespaces.mjs`                                | `npm run gen:i18n-routes`                                                                               |
| `release/aggregate-changelog.mjs`                                   | Zloži fragmente `changelog.d/` v `CHANGELOG.md`                                                         |
| `check/check-fabricated-docs.mjs`                                   | `npm run check:fabricated-docs` (vrata natančnosti dokumenta)                                           |
| `check/check-tracked-artifacts.mjs`                                 | `npm run check:tracked-artifacts` (blokira sledene korenske poti `_*` )                                 |
| `quality/check-quality-ratchet.mjs`                                 | `npm run quality:ratchet` (metrična raglja proti `config/quality/`)                                     |
| `dev/run-playwright-tests.mjs`                                      | `npm run test:e2e`                                                                                      |
| `dev/run-protocol-clients-tests.mjs`, `dev/run-ecosystem-tests.mjs` | `npm run test:protocols:e2e`, `npm run test:ecosystem`                                                  |
| `dev/new-worktree.sh`                                               | Ustvari izolirano razvojno delovno drevo — glejte [WORKTREE_ISOLATION.md](../ops/WORKTREE_ISOLATION.md) |
| `dev/sync-ui-kit.sh`                                                | Sinhronizira `packages/ui-kit/src` s pripeto potrditev navzgor                                          |

Popis vrat in pravilniki: [QUALITY_GATES.md](QUALITY_GATES.md).

## `config/` konfiguracija različice — in stanje vrat

| Pot                                      | Namen                                                                                                                                      |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `i18n.json` / `i18n-schema.json`         | Podprte lokalne nastavitve (vir števila področnih nastavitev) in njihova shema                                                             |
| `payloadRules.json`                      | Pravila koristne obremenitve navzgor (`open-sse/services/payloadRules.ts`)                                                                 |
| `cli-tools-manifest.json`                | Manifest integrabilnih orodij CLI (`bin/cli/cli-manifest.mjs`)                                                                             |
| `alibaba-free-tier-allowlist.json`       | dovoljen seznam brezplačnih modelov Alibaba                                                                                                |
| `ci/toolchain.json`                      | različice CI toolchain                                                                                                                     |
| `quality/quality-baseline.json`          | Osnovna linija večmetričnega zaskoka (pokritost, opozorila, podvajanje, …)                                                                 |
| `quality/*-baseline.json`                | Zamrznjene osnovne črte za posamezna vrata (kompleksnost, podvajanje, velikost datoteke, rezine za preverjanje tipa, odkrivanje testov, …) |
| `quality/*-allowlist.json`               | Seznami dovoljenih vrat (odvisnosti, licence, dodeljevanje AI, testi pozabljenih sorodnikov, …)                                            |
| `quality/eslint-suppressions.json`       | Zamrznjena zatiranja ESLint, ki jih uporablja `npm run lint`                                                                               |
| `quality/gate-manifest.json`             | Gate manifest preveril `scripts/quality/gate-manifest.mjs`                                                                                 |
| `quality/vitest-exclusions.json`         | Karantenski popis za `vitest.quarantine.config.ts`                                                                                         |
| `quality/release-acceptance.schema.json` | Shema dokazov o sprostitvi in sprejemu — glejte [QUALITY_EVIDENCE_CONTRACT.md](QUALITY_EVIDENCE_CONTRACT.md)                               |
| `release/`                               | Usklajevanja dnevnikov sprememb in izvorni manifest wreq-js, popis licenc in obvestila                                                     |

## `changelog.d/` — fragmenti dnevnika sprememb

PR namesto urejanja `CHANGELOG.md` doda en fragment: `features/`, `fixes/` ali `maintenance/`, imenovan `<PR-number>-<slug>.md`. Ob sprostitvi jih `scripts/release/aggregate-changelog.mjs` zloži v `CHANGELOG.md` in izbriše; `npm run check:changelog-integrity` jih potrdi. Podrobnosti v `changelog.d/README.md`.

---

## `docs/` — javna listina

Razdelki, navedeni v `source.config.ts` se prevedejo v spletno mesto `/docs` (z izključenimi nekaterimi varnostnimi stranmi samo za operaterja); `docs/meta.json` nastavi vrstni red stranske vrstice. Začnite pri [README.md](../README.md).

| Pot                   | Vsebina                                                                                                                                                    |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `getting-started/`    | Hitri začetek, samostojno gostovanje, ponudniki, brezplačne ravni, Auto-Combo in vodniki za spletne piškotke                                               |
| `guides/`             | Priročniki za operaterje in razvijalce: nastavitev, Docker, Electron, PWA, Termux, CLIs, i18n, odpravljanje težav, uporabniški priročnik                   |
| `architecture/`       | Arhitektura, referenca kodne baze, recepti za spreminjanje, avtorizacija, odpornost, vrata kakovosti, sistem oblikovanja, ta zemljevid                     |
| `reference/`          | referenca API, spremenljivke okolja, zastavice funkcij, orodja CLI, brezplačne ravni, ustvarjena referenca ponudnika, odstranjeni ponudniki                |
| `frameworks/`         | MCP, A2A, ACP, spretnosti, pomnilnik, vtičniki, agenti v oblaku, webhooks, evals, izvoz dnevnika, Radar, Playground, …                                     |
| `routing/`            | Auto-Combo, obrazložitev replay/routing, delež kvote, naročniška lestvica, stroga ničelna cena, …                                                          |
| `security/`           | Zaščitne ograje, sanacija napak, CORS, SSO, izhodna politika, ravni zaščite poti, dobavna veriga, …                                                        |
| `compression/`        | Vodnik za stiskanje, motorji, RTK, format pravila, jezikovni paketi, urejanje konteksta                                                                    |
| `ops/`                | Potek izdaje, razvejanje, združitveni niz, uvajanje (VM, Fly.io, Kubernetes), baza podatkov, posredniki, delovna drevesa, podrobnosti o trdih pravilih     |
| `providers/`          | Vodniki po ponudnikih (Claude Code, ChatGPT Web, Cursor, GitHub Copilot, …)                                                                                |
| `comparison/`         | OmniRoute v primerjavi z alternativami                                                                                                                     |
| `integrations/`       | Opombe o integraciji (izvorni fal.ai, MarkItDown MCP); ni preveden v `/docs`                                                                               |
| `openapi.yaml`        | OpenAPI ; podaja `src/app/docs/lib/openapi.generated.ts`, `public/openapi.yaml` in `bin/cli/api-commands/`                                                 |
| `diagrams/`           | Viri Mermaid (`.mmd`), upodobljeno SVGs (`exported/`) in README SVGs iz `scripts/docs/gen-readme-*`                                                        |
| `assets/`             | Jezikovna zastavica SVGs in druga sredstva README                                                                                                          |
| `screenshots/`        | Posnetki zaslona, ki jih uporabljajo README in vodniki                                                                                                     |
| `i18n/`               | Prevedena ogledala: ena mapa na jezik (66) s korenskimi dokumenti in podnaborom `docs/` ; proizvaja `npm run i18n:run` — glej [I18N.md](../guides/I18N.md) |
| `*.md` najvišje ravni | `README.md` (indeks dokumentov), `DEVELOPER-ENVIRONMENT.md` in nekaj samostojnih zapiskov                                                                  |

Ključne vstopne točke: [ARCHITECTURE.md](ARCHITECTURE.md), [CODEBASE_DOCUMENTATION.md](CODEBASE_DOCUMENTATION.md), [MODIFICATION_SCENARIOS.md](MODIFICATION_SCENARIOS.md), [ENVIRONMENT.md](../reference/ENVIRONMENT.md), [PROVIDER_REFERENCE.md](../reference/PROVIDER_REFERENCE.md) (generira `npm run gen:provider-reference`).

---

## testni paketi `tests/` —

Približno 9670 sledenih datotek. Testne datoteke spadajo sem, ne v koren projekta. Izjeme: solocirane mape `__tests__/` v `src/` in `open-sse/`, ki jih zbirajo konfiguracije Vitest.

| Pot                                                    | Vsebina                                                                                                                                                                                | Tekač                                                                                   |
| ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `tests/unit/`                                          | Preizkusi enot (več kot 9000 datotek): veliko na najvišji ravni, plus domenske mape (`ui/`, `compression/`, `build/`, `guardrails/`, `db/`, `cli/`, `api/`, `dashboard/`, `combo/`, …) | Node test runner (`npm run test:unit`); `*.tsx` prek `test:vitest:ui`                   |
| `tests/unit/serial/`                                   | Testi, občutljivi na procesor, se izvajajo s sočasnostjo 1                                                                                                                             | `npm run test:unit:serial`                                                              |
| `tests/unit/autoCombo/`, `tests/unit/api/**/*.spec.ts` | paketi Vitest znotraj drevesa enot                                                                                                                                                     | `npm run test:vitest`                                                                   |
| `tests/integration/`                                   | Testi integracije z več moduli in DB ; `combo-matrix/`, `combo-live/`, `services/`                                                                                                     | `npm run test:integration`, `test:combo:matrix`, `test:combo:live`, `test:services:int` |
| `tests/e2e/`                                           | Playwright `*.spec.ts` + live suite `ecosystem.test.ts`, `protocol-clients.test.ts`                                                                                                    | `npm run test:e2e`, `test:ecosystem`, `test:protocols:e2e`                              |
| `tests/boundary/`                                      | `*.live.test.ts` proti delujočemu primerku                                                                                                                                             | `npm run test:boundary:live`                                                            |
| `tests/homolog/`                                       | Paketi za homologacijo (`api/`, `ui/` z lastno konfiguracijo Playwright )                                                                                                              | `npm run homolog` — glej [HOMOLOGATION.md](../ops/HOMOLOGATION.md)                      |
| `tests/load/`                                          | Nalaganje in vlaganje skriptov (k6)                                                                                                                                                    | Potek dela za nočno odpornost                                                           |
| `tests/_setup/`                                        | `--import` /namestitvene datoteke (izoliran podatkovni imenik, izhodna zaščita, Vitest UI polyfills)                                                                                   | Naložen s strani tekačev                                                                |
| `tests/_helpers/`, `tests/helpers/`                    | Skupni testni pomočniki (zlati posnetki, seja upravljanja, …)                                                                                                                          | Uvoženo s testi                                                                         |
| `tests/fixtures/`                                      | Podatki o vpenjalih in napeljavah otroških procesov                                                                                                                                    | Uvoženo s testi                                                                         |
| `tests/snapshots/`                                     | Zlate datoteke za `tests/helpers/goldenSnapshot.ts`                                                                                                                                    | Uvoženo s testi                                                                         |
| `tests/manual/`                                        | datoteke `.http` za ročne klice REST                                                                                                                                                   | Priročnik                                                                               |
| `tests/security/`                                      | Skripti varnostne lupine                                                                                                                                                               | Naprave za ročno/enotno testiranje                                                      |
| `tests/types/`                                         | Pogodbene napeljave na ravni tipa                                                                                                                                                      | —                                                                                       |

Celotna matrika: `CONTRIBUTING.md` → "Izvajanje testov" in [COVERAGE_PLAN.md](../ops/COVERAGE_PLAN.md).

---

## `deploy/` — Kubernetes

| Pot                                                | Namen                                                                                                                              |
| -------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `deploy/helm/omniroute/`                           | Helm grafikon (`Chart.yaml`, `values.yaml`, predloge za uvajanje, storitev, vstop, PVC, skrivnost, konfiguracijski zemljevid)      |
| `deploy/kubernetes/base/`                          | Prilagodite osnovo (imenski prostor, uvajanje, storitev, PVC, konfiguracijski zemljevid, pravilnik omrežja, `secret.example.yaml`) |
| `deploy/kubernetes/overlays/k3s/`, `overlays/k8s/` | Prekrivanja, specifična za gruče (razred shranjevanja, viri, sonde)                                                                |
| `deploy/kubernetes/components/`                    | Privoli Ingress za ingress-nginx ali Traefik, vsak s svojim dovoljenim pravilom NetworkPolicy                                      |

Glej [KUBERNETES_DEPLOYMENT_GUIDE.md](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).

## `docker/` — pomožne slike

| Pot                                 | Namen                                                                                                                         |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `docker/chatgpt-web-codex-browser/` | Brezglava slika brskalnika s proxyjem CDP za spletni izvajalec ChatGPT — glejte [CHATGPT_WEB.md](../providers/CHATGPT_WEB.md) |
| `docker/devin-bridge/`              | Devin bridge slika, datoteka za sestavljanje, mocks in network guard                                                          |
| `docker/vnc-browser/`               | Chromium z VNC za interaktivne seje brskalnika                                                                                |

Glavna slika je koren `Dockerfile`; glej [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md).

## recepti skupnosti `contrib/` — (ni uradno podprto)

| Pot                     | Namen                                                                                                                                                |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `contrib/podman/`       | Podman kvadleti (vsebnik, volumen, omrežje, Redis)                                                                                                   |
| `contrib/vps/`          | VPS `compose.yaml` + `.env.example`                                                                                                                  |
| `contrib/windows/`      | zaganjalniki `.bat` za zagon z blagajne Windows                                                                                                      |
| `contrib/session-sync/` | README za razširitev brskalnika za sinhronizacijo sej drugega proizvajalca — glejte [SESSION-SYNC-EXTENSION.md](../guides/SESSION-SYNC-EXTENSION.md) |

## `examples/`

| Pot                             | Namen                                                                      |
| ------------------------------- | -------------------------------------------------------------------------- |
| `examples/omniroute-cmd-hello/` | Minimalni ukazni vtičnik — glejte [PLUGINS.md](../frameworks/PLUGINS.md)   |
| `examples/plugins/`             | Primeri vtičnikov: langfuse, request-logger, theme-manager, welcome-banner |
| `examples/quickstart/`          | Delčki odjemalca: curl, Node.js (axios), PHP, Python                       |

---

## `.github/` — GitHub integracija

| Pot                                                          | Namen                                                                                                                                                                                                                                                                                  |
| ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `.github/workflows/`                                         | CI (`ci.yml`, `quality.yml`, `build.yml`), varnostni pregledi (`codeql.yml`, `semgrep.yml`, `scorecard.yml`, `dast-smoke.yml`), načrtovani paketi `nightly-*.yml`, objavljanje (`npm-publish.yml`, `docker-publish.yml`, `electron-release.yml`), delovni tokovi izdaje in vzdrževanja |
| `.github/actions/npm-ci-retry/`                              | Sestavljeno dejanje: `npm ci` s predpomnilnikom in ponovnim poskusom                                                                                                                                                                                                                   |
| `.github/actions/prepare-unit-storage/`                      | Sestavljeno dejanje: sprosti prostor na disku izvajalnika, nato pa namesti odvisnosti                                                                                                                                                                                                  |
| `.github/ISSUE_TEMPLATE/`                                    | Obrazci za težave s hrošči, funkcijami in testi                                                                                                                                                                                                                                        |
| `.github/pull_request_template.md`, `PULL_REQUEST_TEMPLATE/` | Privzeta predloga PR in različice bugfix/feature                                                                                                                                                                                                                                       |
| `.github/CODEOWNERS`, `FUNDING.yml`, `dependabot.yml`        | Lastniki kode, sponzorske povezave, posodobitve odvisnosti                                                                                                                                                                                                                             |
| `.github/labels.yml`                                         | Definicije oznak, ki jih uporablja `npm run labels:sync`                                                                                                                                                                                                                               |
| `.github/copilot-instructions.md`                            | navodila GitHub Copilot (površina z navodili agenta)                                                                                                                                                                                                                                   |

zemljevid delovnih mest CI : [QUALITY_GATES.md](QUALITY_GATES.md).

## `.husky/` — git kljuke

| Datoteka     | Namen                                                                                                                                  |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| `pre-commit` | Git identity check, lint-staged, gate manifest, docs sync, any-budget, type-scale ratchet, tracked-artifacts in ui-kit snapshot checks |
| `commit-msg` | `scripts/check/check-ai-attribution.mjs` na sporočilo o objavi                                                                         |
| `pre-push`   | Namerno lahka: preverjanje razumnosti PATH/npm, ki zapusti 0                                                                           |

Čas izvajanja kaveljca v `.husky/_/` se ustvari ob namestitvi in se mu ne sledi.

---

## Namigi za navigacijo

- **Nov sodelavec?** `CONTRIBUTING.md` → `AGENTS.md` → [ARCHITECTURE.md](ARCHITECTURE.md) → [CODEBASE_DOCUMENTATION.md](CODEBASE_DOCUMENTATION.md).
- **Spreminjanje nečesa običajnega** (ponudnik, pot, modul DB, orodje MCP, spretnost A2A )? Sledite [MODIFICATION_SCENARIOS.md](MODIFICATION_SCENARIOS.md).
- **Dodajanje ponudnika?** Najprej preverite [REMOVED_PROVIDERS.md](../reference/REMOVED_PROVIDERS.md), nato navzkrižno preverite [PROVIDER_REFERENCE.md](../reference/PROVIDER_REFERENCE.md).
- **Tečete lokalno?** [SETUP_GUIDE.md](../guides/SETUP_GUIDE.md).
- **Uvajanje?** [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md), [SELF_HOST_GUIDE.md](../getting-started/SELF_HOST_GUIDE.md), [VM_DEPLOYMENT_GUIDE.md](../ops/VM_DEPLOYMENT_GUIDE.md), [FLY_IO_DEPLOYMENT_GUIDE.md](../ops/FLY_IO_DEPLOYMENT_GUIDE.md), [KUBERNETES_DEPLOYMENT_GUIDE.md](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).
- **Izpuščanje?** [RELEASE_CHECKLIST.md](../ops/RELEASE_CHECKLIST.md).
- **Kakovostna vrata niso uspela?** [QUALITY_GATES.md](QUALITY_GATES.md) in [QUALITY_GATE_PLAYBOOK.md](../ops/QUALITY_GATE_PLAYBOOK.md).

# Repository Map (Suomi)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/REPOSITORY_MAP.md) · 🇪🇹 [am](../../../am/docs/architecture/REPOSITORY_MAP.md) · 🇸🇦 [ar](../../../ar/docs/architecture/REPOSITORY_MAP.md) · 🇦🇿 [az](../../../az/docs/architecture/REPOSITORY_MAP.md) · 🇧🇬 [bg](../../../bg/docs/architecture/REPOSITORY_MAP.md) · 🇧🇩 [bn](../../../bn/docs/architecture/REPOSITORY_MAP.md) · 🇧🇦 [bs](../../../bs/docs/architecture/REPOSITORY_MAP.md) · 🇨🇿 [cs](../../../cs/docs/architecture/REPOSITORY_MAP.md) · 🇩🇰 [da](../../../da/docs/architecture/REPOSITORY_MAP.md) · 🇩🇪 [de](../../../de/docs/architecture/REPOSITORY_MAP.md) · 🇬🇷 [el](../../../el/docs/architecture/REPOSITORY_MAP.md) · 🇪🇸 [es](../../../es/docs/architecture/REPOSITORY_MAP.md) · 🇪🇪 [et](../../../et/docs/architecture/REPOSITORY_MAP.md) · 🇮🇷 [fa](../../../fa/docs/architecture/REPOSITORY_MAP.md) · 🇫🇷 [fr](../../../fr/docs/architecture/REPOSITORY_MAP.md) · 🇮🇪 [ga](../../../ga/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [gu](../../../gu/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [ha](../../../ha/docs/architecture/REPOSITORY_MAP.md) · 🇮🇱 [he](../../../he/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [hi](../../../hi/docs/architecture/REPOSITORY_MAP.md) · 🇭🇷 [hr](../../../hr/docs/architecture/REPOSITORY_MAP.md) · 🇭🇺 [hu](../../../hu/docs/architecture/REPOSITORY_MAP.md) · 🇦🇲 [hy](../../../hy/docs/architecture/REPOSITORY_MAP.md) · 🇮🇩 [id](../../../id/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [ig](../../../ig/docs/architecture/REPOSITORY_MAP.md) · 🇮🇹 [it](../../../it/docs/architecture/REPOSITORY_MAP.md) · 🇯🇵 [ja](../../../ja/docs/architecture/REPOSITORY_MAP.md) · 🇬🇪 [ka](../../../ka/docs/architecture/REPOSITORY_MAP.md) · 🇰🇭 [km](../../../km/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [kn](../../../kn/docs/architecture/REPOSITORY_MAP.md) · 🇰🇷 [ko](../../../ko/docs/architecture/REPOSITORY_MAP.md) · 🇱🇹 [lt](../../../lt/docs/architecture/REPOSITORY_MAP.md) · 🇱🇻 [lv](../../../lv/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [ml](../../../ml/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [mr](../../../mr/docs/architecture/REPOSITORY_MAP.md) · 🇲🇾 [ms](../../../ms/docs/architecture/REPOSITORY_MAP.md) · 🇲🇹 [mt](../../../mt/docs/architecture/REPOSITORY_MAP.md) · 🇲🇲 [my](../../../my/docs/architecture/REPOSITORY_MAP.md) · 🇳🇵 [ne](../../../ne/docs/architecture/REPOSITORY_MAP.md) · 🇳🇱 [nl](../../../nl/docs/architecture/REPOSITORY_MAP.md) · 🇳🇴 [no](../../../no/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [or](../../../or/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [pa](../../../pa/docs/architecture/REPOSITORY_MAP.md) · 🇵🇭 [phi](../../../phi/docs/architecture/REPOSITORY_MAP.md) · 🇵🇱 [pl](../../../pl/docs/architecture/REPOSITORY_MAP.md) · 🇵🇹 [pt](../../../pt/docs/architecture/REPOSITORY_MAP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/REPOSITORY_MAP.md) · 🇷🇴 [ro](../../../ro/docs/architecture/REPOSITORY_MAP.md) · 🇷🇺 [ru](../../../ru/docs/architecture/REPOSITORY_MAP.md) · 🇱🇰 [si](../../../si/docs/architecture/REPOSITORY_MAP.md) · 🇸🇰 [sk](../../../sk/docs/architecture/REPOSITORY_MAP.md) · 🇸🇮 [sl](../../../sl/docs/architecture/REPOSITORY_MAP.md) · 🇷🇸 [sr](../../../sr/docs/architecture/REPOSITORY_MAP.md) · 🇸🇪 [sv](../../../sv/docs/architecture/REPOSITORY_MAP.md) · 🇰🇪 [sw](../../../sw/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [ta](../../../ta/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [te](../../../te/docs/architecture/REPOSITORY_MAP.md) · 🇹🇭 [th](../../../th/docs/architecture/REPOSITORY_MAP.md) · 🇹🇷 [tr](../../../tr/docs/architecture/REPOSITORY_MAP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/REPOSITORY_MAP.md) · 🇵🇰 [ur](../../../ur/docs/architecture/REPOSITORY_MAP.md) · 🇺🇿 [uz](../../../uz/docs/architecture/REPOSITORY_MAP.md) · 🇻🇳 [vi](../../../vi/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [yo](../../../yo/docs/architecture/REPOSITORY_MAP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/REPOSITORY_MAP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/REPOSITORY_MAP.md)

---

> **Mikä asuu missä: jokainen jäljitetty ylätason hakemisto ja juuritiedosto, yksirivinen tarkoitus.**
>
> Käytä tätä karttaa löytääksesi reittisi koodikannassa ja seuraa sitten linkkejä erityisiin asiakirjoihin. Tiedostojen määrä tulee `git ls-files` ja muuttuu melkein jokaisen julkaisun myötä. Käsittele niitä suuruusluokkia.

## Huipputason puu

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

Paikalliset, luodut tai yksityiset polut (kaikki gitifioidut, ei koskaan sitoutuneet, ei kuvattu tarkemmin):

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

## Juuritiedostot

Kaikki seuratut tiedostot arkiston juuressa (`git ls-files | grep -v /`) ryhmiteltynä funktion mukaan.

### Projektin dokumentaatio

| Tiedosto                 | Tarkoitus                                                                           |
| ------------------------ | ----------------------------------------------------------------------------------- |
| `README.md`              | Aloitussivu: ominaisuuksien yleiskatsaus, pika-aloitus, asennustavat                |
| `CHANGELOG.md`           | Julkaisukohtainen muutosloki (fragmentit `changelog.d/` on taitettu tähän)          |
| `ROADMAP.md`             | Julkinen tiekartta                                                                  |
| `LICENSE`                | MIT lisenssi                                                                        |
| `THIRD_PARTY_NOTICES.md` | Huomioita niputetusta kolmannen osapuolen koodista (esimerkiksi wreq-js-sidoksista) |
| `CONTRIBUTING.md`        | Osallistujan opas: asennus, tavanomaiset sitoumukset, testimatriisi, PR -kulku      |
| `SECURITY.md`            | Haavoittuvuusraportointikäytäntö                                                    |
| `CODE_OF_CONDUCT.md`     | Yhteisön käyttäytymisen odotukset                                                   |
| `llm.txt`                | Pelkkä teksti -projektin yhteenveto LLM indeksoijille ja avustajille                |

### AI-avustajan ohjeet

| Tiedosto    | Tarkoitus                                                                                     |
| ----------- | --------------------------------------------------------------------------------------------- |
| `AGENTS.md` | Yksi totuuden lähde jokaiselle AI assistentille: sopimukset, laadukkaat portit, kovat säännöt |
| `CLAUDE.md` | Claude Code -kohtaiset deltat; tuonti `AGENTS.md`                                             |
| `GEMINI.md` | Kaksosille ominaiset deltat; osoittaa takaisin `AGENTS.md`                                    |

Sisäkkäisiä oppaita on myös niiden kuvaaman koodin vieressä: `open-sse/services/AGENTS.md` ja `src/lib/db/AGENTS.md`.

### Pakettiluettelot ja Node-työkaluketju

| Tiedosto                   | Tarkoitus                                                                                         |
| -------------------------- | ------------------------------------------------------------------------------------------------- |
| `package.json`             | npm-luettelo: komentosarjat, riippuvuudet, `engines`, `workspaces`, julkaistu `files`             |
| `package-lock.json`        | Lukittu riippuvuuspuu                                                                             |
| `pnpm-workspace.yaml`      | pnpm-työtilaluettelo (`packages/*`, `open-sse`) ja alkuperäisten rakennusten sallittujen luettelo |
| `.npmrc` / `.npmignore`    | npm config ja julkaise poissulkemiset                                                             |
| `.node-version` / `.nvmrc` | Solmun version nastat versionhallintaa varten                                                     |
| `flake.nix` / `flake.lock` | Nix dev -kuori ja sen lukko                                                                       |
| `Makefile`                 | `make` -pikakuvakkeet, jotka siirtävät npm-skripteihin                                            |

### TypeScript, Next.js ja docs build

| Tiedosto                                  | Tarkoitus                                                                       |
| ----------------------------------------- | ------------------------------------------------------------------------------- |
| `tsconfig.json`                           | TypeScript -peruskonfiguraatio ja polun aliakset (`@/*`, `@omniroute/open-sse`) |
| `tsconfig.typecheck-core.json`            | `npm run typecheck:core` siivu                                                  |
| `tsconfig.typecheck-noimplicit-core.json` | `npm run typecheck:noimplicit:core` (tiukka `noImplicitAny`) siivu              |
| `tsconfig.typecheck-api.json`             | API-reitin tyyppitarkistusosuus (`scripts/check/check-api-typecheck.mjs`)       |
| `tsconfig.typecheck-dashboard.json`       | Kojelaudan tyyppitarkistusosio (`npm run check:dashboard-typecheck`)            |
| `tsconfig.build.json`                     | Tuotannon tyyppitarkastus (`npm run typecheck:build`, `check:build-typecheck`)  |
| `tsconfig.mitm.json`                      | `scripts/build/buildMitm.mjs`:n käyttämä MITM build config                      |
| `next.config.mjs`                         | Next.js 16 config (erillinen lähtö, rakennusprofiilien aliakset)                |
| `source.config.ts`                        | Fumadocs `defineDocs` config: mitkä `docs/` osat käännetään `/docs` ksi         |
| `postcss.config.mjs`                      | PostCSS / Tailwind putki                                                        |

### Nukkaaminen ja muotoilu

| Tiedosto                                  | Tarkoitus                                                                                                                      |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `eslint.config.mjs`                       | Pää ESLint litteä konfiguraatio (`npm run lint`, `config/quality/eslint-suppressions.json`)                                    |
| `eslint.complexity-ratchets.config.mjs`   | Itsenäinen konfiguraatio, jota monimutkaisuuden ja kognitiivisen monimutkaisuuden räikkärit käyttävät yhdessä ESLint kierrossa |
| `eslint.complexity.config.mjs`            | Itsenäinen konfiguraatio, jossa on vain ydin `complexity` + `max-lines-per-function` (testeissä käytetty)                      |
| `prettier.config.mjs` / `.prettierignore` | Prettier säännöt ja poikkeukset                                                                                                |
| `.editorconfig`                           | Editorin oletusasetukset (2 välilyönnin sisennys)                                                                              |
| `.markdownlint.json`                      | neuvoa-antava nukka (`npm run lint:md`)                                                                                        |
| `.vale.ini`                               | Advisory proosa lint (`npm run lint:prose`), sanasto `.vale/`                                                                  |

### Testit, arviointi ja kattavuus

| Tiedosto                      | Tarkoitus                                                                                         |
| ----------------------------- | ------------------------------------------------------------------------------------------------- |
| `vitest.config.ts`            | jsdom Vitest -sarja: `npm run test:vitest:ui` (kojelaudan `.tsx`, koukut, memory/skills -testit)  |
| `vitest.mcp.config.ts`        | Node Vitest -paketti: `npm run test:vitest` (MCP palvelin, autoCombo, yhdistelmä, API `.spec.ts`) |
| `vitest.quarantine.config.ts` | Suorittaa `config/quality/vitest-exclusions.json`:ssa luetellut karanteenitiedostot               |
| `vitest.e2e-live.config.ts`   | Live-palvelin Vitest sarjat (`tests/e2e/ecosystem.test.ts`, `tests/e2e/protocol-clients.test.ts`) |
| `playwright.config.ts`        | Playwright E2E (`tests/e2e/**/*.spec.ts`, `npm run test:e2e`)                                     |
| `stryker.conf.mjs`            | Stryker - mutaatiotestaus (`npm run test:mutation`; laskee `tap.testFiles` : stä `mutate`)        |
| `stryker.disablebail.mjs`     | Stryker-versio ilman sankaa, testi-redundanssimittaukseen                                         |
| `promptfooconfig.yaml`        | promptfoo LLM-tietoturvaohjelmisto                                                                |
| `codecov.yml`                 | Codecov-päivityspeittoasetukset                                                                   |

### Docker ja käyttöönotto

| Tiedosto                          | Tarkoitus                                                                        |
| --------------------------------- | -------------------------------------------------------------------------------- |
| `Dockerfile`                      | Monivaiheinen kuva (`builder` → `runner-base` → `runner-web` / `runner-cli*`)    |
| `Dockerfile.bun`                  | Vaihtoehtoinen kuva Bun ajon aikana (rakennut `docker-publish.yml`)              |
| `docker-compose.yml`              | Oletuskirjoitus profiileilla (kanta, verkko, cli, isäntä, muisti, cliproxyapi,…) |
| `docker-compose.prod.yml`         | Erillinen tuotantotilannekuvan esiintymä portissa 20130                          |
| `docker-compose.selfhost.yml`     | Yhden komennon loopback-itseisäntä (pareja `.env.selfhost.example` kanssa)       |
| `docker-compose.ollama-local.yml` | Docker OmniRoute puhumassa isäntänatiivi Ollama lle                              |
| `.dockerignore`                   | Docker build-kontekstin poissulkemiset                                           |
| `fly.toml`                        | Fly.io-sovelluksen kokoonpano (portti 20128, `/data` -volyymi)                   |

### Turvallisuus-, toimitusketju- ja tietovarastobotit

| Tiedosto                                     | Tarkoitus                                                                  |
| -------------------------------------------- | -------------------------------------------------------------------------- |
| `.gitleaks.toml`                             | gitleaks salaisen skannauksen säännöt ja sallitut luettelot                |
| `.trivyignore`                               | Sallittujen kuvien skannauksen hyväksytyt riskien estykset                 |
| `.zizmor.yml`                                | zizmor GitHub Actions security-audit config                                |
| `socket.yml`                                 | Socket.dev-sovelluksen konfiguraatio (polku ohittaa; ei CI -porttia)       |
| `sonar-project.properties`                   | SonarQube/SonarCloud projektin asetukset                                   |
| `knip.json`                                  | Knip unused files/exports/deps config (syötteet `npm run check:dead-code`) |
| `.size-limit.json`                           | Paketin kokoiset budjetit                                                  |
| `.mergify.yml`                               | Yhdistä yhdistämisjonon kokoonpano                                         |
| `.coderabbit.yaml`                           | CodeRabbit review config                                                   |
| `.cbmignore`                                 | Ohita koodikanta-muisti-mcp-koodiindeksin luettelo                         |
| `.gitignore` / `.gitattributes` / `.mailmap` | Ohita säännöt, skriptien LF -rivinpäätteet, kanoniset tekijän identiteetit |

### Ympäristömallit, tila ja syötteet

| Tiedosto                    | Tarkoitus                                                                         |
| --------------------------- | --------------------------------------------------------------------------------- |
| `.env.example`              | Malli kopioitiin `.env` ensimmäisen asennuksen yhteydessä; viiteluettelo env vars |
| `.env.selfhost.example`     | Malli `docker-compose.selfhost.yml`                                               |
| `.env.homolog.example`      | Homologoinnin juoksijan malli (`npm run homolog`)                                 |
| `.env.devin-bridge.example` | Esimerkki env-tiedostosta Devin -sillan asennukselle                              |
| `.i18n-state.json`          | Inkrementaalinen käännöstila (lähdetiiviste dokumentin ja maan mukaan)            |
| `news.json`                 | Kojelaudan lukema lokalisoitu ilmoitussyöte (skeema v2).                          |

---

## `src/` — Next.js sovellus

Noin 4 550 jäljitettyä tiedostoa. Polun alias `@/*` → `src/*`.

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

| Polku                                                               | Tarkoitus                                                                                                                                                                                             |
| ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `app/api/v1/`                                                       | Julkinen OpenAI-yhteensopiva API: chat, täydennykset, vastaukset, viestit, upotukset, kuvat, ääni, videot, musiikki, uudelleensijoitus, valvonta, haku, tiedostot, erät, ws, mallit,…                 |
| `app/api/v1beta/`                                                   | Gemini-tyyliset päätepisteet                                                                                                                                                                          |
| `app/api/` (muut kansiot)                                           | Hallinta- ja järjestelmänvalvojareitit: palveluntarjoajat, yhdistelmät, asetukset, avaimet, käyttö, lokit, mcp, a2a, acp, muisti, taidot, evals, webhookit, tunnelit, laajennukset, tutka, työkalut,… |
| `app/api/tools/agent-bridge/`                                       | AgentBridge REST API — katso [AGENTBRIDGE.md](../frameworks/AGENTBRIDGE.md)                                                                                                                           |
| `app/api/tools/traffic-inspector/`                                  | Liikennetarkastaja REST API — katso [TRAFFIC_INSPECTOR.md](../frameworks/TRAFFIC_INSPECTOR.md)                                                                                                        |
| `app/(dashboard)/dashboard/`                                        | Yksi kansio per kojelautaosio (palveluntarjoajat, yhdistelmät, lokit, käyttö, kustannukset, välimuisti, pakkaus, muisti, leikkipaikka, hakutyökalut, asetukset, työkalut jne.)                        |
| `app/(dashboard)/home/`                                             | Aloitusnäyttö ja sen widgetit                                                                                                                                                                         |
| `app/docs/`                                                         | Asiakirjojen katseluohjelma renderöi `source.config.ts`:ssa luetellut Fumadocs-osiot                                                                                                                  |
| `app/layout.tsx`, `page.tsx`, `manifest.ts`, `globals.css`          | Juuriasettelu, juurimerkintä (uudelleenohjaukset), PWA -luettelo, globaali CSS                                                                                                                        |
| `app/error.tsx`, `global-error.tsx`, `not-found.tsx`, `loading.tsx` | Virherajat ja varautumiset                                                                                                                                                                            |

API -reitit seuraavat `Route → CORS → Zod validation → optional auth → policy → handler`:tä; katso [ARCHITECTURE.md](ARCHITECTURE.md) ja [API_REFERENCE.md](../reference/API_REFERENCE.md).

Tutkanäytöt ovat oletusarvoisesti näkyvissä. Syötteen synkronointi alkaa, kun olet antanut suostumuksen Tutka- tai Free Tiers -näytöltä. Katso [Tutkan aktivointi](../frameworks/RADAR.md#flag-radar_enabled-default-off).

### `src/lib/` — -palvelinkirjastot

Noin 90 alikansiota ja noin 90 huipputason moduulia. Pääryhmät:

| Alue                                  | Kansiot / tiedostot                                                                                                 | Syvä sukellus                                                                                                                                  |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Tietokanta                            | `db/` — verkkotunnuksen moduulit, `migrations/`, `adapters/`, `repositories/`, `migrationRunner/`                   | [`src/lib/db/AGENTS.md`](../../src/lib/db/AGENTS.md), [DATABASE_GUIDE.md](../ops/DATABASE_GUIDE.md)                                            |
| Käyttö, kiintiö ja kulutus            | `usage/`, `quota/`, `spend/`                                                                                        | [QUOTA_SHARE.md](../routing/QUOTA_SHARE.md), [COST_TRACKING.md](../guides/COST_TRACKING.md)                                                    |
| Toimittajat ja mallit                 | `providers/`, `providerModels/`, `modelValidation/`, `catalog/`, `radar/`, `freeProxyProviders/`                    | [RADAR.md](../frameworks/RADAR.md), [MODEL-VALIDATION.md](../guides/MODEL-VALIDATION.md)                                                       |
| OAuth ja valtakirjat                  | `oauth/` (palveluntarjoajat/, palvelut/, utils/), `zed-oauth/`, `copilot/`, `cursor/`, `credentialHealth/`          | `resolvePublicCred()` (operaattorin dokumentti, ei toimiteta julkisesti)                                                                       |
| Turvallisuus ja hallinto              | `guardrails/`, `compliance/`, `pii/`, `security/`                                                                   | [GUARDRAILS.md](../security/GUARDRAILS.md), [COMPLIANCE.md](../security/COMPLIANCE.md)                                                         |
| Agentin ominaisuudet                  | `a2a/`, `acp/`, `cloudAgent/`, `memory/`, `skills/`, `agentSkills/`                                                 | [AGENT_PROTOCOLS_GUIDE.md](../frameworks/AGENT_PROTOCOLS_GUIDE.md), [MEMORY.md](../frameworks/MEMORY.md), [SKILLS.md](../frameworks/SKILLS.md) |
| Lisäosat ja palvelut                  | `plugins/`, `services/` (sulautettujen palvelujen asentajat ja valvoja)                                             | [PLUGINS.md](../frameworks/PLUGINS.md), [EMBEDDED-SERVICES.md](../frameworks/EMBEDDED-SERVICES.md)                                             |
| Reititys ja joustavuus                | `combos/`, `routing/`, `resilience/`, `reasoningRouting/`, `promptCache/`                                           | [RESILIENCE_GUIDE.md](RESILIENCE_GUIDE.md)                                                                                                     |
| Välityspalvelimet ja verkostoituminen | `proxyHealth/`, `proxySubscription/`, `proxyRelay/`, `proxyEvents/`, tunnelimoduulit                                | [PROXY_GUIDE.md](../ops/PROXY_GUIDE.md), [TUNNELS_GUIDE.md](../ops/TUNNELS_GUIDE.md)                                                           |
| Työt ja aikataulut                    | `jobs/`, `jobRegistry/`, `warmupScheduler/`                                                                         |                                                                                                                                                |
| Havaittavuus ja vienti                | `monitoring/`, `logExport/`, `webhooks/`, `audit/`, `events/`                                                       | [LOG-EXPORT.md](../frameworks/LOG-EXPORT.md), [WEBHOOKS.md](../frameworks/WEBHOOKS.md)                                                         |
| CLI ja IDE -integraatio               | `cliTools/`, `cli-helper/`, `vscode/`, `inspector/`, `versionManager/`                                              | [CLI-TOOLS.md](../reference/CLI-TOOLS.md), [VSCODE-COPILOT.md](../guides/VSCODE-COPILOT.md)                                                    |
| Kontekstilähteet                      | `localCorpus/`, `notion/`, `obsidian/`                                                                              | [LOCAL_CORPUS_CONTEXT.md](../frameworks/LOCAL_CORPUS_CONTEXT.md)                                                                               |
| Muut ominaisuudet                     | `evals/`, `playground/`, `gamification/`, `telegram/`, `conductor/`, `batches/`, `deploy/`, `transfer/`, `sync/`, … | [EVALS.md](../frameworks/EVALS.md), [PLAYGROUND_STUDIO.md](../frameworks/PLAYGROUND_STUDIO.md)                                                 |

Huipputason moduulit, jotka kannattaa tietää:

| Tiedosto                                                       | Tarkoitus                                                        |
| -------------------------------------------------------------- | ---------------------------------------------------------------- |
| `cacheLayer.ts`, `idempotencyLayer.ts`, `semanticCache.ts`     | Vastauksen välimuisti ja idempotenssi                            |
| `webhookDispatcher.ts`                                         | HMAC-allekirjoitettu webhook-toimitus                            |
| `cloudflaredTunnel.ts`, `ngrokTunnel.ts`, `tailscaleTunnel.ts` | Tunnelien ylläpitäjät                                            |
| `tokenHealthCheck*.ts`, `tokenRefreshCircuit.ts`               | Taustavaltuuksien terveystarkastukset ja päivityspiiri           |
| `streamingPiiTransform.ts`, `streamingCredentialTransform.ts`  | Suoratoistovastauspuhdistusaineet                                |
| `gracefulShutdown.ts`, `serverLifecycle.ts`                    | Prosessin elinkaari                                              |
| `*.stub.ts`                                                    | Rakennusprofiilin osat on vaihdettu aliaksilla `next.config.mjs` |

### `src/lib/db/` — -tietokanta

| Polku                 | Tarkoitus                                                                                                                      |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `db/core.ts`          | `getDbInstance()` singleton (WAL journaling)                                                                                   |
| `db/migrations/`      | Numeroidut, idempotentit `.sql` -siirrot (236 tiedostoa kirjoitushetkellä; `check-migration-numbering.mjs` vartioi numerointi) |
| `db/migrationRunner/` | Muuttoliikkeen juoksija                                                                                                        |
| `db/adapters/`        | SQLite -ohjainsovittimet (better-sqlite3, node:sqlite, bun:sqlite, sql.js)                                                     |
| `db/repositories/`    | SQLite arkiston toteutukset (kombot, leikkikentän esiasetukset, reititysasetukset)                                             |
| `db/<domain>.ts`      | Noin 175 verkkotunnusmoduulia (palveluntarjoajat, yhdistelmät, apiKeys, asetukset, käyttö jne.) — tuo ne aina suoraan          |

### `src/domain/`, `src/server/`, `src/shared/`

| Polku                                                          | Tarkoitus                                                                                                                                          |
| -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `domain/policyEngine.ts`                                       | Politiikkamoottori                                                                                                                                 |
| `domain/fallbackPolicy.ts`, `lockoutPolicy.ts`, `costRules.ts` | Varapäätökset, työsulkupolitiikka, kustannussäännöt                                                                                                |
| `domain/quotaCache*.ts`, `quotaSnapshot*.ts`                   | Kiintiön välimuisti ja tilannekuvan pysyvyys                                                                                                       |
| `domain/assessment/`                                           | Mallin arviointi (arvioija, luokittelija, itsensä parantaja)                                                                                       |
| `server/authz/`                                                | Valtuutusputki ja reittisuoja (`routeGuard.ts`) — katso [AUTHZ_GUIDE.md](AUTHZ_GUIDE.md), [ROUTE_GUARD_TIERS.md](../security/ROUTE_GUARD_TIERS.md) |
| `server/origin/`, `server/cors/`                               | Public/MCP/WS alkuperäresoluutio ja CORS — katso [CORS.md](../security/CORS.md)                                                                    |
| `server/ws/`                                                   | Live kojelaudan WebSocket -palvelin                                                                                                                |
| `shared/components/`                                           | Kojelaudan komponentit ja sovittimet `packages/ui-kit` — kautta, katso [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)                                        |
| `shared/constants/`                                            | Palveluntarjoajan luettelo (`providers.ts`), reititysstrategiat, CLI -työkalut, kuvakekartta, ylävirran otsikon estoluettelo,…                     |
| `shared/validation/`                                           | Zod -skeemoja ja validointiapulaisia                                                                                                               |
| `shared/utils/`                                                | Katkaisija, API-avaimen todennus, haun aikakatkaisut, ominaisuusliput,…                                                                            |
| `shared/middleware/`, `network/`, `services/`, `hooks/`        | Chat-pääsyn väliohjelmistot, verkkoapuohjelmat, asiakaspalvelut, React -koukut                                                                     |

---

## `open-sse/` — -suoratoistomoottorin työtila

npm työtila `@omniroute/open-sse` (noin 2 390 jäljitettyä tiedostoa). Se käsittelee pyyntöjä ja suorittaa palveluntarjoajan. Yleiskatsaus: [OPEN_SSE_ARCHITECTURE.md](../frameworks/OPEN_SSE_ARCHITECTURE.md).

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

| Polku                                                                                          | Tarkoitus                                                                                                                                                        |
| ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `combo.ts` + `combo/`                                                                          | Yhdistelmäreititysstrategiat — katso [AUTO-COMBO.md](../routing/AUTO-COMBO.md)                                                                                   |
| `autoCombo/`                                                                                   | Auto-Combo-pisteytys ja tilapaketit                                                                                                                              |
| `accountFallback.ts` + `accountFallback/`                                                      | Kytkennän jäähdytys ja mallin lukitus — katso [RESILIENCE_GUIDE.md](RESILIENCE_GUIDE.md)                                                                         |
| `rateLimitManager.ts` + `rateLimitManager/`                                                    | Rate-limit-seuranta ja otsikon jäsentäminen                                                                                                                      |
| `compression/`                                                                                 | Kompressiomoottorit (`engines/`), sääntöpaketit (`rules/`), `eval/`, `harness/`, `riskGate/` — katso [COMPRESSION_GUIDE.md](../compression/COMPRESSION_GUIDE.md) |
| `tokenRefresh/`, `usage/`, `cache/`, `admission/`, `sessionPool/`, `codexAccount/`, `routing/` | Tokenin päivitys, käyttölaskenta, välimuisti, sisäänpääsykaistat, istuntovarastot, Codex -tilit, reititysapuohjelmat                                             |
| `__tests__/`                                                                                   | Samassa paikassa sijaitsevat Vitest -sviitit ( Vitest -kokoonpanojen keräämät)                                                                                   |
| `AGENTS.md`                                                                                    | Agenttiopas tälle kansiolle                                                                                                                                      |

Kuvio: suuri moduuli `X.ts` kansion `X/` vieressä tarkoittaa, että moduuli on jaettu pienempiin tiedostoihin (`handlers/chatCore.ts` + `handlers/chatCore/`, `services/combo.ts` + `services/combo/`).

### `open-sse/mcp-server/`

| Polku                 | Tarkoitus                                                                                            |
| --------------------- | ---------------------------------------------------------------------------------------------------- |
| `server.ts`           | MCP palvelimen elinkaari                                                                             |
| `httpTransport.ts`    | Suoratoistavat HTTP ja SSE -siirrot                                                                  |
| `scopeEnforcement.ts` | Työkalukohtaiset tarkistukset                                                                        |
| `audit.ts`            | Työkalukutsun tarkastusloki                                                                          |
| `schemas/`            | Työkalun määritelmät ja laajuudet                                                                    |
| `tools/`              | Työkalujen toteutukset (muisti, taidot, pakkaus jne.)                                                |
| `toolSearch/`         | Työkaluhaku                                                                                          |
| `README.md`           | Sisäinen arkkitehtuuri muistiinpanoja; koko luettelo on [MCP-SERVER.md](../frameworks/MCP-SERVER.md) |

---

## `packages/` — npm työtilat

| Polku                    | Tarkoitus                                                                                                                                                                                                                                                                                                                                   |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/ui-kit/`       | `@omniroute/ui-kit`: myyjän tuottama tilannekuva Keak CI UI Kitistä, käytetty lähteenä. `UPSTREAM.md` kiinnittää alkupään vahvistuksen, `PATCHES.md` listaa paikalliset korjaustiedostot. `src/` synkronoidaan vain `scripts/dev/sync-ui-kit.sh` ja sitä suojaa `npm run check:ui-kit-snapshot`. Katso [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) |
| `packages/browser-pool/` | `@omniroute/browser-pool`: selain-pool-rajapinnat ja toteutus (`packages/browser-pool/src/index.ts`, `packages/browser-pool/src/interfaces.ts`). Listattu kielellä `workspaces`; yhdyskäytävän käyttämä ajonaikainen selainvarasto sijaitsee `open-sse/services/`:ssä                                                                       |

## `@omniroute/` — erikseen julkaistut paketit

Nämä eivät ole npm-työtiloja. Jokaisella on oma `package.json` ja lockfile; kansio toimitetaan `omniroute` tarball-tiedostossa (`files: ["@omniroute/"]`).

| Polku                            | Tarkoitus                                                                                                                                  |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `@omniroute/opencode-plugin/`    | OpenCode -laajennus (mallin etsintä, `/connect` auth); käyttää `omniroute setup-opencode` — katso [OPENCODE.md](../frameworks/OPENCODE.md) |
| `@omniroute/opencode-plugin-v2/` | OpenCode -laajennus v2:lle Promise API — katso [OPENCODE-V2-PLUGIN.md](../guides/OPENCODE-V2-PLUGIN.md)                                    |
| `@omniroute/opencode-provider/`  | Staattinen konfigurointigeneraattori; merkitty vanhentuneeksi omassa `package.json` `opencode-plugin` n hyväksi                            |

---

## `bin/` — CLI ja ops-skriptit

| Polku                                                                       | Tarkoitus                                                                                                              |
| --------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `omniroute.mjs`                                                             | Pääsyöte CLI (`omniroute serve`, `setup`, `doctor`, `providers`, `combo`, …)                                           |
| `reset-password.mjs`                                                        | `omniroute-reset-password` binääri                                                                                     |
| `mcp-server.mjs`                                                            | MCP stdio -sisääntulopiste                                                                                             |
| `antigravity-bridge.mjs`, `chatgpt-web-codex-mcp.mjs`                       | Apusilta / MCP -tulopisteet                                                                                            |
| `aliasResolver.mjs`, `aliasResolverHook.mjs`                                | ESM Resolution Hook, joka kartoittaa tsconfig-polun aliakset globaaleja asennuksia varten                              |
| `nodeRuntimeSupport.mjs`                                                    | Tuettu Node.js version tarkistus                                                                                       |
| `snapshot-data.sh`, `restore-data.sh`, `restore-policies.sh`, `rollback.sh` | Itseisännöivien tapausten palautusskriptit (jaa `_ops-common.sh`)                                                      |
| `cold-start-bench.sh`                                                       | Kylmäkäynnistyksen vertailuarvo — katso [PERF_BASELINE.md](../ops/PERF_BASELINE.md)                                    |
| `cli/commands/`                                                             | Yksi moduuli per CLI komento (noin 100, mukaan lukien `setup-*` integraatiot)                                          |
| `cli/api-commands/`                                                         | Luonut `docs/openapi.yaml` :sta `npm run build:cli-api` — Älä muokkaa                                                  |
| `cli/locales/`                                                              | CLI -viestiluettelot (67 aluetta)                                                                                      |
| `cli/tui/`, `cli/tui-components/`                                           | Terminaali UI                                                                                                          |
| `cli/tray/`                                                                 | Järjestelmäalusta ja automaattinen käynnistys (Windows PowerShell -taustajärjestelmä, macOS/Linux:n järjestelmäpalkki) |
| `cli/runtime/`                                                              | Natiivi ajonaikainen resoluutio (`sqliteRuntime.mjs`, `magicBytes.mjs`), prosessin valvoja                             |
| `cli/*.mjs`                                                                 | Jaetut apuohjelmat (args, API asiakas, data dir, salaus, palveluntarjoajan varasto, asetussäilö,…)                     |
| `cli/README.md`, `cli/CONVENTIONS.md`                                       | CLI sisäosat ja käytännöt                                                                                              |

Katso [CLI-TOOLS.md](../reference/CLI-TOOLS.md) ja [CLI-COMPANION.md](../guides/CLI-COMPANION.md).

## `electron/` — työpöytäsovellus

| Polku                                                      | Tarkoitus                                                                      |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------ |
| `main.js`                                                  | Electron pääprosessi (ikkuna, sulautettu palvelin, lokero, päivitykset)        |
| `preload.js`                                               | IPC -silta alttiina renderöijalle                                              |
| `lib/`                                                     | Ikkunan elinkaari, palvelimen valmius, terveydenhuolto, etäpalvelinasetukset   |
| `remoteServerPrompt*.js`, `assets/remoteServerPrompt.html` | Etäpalvelimen kehoteikkuna                                                     |
| `processTree.js`, `sqlite-inspection.js`                   | Lapsiprosessien siivous- ja SQLite -tarkastusapulaiset                         |
| `package.json` / `package-lock.json`                       | elektronien rakentajan konfiguraatio ja Electron riippuvuudet                  |
| `assets/`                                                  | Sovellus - ja tarjotinkuvakkeet (`.ico`, `.icns`, `.png`)                      |
| `README.md`                                                | Sisäiset huomautukset — katso [ELECTRON_GUIDE.md](../guides/ELECTRON_GUIDE.md) |

## `public/` — staattinen omaisuus

| Polku                                       | Tarkoitus                                                                                                                           |
| ------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `providers/`                                | Palveluntarjoajan logot ladattu tunnuksella (`/providers/<id>.svg`); alkuperä `config/quality/provider-assets-provenance.jsonl`:ssä |
| `favicon.*`, `apple-touch-icon.*`, `icon-*` | Selain ja PWA kuvakkeet                                                                                                             |
| `sw.js`                                     | Palvelutyöntekijä — katso [PWA_GUIDE.md](../guides/PWA_GUIDE.md)                                                                    |
| `openapi.yaml`                              | Kopio `docs/openapi.yaml` :sta, jonka on luonut `npm run gen:public-openapi`                                                        |
| `images/`, `sponsors/`, `deyin.svg`         | Tasokaaviot, sponsoribanneri, README taideteoksia                                                                                   |

## `skills/` — Agenttitaidot

46 taitoa, yksi kansio kussakin `SKILL.md` (`cli-*`, `omni-*`, `config-codex-cli`, `ponytail`), plus `skills/README.md`. `src/lib/agentSkills/catalog.ts` lukee ne ajon aikana ja paljastaa ne `/api/agent-skills`, MCP ja A2A kautta. Useimmat luettelot ovat `src/lib/agentSkills/generator.ts` :n luomia (`scripts/skills/generate-agent-skills.mjs`; `npm run check:agent-skills-sync` tarkistaa ajautumisen). Katso [AGENT-SKILLS.md](../frameworks/AGENT-SKILLS.md).

---

## `scripts/` — -rakenne, portit ja työkalut

Noin 435 seurattua tiedostoa. Uudet skriptit menevät johonkin `AGENTS.md`:n sallimista alikansioista; kertakoodi menee `scripts/ad-hoc/` hen.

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

Usein käytetyt sisääntulokohdat:

| Käsikirjoitus                                                       | Tarkoitus                                                                                                     |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `dev/run-next.mjs`                                                  | `npm run dev` / `npm start` juoksija                                                                          |
| `build/build-next-isolated.mjs`                                     | Muodostaa Next.js alkuperäisen riippuvuustarkistuksen jälkeen `npm run build` ssä ja `npm run build:fast` ssä |
| `build/colocate-standalone.mjs`                                     | Kokoaa itsenäiset työntekijät sen jälkeen, kun Next.js onnistuu `npm run build` ssä                           |
| `build/prepublish.ts`                                               | `npm run build:cli`: kokoaa npm `dist/`                                                                       |
| `build/postinstall.mjs`                                             | npm `postinstall` koukku                                                                                      |
| `build/publicOpenApi.mjs`                                           | `npm run gen:public-openapi`                                                                                  |
| `docs/gen-provider-reference.ts`                                    | `npm run gen:provider-reference` (regeneroi PROVIDER_REFERENCE.md)                                            |
| `docs/gen-openapi-module.mjs`                                       | `npm run build:docs` (luo `src/app/docs/lib/openapi.generated.ts`)                                            |
| `i18n/run-translation.mjs`                                          | `npm run i18n:run` (asiakirjojen peilit)                                                                      |
| `i18n/generate-route-namespaces.mjs`                                | `npm run gen:i18n-routes`                                                                                     |
| `release/aggregate-changelog.mjs`                                   | Taittaa `changelog.d/` -fragmentit `CHANGELOG.md`:ksi                                                         |
| `check/check-fabricated-docs.mjs`                                   | `npm run check:fabricated-docs` (asiakirjan tarkkuusportti)                                                   |
| `check/check-tracked-artifacts.mjs`                                 | `npm run check:tracked-artifacts` (estää seuratut `_*` juuripolut)                                            |
| `quality/check-quality-ratchet.mjs`                                 | `npm run quality:ratchet` (metrinen räikkä `config/quality/`:tä vastaan)                                      |
| `dev/run-playwright-tests.mjs`                                      | `npm run test:e2e`                                                                                            |
| `dev/run-protocol-clients-tests.mjs`, `dev/run-ecosystem-tests.mjs` | `npm run test:protocols:e2e`, `npm run test:ecosystem`                                                        |
| `dev/new-worktree.sh`                                               | Luo erillisen kehitystyöpuun — katso [WORKTREE_ISOLATION.md](../ops/WORKTREE_ISOLATION.md)                    |
| `dev/sync-ui-kit.sh`                                                | Synkronoi `packages/ui-kit/src` kiinnitettyyn alkupään vahvistukseen                                          |

Porttien varasto ja käytännöt: [QUALITY_GATES.md](QUALITY_GATES.md).

## `config/` — -versioinen kokoonpano ja portin tila

| Polku                                    | Tarkoitus                                                                                                                          |
| ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `i18n.json` / `i18n-schema.json`         | Tuetut maa-alueet (kielialueiden määrän lähde) ja niiden skeema                                                                    |
| `payloadRules.json`                      | Ylävirran hyötykuormasäännöt (`open-sse/services/payloadRules.ts`)                                                                 |
| `cli-tools-manifest.json`                | Integroitavien CLI työkalujen luettelo (`bin/cli/cli-manifest.mjs`)                                                                |
| `alibaba-free-tier-allowlist.json`       | Alibaba vapaan tason mallien sallittu luettelo                                                                                     |
| `ci/toolchain.json`                      | CI työkaluketjun versiot                                                                                                           |
| `quality/quality-baseline.json`          | Monimetrinen räikkäperusviiva (kattavuus, varoitukset, päällekkäisyys,…)                                                           |
| `quality/*-baseline.json`                | Jäädytetyt perusviivat yksittäisille porteille (monimutkaisuus, päällekkäisyys, tiedostokoko, tyyppitarkistusosat, testihaku jne.) |
| `quality/*-allowlist.json`               | Porttien sallittujen luettelot (riippuvuudet, lisenssit, AI attribuutio, unohdettujen sisarusten testit jne.)                      |
| `quality/eslint-suppressions.json`       | `npm run lint` n käyttämät jäädytetyt ESLint vaimennus                                                                             |
| `quality/gate-manifest.json`             | `scripts/quality/gate-manifest.mjs` on tarkistanut portin luettelon                                                                |
| `quality/vitest-exclusions.json`         | `vitest.quarantine.config.ts` karanteeniinventaari                                                                                 |
| `quality/skill-templates/`               | `scripts/quality/check-skill-contract.mjs` on tarkistanut kanoniset SKILL.md -mallit                                               |
| `quality/release-acceptance.schema.json` | Vapautus-hyväksymistodistuskaavio — katso [QUALITY_EVIDENCE_CONTRACT.md](QUALITY_EVIDENCE_CONTRACT.md)                             |
| `release/`                               | Muutoslokien täsmäytykset ja wreq-js-natiiviluettelo, lisenssiluettelo ja ilmoitukset                                              |

## `changelog.d/` — muutoslokin fragmentit

PR lisää yhden fragmentin `CHANGELOG.md`:n muokkaamisen sijaan: `features/`, `fixes/` tai `maintenance/`, nimeltään `<PR-number>-<slug>.md`. Julkaisuhetkellä `scripts/release/aggregate-changelog.mjs` taittaa ne `CHANGELOG.md` muotoon ja poistaa ne; `npm run check:changelog-integrity` vahvistaa ne. Yksityiskohdat `changelog.d/README.md`.

---

## `docs/` — julkinen dokumentaatio

`source.config.ts` :ssa luetellut osiot käännetään `/docs` sivustolle (muutamia vain operaattorin turvasivuja poissuljettu); `docs/meta.json` asettaa sivupalkin järjestyksen. Aloita [README.md](../README.md) :stä.

| Polku              | Sisällys                                                                                                                                                 |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `getting-started/` | Pika-aloitus, itseisännöinti, palveluntarjoajat, ilmaiset tasot, automaattinen yhdistelmä ja verkkoevästeoppaat                                          |
| `guides/`          | Käyttö- ja kehittäjäoppaat: asennus, Docker, Electron, PWA, Termux, CLIs, i18n, vianetsintä, käyttöopas                                                  |
| `architecture/`    | Arkkitehtuuri, koodikantaviitteet, muokkausreseptit, authz, joustavuus, laatuportit, suunnittelujärjestelmä, tämä kartta                                 |
| `reference/`       | API -viite, ympäristömuuttujat, ominaisuusliput, CLI työkalut, ilmaiset tasot, luotu palveluntarjoajaviittaus, poistetut palveluntarjoajat               |
| `frameworks/`      | MCP, A2A, ACP, taidot, muisti, laajennukset, pilviagentit, webhookit, evals, lokien vienti, tutka, leikkikenttä,…                                        |
| `routing/`         | Automaattinen yhdistelmä, päättely replay/routing, kiintiöosuus, merkintätikkaat, tiukka nollahinta,…                                                    |
| `security/`        | Suojakaiteet, virheiden desinfiointi, CORS, SSO, poistumispolitiikka, reitin vartiointitasot, toimitusketju,…                                            |
| `compression/`     | Pakkausopas, moottorit, RTK, sääntömuoto, kielipaketit, kontekstin muokkaus                                                                              |
| `ops/`             | Julkaisukulku, haarautuminen, yhdistäminen, käyttöönotto (VM, Fly.io, Kubernetes), tietokanta, välityspalvelimet, työpuut, kovien sääntöjen tiedot       |
| `providers/`       | Palveluntarjoajakohtaiset oppaat (Claude Code, ChatGPT Web, Cursor, GitHub Copilot,…)                                                                    |
| `comparison/`      | OmniRoute verrattuna vaihtoehtoihin                                                                                                                      |
| `integrations/`    | Integrointihuomautukset (al.ai natiivi, MarkItDown MCP); ei ole käännetty `/docs` ksi                                                                    |
| `openapi.yaml`     | OpenAPI lähde; syöttää `src/app/docs/lib/openapi.generated.ts`, `public/openapi.yaml` ja `bin/cli/api-commands/`                                         |
| `diagrams/`        | Mermaid sources (`.mmd`), rendered SVGs (`exported/`) and README SVGs from `scripts/docs/gen-readme-*`                                                   |
| `assets/`          | Kielilippu SVGs ja muut README omaisuudet                                                                                                                |
| `screenshots/`     | README ja oppaiden käyttämät kuvakaappaukset                                                                                                             |
| `i18n/`            | Käännetyt peilit: yksi kansio per alue (66) juuridokumenteilla ja `docs/` alijoukolla; tuottanut `npm run i18n:run` — katso [I18N.md](../guides/I18N.md) |
| huipputason `*.md` | `README.md` (doc index), `DEVELOPER-ENVIRONMENT.md` ja muutama erillinen muistiinpano                                                                    |

Tärkeimmät sisääntulokohdat: [ARCHITECTURE.md](ARCHITECTURE.md), [CODEBASE_DOCUMENTATION.md](CODEBASE_DOCUMENTATION.md), [MODIFICATION_SCENARIOS.md](MODIFICATION_SCENARIOS.md), [ENVIRONMENT.md](../reference/ENVIRONMENT.md), [PROVIDER_REFERENCE.md](../reference/PROVIDER_REFERENCE.md) (generaattori `npm run gen:provider-reference`).

---

## `tests/` — testisarjat

Noin 9 670 seurattua tiedostoa. Testitiedostot kuuluvat tänne, eivät projektin juureen. Poikkeukset: `src/` ssä ja `open-sse/` ssä sijaitsevat `__tests__/` kansiot, jotka Vitest -kokoonpanot keräävät.

| Polku                                                  | Sisällys                                                                                                                                                                                | Juoksija                                                                                |
| ------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `tests/unit/`                                          | Yksikkötestit (yli 9 000 tiedostoa): monet ylimmällä tasolla sekä verkkotunnuskansiot (`ui/`, `compression/`, `build/`, `guardrails/`, `db/`, `cli/`, `api/`, `dashboard/`, `combo/`,…) | Solmutestin juoksija (`npm run test:unit`); `*.tsx` `test:vitest:ui` n kautta           |
| `tests/unit/serial/`                                   | CPU-herkät testit suoritetaan samanaikaisuuden 1 kanssa                                                                                                                                 | `npm run test:unit:serial`                                                              |
| `tests/unit/autoCombo/`, `tests/unit/api/**/*.spec.ts` | Vitest -sviitit yksikköpuun sisällä                                                                                                                                                     | `npm run test:vitest`                                                                   |
| `tests/integration/`                                   | Monimoduuli- ja DB -integraatiotestit; `combo-matrix/`, `combo-live/`, `services/`                                                                                                      | `npm run test:integration`, `test:combo:matrix`, `test:combo:live`, `test:services:int` |
| `tests/e2e/`                                           | Playwright `*.spec.ts` + live-sviitit `ecosystem.test.ts`, `protocol-clients.test.ts`                                                                                                   | `npm run test:e2e`, `test:ecosystem`, `test:protocols:e2e`                              |
| `tests/boundary/`                                      | `*.live.test.ts` käynnissä olevaa ilmentymää vastaan                                                                                                                                    | `npm run test:boundary:live`                                                            |
| `tests/homolog/`                                       | Homologointipaketit (`api/`, `ui/` omalla Playwright -konfiguraatiollaan)                                                                                                               | `npm run homolog` — katso [HOMOLOGATION.md](../ops/HOMOLOGATION.md)                     |
| `tests/load/`                                          | Lataa ja liota skriptit (k6)                                                                                                                                                            | Yöllinen joustavuuden työnkulku                                                         |
| `tests/_setup/`                                        | `--import` / asennustiedostot (eristetty datakansio, poistumissuoja, Vitest UI polyfills)                                                                                               | Juoksijoiden lataama                                                                    |
| `tests/_helpers/`, `tests/helpers/`                    | Jaetut testiapulaiset (kultaiset tilannekuvat, hallintaistunto,…)                                                                                                                       | Tuotu testeillä                                                                         |
| `tests/fixtures/`                                      | Kiinnitystiedot ja lapsiprosessin kalusteet                                                                                                                                             | Tuotu testeillä                                                                         |
| `tests/snapshots/`                                     | Kultaiset tiedostot `tests/helpers/goldenSnapshot.ts`                                                                                                                                   | Tuotu testeillä                                                                         |
| `tests/manual/`                                        | `.http` tiedostot manuaalisia REST kutsuja varten                                                                                                                                       | Manuaalinen                                                                             |
| `tests/security/`                                      | Suojauskuoren komentosarjat                                                                                                                                                             | Manuaaliset / yksikkötestilaitteet                                                      |
| `tests/types/`                                         | Tyyppitason sopimuskalusteet                                                                                                                                                            | —                                                                                       |

Täysi matriisi: `CONTRIBUTING.md` → "Running Tests" ja [COVERAGE_PLAN.md](../ops/COVERAGE_PLAN.md).

---

## `deploy/` — Kubernetes

| Polku                                              | Tarkoitus                                                                                                                       |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `deploy/helm/omniroute/`                           | Ruorikaavio (`Chart.yaml`, `values.yaml`, mallit käyttöönotolle, palvelulle, sisääntulolle, PVC, salainen, konfiguraatiokartta) |
| `deploy/kubernetes/base/`                          | Kustomize-kanta (nimiavaruus, käyttöönotto, palvelu, PVC, konfigurointikartta, `secret.example.yaml`)                           |
| `deploy/kubernetes/overlays/k3s/`, `overlays/k8s/` | Klusterikohtaiset peittokuvat (sisääntulo, tallennusluokka, resurssit, anturit)                                                 |

Katso [KUBERNETES_DEPLOYMENT_GUIDE.md](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).

## `docker/` — -apukuvat

| Polku                               | Tarkoitus                                                                                                                     |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `docker/chatgpt-web-codex-browser/` | Päätön selainkuva CDP -välityspalvelimella ChatGPT -verkkosuorittajalle — katso [CHATGPT_WEB.md](../providers/CHATGPT_WEB.md) |
| `docker/devin-bridge/`              | Devin Bridge -kuva, kirjoitustiedosto, pilkkaa ja verkon vartija                                                              |
| `docker/vnc-browser/`               | Chromium ja VNC interaktiivisiin selainistuntoihin                                                                            |

Pääkuva on juuri `Dockerfile`; katso [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md).

## `contrib/` — -yhteisön reseptit (ei virallisesti tuettu)

| Polku                   | Tarkoitus                                                                                                                                   |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `contrib/podman/`       | Podman-quadletit (säiliö, volyymi, verkko, Redis)                                                                                           |
| `contrib/vps/`          | VPS `compose.yaml` + `.env.example`                                                                                                         |
| `contrib/windows/`      | `.bat` -kantoraketit Windows -kassasta juoksemiseen                                                                                         |
| `contrib/session-sync/` | README kolmannen osapuolen istuntosynkronointiselainlaajennukselle — katso [SESSION-SYNC-EXTENSION.md](../guides/SESSION-SYNC-EXTENSION.md) |

## `examples/`

| Polku                           | Tarkoitus                                                                      |
| ------------------------------- | ------------------------------------------------------------------------------ |
| `examples/omniroute-cmd-hello/` | Minimaalinen komento-laajennus — katso [PLUGINS.md](../frameworks/PLUGINS.md)  |
| `examples/plugins/`             | Esimerkkilaajennukset: langfuse, request-logger, theme-manager, welcome-banner |
| `examples/quickstart/`          | Asiakaskatkelmat: curl, Node.js (axios), PHP, Python                           |

---

## `.github/` — GitHub integraatio

| Polku                                                        | Tarkoitus                                                                                                                                                                                                                                                                          |
| ------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `.github/workflows/`                                         | CI (`ci.yml`, `quality.yml`, `build.yml`), tietoturvatarkistukset (`codeql.yml`, `semgrep.yml`, `scorecard.yml`, `dast-smoke.yml`), ajoitetut `nightly-*.yml` -sarjat, julkaisut (`npm-publish.yml`, `docker-publish.yml`, `electron-release.yml`), julkaisu- ja ylläpitotyönkulut |
| `.github/actions/npm-ci-retry/`                              | Yhdistelmätoiminto: `npm ci` välimuistilla ja yritä uudelleen                                                                                                                                                                                                                      |
| `.github/actions/prepare-unit-storage/`                      | Yhdistelmätoiminto: vapauttaa runner-levytilaa ja asentaa sitten riippuvuuksia                                                                                                                                                                                                     |
| `.github/ISSUE_TEMPLATE/`                                    | Virhe-, ominaisuus- ja testikattavuuslomakkeet                                                                                                                                                                                                                                     |
| `.github/pull_request_template.md`, `PULL_REQUEST_TEMPLATE/` | PR -oletusmalli ja bugfix/feature -muunnelmat                                                                                                                                                                                                                                      |
| `.github/CODEOWNERS`, `FUNDING.yml`, `dependabot.yml`        | Koodin omistajat, sponsorointilinkit, riippuvuuspäivitykset                                                                                                                                                                                                                        |
| `.github/labels.yml`                                         | `npm run labels:sync` käyttämät tunnisteen määritelmät                                                                                                                                                                                                                             |
| `.github/copilot-instructions.md`                            | GitHub Copilot -ohjeet (agentti-ohjepinta)                                                                                                                                                                                                                                         |

CI työpaikkakartta: [QUALITY_GATES.md](QUALITY_GATES.md).

## `.husky/` — git koukut

| Tiedosto     | Tarkoitus                                                                                                                                                                                        |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `pre-commit` | Git-identiteetin tarkistus, nukkavaiheinen, porttiluettelo, asiakirjojen synkronointi, mikä tahansa budjetti, tyyppimittakaavainen räikkä, jäljitetyt artefaktit ja ui-kit-snapshot-tarkistukset |
| `commit-msg` | `scripts/check/check-ai-attribution.mjs` vahvistusviestissä                                                                                                                                      |
| `pre-push`   | Tarkoituksella kevyt: PATH/npm -terveystarkastus, joka poistuu 0:sta                                                                                                                             |

`.husky/_/` hook-ajoaika luodaan asennuksen yhteydessä, eikä sitä seurata.

---

## Navigointivinkkejä

- **Uusi kirjoittaja?** `CONTRIBUTING.md` → `AGENTS.md` → [ARCHITECTURE.md](ARCHITECTURE.md) → [CODEBASE_DOCUMENTATION.md](CODEBASE_DOCUMENTATION.md).
- **Muuttaa jotain yhteistä** (palveluntarjoaja, reitti, DB moduuli, MCP työkalu, A2A -taito)? Seuraa tiedostoa [MODIFICATION_SCENARIOS.md](MODIFICATION_SCENARIOS.md).
- **Palveluntarjoajan lisääminen?** Tarkista ensin [REMOVED_PROVIDERS.md](../reference/REMOVED_PROVIDERS.md) ja sitten ristiintarkista [PROVIDER_REFERENCE.md](../reference/PROVIDER_REFERENCE.md).
- **Juoksetko paikallisesti?** [SETUP_GUIDE.md](../guides/SETUP_GUIDE.md).
- **Käyttöönotto?** [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md), [SELF_HOST_GUIDE.md](../getting-started/SELF_HOST_GUIDE.md), [VM_DEPLOYMENT_GUIDE.md](../ops/VM_DEPLOYMENT_GUIDE.md), [FLY_IO_DEPLOYMENT_GUIDE.md](../ops/FLY_IO_DEPLOYMENT_GUIDE.md), [KUBERNETES_DEPLOYMENT_GUIDE.md](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).
- **Vapautetaanko?** [RELEASE_CHECKLIST.md](../ops/RELEASE_CHECKLIST.md).
- **Laadukas portti epäonnistui?** [QUALITY_GATES.md](QUALITY_GATES.md) ja [QUALITY_GATE_PLAYBOOK.md](../ops/QUALITY_GATE_PLAYBOOK.md).

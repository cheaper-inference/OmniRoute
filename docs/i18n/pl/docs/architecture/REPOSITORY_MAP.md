# Repository Map (Polski)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/REPOSITORY_MAP.md) · 🇪🇹 [am](../../../am/docs/architecture/REPOSITORY_MAP.md) · 🇸🇦 [ar](../../../ar/docs/architecture/REPOSITORY_MAP.md) · 🇦🇿 [az](../../../az/docs/architecture/REPOSITORY_MAP.md) · 🇧🇬 [bg](../../../bg/docs/architecture/REPOSITORY_MAP.md) · 🇧🇩 [bn](../../../bn/docs/architecture/REPOSITORY_MAP.md) · 🇧🇦 [bs](../../../bs/docs/architecture/REPOSITORY_MAP.md) · 🇨🇿 [cs](../../../cs/docs/architecture/REPOSITORY_MAP.md) · 🇩🇰 [da](../../../da/docs/architecture/REPOSITORY_MAP.md) · 🇩🇪 [de](../../../de/docs/architecture/REPOSITORY_MAP.md) · 🇬🇷 [el](../../../el/docs/architecture/REPOSITORY_MAP.md) · 🇪🇸 [es](../../../es/docs/architecture/REPOSITORY_MAP.md) · 🇪🇪 [et](../../../et/docs/architecture/REPOSITORY_MAP.md) · 🇮🇷 [fa](../../../fa/docs/architecture/REPOSITORY_MAP.md) · 🇫🇮 [fi](../../../fi/docs/architecture/REPOSITORY_MAP.md) · 🇫🇷 [fr](../../../fr/docs/architecture/REPOSITORY_MAP.md) · 🇮🇪 [ga](../../../ga/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [gu](../../../gu/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [ha](../../../ha/docs/architecture/REPOSITORY_MAP.md) · 🇮🇱 [he](../../../he/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [hi](../../../hi/docs/architecture/REPOSITORY_MAP.md) · 🇭🇷 [hr](../../../hr/docs/architecture/REPOSITORY_MAP.md) · 🇭🇺 [hu](../../../hu/docs/architecture/REPOSITORY_MAP.md) · 🇦🇲 [hy](../../../hy/docs/architecture/REPOSITORY_MAP.md) · 🇮🇩 [id](../../../id/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [ig](../../../ig/docs/architecture/REPOSITORY_MAP.md) · 🇮🇹 [it](../../../it/docs/architecture/REPOSITORY_MAP.md) · 🇯🇵 [ja](../../../ja/docs/architecture/REPOSITORY_MAP.md) · 🇬🇪 [ka](../../../ka/docs/architecture/REPOSITORY_MAP.md) · 🇰🇭 [km](../../../km/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [kn](../../../kn/docs/architecture/REPOSITORY_MAP.md) · 🇰🇷 [ko](../../../ko/docs/architecture/REPOSITORY_MAP.md) · 🇱🇹 [lt](../../../lt/docs/architecture/REPOSITORY_MAP.md) · 🇱🇻 [lv](../../../lv/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [ml](../../../ml/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [mr](../../../mr/docs/architecture/REPOSITORY_MAP.md) · 🇲🇾 [ms](../../../ms/docs/architecture/REPOSITORY_MAP.md) · 🇲🇹 [mt](../../../mt/docs/architecture/REPOSITORY_MAP.md) · 🇲🇲 [my](../../../my/docs/architecture/REPOSITORY_MAP.md) · 🇳🇵 [ne](../../../ne/docs/architecture/REPOSITORY_MAP.md) · 🇳🇱 [nl](../../../nl/docs/architecture/REPOSITORY_MAP.md) · 🇳🇴 [no](../../../no/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [or](../../../or/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [pa](../../../pa/docs/architecture/REPOSITORY_MAP.md) · 🇵🇭 [phi](../../../phi/docs/architecture/REPOSITORY_MAP.md) · 🇵🇹 [pt](../../../pt/docs/architecture/REPOSITORY_MAP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/REPOSITORY_MAP.md) · 🇷🇴 [ro](../../../ro/docs/architecture/REPOSITORY_MAP.md) · 🇷🇺 [ru](../../../ru/docs/architecture/REPOSITORY_MAP.md) · 🇱🇰 [si](../../../si/docs/architecture/REPOSITORY_MAP.md) · 🇸🇰 [sk](../../../sk/docs/architecture/REPOSITORY_MAP.md) · 🇸🇮 [sl](../../../sl/docs/architecture/REPOSITORY_MAP.md) · 🇷🇸 [sr](../../../sr/docs/architecture/REPOSITORY_MAP.md) · 🇸🇪 [sv](../../../sv/docs/architecture/REPOSITORY_MAP.md) · 🇰🇪 [sw](../../../sw/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [ta](../../../ta/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [te](../../../te/docs/architecture/REPOSITORY_MAP.md) · 🇹🇭 [th](../../../th/docs/architecture/REPOSITORY_MAP.md) · 🇹🇷 [tr](../../../tr/docs/architecture/REPOSITORY_MAP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/REPOSITORY_MAP.md) · 🇵🇰 [ur](../../../ur/docs/architecture/REPOSITORY_MAP.md) · 🇺🇿 [uz](../../../uz/docs/architecture/REPOSITORY_MAP.md) · 🇻🇳 [vi](../../../vi/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [yo](../../../yo/docs/architecture/REPOSITORY_MAP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/REPOSITORY_MAP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/REPOSITORY_MAP.md)

---

> **Co gdzie mieszka: każdy śledzony katalog najwyższego poziomu i plik główny, z przeznaczeniem jednowierszowym.**
>
> Użyj tej mapy, aby odnaleźć drogę w bazie kodu, a następnie skorzystaj z łączy do dedykowanych dokumentów. Liczba plików pochodzi z `git ls-files` i zmienia się z prawie każdym wydaniem. Traktuj je jako rzędy wielkości.

## Drzewo najwyższego poziomu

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

Ścieżki lokalne, wygenerowane lub prywatne (wszystkie gitignorowane, nigdy nie zatwierdzane, nie opisywane dalej):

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

## Pliki root

Wszystkie śledzone pliki w katalogu głównym repozytorium (`git ls-files | grep -v /`), pogrupowane według funkcji.

### Dokumentacja projektowa

| Plik                     | Zamiar                                                                                               |
| ------------------------ | ---------------------------------------------------------------------------------------------------- |
| `README.md`              | Strona docelowa: przegląd funkcji, szybki start, metody instalacji                                   |
| `CHANGELOG.md`           | Dziennik zmian poszczególnych wersji (fragmenty z `changelog.d/` są tutaj złożone)                   |
| `ROADMAP.md`             | Publiczny plan działania                                                                             |
| `LICENSE`                | licencja MIT                                                                                         |
| `THIRD_PARTY_NOTICES.md` | Powiadomienia dotyczące dołączonego kodu strony trzeciej (na przykład powiązań wreq-js)              |
| `CONTRIBUTING.md`        | Przewodnik dla współtwórców: konfiguracja, konwencjonalne zatwierdzenia, macierz testów, przepływ PR |
| `SECURITY.md`            | Polityka raportowania podatności                                                                     |
| `CODE_OF_CONDUCT.md`     | Oczekiwania dotyczące zachowań społeczności                                                          |
| `llm.txt`                | Podsumowanie projektu w postaci zwykłego tekstu dla robotów i asystentów LLM                         |

### Instrukcje asystenta AI

| Plik        | Zamiar                                                                                 |
| ----------- | -------------------------------------------------------------------------------------- |
| `AGENTS.md` | Jedno źródło prawdy dla każdego asystenta AI : konwencje, bramy jakości, twarde zasady |
| `CLAUDE.md` | Claude Code– specyficzne delty; importuje `AGENTS.md`                                  |
| `GEMINI.md` | Delty specyficzne dla Bliźniąt; wskazuje z powrotem na `AGENTS.md`                     |

Zagnieżdżone prowadnice istnieją również obok kodu, który opisują: `open-sse/services/AGENTS.md` i `src/lib/db/AGENTS.md`.

### Manifesty pakietów i łańcuch narzędzi Node

| Plik                       | Zamiar                                                                                            |
| -------------------------- | ------------------------------------------------------------------------------------------------- |
| `package.json`             | npm manifest: skrypty, zależności, `engines`, `workspaces`, opublikowane `files`                  |
| `package-lock.json`        | Zablokowane drzewo zależności                                                                     |
| `pnpm-workspace.yaml`      | lista obszarów roboczych pnpm (`packages/*`, `open-sse`) i lista dozwolonych kompilacji natywnych |
| `.npmrc` / `.npmignore`    | npm config i publikuj wyjątki                                                                     |
| `.node-version` / `.nvmrc` | Piny wersji węzła dla menedżerów wersji                                                           |
| `flake.nix` / `flake.lock` | Powłoka Nix Dev i jej blokada                                                                     |
| `Makefile`                 | skróty `make`, które delegują do skryptów npm                                                     |

### TypeScript, Next.js i kompilacja dokumentów

| Plik                                      | Zamiar                                                                             |
| ----------------------------------------- | ---------------------------------------------------------------------------------- |
| `tsconfig.json`                           | Podstawowa konfiguracja TypeScript i aliasy ścieżek (`@/*`, `@omniroute/open-sse`) |
| `tsconfig.typecheck-core.json`            | kawałek `npm run typecheck:core`                                                   |
| `tsconfig.typecheck-noimplicit-core.json` | kawałek `npm run typecheck:noimplicit:core` (ścisły `noImplicitAny`).              |
| `tsconfig.typecheck-api.json`             | Kawałek kontroli typu trasy API (`scripts/check/check-api-typecheck.mjs`)          |
| `tsconfig.typecheck-dashboard.json`       | Kawałek kontroli typu deski rozdzielczej (`npm run check:dashboard-typecheck`)     |
| `tsconfig.build.json`                     | Kontrola typu produkcji (`npm run typecheck:build`, `check:build-typecheck`)       |
| `tsconfig.mitm.json`                      | konfiguracja kompilacji MITM używana przez `scripts/build/buildMitm.mjs`           |
| `next.config.mjs`                         | konfiguracja Next.js 16 (samodzielne wyjście, aliasy profili kompilacji)           |
| `source.config.ts`                        | Konfiguracja Fumadocs `defineDocs` : które sekcje `docs/` kompilują do `/docs`     |
| `postcss.config.mjs`                      | rurociąg PostCSS / Tailwind                                                        |

### Lint i formatowanie

| Plik                                      | Zamiar                                                                                                                   |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `eslint.config.mjs`                       | Główna płaska konfiguracja ESLint (`npm run lint`, z `config/quality/eslint-suppressions.json`)                          |
| `eslint.complexity-ratchets.config.mjs`   | Samodzielna konfiguracja używana przez mechanizmy zapadkowe złożoności i złożoności poznawczej w jednym przebiegu ESLint |
| `eslint.complexity.config.mjs`            | Samodzielna konfiguracja zawierająca tylko rdzeń `complexity` + `max-lines-per-function` (używana w testach)             |
| `prettier.config.mjs` / `.prettierignore` | zasady i wyjątki Prettier                                                                                                |
| `.editorconfig`                           | Domyślne ustawienia edytora (wcięcie 2 spacje)                                                                           |
| `.markdownlint.json`                      | Doradczy lint (`npm run lint:md`), pliki pomijane w `.markdownlint-cli2.jsonc`                                           |
| `.vale.ini`                               | Proza doradcza lint (`npm run lint:prose`), słownictwo w `.vale/`                                                        |

### Testy, ocena i zasięg

| Plik                          | Zamiar                                                                                                   |
| ----------------------------- | -------------------------------------------------------------------------------------------------------- |
| `vitest.config.ts`            | jsdom Vitest suite: `npm run test:vitest:ui` (pulpit nawigacyjny `.tsx`, hooki, testy memory/skills )    |
| `vitest.mcp.config.ts`        | Zestaw węzłów Vitest : `npm run test:vitest` (serwer MCP, autoCombo, combo, API `.spec.ts`)              |
| `vitest.quarantine.config.ts` | Uruchamia pliki poddane kwarantannie wymienione w `config/quality/vitest-exclusions.json`                |
| `vitest.e2e-live.config.ts`   | Pakiety Vitest na serwerze na żywo (`tests/e2e/ecosystem.test.ts`, `tests/e2e/protocol-clients.test.ts`) |
| `playwright.config.ts`        | Playwright E2E (`tests/e2e/**/*.spec.ts`, `npm run test:e2e`)                                            |
| `stryker.conf.mjs`            | Testowanie mutacji Strykera (`npm run test:mutation`; oblicza `tap.testFiles` z `mutate`)                |
| `stryker.disablebail.mjs`     | Wariant firmy Stryker bez pałąka, do pomiaru redundancji testowej                                        |
| `promptfooconfig.yaml`        | pakiet zabezpieczeń Promptfoo LLM                                                                        |
| `codecov.yml`                 | Ustawienia zasięgu poprawek Codecov                                                                      |

### Docker i wdrożenie

| Plik                              | Zamiar                                                                                       |
| --------------------------------- | -------------------------------------------------------------------------------------------- |
| `Dockerfile`                      | Obraz wieloetapowy (`builder` → `runner-base` → `runner-web` / `runner-cli*`)                |
| `Dockerfile.bun`                  | Alternatywny obraz środowiska wykonawczego Bun (zbudowany przez `docker-publish.yml`)        |
| `docker-compose.yml`              | Domyślne tworzenie z profilami (base, web, cli, host, memory, Cliproxyapi,…)                 |
| `docker-compose.prod.yml`         | Oddzielna instancja migawki produkcyjnej na porcie 20130                                     |
| `docker-compose.selfhost.yml`     | Self-Host z pętlą zwrotną za pomocą jednego polecenia (paruje się z `.env.selfhost.example`) |
| `docker-compose.ollama-local.yml` | Docker OmniRoute rozmawia z rodzimym Ollama                                                  |
| `.dockerignore`                   | Docker wykluczenia kontekstu kompilacji                                                      |
| `fly.toml`                        | Konfiguracja aplikacji Fly.io (port 20128, wolumen `/data` )                                 |

### Boty bezpieczeństwa, łańcucha dostaw i repozytoriów

| Plik                                         | Zamiar                                                                             |
| -------------------------------------------- | ---------------------------------------------------------------------------------- |
| `.gitleaks.toml`                             | gitleaks reguły skanowania tajnego i listy dozwolonych                             |
| `.trivyignore`                               | Akceptowane ograniczenia ryzyka dla skanowania obrazu kontenera                    |
| `.zizmor.yml`                                | zizmor GitHub Akcje konfiguracja audytu bezpieczeństwa                             |
| `socket.yml`                                 | Konfiguracja aplikacji Socket.dev (ścieżka ignoruje; nie brama CI )                |
| `sonar-project.properties`                   | konfiguracja projektu SonarQube/SonarCloud                                         |
| `knip.json`                                  | Knip nieużywaną konfigurację files/exports/deps (zasila `npm run check:dead-code`) |
| `.size-limit.json`                           | Budżety wielkości pakietów                                                         |
| `.mergify.yml`                               | Scal konfigurację kolejki scalającej                                               |
| `.coderabbit.yaml`                           | CodeRabbit recenzja konfiguracji                                                   |
| `.cbmignore`                                 | Lista ignorowanych dla indeksu kodu codebase-memory-mcp                            |
| `.gitignore` / `.gitattributes` / `.mailmap` | Ignoruj reguły, zakończenia linii LF dla skryptów, kanoniczne tożsamości autorów   |

### Szablony środowiska, stan i kanały informacyjne

| Plik                        | Zamiar                                                                              |
| --------------------------- | ----------------------------------------------------------------------------------- |
| `.env.example`              | Szablon skopiowany do `.env` przy pierwszej instalacji; lista referencyjna env vars |
| `.env.selfhost.example`     | Szablon dla `docker-compose.selfhost.yml`                                           |
| `.env.homolog.example`      | Szablon dla biegacza homologacyjnego (`npm run homolog`)                            |
| `.env.devin-bridge.example` | Przykładowy plik env dla konfiguracji mostu Devin                                   |
| `.i18n-state.json`          | Przyrostowy stan tłumaczenia (skróty źródłowe na dokument i ustawienia regionalne)  |
| `news.json`                 | Zlokalizowany kanał ogłoszeń (schemat v2) odczytywany przez pulpit nawigacyjny      |

---

## `src/` — Next.js aplikacja

Około 4550 śledzonych plików. Alias ścieżki `@/*` → `src/*`.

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

### `src/app/` — Router aplikacji

| Ścieżka                                                             | Zamiar                                                                                                                                                                                              |
| ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `app/api/v1/`                                                       | Publiczna API kompatybilna z OpenAI: czat, uzupełnienia, odpowiedzi, wiadomości, osadzanie, obrazy, audio, wideo, muzyka, zmiana rankingu, moderacje, wyszukiwanie, pliki, partie, ws, modele,…     |
| `app/api/v1beta/`                                                   | Punkty końcowe w stylu Gemini                                                                                                                                                                       |
| `app/api/` (inne foldery)                                           | Zarządzanie i ścieżki administracyjne: dostawcy, kombinacje, ustawienia, klucze, użycie, logi, mcp, a2a, acp, pamięć, umiejętności, ewaluacje, webhooki, tunele, wtyczki, radar, narzędzia,…        |
| `app/api/tools/agent-bridge/`                                       | AgentBridge REST API — patrz [AGENTBRIDGE.md](../frameworks/AGENTBRIDGE.md)                                                                                                                         |
| `app/api/tools/traffic-inspector/`                                  | Inspektor ruchu drogowego REST API — patrz [TRAFFIC_INSPECTOR.md](../frameworks/TRAFFIC_INSPECTOR.md)                                                                                               |
| `app/(dashboard)/dashboard/`                                        | Jeden folder na sekcję pulpitu nawigacyjnego (dostawcy, kombinacje, dzienniki, użycie, koszty, pamięć podręczna, kompresja, pamięć, plac zabaw, narzędzia wyszukiwania, ustawienia, narzędzia itp.) |
| `app/(dashboard)/home/`                                             | Ekran główny i jego widżety                                                                                                                                                                         |
| `app/docs/`                                                         | Przeglądarka Dokumentów renderująca sekcje Fumadocs wymienione w `source.config.ts`                                                                                                                 |
| `app/layout.tsx`, `page.tsx`, `manifest.ts`, `globals.css`          | Układ root, wpis root (przekierowania), manifest PWA, globalny CSS                                                                                                                                  |
| `app/error.tsx`, `global-error.tsx`, `not-found.tsx`, `loading.tsx` | Granice błędów i rezerwy                                                                                                                                                                            |

trasy API podążają za `Route → CORS → Zod validation → optional auth → policy → handler`; zobacz [ARCHITECTURE.md](ARCHITECTURE.md) i [API_REFERENCE.md](../reference/API_REFERENCE.md).

Domyślnie widoczne są ekrany radarów. Synchronizacja kanałów rozpoczyna się po wyrażeniu zgody na ekranie Radar lub Bezpłatne poziomy. Zobacz [Aktywacja radaru](../frameworks/RADAR.md#flag-radar_enabled-default-off).

### biblioteki serwera `src/lib/` —

Około 90 podfolderów i około 90 modułów najwyższego poziomu. Główne grupy:

| Obszar                         | Foldery / pliki                                                                                                     | Głębokie nurkowanie                                                                                                                         |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Baza danych                    | `db/` moduły domeny —, `migrations/`, `adapters/`, `repositories/`, `migrationRunner/`                              | [`src/lib/db/AGENTS.md`](../../src/lib/db/AGENTS.md), [DATABASE_GUIDE.md](../ops/DATABASE_GUIDE.md)                                         |
| Wykorzystanie, limit i wydatki | `usage/`, `quota/`, `spend/`                                                                                        | [QUOTA_SHARE.md](../routing/QUOTA_SHARE.md), [COST_TRACKING.md](../guides/COST_TRACKING.md)                                                 |
| Dostawcy i modele              | `providers/`, `providerModels/`, `modelValidation/`, `catalog/`, `radar/`, `freeProxyProviders/`                    | [RADAR.md](../frameworks/RADAR.md), [MODEL-VALIDATION.md](../guides/MODEL-VALIDATION.md)                                                    |
| OAuth i referencje             | `oauth/` (dostawcy/, usługi/, narzędzia/), `zed-oauth/`, `copilot/`, `cursor/`, `credentialHealth/`                 | `resolvePublicCred()` (dokument operatora, nie udostępniany publicznie)                                                                     |
| Bezpieczeństwo i zarządzanie   | `guardrails/`, `compliance/`, `pii/`, `security/`                                                                   | [GUARDRAILS.md](../security/GUARDRAILS.md), [COMPLIANCE.md](../security/COMPLIANCE.md)                                                      |
| Funkcje agenta                 | `a2a/`, `acp/`, `cloudAgent/`, `memory/`, `skills/`, `agentSkills/`                                                 | [AGENT_PROTOCOLS_GUIDE](../frameworks/AGENT_PROTOCOLS_GUIDE.md), [MEMORY.md](../frameworks/MEMORY.md), [SKILLS.md](../frameworks/SKILLS.md) |
| Wtyczki i usługi               | `plugins/`, `services/` (instalatorzy usług wbudowanych i nadzorca)                                                 | [PLUGINS.md](../frameworks/PLUGINS.md), [EMBEDDED-SERVICES.md](../frameworks/EMBEDDED-SERVICES.md)                                          |
| Routing i odporność            | `combos/`, `routing/`, `resilience/`, `reasoningRouting/`, `promptCache/`                                           | [RESILIENCE_GUIDE](RESILIENCE_GUIDE.md)                                                                                                     |
| Serwery proxy i sieci          | `proxyHealth/`, `proxySubscription/`, `proxyRelay/`, `proxyEvents/`, moduły tunelowe                                | [PROXY_GUIDE.md](../ops/PROXY_GUIDE.md), [TUNNELS_GUIDE.md](../ops/TUNNELS_GUIDE.md)                                                        |
| Zadania i harmonogram          | `jobs/`, `jobRegistry/`, `warmupScheduler/`                                                                         |                                                                                                                                             |
| Obserwowalność i eksport       | `monitoring/`, `logExport/`, `webhooks/`, `audit/`, `events/`                                                       | [LOG-EXPORT.md](../frameworks/LOG-EXPORT.md), [WEBHOOKS.md](../frameworks/WEBHOOKS.md)                                                      |
| Integracja CLI i IDE           | `cliTools/`, `cli-helper/`, `vscode/`, `inspector/`, `versionManager/`                                              | [CLI-TOOLS.md](../reference/CLI-TOOLS.md), [VSCODE-COPILOT.md](../guides/VSCODE-COPILOT.md)                                                 |
| Źródła kontekstowe             | `localCorpus/`, `notion/`, `obsidian/`                                                                              | [LOCAL_CORPUS_CONTEXT](../frameworks/LOCAL_CORPUS_CONTEXT.md)                                                                               |
| Inne funkcje                   | `evals/`, `playground/`, `gamification/`, `telegram/`, `conductor/`, `batches/`, `deploy/`, `transfer/`, `sync/`, … | [EVALS.md](../frameworks/EVALS.md), [PLAYGROUND_STUDIO.md](../frameworks/PLAYGROUND_STUDIO.md)                                              |

Moduły z najwyższej półki, które warto poznać:

| Plik                                                           | Zamiar                                                                |
| -------------------------------------------------------------- | --------------------------------------------------------------------- |
| `cacheLayer.ts`, `idempotencyLayer.ts`, `semanticCache.ts`     | Buforowanie odpowiedzi i idempotencja                                 |
| `webhookDispatcher.ts`                                         | Dostarczanie webhooka podpisanego przez HMAC                          |
| `cloudflaredTunnel.ts`, `ngrokTunnel.ts`, `tailscaleTunnel.ts` | Zarządzający tunelami                                                 |
| `tokenHealthCheck*.ts`, `tokenRefreshCircuit.ts`               | Sprawdzanie stanu poświadczeń w tle i obwód odświeżania               |
| `streamingPiiTransform.ts`, `streamingCredentialTransform.ts`  | Środki dezynfekujące reakcje strumieniowe                             |
| `gracefulShutdown.ts`, `serverLifecycle.ts`                    | Cykl życia procesu                                                    |
| `*.stub.ts`                                                    | Fragmenty profili kompilacji zamienione na aliasy w `next.config.mjs` |

### baza danych `src/lib/db/` —

| Ścieżka               | Zamiar                                                                                                                                    |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `db/core.ts`          | `getDbInstance()` singleton (dziennikowanie WAL )                                                                                         |
| `db/migrations/`      | Numerowane, idempotentne migracje `.sql` (291 plików w chwili pisania tego tekstu; numeracja strażników `check-migration-numbering.mjs` ) |
| `db/migrationRunner/` | Biegacz migracji                                                                                                                          |
| `db/adapters/`        | adaptery sterowników SQLite (better-sqlite3, węzeł:sqlite, bun:sqlite, sql.js)                                                            |
| `db/repositories/`    | Implementacje repozytorium SQLite (kombinacje, ustawienia wstępne placu zabaw, konfiguracja routingu)                                     |
| `db/<domain>.ts`      | Około 231 modułów domeny (dostawcy, kombinacje, apiKeys, ustawienia, użycie,…) — zawsze importuje je bezpośrednio                         |

### `src/domain/`, `src/server/`, `src/shared/`

| Ścieżka                                                        | Zamiar                                                                                                                                                       |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `domain/policyEngine.ts`                                       | Silnik polityki                                                                                                                                              |
| `domain/fallbackPolicy.ts`, `lockoutPolicy.ts`, `costRules.ts` | Decyzje awaryjne, polityka blokad, reguły kosztowe                                                                                                           |
| `domain/quotaCache*.ts`, `quotaSnapshot*.ts`                   | Pamięć podręczna przydziałów i trwałość migawek                                                                                                              |
| `domain/assessment/`                                           | Ocena modelu (ocena, kategoryzacja, samoleczenie)                                                                                                            |
| `server/authz/`                                                | Autoryzacja rurociągu i strażnika trasy (`routeGuard.ts`) — patrz [AUTHZ_GUIDE.md](AUTHZ_GUIDE.md), [ROUTE_GUARD_TIERS.md](../security/ROUTE_GUARD_TIERS.md) |
| `server/origin/`, `server/cors/`                               | Public/MCP/WS rozdzielczość pochodzenia i CORS — patrz [CORS.md](../security/CORS.md)                                                                        |
| `server/ws/`                                                   | Serwer panelu WebSocket na żywo                                                                                                                              |
| `shared/components/`                                           | Komponenty deski rozdzielczej i adaptery przez `packages/ui-kit` — patrz [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)                                                |
| `shared/constants/`                                            | Katalog dostawców (`providers.ts`), strategie routingu, narzędzia CLI, mapa ikon, lista odrzuconych nagłówków upstream,…                                     |
| `shared/validation/`                                           | schematy Zod i pomocnicy walidacji                                                                                                                           |
| `shared/utils/`                                                | Wyłącznik automatyczny, autoryzacja klucza API, limity czasu pobierania, flagi funkcji,…                                                                     |
| `shared/middleware/`, `network/`, `services/`, `hooks/`        | Oprogramowanie pośredniczące umożliwiające dostęp do czatu, pomocnicy sieciowe, usługi klienckie, haki React                                                 |

---

## `open-sse/` — obszar roboczy silnika strumieniowego

npm workspace `@omniroute/open-sse` (około 2390 śledzonych plików). Zajmuje się przetwarzaniem żądań i wykonaniem dostawcy. Przegląd: [OPEN_SSE_ARCHITECTURE.md](../frameworks/OPEN_SSE_ARCHITECTURE.md).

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

| Ścieżka                                                                                        | Zamiar                                                                                                                                                         |
| ---------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `combo.ts` + `combo/`                                                                          | Strategie routingu łączonego — patrz [AUTO-COMBO.md](../routing/AUTO-COMBO.md)                                                                                 |
| `autoCombo/`                                                                                   | Pakiety punktacji i trybów Auto-Combo                                                                                                                          |
| `accountFallback.ts` + `accountFallback/`                                                      | Ochłodzenie połączenia i blokada modelu — patrz [RESILIENCE_GUIDE.md](RESILIENCE_GUIDE.md)                                                                     |
| `rateLimitManager.ts` + `rateLimitManager/`                                                    | Śledzenie limitów szybkości i analizowanie nagłówków                                                                                                           |
| `compression/`                                                                                 | Silniki kompresji (`engines/`), pakiety reguł (`rules/`), `eval/`, `harness/`, `riskGate/` — patrz [COMPRESSION_GUIDE.md](../compression/COMPRESSION_GUIDE.md) |
| `tokenRefresh/`, `usage/`, `cache/`, `admission/`, `sessionPool/`, `codexAccount/`, `routing/` | Odświeżanie tokenów, rozliczanie użycia, buforowanie, pasy dostępu, pule sesji, konta Codex, pomocnicy routingu                                                |
| `__tests__/`                                                                                   | Wspólnie zlokalizowane pakiety Vitest (zebrane przez konfiguracje Vitest )                                                                                     |
| `AGENTS.md`                                                                                    | Przewodnik agenta dla tego folderu                                                                                                                             |

Wzór: duży moduł `X.ts` obok folderu `X/` oznacza, że moduł został podzielony na mniejsze pliki (`handlers/chatCore.ts` + `handlers/chatCore/`, `services/combo.ts` + `services/combo/`).

### `open-sse/mcp-server/`

| Ścieżka               | Zamiar                                                                                                              |
| --------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `server.ts`           | Cykl życia serwera MCP                                                                                              |
| `httpTransport.ts`    | Streamowalne transporty HTTP i SSE                                                                                  |
| `scopeEnforcement.ts` | Kontrole zakresu poszczególnych narzędzi                                                                            |
| `audit.ts`            | Rejestrowanie audytu wywołań narzędzi                                                                               |
| `schemas/`            | Definicje i zakresy narzędzi                                                                                        |
| `tools/`              | Implementacje narzędzi (pamięć, umiejętności, kompresja,…)                                                          |
| `toolSearch/`         | Wyszukiwanie narzędzi                                                                                               |
| `README.md`           | Uwagi dotyczące architektury wewnętrznej; pełny katalog znajduje się w [MCP-SERVER.md](../frameworks/MCP-SERVER.md) |

---

## `packages/` — npm obszary robocze

| Ścieżka                  | Zamiar                                                                                                                                                                                                                                                                                                                                                |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/ui-kit/`       | `@omniroute/ui-kit`: dostarczona migawka zestawu Keak CI UI, wykorzystana jako źródło. `UPSTREAM.md` przypina zatwierdzenie w górę, `PATCHES.md` wyświetla listę lokalnych poprawek. `src/` jest synchronizowany tylko przez `scripts/dev/sync-ui-kit.sh` i chroniony przez `npm run check:ui-kit-snapshot`. Zobacz [DESIGN_SYSTEM](DESIGN_SYSTEM.md) |
| `packages/browser-pool/` | `@omniroute/browser-pool`: interfejsy i implementacja puli przeglądarek (`packages/browser-pool/src/index.ts`, `packages/browser-pool/src/interfaces.ts`). Wystawione w `workspaces`; pula przeglądarek środowiska wykonawczego używana przez bramę znajduje się w `open-sse/services/`                                                               |

## `@omniroute/` — oddzielnie opublikowane pakiety

To nie są obszary robocze npm. Każdy ma swój własny `package.json` i plik blokujący; folder jest dostarczany w archiwum tar `omniroute` (`files: ["@omniroute/"]`).

| Ścieżka                          | Zamiar                                                                                                                                                        |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@omniroute/opencode-plugin/`    | wtyczka OpenCode (wykrywanie modelu, uwierzytelnianie `/connect` ); używany przez `omniroute setup-opencode` — patrz [OPENCODE.md](../frameworks/OPENCODE.md) |
| `@omniroute/opencode-plugin-v2/` | wtyczka OpenCode dla wersji 2 Promise API — patrz [OPENCODE-V2-PLUGIN.md](../guides/OPENCODE-V2-PLUGIN.md)                                                    |
| `@omniroute/opencode-provider/`  | Generator konfiguracji statycznej; oznaczony jako przestarzały we własnym `package.json` na rzecz `opencode-plugin`                                           |

---

## `bin/` — CLI i skrypty ops

| Ścieżka                                                                     | Zamiar                                                                                                        |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `omniroute.mjs`                                                             | Główny wpis CLI (`omniroute serve`, `setup`, `doctor`, `providers`, `combo`, …)                               |
| `reset-password.mjs`                                                        | `omniroute-reset-password` binarny                                                                            |
| `mcp-server.mjs`                                                            | punkt wejścia MCP stdio                                                                                       |
| `antigravity-bridge.mjs`, `chatgpt-web-codex-mcp.mjs`                       | Most pomocniczy / punkty wejścia MCP                                                                          |
| `aliasResolver.mjs`, `aliasResolverHook.mjs`                                | ESM rozwiązuje hak, który odwzorowuje aliasy ścieżek tsconfig dla instalacji globalnych                       |
| `nodeRuntimeSupport.mjs`                                                    | Obsługiwana kontrola wersji Node.js                                                                           |
| `snapshot-data.sh`, `restore-data.sh`, `restore-policies.sh`, `rollback.sh` | Skrypty odzyskiwania zdarzeń na własnym hoście (udostępnij `_ops-common.sh`)                                  |
| `cold-start-bench.sh`                                                       | Test porównawczy zimnego rozruchu — patrz [PERF_BASELINE.md](../ops/PERF_BASELINE.md)                         |
| `cli/commands/`                                                             | Jeden moduł na polecenie CLI (około 100, łącznie z integracjami `setup-*` )                                   |
| `cli/api-commands/`                                                         | Wygenerowane z `docs/openapi.yaml` przez `npm run build:cli-api` — nie edytuj                                 |
| `cli/locales/`                                                              | katalogi wiadomości CLI (67 lokalizacji)                                                                      |
| `cli/tui/`, `cli/tui-components/`                                           | Terminal UI                                                                                                   |
| `cli/tray/`                                                                 | Taca systemowa i autostart (backend Windows PowerShell, pasek systemowy na macOS/Linux)                       |
| `cli/runtime/`                                                              | Natywna rozdzielczość środowiska wykonawczego (`sqliteRuntime.mjs`, `magicBytes.mjs`), nadzorca procesu       |
| `cli/*.mjs`                                                                 | Udostępnione pomocniki (args, klient API, katalog danych, szyfrowanie, magazyn dostawców, magazyn ustawień,…) |
| `cli/README.md`, `cli/CONVENTIONS.md`                                       | Elementy wewnętrzne i konwencje CLI                                                                           |

Zobacz [CLI-TOOLS.md](../reference/CLI-TOOLS.md) i [CLI-COMPANION.md](../guides/CLI-COMPANION.md).

## aplikacja komputerowa `electron/` —

| Ścieżka                                                    | Zamiar                                                                               |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| `main.js`                                                  | Proces główny Electron (okno, serwer wbudowany, zasobnik, aktualizacje)              |
| `preload.js`                                               | most IPC wystawiony na działanie modułu renderującego                                |
| `lib/`                                                     | Cykl życia okna, gotowość serwera, nadzór nad kondycją, preferencje zdalnego serwera |
| `remoteServerPrompt*.js`, `assets/remoteServerPrompt.html` | Okno monitu serwera zdalnego                                                         |
| `processTree.js`, `sqlite-inspection.js`                   | Pomocnicy do czyszczenia procesów podrzędnych i kontroli SQLite                      |
| `package.json` / `package-lock.json`                       | konfiguracja narzędzia do tworzenia elektronów i zależności Electron                 |
| `assets/`                                                  | Ikony aplikacji i zasobnika (`.ico`, `.icns`, `.png`)                                |
| `README.md`                                                | Notatki wewnętrzne — patrz [ELECTRON_GUIDE.md](../guides/ELECTRON_GUIDE.md)          |

## `public/` — zasoby statyczne

| Ścieżka                                     | Zamiar                                                                                                                                |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `providers/`                                | Logo dostawcy ładowane według identyfikatora (`/providers/<id>.svg`); pochodzenie w `config/quality/provider-assets-provenance.jsonl` |
| `favicon.*`, `apple-touch-icon.*`, `icon-*` | Ikony przeglądarki i PWA                                                                                                              |
| `sw.js`                                     | Pracownik serwisu — patrz [PWA_GUIDE.md](../guides/PWA_GUIDE.md)                                                                      |
| `openapi.yaml`                              | Kopia `docs/openapi.yaml` wygenerowana przez `npm run gen:public-openapi`                                                             |
| `images/`, `sponsors/`, `deyin.svg`         | Diagramy przepływu poziomów, baner sponsora, grafika README                                                                           |

## `skills/` — Umiejętności agenta

46 umiejętności, po jednym folderze każdy z `SKILL.md` (`cli-*`, `omni-*`, `config-codex-cli`, `ponytail`) plus `skills/README.md`. `src/lib/agentSkills/catalog.ts` czyta je w czasie wykonywania i udostępnia poprzez `/api/agent-skills`, MCP i A2A. Większość manifestów jest generowana przez `src/lib/agentSkills/generator.ts` (`scripts/skills/generate-agent-skills.mjs`; `npm run check:agent-skills-sync` sprawdza dryf). Zobacz [AGENT-SKILLS.md](../frameworks/AGENT-SKILLS.md).

---

## `scripts/` — budowanie, bramy i oprzyrządowanie

Około 435 śledzonych plików. Nowe skrypty trafiają do jednego z podfolderów dozwolonych przez `AGENTS.md`; kod jednorazowy trafia do `scripts/ad-hoc/`.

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

Często używane punkty wejścia:

| Scenariusz                                                          | Zamiar                                                                                        |
| ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `dev/run-next.mjs`                                                  | biegacz `npm run dev` / `npm start`                                                           |
| `build/build-next-isolated.mjs`                                     | Kompiluje Next.js po natywnym sprawdzeniu zależności w `npm run build` i `npm run build:fast` |
| `build/colocate-standalone.mjs`                                     | Łączy samodzielnych pracowników po pomyślnym wykonaniu Next.js w `npm run build`              |
| `build/prepublish.ts`                                               | `npm run build:cli`: montuje npm `dist/`                                                      |
| `build/postinstall.mjs`                                             | hak npm `postinstall`                                                                         |
| `build/publicOpenApi.mjs`                                           | `npm run gen:public-openapi`                                                                  |
| `docs/gen-provider-reference.ts`                                    | `npm run gen:provider-reference` (regeneruje PROVIDER_REFERENCE.md)                           |
| `docs/gen-openapi-module.mjs`                                       | `npm run build:docs` (generuje `src/app/docs/lib/openapi.generated.ts`)                       |
| `i18n/run-translation.mjs`                                          | `npm run i18n:run` (dokumenty lustrzane)                                                      |
| `i18n/generate-route-namespaces.mjs`                                | `npm run gen:i18n-routes`                                                                     |
| `release/aggregate-changelog.mjs`                                   | Składa fragmenty `changelog.d/` w `CHANGELOG.md`                                              |
| `check/check-fabricated-docs.mjs`                                   | `npm run check:fabricated-docs` (bramka dokładności dokumentu)                                |
| `check/check-tracked-artifacts.mjs`                                 | `npm run check:tracked-artifacts` (blokuje śledzone ścieżki root `_*` )                       |
| `quality/check-quality-ratchet.mjs`                                 | `npm run quality:ratchet` (grzechotka metryczna w porównaniu z `config/quality/`)             |
| `dev/run-playwright-tests.mjs`                                      | `npm run test:e2e`                                                                            |
| `dev/run-protocol-clients-tests.mjs`, `dev/run-ecosystem-tests.mjs` | `npm run test:protocols:e2e`, `npm run test:ecosystem`                                        |
| `dev/new-worktree.sh`                                               | Tworzy izolowane drzewo robocze — patrz [WORKTREE_ISOLATION.md](../ops/WORKTREE_ISOLATION.md) |
| `dev/sync-ui-kit.sh`                                                | Synchronizuje `packages/ui-kit/src` z przypiętym zatwierdzeniem nadrzędnym                    |

Inwentarz i zasady bramy: [QUALITY_GATES.md](QUALITY_GATES.md).

## `config/` — wersja konfiguracji i stan bramy

| Ścieżka                                  | Zamiar                                                                                                                                 |
| ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `i18n.json` / `i18n-schema.json`         | Obsługiwane ustawienia regionalne (źródło liczby ustawień regionalnych) i ich schemat                                                  |
| `payloadRules.json`                      | Reguły dotyczące ładunku nadrzędnego (`open-sse/services/payloadRules.ts`)                                                             |
| `cli-tools-manifest.json`                | Manifest zintegrowanych narzędzi CLI (`bin/cli/cli-manifest.mjs`)                                                                      |
| `alibaba-free-tier-allowlist.json`       | lista dozwolonych modeli bezpłatnego poziomu Alibaba                                                                                   |
| `ci/toolchain.json`                      | wersje zestawu narzędzi CI                                                                                                             |
| `quality/quality-baseline.json`          | Bazowa grzechotka wielometryczna (zakres, ostrzeżenia, powielanie,…)                                                                   |
| `quality/*-baseline.json`                | Zamrożone linie bazowe dla poszczególnych bramek (złożoność, duplikacja, rozmiar pliku, wycinki kontroli typu, wykrywanie testów itp.) |
| `quality/*-allowlist.json`               | Listy dozwolonych bramek (zależności, licencje, przypisanie AI, testy zapomnianego rodzeństwa,…)                                       |
| `quality/eslint-suppressions.json`       | Zamrożone tłumienia ESLint zastosowane przez `npm run lint`                                                                            |
| `quality/gate-manifest.json`             | Manifest bramy sprawdzony przez `scripts/quality/gate-manifest.mjs`                                                                    |
| `quality/vitest-exclusions.json`         | Zapasy kwarantanny dla `vitest.quarantine.config.ts`                                                                                   |
| `quality/release-acceptance.schema.json` | Schemat dowodów akceptacji wydania — patrz [QUALITY_EVIDENCE_CONTRACT.md](QUALITY_EVIDENCE_CONTRACT.md)                                |
| `release/`                               | Uzgodnienia dziennika zmian i natywny manifest wreq-js, spis licencji i powiadomienia                                                  |

## `changelog.d/` — fragmenty dziennika zmian

PR dodaje jeden fragment zamiast edytować `CHANGELOG.md`: `features/`, `fixes/` lub `maintenance/`, o nazwie `<PR-number>-<slug>.md`. W momencie wydania `scripts/release/aggregate-changelog.mjs` składa je do `CHANGELOG.md` i usuwa; `npm run check:changelog-integrity` je sprawdza. Szczegóły w `changelog.d/README.md`.

---

## `docs/` — dokumentacja publiczna

Sekcje wymienione w `source.config.ts` kompilują się do witryny `/docs` (z wyłączeniem kilku stron bezpieczeństwa przeznaczonych tylko dla operatora); `docs/meta.json` ustawia kolejność paska bocznego. Zacznij od [README.md](../README.md).

| Ścieżka                 | Zawartość                                                                                                                                                                                  |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `getting-started/`      | Szybki start, własny hosting, dostawcy, bezpłatne poziomy, Auto-Combo i przewodniki po plikach cookie                                                                                      |
| `guides/`               | Podręczniki operatora i programisty: konfiguracja, Docker, Electron, PWA, Termux, CLIs, i18n, rozwiązywanie problemów, podręcznik użytkownika                                              |
| `architecture/`         | Architektura, odniesienie do bazy kodu, receptury modyfikacji, autoryzacja, odporność, bramy jakości, system projektowania, ta mapa                                                        |
| `reference/`            | referencja API, zmienne środowiskowe, flagi funkcji, narzędzia CLI, bezpłatne warstwy, wygenerowane referencje dostawcy, usunięci dostawcy                                                 |
| `frameworks/`           | MCP, A2A, ACP, umiejętności, pamięć, wtyczki, agenci w chmurze, webhooki, evals, eksport logów, Radar, plac zabaw,…                                                                        |
| `routing/`              | Auto-Combo, rozumowanie replay/routing, udział przydziału, drabina subskrypcji, ścisły zerowy koszt,…                                                                                      |
| `security/`             | Poręcze, usuwanie błędów, CORS, SSO, polityka dotycząca wyjść, poziomy ochrony tras, łańcuch dostaw,…                                                                                      |
| `compression/`          | Przewodnik po kompresji, silniki, RTK, format reguły, pakiety językowe, edycja kontekstu                                                                                                   |
| `ops/`                  | Przepływ wersji, rozgałęzianie, łączenie pociągów, wdrażanie (VM, Fly.io, Kubernetes), baza danych, serwery proxy, drzewa robocze, szczegóły twardych reguł                                |
| `providers/`            | Przewodniki dla poszczególnych dostawców (Claude Code, ChatGPT Web, Cursor, GitHub Copilot,…)                                                                                              |
| `comparison/`           | OmniRoute w porównaniu z alternatywami                                                                                                                                                     |
| `integrations/`         | Uwagi dotyczące integracji (natywny fal.ai, MarkItDown MCP); nie skompilowany do `/docs`                                                                                                   |
| `openapi.yaml`          | źródło OpenAPI ; zasila `src/app/docs/lib/openapi.generated.ts`, `public/openapi.yaml` i `bin/cli/api-commands/`                                                                           |
| `diagrams/`             | Źródła syreny (`.mmd`), renderowane SVGs (`exported/`) i README SVGs z `scripts/docs/gen-readme-*`                                                                                         |
| `assets/`               | Flaga językowa SVGs i inne zasoby README                                                                                                                                                   |
| `screenshots/`          | Zrzuty ekranu używane przez README i przewodniki                                                                                                                                           |
| `i18n/`                 | Przetłumaczone kopie lustrzane: jeden folder na lokalizację (66) z dokumentami głównymi i podzbiorem `docs/` ; wyprodukowany przez `npm run i18n:run` — patrz [I18N.md](../guides/I18N.md) |
| najwyższy poziom `*.md` | `README.md` (indeks dokumentów), `DEVELOPER-ENVIRONMENT.md` i kilka samodzielnych notatek                                                                                                  |

Kluczowe punkty wejścia: [ARCHITECTURE.md](ARCHITECTURE.md), [CODEBASE_DOCUMENTATION.md](CODEBASE_DOCUMENTATION.md), [MODIFICATION_SCENARIOS.md](MODIFICATION_SCENARIOS.md), [ENVIRONMENT.md](../reference/ENVIRONMENT.md), [PROVIDER_REFERENCE.md](../reference/PROVIDER_REFERENCE.md) (wygenerowane przez `npm run gen:provider-reference`).

---

## `tests/` — zestawy testów

Około 9670 śledzonych plików. Pliki testowe należą tutaj, a nie do katalogu głównego projektu. Wyjątki: foldery `__tests__/` znajdujące się w `src/` i `open-sse/`, które zbierają konfiguracje Vitest.

| Ścieżka                                                | Zawartość                                                                                                                                                                                   | Biegacz                                                                                 |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `tests/unit/`                                          | Testy jednostkowe (ponad 9 000 plików): wiele na najwyższym poziomie, plus foldery domeny (`ui/`, `compression/`, `build/`, `guardrails/`, `db/`, `cli/`, `api/`, `dashboard/`, `combo/`,…) | Program uruchamiający test węzła (`npm run test:unit`); `*.tsx` przez `test:vitest:ui`  |
| `tests/unit/serial/`                                   | Testy wrażliwe na procesor są uruchamiane przy współbieżności 1                                                                                                                             | `npm run test:unit:serial`                                                              |
| `tests/unit/autoCombo/`, `tests/unit/api/**/*.spec.ts` | Vitest suites w drzewie jednostek                                                                                                                                                           | `npm run test:vitest`                                                                   |
| `tests/integration/`                                   | Testy integracyjne wielomodułowe i DB ; `combo-matrix/`, `combo-live/`, `services/`                                                                                                         | `npm run test:integration`, `test:combo:matrix`, `test:combo:live`, `test:services:int` |
| `tests/e2e/`                                           | Playwright `*.spec.ts` + apartamenty na żywo `ecosystem.test.ts`, `protocol-clients.test.ts`                                                                                                | `npm run test:e2e`, `test:ecosystem`, `test:protocols:e2e`                              |
| `tests/boundary/`                                      | `*.live.test.ts` przeciwko działającej instancji                                                                                                                                            | `npm run test:boundary:live`                                                            |
| `tests/homolog/`                                       | Zestawy homologacyjne (`api/`, `ui/` z własną konfiguracją Playwright )                                                                                                                     | `npm run homolog` — patrz [HOMOLOGATION.md](../ops/HOMOLOGATION.md)                     |
| `tests/load/`                                          | Ładowanie i wchłanianie skryptów (k6)                                                                                                                                                       | Nocny przepływ pracy dotyczący odporności                                               |
| `tests/_setup/`                                        | `--import` / pliki instalacyjne (izolowany katalog danych, ochrona wyjścia, wypełnienia Vitest UI )                                                                                         | Załadowane przez biegaczy                                                               |
| `tests/_helpers/`, `tests/helpers/`                    | Wspólne pomoce testowe (złote migawki, sesja zarządzania,…)                                                                                                                                 | Zaimportowane przez testy                                                               |
| `tests/fixtures/`                                      | Dane urządzeń i urządzenia procesów potomnych                                                                                                                                               | Zaimportowane przez testy                                                               |
| `tests/snapshots/`                                     | Złote pilniki do `tests/helpers/goldenSnapshot.ts`                                                                                                                                          | Zaimportowane przez testy                                                               |
| `tests/manual/`                                        | pliki `.http` do ręcznych wywołań REST                                                                                                                                                      | Podręcznik                                                                              |
| `tests/security/`                                      | Skrypty powłoki zabezpieczającej                                                                                                                                                            | Urządzenia do testów ręcznych/jednostkowych                                             |
| `tests/types/`                                         | Osprzęt kontraktowy na poziomie typu                                                                                                                                                        | —                                                                                       |

Pełna macierz: `CONTRIBUTING.md` → „Testy uruchomieniowe” i [COVERAGE_PLAN.md](../ops/COVERAGE_PLAN.md).

---

## `deploy/` — Kubernetes

| Ścieżka                                            | Zamiar                                                                                                               |
| -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `deploy/helm/omniroute/`                           | Wykres Helm (`Chart.yaml`, `values.yaml`, szablony wdrożenia, usługi, ingresu, PVC, sekret, mapa konfiguracji)       |
| `deploy/kubernetes/base/`                          | Dostosuj bazę (przestrzeń nazw, wdrożenie, usługa, PVC, mapa konfiguracji, polityka sieciowa, `secret.example.yaml`) |
| `deploy/kubernetes/overlays/k3s/`, `overlays/k8s/` | Nakładki specyficzne dla klastra (klasa pamięci, zasoby, sondy)                                                      |
| `deploy/kubernetes/components/`                    | Opt-in Ingress dla ingress-nginx lub Traefik, każdy z własną regułą zezwalającą NetworkPolicy                        |

Zobacz [KUBERNETES_DEPLOYMENT_GUIDE](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md)

## `docker/` — obrazy pomocnicze

| Ścieżka                             | Zamiar                                                                                                                  |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `docker/chatgpt-web-codex-browser/` | Bezgłowy obraz przeglądarki z proxy CDP dla executora ChatGPT Web — patrz [CHATGPT_WEB.md](../providers/CHATGPT_WEB.md) |
| `docker/devin-bridge/`              | obraz mostu Devin, plik redagowania, drwiny i strażnik sieci                                                            |
| `docker/vnc-browser/`               | Chromium z VNC do interaktywnych sesji przeglądarki                                                                     |

Głównym obrazem jest korzeń `Dockerfile`; zobacz [DOCKER_GUIDE](../guides/DOCKER_GUIDE.md).

## przepisy społeczności `contrib/` — (nie są oficjalnie obsługiwane)

| Ścieżka                 | Zamiar                                                                                                                                                    |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `contrib/podman/`       | Quadlety Podmana (kontener, wolumen, sieć, Redis)                                                                                                         |
| `contrib/vps/`          | VPS `compose.yaml` + `.env.example`                                                                                                                       |
| `contrib/windows/`      | Wyrzutnie `.bat` do uruchamiania z kasy Windows                                                                                                           |
| `contrib/session-sync/` | README aby uzyskać rozszerzenie przeglądarki z synchronizacją sesji innej firmy — zobacz [SESSION-SYNC-EXTENSION.md](../guides/SESSION-SYNC-EXTENSION.md) |

## `examples/`

| Ścieżka                         | Zamiar                                                                       |
| ------------------------------- | ---------------------------------------------------------------------------- |
| `examples/omniroute-cmd-hello/` | Minimalna wtyczka poleceń — patrz [PLUGINS.md](../frameworks/PLUGINS.md)     |
| `examples/plugins/`             | Przykładowe wtyczki: langfuse, request-logger, topic-manager, Welcome-banner |
| `examples/quickstart/`          | Fragmenty klienta: curl, Node.js (axios), PHP, Python                        |

---

## integracja `.github/` — GitHub

| Ścieżka                                                      | Zamiar                                                                                                                                                                                                                                                                                                        |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `.github/workflows/`                                         | CI (`ci.yml`, `quality.yml`, `build.yml`), skanowanie bezpieczeństwa (`codeql.yml`, `semgrep.yml`, `scorecard.yml`, `dast-smoke.yml`), zaplanowane pakiety `nightly-*.yml`, publikowanie (`npm-publish.yml`, `docker-publish.yml`, `electron-release.yml`), przepływy pracy związane z wydaniem i konserwacją |
| `.github/actions/npm-ci-retry/`                              | Akcja złożona: `npm ci` z pamięcią podręczną i ponowna próba                                                                                                                                                                                                                                                  |
| `.github/actions/prepare-unit-storage/`                      | Akcja złożona: zwalnia miejsce na dysku Runner, a następnie instaluje zależności                                                                                                                                                                                                                              |
| `.github/ISSUE_TEMPLATE/`                                    | Formularze problemów z błędami, funkcjami i zakresem testów                                                                                                                                                                                                                                                   |
| `.github/pull_request_template.md`, `PULL_REQUEST_TEMPLATE/` | Domyślny szablon PR plus warianty bugfix/feature                                                                                                                                                                                                                                                              |
| `.github/CODEOWNERS`, `FUNDING.yml`, `dependabot.yml`        | Właściciele kodu, linki sponsorskie, aktualizacje zależności                                                                                                                                                                                                                                                  |
| `.github/labels.yml`                                         | Definicje etykiet zastosowane przez `npm run labels:sync`                                                                                                                                                                                                                                                     |
| `.github/copilot-instructions.md`                            | instrukcje GitHub Copilot (powierzchnia agenta-instrukcji)                                                                                                                                                                                                                                                    |

mapa stanowisk CI : [QUALITY_GATES.md](QUALITY_GATES.md).

## haki `.husky/` — git

| Plik         | Zamiar                                                                                                                                                                                                       |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `pre-commit` | Sprawdzanie tożsamości Git, uruchamianie lint, manifest bramy, synchronizacja dokumentów, dowolny budżet, mechanizm zapadkowy ze skalą typu, śledzone artefakty i sprawdzanie migawek interfejsu użytkownika |
| `commit-msg` | `scripts/check/check-ai-attribution.mjs` w komunikacie zatwierdzenia                                                                                                                                         |
| `pre-push`   | Celowo lekki: kontrola poprawności PATH/npm, która wychodzi 0                                                                                                                                                |

Środowisko wykonawcze haka w `.husky/_/` jest generowane podczas instalacji i nie jest śledzone.

---

## Wskazówki dotyczące nawigacji

- **Nowy współpracownik?** `CONTRIBUTING.md` → `AGENTS.md` → [ARCHITECTURE.md](ARCHITECTURE.md) → [CODEBASE_DOCUMENTATION.md](CODEBASE_DOCUMENTATION.md).
- **Zmiana czegoś powszechnego** (dostawca, trasa, moduł DB, narzędzie MCP, umiejętność A2A )? Śledź [MODIFICATION_SCENARIOS.md](MODIFICATION_SCENARIOS.md).
- **Dodajesz dostawcę?** Najpierw sprawdź [REMOVED_PROVIDERS.md](../reference/REMOVED_PROVIDERS.md), a następnie sprawdź krzyżowo [PROVIDER_REFERENCE.md](../reference/PROVIDER_REFERENCE.md).
- **Działasz lokalnie?** [SETUP_GUIDE](../guides/SETUP_GUIDE.md).
- **Wdrażasz?** [DOCKER_GUIDE](../guides/DOCKER_GUIDE.md), [SELF_HOST_GUIDE](../getting-started/SELF_HOST_GUIDE.md), [VM_DEPLOYMENT_GUIDE](../ops/VM_DEPLOYMENT_GUIDE.md), [FLY_IO_DEPLOYMENT_GUIDE](../ops/FLY_IO_DEPLOYMENT_GUIDE.md), [KUBERNETES_DEPLOYMENT_GUIDE](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md)
- **Zwalnianie?** [RELEASE_CHECKLIST](../ops/RELEASE_CHECKLIST.md).
- **Brama jakości nie powiodła się?** [QUALITY_GATES.md](QUALITY_GATES.md) i [QUALITY_GATE_PLAYBOOK.md](../ops/QUALITY_GATE_PLAYBOOK.md).

# Contributing to OmniRoute (Polski)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Dziękujemy za zainteresowanie współtworzeniem projektu! Ten przewodnik zawiera wszystko, czego potrzebujesz, aby rozpocząć.

Oficjalny proces dotyczący poszczególnych zmian opisano w
[Contribution Golden Path](docs/ops/CONTRIBUTION_GOLDEN_PATH.md). Dokument ten przyporządkowuje zmiany dotyczące dostawców, routingu,
UI/UX, i18n, CLI, bazy danych oraz kompilacji/wdrażania do odpowiednich kontraktów, ukierunkowanych testów, zakresu CI
i kroków uzgadniania.

---

## Konfiguracja rozwoju

### Warunki wstępne

- **Node.js** `>=22.22.2 <23` lub `>=24.0.0 <27` (zalecane: 24 LTS)
- **npm** 10 +

> **Windows z węzłem 24:** użyj aktualnej wersji 24 łatek LTS (co najmniej 24.20.0). Wcześniejsze wydania mogą zostać przerwane po pomyślnych testach, gdy `--test-force-exit` zamknie proces. [Poprawka Windows libuv](https://github.com/nodejs/node/pull/61999) Node rozwiązuje tę awarię środowiska wykonawczego; pozostaw włączone potwierdzenia testów i kontrole wyjścia biegacza.

- **Git**

### Sklonuj i zainstaluj

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

Do instalacji użyj kasy z własnym drzewem zależności. Aby dopasować wersję npm CI, użyj pinu w [config/ci/toolchain.json](../../../config/ci/toolchain.json).

`setup:dev` przygotowuje zablokowany plik wykonywalny Bun, weryfikuje zainstalowane natywne środowiska wykonawcze, synchronizuje `.env` i instaluje hooki Husky. Przygotuj plik wykonywalny OpenCode przed lokalnym uruchomieniem pakietu integracyjnego.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### Zmienne środowiskowe

Uruchom `npm run env:sync`, aby utworzyć `.env` z szablonu lub dodać brakujące wpisy. Generuje sól maszynową ID dla nowego środowiska i zachowuje istniejące wartości. Serwer udostępnia tajne klucze JWT i API przy pierwszym uruchomieniu.

Kluczowe zmienne dla rozwoju:

| Zmienny                | Domyślne rozwiązanie rozwojowe | Opis                                                                                                                                                           |
| ---------------------- | ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                        | Port serwera                                                                                                                                                   |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128`       | Baza URL dla frontendu                                                                                                                                         |
| `JWT_SECRET`           | (generowane przy uruchomieniu) | tajemnica podpisania JWT                                                                                                                                       |
| `INITIAL_PASSWORD`     | _(nieoprawny)_                 | Opcjonalne hasło pierwszego uruchomienia; pozostaw nieustawione dla kreatora dołączania (jednorazowy token ładowania początkowego w logach poza pętlą zwrotną) |
| `APP_LOG_LEVEL`        | `info`                         | Poziom szczegółowości dziennika                                                                                                                                |

### Ustawienia panelu

Pulpit nawigacyjny udostępnia przełączniki UI dla funkcji, które można również skonfigurować za pomocą zmiennych środowiskowych:

| Ustawianie lokalizacji    | Dźwignia kolankowa        | Opis                                   |
| ------------------------- | ------------------------- | -------------------------------------- |
| Ustawienia → Zaawansowane | Tryb debugowania          | Włącz dzienniki żądań debugowania (UI) |
| Ustawienia → Ogólne       | Widoczność paska bocznego | sekcje paska bocznego Show/hide        |

Te ustawienia są przechowywane w bazie danych i zachowują się po ponownym uruchomieniu, zastępując wartości domyślne env var, gdy są ustawione.

### Działa lokalnie

```bash
# Development mode (hot reload)
npm run dev

# Production build
npm run build    # next build → .build/next/ then assembleStandalone → dist/
npm run start

# Fast backend/API-only compile for contributor changes
npm run build:contributor

# Release build (clean rebuild + HEAD sentinel — required for deploy)
npm run build:release   # rm -rf .build dist && build + writes dist/BUILD_SHA

# Common port configuration
PORT=20128 NEXT_PUBLIC_BASE_URL=http://localhost:20128 npm run dev
```

Kompilacja współautora sprawdza tylko kompilację: nie składa samodzielnej dystrybucji ani nie tworzy opcjonalnych zasobów pakietu natywnego. Użyj zwykłej kompilacji produkcyjnej, jeśli chcesz sprawdzić poprawność pakietu, który można wysłać.

### Zbuduj układ wyjściowy

| Informator | Zawartość                                                                | Śledzone |
| ---------- | ------------------------------------------------------------------------ | -------- |
| `src/`     | Źródło aplikacji (TypeScript / TSX)                                      | Tak      |
| `.build/`  | Półprodukty — `next build` wyjście (gitignored, `distDir = .build/next`) | NIE      |
| `dist/`    | Pakiet do wysyłki — zmontowany przez `assembleStandalone` (gitignored)   | NIE      |

Potok kompilacji to pojedynczy przebieg:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` dodatkowo najpierw czyści oba katalogi i zapisuje `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) jako wskaźnik integralności wdrażania.

`npm run build:contributor` używa profilu kompilacji przeznaczonego wyłącznie do zaplecza. Tymczasowo blokuje pliki UI pulpitu nawigacyjnego podczas budowania, zachowuje procedury obsługi tras API i przywraca oryginalne pliki po kompilacji. Użyj `npm run build` do zmian wpływających na pulpit nawigacyjny UI lub do sprawdzenia pełnej wersji; profil współautora nie zastępuje kompilacji wydania.

> **VPS wdrożyć notatkę:** zdalny katalog obrazów `/usr/lib/node_modules/omniroute/app/` pozostaje niezmieniony. Umiejętności wdrażania rsynchronizują z nim zawartość `dist/`. Przesunięto tylko ścieżkę wyjściową kompilacji w repo (`app/` → `dist/`).

Domyślne URLs:

- **Panel** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Przepływ pracy z Git

> ⚠️ **NIGDY nie wykonuj commitów bezpośrednio do `main`.** Zawsze używaj gałęzi funkcjonalnych.
>
> **Gałąź bazowa PR:** wybierz aktywną gałąź `release/vX.Y.Z` (nie `main`). Zobacz
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md), aby poznać model
> osobnej gałęzi dla każdego wydania oraz tworzenia tagu podczas publikacji.

```bash
# Utwórz gałąź od najnowszego commita aktywnej gałęzi wydania (przykład: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... wprowadź zmiany ...
git commit -m "feat: opisz swoją zmianę"
git push -u origin feat/your-feature-name
# Otwórz Pull Request z base = release/v3.8.49
```

### Nazewnictwo gałęzi

| Prefiks     | Przeznaczenie                |
| ----------- | ---------------------------- |
| `feat/`     | Nowe funkcje                 |
| `fix/`      | Poprawki błędów              |
| `refactor/` | Restrukturyzacja kodu        |
| `docs/`     | Zmiany w dokumentacji        |
| `test/`     | Dodawanie/poprawianie testów |
| `chore/`    | Narzędzia, CI, zależności    |

### Komunikaty commitów

Stosuj standard [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: dodaj wyłącznik awaryjny dla wywołań dostawców
fix: rozwiąż przypadek brzegowy walidacji sekretu JWT
docs: zaktualizuj SECURITY.md o ochronę danych PII
test: dodaj testy jednostkowe obserwowalności
refactor(db): skonsoliduj tabele limitów szybkości
```

Zakresy (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## Testy uruchomieniowe

```bash
# All tests (unit + vitest + ecosystem + e2e)
npm run test:all

# Single test file (Node.js native test runner — most tests use this)
node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/your-file.test.ts

# Only the unit tests impacted by your change (same TIA selector as the CI gate, #8084)
npm run test:scoped            # changes in the last commit (or the working tree)
npm run test:scoped:staged     # staged changes only — pairs well with a pre-commit run
npm run test:scoped:full       # rebuild the import-graph map first (after adding/moving files)
# Exit 1 + "run the full suite" means a hub file (tsconfig, package.json, …) or an
# unmapped source changed — the selector fails safe, it never silently skips.

# Vitest (MCP server, autoCombo, cache)
npm run test:vitest

# E2E tests (requires Playwright)
npm run test:e2e

# Protocol clients E2E (MCP transports, A2A)
npm run test:protocols:e2e

# Ecosystem compatibility tests
npm run test:ecosystem

# Full-suite coverage with the 60% floor (the blocking bar is the CI ratchet, see "Coverage notes")
npm run test:coverage
npm run coverage:report

# Lint + format check
npm run lint
npm run check

# Gated real-upstream combo smoke (requires VPS access + real provider credits)
# Hits REAL providers — costs a little. NEVER runs in CI. Skips cleanly without the gate.
# Needs: ssh root@192.168.0.15 access (sources a read-only DB snapshot from the VPS).
RUN_COMBO_LIVE=1 npm run test:combo:live

# Phase-3 VPS live smoke — plain Node ESM scripts, hit the live .15 server directly.
# Requires: ssh root@192.168.0.15 access (combos created/torn down via SSH sqlite).
# Hits REAL providers (small cost). Creates/deletes only __live_test__* combos. NEVER runs in CI.
# REQUIRE_API_KEY=false on .15 so no API key needed, but honors COMBO_LIVE_BASE_URL / COMBO_LIVE_API_KEY if set.
npm run test:combo:live:vps              # 7 HTTP scenarios (priority/round-robin/weighted/cost/fusion/auto + health)
npm run test:combo:live:vps:failover     # adds a real cross-provider failover scenario (8 total)
```

Uwagi dotyczące zasięgu:

- `npm run test:coverage` czyści `coverage/` przed uruchomieniem `c8`. Mierzy pokrycie źródeł dla głównego zestawu testów jednostkowych, wyklucza `tests/**` i obejmuje `open-sse/**`.
- Jego flagi `--check-coverage` wymuszają 60% statements/lines/functions/branches. Jest to absolutny najniższy poziom twardej reguły 9 w [`AGENTS.md`](../../../AGENTS.md), a nie słupek decydujący o żądaniu ściągnięcia.
- Pasek blokujący to zapadka pokrycia: metryka `coverage.*` w [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json), oceniana na podstawie CI** Zasięg** sprawdzać. Przeczytaj bieżące wartości z tego pliku, a nie z dokumentu: wydanie zaostrza je za pomocą `npm run quality:ratchet -- --update`. Bieg, który przekracza 60% podłogi, może nadal nie zadziałać.
- Na typowej maszynie programistycznej monolityczny `npm run test:coverage` może nie zostać ukończony. Cały pakiet zapisuje dziesiątki gigabajtów surowego pokrycia V8, a `c8` składa to wszystko na koniec przebiegu. CI nie uruchamia tego w ten sposób. Każdy fragment jednostki składa własne pokrycie, a zadanie Pokrycie łączy wyniki fragmentu w jeden raport ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), sekcje „Pokrycie jednostki: scalone na fragment” i „Zapadka pokrycia działa w `test-coverage`”).
- Aby przeczytać wynik decydujący o żądaniu ściągnięcia, otwórz plik** Zasięg** sprawdzać. Podsumowanie zadania zawiera raport zasięgu i wynik mechanizmu zapadkowego, a artefakt `coverage-report` zawiera `coverage-summary.json` i `coverage-report.md`. Zadanie jest uruchamiane tylko wtedy, gdy każdy fragment jednostki został uruchomiony i przeszedł. W przypadku żądania ściągnięcia wersji roboczej, w przypadku żądania ściągnięcia, CI klasyfikuje jako brak zmian w kodzie lub po czerwonym odłamku,** Zasięg** wyświetla się jako pominięte, bez podsumowania i artefaktów. W przypadku żądania ściągnięcia innego niż wersja robocza, które zmienia kod i zostało otwarte z gałęzi tego repozytorium, plik**PR Komentarz do zakresu** Job publikuje raport jako komentarz. Gdy pokrycie nie zostało uruchomione, ten komentarz informuje, że artefakt zasięgu nie był dostępny.
- Jeśli PR zmieni kod produkcyjny w `src/`, `open-sse/`, `electron/` lub `bin/`, musi dodać lub zaktualizować automatyczne testy w tym samym PR
- `npm run coverage:report` drukuje szczegółowy raport plik po pliku z ostatniego przebiegu pokrycia
- `npm run test:coverage:legacy` zachowuje starszą metrykę do celów porównań historycznych
- Zobacz `docs/ops/COVERAGE_PLAN.md`, aby zapoznać się z planem stopniowej poprawy zasięgu

### Wymagania dotyczące żądania ściągnięcia

Przed otwarciem PR użyj [Złotej Ścieżki Wkładu](docs/ops/CONTRIBUTION_GOLDEN_PATH.md), aby uruchomić skupioną pętlę dla tego, co zmieniłeś. Pełny zestaw jednostek (podzielony w CI, patrz [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ), Vitest, poziom pokrycia i mechanizm zapadkowy (patrz „Uwagi dotyczące zakresu” powyżej) oraz kompilacja produkcyjna są w gestii CI— uruchamianie ich lokalnie nie dodaje żadnego sygnału, którego kontrole PR już ci nie dadzą, a na mniejszych maszynach może nasycić hosta (#8084):

- Uruchom pliki testowe obejmujące Twoją zmianę: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- Uruchom `npm run lint`
- Dołącz lub aktualizuj testy automatyczne w tym samym PR za każdym razem, gdy zmienia się kod produkcyjny
- W plikach `node:test` umieść każdy `await` najwyższego poziomu (taki jak `await import(...)`) przed pierwszym `test()` / `describe()`: pod `--test-force-exit`, testy zarejestrowane po tym, jak nigdy nie będą mogły działać po cichu (#18045; wymuszane przez `npm run check:test-tla-order`)
- Dołącz zmienione lub dodane pliki testowe do opisu PR, gdy kod produkcyjny uległ zmianie
- Sprawdź wynik SonarQube w PR, gdy klucze projektu są skonfigurowane w CI

Aktualny stan testu:** 122 pliki testów jednostkowych** pokrycie:

- Dostawca tłumaczeń i konwersji formatów
- Ograniczanie szybkości, wyłącznik automatyczny i odporność
- Semantyczna pamięć podręczna, idempotencja, śledzenie postępu
- Operacje i schemat bazy danych (21 modułów DB )
- przepływy OAuth i uwierzytelnianie
- Walidacja punktu końcowego API (Zod v4)
- narzędzia serwerowe MCP i egzekwowanie zakresu
- Systemy pamięci i umiejętności

---

## Styl kodu

- **ESLint** — uruchom `npm run lint` przed zatwierdzeniem zmian
- **Prettier** — automatyczne formatowanie za pomocą `lint-staged` podczas zatwierdzania zmian (2 spacje, średniki, podwójne cudzysłowy, szerokość 100 znaków, końcowe przecinki zgodne z es5)
- **TypeScript** — cały kod w `src/` używa `.ts`/`.tsx`; `open-sse/` używa `.ts`/`.js`; dokumentuj za pomocą TSDoc (`@param`, `@returns`, `@throws`)
- **Bez `eval()`** — ESLint wymusza `no-eval`, `no-implied-eval`, `no-new-func`
- **Walidacja Zod** — używaj schematów Zod v4 do walidacji wszystkich danych wejściowych API
- **Nazewnictwo**: pliki = camelCase/kebab-case, komponenty = PascalCase, stałe = UPPER_SNAKE

### Obsługa błędów / puste bloki catch

Nigdy nie pozostawiaj bloku `catch` bez wyjaśnienia. Przypisz go do jednej z dwóch kategorii (stanowi to praktyczne zastosowanie
bezwzględnej zasady „nigdy nie ignoruj po cichu błędów w strumieniach SSE”):

- **Celowe (nasze własne czyszczenie/telemetria typu best-effort)** — błąd w tym miejscu jest oczekiwany i
  nieszkodliwy; dodaj jednowierszowy komentarz z uzasadnieniem, bez logowania (ta konwencja pozwala uniknąć
  szumu wynikającego z logowania każdego żądania).

  ```ts
  } catch {} // zamknięcie już zamkniętego kontrolera po rozłączeniu klienta jest oczekiwane
  ```

- **Należy logować (kod zewnętrzny/dostarczony przez wywołującego albo zignorowanie błędu zmienia przepływ sterowania)** — zachowaj
  blok catch (nigdy nie pozwalaj, aby przerwał strumień), ale wyemituj kontekstowy wpis `console.debug`/`warn`, aby
  błąd można było wykryć.

  ```ts
  } catch (e) {
    console.debug("[STREAM] onFailure callback error:", e);
  }
  ```

Przykłady zastosowania znajdują się w `open-sse/utils/stream.ts` i `open-sse/utils/streamHandler.ts`.

---

## Struktura projektu

```
src/                        # TypeScript (.ts / .tsx)
├── app/                    # Next.js 16 App Router
│   ├── (dashboard)/        # Dashboard pages (23 sections)
│   ├── api/                # API routes (51 directories)
│   └── login/              # Auth pages (.tsx)
├── domain/                 # Policy engine (policyEngine, comboResolver, costRules, etc.)
├── lib/                    # Core business logic (.ts)
│   ├── a2a/                # Agent-to-Agent v0.3 protocol server
│   ├── acp/                # Agent Communication Protocol registry
│   ├── compliance/         # Compliance policy engine
│   ├── db/                 # SQLite domain modules + 130 migrations
│   ├── memory/             # Persistent conversational memory
│   ├── oauth/              # OAuth providers, services, and utilities
│   ├── skills/             # Extensible skill framework
│   ├── usage/              # Usage tracking and cost calculation
│   └── localDb.ts          # Re-export layer only — never add logic here
├── middleware/              # Request middleware (promptInjectionGuard)
├── mitm/                   # MITM proxy (cert, DNS, target routing)
├── shared/
│   ├── components/         # React components (.tsx)
│   ├── constants/          # Provider definitions (329), MCP scopes, 22 routing strategies
│   ├── utils/              # Circuit breaker, sanitizer, auth helpers
│   └── validation/         # Zod v4 schemas
└── sse/                    # SSE proxy pipeline

open-sse/                   # @omniroute/open-sse workspace
├── executors/              # 150 executor modules (executor classes + per-provider helpers)
├── handlers/               # 11 request handlers (chat, responses, embeddings, images, etc.)
├── mcp-server/             # MCP server (110 unique tools, 3 transports, 33 scopes)
├── services/               # 178 top-level services (combo, autoCombo, rateLimitManager, etc.)
├── translator/             # Format translators (OpenAI ↔ Claude ↔ Gemini ↔ Responses ↔ Ollama)
├── transformer/            # Responses API transformer
└── utils/                  # 22 utility modules (stream, TLS, proxy, logging)

electron/                   # Electron desktop app (cross-platform)

tests/
├── unit/                   # Node.js test runner (1,574 test files)
├── integration/            # Integration tests
├── e2e/                    # Playwright tests
├── security/               # Security tests
├── translator/             # Translator-specific tests
└── load/                   # Load tests

docs/
├── adr/                     # Architecture Decision Records
├── architecture/            # System architecture & resilience
├── comparison/              # OmniRoute vs alternatives
├── compression/             # Compression guides & rules
├── dev/                     # Development guides
├── diagrams/                # Architecture diagrams
├── frameworks/              # MCP, A2A, OpenCode, Memory, Skills
├── guides/                  # User guide, Docker, setup, troubleshooting
├── i18n/                    # Internationalized README translations
├── marketing/               # Marketing materials
├── ops/                     # Deployment, proxy, coverage, releases
├── providers/               # Provider-specific docs
├── reference/               # API reference, env vars, CLI tools, free tiers
├── releases/                # Release notes
├── routing/                 # Auto-combo engine, reasoning replay
├── screenshots/             # Dashboard screenshots
├── security/                # Guardrails, compliance, stealth, tokens
└── specs/                   # Design specs
```

---

## Dodawanie nowego dostawcy

### Krok 1: Zarejestruj stałe dostawcy

Dodaj je do `src/shared/constants/providers.ts` — są walidowane przez Zod podczas ładowania modułu.

### Krok 2: Dodaj executor (jeśli wymagana jest niestandardowa logika)

Utwórz executor w `open-sse/executors/your-provider.ts`, rozszerzający bazowy executor.

### Krok 3: Dodaj translator (jeśli format jest niezgodny z OpenAI)

Utwórz translatory żądań/odpowiedzi w `open-sse/translator/`.

### Krok 4: Dodaj konfigurację OAuth (jeśli dostawca korzysta z OAuth)

Dodaj dane uwierzytelniające OAuth w `src/lib/oauth/constants/oauth.ts` oraz usługę w `src/lib/oauth/services/`.

Jeśli dostawca nadrzędny rozpowszechnia publiczny OAuth client_id/secret lub klucz Firebase Web API w swoim publicznym CLI / pakiecie przeglądarkowym, **nie** osadzaj go jako literału ciągu znaków. Użyj `resolvePublicCred()` z `open-sse/utils/publicCreds.ts` i dodaj zamaskowany wpis bajtowy do `EMBEDDED_DEFAULTS`. Pełny obowiązkowy proces opisano w [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md).

W handlerach/executorach komunikaty o błędach przekazywane klientowi muszą przechodzić przez `buildErrorBody()` / `sanitizeErrorMessage()` z `open-sse/utils/error.ts` — nigdy nie umieszczaj nieprzetworzonego `err.stack` ani `err.message` w treści Response. Zobacz [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md).

### Krok 5: Zarejestruj modele

Dodaj definicje modeli w `open-sse/config/providerRegistry.ts`.

### Krok 6: Dodaj testy

Napisz testy jednostkowe w `tests/unit/`, obejmujące co najmniej:

- Rejestrację dostawcy
- Translację żądań/odpowiedzi
- Obsługę błędów

---

## Napraw bezpłatny plan w 10 minut

1. Otwórz oficjalną stronę dostawcy. Skopiuj zdanie lub pole JSON, które pokazuje zmianę.
2. Znajdź wiersz w `open-sse/config/freeModelCatalog.data.ts`. W razie potrzeby zaktualizuj `monthlyTokens`, `freeType` lub IDs. Zaktualizuj komentarz `// evidence:`, dodając URL, datę i cytat. Ustaw `FREE_CATALOG_CURATED_AT` na datę sprawdzenia źródła.
3. Aby uzyskać wiersz, który nadal zapewnia bezpłatny dostęp, uruchom pomocnika ze zaktualizowanym dostawcą i modelem IDs oraz oficjalnym źródłem URL.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   Dodaj JSON do tablicy `evidence` w `config/quality/free-catalog-evidence.json`, zastępując dowolny wpis w tym wierszu. Jeśli jest to wymagane, wypełnij każde `TODO` fragmentem źródłowym, podsumowaniem, ograniczeniami oraz swoim imieniem i nazwiskiem lub uchwytem GitHub. Usuń stary klucz wiersza z `debt`, jeśli jest obecny. Usuń nieaktualne rekordy dla modelu IDs, które zostały usunięte, których nazwę zmieniono lub które oznaczono jako `discontinued`.

4. W tym samym PR zaktualizuj sondę dostawcy w `scripts/quality/catalog-drift/manifest.json`. Zaktualizuj oczekiwaną frazę lub asercję JSON, `excerpt.sha256_16` i `backs`, jeśli ma to zastosowanie. Dodaj sondę, jeśli dostawca jej nie posiada. Użyj publicznego GET do strony lub API w domenie dostawcy. Jeśli dzisiejsze źródło zaprzecza katalogowi i poprawka musi poczekać, nie zmieniaj `backs`, aby ją ukryć. Powiedz to w numerze i opisie PR. Jeśli sonda nadal wykrywa tę samą zmianę po zamknięciu problemu jako zakończonego, detektor stwierdza, że sonda nadal widzi starą linię bazową.
5. Uruchom oba sprawdzenia.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. Otwórz PR i dodaj `Closes #<issue>` do jego opisu.

[Zgłoś zmianę w planie bezpłatnym](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). Gdy włączone jest zapisywanie problemów, codzienny detektor otwiera problemy `catalog-drift`, które każdy może odebrać.

---

## Lista kontrolna żądania ściągnięcia

- [ ] Testy zaliczone (`npm test`)
- [ ] Karnety lintingowe (`npm run lint`)
- [ ] Kompilacja zakończyła się sukcesem (`npm run build`)
- [ ] dodano typy TypeScript dla nowych funkcji publicznych i interfejsów
- [ ] Żadnych zakodowanych na stałe sekretów ani wartości zastępczych
- [ ] Publiczne dane uwierzytelniające nadrzędne osadzone za pośrednictwem `resolvePublicCred()` (patrz [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) ), nigdy jako literały
- [ ] Odpowiedzi na błędy przechodzą przez `buildErrorBody()` / `sanitizeErrorMessage()` — brak surowych śladów stosu w treściach odpowiedzi (patrz [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) )
- [ ] Polecenia powłoki (`exec` / `spawn`) przekazują wartości czasu wykonania przez `env`, a nie poprzez interpolację ciągów
- [ ] Wszystkie dane wejściowe zostały zweryfikowane za pomocą schematów Zod
- [ ] Dziennik zmian** fragment** dodano w `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` dla zmian widocznych dla użytkownika (zobacz [`changelog.d/README.md`](../../../changelog.d/README.md) ) — do** nie** edytuj bezpośrednio `CHANGELOG.md` ; fragmenty są agregowane w momencie wydania i nigdy nie powodują konfliktów między PRs
- [ ] Zaktualizowano dokumentację (jeśli dotyczy)
- [ ] Nie otwarto żadnych nowych alertów CodeQL / Secret-Scanning lub każdy z nich został odrzucony z uzasadnieniem technicznym odnoszącym się do odpowiedniego `docs/security/` ZQB
- [ ] Trasy generujące procesy potomne (`/api/mcp/`, `/api/cli-tools/runtime/`) sklasyfikowane jako `isLocalOnlyPath()` w `src/server/authz/routeGuard.ts` — patrz [Twarda reguła #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] Brak zwiastunów AI/bot `Co-authored-by` w komunikatach zatwierdzeń (twarda reguła #16) współpracownicy —, których praca jest ponownie wykorzystywana, otrzymują standardowe zwiastuny `Co-authored-by: Name <email>`

---

## Wydawanie wersji

Wydania są zarządzane za pomocą przepływu pracy `/generate-release`. Po utworzeniu nowego wydania GitHub pakiet jest **automatycznie publikowany w npm** za pośrednictwem GitHub Actions.

W przypadku wdrożeń na VPS użyj `npm run build:release` (zamiast `npm run build`) — polecenie wykonuje czystą
przebudowę, przygotowuje pakiet w katalogu `dist/` i zapisuje plik kontrolny `dist/BUILD_SHA`.
Następnie użyj umiejętności `/deploy-vps-*-cc`, które synchronizują katalog `dist/` zdalnie za pomocą rsync do katalogu `app/`.

---

## Uzyskiwanie pomocy

- **Architektura** : Patrz [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **API Odniesienie** : Patrz [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **Dokumenty bezpieczeństwa** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Dokumenty operacyjne** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **Kwestie** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)

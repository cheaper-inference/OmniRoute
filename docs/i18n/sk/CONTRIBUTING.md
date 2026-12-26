# Contributing to OmniRoute (Slovenčina)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Ďakujeme za váš záujem prispieť! Táto príručka obsahuje všetko, čo potrebujete na začiatok.

Oficiálny pracovný postup pre jednotlivé zmeny nájdete v dokumente
[Optimálny postup prispievania](docs/ops/CONTRIBUTION_GOLDEN_PATH.md). Priraďuje zmeny poskytovateľov, smerovania,
UI/UX, i18n, CLI, databázy a zostavenia/nasadenia k ich kontraktom, cieleným testom, pokrytiu CI
a krokom zosúladenia.

---

## Nastavenie vývoja

### Predpoklady

- **Node.js** `>=22.22.2 <23` alebo `>=24.0.0 <27` (odporúčané: 24 LTS)
- **npm** 10 +

> **Windows s Node 24:** použite aktuálne vydanie opravy 24 LTS (aspoň 24.20.0). Skoršie vydania sa môžu po úspešných testoch prerušiť, keď `--test-force-exit` ukončí proces. [Oprava Windows libuv uzla](https://github.com/nodejs/node/pull/61999) rieši tento pád behu; ponechajte testovacie tvrdenia a výstupné kontroly bežca povolené.

- **Git**

### Klonovať a nainštalovať

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

Na inštaláciu použite pokladňu s vlastným stromom závislostí. Ak chcete zodpovedať verzii npm CI, použite pin v [config/ci/toolchain.json](../../../config/ci/toolchain.json).

`setup:dev` pripraví uzamknutý spustiteľný Bun, overí nainštalované natívne runtime, synchronizuje `.env` a nainštaluje Husky hooks. Pred lokálnym spustením integračného balíka pripravte spustiteľný súbor OpenCode.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### Premenné prostredia

Spustite `npm run env:sync` a vytvorte `.env` zo šablóny alebo pridajte chýbajúce položky. Generuje stroj ID soľ pre nové prostredie a zachováva existujúce hodnoty. Server poskytuje tajomstvá kľúčov JWT a API pri prvom spustení.

Kľúčové premenné pre vývoj:

| Variabilné             | Vývojové predvolené         | Popis                                                                                                                                           |
| ---------------------- | --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                     | Port servera                                                                                                                                    |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128`    | Základňa URL pre frontend                                                                                                                       |
| `JWT_SECRET`           | (vygenerované pri spustení) | JWT podpisové tajomstvo                                                                                                                         |
| `INITIAL_PASSWORD`     | _(nenastavené)_             | Voliteľné heslo pri prvom spustení; ponechajte nenastavené pre sprievodcu registráciou (jednorazový bootstrap token v protokoloch off-loopback) |
| `APP_LOG_LEVEL`        | `info`                      | Zaznamenať úroveň výrečnosti                                                                                                                    |

### Nastavenia ovládacieho panela

Prístrojová doska poskytuje prepínače UI pre funkcie, ktoré možno konfigurovať aj prostredníctvom premenných prostredia:

| Nastavenie polohy      | Prepnúť                    | Popis                                   |
| ---------------------- | -------------------------- | --------------------------------------- |
| Nastavenia → Rozšírené | Režim ladenia              | Povoliť denníky žiadostí o ladenie (UI) |
| Nastavenia → Všeobecné | Viditeľnosť bočného panela | Show/hide sekcie bočného panela         |

Tieto nastavenia sú uložené v databáze a pretrvávajú počas reštartov, pričom pri nastavení prepíšu predvolené hodnoty env var.

### Beh lokálne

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

Zostava prispievateľa vykonáva overenie iba pri kompilácii: nezostavuje samostatnú distribúciu ani nevytvára voliteľné aktíva natívneho balenia. Keď potrebujete overiť odoslateľný balík, použite bežnú produkčnú zostavu.

### Zostavte rozloženie výstupu

| Adresár   | Obsah                                                                     | Sledované |
| --------- | ------------------------------------------------------------------------- | --------- |
| `src/`    | Zdroj aplikácie (TypeScript / TSX)                                        | áno       |
| `.build/` | Medziprodukty — `next build` výstup (gitignored, `distDir = .build/next`) | Nie       |
| `dist/`   | Odoslateľný balík — zostavený `assembleStandalone` (gitignorovaný)        | Nie       |

Potrubie zostavenia je jednorazové:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` dodatočne najprv vyčistí oba adresáre a zapíše `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) ako indikátor integrity nasadenia.

`npm run build:contributor` používa iba backendový profil zostavy. Dočasne zablokuje súbory UI dashboardu počas vytvárania, ponecháva obslužné nástroje smerovania API a po zostavení obnoví pôvodné súbory. Použite `npm run build` na zmeny, ktoré ovplyvňujú dashboard UI alebo na overenie úplného vydania; profil prispievateľa nenahrádza zostavu vydania.

> **Poznámka k nasadeniu VPS :** vzdialený adresár obrázkov `/usr/lib/node_modules/omniroute/app/` sa nemení. Zručnosti nasadenia doň synchronizujú obsah `dist/`. Presunula sa iba výstupná cesta zostavy v rámci repo (`app/` → `dist/`).

Predvolená URLs:

- **Dashboard** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Pracovný postup v Gite

> ⚠️ **NIKDY nevytvárajte commity priamo do vetvy `main`.** Vždy používajte vetvy pre funkcionality.
>
> **Základ PR:** ako cieľ nastavte aktívnu vetvu `release/vX.Y.Z` (nie `main`). Model
> jednej vetvy na vydanie + označenie tagom pri vydaní nájdete v dokumente
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md).

```bash
# Vytvorte vetvu z najnovšieho bodu aktívnej vetvy vydania (príklad: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... vykonajte zmeny ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# Otvorte Pull Request so základom = release/v3.8.49
```

### Pomenovanie vetiev

| Predpona    | Účel                     |
| ----------- | ------------------------ |
| `feat/`     | Nové funkcionality       |
| `fix/`      | Opravy chýb              |
| `refactor/` | Reštrukturalizácia kódu  |
| `docs/`     | Zmeny dokumentácie       |
| `test/`     | Pridanie/opravy testov   |
| `chore/`    | Nástroje, CI, závislosti |

### Správy commitov

Dodržiavajte štandard [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add circuit breaker for provider calls
fix: resolve JWT secret validation edge case
docs: update SECURITY.md with PII protection
test: add observability unit tests
refactor(db): consolidate rate limit tables
```

Rozsahy (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## Prebiehajúce testy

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

Poznámky k pokrytiu:

- `npm run test:coverage` vymaže `coverage/` pred spustením `c8`. Meria pokrytie zdroja pre testovaciu sadu hlavnej jednotky, nezahŕňa `tests/**` a zahŕňa `open-sse/**`.
- Jeho príznaky `--check-coverage` presadzujú 60 % statements/lines/functions/branches. To je absolútna spodná hranica tvrdého pravidla 9 v [`AGENTS.md`](../../../AGENTS.md), nie bar, ktorý rozhoduje o žiadosti o stiahnutie.
- Blokovacia lišta je miera pokrytia: metrika `coverage.*` v [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json), posudzovaná podľa CI** Pokrytie** skontrolovať. Čítajte aktuálne hodnoty z tohto súboru, nie z dokumentu: vydanie ich sprísňuje pomocou `npm run quality:ratchet -- --update`. Beh, ktorý prekročí 60% podlahu, môže stále zlyhať račňa.
- Na typickom vývojovom stroji nemusí monolitický `npm run test:coverage` dokončiť. Celá sada zapisuje desiatky gigabajtov surového pokrytia V8 a `c8` to všetko na konci behu zloží. CI to takto nespustí. Každý zlomok jednotky skladá svoje vlastné pokrytie a úloha Pokrytie kombinuje výsledky zlomku do jedného prehľadu ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), časti "Pokrytie jednotiek: zlúčené na zlomok" a "Pokrytie pokrytie beží v `test-coverage`").
- Ak si chcete prečítať výsledok, ktorý rozhoduje o žiadosti o stiahnutie, otvorte ju** Pokrytie** skontrolovať. Súhrn úlohy obsahuje správu o pokrytí a výsledok ratchetu a artefakt `coverage-report` obsahuje `coverage-summary.json` a `coverage-report.md`. Úloha sa spustí iba vtedy, keď prebehne a prejde každý zlomok jednotky. Pri požiadavke na stiahnutie konceptu, pri požiadavke na stiahnutie sa CI klasifikuje ako bez zmeny kódu alebo po červenom zlomku,** Pokrytie** zobrazuje sa ako preskočené, bez súhrnu alebo artefaktu. Pri požiadavke na stiahnutie, ktorá nie je konceptom, ktorá mení kód a bola otvorená z pobočky tohto archívu,**PR Coverage Comment** job uverejní správu ako komentár. Keď sa Pokrytie nespustilo, tento komentár hovorí, že artefakt pokrytia nebol k dispozícii.
- Ak PR zmení produkčný kód na `src/`, `open-sse/`, `electron/` alebo `bin/`, musí pridať alebo aktualizovať automatizované testy v rovnakom PR
- `npm run coverage:report` vytlačí podrobnú správu po jednotlivých súboroch z posledného cyklu pokrytia
- `npm run test:coverage:legacy` zachováva staršiu metriku pre historické porovnanie
- Pozrite si `docs/ops/COVERAGE_PLAN.md`, kde nájdete plán postupného zlepšovania pokrytia

### Vytiahnite požiadavky požiadavky

Pred otvorením PR použite [zlatú cestu príspevku](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) na spustenie zameranej slučky na to, čo ste zmenili. Kompletný balík jednotiek (zlomený v CI, pozri [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ), Vitest, spodná hranica pokrytia a račňa (pozri „Poznámky k pokrytiu“ vyššie) a produkčná zostava sú zodpovednosťou CI— ich lokálne spustenie nepridáva žiadny signál, ktorý vám už kontroly PR neposkytnú, a na menších počítačoch môže nasýtiť hostiteľa (#8084):

- Spustite testovacie súbory, ktoré pokrývajú vašu zmenu: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- Spustiť `npm run lint`
- Zahrňte alebo aktualizujte automatizované testy v rovnakom PR vždy, keď sa zmení produkčný kód
- V súboroch `node:test` umiestnite každý `await` najvyššej úrovne (napríklad `await import(...)`) pred prvý `test()` / `describe()`: pod `--test-force-exit` sa testy zaregistrované po ňom nemôžu v tichosti nikdy spustiť (#18045; vynútené `npm run check:test-tla-order`)
- Pri zmene výrobného kódu zahrňte zmenené alebo pridané testovacie súbory do popisu PR
- Skontrolujte výsledok SonarQube na PR, keď sú tajné kľúče projektu nakonfigurované v CI

Aktuálny stav testu:** 122 testovacích súborov jednotiek** pokrývajúci:

- Poskytovateľ prekladateľov a konverzie formátov
- Obmedzenie rýchlosti, istič a odolnosť
- Sémantická vyrovnávacia pamäť, idempotencia, sledovanie pokroku
- Databázové operácie a schéma (21 modulov DB )
- OAuth a overovanie
- validácia koncového bodu API (Zod v4)
- MCP serverové nástroje a presadzovanie rozsahu
- Systémy pamäte a zručností

---

## Štýl kódu

- **ESLint** — Pred potvrdením zmien spustite `npm run lint`
- **Prettier** — Automatické formátovanie prostredníctvom `lint-staged` pri potvrdení zmien (2 medzery, bodkočiarky, dvojité úvodzovky, šírka 100 znakov, koncové čiarky podľa es5)
- **TypeScript** — Všetok kód v `src/` používa `.ts`/`.tsx`; `open-sse/` používa `.ts`/`.js`; dokumentujte pomocou TSDoc (`@param`, `@returns`, `@throws`)
- **Žiadne `eval()`** — ESLint vynucuje `no-eval`, `no-implied-eval`, `no-new-func`
- **Validácia pomocou Zod** — Na validáciu všetkých vstupov API používajte schémy Zod v4
- **Pomenovanie**: Súbory = camelCase/kebab-case, komponenty = PascalCase, konštanty = UPPER_SNAKE

### Spracovanie chýb / prázdne bloky catch

Nikdy nenechávajte `catch` bez vysvetlenia. Zaraďte ho do jednej z dvoch kategórií (tým sa
zavádza do praxe striktné pravidlo „nikdy potichu neprehĺtať chyby v streamoch SSE“):

- **Zámerné (naše vlastné čistenie/telemetria typu best-effort)** — zlyhanie je v tomto prípade očakávané a
  neškodné; pridajte jednoriadkový komentár s odôvodnením, bez zaznamenávania do logu (táto konvencia sa vyhýba
  šumu spôsobenému zaznamenávaním každej požiadavky).

  ```ts
  } catch {} // zatvorenie už zatvoreného kontroléra po odpojení klienta je očakávané
  ```

- **Má sa zaznamenať do logu (externý kód/kód poskytnutý volajúcim alebo prehltnutie chyby mení tok riadenia)** — blok
  catch zachovajte (nikdy mu nedovoľte prerušiť stream), ale vypíšte kontextové `console.debug`/`warn`, aby sa
  zlyhanie dalo odhaliť.

  ```ts
  } catch (e) {
    console.debug("[STREAM] chyba callbacku onFailure:", e);
  }
  ```

Aplikované príklady nájdete v `open-sse/utils/stream.ts` a `open-sse/utils/streamHandler.ts`.

---

## Štruktúra projektu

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

## Pridanie nového poskytovateľa

### Krok 1: Registrácia konštánt poskytovateľa

Pridajte ich do `src/shared/constants/providers.ts` — pri načítaní modulu sa overujú pomocou Zod.

### Krok 2: Pridanie vykonávacieho modulu (ak je potrebná vlastná logika)

Vytvorte vykonávací modul v `open-sse/executors/your-provider.ts`, ktorý rozširuje základný vykonávací modul.

### Krok 3: Pridanie prekladača (ak nejde o formát OpenAI)

Vytvorte prekladače požiadaviek a odpovedí v `open-sse/translator/`.

### Krok 4: Pridanie konfigurácie OAuth (ak sa používa OAuth)

Pridajte prihlasovacie údaje OAuth do `src/lib/oauth/constants/oauth.ts` a službu do `src/lib/oauth/services/`.

Ak upstream poskytovateľ distribuuje verejný OAuth client_id/secret alebo kľúč Firebase Web API vo svojom verejnom CLI / balíku pre prehliadač, **nevkladajte** ho ako reťazcový literál. Použite `resolvePublicCred()` z `open-sse/utils/publicCreds.ts` a pridajte maskovaný bajtový záznam do `EMBEDDED_DEFAULTS`. Úplný povinný pracovný postup je zdokumentovaný v súbore [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md).

V obslužných moduloch/vykonávacích moduloch musia chybové hlásenia odosielané klientovi prejsť cez `buildErrorBody()` / `sanitizeErrorMessage()` z `open-sse/utils/error.ts` — nikdy nevkladajte nespracované `err.stack` ani `err.message` do tela Response. Pozrite si [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md).

### Krok 5: Registrácia modelov

Pridajte definície modelov do `open-sse/config/providerRegistry.ts`.

### Krok 6: Pridanie testov

Napíšte jednotkové testy v `tests/unit/`, ktoré pokrývajú minimálne:

- Registráciu poskytovateľa
- Preklad požiadaviek/odpovedí
- Spracovanie chýb

---

## Opravte si bezplatný plán za 10 minút

1. Otvorte oficiálnu stránku poskytovateľa. Skopírujte vetu alebo pole JSON, ktoré zobrazuje zmenu.
2. Nájdite riadok v `open-sse/config/freeModelCatalog.data.ts`. Aktualizujte `monthlyTokens`, `freeType` alebo IDs podľa potreby. Aktualizujte komentár `// evidence:` o URL, dátum a citát. Nastavte `FREE_CATALOG_CURATED_AT` na dátum, kedy ste skontrolovali zdroj.
3. Pre riadok, ktorý stále poskytuje bezplatný prístup, spustite pomocníka s aktualizovaným poskytovateľom a modelom IDs a oficiálnym zdrojom URL.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   Pridajte JSON do poľa `evidence` v `config/quality/free-catalog-evidence.json` a nahraďte ľubovoľnú položku pre tento riadok. Vyplňte každý `TODO` úryvkom zdroja, ak je to potrebné, zhrnutím, obmedzeniami a vaším menom alebo popisovačom GitHub. Odstráňte starý kľúč riadka zo `debt` ak je prítomný. Odstráňte zastarané záznamy pre model IDs, ktoré boli odstránené, premenované alebo označené `discontinued`.

4. V tom istom PR aktualizujte sondu poskytovateľa v `scripts/quality/catalog-drift/manifest.json`. Podľa potreby aktualizujte očakávanú frázu alebo výraz JSON, `excerpt.sha256_16` a `backs`. Pridajte sondu, ak poskytovateľ žiadnu nemá. Použite verejné GET na stránku alebo API na vlastnej doméne poskytovateľa. Ak je dnešný zdroj v rozpore s katalógom a oprava musí počkať, nemeňte `backs`, aby ste ho skryli. Povedzte to v čísle a v popise PR. Ak sonda stále deteguje tú istú zmenu aj po uzavretí problému ako dokončeného, detektor poznamená, že sonda stále vidí starú základnú čiaru.
5. Spustite obe kontroly.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. Otvorte PR a pridajte `Closes #<issue>` do jeho popisu.

[Nahláste zmenu bezplatného plánu](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). Keď je povolené zapisovanie problémov, denný detektor otvorí problémy `catalog-drift`, ktoré si môže vyzdvihnúť ktokoľvek.

---

## Vytiahnite kontrolný zoznam žiadosti

- [ ] Úspešné testy (`npm test`)
- [ ] Lining pass (`npm run lint`)
- [ ] Zostavenie bolo úspešné (`npm run build`)
- [ ] Typy TypeScript pridané pre nové verejné funkcie a rozhrania
- [ ] Žiadne pevne zakódované tajomstvá ani záložné hodnoty
- [ ] Verejné upstream poverenia vložené cez `resolvePublicCred()` (pozri [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) ), nikdy nie ako doslovné
- [ ] Smerovanie chybových odpovedí cez `buildErrorBody()` / `sanitizeErrorMessage()` — žiadne nespracované stopy zásobníka v telách odpovedí (pozri [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) )
- [ ] Príkazy shellu (`exec` / `spawn`) odovzdávajú hodnoty runtime cez `env`, nie cez reťazcovú interpoláciu
- [ ] Všetky vstupy overené schémami Zod
- [ ] Denník zmien** fragment** pridané pod `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` pre zmeny týkajúce sa používateľa (pozri [`changelog.d/README.md`](../../../changelog.d/README.md) ) — do** nie** upraviť `CHANGELOG.md` priamo; fragmenty sú agregované v čase vydania a nikdy nie sú v konflikte medzi PRs
- [ ] Aktualizovaná dokumentácia (ak je k dispozícii)
- [ ] Neboli otvorené žiadne nové upozornenia CodeQL / Secret-Scanning alebo boli všetky zamietnuté s technickým odôvodnením odkazujúcim na príslušný `docs/security/`
- [ ] Cesty, ktoré vytvárajú podriadené procesy (`/api/mcp/`, `/api/cli-tools/runtime/`) klasifikované ako `isLocalOnlyPath()` v `src/server/authz/routeGuard.ts` — pozri [tvrdé pravidlo #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] Žiadne upútavky AI/bot `Co-authored-by` v správach o odovzdaní (Hard Rule #16) Ľudskí spolupracovníci —, ktorých práca sa opätovne používa, sú pripisovaní štandardným upútavkam `Co-authored-by: Name <email>`

---

## Vydávanie verzií

Vydávanie verzií sa spravuje prostredníctvom pracovného postupu `/generate-release`. Keď sa vytvorí nové vydanie GitHub Release, balík sa **automaticky publikuje do npm** prostredníctvom GitHub Actions.

Pri nasadeniach na VPS použite `npm run build:release` (nie `npm run build`) — vykoná čisté
zostavenie, pripraví balík v adresári `dist/` a zapíše kontrolný súbor `dist/BUILD_SHA`.
Potom použite zručnosti `/deploy-vps-*-cc`, ktoré pomocou rsync synchronizujú adresár `dist/` so vzdialeným adresárom `app/`.

---

## Získanie pomoci

- **Architektúra** : Pozri [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **API Referencia** : Pozri [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **Bezpečnostné dokumenty** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Operačné dokumenty** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **Problémy** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)

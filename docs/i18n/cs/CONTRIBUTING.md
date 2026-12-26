# Contributing to OmniRoute (Čeština)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Thank you for your interest in contributing! This guide covers everything you need to get started.

---

## Nastavení vývoje

### Předpoklady

- **Node.js** `>=22.22.2 <23` nebo `>=24.0.0 <27` (doporučeno: 24 LTS)
- **npm** 10 +

> **Windows s Node 24:** použijte aktuální vydání 24 LTS patche (alespoň 24.20.0). Dřívější verze se mohou po úspěšných testech přerušit, když `--test-force-exit` proces uzavře. [Oprava Windows libuv](https://github.com/nodejs/node/pull/61999) uzlu řeší tento pád běhového prostředí; ponechte aktivované testovací aserce a výstupní kontroly běžců.

- **Git**

### Klonovat a nainstalovat

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

Pro instalaci použijte pokladnu s vlastním stromem závislostí. Chcete-li odpovídat verzi npm CI, použijte pin v [config/ci/toolchain.json](../../../config/ci/toolchain.json).

`setup:dev` připraví zamčený spustitelný soubor Bun, ověří nainstalovaná nativní runtime, synchronizuje `.env` a nainstaluje Husky hooks. Před lokálním spuštěním integrační sady připravte spustitelný soubor OpenCode.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### Proměnné prostředí

Spuštěním `npm run env:sync` vytvořte `.env` ze šablony nebo přidejte chybějící položky. Generuje stroj ID salt pro nové prostředí a zachovává stávající hodnoty. Server poskytuje tajné klíče JWT a API při prvním spuštění.

Klíčové proměnné pro vývoj:

| Variabilní             | Výchozí vývoj               | Popis                                                                                                                                     |
| ---------------------- | --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                     | Port serveru                                                                                                                              |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128`    | Základní URL pro frontend                                                                                                                 |
| `JWT_SECRET`           | (vygenerováno při spuštění) | JWT podpisové tajemství                                                                                                                   |
| `INITIAL_PASSWORD`     | _(nenastaveno)_             | Volitelné heslo pro první spuštění; ponechat nenastavené pro průvodce onboarding (jednorázový bootstrap token v protokolech off-loopback) |
| `APP_LOG_LEVEL`        | `info`                      | Zaznamenat úroveň výřečnosti                                                                                                              |

### Nastavení řídicího panelu

Ovládací panel poskytuje přepínače UI pro funkce, které lze také konfigurovat pomocí proměnných prostředí:

| Nastavení umístění    | Přepnout                       | Popis                                      |
| --------------------- | ------------------------------ | ------------------------------------------ |
| Nastavení → Pokročilé | Režim ladění                   | Povolit protokoly požadavků na ladění (UI) |
| Nastavení → Obecné    | Viditelnost postranního panelu | sekce postranního panelu Show/hide         |

Tato nastavení jsou uložena v databázi a přetrvávají po restartování, přičemž při nastavení přepisují výchozí hodnoty env var.

### Spuštění lokálně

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

Sestavení přispěvatele provádí ověření pouze při kompilaci: nesestavuje samostatnou distribuci ani nesestavuje volitelné aktiva nativního balení. Když potřebujete ověřit dodávaný balíček, použijte běžné produkční sestavení.

### Sestavit rozložení výstupu

| Adresář   | Obsah                                                                    | Sledováno |
| --------- | ------------------------------------------------------------------------ | --------- |
| `src/`    | Zdroj aplikace (TypeScript / TSX)                                        | Ano       |
| `.build/` | Meziprodukty — `next build` výstup (gitignored, `distDir = .build/next`) | Žádný     |
| `dist/`   | Odesílatelný balíček — sestavený `assembleStandalone` (gitignorováno)    | Žádný     |

Sestavení potrubí je jeden průchod:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` navíc nejprve vyčistí oba adresáře a zapíše `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) jako hlídač integrity nasazení.

`npm run build:contributor` používá profil sestavení pouze pro backend. Dočasně zablokuje soubory UI dashboardu při sestavování, zachovává obslužné nástroje směrování API a po sestavení obnoví původní soubory. Použijte `npm run build` pro změny, které ovlivňují řídicí panel UI nebo pro ověření plné verze; profil přispěvatele nenahrazuje sestavení vydání.

> **Poznámka k nasazení VPS :** adresář vzdáleného obrazu `/usr/lib/node_modules/omniroute/app/` se nezměnil. Dovednosti nasazení do něj synchronizují obsah `dist/`. Pouze výstupní cesta sestavení v repo se přesunula (`app/` → `dist/`).

Výchozí URLs:

- **Dashboard** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Pracovní postup v Gitu

> ⚠️ **NIKDY neprovádějte commit přímo do větve `main`.** Vždy používejte větve pro funkce.
>
> **Základ PR:** cílem musí být aktivní větev `release/vX.Y.Z` (nikoli `main`). Model
> s větví pro každé vydání a označením tagem při nasazení je popsán v souboru
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md).

```bash
# Vytvořte větev z konce aktivní větve vydání (příklad: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... proveďte změny ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# Otevřete Pull Request se základem = release/v3.8.49
```

### Pojmenování větví

| Prefix      | Účel                     |
| ----------- | ------------------------ |
| `feat/`     | Nové funkce              |
| `fix/`      | Opravy chyb              |
| `refactor/` | Restrukturalizace kódu   |
| `docs/`     | Změny dokumentace        |
| `test/`     | Přidání/opravy testů     |
| `chore/`    | Nástroje, CI, závislosti |

### Zprávy commitů

Dodržujte standard [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add circuit breaker for provider calls
fix: resolve JWT secret validation edge case
docs: update SECURITY.md with PII protection
test: add observability unit tests
refactor(db): consolidate rate limit tables
```

Rozsahy (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## Průběžné testy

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

Poznámky k pokrytí:

- `npm run test:coverage` vymaže `coverage/` před spuštěním `c8`. Měří pokrytí zdroje pro hlavní testovací sadu jednotek, nezahrnuje `tests/**` a zahrnuje `open-sse/**`.
- Jeho příznaky `--check-coverage` vynucují 60 % statements/lines/functions/branches. To je absolutní spodní hranice Hard Rule 9 v [`AGENTS.md`](../../../AGENTS.md), nikoli lišta, která rozhoduje o žádosti o stažení.
- Blokovací lišta je míra pokrytí: metriky `coverage.*` v [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json), posuzované podle CI** Krytí** kontrola. Přečtěte si aktuální hodnoty z tohoto souboru, ne z dokumentu: vydání je zpřísní pomocí `npm run quality:ratchet -- --update`. Při běhu, který překročí 60% spodní hranici, může ráčna selhat.
- Na typickém vývojovém stroji nemusí monolitický `npm run test:coverage` dokončit. Celá sada zapisuje desítky gigabajtů surového pokrytí V8 a `c8` to všechno na konci běhu složí. CI to takto nespouští. Každý fragment jednotky složí své vlastní pokrytí a úloha Pokrytí spojí výsledky fragmentu do jedné zprávy ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), sekce "Pokrytí jednotek: sloučeno na fragment" a "Pokrytí běží v `test-coverage`").
- Chcete-li si přečíst výsledek, který rozhoduje o požadavku na stažení, otevřete jej** Krytí** kontrola. Souhrn úlohy obsahuje zprávu o pokrytí a výsledek ráčny a artefakt `coverage-report` obsahuje `coverage-summary.json` a `coverage-report.md`. Úloha se spustí pouze tehdy, když proběhl a prošel každý fragment jednotky. Na žádosti o stažení konceptu, v žádosti o stažení se CI klasifikuje jako beze změn kódu nebo po červeném útržku,** Krytí** zobrazuje se jako přeskočené, bez souhrnu nebo artefaktu. V požadavku na stažení, který není konceptem, který mění kód a byl otevřen z větve tohoto úložiště,**PR Komentář k pokrytí** job zveřejní zprávu jako komentář. Když se pokrytí nespustilo, tento komentář říká, že artefakt pokrytí nebyl k dispozici.
- Pokud PR změní produkční kód v `src/`, `open-sse/`, `electron/` nebo `bin/`, musí přidat nebo aktualizovat automatické testy ve stejném PR
- `npm run coverage:report` vytiskne podrobnou zprávu po jednotlivých souborech z posledního běhu pokrytí
- `npm run test:coverage:legacy` zachovává starší metriku pro historické srovnání
- Viz `docs/ops/COVERAGE_PLAN.md`, kde najdete plán postupného zlepšování pokrytí

### Vytáhněte požadavky na požadavek

Před otevřením PR použijte [Zlatou cestu příspěvku](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) ke spuštění zaměřené smyčky pro to, co jste změnili. Kompletní sada jednotek (sharded v CI, viz [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ), Vitest, spodní hranice pokrytí a ráčna (viz „Poznámky k pokrytí“ výše) a produkční sestavení jsou odpovědností CI— jejich místní spuštění nepřidává žádný signál, který vám již kontroly PR neposkytnou, a na menších počítačích může nasytit hostitele (#8084):

- Spusťte testovací soubory, které pokrývají vaši změnu: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- Spustit `npm run lint`
- Zahrňte nebo aktualizujte automatizované testy do stejného PR, kdykoli se změní produkční kód
- V souborech `node:test` umístěte každý `await` nejvyšší úrovně (jako je `await import(...)`) před první `test()` / `describe()`: pod `--test-force-exit` se testy registrované po něm nemohou tiše nikdy spustit (#18045; vynuceno `npm run check:test-tla-order`)
- Při změně produkčního kódu zahrňte změněné nebo přidané testovací soubory do popisu PR
- Zkontrolujte výsledek SonarQube na PR, když jsou tajné klíče projektu nakonfigurovány v CI

Aktuální stav testu:** 122 testovacích souborů jednotek** krytina:

- Poskytovatel překladatelů a převodu formátu
- Omezení rychlosti, jistič a odolnost
- Sémantická mezipaměť, idempotence, sledování pokroku
- Databázové operace a schéma (21 modulů DB )
- toky OAuth a ověřování
- ověření koncového bodu API (Zod v4)
- MCP serverové nástroje a vynucení rozsahu
- Systémy paměti a dovedností

---

## Styl kódu

- **ESLint** — Před commitem spusťte `npm run lint`
- **Prettier** — Automaticky formátováno pomocí `lint-staged` při commitu (2 mezery, středníky, dvojité uvozovky, šířka 100 znaků, koncové čárky dle es5)
- **TypeScript** — Veškerý kód v `src/` používá `.ts`/`.tsx`; `open-sse/` používá `.ts`/`.js`; dokumentujte pomocí TSDoc (`@param`, `@returns`, `@throws`)
- **Žádné `eval()`** — ESLint vynucuje `no-eval`, `no-implied-eval`, `no-new-func`
- **Validace pomocí Zod** — Pro validaci všech vstupů API používejte schémata Zod v4
- **Pojmenování**: Soubory = camelCase/kebab-case, komponenty = PascalCase, konstanty = UPPER_SNAKE

### Zpracování chyb / prázdné bloky catch

Nikdy nenechávejte blok `catch` bez vysvětlení. Zařaďte jej do jedné ze dvou kategorií (tím se
prakticky uplatňuje striktní pravidlo „nikdy tiše nepotlačovat chyby v SSE streamech“):

- **Záměrné (náš vlastní nezávazný úklid / telemetrie)** — selhání je zde očekávané a
  neškodné; přidejte jednořádkový komentář s odůvodněním, bez protokolování (tato konvence
  zabraňuje šumu způsobenému protokolováním každého požadavku).

  ```ts
  } catch {} // uzavření již uzavřeného kontroleru po odpojení klienta je očekávané
  ```

- **Mělo by se protokolovat (externí kód / kód dodaný volajícím, nebo potlačení mění tok řízení)** — ponechte
  blok catch (nikdy nedovolte, aby narušil stream), ale vypište kontextovou zprávu pomocí `console.debug`/`warn`,
  aby bylo možné selhání odhalit.

  ```ts
  } catch (e) {
    console.debug("[STREAM] chyba callbacku onFailure:", e);
  }
  ```

Příklady použití najdete v `open-sse/utils/stream.ts` a `open-sse/utils/streamHandler.ts`.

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

## Přidání nového poskytovatele

### Krok 1: Registrace konstant poskytovatele

Přidejte je do `src/shared/constants/providers.ts` — při načtení modulu jsou ověřeny pomocí Zod.

### Krok 2: Přidání executoru (pokud je potřeba vlastní logika)

Vytvořte executor v `open-sse/executors/your-provider.ts`, který rozšiřuje základní executor.

### Krok 3: Přidání překladače (pokud formát není kompatibilní s OpenAI)

Vytvořte překladače požadavků a odpovědí v `open-sse/translator/`.

### Krok 4: Přidání konfigurace OAuth (pokud je založena na OAuth)

Přidejte přihlašovací údaje OAuth do `src/lib/oauth/constants/oauth.ts` a službu do `src/lib/oauth/services/`.

Pokud upstream poskytovatel distribuuje veřejný OAuth client_id/secret nebo Firebase Web API klíč ve svém veřejném CLI / balíčku pro prohlížeč, **nevkládejte** jej jako řetězcový literál. Použijte `resolvePublicCred()` z `open-sse/utils/publicCreds.ts` a přidejte maskovaný bajtový záznam do `EMBEDDED_DEFAULTS`. Úplný povinný postup je zdokumentován v [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md).

Uvnitř handlerů/executorů musí chybové zprávy odesílané klientovi projít přes `buildErrorBody()` / `sanitizeErrorMessage()` z `open-sse/utils/error.ts` — nikdy nevkládejte nezpracované `err.stack` ani `err.message` do těla Response. Viz [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md).

### Krok 5: Registrace modelů

Přidejte definice modelů do `open-sse/config/providerRegistry.ts`.

### Krok 6: Přidání testů

Napište unit testy v `tests/unit/`, které budou pokrývat minimálně:

- Registraci poskytovatele
- Překlad požadavků a odpovědí
- Zpracování chyb

---

## Opravte bezplatný plán za 10 minut

1. Otevřete oficiální stránku poskytovatele. Zkopírujte větu nebo pole JSON, které ukazuje změnu.
2. Najděte řádek v `open-sse/config/freeModelCatalog.data.ts`. Aktualizujte `monthlyTokens`, `freeType` nebo IDs podle potřeby. Aktualizujte komentář `// evidence:` o URL, datum a citaci. Nastavte `FREE_CATALOG_CURATED_AT` na datum, kdy jste zkontrolovali zdroj.
3. Pro řádek, který stále poskytuje bezplatný přístup, spusťte pomocníka s aktualizovaným poskytovatelem a modelem IDs a oficiálním zdrojem URL.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   Přidejte JSON do pole `evidence` v `config/quality/free-catalog-evidence.json` a nahraďte jakoukoli položku pro tento řádek. Vyplňte každý `TODO` úryvkem zdroje, pokud je to požadováno, shrnutím, omezeními a vaším jménem nebo popisovačem GitHub. Odstraňte starý klíč řádku ze `debt`, pokud existuje. Odstraňte zastaralé záznamy pro model IDs, které byly odstraněny, přejmenovány nebo označeny `discontinued`.

4. Ve stejném PR aktualizujte sondu poskytovatele v `scripts/quality/catalog-drift/manifest.json`. Podle potřeby aktualizujte očekávanou frázi nebo výraz JSON, `excerpt.sha256_16` a `backs`. Pokud poskytovatel žádnou nemá, přidejte sondu. Použijte veřejné GET na stránku nebo API na vlastní doméně poskytovatele. Pokud je dnešní zdroj v rozporu s katalogem a oprava musí počkat, neměňte `backs`, abyste ji skryli. Řekněte to v čísle a v popisu PR. Pokud sonda stále detekuje stejnou změnu po uzavření problému jako dokončeného, detektor oznámí, že sonda stále vidí starou základní linii.
5. Proveďte obě kontroly.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. Otevřete PR a přidejte `Closes #<issue>` do jeho popisu.

[Nahlaste změnu bezplatného tarifu](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). Když je povoleno zapisování problémů, denní detektor otevře problémy `catalog-drift`, které si může kdokoli vyzvednout.

---

## Vytáhněte kontrolní seznam požadavku

- [ ] Úspěšné testy (`npm test`)
- [ ] Linling passy (`npm run lint`)
- [ ] Sestavení bylo úspěšné (`npm run build`)
- [ ] Přidány typy TypeScript pro nové veřejné funkce a rozhraní
- [ ] Žádná napevno zakódovaná tajemství nebo záložní hodnoty
- [ ] Veřejné upstream přihlašovací údaje vložené přes `resolvePublicCred()` (viz [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) ), nikdy jako literály
- [ ] Cesta chybových odpovědí přes `buildErrorBody()` / `sanitizeErrorMessage()` — žádné nezpracované trasování zásobníku v těle odpovědi (viz [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) )
- [ ] Příkazy shellu (`exec` / `spawn`) předávají hodnoty za běhu prostřednictvím `env`, nikoli pomocí řetězcové interpolace
- [ ] Všechny vstupy byly ověřeny pomocí schémat Zod
- [ ] Seznam změn** fragment** přidáno pod `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` pro změny orientované na uživatele (viz [`changelog.d/README.md`](../../../changelog.d/README.md) ) — do** ne** editovat `CHANGELOG.md` přímo; fragmenty jsou agregovány v době vydání a nikdy nejsou v konfliktu mezi PRs
- [ ] Aktualizace dokumentace (pokud existuje)
- [ ] No new CodeQL / Secret-Scanning alerts opened, or each one dismissed with technical justification referencing the relevant `docs/security/` doc
- [ ] Cesty, které vytvářejí podřízené procesy (`/api/mcp/`, `/api/cli-tools/runtime/`) klasifikované jako `isLocalOnlyPath()` v `src/server/authz/routeGuard.ts` — viz [tvrdé pravidlo #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] Žádné upoutávky AI/bot `Co-authored-by` ve zprávách odevzdání (Hard Rule #16) Lidským spolupracovníkům —, jejichž práce je znovu použita, jsou připisovány standardní upoutávky `Co-authored-by: Name <email>`

---

## Vydávání verzí

Vydávání verzí se spravuje pomocí workflow `/generate-release`. Když je vytvořena nová verze na GitHubu, balíček je **automaticky publikován do npm** prostřednictvím GitHub Actions.

Pro nasazení na VPS použijte `npm run build:release` (nikoli `npm run build`) — tento příkaz provede čisté
sestavení, připraví balíček v adresáři `dist/` a zapíše kontrolní soubor `dist/BUILD_SHA`.
Poté použijte dovednosti `/deploy-vps-*-cc`, které pomocí rsync synchronizují adresář `dist/` se vzdáleným adresářem `app/`.

---

## Získání pomoci

- **Architektura** : Viz [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **API Reference** : Viz [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **Bezpečnostní dokumenty** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Operační dokumenty** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **Problémy** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)

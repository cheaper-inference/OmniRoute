# Contributing to OmniRoute (Magyar)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Thank you for your interest in contributing! This guide covers everything you need to get started.

---

## Fejlesztési beállítások

### Előfeltételek

- **Node.js** `>=22.22.2 <23` vagy `>=24.0.0 <27` (ajánlott: 24 LTS)
- **npm** 10 +

> **Windows 24-es csomóponttal:** használja a jelenlegi 24 LTS patch kiadást (legalább 24.20.0). A korábbi kiadások megszakadhatnak a sikeres tesztek után, amikor `--test-force-exit` lezárja a folyamatot. A Node [Windows libuv javítása](https://github.com/nodejs/node/pull/61999) kezeli ezt a futásidejű összeomlást; tartsa engedélyezve a teszt állításokat és a futók kilépési ellenőrzését.

- **Git**

### Klónozás és telepítés

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

A telepítéshez használjon saját függőségi fával rendelkező pénztárat. CI npm verziójának megfeleltetéséhez használja a tűt [config/ci/toolchain.json](../../../config/ci/toolchain.json) ben.

`setup:dev` előkészíti a zárolt Bun végrehajtható fájlt, ellenőrzi a telepített natív futtatókörnyezeteket, szinkronizálja `.env`, és telepíti a Husky hook-okat. Az integrációs csomag helyi futtatása előtt készítse elő a OpenCode végrehajtható fájlt.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### Környezeti változók

Futtassa `npm run env:sync` a `.env` sablonból való létrehozásához, vagy hiányzó bejegyzések hozzáadásához. Új környezethez állítja elő a gép ID sóját, és megőrzi a meglévő értékeket. A szerver az első indításkor biztosítja a JWT és API kulcs titkait.

A fejlesztés legfontosabb változói:

| Változó                | Alapértelmezett fejlesztés | Leírás                                                                                                                                          |
| ---------------------- | -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                    | Szerver port                                                                                                                                    |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128`   | Alap URL a frontendhez                                                                                                                          |
| `JWT_SECRET`           | (indításkor generálva)     | JWT aláírási titok                                                                                                                              |
| `INITIAL_PASSWORD`     | _(unset)_                  | Opcionális első rendszerindítási jelszó; hagyja beállítatlanul a bevezető varázslót (egyszeri rendszerindítási token a naplókban, off-loopback) |
| `APP_LOG_LEVEL`        | `info`                     | Napló bőbeszédűségi szint                                                                                                                       |

### Irányítópult beállításai

Az irányítópult UI kapcsolókat biztosít a környezeti változókkal is konfigurálható funkciókhoz:

| Hely beállítása         | Váltás               | Leírás                                      |
| ----------------------- | -------------------- | ------------------------------------------- |
| Beállítások → Speciális | Hibakeresési mód     | Hibakeresési kérésnaplók engedélyezése (UI) |
| Beállítások → Általános | Oldalsáv láthatósága | Show/hide oldalsáv szakaszok                |

Ezeket a beállításokat a rendszer az adatbázisban tárolja, és az újraindítások során is megmarad, felülírva az env var alapértelmezett beállításait.

### Helyi futás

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

A közreműködői build csak fordítási ellenőrzést hajt végre: nem állítja össze az önálló terjesztést, és nem épít fel opcionális natív csomagolási eszközöket. Használja a normál éles buildet, ha ellenőriznie kell a szállítható csomagot.

### Kimeneti elrendezés létrehozása

| Címtár    | Tartalom                                                                      | Lánctalpas |
| --------- | ----------------------------------------------------------------------------- | ---------- |
| `src/`    | Alkalmazás forrása (TypeScript / TSX)                                         | Igen       |
| `.build/` | Köztes — `next build` kimenet (gitignored, `distDir = .build/next`)           | Nem        |
| `dist/`   | `assembleStandalone` által összeállított, szállítható — csomag (gitignorálva) | Nem        |

Az építési folyamat egyetlen lépésben történik:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` emellett először mindkét könyvtárat megtisztítja, és `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) kiírja telepítési integritás-őrzőként.

`npm run build:contributor` csak a háttérben használható felépítési profilt használja. Ideiglenesen leállítja az irányítópult UI fájljait építés közben, megtartja API útvonalkezelőket, és visszaállítja az eredeti fájlokat a felépítés után. Használja `npm run build` az irányítópultot érintő UI módosításokhoz vagy a teljes kiadás érvényesítéséhez; a közreműködői profil nem helyettesíti a kiadás buildjét.

> **VPS telepítési megjegyzés:** a távoli képfájl `/usr/lib/node_modules/omniroute/app/` könyvtára változatlan. Az üzembe helyezési képességek rsinkronizálják a `dist/` tartalmát. Csak az in-repo build kimeneti útvonala mozgott (`app/` → `dist/`).

Alapértelmezett URLs:

- **Műszerfal** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Git-munkafolyamat

> ⚠️ **SOHA ne commitolj közvetlenül a `main` ágra.** Mindig használj funkcióágakat.
>
> **PR alapága:** az aktív `release/vX.Y.Z` ágat célozd meg (ne a `main` ágat). Az
> ágankénti kiadás + kiadáskori címkézés modelljéről lásd:
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md).

```bash
# Hozz létre ágat az aktív kiadási ág legfrissebb állapotából (például: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... végezd el a módosításokat ...
git commit -m "feat: írd le a módosítást"
git push -u origin feat/your-feature-name
# Nyiss Pull Requestet a következő alapággal: release/v3.8.49
```

### Ágak elnevezése

| Előtag      | Cél                         |
| ----------- | --------------------------- |
| `feat/`     | Új funkciók                 |
| `fix/`      | Hibajavítások               |
| `refactor/` | A kód átszervezése          |
| `docs/`     | Dokumentáció módosításai    |
| `test/`     | Tesztek hozzáadása/javítása |
| `chore/`    | Eszközök, CI, függőségek    |

### Commitüzenetek

Kövesd a [Conventional Commits](https://www.conventionalcommits.org/) szabványt:

```
feat: áramkör-megszakító hozzáadása a szolgáltatói hívásokhoz
fix: a JWT-titok ellenőrzési peremfeltételének megoldása
docs: a SECURITY.md frissítése a PII védelmével
test: megfigyelhetőségi egységtesztek hozzáadása
refactor(db): a sebességkorlátozási táblák összevonása
```

Hatókörök (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## Tesztek futtatása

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

Fedezeti megjegyzések:

- `npm run test:coverage` törli `coverage/` t a `c8` futtatása előtt. Méri a fő egység tesztkészletének forráslefedettségét, nem tartalmazza `tests/**` és tartalmazza `open-sse/**`.
- `--check-coverage` jelzői 60%-os statements/lines/functions/branches. érvényesítenek. Ez [`AGENTS.md`](../../../AGENTS.md) 9. kemény szabályának abszolút alsó szintje, nem pedig az a sáv, amely a húzási kérést dönti el.
- A blokkoló sáv a lefedettségi racsnis: a `coverage.*` mutató [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json), a CI alapján megítélve** Lefedettség** ellenőrzés. Az aktuális értékeket abból a fájlból olvassa be, ne egy doc-ból: a kiadás `npm run quality:ratchet -- --update`-vel szigorítja őket. A 60%-os padlón áthaladó futás még mindig tönkreteheti a racsnit.
- Egy tipikus fejlesztőgépen előfordulhat, hogy a monolit `npm run test:coverage` nem fejeződik be. Az egész programcsomag több tíz gigabájt nyers V8-as lefedettséget ír, és `c8` az egészet hajtogatja a futás végén. CI nem így futtatja. Minden egységszilánk összehajtja a saját lefedettségét, és a Lefedettség feladat egyetlen jelentésbe egyesíti a szilánk eredményeit ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), "Egységlefedettség: szilánkonként egyesítve" és "A lefedettségi racsnis `test-coverage`-ben fut" szakaszok).
- A lehívási kérelmet döntő eredmény olvasásához nyissa meg azt** Lefedettség** ellenőrzés. A munka összefoglalója tartalmazza a lefedettségi jelentést és a racsnis eredményt, a `coverage-report` műtermék pedig `coverage-summary.json` és `coverage-report.md` értékeket tartalmazza. A feladat csak akkor fut le, ha minden egységszilánk futott és átment. Vázlatos lekérési kérelemnél a CI úgy minősíti, hogy nincs kódmódosítás, vagy egy piros szilánk után,** Lefedettség** kihagyottként jelenik meg, összefoglalás vagy műtermék nélkül. Egy nem vázlatos lekérési kérelemnél, amely megváltoztatja a kódot, és ennek a lerakatnak egy ágából lett megnyitva, a**PR Coverage Comment** állás megjegyzésként teszi közzé a jelentést. Amikor a Lefedettség nem futott, a megjegyzés szerint a lefedettség műterméke nem volt elérhető.
- Ha egy PR megváltoztatja a gyártási kódot `src/`, `open-sse/`, `electron/` vagy `bin/` fájlokban, akkor ugyanabban a PR ben automatikus teszteket kell hozzáadnia vagy frissítenie.
- `npm run coverage:report` kinyomtatja a részletes, fájlonkénti jelentést a legutóbbi lefedettségről
- `npm run test:coverage:legacy` megőrzi a régebbi mérőszámot a történelmi összehasonlításhoz
- Lásd `docs/ops/COVERAGE_PLAN.md` a szakaszos lefedettség javítási ütemtervért

### Pull Request Requirements

A PR megnyitása előtt használja a [Hozzájárulás Golden Path funkcióját](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) a módosított hurok futtatásához. A CI felelőssége a teljes egységcsomag ( CI-ben feldarabolva, lásd: [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ), Vitest, a lefedettségi padló és a racsnis (lásd fent a PR Lefedettségi megjegyzések #8084), valamint a termelési build a — felelőssége

- Futtassa a módosítást lefedő tesztfájlokat: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- Fuss `npm run lint`
- Vegye fel vagy frissítse az automatikus teszteket ugyanabban a PR ban, amikor a gyártási kód megváltozik
- `node:test` fájlokban minden legfelső szintű `await` (például `await import(...)`) tegyen az első `test()` / `describe()` elé: `--test-force-exit` alatt az utána regisztrált tesztek csendben soha nem futhatnak le (#18045; kényszeríti `npm run check:test-tla-order`)
- A módosított vagy hozzáadott tesztfájlokat szerepeltesse a PR leírásában, amikor megváltozik a gyártási kód
- Ellenőrizze a SonarQube eredményt a PR, amikor a projekttitkok konfigurálva vannak CI ben

A teszt jelenlegi állapota:** 122 egységnyi tesztfájl** borítás:

- Szolgáltató fordítók és formátumkonverzió
- Sebességkorlátozás, megszakító és rugalmasság
- Szemantikus gyorsítótár, idempotencia, folyamatkövetés
- Adatbázis műveletek és séma (21 DB modul)
- OAuth folyamatok és hitelesítés
- API végpont ellenőrzése (Zod v4)
- MCP szervereszközök és hatókör érvényesítése
- Memória és készségek rendszerek

---

## Kódstílus

- **ESLint** — Véglegesítés előtt futtasd az `npm run lint` parancsot
- **Prettier** — Véglegesítéskor a `lint-staged` automatikusan formázza (2 szóköz, pontosvesszők, dupla idézőjelek, 100 karakteres sorszélesség, es5 záróvesszők)
- **TypeScript** — A `src/` teljes kódja `.ts`/`.tsx` fájlokat használ; az `open-sse/` `.ts`/`.js` fájlokat használ; a dokumentáláshoz használj TSDoc formátumot (`@param`, `@returns`, `@throws`)
- **Tilos az `eval()`** — Az ESLint kikényszeríti a `no-eval`, `no-implied-eval`, `no-new-func` szabályokat
- **Zod-validáció** — Minden API-bemenet validálásához Zod v4 sémákat használj
- **Elnevezés**: fájlok = camelCase/kebab-case, komponensek = PascalCase, konstansok = UPPER_SNAKE

### Hibakezelés / üres catch blokkok

Soha ne hagyj egy `catch` blokkot magyarázat nélkül. Sorold be az alábbi két kategória
egyikébe (ez teszi gyakorlatban alkalmazhatóvá a „soha ne nyeld el csendben a hibákat az SSE-adatfolyamokban”
szigorú szabályt):

- **Szándékos (saját, lehetőség szerinti tisztításunk/telemetriánk)** — az itteni hiba várható és
  ártalmatlan; adj hozzá egysoros indoklást, naplózás nélkül (ez a konvenció az egyes kérésekhez
  tartozó naplózásból eredő zajt hivatott elkerülni).

  ```ts
  } catch {} // a kliens leválása után egy már lezárt vezérlő lezárása várható
  ```

- **Naplózandó (külső/hívó által megadott kód, vagy az elnyelés megváltoztatja a vezérlési folyamatot)** — tartsd
  meg a catch blokkot (soha ne engedd, hogy megszakítsa az adatfolyamot), de adj ki kontextust tartalmazó `console.debug`/`warn`
  üzenetet, hogy a hiba észlelhető legyen.

  ```ts
  } catch (e) {
    console.debug("[STREAM] hiba az onFailure visszahívásban:", e);
  }
  ```

Alkalmazott példákért lásd az `open-sse/utils/stream.ts` és az `open-sse/utils/streamHandler.ts` fájlokat.

---

## Projekt felépítése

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

## Új szolgáltató hozzáadása

### 1. lépés: A szolgáltatói konstansok regisztrálása

Adja hozzá a `src/shared/constants/providers.ts` fájlhoz — a Zod a modul betöltésekor validálja.

### 2. lépés: Végrehajtó hozzáadása (ha egyéni logika szükséges)

Hozzon létre egy, az alap-végrehajtót kiterjesztő végrehajtót az `open-sse/executors/your-provider.ts` fájlban.

### 3. lépés: Átalakító hozzáadása (ha a formátum nem OpenAI-kompatibilis)

Hozza létre a kérés- és válaszátalakítókat az `open-sse/translator/` könyvtárban.

### 4. lépés: OAuth-konfiguráció hozzáadása (OAuth-alapú szolgáltató esetén)

Adja hozzá az OAuth-hitelesítő adatokat a `src/lib/oauth/constants/oauth.ts` fájlban, a szolgáltatást pedig a `src/lib/oauth/services/` könyvtárban.

Ha a külső szolgáltató nyilvános OAuth client_id/secret értéket vagy Firebase Web API-kulcsot terjeszt a nyilvános CLI-jében/böngészős csomagjában, **ne** ágyazza be azt sztringliterálként. Használja az `open-sse/utils/publicCreds.ts` fájlban található `resolvePublicCred()` függvényt, és adjon hozzá egy maszkolt bájtbejegyzést az `EMBEDDED_DEFAULTS` elemhez. A teljes kötelező munkafolyamat dokumentációja itt található: [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md).

A kezelőkön/végrehajtókon belül a klienshez eljutó hibaüzeneteknek az `open-sse/utils/error.ts` fájlban található `buildErrorBody()` / `sanitizeErrorMessage()` függvényeken kell áthaladniuk — soha ne helyezze a nyers `err.stack` vagy `err.message` értéket egy Response törzsébe. Lásd: [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md).

### 5. lépés: Modellek regisztrálása

Adja hozzá a modelldefiníciókat az `open-sse/config/providerRegistry.ts` fájlban.

### 6. lépés: Tesztek hozzáadása

Írjon egységteszteket a `tests/unit/` könyvtárban, amelyek legalább a következőket lefedik:

- A szolgáltató regisztrációja
- A kérések/válaszok átalakítása
- Hibakezelés

---

## Javítsa ki az ingyenes csomagot 10 perc alatt

1. Nyissa meg a szolgáltató hivatalos oldalát. Másolja ki a változást mutató mondatot vagy JSON mezőt.
2. Keresse meg a sort a `open-sse/config/freeModelCatalog.data.ts`. Szükség szerint frissítse `monthlyTokens`, `freeType` vagy IDs. Frissítse a `// evidence:` megjegyzést a URL karakterrel, dátummal és idézettel. Állítsa be `FREE_CATALOG_CURATED_AT` a forrás ellenőrzésének dátumára.
3. Egy olyan sor esetén, amely továbbra is ingyenes hozzáférést biztosít, futtassa a segédprogramot a frissített szolgáltatóval és IDs modellel, valamint a URL hivatalos forrással.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   Adja hozzá a JSON a `evidence` tömbhöz `config/quality/free-catalog-evidence.json` ben, lecserélve az adott sor bármely bejegyzését. Töltsön ki minden `TODO` a forráskivonattal, ha kérik, egy összefoglalóval, a korlátozásokkal és az Ön nevével vagy GitHub azonosítójával. Távolítsa el a sor régi kulcsát `debt` ből, ha van. Távolítsa el IDs modell elavult rekordjait, amelyeket eltávolítottak, átneveztek vagy megjelöltek `discontinued`.

4. Ugyanabban a PR frissítse a szolgáltató próbáját a `scripts/quality/catalog-drift/manifest.json`. Frissítse a várt kifejezést vagy JSON állítást, `excerpt.sha256_16` és `backs`, ha szükséges. Adjon hozzá egy szondát, ha a szolgáltatónak nincs ilyen. Használjon nyilvános GET egy oldalhoz vagy API a szolgáltató saját domainjén. Ha a mai forrás ellentmond a katalógusnak, és a javításnak várnia kell, ne módosítsa `backs`, hogy elrejtse azt. Mondja el ezt a számban és a PR leírásában. Ha a szonda a probléma lezárása után is ugyanazt a változást észleli, az érzékelő azt jelzi, hogy a szonda még mindig a régi alapvonalat látja.
5. Futtassa mindkét ellenőrzést.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. Nyissa meg a PR, és adja hozzá `Closes #<issue>` a leírásához.

[Ingyenes csomag változásának bejelentése](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). Ha a problémaírás engedélyezve van, a napi detektor `catalog-drift` problémákat nyit meg, amelyeket bárki észlelhet.

---

## Húzza le a kérés ellenőrzőlistáját

- [ ] A tesztek sikeresek (`npm test`)
- [ ] Linting bérletek (`npm run lint`)
- [ ] Az építés sikeres (`npm run build`)
- [ ] TypeScript típusok hozzáadva az új nyilvános funkciókhoz és interfészekhez
- [ ] Nincsenek kódolt titkok vagy tartalék értékek
- [ ] Nyilvános upstream hitelesítő adatok beágyazva `resolvePublicCred()` keresztül (lásd [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) ), soha nem literálként
- [ ] A hibaválaszok `buildErrorBody()` / `sanitizeErrorMessage()` keresztül haladnak — nincs nyers veremnyom a választestekben (lásd: [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) )
- [ ] A shell parancsok (`exec` / `spawn`) a futásidejű értékeket `env` keresztül adják át , nem karakterlánc interpoláción keresztül
- [ ] Minden bemenet Zod sémákkal érvényesítve
- [ ] Változásnapló** töredék** hozzáadva `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` alatt a felhasználót érintő változtatásokhoz (lásd [`changelog.d/README.md`](../../../changelog.d/README.md) ) — do** nem** `CHANGELOG.md` közvetlen szerkesztése; A töredékek a kiadás időpontjában összegyűlnek, és soha nem ütköznek PRs között
- [ ] Dokumentáció frissítve (ha van)
- [ ] Nem nyitottak meg új CodeQL / Secret-Scanning riasztásokat, és nem utasítottak el egyet sem a megfelelő `docs/security/` dokumentumra hivatkozó technikai indoklással
- [ ] Útvonalak , amelyek gyermekfolyamatokat (`/api/mcp/`, `/api/cli-tools/runtime/`) hoznak létre , amelyek `isLocalOnlyPath()` ként vannak besorolva `src/server/authz/routeGuard.ts` — ben lásd [#15 kemény szabályt](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] Nincsenek AI/bot `Co-authored-by` trailerek a véglegesítési üzenetekben (Hard Rule #16) — emberi munkatársak, akiknek munkáját újrafelhasználják, szabványos `Co-authored-by: Name <email>` előzeteseket kapnak

---

## Kiadás

A kiadások kezelése a `/generate-release` munkafolyamaton keresztül történik. Új GitHub Release létrehozásakor a csomag a GitHub Actions segítségével **automatikusan közzétételre kerül az npm-en**.

VPS-telepítésekhez az `npm run build:release` parancsot használja (ne az `npm run build` parancsot) — ez tiszta
újrafordítást végez, összeállítja a csomagot a `dist/` könyvtárban, és létrehozza a `dist/BUILD_SHA` jelzőfájlt.
Ezután használja a `/deploy-vps-*-cc` készségeket, amelyek az rsync segítségével szinkronizálják a `dist/` tartalmát a távoli `app/` könyvtárba.

---

## Segítség kérése

- **Építészet** : Lásd [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **API Referencia** : Lásd [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **Biztonsági dokumentumok** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Ops dokumentumok** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **Kérdések** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)

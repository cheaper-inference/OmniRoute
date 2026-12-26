# Contributing to OmniRoute (Slovenščina)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Hvala za zanimanje za sodelovanje! Ta vodnik zajema vse, kar potrebujete za začetek.

Za uradni potek dela za posamezno spremembo začnite z dokumentom
[Zlata pot prispevanja](docs/ops/CONTRIBUTION_GOLDEN_PATH.md). Ta povezuje spremembe ponudnikov, usmerjanja,
UI/UX, i18n, CLI-ja, podatkovne zbirke ter gradnje/uvajanja z njihovimi pogodbami, ciljno usmerjenimi preizkusi, pokritostjo
CI in koraki usklajevanja.

---

## Nastavitev razvoja

### Predpogoji

- **Node.js** `>=22.22.2 <23` ali `>=24.0.0 <27` (priporočeno: 24 LTS)
- **npm** 10 +

> **Windows z vozliščem 24:** uporabite trenutno izdajo popravka 24 LTS (vsaj 24.20.0). Prejšnje izdaje se lahko prekinejo po uspešnih preizkusih, ko `--test-force-exit` zapre postopek. [Popravek Windows libuv](https://github.com/nodejs/node/pull/61999) podjetja Node obravnava to zrušitev med izvajanjem; pusti omogočene preskusne trditve in izhodna preverjanja izvajalca.

- **Git**

### Kloniraj in namesti

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

Za namestitev uporabite blagajno z lastnim drevesom odvisnosti. Za ujemanje z različico npm CI uporabite pin v [config/ci/toolchain.json](../../../config/ci/toolchain.json).

`setup:dev` pripravi zaklenjeno izvršljivo datoteko Bun, preveri nameščene izvirne izvajalne čase, sinhronizira `.env` in namesti Husky kljuke. Pred lokalnim zagonom zbirke za integracijo pripravite izvršljivo datoteko OpenCode.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### Spremenljivke okolja

Zaženite `npm run env:sync`, da ustvarite `.env` iz predloge ali dodate manjkajoče vnose. Ustvarja strojno ID sol za novo okolje in ohranja obstoječe vrednosti. Strežnik zagotovi skrivnosti ključev JWT in API ob prvem zagonu.

Ključne spremenljivke za razvoj:

| Spremenljivka          | Privzeto za razvoj       | Opis                                                                                                                                    |
| ---------------------- | ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                  | Vrata strežnika                                                                                                                         |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128` | Osnovna URL za frontend                                                                                                                 |
| `JWT_SECRET`           | (ustvarjeno ob zagonu)   | skrivnost podpisovanja JWT                                                                                                              |
| `INITIAL_PASSWORD`     | _(nenastavljeno)_        | Izbirno geslo za prvi zagon; pustite nenastavljenega za čarovnika za vkrcanje (enkratni zagonski žeton v dnevnikih brez povratne zanke) |
| `APP_LOG_LEVEL`        | `info`                   | Stopnja podrobnosti dnevnika                                                                                                            |

### Nastavitve nadzorne plošče

Na nadzorni plošči so na voljo preklopi UI za funkcije, ki jih je mogoče konfigurirati tudi prek spremenljivk okolja:

| Nastavitev lokacije   | Preklopi                 | Opis                                               |
| --------------------- | ------------------------ | -------------------------------------------------- |
| Nastavitve → Napredno | Način odpravljanja napak | Omogoči dnevnike zahtev za odpravljanje napak (UI) |
| Nastavitve → Splošno  | Vidnost stranske vrstice | razdelki stranske vrstice Show/hide                |

Te nastavitve so shranjene v zbirki podatkov in ostanejo ob vnovičnih zagonih ter preglasijo privzete nastavitve env var, ko so nastavljene.

### Teče lokalno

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

Zgradba sodelujočega izvaja preverjanje samo za prevajanje: ne sestavlja samostojne distribucije ali gradi izbirnih izvornih sredstev pakiranja. Uporabite običajno produkcijsko gradnjo, ko morate potrditi paket, ki ga je mogoče poslati.

### Izdelajte izhodno postavitev

| Imenik    | Vsebina                                                                     | Sledi |
| --------- | --------------------------------------------------------------------------- | ----- |
| `src/`    | Vir aplikacije (TypeScript / TSX)                                           | ja    |
| `.build/` | Vmesni izhod — `next build` (gitignored, `distDir = .build/next`)           | št    |
| `dist/`   | Paket — ki ga je mogoče poslati, sestavil `assembleStandalone` (gitignored) | št    |

Gradbeni cevovod je en prehod:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` dodatno najprej očisti oba imenika in zapiše `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) kot nadzornika celovitosti razmestitve.

`npm run build:contributor` uporablja samo zaledni gradbeni profil. Med gradnjo začasno odstrani datoteke UI nadzorne plošče, ohrani obdelovalce poti API in obnovi izvirne datoteke po gradnji. Uporabite `npm run build` za spremembe, ki vplivajo na nadzorno ploščo UI ali za celotno preverjanje izdaje; profil sodelavca ni nadomestilo za gradnjo izdaje.

> **opomba o uvedbi VPS :** oddaljeni imenik slik `/usr/lib/node_modules/omniroute/app/` je nespremenjen. Spretnosti uvajanja rsync vsebino `dist/` vanj. Premaknila se je samo izhodna pot gradnje v skladišču (`app/` → `dist/`).

Privzeti URLs:

- **Nadzorna plošča** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Potek dela z Gitom

> ⚠️ **NIKOLI ne izvajajte commitov neposredno v `main`.** Vedno uporabljajte veje za funkcionalnosti.
>
> **Osnova PR-ja:** za cilj izberite aktivno vejo `release/vX.Y.Z` (ne `main`). Glejte
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) za model
> ene veje na izdajo in označevanja ob izdaji.

```bash
# Ustvarite vejo iz vrha aktivne veje izdaje (primer: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... izvedite spremembe ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# Odprite zahtevo za spojitev z osnovo = release/v3.8.49
```

### Poimenovanje vej

| Predpona    | Namen                     |
| ----------- | ------------------------- |
| `feat/`     | Nove funkcionalnosti      |
| `fix/`      | Popravki napak            |
| `refactor/` | Prestrukturiranje kode    |
| `docs/`     | Spremembe dokumentacije   |
| `test/`     | Dodajanje/popravki testov |
| `chore/`    | Orodja, CI, odvisnosti    |

### Sporočila commitov

Upoštevajte [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add circuit breaker for provider calls
fix: resolve JWT secret validation edge case
docs: update SECURITY.md with PII protection
test: add observability unit tests
refactor(db): consolidate rate limit tables
```

Obsegi (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## Izvajanje testov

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

Opombe o kritju:

- `npm run test:coverage` počisti `coverage/` preden zažene `c8`. Meri pokritost vira za testno zbirko glavne enote, izključuje `tests/**` in vključuje `open-sse/**`.
- Njegove zastavice `--check-coverage` uveljavljajo 60 % statements/lines/functions/branches. To je absolutna spodnja meja trdega pravila 9 v [`AGENTS.md`](../../../AGENTS.md), ne vrstica, ki odloča o zahtevi za vlečenje.
- Blokirna vrstica je stopnja pokritosti: metrika `coverage.*` v [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json), ocenjena z CI** Pokritost** preverite. Preberite trenutne vrednosti iz te datoteke, ne iz dokumenta: izdaja jih zaostri z `npm run quality:ratchet -- --update`. Zalet, ki preseže 60 % tla, lahko še vedno odpove raglji.
- Na tipičnem razvojnem stroju se monolitni `npm run test:coverage` morda ne konča. Celoten paket zapiše na desetine gigabajtov neobdelane pokritosti V8, `c8` pa vse zloži na koncu izvajanja. CI tega ne izvaja na ta način. Vsak delček enote zloži svojo pokritost, opravilo pokritosti pa združi rezultate drobca v eno poročilo ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), razdelka »Pokritost enote: združeno na delček« in »Zaskok pokritosti teče v `test-coverage`«).
- Če želite prebrati rezultat, ki odloča o zahtevi za vlečenje, odprite njegovo** Pokritost** preverite. Povzetek opravila vsebuje poročilo o pokritosti in rezultat zaskoka, artefakt `coverage-report` pa vsebuje `coverage-summary.json` in `coverage-report.md`. Opravilo se izvaja samo, ko je vsaka enota shard tekla in opravila. Pri osnutku zahteve za vlečenje, pri zahtevi za vlečenje CI razvrsti kot brez sprememb kode ali za rdečim drobcem,** Pokritost** prikaže kot preskočeno, brez povzetka ali artefakta. Pri vlečni zahtevi brez osnutka, ki spremeni kodo in je bila odprta iz veje tega repozitorija, je** Komentar o pokritosti PR** delo objavi poročilo kot komentar. Ko se pokritost ni zagnala, ta komentar pravi, da artefakt pokritosti ni bil na voljo.
- Če PR spremeni produkcijsko kodo v `src/`, `open-sse/`, `electron/` ali `bin/`, mora dodati ali posodobiti avtomatizirane teste v istem PR
- `npm run coverage:report` natisne podrobno poročilo o datoteki za datoteko iz zadnjega izvajanja pokritosti
- `npm run test:coverage:legacy` ohranja starejšo metriko za zgodovinsko primerjavo
- Oglejte si `docs/ops/COVERAGE_PLAN.md` za načrt izboljšanja pokritosti po fazah

### Zahteve za vlečno zahtevo

Preden odprete PR, uporabite [Zlato pot prispevka](docs/ops/CONTRIBUTION_GOLDEN_PATH.md), da zaženete fokusirano zanko za tisto, kar ste spremenili. Celoten nabor enot (razdeljen v CI, glejte [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ), Vitest, dno pokritosti in raglja (glejte »Opombe o pokritosti« zgoraj) ter produkcijska zgradba so odgovornost CI— ki jih izvajate lokalno, ne doda nobenega signala, ki vam ga preverjanja PR že ne bodo dala, na manjših strojih pa lahko nasiči gostitelja (#8084):

- Zaženite testne datoteke, ki pokrivajo vašo spremembo: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- Zaženite `npm run lint`
- Vključite ali posodobite avtomatizirane teste v isti PR vsakič, ko se spremeni produkcijska koda
- V datotekah `node:test` postavite vsak `await` najvišje ravni (kot je `await import(...)`) pred prvi `test()` / `describe()`: pod `--test-force-exit` se testi, registrirani po njem, ne morejo tiho nikoli zagnati (#18045; uveljavi `npm run check:test-tla-order`)
- Spremenjene ali dodane preskusne datoteke vključite v opis PR, ko se je produkcijska koda spremenila
- Preverite rezultat SonarQube na PR, ko so skrivnosti projekta konfigurirane v CI

Trenutno stanje testa:** 122 testnih datotek enote** pokrivanje:

- Prevajalci ponudnikov in pretvorba formatov
- Omejitev hitrosti, odklopnik in odpornost
- Semantični predpomnilnik, idempotenca, sledenje napredku
- Operacije baze podatkov in shema (21 modulov DB )
- tokovi OAuth in avtentikacija
- validacija končne točke API (Zod v4)
- orodja strežnika MCP in uveljavljanje obsega
- Sistemi spomina in spretnosti

---

## Slog kode

- **ESLint** — Pred potrditvijo sprememb zaženite `npm run lint`
- **Prettier** — Samodejno oblikovanje prek `lint-staged` ob potrditvi sprememb (2 presledka, podpičja, dvojni narekovaji, širina 100 znakov, končne vejice es5)
- **TypeScript** — Vsa koda v `src/` uporablja `.ts`/`.tsx`; `open-sse/` uporablja `.ts`/`.js`; dokumentirajte s TSDoc (`@param`, `@returns`, `@throws`)
- **Brez `eval()`** — ESLint uveljavlja `no-eval`, `no-implied-eval`, `no-new-func`
- **Preverjanje z Zod** — Za preverjanje vseh vhodnih podatkov API-ja uporabljajte sheme Zod v4
- **Poimenovanje**: Datoteke = camelCase/kebab-case, komponente = PascalCase, konstante = UPPER_SNAKE

### Obravnava napak / prazni bloki catch

Nikoli ne pustite bloka `catch` brez pojasnila. Razvrstite ga v eno od dveh kategorij (s tem se
udejanja strogo pravilo »nikoli tiho ne prezrite napak v tokovih SSE«):

- **Namerno (naše lastno čiščenje/telemetrija po najboljših močeh)** — napaka je tukaj pričakovana in
  neškodljiva; dodajte enovrstični komentar z utemeljitvijo, brez beleženja (ta dogovor preprečuje
  šum, ki bi ga povzročilo beleženje ob vsaki zahtevi).

  ```ts
  } catch {} // zapiranje že zaprtega krmilnika po prekinitvi povezave odjemalca je pričakovano
  ```

- **Treba je zabeležiti (zunanja koda/koda, ki jo posreduje klicatelj, ali pa prezrtje spremeni potek izvajanja)** — ohranite
  blok catch (nikoli ne dovolite, da prekine tok), vendar izpišite kontekstualno sporočilo z `console.debug`/`warn`, da je
  napako mogoče odkriti.

  ```ts
  } catch (e) {
    console.debug("[STREAM] onFailure callback error:", e);
  }
  ```

Za uporabljene primere glejte `open-sse/utils/stream.ts` in `open-sse/utils/streamHandler.ts`.

---

## Struktura projekta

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

## Dodajanje novega ponudnika

### 1. korak: Registrirajte konstante ponudnika

Dodajte jih v `src/shared/constants/providers.ts` — ob nalaganju modula se preverijo z Zodom.

### 2. korak: Dodajte izvajalnik (če je potrebna logika po meri)

Ustvarite izvajalnik v `open-sse/executors/your-provider.ts`, ki razširja osnovni izvajalnik.

### 3. korak: Dodajte pretvornik (če oblika ni združljiva z OpenAI)

Ustvarite pretvornike zahtev in odgovorov v `open-sse/translator/`.

### 4. korak: Dodajte konfiguracijo OAuth (če temelji na OAuth)

Dodajte poverilnice OAuth v `src/lib/oauth/constants/oauth.ts` in storitev v `src/lib/oauth/services/`.

Če izvorni ponudnik distribuira javni OAuth client_id/secret ali ključ Firebase Web API v svojem javnem CLI-ju oziroma brskalniškem paketu, ga **ne** vdelajte kot nizovni literal. Uporabite `resolvePublicCred()` iz `open-sse/utils/publicCreds.ts` in dodajte maskiran bajtni vnos v `EMBEDDED_DEFAULTS`. Celoten obvezni postopek je dokumentiran v [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md).

V obdelovalnikih/izvajalnikih morajo sporočila o napakah, ki dosežejo odjemalca, iti skozi `buildErrorBody()` / `sanitizeErrorMessage()` iz `open-sse/utils/error.ts` — neobdelanega `err.stack` ali `err.message` nikoli ne vključite v telo odgovora. Glejte [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md).

### 5. korak: Registrirajte modele

Dodajte definicije modelov v `open-sse/config/providerRegistry.ts`.

### 6. korak: Dodajte teste

Napišite teste enot v `tests/unit/`, ki zajemajo najmanj:

- Registracijo ponudnika
- Pretvorbo zahtev/odgovorov
- Obravnavo napak

---

## Popravite brezplačen načrt v 10 minutah

1. Odprite uradno stran ponudnika. Kopirajte stavek ali polje JSON, ki prikazuje spremembo.
2. Poiščite vrstico v `open-sse/config/freeModelCatalog.data.ts`. Po potrebi posodobite `monthlyTokens`, `freeType` ali IDs. Posodobite komentar `// evidence:` z URL, datumom in citatom. Nastavite `FREE_CATALOG_CURATED_AT` na datum, ko ste preverili vir.
3. Za vrstico, ki še vedno omogoča brezplačen dostop, zaženite pomočnika s posodobljenim ponudnikom in modelom IDs ter uradnim virom URL.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   Dodajte JSON matriki `evidence` v `config/quality/free-catalog-evidence.json` in nadomestite kateri koli vnos za to vrstico. Izpolnite vsak `TODO` z izvlečkom vira, če je to zahtevano, povzetkom, omejitvami in vašim imenom ali ročko GitHub. Odstranite stari ključ vrstice iz `debt`, če je prisoten. Odstranite zastarele zapise za model IDs, ki so bili odstranjeni, preimenovani ali označeni `discontinued`.

4. V istem PR posodobite ponudnikovo sondo v `scripts/quality/catalog-drift/manifest.json`. Posodobite pričakovano frazo ali trditev JSON, `excerpt.sha256_16` in `backs`, kot je primerno. Dodajte sondo, če je ponudnik nima. Uporabite javni GET za stran ali API na domeni ponudnika. Če je današnji vir v nasprotju s katalogom in mora popravek počakati, ne spreminjajte `backs` da bi ga skrili. To povejte v številki in v opisu PR. Če sonda še vedno zazna isto spremembo, potem ko je težava zaključena kot zaključena, detektor komentira, da sonda še vedno vidi staro osnovno linijo.
5. Izvedite oba preverjanja.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. Odprite PR in dodajte `Closes #<issue>` njegovemu opisu.

[Prijavite spremembo brezplačnega paketa](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). Ko je pisanje o težavah omogočeno, dnevni detektor odpre težave `catalog-drift`, ki jih lahko izbere vsak.

---

## Kontrolni seznam zahtev za vleko

- [ ] Testi opravljeni (`npm test`)
- [ ] Prepustnice za linting (`npm run lint`)
- [ ] Gradnja uspe (`npm run build`)
- [ ] dodani tipi TypeScript za nove javne funkcije in vmesnike
- [ ] Brez trdo kodiranih skrivnosti ali nadomestnih vrednosti
- [ ] Javne poverilnice navzgor, vdelane prek `resolvePublicCred()` (glejte [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) ), nikoli kot literali
- [ ] Odzivi na napake potekajo skozi `buildErrorBody()` / `sanitizeErrorMessage()` — v telesih odgovorov ni neobdelanih sledi sklada (glejte [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) )
- [ ] Ukazi lupine (`exec` / `spawn`) posredujejo vrednosti izvajalnega časa prek `env`, ne prek interpolacije nizov
- [ ] Vsi vnosi potrjeni s shemami Zod
- [ ] Dnevnik sprememb** fragment** dodano pod `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` za spremembe, usmerjene v uporabnike (glejte [`changelog.d/README.md`](../../../changelog.d/README.md) ) — do** ne** neposredno uredi `CHANGELOG.md` ; fragmenti se združijo ob času izdaje in nikoli niso v konfliktu med PRs
- [ ] Posodobljena dokumentacija (če je na voljo)
- [ ] Odprto ni bilo nobeno novo opozorilo CodeQL /skrivnega skeniranja ali pa je bilo vsako od njih opuščeno s tehnično utemeljitvijo, ki se nanaša na ustrezni `docs/security/`
- [ ] Poti, ki ustvarjajo podrejene procese (`/api/mcp/`, `/api/cli-tools/runtime/`), razvrščene kot `isLocalOnlyPath()` v `src/server/authz/routeGuard.ts` — glejte [Hard Rule #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] Brez napovednikov AI/bot `Co-authored-by` v sporočilih za potrditev (Hard Rule #16) Človeškim sodelavcem —, katerih delo je ponovno uporabljeno, se pripišejo standardni napovedniki `Co-authored-by: Name <email>`

---

## Izdajanje

Izdaje se upravljajo prek poteka dela `/generate-release`. Ko je ustvarjena nova izdaja GitHub Release, je paket prek GitHub Actions **samodejno objavljen v npm**.

Za uvajanje na VPS uporabite `npm run build:release` (ne `npm run build`) — ta ukaz izvede čisto
vnovično gradnjo, sestavi paket v `dist/` in zapiše nadzorno datoteko `dist/BUILD_SHA`.
Nato uporabite veščine `/deploy-vps-*-cc`, ki z rsync sinhronizirajo `dist/` z oddaljenim imenikom `app/`.

---

## Iskanje pomoči

- **Arhitektura** : Glej [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **Referenca API** : Glej [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **Varnostni dokumenti** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Operacijski dokumenti** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **Težave** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)

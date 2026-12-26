# Contributing to OmniRoute (Suomi)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Thank you for your interest in contributing! This guide covers everything you need to get started.

---

## Kehitysasetukset

### Edellytykset

- **Node.js** `>=22.22.2 <23` tai `>=24.0.0 <27` (suositus: 24 LTS)
- **npm** 10 +

> **Windows solmulla 24:** käytä nykyistä 24 LTS -päivitysversiota (vähintään 24.20.0). Aiemmat julkaisut voivat keskeytyä onnistuneiden testien jälkeen, kun `--test-force-exit` sulkee prosessin. Noden [Windows libuv -korjaus](https://github.com/nodejs/node/pull/61999) korjaa tämän ajonaikaisen kaatumisen; pidä testivahvistukset ja juoksijan poistumistarkistukset käytössä.

- **Git**

### Kloonaa ja asenna

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

Käytä asennuksessa kassaa, jossa on oma riippuvuuspuu. Yhdistä CI npm-versio käyttämällä nastaa [config/ci/toolchain.json](../../../config/ci/toolchain.json) :ssä.

`setup:dev` valmistelee lukitun Bun suoritettavan tiedoston, tarkistaa asennetut alkuperäiset ajonajat, synkronoi `.env` ja asentaa Husky-koukut. Valmistele OpenCode suoritettava tiedosto ennen kuin suoritat integrointiohjelmiston paikallisesti.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### Ympäristömuuttujat

Suorita `npm run env:sync` luodaksesi `.env` mallista tai lisää puuttuvia merkintöjä. Se tuottaa koneeseen ID suolaa uuteen ympäristöön ja säilyttää olemassa olevat arvot. Palvelin antaa JWT ja API -avainsalaisuudet ensimmäisen käynnistyksen yhteydessä.

Keskeiset muuttujat kehitystä varten:

| Muuttuva               | Kehityksen oletusarvo               | Kuvaus                                                                                                                                                       |
| ---------------------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `PORT`                 | `20128`                             | Palvelimen portti                                                                                                                                            |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128`            | Base URL käyttöliittymälle                                                                                                                                   |
| `JWT_SECRET`           | (syntynyt käynnistyksen yhteydessä) | JWT allekirjoituksen salaisuus                                                                                                                               |
| `INITIAL_PASSWORD`     | _(unset)_                           | Valinnainen ensimmäisen käynnistyksen salasana; jätä määrittämättä ohjattuun käyttöönottotoimintoon (kertakäyttöinen bootstrap-tunnus lokeissa off-loopback) |
| `APP_LOG_LEVEL`        | `info`                              | Lokin sanallisuustaso                                                                                                                                        |

### Kojelaudan asetukset

Kojelauta tarjoaa UI -kytkimet ominaisuuksille, jotka voidaan myös määrittää ympäristömuuttujien kautta:

| Sijainnin asettaminen     | Vaihda              | Kuvaus                                      |
| ------------------------- | ------------------- | ------------------------------------------- |
| Asetukset → Lisäasetukset | Virheenkorjaustila  | Ota virheenkorjauspyyntölokit käyttöön (UI) |
| Asetukset → Yleiset       | Sivupalkin näkyvyys | Show/hide sivupalkin osat                   |

Nämä asetukset tallennetaan tietokantaan ja jatkuvat uudelleenkäynnistyksen jälkeen ohittaen env var -oletukset, kun ne on asetettu.

### Juokse paikallisesti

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

Osallistujan koontiversio suorittaa vain käännöstarkistuksen: se ei kokoa itsenäistä jakelua tai rakenna valinnaisia alkuperäisiä pakkausresursseja. Käytä tavallista tuotantoversiota, kun sinun on vahvistettava lähetettävä paketti.

### Rakenna lähtöasettelu

| Hakemisto | Sisällys                                                                 | Seurattu |
| --------- | ------------------------------------------------------------------------ | -------- |
| `src/`    | Sovelluslähde (TypeScript / TSX)                                         | Kyllä    |
| `.build/` | Välitason — `next build` -lähtö (gitignored, `distDir = .build/next`)    | Ei       |
| `dist/`   | Toimitettava — nippu, jonka on koonnut `assembleStandalone` (gitignored) | Ei       |

Rakennusputki on yksikertainen:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` lisäksi puhdistaa ensin molemmat hakemistot ja kirjoittaa `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) käyttöönoton eheyden vartijaksi.

`npm run build:contributor` käyttää vain backend-koontiprofiilia. Se sulkee väliaikaisesti kojelaudan UI -tiedostot rakentamisen aikana, säilyttää API -reitinkäsittelijät ja palauttaa alkuperäiset tiedostot rakentamisen jälkeen. Käytä `npm run build` komentoa muutoksiin, jotka vaikuttavat kojelautaan UI tai täyden julkaisun vahvistukseen; avustajaprofiili ei korvaa julkaisuversiota.

> **VPS deploy huomautus:** etäkuvahakemisto `/usr/lib/node_modules/omniroute/app/` on muuttumaton. Käyttöönottotaidot rsynkronoivat `dist/` n sisällön siihen. Vain repossa olevan koontiversion lähtöpolku siirrettiin (`app/` → `dist/`).

Oletus URLs:

- **Kojelauta** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Git-työnkulku

> ⚠️ **ÄLÄ KOSKAAN tee committia suoraan `main`-haaraan.** Käytä aina ominaisuushaaroja.
>
> **PR:n kohdehaara:** valitse kohteeksi aktiivinen `release/vX.Y.Z`-haara (ei `main`). Katso
> haarakohtaista julkaisua ja toimituksen yhteydessä tehtävää taggausta koskeva malli:
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md).

```bash
# Luo haara aktiivisen julkaisuhaaran uusimmasta commitista (esimerkki: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... tee muutokset ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# Avaa Pull Request, jonka base = release/v3.8.49
```

### Haarojen nimeäminen

| Etuliite    | Tarkoitus                    |
| ----------- | ---------------------------- |
| `feat/`     | Uudet ominaisuudet           |
| `fix/`      | Virheenkorjaukset            |
| `refactor/` | Koodin uudelleenjärjestely   |
| `docs/`     | Dokumentaatiomuutokset       |
| `test/`     | Testien lisäykset/korjaukset |
| `chore/`    | Työkalut, CI, riippuvuudet   |

### Commit-viestit

Noudata [Conventional Commits](https://www.conventionalcommits.org/) -käytäntöä:

```
feat: lisää palveluntarjoajakutsuille circuit breaker
fix: korjaa JWT-salaisuuden validoinnin reunatapaus
docs: päivitä SECURITY.md PII-tietojen suojauksella
test: lisää havainnoitavuuden yksikkötestit
refactor(db): yhdistä nopeusrajoitustaulut
```

Kohdealueet (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## Testien suorittaminen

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

Kattavuushuomautukset:

- `npm run test:coverage` tyhjentää `coverage/` ennen `c8` suorittamista. Se mittaa pääyksikön testisarjan lähteiden kattavuutta, ei sisällä `tests/**` ja sisältää `open-sse/**`.
- Sen `--check-coverage` -liput valvovat 60 % statements/lines/functions/branches. Se on [`AGENTS.md`](../../../AGENTS.md) :n kovan säännön 9 absoluuttinen pohja, ei vetopyyntöä ratkaiseva palkki.
- Estopalkki on peittoräikkä: `coverage.*` mittarit [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json) :ssä CI perusteella arvioituna** Kattavuus** tarkista. Lue nykyiset arvot kyseisestä tiedostosta, älä doc:sta: julkaisu kiristää niitä komennolla `npm run quality:ratchet -- --update`. Ajo, joka ohittaa 60 % lattian, voi silti epäonnistua räikkässä.
- Tyypillisessä kehityskoneessa monoliittinen `npm run test:coverage` ei ehkä valmistu. Koko sarja kirjoittaa kymmeniä gigatavuja raakaa V8-peittoa, ja `c8` taittaa sen kaiken ajon lopussa. CI ei suorita sitä tällä tavalla. Jokainen yksikön sirpale taittaa oman peittoalueensa, ja Coverage-työ yhdistää sirpaleen tulokset yhdeksi raportiksi ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), osiot "Yksikkökattavuus: yhdistetty per sirpale" ja "Kattavuusräikkä toimii `test-coverage` ssä ").
- Jos haluat lukea vetopyynnön ratkaisevan tuloksen, avaa se** Kattavuus** tarkista. Työn yhteenveto sisältää kattavuusraportin ja räikkätuloksen, ja `coverage-report` -artefaktissa on `coverage-summary.json` ja `coverage-report.md`. Työ suoritetaan vain, kun jokainen yksikön sirpale on kulunut ja läpäissyt. Luonnosvetopyynnössä, vetopyynnössä CI luokittelee koodimuutoksia sisältämättömäksi tai punaisen sirpaleen jälkeen,** Kattavuus** näytetään ohitettuina ilman yhteenvetoa tai artefakteja. Ei-luonnoksen vetopyynnössä, joka muuttaa koodia ja avattiin tämän arkiston haarasta,**PR Coverage Comment** työpaikka julkaisee raportin kommentina. Kun kattavuus ei käynnistynyt, kommentissa sanotaan, että kattavuusartefakti ei ollut saatavilla.
- Jos PR muuttaa tuotantokoodia `src/` ssä, `open-sse/`, `electron/` ssä tai `bin/`, sen on lisättävä tai päivitettävä automaattiset testit samassa PR ssä.
- `npm run coverage:report` tulostaa yksityiskohtaisen tiedostokohtaisen raportin viimeisimmästä kattavuusajosta
- `npm run test:coverage:legacy` säilyttää vanhemman mittarin historiallista vertailua varten
- Katso `docs/ops/COVERAGE_PLAN.md` vaiheittaisesta kattavuuden parantamisen etenemissuunnitelmasta

### Pull Request Requirements

Ennen kuin avaat PR, käytä [Contribution Golden Path -polkua](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) tarkennetun silmukan suorittamiseen muuttamistasi kohtaan. Täysi yksikköpaketti (jaettu CI ssä, katso [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ), Vitest, peittolattia ja räikkä (katso yllä "Kattavuushuomautukset") ja tuotantoversio ovat CI vastuulla. — niiden suorittaminen paikallisesti ei lisää signaalia, jota PR -tarkistukset eivät jo anna, ja pienemmissä koneissa se voi kyllästää #8084:

- Suorita muutoksesi kattavat testitiedostot: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- Juokse `npm run lint`
- Sisällytä tai päivitä automaattiset testit samaan PR aina, kun tuotantokoodi muuttuu
- Aseta `node:test` tiedostoissa jokainen huipputason `await` (kuten `await import(...)`) ennen ensimmäistä `test()` / `describe()`: `--test-force-exit` alla sen jälkeen rekisteröidyt testit eivät voi koskaan toimia äänettömästi (#18045; pakottaa `npm run check:test-tla-order`)
- Sisällytä muutetut tai lisätyt testitiedostot PR -kuvaukseen, kun tuotantokoodia muutetaan
- Tarkista SonarQube tulos PR, kun projektin salaisuudet on määritetty CI ssä

Tämänhetkinen testitila:** 122 yksikkötestitiedostoa** päällyste:

- Palveluntarjoajan kääntäjät ja muotomuunnos
- Nopeuden rajoitus, katkaisija ja joustavuus
- Semanttinen välimuisti, idempotenssi, edistymisen seuranta
- Tietokantatoiminnot ja skeema (21 DB moduulia)
- OAuth -virtaukset ja todennus
- API -päätepisteen vahvistus (Zod v4)
- MCP -palvelintyökalut ja laajuuden valvonta
- Muisti- ja taitojärjestelmät

---

## Koodityyli

- **ESLint** — Suorita `npm run lint` ennen commitointia
- **Prettier** — Muotoillaan automaattisesti `lint-staged`-työkalulla commitoinnin yhteydessä (2 välilyöntiä, puolipisteet, kaksinkertaiset lainausmerkit, 100 merkin rivinleveys, es5-tyyliset loppupilkut)
- **TypeScript** — Kaikki `src/`-koodi käyttää `.ts`/`.tsx`-tiedostoja; `open-sse/` käyttää `.ts`/`.js`-tiedostoja; dokumentoi TSDocilla (`@param`, `@returns`, `@throws`)
- **Ei `eval()`-kutsuja** — ESLint pakottaa säännöt `no-eval`, `no-implied-eval`, `no-new-func`
- **Zod-validointi** — Käytä Zod v4 -skeemoja kaiken API-syötteen validointiin
- **Nimeäminen**: Tiedostot = camelCase/kebab-case, komponentit = PascalCase, vakiot = UPPER_SNAKE

### Virheenkäsittely / tyhjät catch-lohkot

Älä koskaan jätä `catch`-lohkoa selittämättä. Luokittele se jompaankumpaan kahdesta ryhmästä (tämä tekee tiukasta säännöstä "älä koskaan niele virheitä hiljaisesti SSE-virroissa" käytännöllisen):

- **Tarkoituksellinen (oma best-effort-siivouksemme/telemetriamme)** — virhe on tässä odotettu ja
  harmiton; lisää yhden rivin perustelukommentti, älä lokita (tämä käytäntö välttää jokaisen
  pyynnön lokittamisesta aiheutuvan kohinan).

  ```ts
  } catch {} // jo suljetun ohjaimen sulkeminen asiakkaan yhteyden katkeamisen jälkeen on odotettua
  ```

- **Tulisi lokittaa (ulkoinen/kutsujan toimittama koodi tai virheen nieleminen muuttaa ohjausvirtaa)** — säilytä
  catch-lohko (älä koskaan anna sen katkaista virtaa), mutta tulosta asiayhteyden sisältävä `console.debug`/`warn`, jotta
  virhe voidaan havaita.

  ```ts
  } catch (e) {
    console.debug("[STREAM] onFailure-kutsun virhe:", e);
  }
  ```

Katso käytännön esimerkkejä tiedostoista `open-sse/utils/stream.ts` ja `open-sse/utils/streamHandler.ts`.

---

## Hankkeen rakenne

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

## Uuden palveluntarjoajan lisääminen

### Vaihe 1: Rekisteröi palveluntarjoajan vakiot

Lisää tiedostoon `src/shared/constants/providers.ts` — Zod validoi ne moduulin latauksen yhteydessä.

### Vaihe 2: Lisää suoritin (jos mukautettua logiikkaa tarvitaan)

Luo perussuorittimen laajentava suoritin tiedostoon `open-sse/executors/your-provider.ts`.

### Vaihe 3: Lisää muunnin (jos muoto ei ole OpenAI-yhteensopiva)

Luo pyyntö- ja vastausmuuntimet hakemistoon `open-sse/translator/`.

### Vaihe 4: Lisää OAuth-määritykset (jos OAuth-pohjainen)

Lisää OAuth-tunnistetiedot tiedostoon `src/lib/oauth/constants/oauth.ts` ja palvelu hakemistoon `src/lib/oauth/services/`.

Jos ylemmän tason palveluntarjoaja jakelee julkista OAuth client_id/secret -arvoa tai Firebase Web API -avainta julkisessa CLI-/selainpaketissaan, **älä** upota sitä merkkijonoliteraalina. Käytä `resolvePublicCred()`-funktiota tiedostosta `open-sse/utils/publicCreds.ts` ja lisää peitetty tavumerkintä `EMBEDDED_DEFAULTS`-vakioon. Täydellinen pakollinen työnkulku on dokumentoitu tiedostossa [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md).

Käsittelijöissä/suorittimissa asiakkaalle välitettävien virheilmoitusten on kuljettava tiedoston `open-sse/utils/error.ts` `buildErrorBody()`- / `sanitizeErrorMessage()`-funktioiden kautta — älä koskaan lisää käsittelemätöntä `err.stack`- tai `err.message`-arvoa Response-runkotekstiin. Katso [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md).

### Vaihe 5: Rekisteröi mallit

Lisää mallimääritykset tiedostoon `open-sse/config/providerRegistry.ts`.

### Vaihe 6: Lisää testit

Kirjoita hakemistoon `tests/unit/` yksikkötestit, jotka kattavat vähintään seuraavat:

- Palveluntarjoajan rekisteröinti
- Pyyntöjen ja vastausten muuntaminen
- Virheenkäsittely

---

## Korjaa ilmainen suunnitelma 10 minuutissa

1. Avaa palveluntarjoajan virallinen sivu. Kopioi lause tai JSON kenttä, joka näyttää muutoksen.
2. Etsi rivi `open-sse/config/freeModelCatalog.data.ts`. Päivitä `monthlyTokens`, `freeType` tai IDs tarpeen mukaan. Päivitä `// evidence:` -kommentti URL llä, päivämäärällä ja lainauksella. Aseta `FREE_CATALOG_CURATED_AT` päivämääräksi, jolloin tarkastit lähteen.
3. Jos rivillä on edelleen ilmainen käyttöoikeus, suorita apuohjelma päivitetyn palveluntarjoajan ja mallin IDs sekä virallisen lähteen URL kanssa.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   Lisää JSON `evidence` -taulukkoon `config/quality/free-catalog-evidence.json` ssä ja korvaa kaikki kyseisen rivin merkinnät. Täytä jokainen `TODO` pyydettäessä lähteen ote, yhteenveto, rajoitukset ja nimesi tai GitHub kahva. Poista rivin vanha avain `debt` :stä, jos sellainen on. Poista vanhentuneet tietueet mallista IDs, jotka on poistettu, nimetty uudelleen tai merkitty `discontinued`.

4. Päivitä samassa PR ssa palveluntarjoajan anturi `scripts/quality/catalog-drift/manifest.json`:ssä. Päivitä odotettu lause tai JSON -väite, `excerpt.sha256_16` ja `backs` tarvittaessa. Lisää anturi, jos palveluntarjoajalla ei ole sellaista. Käytä julkista GET sivulle tai API palveluntarjoajan omalla verkkotunnuksella. Jos tämän päivän lähde on ristiriidassa luettelon kanssa ja korjauksen on odotettava, älä muuta `backs` piilottaaksesi sen. Sano se numerossa ja PR -kuvauksessa. Jos anturi havaitsee edelleen saman muutoksen, kun ongelma on suljettu loppuun, ilmaisin huomauttaa, että anturi näkee edelleen vanhan perusviivan.
5. Suorita molemmat tarkastukset.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. Avaa PR ja lisää `Closes #<issue>` sen kuvaukseen.

[Ilmoita muutoksesta ilmaiseen sopimukseen](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). Kun ongelman kirjoittaminen on käytössä, päivittäinen ilmaisin avaa `catalog-drift` ongelmat, jotka kuka tahansa voi havaita.

---

## Pull Request -tarkistuslista

- [ ] Testit läpäisevät (`npm test`)
- [ ] Linttaus läpäisee (`npm run lint`)
- [ ] Koonti onnistuu (`npm run build`)
- [ ] TypeScript-tyypit lisätty uusille julkisille funktioille ja rajapinnoille
- [ ] Ei kovakoodattuja salaisuuksia tai varmistusarvoja
- [ ] Julkiset upstream-tunnistetiedot upotettu `resolvePublicCred()`-funktion avulla (katso [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md)), ei koskaan literaaleina
- [ ] Virhevastaukset käsitellään `buildErrorBody()`- / `sanitizeErrorMessage()`-funktioiden kautta — vastausten sisältö ei sisällä käsittelemättömiä pinojälkiä (katso [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md))
- [ ] Komentotulkin komennot (`exec` / `spawn`) välittävät ajonaikaiset arvot `env`-muuttujan kautta, eivät merkkijonointerpolaatiolla
- [ ] Kaikki syötteet validoitu Zod-skeemoilla
- [ ] Käyttäjille näkyvistä muutoksista lisätty muutoslokin **katkelma** hakemistoon `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` (katso [`changelog.d/README.md`](../../../changelog.d/README.md)) — älä muokkaa `CHANGELOG.md`-tiedostoa suoraan; katkelmat yhdistetään julkaisuhetkellä, eivätkä ne koskaan aiheuta ristiriitoja PR:ien välillä
- [ ] Dokumentaatio päivitetty (tarvittaessa)
- [ ] Uusia CodeQL- tai Secret-Scanning-hälytyksiä ei ole avattu, tai jokainen niistä on kuitattu teknisellä perustelulla, jossa viitataan asianmukaiseen `docs/security/`-dokumenttiin
- [ ] Aliprosesseja käynnistävät reitit (`/api/mcp/`, `/api/cli-tools/runtime/`) luokiteltu `isLocalOnlyPath()`-funktion avulla tiedostossa `src/server/authz/routeGuard.ts` — katso [ehdoton sääntö #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] Commit-viesteissä ei ole tekoäly-/bottiavustajien `Co-authored-by`-lopputunnisteita (ehdoton sääntö #16) — ihmiskollaboraattorit, joiden työtä hyödynnetään, mainitaan tavanomaisilla `Co-authored-by: Name <email>` -lopputunnisteilla

---

## Julkaiseminen

Julkaisuja hallitaan `/generate-release`-työnkulun kautta. Kun uusi GitHub-julkaisu luodaan, paketti **julkaistaan automaattisesti npm:ään** GitHub Actionsin kautta.

VPS-käyttöönottoihin käytetään komentoa `npm run build:release` (ei komentoa `npm run build`) — se suorittaa puhtaan
uudelleenkäännöksen, kokoaa paketin `dist/`-hakemistoon ja kirjoittaa `dist/BUILD_SHA`-tunnistetiedoston.
Käytä sitten `/deploy-vps-*-cc`-taitoja, jotka synkronoivat `dist/`-hakemiston rsyncillä etäpalvelimen `app/`-hakemistoon.

---

## Avun saaminen

- **Arkkitehtuuri** : Katso [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **API Viite** : Katso [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **Turvallisuusasiakirjat** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Ops-dokumentit** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **Ongelmat** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)

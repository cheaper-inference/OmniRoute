# Contributing to OmniRoute (Malti)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Grazzi tal-interess tiegħek li tikkontribwixxi! Din il-gwida tkopri dak kollu li għandek bżonn biex tibda.

Għall-fluss tax-xogħol uffiċjali għal kull bidla, ibda bil-
[Proċess Ideali għall-Kontribuzzjonijiet](docs/ops/CONTRIBUTION_GOLDEN_PATH.md). Dan jorbot il-bidliet fil-fornituri, fir-routing,
fl-UI/UX, fl-i18n, fis-CLI, fid-database, u fil-bini/implimentazzjoni mal-kuntratti tagħhom, mat-testijiet immirati, mal-kopertura tas-CI,
u mal-passi ta' rikonċiljazzjoni.

---

## Setup ta' Żvilupp

### Prerekwiżiti

- **Node.js** `>=22.22.2 <23`, jew `>=24.0.0 <27` (rakkomandat: 24 LTS)
- **npm** 10 +

> **Windows b'Node 24:** uża r-rilaxx attwali tal-garża 24 LTS (mill-inqas 24.20.0). Ir-rilaxxi preċedenti jistgħu jabortixxu wara testijiet b'suċċess meta `--test-force-exit` jagħlaq il-proċess. [It-tiswija Windows libuv](https://github.com/nodejs/node/pull/61999) ta' Node tindirizza din il-ħabta tar-runtime; żomm l-asserzjonijiet tat-test u l-kontrolli tal-ħruġ tar-runner attivati.

- **Git**

### Klonu & Installa

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

Uża checkout bis-siġra tad-dipendenza tagħha stess għall-installazzjoni. Biex tqabbel il-verżjoni npm ta' CI, uża l-pin [config/ci/toolchain.json](../../../config/ci/toolchain.json).

`setup:dev` jipprepara l-eżekutibbli Bun imsakkar, jivverifika r-runtimes indiġeni installati, jissinkronizza `.env`, u jinstalla Husky hooks. Ipprepara l-eżekutibbli OpenCode qabel ma tħaddem is-suite ta 'integrazzjoni lokalment.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### Varjabbli Ambjentali

Mexxi `npm run env:sync` biex toħloq `.env` mill-mudell jew żid entrati nieqsa. Jiġġenera l-magna ID melħ għal ambjent ġdid u jippreserva l-valuri eżistenti. Is-server jipprovdi s-sigrieti ewlenin JWT u API mal-ewwel bidu.

Varjabbli ewlenin għall-iżvilupp:

| Varjabbli              | Default tal-Iżvilupp     | Deskrizzjoni                                                                                                                                     |
| ---------------------- | ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `PORT`                 | `20128`                  | Port tas-server                                                                                                                                  |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128` | Base URL for frontend                                                                                                                            |
| `JWT_SECRET`           | (iġġenerat fl-istartjar) | JWT signing secret                                                                                                                               |
| `INITIAL_PASSWORD`     | _(mitfi)_                | Password tal-ewwel boot mhux obbligatorja; ħalli mhux issettjat għall-wizard tal-onboarding (token tal-bootstrap ta' darba fi zkuk off-loopback) |
| `APP_LOG_LEVEL`        | `info`                   | Log verbosity livell                                                                                                                             |

### Settings tad-Dashboard

Id-dashboard jipprovdi UI toggles għal karatteristiċi li jistgħu jiġu kkonfigurati wkoll permezz ta' varjabbli ambjentali:

| Issettjar Post      | Toggle                           | Deskrizzjoni                                 |
| ------------------- | -------------------------------- | -------------------------------------------- |
| Settings → Advanced | Debug Mode                       | Attiva r-reġistri tat-talbiet tad-debug (UI) |
| Settings → General  | Viżibilità tal-Istrixxa tal-ġenb | Show/hide sidebar sections                   |

Dawn is-settings huma maħżuna fid-database u jippersistu matul il-bidu mill-ġdid, u jegħlbu l-inadempjenzi ta' env var meta jiġu stabbiliti.

### Running Lokalment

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

Il-bini tal-kontributur iwettaq validazzjoni ta' kumpilazzjoni biss: ma jiġborx id-distribuzzjoni waħedha jew ma jibnix assi tal-ippakkjar indiġeni fakultattivi. Uża l-bini tal-produzzjoni regolari meta jkollok bżonn tivvalida l-pakkett li jista 'jinġarr.

### Ibni Output Layout

| Direttorju | Kontenut                                                                    | Tracked |
| ---------- | --------------------------------------------------------------------------- | ------- |
| `src/`     | Sors tal-applikazzjoni (TypeScript / TSX)                                   | Iva     |
| `.build/`  | Intermedji — `next build` output (gitignored, `distDir = .build/next`)      | Nru     |
| `dist/`    | Mazz li jista' jintbagħat — immuntat minn `assembleStandalone` (gitignored) | Nru     |

Il-pipeline tal-bini huwa pass wieħed:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` barra minn hekk inaddaf iż-żewġ direttorji l-ewwel u jikteb `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) bħala sentinella tal-integrità tal-iskjerament.

`npm run build:contributor` juża l-profil tal-bini backend-only. Huwa temporanjament stubs dashboard UI files waqt il-bini, iżomm API route handlers, u jirrestawra l-fajls oriġinali wara l-bini. Uża `npm run build` għal bidliet li jaffettwaw id-dashboard UI jew għal validazzjoni tar-rilaxx sħiħ; il-profil tal-kontributur mhuwiex sostitut għall-bini tar-rilaxx.

> **VPS deploy note:** id-direttorju tal-immaġni remot `/usr/lib/node_modules/omniroute/app/` ma nbidilx. L-iskjerament tal-ħiliet rsync il-kontenut ta ' `dist/` fih. Il-mogħdija tal-output tal-bini in-repo biss imċaqlaq (`app/` → `dist/`).

Default URLs:

- **Daxxbord** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Flux ta' Git

> ⚠️ **QATT ma tcommetti direttament għal `main`.** Uża daqsbranches ta' features.
>
> **Base tal-PR:** targetta l-`release/vX.Y.Z` attiva (mhux `main`). Ara
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) għall-
> modell release-per-branch + tag-at-ship.

```bash
# Branch mill-punt release attiv (eżempju: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... agħmel bidla ...
git commit -m "feat: deskrivi l-bidla tiegħek"
git push -u origin feat/your-feature-name
# Iftah Pull Request b'base = release/v3.8.49
```

### Konvenzjoni ta' Isem tal-Branch

| Prefix      | Skop                             |
| ----------- | -------------------------------- |
| `feat/`     | Features ġodda                   |
| `fix/`      | Fixes ta' bugs                   |
| `refactor/` | Restrutturazzjoni tal-kod        |
| `docs/`     | Bidliet fid-dokumentazzjoni      |
| `test/`     | Aġġornamenti/fixes tat-testijiet |
| `chore/`    | Tooling, CI, dipendenzi          |

### Messaggi ta' Commit

Sewi [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add circuit breaker for provider calls
fix: resolve JWT secret validation edge case
docs: update SECURITY.md with PII protection
test: add observability unit tests
refactor(db): consolidate rate limit tables
```

Scopes (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## Testijiet tat-Tmexxija

```bash
# All tests (unit + vitest + ecosystem + e2e)
npm run test:all

# Single test file (Node.js native test runner — most tests use this)
node --import tsx/esm --test tests/unit/your-file.test.ts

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

Noti ta' kopertura:

- `npm run test:coverage` ikklerja `coverage/` qabel ma jmexxi `c8`. Jkejjel il-kopertura tas-sors għas-suite tat-test tal-unità prinċipali, jeskludi `tests/**`, u jinkludi `open-sse/**`.
- Il-bnadar `--check-coverage` tagħha jinfurzaw 60% statements/lines/functions/branches. Dik hija l-art assoluta tar-Regola Iebsa 9 [`AGENTS.md`](../../../AGENTS.md), mhux il-bar li jiddeċiedi talba tal-ġibda.
- Il-bar tal-imblukkar huwa l-ratchet tal-kopertura: il-metriċi `coverage.*` [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json), ġġudikati mill- CI** Kopertura** iċċekkja. Aqra l-valuri attwali minn dak il-fajl, mhux minn dok: ir-rilaxx jissikkahom `npm run quality:ratchet -- --update`. Ġirja li tgħaddi mill-art ta '60% xorta tista' tfalli l-ratchet.
- Fuq magna ta 'żvilupp tipiku iż `npm run test:coverage` monolitiku jista' ma jispiċċax. Is-suite kollha tikteb għexieren ta 'gigabytes ta' kopertura V8 mhux maħduma, u `c8` jingħalaq kollu fi tmiem il-ġirja. CI ma jmexxihx hekk. Kull shard unit jintewa l-kopertura tagħha stess, u l-biċċa xogħol Kopertura tgħaqqad ir-riżultati shard f'rapport wieħed ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), sezzjonijiet "Unit coverage: merged per shard" u "The coverage ratchet runs in `test-coverage`").
- Biex taqra r-riżultat li jiddeċiedi talba tal-ġibda, iftaħ tagħha** Kopertura** iċċekkja. Is-sommarju tax-xogħol iġorr ir-rapport tal-kopertura u r-riżultat tar-ratchet, u l-artifact `coverage-report` għandu `coverage-summary.json` u `coverage-report.md`. Ix-xogħol jaħdem biss meta kull shard unità dam u għadda. Fuq talba tal-ġibda ta' abbozz, fuq talba tal-ġibda l- CI jikklassifika bħala li m'għandux tibdil fil-kodiċi, jew wara shard ħamra,** Kopertura** juri kif maqbuż, mingħajr l-ebda sommarju jew artifact. Fuq talba ta' pull mhux abbozz li tbiddel il-kodiċi u nfetħet minn fergħa ta' dan ir-repożitorju, il-**PR Kumment Kopertura** xogħol ipoġġi r-rapport bħala kumment. Meta l-Kopertura ma damitx, dak il-kumment jgħid li l-artifatt tal-kopertura ma kienx disponibbli.
- Jekk PR tbiddel il-kodiċi tal-produzzjoni `src/`, `open-sse/`, `electron/`, jew `bin/`, għandha żżid jew taġġorna testijiet awtomatizzati fl-istess PR
- `npm run coverage:report` jistampa r-rapport dettaljat fajl b'fajl mill-aħħar firxa ta' kopertura
- `npm run test:coverage:legacy` tippreserva l-metrika l-antika għal tqabbil storiku
- Ara `docs/ops/COVERAGE_PLAN.md` għall-pjan direzzjonali għat-titjib tal-kopertura f'fażijiet

### Ir-Rekwiżiti ta' Talba tal-Iġbed

Qabel ma tiftaħ PR, uża l- [Kontribuzzjoni Golden Path](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) biex tmexxi l-linja ffukata għal dak li bdilt. L-unità sħiħa suite (sharded CI, ara [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ), Vitest, l-art ta 'kopertura u ratchet (ara "Noti ta' kopertura" hawn fuq), u l-bini tal-produzzjoni huma r-responsabbiltà ta ' CI— li tmexxihom lokalment ma żżid l-ebda sinjal li l-kontrolli PR mhux diġà se jagħtuk, u fuq magni iżgħar tista' tissatura l-host): (#8084)

- Mexxi l-fajls tat-test li jkopru l-bidla tiegħek: `node --import tsx/esm --test tests/unit/<file>.test.ts`
- Run `npm run lint`
- Inkludi jew aġġorna testijiet awtomatizzati fl-istess PR kull meta jinbidel il-kodiċi tal-produzzjoni
- F'fajls `node:test`, poġġi kull `await` tal-ogħla livell (bħal `await import(...)`) qabel l-ewwel `test()` / `describe()`: taħt `--test-force-exit`, testijiet irreġistrati wara li qatt ma jistgħu jaħdmu fis-skiet (#18045; infurzat minn `npm run check:test-tla-order`)
- Inkludi l-fajls tat-test mibdula jew miżjuda fid-deskrizzjoni PR meta l-kodiċi tal-produzzjoni jinbidel
- Iċċekkja r-riżultat SonarQube fuq l- PR meta s-sigrieti tal-proġett huma kkonfigurati CI

L-istatus attwali tat-test:** 122 fajl tat-test tal-unità** li jkopri:

- Tradutturi tal-fornitur u konverżjoni tal-format
- Limitazzjoni tar-rata, circuit breaker, u reżistenza
- Cache semantiku, idempotenza, traċċar tal-progress
- Operazzjonijiet tad-database u skema (21 modulu DB )
- OAuth flussi u awtentikazzjoni
- validazzjoni tal-endpoint API (Zod v4)
- għodod server MCP u infurzar tal-ambitu
- Sistemi ta' Memorja u Ħiliet

---

## Stil tal-Kodiċi

- **ESLint** — Ħaddem `npm run lint` qabel ma tagħmel kummitment
- **Prettier** — Formatjar awtomatiku permezz ta' `lint-staged` fil-kummitment (spazji doppji, punti virgoli, virgoletti doppji, wisa' ta' 100 karattru, virgoli wara l-kkejk ta' l-es5)
- **TypeScript** — Kull kodiċi ta' `src/` juża `.ts`/`.tsx`; `open-sse/` juża `.ts`/`.js`; iddokumenta permezz ta' TSDoc (`@param`, `@returns`, `@throws`)
- **Ebda `eval()`** — L-ESLint jinfurza `no-eval`, `no-implied-eval`, `no-new-func`
- **Validazzjoni Zod** — Uża schemas ta' Zod v4 għal validazzjoni ta' dħul API kollha
- **Isem**: Fajls = camelCase/kebab-case, komponenti = PascalCase, kostanti = UPPER_SNAKE

### Tħaddim ta' żbalji / blokki catch vojta

Qatt tħalli `catch` mingħajr spjegazzjoni. Klassifikah f'wieħed miż-żewġ kategoriji (joperazzjonalizza l-istrett regola "qatt xwwak b'ssokkżiżzjoni silenzjuża f'xorriet SSE"):

- **Intenzjonali (it-tindif/telemetria ta' l-aħjar effort tagħna stess)** — falliment hawnhekk huwa mistenni u ħażin; żid kumment ta' spjegazzjoni ta' linja waħda, bla logging (logging fuq kull talba huwa l-istorbju li dan il-konvenzjonal jippoġġa):

  ```ts
  } catch {} // il-qbid ta' kontrollur diġà magħluq wara l-klijent jingħaqad huwa mistenni
  ```

- **Għandu jiġi logjat (kodiċi estern/mgħoti mill-issejħa, jew il-xwwak ibiddel il-kontroll)** — iżżomm il-catch (qatt tħallih jikser is-stream) iżda leġġi `console.debug`/`warn` kontestwali sabiex il-falliment jista' jiġi skopert.

  ```ts
  } catch (e) {
    console.debug("[STREAM] onFailure callback error:", e);
  }
  ```

Ara `open-sse/utils/stream.ts` u `open-sse/utils/streamHandler.ts` għal eżempji applikati.

---

## Struttura tal-Proġett

```
src/                        # TypeScript (.ts / .tsx)
├── app/                    # Next.js 16 App Router
│   ├── (dashboard)/        # Paġni tad-dashboard (23 sezzjoni)
│   ├── api/                # Rotot tal-API (51 direttorju)
│   └── login/              # Paġni tal-awtentikazzjoni (.tsx)
├── domain/                 # Magna tal-politiki (policyEngine, comboResolver, costRules, eċċ.)
├── lib/                    # Loġika ewlenija tan-negozju (.ts)
│   ├── a2a/                # Server tal-protokoll Agent-to-Agent v0.3
│   ├── acp/                # Reġistru tal-Agent Communication Protocol
│   ├── compliance/         # Magna tal-politiki tal-konformità
│   ├── db/                 # Moduli tad-dominju SQLite + 130 migrazzjoni
│   ├── memory/             # Memorja konversazzjonali persistenti
│   ├── oauth/              # Fornituri, servizzi u utilitajiet OAuth
│   ├── skills/             # Qafas ta’ ħiliet estensibbli
│   ├── usage/              # Traċċar tal-użu u kalkolu tal-ispejjeż
│   └── localDb.ts          # Saff ta’ esportazzjoni mill-ġdid biss — qatt ma żżid loġika hawn
├── middleware/              # Middleware tat-talbiet (promptInjectionGuard)
├── mitm/                   # Proxy MITM (ċertifikat, DNS, routing tal-mira)
├── shared/
│   ├── components/         # Komponenti React (.tsx)
│   ├── constants/          # Definizzjonijiet tal-fornituri (329), ambiti MCP, 22 strateġija ta’ routing
│   ├── utils/              # Circuit breaker, sanitizer, helpers tal-awtentikazzjoni
│   └── validation/         # Skemi Zod v4
└── sse/                    # Pipeline tal-proxy SSE

open-sse/                   # Workspace @omniroute/open-sse
├── executors/              # 150 modulu ta’ executors (klassijiet ta’ executors + helpers għal kull fornitur)
├── handlers/               # 11 handler tat-talbiet (chat, responses, embeddings, images, eċċ.)
├── mcp-server/             # Server MCP (110 għodda uniċi, 3 trasporti, 33 ambitu)
├── services/               # 178 servizz tal-ogħla livell (combo, autoCombo, rateLimitManager, eċċ.)
├── translator/             # Tradutturi tal-formati (OpenAI ↔ Claude ↔ Gemini ↔ Responses ↔ Ollama)
├── transformer/            # Transformer tal-API Responses
└── utils/                  # 22 modulu ta’ utilitajiet (stream, TLS, proxy, logging)

electron/                   # App desktop Electron (multi-pjattaforma)

tests/
├── unit/                   # Node.js test runner (1,574 fajl tat-test)
├── integration/            # Testijiet tal-integrazzjoni
├── e2e/                    # Testijiet Playwright
├── security/               # Testijiet tas-sigurtà
├── translator/             # Testijiet speċifiċi għat-traduttur
└── load/                   # Testijiet tat-tagħbija

docs/
├── adr/                    # Architecture Decision Records
├── architecture/           # Arkitettura tas-sistema u reżiljenza
├── comparison/             # OmniRoute kontra alternattivi
├── compression/            # Gwidi u regoli tal-kompressjoni
├── dev/                    # Gwidi tal-iżvilupp
├── diagrams/               # Dijagrammi tal-arkitettura
├── frameworks/             # MCP, A2A, OpenCode, Memory, Skills
├── guides/                 # Gwida għall-utent, Docker, setup, soluzzjoni tal-problemi
├── i18n/                   # Traduzzjonijiet internazzjonalizzati ta’ README
├── marketing/              # Materjal ta’ kummerċjalizzazzjoni
├── ops/                    # Deployment, proxy, coverage, releases
├── providers/              # Dokumentazzjoni speċifika għall-fornituri
├── reference/              # Referenza tal-API, varjabbli tal-ambjent, għodod CLI, livelli b’xejn
├── releases/               # Noti tar-rilaxxi
├── routing/                # Magna auto-combo, replay tar-raġunament
├── screenshots/            # Screenshots tad-dashboard
├── security/               # Guardrails, konformità, stealth, tokens
└── specs/                  # Speċifikazzjonijiet tad-disinn
```

---

## Ġdid tal-Foritur

### Pass 1: Irreġistra costanti tal-Foritur

Żid f'`src/shared/constants/providers.ts` — validazzjoni Zod waqt it-tniġħis tal-modulu.

### Pass 2: Żid eżekutur (jekk hemm bżonn loġika custom)

Oħloq eżekutur f'`open-sse/executors/your-provider.ts` li jestendi l-eżekutur bażi.

### Pass 3: Żid traduttur (jekk mhux il-format ta' OpenAI)

Oħloq tradutturi għat-talb/tweġiba f'`open-sse/translator/`.

### Pass 4: Żid kfigurazzjoni OAuth (jekk bbażat fuq OAuth)

Żid kredenzjali OAuth f'`src/lib/oauth/constants/oauth.ts` u s-servizz f'`src/lib/oauth/services/`.

Jekk il-foritur upstream jidistribwixxi OAuth pubbliku client_id/secret jew Firebase Web API key fil-bundle pubbliku tiegħu / CLI tal-brawżer, **tagħmilx** backup bħala literal string. Uża `resolvePublicCred()` minn `open-sse/utils/publicCreds.ts` u żid entry masquerata f'`EMBEDDED_DEFAULTS`. Il-workflow obbligatorju kollu huwa dokumentat f'[`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md).

Fis-servizzi l-oħra, il-messaġġi ta' żball li jilħqu l-klijent iridu jgħaddu minn `buildErrorBody()` / `sanitizeErrorMessage()` minn `open-sse/utils/error.ts` — qatt tpoġġi `err.stack` jew `err.message` rwiexi f'korp tal-Response. Ara [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md).

### Pass 5: Irreġistra mudelli

Żid definizzjonijiet tal-mudell f'`open-sse/config/providerRegistry.ts`.

### Pass 6: Żid testijiet

Ikteb testijiet unitarji f'`tests/unit/` li jkopru mill-inqas:

- Reġistrazzjoni tal-foritur
- Traduzzjoni tal-biex/tweġiba
- Trattament ta' żbalji

---

## Irranġa pjan b'xejn f'10 minuti

1. Iftaħ il-paġna uffiċjali tal-fornitur. Ikkopja s-sentenza jew il-qasam JSON li juri l-bidla.
2. Sib ir-ringiela f'`open-sse/config/freeModelCatalog.data.ts`. Aġġorna `monthlyTokens`, `freeType`,
   jew l-IDs kif meħtieġ. Aġġorna l-kumment `// evidence:` bil-URL, id-data u l-kwotazzjoni. Issettja
   `FREE_CATALOG_CURATED_AT` għad-data meta ċċekkjajt is-sors.
3. Għal ringiela li għadha tagħti aċċess b'xejn, ħaddem il-helper bil-fornitur u l-IDs tal-mudell aġġornati
   u l-URL tas-sors uffiċjali.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   Żid il-JSON mal-array `evidence` f'`config/quality/free-catalog-evidence.json`, billi tissostitwixxi
   kwalunkwe entrata għal dik ir-ringiela. Imla kull `TODO` bl-estratt mis-sors jekk mitlub, sommarju,
   il-limitazzjonijiet, u ismek jew il-GitHub handle tiegħek. Neħħi ċ-ċavetta l-qadima tar-ringiela minn
   `debt` jekk preżenti. Neħħi r-rekords skaduti għall-IDs tal-mudelli li tneħħew, ingħataw isem ġdid,
   jew ġew immarkati bħala `discontinued`.

4. Fl-istess PR, aġġorna l-probe tal-fornitur f'`scripts/quality/catalog-drift/manifest.json`.
   Aġġorna l-frażi mistennija jew l-assertion JSON, `excerpt.sha256_16`, u `backs` kif applikabbli.
   Żid probe jekk il-fornitur m'għandux waħda. Uża GET pubbliku għal paġna jew API fid-dominju
   proprju tal-fornitur. Jekk is-sors tal-lum jikkontradixxi l-katalgu u t-tiswija trid tistenna, tibdilx
   `backs` biex taħbi dan. Għid dan fil-issue u fid-deskrizzjoni tal-PR. Jekk il-probe jibqa' jidentifika
   l-istess bidla wara li issue tingħalaq bħala kompluta, id-detector jikkummenta li l-probe għadu jara
   l-istess baseline qadim.
5. Ħaddem iż-żewġ kontrolli.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. Iftaħ il-PR u żid `Closes #<issue>` mad-deskrizzjoni tiegħu.

[Irrapporta bidla għal pjan b'xejn](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml).
Meta l-kitba tal-issues tkun attivata, id-detector ta' kuljum jiftaħ issues `catalog-drift` li kulħadd jista' jieħu f'idejh.

---

## Lista ta' Kontroll tal-Pull Request

- [ ] It-testijiet jgħaddu (`npm test`)
- [ ] Il-linting jgħaddi (`npm run lint`)
- [ ] Il-build jirnexxi (`npm run build`)
- [ ] Żdiedu t-tipi TypeScript għal funzjonijiet u interfaces pubbliċi ġodda
- [ ] L-ebda sigriet jew valur ta' riżerva kkodifikat direttament
- [ ] Il-kredenzjali upstream pubbliċi huma inkorporati permezz ta' `resolvePublicCred()` (ara [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md)), u qatt bħala litterali
- [ ] Ir-risposti ta' żball jgħaddu minn `buildErrorBody()` / `sanitizeErrorMessage()` — l-ebda stack trace mhux ipproċessat fil-korpi tar-risposti (ara [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md))
- [ ] Il-kmandi tax-shell (`exec` / `spawn`) jgħaddu l-valuri waqt l-eżekuzzjoni permezz ta' `env`, mhux permezz ta' interpolazzjoni ta' strings
- [ ] L-inputs kollha huma vvalidati bi skemi Zod
- [ ] Żdied **framment** tal-changelog taħt `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` għal bidliet viżibbli għall-utent (ara [`changelog.d/README.md`](../../../changelog.d/README.md)) — teditjax `CHANGELOG.md` direttament; il-frammenti jiġu aggregati waqt ir-rilaxx u qatt ma joħolqu kunflitti bejn il-PRs
- [ ] Id-dokumentazzjoni ġiet aġġornata (jekk applikabbli)
- [ ] Ma nfetħux twissijiet ġodda ta' CodeQL / Secret-Scanning, jew kull waħda ġiet miċħuda b'ġustifikazzjoni teknika li tirreferi għad-dokument rilevanti f'`docs/security/`
- [ ] Ir-rotot li jniedu proċessi sekondarji (`/api/mcp/`, `/api/cli-tools/runtime/`) huma kklassifikati bħala `isLocalOnlyPath()` f'`src/server/authz/routeGuard.ts` — ara [Regola Stretta #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] L-ebda trailer `Co-authored-by` ta' AI/bot fil-messaġġi tal-commit (Regola Stretta #16) — il-kollaboraturi umani li x-xogħol tagħhom jerġa' jintuża jingħataw kreditu bi trailers standard `Co-authored-by: Name <email>`

---

## Rilaxjar

Ir-rilaxxijiet huma mġedda permezz tal-workflow `/generate-release`. Meta tintefa' Release ġdida fuq GitHub, il-pakkett jitwaħħal **awtomatikament fil-ħanut npm** permezz ta' GitHub Actions.

Għad-displokki VPS, uża `npm run build:release` (mhux `npm run build`) — dan jagħmel tiswif ġdid nadif, jiġbor il-bundle fid-direttorju `dist/`, u jikteb is-sentinel `dist/BUILD_SHA`. Imbagħad uża l-ħiliet `/deploy-vps-*-cc` li jużaw rsync biex iġibu `dist/` fil-direttorju `app/` ir-rimot.

---

## Ikseb Għajnuna

- **Arkitettura**: Ara [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **Referenza tal-API**: Ara [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **Dokumentazzjoni tas-sigurtà**: [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Dokumentazzjoni tal-operazzjonijiet**: [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **Kwistjonijiet**: [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)

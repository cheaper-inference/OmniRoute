# Contributing to OmniRoute (Malti)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Grazzi tal-interess tiegħek li tikkontribwixxi! Din il-gwida tkopri dak kollu li għandek bżonn biex tibda.

Għall-fluss tax-xogħol uffiċjali għal kull bidla, ibda bil-
[Proċess Ideali għall-Kontribuzzjonijiet](docs/ops/CONTRIBUTION_GOLDEN_PATH.md). Dan jorbot il-bidliet fil-fornituri, fir-routing,
fl-UI/UX, fl-i18n, fis-CLI, fid-database, u fil-bini/implimentazzjoni mal-kuntratti tagħhom, mat-testijiet immirati, mal-kopertura tas-CI,
u mal-passi ta' rikonċiljazzjoni.

---

## Setup tal-Iżvilupp

### Prerekwiżiti

- **Node.js** `>=22.22.2 <23`, jew `>=24.0.0 <27` (rakkomandat: 24 LTS)
- **npm** 10+

> **Windows b’Node 24:** uża r-rilaxx attwali tal-patch 24 LTS (mill-inqas 24.20.0).
> Ir-rilaxxi preċedenti jistgħu jwaqqfu l-proċess wara testijiet li jirnexxu meta
> `--test-force-exit` jagħlaq il-proċess. Il-[Windows libuv fix](https://github.com/nodejs/node/pull/61999) ta’ Node
> jindirizza dan il-crash waqt ir-runtime; żomm l-asserzjonijiet tat-testijiet u l-kontrolli
> tal-ħruġ tar-runner attivati.

- **Git**

### Klonazzjoni u Installazzjoni

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

Uża checkout bis-siġra tad-dipendenzi tiegħu stess għall-installazzjoni. Biex tqabbel il-verżjoni ta’ npm tas-CI, uża l-pin f’[config/ci/toolchain.json](config/ci/toolchain.json).

`setup:dev` iħejji l-eżekutibbli ta’ Bun imsakkar, jivverifika r-runtime nattivi installati, jissinkronizza
`.env`, u jinstalla l-hooks ta’ Husky. Ipprepara l-eżekutibbli ta’ OpenCode qabel ma tħaddem is-suite ta’
integrazzjoni lokalment.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### Varjabbli tal-Ambjent

Ħaddem `npm run env:sync` biex toħloq `.env` mill-mudell jew iżżid l-entrati neqsin. Dan jiġġenera
l-melħ tal-ID tal-magna għal ambjent ġdid u jżomm il-valuri eżistenti. Is-server jipprovdi s-sigrieti
tal-JWT u taċ-ċavetta API mal-ewwel bidu.

Varjabbli ewlenin għall-iżvilupp:

| Varjabbli              | Default tal-Iżvilupp     | Deskrizzjoni                   |
| ---------------------- | ------------------------ | ------------------------------ |
| `PORT`                 | `20128`                  | Port tas-server                |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128` | URL bażi għall-frontend        |
| `JWT_SECRET`           | (iġġenerat mal-bidu)     | Sigriet għall-iffirmar tal-JWT |
| `INITIAL_PASSWORD`     | `CHANGEME`               | Password għall-ewwel login     |
| `APP_LOG_LEVEL`        | `info`                   | Livell ta’ dettall tal-log     |

### Settings tad-Dashboard

Id-dashboard jipprovdi toggles tal-UI għal karatteristiċi li jistgħu jiġu kkonfigurati wkoll permezz tal-varjabbli tal-ambjent:

| Post tas-Setting    | Toggle             | Deskrizzjoni                             |
| ------------------- | ------------------ | ---------------------------------------- |
| Settings → Advanced | Debug Mode         | Attiva l-logs tat-talbiet tad-debug (UI) |
| Settings → General  | Sidebar Visibility | Uri/aħbi t-taqsimiet tal-sidebar         |

Dawn is-settings jinħażnu fid-database u jibqgħu fis-seħħ wara restarts, u jieħdu preċedenza fuq id-defaults tal-varjabbli tal-ambjent meta jiġu ssettjati.

### Tħaddim Lokalment

```bash
# Mod ta' żvilupp (aġġornament awtomatiku)
npm run dev

# Build tal-produzzjoni
npm run build    # next build → .build/next/ imbagħad assembleStandalone → dist/
npm run start

# Kompilazzjoni veloċi tal-backend/API biss għall-bidliet tal-kontributuri
npm run build:contributor

# Build tar-rilaxx (build mill-ġdid nadif + sentinel HEAD — meħtieġ għad-deploy)
npm run build:release   # rm -rf .build dist imbagħad build + jikteb dist/BUILD_SHA

# Konfigurazzjoni komuni tal-port
PORT=20128 NEXT_PUBLIC_BASE_URL=http://localhost:20128 npm run dev
```

Il-build tal-kontributur iwettaq validazzjoni biss tal-kompilazzjoni: ma jassembla d-distribuzzjoni standalone
u lanqas ma jibni l-assi tal-ippakkjar nattiv fakultattivi. Uża l-build regolari tal-produzzjoni meta
jkollok bżonn tivvalida l-bundle li jista’ jintbagħat.

### Struttura tal-Output tal-Build

| Direttorju | Kontenut                                                                       | Tracked |
| ---------- | ------------------------------------------------------------------------------ | ------- |
| `src/`     | Sors tal-applikazzjoni (TypeScript / TSX)                                      | Iva     |
| `.build/`  | Intermedji — output ta’ `next build` (gitignored, `distDir = .build/next`)     | Le      |
| `dist/`    | Bundle li jista’ jintbagħat — assemblat minn `assembleStandalone` (gitignored) | Le      |

Il-pipeline tal-build huwa pass wieħed:

```
npm run build
  └─ next build → .build/next/standalone  (output ta’ Next.js)
  └─ assembleStandalone()                 (jikkopja standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` addizzjonalment inaddaf iż-żewġ direttorji l-ewwel u jikteb
`dist/BUILD_SHA` (= `git rev-parse --short HEAD`) bħala sentinel tal-integrità tad-deploy.

`npm run build:contributor` juża l-profil tal-build tal-backend biss. Temporanjament jissostitwixxi l-fajls
tal-UI tad-dashboard b’stubs waqt il-build, iżomm il-handlers tar-rotot tal-API, u jirrestawra l-fajls
oriġinali wara l-build. Uża `npm run build` għal bidliet li jaffettwaw l-UI tad-dashboard jew għall-validazzjoni
sħiħa tar-rilaxx; il-profil tal-kontributur mhuwiex sostitut għall-build tar-rilaxx.

> **Nota dwar id-deploy fuq VPS:** id-direttorju tal-immaġni remot `/usr/lib/node_modules/omniroute/app/`
> ma jinbidilx. Il-ħiliet tad-deploy jissinkronizzaw il-kontenut ta’ `dist/` fih permezz ta’ rsync.
> Inbidel biss il-mogħdija tal-output tal-build fir-repo (`app/` → `dist/`).

URLs awtomatiċi:

- **Dashboard**: `http://localhost:20128/dashboard`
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

## Tħaddim tat-Testijiet

```bash
# It-testijiet kollha (unit + vitest + ecosystem + e2e)
npm run test:all

# Fajl tat-test wieħed (Node.js native test runner — il-biċċa l-kbira tat-testijiet jużaw dan)
node --import tsx/esm --test tests/unit/your-file.test.ts

# It-testijiet unit biss affettwati mill-bidla tiegħek (l-istess selettur TIA bħall-gate ta' CI, #8084)
npm run test:scoped            # bidliet fl-aħħar commit (jew fil-working tree)
npm run test:scoped:staged     # bidliet staged biss — jaħdem tajjeb ma' pre-commit run
npm run test:scoped:full       # jerġa' jibni l-mappa tal-import-graph l-ewwel (wara li żżid/tċaqlaq fajls)
# Exit 1 + "run the full suite" tfisser fajl hub (tsconfig, package.json, …) jew sors mhux immappjat inbidel — is-selettur jonqos b'mod sigur, qatt ma jaqbeż mingħajr ma javża.

# Vitest (MCP server, autoCombo, cache)
npm run test:vitest

# Testijiet E2E (jeħtieġu Playwright)
npm run test:e2e

# Testijiet E2E tal-klijenti tal-protokoll (MCP transports, A2A)
npm run test:protocols:e2e

# Testijiet tal-kompatibbiltà tal-ekosistema
npm run test:ecosystem

# Coverage gate: 60% statements/lines/functions/branches
npm run test:coverage
npm run coverage:report

# Verifika tal-lint + format
npm run lint
npm run check

# Gated real-upstream combo smoke (jeħtieġ aċċess għal VPS + krediti reali tal-provider)
# Jikkuntattja providers REAL — jiswa ftit. QATT ma jaħdem f'CI. Jaqbeż b'mod nadif mingħajr il-gate.
# Jeħtieġ: aċċess ssh root@192.168.0.15 (jagħmel source ta' snapshot DB read-only mill-VPS).
RUN_COMBO_LIVE=1 npm run test:combo:live

# Phase-3 VPS live smoke — scripts ESM sempliċi ta' Node, jikkuntattjaw direttament is-server live .15.
# Jeħtieġ: aċċess ssh root@192.168.0.15 (il-combos jinħolqu/jitneħħew permezz ta' SSH sqlite).
# Jikkuntattja providers REAL (spiża żgħira). Joħloq/iħassar biss combos __live_test__*. QATT ma jaħdem f'CI.
# REQUIRE_API_KEY=false fuq .15, għalhekk m'hemmx bżonn API key, iżda jqis COMBO_LIVE_BASE_URL / COMBO_LIVE_API_KEY jekk issettjati.
npm run test:combo:live:vps              # 7 xenarji HTTP (priority/round-robin/weighted/cost/fusion/auto + health)
npm run test:combo:live:vps:failover     # iżid xenarju reali ta' cross-provider failover (8 b'kollox)
```

Noti dwar il-Coverage:

- `npm run test:coverage` ineħħi `coverage/` qabel ma jħaddem `c8`. Jkejjel il-coverage tas-sors għas-suite ewlenija tat-testijiet unit, jeskludi `tests/**`, u jinkludi `open-sse/**`.
- Pull requests għandhom iżommu l-coverage gate ta' **60%+** għal statements/lines/functions/branches
- Jekk PR jibdel kodiċi tal-produzzjoni f'`src/`, `open-sse/`, `electron/`, jew `bin/`, għandu jżid jew jaġġorna testijiet awtomatizzati fl-istess PR
- `npm run coverage:report` jistampa r-rapport dettaljat, fajl b'fajl, mill-aħħar tħaddim tal-coverage
- `npm run test:coverage:legacy` iżomm il-metrika l-antika għal tqabbil storiku
- Ara `docs/ops/COVERAGE_PLAN.md` għall-pjan direzzjonali f'fażijiet għat-titjib tal-coverage

### Rekwiżiti tal-Pull Request

Qabel tiftaħ PR, uża l-
[Contribution Golden Path](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) biex tħaddem il-loop iffukat għal
dak li biddilt. Is-suite sħiħa tat-testijiet unit (4 CI shards), Vitest, il-gate tal-coverage ta'
**60%+**, u l-build tal-produzzjoni huma r-responsabbiltà ta' CI — it-tħaddim tagħhom lokalment ma jżid l-ebda sinjal li l-kontrolli tal-PR mhux se jagħtu diġà, u fuq magni iżgħar jista' jgħabbi żżejjed il-host (#8084):

- Ħaddem il-fajls tat-test li jkopru l-bidla tiegħek: `node --import tsx/esm --test tests/unit/<file>.test.ts`
- Ħaddem `npm run lint`
- Inkludi jew aġġorna testijiet awtomatizzati fl-istess PR kull meta jinbidel kodiċi tal-produzzjoni
- F'fajls `node:test`, poġġi kull `await` tal-ogħla livell (bħal `await import(...)`) qabel l-ewwel `test()` / `describe()`: taħt `--test-force-exit`, testijiet irreġistrati warajh jistgħu qatt ma jitħaddmu mingħajr ebda avviż (#18045; infurzat minn `npm run check:test-tla-order`)
- Inkludi l-fajls tat-test mibdula jew miżjuda fid-deskrizzjoni tal-PR meta jkun inbidel kodiċi tal-produzzjoni
- Iċċekkja r-riżultat ta' SonarQube fuq il-PR meta s-sigrieti tal-proġett ikunu kkonfigurati f'CI

L-istatus attwali tat-testijiet: **122 fajl tat-testijiet unit** li jkopru:

- Tradutturi tal-providers u konverżjoni tal-format
- Rate limiting, circuit breaker, u reżiljenza
- Semantic cache, idempotency, u progress tracking
- Operazzjonijiet tad-database u schema (21 modulu DB)
- Flussi OAuth u awtentikazzjoni
- Validazzjoni tal-endpoints tal-API (Zod v4)
- Għodod tas-server MCP u infurzar tal-scope
- Sistemi tal-Memorja u tal-Ħiliet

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
- [ ] Żdied **framment** tal-changelog taħt `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` għal bidliet viżibbli għall-utent (ara [`changelog.d/README.md`](./changelog.d/README.md)) — teditjax `CHANGELOG.md` direttament; il-frammenti jiġu aggregati waqt ir-rilaxx u qatt ma joħolqu kunflitti bejn il-PRs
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

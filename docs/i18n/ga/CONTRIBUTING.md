# Contributing to OmniRoute (Gaeilge)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Go raibh maith agat as do spéis i rannchuidiú! Clúdaíonn an treoir seo gach rud a theastaíonn uait chun tosú.

Maidir leis an sreabhadh oibre oifigiúil do gach athrú, tosaigh leis an
[Bealach Órga Rannchuidithe](docs/ops/CONTRIBUTION_GOLDEN_PATH.md). Mapálann sé athruithe ar sholáthraithe, ródú,
UI/UX, i18n, CLI, bunachair sonraí, agus tógáil/imscaradh chuig a gconarthaí, tástálacha spriocdhírithe, clúdach CI,
agus céimeanna réitigh.

---

## Socrú Forbartha

### Réamhriachtanais

- **Node.js** `>=22.22.2 <23`, nó `>=24.0.0 <27` (molta: 24 LTS)
- **npm** 10 +

> **Windows le Nód 24:** bain úsáid as an scaoileadh paiste 24 LTS reatha (24.20.0 ar a laghad). Is féidir le heisiúintí níos luaithe deireadh a chur le tástálacha rathúla nuair a dhúnann `--test-force-exit` an próiseas. Tugann [socrú Windows libuv](https://github.com/nodejs/node/pull/61999) Node aghaidh ar an timpiste ama rite seo; coinnigh na dearbhuithe tástála agus seiceálacha imeachta an rádala cumasaithe.

- **Git**

### Clón & Suiteáil

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

Bain úsáid as Seiceáil Amach lena crann spleáchais féin le haghaidh suiteáil. Chun leagan npm CI a mheaitseáil, úsáid an bioráin i [config/ci/toolchain.json](../../../config/ci/toolchain.json).

ullmhaíonn `setup:dev` an Bun inrite faoi ghlas, fíoraíonn sé na hamanna rite dúchasacha suiteáilte, sioncronaíonn `.env`, agus suiteálann crúcaí Husky. Ullmhaigh an OpenCode inrite sula ritheann tú an tsraith chomhtháthaithe go háitiúil.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### Athróga Comhshaoil

Rith `npm run env:sync` chun `.env` a chruthú ón teimpléad nó cuir iontrálacha atá in easnamh leis. Gineann sé an meaisín salann ID do thimpeallacht nua agus caomhnaíonn sé na luachanna atá ann cheana féin. Soláthraíonn an freastalaí na príomhrúin JWT agus API ar an gcéad tús.

Príomh-athróga le haghaidh forbartha:

| Athróg                 | Réamhshocrú Forbartha    | Cur síos                                                                                                        |
| ---------------------- | ------------------------ | --------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                  | Port freastalaí                                                                                                 |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128` | Bonn URL don aghaidh                                                                                            |
| `JWT_SECRET`           | (gineadh ag am tosaithe) | JWT síniú rúnda                                                                                                 |
| `INITIAL_PASSWORD`     | _(díshuiteáil)_          | Pasfhocal céad-tosaithe roghnach; fág gan socrú don draoi bordála (comhartha bootstrap aonuaire i logaí as-lúb) |
| `APP_LOG_LEVEL`        | `info`                   | Loga leibhéal briathra                                                                                          |

### Socruithe Painéal

Soláthraíonn an painéal scoránaigh UI do ghnéithe ar féidir iad a chumrú freisin trí athróga timpeallachta:

| Socrú Suíomh           | Scoránaigh                      | Cur síos                                     |
| ---------------------- | ------------------------------- | -------------------------------------------- |
| Socruithe → Advanced   | Mód Dífhabhtaithe               | Cumasaigh logaí iarratais dífhabhtaithe (UI) |
| Socruithe → Ginearálta | Infheictheacht an Bharra Taoibh | ailt barra taobh Show/hide                   |

Stóráiltear na socruithe seo sa bhunachar sonraí agus fanann siad ar feadh atosaithe, ag sárú réamhshocruithe env var nuair a shocraítear iad.

### Ag Rith go hÁitiúil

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

Déanann an tógáil rannchuiditheora bailíochtú tiomsaithe amháin: ní chóimeálann sé an dáileadh neamhspleách ná ní thógann sé sócmhainní pacáistithe dúchasacha roghnacha. Bain úsáid as an tógáil táirgeachta rialta nuair is gá duit an bundle shippable a bhailíochtú.

### Tógáil Leagan Amach Aschuir

| Eolaire   | Clár ábhair                                                             | Rianaithe |
| --------- | ----------------------------------------------------------------------- | --------- |
| `src/`    | Foinse feidhmchláir (TypeScript / TSX)                                  | Tá        |
| `.build/` | Aschur idirmheánach — `next build` (gitgnored, `distDir = .build/next`) | Níl       |
| `dist/`   | Bundle lasta — curtha le chéile ag `assembleStandalone` (gitignered)    | Níl       |

Is pas amháin é an phíblíne tógála:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

Glanann `npm run build:release` freisin an dá eolaire ar dtús agus scríobhann `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) mar fheighlí sláine imlonnaithe.

Úsáideann `npm run build:contributor` próifíl tógála an inneall amháin. Stúnálann sé comhaid UI ar an deais go sealadach agus é ag tógáil, coinníonn sé láimhseálaithe bealaigh API, agus athchóiríonn sé na comhaid bhunaidh tar éis an tógáil. Úsáid `npm run build` le haghaidh athruithe a théann i bhfeidhm ar an painéal UI nó le haghaidh bailíochtú scaoilte iomlán; níl próifíl an ranníocóra in ionad an leagan scaoilte.

> **nóta imscaradh VPS :** níl aon athrú ar an gcianeolaire íomhá `/usr/lib/node_modules/omniroute/app/`. Déanann na scileanna imscaradh inneachar `dist/` a shioncronú isteach ann. Níor athraíodh ach an cosán aschuir tógála in-repo (`app/` → `dist/`).

URLs réamhshocraithe :

- **Deais** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Sreabhadh Oibre Git

> ⚠️ **NÁ déan tiomnú go díreach chuig `main` RIAMH.** Úsáid brainsí gné i gcónaí.
>
> **Bonn PR:** dírigh ar an mbrainse gníomhach `release/vX.Y.Z` (ní `main`). Féach
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) don tsamhail
> eisiúint-in-aghaidh-an-bhrainse + clib-ar-eisiúint.

```bash
# Cruthaigh brainse ó bharr na heisiúna gníomhaí (sampla: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... déan athruithe ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# Oscail Pull Request le base = release/v3.8.49
```

### Ainmniú Brainse

| Réimír      | Cuspóir                          |
| ----------- | -------------------------------- |
| `feat/`     | Gnéithe nua                      |
| `fix/`      | Ceartúcháin fabhtanna            |
| `refactor/` | Athstruchtúrú cóid               |
| `docs/`     | Athruithe doiciméadachta         |
| `test/`     | Tástálacha a chur leis/a dheisiú |
| `chore/`    | Uirlisí, CI, spleáchais          |

### Teachtaireachtaí Tiomnúcháin

Lean [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add circuit breaker for provider calls
fix: resolve JWT secret validation edge case
docs: update SECURITY.md with PII protection
test: add observability unit tests
refactor(db): consolidate rate limit tables
```

Scóip (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## Trialacha Rith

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

Nótaí clúdaigh:

- glanann `npm run test:coverage` `coverage/` sula ritheann sé `c8`. Tomhaiseann sé clúdach foinse na sraithe tástála príomh-aonad, ní áirítear `tests/**`, agus folaíonn sé `open-sse/**`.
- Forfheidhmíonn a bhratacha `--check-coverage` 60% statements/lines/functions/branches. Is é sin an t-urlár iomlán de Riail Crua 9 i [`AGENTS.md`](../../../AGENTS.md), ní an barra a chinneann iarratas tarraingt.
- Is é an barra blocála an ratchet clúdaigh: an mhéadracht `coverage.*` i [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json), arna mheas ag an CI** Clúdach** seiceáil. Léigh na luachanna reatha ón gcomhad sin, ní ó dhoiciméad: teannann an scaoileadh iad le `npm run quality:ratchet -- --update`. Is féidir go dteipeann ar rith a théann thar an urlár 60% an ratchet fós.
- Ar mheaisín forbartha tipiciúil ní fhéadfaidh an `npm run test:coverage` monolithic críochnú. Scríobhann an tsraith iomlán na deich ghigibheart de chlúdach amh V8, agus fillteann `c8` é go léir ag deireadh an rith. ní ritheann CI ar an mbealach sin é. Filleann gach aonad shard a chlúdach féin, agus comhcheanglaíonn an post Clúdach na torthaí shard isteach i dtuarascáil amháin ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), ailt "Clúdach an aonaid: chumasc in aghaidh an shard" agus "Ritheann an ratchet clúdach i `test-coverage`").
- Chun an toradh a chinneann iarratas tarraingt a léamh, oscail a chuid** Clúdach** seiceáil. Tá an tuairisc chlúdaigh agus an toradh ratchet ag gabháil leis an achoimre poist, agus tá `coverage-summary.json` agus `coverage-report.md` ag an déantúsán `coverage-report`. Ní ritheann an post ach amháin nuair a rith agus a rith gach aonad shard. Ar dhréachtiarratas tarraingte, ar iarratas tarraingte rangaítear an CI mar nach bhfuil aon athrú ar an gcód, nó tar éis shard dearg,** Clúdach** seónna mar a rinneadh scipeáil, gan aon achoimre nó déantán. Ar iarratas tarraingthe neamhdhréachta a athraíonn an cód agus a osclaíodh ó bhrainse den stór seo, tá an**PR Trácht Clúdach** poist poist an tuarascáil mar thuairim. Nuair nach raibh Clúdach ar siúl, deir an trácht sin nach raibh an déantán clúdaigh ar fáil.
- Má athraíonn PR cód táirgthe i `src/`, `open-sse/`, `electron/`, nó `bin/`, caithfidh sé tástálacha uathoibrithe a shuimiú nó a nuashonrú sa PR céanna
- priontaí `npm run coverage:report` an tuairisc mhionsonraithe comhad-ar-chomhad ón rith clúdaigh is déanaí
- caomhnaíonn `npm run test:coverage:legacy` an mhéadracht níos sine chun comparáid stairiúil a dhéanamh
- Féach `docs/ops/COVERAGE_PLAN.md` le haghaidh an treochlár feabhsaithe clúdach céimnithe

### Tarraingt Riachtanais Iarratas

Sula n-osclaíonn tú PR, bain úsáid as [Conair Órga na Ranníocaíochta](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) chun an lúb dírithe a rith don rud a d'athraigh tú. Cuireann an tsraith aonad iomlán (sharded i CI, féach [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ), Vitest, an t-urlár clúdach agus an ratchet (féach "Nótaí clúdaigh" thuas), agus an tógáil táirgeachta freagracht CI— iad a rith go háitiúil ní chuireann sé aon chomhartha nach dtabharfaidh na seiceálacha PR duit cheana féin, agus ar mheaisíní níos lú is féidir leis an ósta a sháithiú (#8084):

- Rith na comhaid tástála a chlúdaíonn d'athrú: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- Rith `npm run lint`
- Cuir san áireamh nó nuashonraigh tástálacha uathoibrithe sa PR céanna aon uair a athraíonn an cód táirgthe
- I gcomhaid `node:test`, cuir gach `await` barrleibhéil (mar shampla `await import(...)`) roimh an gcéad `test()` / `describe()`: faoi `--test-force-exit`, ní féidir tástálacha a cláraíodh tar éis dó a rith go ciúin (#18045; forfheidhmithe ag `npm run check:test-tla-order`)
- Cuir na comhaid tástála athraithe nó curtha leis sa tuairisc PR nuair a athraíodh an cód táirgthe
- Seiceáil an toradh SonarQube ar an PR nuair a bheidh rúin an tionscadail cumraithe i CI

Stádas tástála reatha:** Comhaid tástála 122 aonad** ag clúdach:

- Aistritheoirí Soláthraí agus comhshó formáide
- Teorainn rátaí, scoradán ciorcaid, agus athléimneacht
- Taisce shéimeantach, díspeagadh, rianú dul chun cinn
- Oibríochtaí bunachar sonraí agus scéimre (21 modúil DB )
- sreafaí OAuth agus fíordheimhniú
- bailíochtú críochphointe API (Zod v4)
- uirlisí freastalaí MCP agus forfheidhmiú scóip
- Córais Cuimhne agus Scileanna

---

## Stíl an Chóid

- **ESLint** — Rith `npm run lint` sula ndéanann tú commit
- **Prettier** — Formáidítear go huathoibríoch trí `lint-staged` tráth commit (2 spás, leathstadanna, comharthaí athfhriotail dúbailte, leithead 100 carachtar, camóga deiridh es5)
- **TypeScript** — Úsáideann gach cód in `src/` `.ts`/`.tsx`; úsáideann `open-sse/` `.ts`/`.js`; déan doiciméadú le TSDoc (`@param`, `@returns`, `@throws`)
- **Gan `eval()`** — Cuireann ESLint `no-eval`, `no-implied-eval`, `no-new-func` i bhfeidhm
- **Bailíochtú Zod** — Úsáid scéimeanna Zod v4 chun gach ionchur API a bhailíochtú
- **Ainmniú**: Comhaid = camelCase/kebab-case, comhpháirteanna = PascalCase, tairisigh = UPPER_SNAKE

### Láimhseáil earráidí / blocanna catch folmha

Ná fág `catch` gan mhíniú riamh. Rangaigh i gceann amháin de dhá chatagóir é (cuireann sé seo
an riail dhocht "ná slog earráidí go ciúin riamh i sruthanna SSE" i bhfeidhm go praiticiúil):

- **D'aon ghnó (ár nglanadh/teiliméadracht féin ar bhonn na hiarrachta is fearr)** — táthar ag súil le teip anseo agus
  tá sí neamhdhíobhálach; cuir nóta tráchta aonlíne leis a mhíníonn an chúis, gan logáil (is í an logáil ar gach iarratas
  an torann a sheachnaíonn an coinbhinsiún seo).

  ```ts
  } catch {} // táthar ag súil le rialaitheoir atá dúnta cheana a dhúnadh tar éis don chliant dícheangal
  ```

- **Ba cheart logáil (cód seachtrach/cód arna sholáthar ag an nglaoiteoir, nó má athraíonn an slogadh sreabhadh an rialaithe)** — coinnigh
  an catch (ná lig dó an sruth a bhriseadh riamh) ach astaigh `console.debug`/`warn` comhthéacsúil ionas gur féidir
  an teip a aimsiú.

  ```ts
  } catch (e) {
    console.debug("[STREAM] onFailure callback error:", e);
  }
  ```

Féach `open-sse/utils/stream.ts` agus `open-sse/utils/streamHandler.ts` le haghaidh samplaí curtha i bhfeidhm.

---

## Struchtúr an Tionscadail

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

## Soláthraí Nua a Chur Leis

### Céim 1: Tairisigh an tSoláthraí a Chlárú

Cuir le `src/shared/constants/providers.ts` — bailíochtaithe ag Zod nuair a lódáiltear an modúl.

### Céim 2: Seiceadóir a Chur Leis (má tá loighic shaincheaptha de dhíth)

Cruthaigh seiceadóir in `open-sse/executors/your-provider.ts` a leathnaíonn an bunseiceadóir.

### Céim 3: Aistritheoir a Chur Leis (má úsáidtear formáid nach formáid OpenAI í)

Cruthaigh aistritheoirí iarratais/freagartha in `open-sse/translator/`.

### Céim 4: Cumraíocht OAuth a Chur Leis (má tá sé bunaithe ar OAuth)

Cuir dintiúir OAuth in `src/lib/oauth/constants/oauth.ts` agus seirbhís in `src/lib/oauth/services/`.

Má dháileann an soláthraí réamhtheachtach `client_id`/rún poiblí OAuth nó eochair Firebase Web API laistigh dá CLI poiblí / bheart brabhsálaí, **ná** leabaigh mar theaghrán litriúil é. Úsáid `resolvePublicCred()` ó `open-sse/utils/publicCreds.ts` agus cuir iontráil bheart chumhdaithe le `EMBEDDED_DEFAULTS`. Tá an sreabhadh oibre éigeantach iomlán doiciméadaithe in [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md).

Laistigh de láimhseálaithe/seiceadóirí, ní mór do theachtaireachtaí earráide a shroicheann an cliant dul trí `buildErrorBody()` / `sanitizeErrorMessage()` ó `open-sse/utils/error.ts` — ná cuir `err.stack` ná `err.message` amh i gcorp Response choíche. Féach [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md).

### Céim 5: Samhlacha a Chlárú

Cuir sainmhínithe samhlacha in `open-sse/config/providerRegistry.ts`.

### Céim 6: Tástálacha a Chur Leis

Scríobh tástálacha aonaid in `tests/unit/` a chlúdaíonn, ar a laghad:

- Clárú an tsoláthraí
- Aistriú iarratais/freagartha
- Láimhseáil earráidí

---

## Réitigh plean saor in aisce i 10 nóiméad

1. Oscail leathanach oifigiúil an tsoláthraí. Cóipeáil an abairt nó an réimse JSON a thaispeánann an t-athrú.
2. Faigh an tsraith i `open-sse/config/freeModelCatalog.data.ts`. Nuashonraigh `monthlyTokens`, `freeType`, nó an IDs de réir mar is gá. Nuashonraigh an trácht `// evidence:` leis an URL, dáta, agus ceanglófar. Socraigh `FREE_CATALOG_CURATED_AT` go dtí an dáta a sheiceáil tú an fhoinse.
3. Le haghaidh sraithe a thugann rochtain saor in aisce fós, reáchtáil an cúntóir leis an soláthraí nuashonraithe agus an tsamhail IDs agus an fhoinse oifigiúil URL.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   Cuir an JSON leis an eagar `evidence` in `config/quality/free-catalog-evidence.json`, ag ionadú aon iontráil don ró sin. Líon isteach gach `TODO` leis an sliocht foinse má iarrtar é, achoimre, na teorainneacha, agus d'ainm nó láimhseáil GitHub. Bain seaneochair an ró as `debt` má tá sé i láthair. Bain taifid sheanchaite do mhúnla IDs a baineadh, a athainmníodh nó a marcáladh `discontinued`.

4. Sa PR céanna , nuashonraigh taiscéalaí an tsoláthraí i `scripts/quality/catalog-drift/manifest.json`. Nuashonraigh an frása ionchais nó dearbhú JSON, `excerpt.sha256_16`, agus `backs` de réir mar is cuí. Cuir taiscéalaí leis mura bhfuil ceann ar bith ag an soláthraí. Úsáid GET poiblí chuig leathanach nó API ar fhearann an tsoláthraí féin. Más rud é go dtagann foinse an lae inniu salach ar an gcatalóg agus go gcaithfidh an deisiú fanacht, ná athraigh `backs` chun é a cheilt. Abair amhlaidh sa cheist agus sa chur síos PR. Má bhraitheann an taiscéalaí an t-athrú céanna fós tar éis ceist a dhúnadh mar a críochnaíodh, deir an brathadóir go bhfeiceann an taiscéalaí an tseanbhunlíne fós.
5. Rith an dá sheic.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. Oscail an PR agus cuir `Closes #<issue>` lena chur síos.

[Tuairiscigh athrú ar phlean saor in aisce](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). Nuair a chumasaítear scríobh eisiúintí, osclaíonn an brathadóir laethúil saincheisteanna `catalog-drift` ar féidir le duine ar bith a phiocadh suas.

---

## Seicliosta Iarratais Tarraingthe

- [ ] Éiríonn leis na tástálacha (`npm test`)
- [ ] Éiríonn leis an lintáil (`npm run lint`)
- [ ] Éiríonn leis an tiomsú (`npm run build`)
- [ ] Cineálacha TypeScript curtha leis le haghaidh feidhmeanna agus comhéadain phoiblí nua
- [ ] Gan aon rúin ná luachanna cúltaca crua-chódaithe
- [ ] Dintiúir phoiblí réamhtheachtacha leabaithe trí `resolvePublicCred()` (féach [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md)), agus ní mar litearáil riamh
- [ ] Freagraí earráide seolta trí `buildErrorBody()` / `sanitizeErrorMessage()` — gan aon rianta amhchruaiche i gcorp na bhfreagraí (féach [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md))
- [ ] Orduithe blaoisce (`exec` / `spawn`) a chuireann luachanna ama rite ar aghaidh trí `env`, ní trí idirshuíomh teaghrán
- [ ] Gach ionchur bailíochtaithe le scéimeanna Zod
- [ ] **Blúire** den loga athruithe curtha leis faoi `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` le haghaidh athruithe atá infheicthe ag úsáideoirí (féach [`changelog.d/README.md`](../../../changelog.d/README.md)) — ná cuir `CHANGELOG.md` in eagar go díreach; déantar na blúirí a chomhiomlánú tráth an eisiúna agus ní bhíonn coinbhleacht eatarthu riamh i measc PRanna
- [ ] Doiciméadacht nuashonraithe (más infheidhme)
- [ ] Gan aon fholáirimh nua CodeQL / Secret-Scanning oscailte, nó gach ceann acu diúltaithe le bonn cirt teicniúil a thagraíonn don doiciméad ábhartha in `docs/security/`
- [ ] Bealaí a sceitheann próisis mhac (`/api/mcp/`, `/api/cli-tools/runtime/`) aicmithe mar `isLocalOnlyPath()` in `src/server/authz/routeGuard.ts` — féach [Riail Dhocht #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] Gan aon leantóirí `Co-authored-by` ó IS/róbónna i dteachtaireachtaí tiomantais (Riail Dhocht #16) — tugtar aitheantas do chomhoibrithe daonna a n-athúsáidtear a gcuid oibre le leantóirí caighdeánacha `Co-authored-by: Name <email>`

---

## Eisiúintí

Déantar eisiúintí a bhainistiú tríd an sreabhadh oibre `/generate-release`. Nuair a chruthaítear Eisiúint nua GitHub, foilsítear an pacáiste **go huathoibríoch ar npm** trí GitHub Actions.

Le haghaidh imlonnuithe VPS, úsáid `npm run build:release` (seachas `npm run build`) — déanann sé atógáil ghlan,
cuireann sé an beart le chéile in `dist/`, agus scríobhann sé an marcóir `dist/BUILD_SHA`.
Ansin úsáid na scileanna `/deploy-vps-*-cc`, a dhéanann `dist/` a rsyncáil chuig an gcomhadlann chianda `app/`.

---

## Cabhair a Fháil

- **Ailtireacht** : Féach [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **Tagairt API** : Féach [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **Doiciméid slándála** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Ops doiciméid** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **Saincheisteanna** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)

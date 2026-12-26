# Contributing to OmniRoute (Yorùbá)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Ẹ ṣé fún ìfẹ́ yín láti ṣàfikún sí iṣẹ́ yìí! Ìtọ́sọ́nà yìí ṣàlàyé gbogbo ohun tí ẹ nílò láti bẹ̀rẹ̀.

Fún ìlànà iṣẹ́ àṣẹ-àyípadà kọ̀ọ̀kan tó jẹ́ ti ìjọba, bẹ̀rẹ̀ pẹ̀lú
[Ọ̀nà Àṣeyọrí Ìkópa](docs/ops/CONTRIBUTION_GOLDEN_PATH.md). Ó so àwọn àyípadà olupèsè, ìdarí ọ̀nà,
UI/UX, i18n, CLI, ibi ìpamọ́ dátà, àti ìkọ́/ìmúṣiṣẹ́ pọ̀ mọ́ àwọn àdéhùn wọn, àwọn ìdánwò pàtó, àgbègbè CI,
àti àwọn ìgbésẹ̀ ìbámu.

---

## Eto idagbasoke

### Awọn ibeere pataki

- **Node.js** `>=22.22.2 <23`, tabi `>=24.0.0 <27` (a ṣe iṣeduro: 24 LTS)
- **npm** 10 +

> **Windows pẹlu Node 24:** lo itusilẹ alemo 24 LTS lọwọlọwọ (o kere ju 24.20.0). Awọn idasilẹ iṣaaju le ṣe iṣẹyun lẹhin awọn idanwo aṣeyọri nigbati `--test-force-exit` tilekun ilana naa. Node's [Windows libuv fix](https://github.com/nodejs/node/pull/61999) adirẹsi jamba asiko asiko yi; pa awọn idaniloju idanwo ati awọn sọwedowo ijade olusare ṣiṣẹ.

- **Git**

### Clone & Fi sori ẹrọ

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

Lo ibi isanwo pẹlu igi igbẹkẹle tirẹ fun fifi sori ẹrọ. Lati baramu ẹya CI's npm, lo pin ni [config/ci/toolchain.json](../../../config/ci/toolchain.json).

`setup:dev` ngbaradi iṣẹ ṣiṣe Bun ti o ni titiipa, ṣe idaniloju awọn akoko asiko ti a fi sori ẹrọ, `.env` muṣiṣẹpọ, ati fi awọn iwọkọ Husky sori ẹrọ. Ṣetan iṣẹ ṣiṣe OpenCode ṣaaju ṣiṣe suite iṣọpọ ni agbegbe.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### Awọn iyipada Ayika

Ṣiṣe `npm run env:sync` lati ṣẹda `.env` lati inu awoṣe tabi ṣafikun awọn titẹ sii ti o padanu. O ṣe agbejade iyọ ID ẹrọ fun agbegbe tuntun ati tọju awọn iye to wa tẹlẹ. Olupin n pese awọn aṣiri bọtini JWT ati API ni ibẹrẹ akọkọ.

Awọn oniyipada bọtini fun idagbasoke:

| Ayípadà                | Aiyipada idagbasoke      | Apejuwe                                                                                                                              |
| ---------------------- | ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| `PORT`                 | `20128`                  | Ibudo olupin                                                                                                                         |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128` | Ipilẹ URL fun iwaju                                                                                                                  |
| `JWT_SECRET`           | (ti ipilẹṣẹ ni ibẹrẹ)    | JWT wíwọlé ìkọkọ                                                                                                                     |
| `INITIAL_PASSWORD`     | _(a ko ṣeto)_            | Iyan akọkọ-bata ọrọigbaniwọle; fi silẹ aiṣedeede fun oluṣeto lori wiwọ (àmi bootstrap-ọkan-ọkan ninu awọn iforukọsilẹ pipa-loopback) |
| `APP_LOG_LEVEL`        | `info`                   | Wọle ipele ọrọ sisọ                                                                                                                  |

### Awọn Eto Dasibodu

Dasibodu naa n pese awọn iyipada UI fun awọn ẹya ti o tun le tunto nipasẹ awọn oniyipada ayika:

| Eto Ipo                  | Yipada        | Apejuwe                               |
| ------------------------ | ------------- | ------------------------------------- |
| Eto → To ti ni ilọsiwaju | Ipo yokokoro  | Mu awọn iwe ibeere yokokoro ṣiṣẹ (UI) |
| Eto → Gbogbogbo          | Sidebar Hihan | Show/hide legbe ruju                  |

Awọn eto wọnyi wa ni ipamọ sinu ibi ipamọ data ati tẹsiwaju kọja awọn atunbẹrẹ, ti o bori awọn aiyipada env var nigbati o ba ṣeto.

### Nṣiṣẹ Agbegbe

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

Kọ olùkópa ṣe ìfọwọ́sowọ́pọ̀ àkójọ-nikan: ko ṣajọ pinpin imurasilẹ tabi kọ awọn ohun-ini iṣakojọpọ abinibi yiyan. Lo iṣelọpọ iṣelọpọ deede nigbati o nilo lati fọwọsi lapapo gbigbe.

### Kọ Output Layout

| Itọsọna   | Awọn akoonu                                                                | Tọpinpin |
| --------- | -------------------------------------------------------------------------- | -------- |
| `src/`    | Orisun ohun elo (TypeScript / TSX)                                         | Bẹẹni    |
| `.build/` | Agbedemeji — `next build` igbejade (gitignored, `distDir = .build/next`)   | Rara     |
| `dist/`   | Apo — ti o le gbejade ti a ṣajọpọ nipasẹ `assembleStandalone` (gitignored) | Rara     |

Opo opo gigun ti epo jẹ iwe-iwọle kan:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` ni afikun nu awọn ilana mejeeji mọ ni akọkọ ati kọ `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) bi sentinel iduroṣinṣin.

`npm run build:contributor` nlo profaili kikọ lẹhin-nikan. O di awọn faili UI dasibodu fun igba diẹ lakoko ti o nkọ, tọju awọn olutọju ọna API, ati mu pada awọn faili atilẹba pada lẹhin kikọ. Lo `npm run build` fun awọn ayipada ti o kan dasibodu UI tabi fun afọwọsi ni kikun; profaili olùkópa ni ko kan rirọpo fun awọn Tu Kọ.

> **VPS gbe akọsilẹ:** ilana aworan latọna jijin `/usr/lib/node_modules/omniroute/app/` ko yipada. Awọn ọgbọn imuṣiṣẹ rsync awọn akoonu ti `dist/` sinu rẹ. Nikan ọna iṣelọpọ inu-repo ti a gbe (`app/` → `dist/`).

URLs aiyipada:

- **Dasibodu** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Ìṣàn-iṣẹ́ Git

> ⚠️ **MÁ ṢE commit tààrà sí `main` LÁÉ.** Máa lo àwọn ẹ̀ka feature ní gbogbo ìgbà.
>
> **Ìpìlẹ̀ PR:** dojú kọ ẹ̀ka `release/vX.Y.Z` tó ń ṣiṣẹ́ lọ́wọ́ (kì í ṣe `main`). Wo
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) fún àwòṣe
> release-fún-ẹ̀ka-kọ̀ọ̀kan + tag-nígbà-fífi-ránṣẹ́.

```bash
# Ṣẹ̀dá ẹ̀ka láti orí release tó ń ṣiṣẹ́ lọ́wọ́ (àpẹẹrẹ: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... ṣe àwọn àyípadà ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# Ṣí Pull Request kan pẹ̀lú base = release/v3.8.49
```

### Ìsọlórúkọ Ẹ̀ka

| Ìṣáájú      | Ète                       |
| ----------- | ------------------------- |
| `feat/`     | Àwọn ẹ̀yà tuntun           |
| `fix/`      | Àwọn àtúnṣe àṣìṣe         |
| `refactor/` | Àtúntò kóòdù              |
| `docs/`     | Àwọn àyípadà àkọsílẹ̀      |
| `test/`     | Àfikún/àtúnṣe ìdánwò      |
| `chore/`    | Irinṣẹ́, CI, àwọn ìgbẹ́kẹ̀lé |

### Àwọn Ìfiránṣẹ́ Commit

Tẹ̀lé [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add circuit breaker for provider calls
fix: resolve JWT secret validation edge case
docs: update SECURITY.md with PII protection
test: add observability unit tests
refactor(db): consolidate rate limit tables
```

Àwọn scope (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## Ṣiṣe Awọn Idanwo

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

Awọn akọsilẹ ibora:

- `npm run test:coverage` ko `coverage/` kuro ṣaaju ṣiṣe `c8`. O ṣe iwọn agbegbe orisun fun suite idanwo ẹyọkan akọkọ, yọkuro `tests/**`, ati pẹlu `open-sse/**`.
- Awọn asia `--check-coverage` rẹ fi agbara mu 60% statements/lines/functions/branches. Iyẹn ni ilẹ pipe ti Ofin Lile 9 ni [`AGENTS.md`](../../../AGENTS.md), kii ṣe igi ti o pinnu ibeere fa.
- Pẹpẹ ìdènà ni ratchet agbegbe: awọn metiriki `coverage.*` ni [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json), ṣe idajọ nipasẹ CI** Ibora** ṣayẹwo. Ka awọn iye lọwọlọwọ lati faili yẹn, kii ṣe lati doc kan: itusilẹ naa mu wọn pọ pẹlu `npm run quality:ratchet -- --update`. Ṣiṣe ti o kọja ilẹ 60% tun le kuna ratchet naa.
- Lori ẹrọ idagbasoke aṣoju kan monolithic `npm run test:coverage` le ma pari. Gbogbo suite kọ awọn mewa ti gigabytes ti agbegbe V8 aise, ati `c8` ṣe agbo gbogbo rẹ ni ipari ṣiṣe. CI ko ṣiṣe ni ọna naa. Shard ọkọọkan ṣe agbo agbegbe ti ara rẹ, ati pe iṣẹ Ibora daapọ awọn abajade shard sinu ijabọ kan ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), awọn apakan “agbegbe Unit: merged per shard” ati “Rachet agbegbe n ṣiṣẹ ni `test-coverage`”).
- Lati ka abajade ti o pinnu ibeere fifa, ṣii rẹ** Ibora** ṣayẹwo. Akopọ iṣẹ n gbe ijabọ agbegbe ati abajade ratchet, ati pe `coverage-report` artifact di `coverage-summary.json` ati `coverage-report.md`. Iṣẹ naa nṣiṣẹ nikan nigbati gbogbo apakan shard ran ati kọja. Lori ibeere iyaworan, lori ibeere fifa CI ṣe ipinlẹ bi ko ni iyipada koodu, tabi lẹhin shard pupa kan,** Ibora** fihan bi skipped, pẹlu ko si Lakotan tabi artifact. Lori ibeere ti kii ṣe iyasilẹ ti o yipada koodu ati ṣiṣi lati ẹka kan ti ibi ipamọ yii, awọn**PR Coverage Comment** ise posts iroyin bi a ọrọìwòye. Nigbati Ibo ko ṣiṣẹ, asọye yẹn sọ pe ohun-ọṣọ agbegbe ko si.
- Ti PR ba yi koodu iṣelọpọ pada ni `src/`, `open-sse/`, `electron/`, tabi `bin/`, o gbọdọ ṣafikun tabi ṣe imudojuiwọn awọn idanwo adaṣe ni PR kanna
- `npm run coverage:report` ṣe atẹjade ijabọ faili-nipasẹ-faili alaye lati ṣiṣe agbegbe tuntun
- `npm run test:coverage:legacy` ṣe itọju metiriki agbalagba fun lafiwe itan
- Wo `docs/ops/COVERAGE_PLAN.md` fun oju-ọna imudara agbegbe ti o ni ilọsiwaju

### Fa ibeere ibeere

Ṣaaju ki o to ṣii PR kan, lo [Ọna goolu ti Idasi](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) lati ṣiṣẹ lupu idojukọ fun ohun ti o yipada. Awọn ni kikun kuro suite (sharded ni CI, wo [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ), Vitest, awọn agbegbe pakà ati ratchet (wo "Ideri awọn akọsilẹ" loke), ati awọn gbóògì Kọ ni o wa CI's ojuse — nṣiṣẹ wọn tibile ko si ifihan agbara awọn PR sọwedowo yoo ko tẹlẹ fun o, ati lori kere ero o le saturate awọn ogun (#8084):

- Ṣiṣe awọn faili idanwo ti o bo iyipada rẹ: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- Ṣiṣe `npm run lint`
- Ṣafikun tabi ṣe imudojuiwọn awọn idanwo adaṣe ni PR kanna nigbakugba ti koodu iṣelọpọ ba yipada
- Ninu awọn faili `node:test`, fi gbogbo `await` ipele oke (gẹgẹbi `await import(...)`) ṣaaju akọkọ `test()` / `describe()`: labẹ `--test-force-exit`, awọn idanwo ti a forukọsilẹ lẹhin ti ko le dakẹ rara (#18045; ti fi agbara mu nipasẹ `npm run check:test-tla-order`)
- Fi awọn faili idanwo ti o yipada tabi ṣafikun ni apejuwe PR nigbati koodu iṣelọpọ yipada
- Ṣayẹwo abajade SonarQube lori PR nigbati awọn aṣiri iṣẹ akanṣe ti wa ni tunto ni CI

Ipo idanwo lọwọlọwọ:** 122 kuro igbeyewo awọn faili** ibora:

- Awọn onitumọ olupese ati iyipada ọna kika
- Idiwọn oṣuwọn, fifọ Circuit, ati resilience
- kaṣe atunmọ, idempotency, ipasẹ ilọsiwaju
- Awọn iṣẹ ṣiṣe aaye data ati ero (awọn modulu DB 21)
- OAuth óę ati ìfàṣẹsí
- API afọwọsi ipari ipari (Zod v4)
- MCP olupin irinṣẹ ati imuse dopin
- Iranti ati ogbon awọn ọna šiše

---

## Ìlànà Kóòdù

- **ESLint** — Ṣe `npm run lint` kí o tó commit
- **Prettier** — A máa ṣe àtúnṣe fòórùmù laifọwọyi nípasẹ̀ `lint-staged` nígbà commit (ààyè 2, semicolons, double quotes, ìbú àmì-ọ̀rọ̀ 100, es5 trailing commas)
- **TypeScript** — Gbogbo kóòdù inú `src/` lo `.ts`/`.tsx`; `open-sse/` lo `.ts`/`.js`; ṣe àkọsílẹ̀ pẹ̀lú TSDoc (`@param`, `@returns`, `@throws`)
- **Má ṣe lo `eval()`** — ESLint fi agbára mú `no-eval`, `no-implied-eval`, `no-new-func`
- **Ìfọwọ́sí Zod** — Lo àwọn schema Zod v4 fún ìfọwọ́sí gbogbo ìwọlé API
- **Ìsọlórúkọ**: Àwọn fáìlì = camelCase/kebab-case, àwọn component = PascalCase, àwọn constant = UPPER_SNAKE

### Ìṣàkóso àṣìṣe / àwọn bulọ́ọ̀kù catch tí ó ṣófo

Má ṣe fi `catch` sílẹ̀ láìṣàlàyé láéláé. Pín in sí ọ̀kan nínú ẹ̀ka méjì (èyí ń sọ
òfin líle náà di ohun tí a lè lò pé “má ṣe gbé àwọn àṣìṣe inú àwọn stream SSE mì ní ìdákẹ́jẹ láéláé”):

- **Àfọ̀mọ́ (ìmọ́tótó/telemetry best-effort tiwa fúnra wa)** — a retí ìkùnà níbí, kò sì
  léwu; ṣàfikún comment ìdáláre onílà-kan, láìsí logging (logging lórí gbogbo request ni
  ariwo tí àṣà yìí ń yẹra fún).

  ```ts
  } catch {} // a retí pípa controller tí a ti pa tẹ́lẹ̀ lẹ́yìn tí client bá já asopọ̀
  ```

- **Ó yẹ kí a ṣe log rẹ̀ (kóòdù láti ìta/tí caller pèsè, tàbí gbígbé e mì bá yí control flow padà)** — fi
  catch náà sílẹ̀ (má ṣe jẹ́ kí ó ba stream náà jẹ́ láéláé), ṣùgbọ́n ṣe `console.debug`/`warn` pẹ̀lú ọ̀rọ̀ àyíká kí
  ìkùnà náà lè ṣeé ṣàwárí.

  ```ts
  } catch (e) {
    console.debug("[STREAM] àṣìṣe callback onFailure:", e);
  }
  ```

Wo `open-sse/utils/stream.ts` àti `open-sse/utils/streamHandler.ts` fún àwọn àpẹẹrẹ tí a ti lò.

---

## Ise agbese Be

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

## Fí Olùpèsè Tuntun Kún Un

### Ìgbésẹ̀ 1: Forúkọsílẹ̀ Àwọn Àìyípadà Olùpèsè

Fi kún `src/shared/constants/providers.ts` — Zod yóò fìdí rẹ̀ múlẹ̀ nígbà tí module bá ń ṣiṣẹ́.

### Ìgbésẹ̀ 2: Fi Executor Kún Un (bí ọgbọ́n àkànṣe bá ṣe pàtàkì)

Ṣẹ̀dá executor sínú `open-sse/executors/your-provider.ts` tí yóò jogún láti inú executor ìpìlẹ̀.

### Ìgbésẹ̀ 3: Fi Translator Kún Un (bí kì í bá ṣe ọ̀nà-àgbékalẹ̀ OpenAI)

Ṣẹ̀dá àwọn translator fún request/response sínú `open-sse/translator/`.

### Ìgbésẹ̀ 4: Fi Àtòpọ̀ OAuth Kún Un (bí ó bá dá lórí OAuth)

Fi àwọn ẹ̀rí ìdánimọ̀ OAuth kún `src/lib/oauth/constants/oauth.ts` àti service sínú `src/lib/oauth/services/`.

Bí olùpèsè upstream bá ń pín OAuth client_id/secret ti gbogbo ènìyàn tàbí kọ́kọ́rọ́ Firebase Web API kan sínú CLI gbogbogbò tàbí bundle browser rẹ̀, **má ṣe** fi sínú kóòdù gẹ́gẹ́ bí string literal. Lo `resolvePublicCred()` láti `open-sse/utils/publicCreds.ts`, kí o sì fi àkọsílẹ̀ byte tí a bo mọ́lẹ̀ kún `EMBEDDED_DEFAULTS`. A ṣàkọsílẹ̀ gbogbo ìlànà iṣẹ́ tó jẹ́ dandan sínú [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md).

Nínú àwọn handler/executor, àwọn ìfiránṣẹ́ àṣìṣe tí yóò dé ọ̀dọ̀ client gbọ́dọ̀ gba inú `buildErrorBody()` / `sanitizeErrorMessage()` láti `open-sse/utils/error.ts` kọjá — má ṣe fi `err.stack` tàbí `err.message` aláìṣe-àtúnṣe sínú body Response láé. Wo [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md).

### Ìgbésẹ̀ 5: Forúkọsílẹ̀ Àwọn Model

Fi àwọn ìtumọ̀ model kún `open-sse/config/providerRegistry.ts`.

### Ìgbésẹ̀ 6: Fi Àwọn Ìdánwò Kún Un

Kọ àwọn unit test sínú `tests/unit/` tí yóò kéré tán bo:

- Ìforúkọsílẹ̀ olùpèsè
- Ìtumọ̀ request/response
- Ìṣàkóso àṣìṣe

---

## Ṣe atunṣe ero ọfẹ ni iṣẹju 10

1. Ṣii oju-iwe osise ti olupese. Daakọ gbolohun ọrọ tabi aaye JSON ti o fihan iyipada.
2. Wa ila ni `open-sse/config/freeModelCatalog.data.ts`. Ṣe imudojuiwọn `monthlyTokens`, `freeType`, tabi IDs bi o ṣe nilo. Ṣe imudojuiwọn asọye `// evidence:` pẹlu URL, ọjọ, ati agbasọ ọrọ. Ṣeto `FREE_CATALOG_CURATED_AT` si ọjọ ti o ṣayẹwo orisun naa.
3. Fun ọna kan ti o tun funni ni iwọle ọfẹ, ṣiṣe oluranlọwọ pẹlu olupese imudojuiwọn ati IDs awoṣe ati orisun osise URL.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   Ṣafikun JSON si eto `evidence` ni `config/quality/free-catalog-evidence.json`, rọpo eyikeyi titẹsi fun ila yẹn. Kun gbogbo `TODO` pẹlu yiyan orisun ti o ba beere, akopọ, awọn idiwọn, ati orukọ rẹ tabi ọwọ GitHub. Yọ bọtini atijọ kana lati `debt` ti o ba wa. Yọ awọn igbasilẹ ti ko duro kuro fun awoṣe IDs ti a yọkuro, tunrukọ, tabi samisi `discontinued`.

4. Ni PR kanna, ṣe imudojuiwọn iwadii olupese ni `scripts/quality/catalog-drift/manifest.json`. Ṣe imudojuiwọn gbolohun ti a reti tabi iṣeduro JSON, `excerpt.sha256_16`, ati `backs` bi iwulo. Ṣafikun iwadii kan ti olupese ko ba ni. Lo GET ti gbogbo eniyan si oju-iwe tabi API lori agbegbe ti olupese. Ti orisun oni ba tako katalogi ati pe atunṣe ni lati duro, maṣe yi `backs` pada lati tọju rẹ. Sọ bẹ ninu ọrọ naa ati ninu apejuwe PR. Ti iwadii naa ba tun rii iyipada kanna lẹhin ti ọrọ kan ti wa ni pipade bi o ti pari, aṣawari naa sọ asọye pe iwadii naa tun rii ipilẹṣẹ atijọ.
5. Ṣiṣe awọn ayẹwo mejeeji.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. Ṣii PR ki o ṣafikun `Closes #<issue>` si apejuwe rẹ.

[Jabọ iyipada si ero ọfẹ](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). Nigbati kikọ ọrọ ba ṣiṣẹ, aṣawari ojoojumọ yoo ṣii awọn ọran `catalog-drift` ti ẹnikẹni le mu.

---

## Àtòjọ Àyẹ̀wò Pull Request

- [ ] Àwọn ìdánwò kọjá (`npm test`)
- [ ] Àyẹ̀wò lint kọjá (`npm run lint`)
- [ ] Ìkọ́lé ṣàṣeyọrí (`npm run build`)
- [ ] Àwọn irú TypeScript ti jẹ́ àfikún fún àwọn iṣẹ́ àti àwọn interface tuntun tí ó wà fún gbogbo ènìyàn
- [ ] Kò sí àwọn àṣírí tàbí iye àfẹ́yìntì tí a kọ sínú kóòdù ní tààrà
- [ ] Àwọn ẹ̀rí ìdánimọ̀ upstream tí ó wà fún gbogbo ènìyàn ni a fi sínú rẹ̀ nípasẹ̀ `resolvePublicCred()` (wo [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md)), kì í ṣe gẹ́gẹ́ bí literal láé
- [ ] Àwọn ìdáhùn àṣìṣe ń gba `buildErrorBody()` / `sanitizeErrorMessage()` kọjá — kò sí àwọn stack trace aise nínú ara ìdáhùn (wo [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md))
- [ ] Àwọn àṣẹ shell (`exec` / `spawn`) ń fi àwọn iye runtime ránṣẹ́ nípasẹ̀ `env`, kì í ṣe nípasẹ̀ ìṣọ̀kan ọ̀rọ̀
- [ ] Gbogbo àwọn input ni a fìdí rẹ̀ múlẹ̀ pẹ̀lú àwọn schema Zod
- [ ] A ti ṣàfikún **àjákù** changelog sí abẹ́ `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` fún àwọn ìyípadà tí àwọn aṣàmúlò lè rí (wo [`changelog.d/README.md`](../../../changelog.d/README.md)) — **má ṣe** ṣàtúnṣe `CHANGELOG.md` ní tààrà; a máa ń kó àwọn àjákù jọ ní àkókò ìtújáde, wọn kì í sì í forí gbárí láàárín àwọn PR
- [ ] A ti mú àwọn ìwé àlàyé dọ́gba (bí ó bá yẹ)
- [ ] Kò sí ìkìlọ̀ CodeQL / Secret-Scanning tuntun tí a ṣí, tàbí a ti kọ ọ̀kọ̀ọ̀kan sílẹ̀ pẹ̀lú ìdáláre ìmọ̀ ẹ̀rọ tí ó tọ́ka sí ìwé `docs/security/` tó yẹ
- [ ] Àwọn route tí ń dá child process sílẹ̀ (`/api/mcp/`, `/api/cli-tools/runtime/`) ni a pín sí `isLocalOnlyPath()` nínú `src/server/authz/routeGuard.ts` — wo [Òfin Líle #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] Kò sí trailer `Co-authored-by` ti AI/bot nínú àwọn ọ̀rọ̀ commit (Òfin Líle #16) — àwọn alábàáṣiṣẹ́ ènìyàn tí a tún lo iṣẹ́ wọn ni a fún ní ìkànsí pẹ̀lú àwọn trailer boṣewa `Co-authored-by: Name <email>`

---

## Ṣíṣe Ìtújáde

A ń ṣàkóso àwọn ìtújáde nípasẹ̀ workflow `/generate-release`. Nígbà tí a bá ṣẹ̀dá GitHub Release tuntun, a máa **ṣe àtẹ̀jáde package náà sí npm láìfọwọ́ṣe** nípasẹ̀ GitHub Actions.

Fún ìmúṣiṣẹ́ lórí VPS, lo `npm run build:release` (kì í ṣe `npm run build`) — ó máa ń ṣe
àtúnkọ́ tó mọ́, kó bundle náà jọ sínú `dist/`, ó sì kọ sentinel `dist/BUILD_SHA`.
Lẹ́yìn náà, lo àwọn skill `/deploy-vps-*-cc` tí ó máa ń lo rsync láti fi `dist/` sí directory `app/` tó wà lórí ẹ̀rọ jíjìn.

---

## Gbigba Iranlọwọ

- **Faaji** : Wo [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **API Reference** : Wo [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **Awọn iwe aṣẹ aabo** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Ops awọn iwe aṣẹ** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **Awọn ọrọ** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)

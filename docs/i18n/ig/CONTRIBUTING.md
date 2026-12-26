# Contributing to OmniRoute (Igbo)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Daalụ maka mmasị gị n'ịtụnye aka! Ntuziaka a na-ekpuchi ihe niile ịchọrọ iji malite.

Maka usoro ọrụ gọọmentị maka mgbanwe ọ bụla, malite na
[Ụzọ Ọlaedo nke Ịtụnye Aka](docs/ops/CONTRIBUTION_GOLDEN_PATH.md). Ọ na-ejikọta mgbanwe ndị metụtara provider, routing,
UI/UX, i18n, CLI, database, na build/deploy na nkwekọrịta ha, ule ndị e lekwasịrị anya na ha, mkpuchi CI,
na usoro ime ka ihe kwekọọ.

---

## Ntọala mmepe

### Ihe achọrọ

- **Node.js** `>=22.22.2 <23`, ma ọ bụ `>=24.0.0 <27` ( akwadoro: 24 LTS)
- **npm** 10 +

> **Windows na Node 24:** jiri ntọhapụ 24 LTS dị ugbu a (opekata mpe 24.20.0). Mwepụta ndị mbụ nwere ike ibibi ka emechara ule gara nke ọma mgbe `--test-force-exit` mechiri usoro a. Node's [Windows libuv fix](https://github.com/nodejs/node/pull/61999) na-agwa okuku oge ojiri gaa; debe nkwuputa ule na nlele ọpụpụ onye na-agba ọsọ.

- **Git**

### Clone & Wụnye

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

Jiri ndenye ọpụpụ nwere osisi ndabere nke ya maka nrụnye. Iji dakọọ ụdị npm nke CI, jiri pin na [config/ci/toolchain.json](../../../config/ci/toolchain.json).

`setup:dev` na-akwadebe Bun akpọchiri akpọchi, na-enyocha oge ịgba ọsọ arụnyere arụnyere, mekọrịta `.env`, wee tinye nko Husky. Kwadebe OpenCode executable tupu ị na-agba ọsọ nke mwekota suite na mpaghara.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### Ngbanwe gburugburu

Gbaa `npm run env:sync` ka imepụta `.env` site na ndebiri ma ọ bụ tinye ndenye efu. Ọ na-emepụta igwe ID nnu maka gburugburu ebe ọhụrụ ma chekwaa ụkpụrụ dị adị. Ihe nkesa na-enye ihe nzuzo JWT na API na mbido mbụ.

Isi mgbanwe maka mmepe:

| Na-agbanwe agbanwe     | Nkwalite mmepe           | Nkọwa                                                                                                                 |
| ---------------------- | ------------------------ | --------------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                  | ọdụ ụgbọ mmiri sava                                                                                                   |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128` | Base URL maka ihu ihu                                                                                                 |
| `JWT_SECRET`           | (emebere na mmalite)     | JWT mbinye aka nzuzo                                                                                                  |
| `INITIAL_PASSWORD`     | _(Edobeghi)_             | Okwuntughe mbido mbụ nke nhọrọ; hapụ onye na-ahụ maka ịbanye n'ụgbọelu (token bootstrap otu oge na logs off-loopback) |
| `APP_LOG_LEVEL`        | `info`                   | Debanye ọkwa n'okwu ọnụ                                                                                               |

### Ntọala dashboard

Dashboard ahụ na-enye toggles UI maka njirimara nwekwara ike ịhazi site na mgbanwe gburugburu ebe obibi:

| Ntọala ebe       | Tụgharịa                | Nkọwa                         |
| ---------------- | ----------------------- | ----------------------------- |
| Ntọala → Di elu  | Ụdị nkwụsị              | Kwado ndekọ arịrịọ ndozi (UI) |
| Ntọala → General | Nhụta mmanya dị n'akụkụ | Show/hide sidebar             |

A na-echekwa ntọala ndị a na nchekwa data wee na-aga n'ihu n'ofe mmalite, na-ewepụ ndabara env var mgbe edobere ya.

### Na-agba ọsọ na mpaghara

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

Onye ntinye aka na-arụ ọrụ nkwado naanị: ọ naghị achịkọta nkesa kwụ ọtọ ma ọ bụ wuo akụ nkwakọ ngwaahịa nhọrọ. Jiri nrụpụta mmepụta oge niile mgbe ịchọrọ ịkwado ngwugwu mbupu.

### Mee Nhazi mmepụta

| Akwụkwọ ndekọ aha | ọdịnaya                                                                       | Esochiri |
| ----------------- | ----------------------------------------------------------------------------- | -------- |
| `src/`            | Isi mmalite ngwa (TypeScript / TSX)                                           | Ee       |
| `.build/`         | Mpụta — `next build` dị n'etiti (gtignored, `distDir = .build/next`)          | Mba      |
| `dist/`           | Ngwungwu — nwere ike ibugharị nke `assembleStandalone` gbakọtara (gitignored) | Mba      |

Pipeline wuru bụ otu ngafe:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` na-ehichapụ akwụkwọ ndekọ aha abụọ ahụ na mbụ wee dee `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) dị ka onye na-ebuga izi ezi sentinel.

`npm run build:contributor` na-eji profaịlụ nrụpụta naanị azụ azụ. Ọ na-egbochi faịlụ UI dashboard nwa oge ka ọ na-ewu ụlọ, na-edobe ndị na-ahụ maka ụzọ API, ma weghachi faịlụ mbụ mgbe arụchara ya. Jiri `npm run build` maka mgbanwe na-emetụta dashboard UI ma ọ bụ maka nkwado ntọhapụ zuru oke; profaịlụ onye nkwado abụghị nnọchi maka nrụpụta ntọhapụ.

> **VPS ndetu:** ndekọ ihe onyonyo dịpụrụ adịpụ `/usr/lib/node_modules/omniroute/app/` agbanwebeghị. Nkà na-ebunye rsync ọdịnaya nke `dist/` n'ime ya. Naanị ụzọ mmepụta in-repo wulitere (`app/` → `dist/`).

URLs mbụ:

- **Dashboard** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Usoro Ọrụ Git

> ⚠️ **EMELA commit ozugbo na `main`.** Jiri feature branches mgbe niile.
>
> **PR base:** tụnye aka na branch `release/vX.Y.Z` nke na-arụ ọrụ ugbu a (ọ bụghị `main`). Lee
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) maka usoro
> release-kwa-branch + tag-mgbe-a-na-ebupu.

```bash
# Mepụta branch site na nsọtụ release na-arụ ọrụ ugbu a (ọmụmaatụ: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... mee mgbanwe ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# Mepee Pull Request nke base = release/v3.8.49
```

### Ịkpọ Branch Aha

| Prefix      | Ebumnuche                 |
| ----------- | ------------------------- |
| `feat/`     | Njirimara ọhụrụ           |
| `fix/`      | Ndozi bug                 |
| `refactor/` | Ịhazigharị koodu          |
| `docs/`     | Mgbanwe akwụkwọ nkọwa     |
| `test/`     | Mgbakwunye/ndozi ule      |
| `chore/`    | Ngwaọrụ, CI, dependencies |

### Ozi Commit

Soro [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add circuit breaker for provider calls
fix: resolve JWT secret validation edge case
docs: update SECURITY.md with PII protection
test: add observability unit tests
refactor(db): consolidate rate limit tables
```

Scopes (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## Nnwale ịgba ọsọ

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

ndetu mkpuchi:

- `npm run test:coverage` na-ekpochapụ `coverage/` tupu ịgba ọsọ `c8`. Ọ na-atụ mkpuchi isi iyi maka ụlọ nyocha nke isi, ewepu `tests/**`, yana gụnye `open-sse/**`.
- Ọkọlọtọ `--check-coverage` ya na-amanye 60% statements/lines/functions/branches. Nke ahụ bụ ala zuru oke nke Iwu siri ike 9 na [`AGENTS.md`](../../../AGENTS.md), ọ bụghị mmanya na-ekpebi arịrịọ ịdọrọ.
- Ogwe mgbochi bụ mkpuchi mkpuchi: metrik `coverage.*` na [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json), nke CI kpere** Mkpuchi** lelee. Gụọ ụkpụrụ dị ugbu a site na faịlụ ahụ, ọ bụghị site na doc: ntọhapụ na-eji `npm run quality:ratchet -- --update` mee ka ha sie ike. Ọsọ na-agafe n'ala 60% ka nwere ike ịdaba na oke.
- Na igwe mmepe a na-ahụkarị, monolithic `npm run test:coverage` nwere ike ọ gaghị emecha. Ụlọ niile ahụ na-ede iri iri gigabytes nke raw V8 mkpuchi, na `c8` na-apịaji ya niile na njedebe nke ọsọ ahụ. CI anaghị agba ya otu ahụ. Shard nke ọ bụla na-apịaji mkpuchi nke ya, na ọrụ mkpuchi na-ejikọta nsonaazụ shard n'ime otu akụkọ ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), ngalaba "Unit mkpuchi: merged per shard" na "Ratchet mkpuchi na-agba ọsọ na `test-coverage`").
- Iji gụọ nsonaazụ na-ekpebi arịrịọ ndọpụta, mepee ya** Mkpuchi** lelee. Nchịkọta ọrụ na-ebu akụkọ mkpuchi na nsonaazụ ratchet, na ihe `coverage-report` na-ejide `coverage-summary.json` na `coverage-report.md`. A na-arụ ọrụ ahụ naanị mgbe akụkụ ọ bụla na-agba ọsọ ma gafere. Na arịrịọ dọkpụrụ, na arịrịọ ịdọrọ, CI na-ekewa dị ka enweghị mgbanwe koodu, ma ọ bụ mgbe shard na-acha uhie uhie gachara,** Mkpuchi** na-egosi dị ka amafere, na-enweghị nchịkọta ma ọ bụ artifact. Na arịrịọ ịdọrọ na-abụghị nke nke gbanwere koodu wee meghee ya site na ngalaba nke ebe nchekwa a, nke**PR Coverage Comment** ọrụ na-ebipụta akụkọ ahụ dị ka nkwupụta. Mgbe mkpuchi anaghị agba ọsọ, nkwupụta ahụ na-ekwu na ihe mkpuchi ahụ adịghị.
- Ọ bụrụ na PR gbanwere koodu mmepụta na `src/`, `open-sse/`, `electron/`, ma ọ bụ `bin/`, ọ ga-agbakwunye ma ọ bụ melite ule akpaghị aka n'otu PR
- `npm run coverage:report` na-ebipụta akụkọ faịlụ-site-faịlụ zuru ezu site na usoro mkpuchi kachasị ọhụrụ
- `npm run test:coverage:legacy` na-echekwa metric ochie maka ntụnyere akụkọ ihe mere eme
- Hụ `docs/ops/COVERAGE_PLAN.md` maka maapụ nkwalite mkpuchi agbaziri agbaziri

### Mkpa chọrọ ịdọrọ

Tupu imepe PR, jiri [enyemaka Ọlaedo Path](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) iji mee akaghị anya maka ihe ị gbanwere. Ụlọ ọrụ zuru ezu (sharded na CI, lee [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ), Vitest, mkpuchi mkpuchi na ratchet (lee "Ihe mkpuchi mkpuchi" n'elu), na mmepụta mmepụta bụ ọrụ CI na- — ọsọ ha na mpaghara na-agbakwụnye ọ dịghị ihe mgbaàmà PR checks agaghị enye gị, na na obere ígwè ọrụ ọ nwere ike saturate onye ọbịa (#8084):

- Gbaa faịlụ ule na-ekpuchi mgbanwe gị: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- Gbaa `npm run lint`
- Tinye ma ọ bụ melite ule akpaghị aka n'otu PR mgbe ọ bụla koodu mmepụta agbanwe
- Na faịlụ `node:test`, tinye `await` ọ bụla dị elu (dị ka `await import(...)`) tupu `test()` / `describe()` mbụ: n'okpuru `--test-force-exit`, ule edebanyere mgbe ọ pụghị ịgba ọsọ (#18045; nke `npm run check:test-tla-order` kwadoro)
- Tinye faịlụ ule gbanwere ma ọ bụ gbakwunyere na nkọwa PR mgbe koodu mmepụta gbanwere
- Lelee nsonaazụ SonarQube na PR mgbe ahaziri nzuzo ọrụ na CI

Ọkwa ule ugbu a:** 122 unit ule faịlụ** mkpuchi:

- Ndị ntụgharị na ntụgharị usoro ihe
- Mmachi ọnụego, ihe mgbaji sekit, na nkwụghachi
- cache semantic, idempotency, nleba anya ọganihu
- Ọrụ nchekwa data na schema (modul 21 DB )
- OAuth na-asọ na nyocha
- nkwado njedebe API (Zod v4)
- ngwaọrụ ihe nkesa MCP na mmanye oke
- Sistemụ nchekwa na nka

---

## Ụdị Koodu

- **ESLint** — Gbaa `npm run lint` tupu ime commit
- **Prettier** — A na-ahazi ya na-akpaghị aka site na `lint-staged` mgbe a na-eme commit (oghere 2, semicolon, akara nhota abụọ, obosara mkpụrụedemede 100, es5 trailing commas)
- **TypeScript** — Koodu niile dị na `src/` na-eji `.ts`/`.tsx`; `open-sse/` na-eji `.ts`/`.js`; jiri TSDoc (`@param`, `@returns`, `@throws`) dee dokumenteshọn
- **Enweghị `eval()`** — ESLint na-amanye `no-eval`, `no-implied-eval`, `no-new-func`
- **Nnyocha Zod** — Jiri schema Zod v4 maka nnyocha input API niile
- **Ịkpọ aha**: Faịlụ = camelCase/kebab-case, components = PascalCase, constants = UPPER_SNAKE

### Ijikwa njehie / blọk catch efu

Ahapụla `catch` na-enweghị nkọwa. Kewaa ya n’otu n’ime ngalaba abụọ ndị a (nke a na-eme ka
iwu siri ike ahụ “ekwela ka e loo njehie na nzuzo n’ime iyi SSE” bụrụ usoro a na-eme):

- **Nke e bu n’obi (nhichapụ/telemetry anyị nke best-effort)** — a na-atụ anya ọdịda ebe a,
  ọ dịghịkwa nsogbu ọ na-akpata; tinye nkọwa otu ahịrị maka ihe kpatara ya, etinyela logging
  (logging na request ọ bụla bụ mkpọtụ usoro a na-ezere).

  ```ts
  } catch {} // a na-atụ anya imechi controller emechirila mgbe client kwụsịrị njikọ
  ```

- **Kwesịrị idekọ na log (koodu mpụga/nke onye kpọrọ nyere, ma ọ bụ mgbe ilo njehie ahụ gbanwere usoro njikwa)** — hapụ
  catch ahụ (ekwela ka ọ mebie iyi ahụ), mana wepụta `console.debug`/`warn` nwere nkọwa ka e nwee
  ike ịchọpụta ọdịda ahụ.

  ```ts
  } catch (e) {
    console.debug("[STREAM] onFailure callback error:", e);
  }
  ```

Lee `open-sse/utils/stream.ts` na `open-sse/utils/streamHandler.ts` maka ihe atụ etinyegoro n’ọrụ.

---

## Ọdịdị Project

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

## Ịtinye Provider Ọhụrụ

### Nzọụkwụ 1: Debanye Constants nke Provider Aha

Tinye na `src/shared/constants/providers.ts` — Zod na-enyocha ya mgbe module na-ebido.

### Nzọụkwụ 2: Tinye Executor (ọ bụrụ na achọrọ mgbagha pụrụ iche)

Mepụta executor na `open-sse/executors/your-provider.ts` nke na-agbatị base executor.

### Nzọụkwụ 3: Tinye Translator (ọ bụrụ na usoro ahụ abụghị nke OpenAI)

Mepụta request/response translators na `open-sse/translator/`.

### Nzọụkwụ 4: Tinye Nhazi OAuth (ọ bụrụ na ọ dabere na OAuth)

Tinye credentials OAuth na `src/lib/oauth/constants/oauth.ts` na service na `src/lib/oauth/services/`.

Ọ bụrụ na upstream provider na-ekesa OAuth client_id/secret ọhaneze ma ọ bụ Firebase Web API key n'ime CLI / browser bundle ọhaneze ya, **etinyela** ya dịka string literal. Jiri `resolvePublicCred()` sitere na `open-sse/utils/publicCreds.ts` ma tinye masked byte entry na `EMBEDDED_DEFAULTS`. Edekọrọ usoro zuru ezu a ga-agbasorịrị na [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md).

N'ime handlers/executors, ozi njehie ndị na-erute client ga-esirịrị na `buildErrorBody()` / `sanitizeErrorMessage()` sitere na `open-sse/utils/error.ts` gafee — etinyela raw `err.stack` ma ọ bụ `err.message` n'ime body nke Response. Lee [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md).

### Nzọụkwụ 5: Debanye Models

Tinye nkọwa model na `open-sse/config/providerRegistry.ts`.

### Nzọụkwụ 6: Tinye Tests

Dee unit tests na `tests/unit/` nke ga-ekpuchi ma ọ dịkarịa ala:

- Ndebanye provider
- Ntugharị request/response
- Nlekọta njehie

---

## Dezie atụmatụ efu n'ime nkeji iri

1. Mepee ibe ọrụ nke onye na-eweta ya. Detuo ahịrịokwu ma ọ bụ ubi JSON nke na-egosi mgbanwe.
2. Chọta ahịrị na `open-sse/config/freeModelCatalog.data.ts`. Melite `monthlyTokens`, `freeType`, ma ọ bụ IDs dị ka achọrọ. Melite nkọwa `// evidence:` site na URL, deeti na nhota okwu. Tọọ `FREE_CATALOG_CURATED_AT` na ụbọchị ị nyochara isi mmalite.
3. Maka ahịrị ka na-enye ohere n'efu, jiri onye na-eweta ihe emelitere na ụdị IDs na isi mmalite URL rụọ ọrụ enyemaka.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   Tinye JSON na `evidence` n'usoro na `config/quality/free-catalog-evidence.json`, dochie ntinye ọ bụla maka ahịrị ahụ. Wejuo `TODO` ọ bụla na mpaghara isi mmalite ma ọ bụrụ na achọrọ ya, nchịkọta, oke, yana aha gị ma ọ bụ GitHub gị. Wepu igodo ochie na `debt` ma ọ dị. Wepu ndekọ ochie maka IDs ụdị ewepụrụ, kpọgharịrị aha ma ọ bụ akara `discontinued`.

4. N'otu PR ahụ, melite nyocha onye na-eweta ya na `scripts/quality/catalog-drift/manifest.json`. Melite akpaokwu a na-atụ anya ya ma ọ bụ nkwuputa JSON, `excerpt.sha256_16`, na `backs` dịka ọdabara. Tinye nyocha ma ọ bụrụ na onye na-eweta ya enweghị nke ọ bụla. Jiri GET ọha gaa na ibe ma ọ bụ API na ngalaba nke onye na-eweta ya. Ọ bụrụ na isi mmalite nke taa megidere katalọgụ na ndozi ahụ ga-echere, agbanwela `backs` iji zoo ya. Kwuo ya na okwu na nkọwa PR. Ọ bụrụ na nyocha ahụ ka na-achọpụta otu mgbanwe ahụ ka emechiri okwu ka emechara, onye nchọpụta ahụ kwuru na nyocha ahụ ka na-ahụ ntọala ochie.
5. Gbaa nyocha abụọ ahụ.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. Mepee PR wee tinye `Closes #<issue>` na nkọwa ya.

[Kwuo mgbanwe na atụmatụ efu](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). Mgbe agbanyere mbipụta mbipụta, ihe nchọpụta kwa ụbọchị na-emepe okwu `catalog-drift` nke onye ọ bụla nwere ike iburu.

---

## Ndepụta Nlele Pull Request

- [ ] Nnwale gafere (`npm test`)
- [ ] Linting gafere (`npm run lint`)
- [ ] Nrụpụta gara nke ọma (`npm run build`)
- [ ] Agbakwunyere ụdị TypeScript maka ọrụ na interface ọhụụ ndị ọha na-eji
- [ ] Enweghị ihe nzuzo ma ọ bụ fallback values e dere kpọmkwem n'ime koodu
- [ ] E tinyere credentials ọha nke upstream site na `resolvePublicCred()` (lee [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md)), ọ bụghị dị ka literals
- [ ] Nzaghachi njehie na-agafe na `buildErrorBody()` / `sanitizeErrorMessage()` — enweghị raw stack traces n'ime response bodies (lee [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md))
- [ ] Iwu shell (`exec` / `spawn`) na-ebufe runtime values site na `env`, ọ bụghị site na string interpolation
- [ ] E jiri Zod schemas nyochaa inputs niile
- [ ] Agbakwunyere **fragment** nke changelog n'okpuru `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` maka mgbanwe ndị ọrụ ga-ahụ (lee [`changelog.d/README.md`](../../../changelog.d/README.md)) — **edezila** `CHANGELOG.md` ozugbo; a na-achịkọta fragments n'oge release, ha anaghịkwa enwe esemokwu n'etiti PR dị iche iche
- [ ] Emelitere documentation (ma ọ bụrụ na ọ dị mkpa)
- [ ] Enweghị alerts ọhụrụ nke CodeQL / Secret-Scanning e mepere, ma ọ bụ a kagburu nke ọ bụla site na technical justification nke na-arụtụ aka na doc kwesịrị ekwesị dị na `docs/security/`
- [ ] E kọwara routes ndị na-amalite child processes (`/api/mcp/`, `/api/cli-tools/runtime/`) dị ka `isLocalOnlyPath()` n'ime `src/server/authz/routeGuard.ts` — lee [Iwu Siri Ike #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] Enweghị trailers AI/bot `Co-authored-by` n'ime commit messages (Iwu Siri Ike #16) — a na-enye ndị mmadụ rụkọrọ ọrụ, ndị e ji ọrụ ha mee ihe ọzọ, otuto site na trailers ọkọlọtọ `Co-authored-by: Name <email>`

---

## Ịwepụta Mwepụta

A na-ejikwa mwepụta site na workflow `/generate-release`. Mgbe e mepụtara GitHub Release ọhụrụ, a na-ebipụta ngwugwu ahụ **na-akpaghị aka na npm** site na GitHub Actions.

Maka deployment VPS, jiri `npm run build:release` (ọ bụghị `npm run build`) — ọ na-eme nrụgharị dị ọcha,
na-achịkọta bundle ahụ n'ime `dist/`, ma na-ede sentinel `dist/BUILD_SHA`.
Mgbe ahụ, jiri skills `/deploy-vps-*-cc` ndị na-eji rsync ebuga `dist/` na directory `app/` dị na remote.

---

## Inweta Enyemaka

- **Nhazi** : Lee [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **API** : hụ [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **akwụkwọ nchekwa** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Ops doc** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **Okwu** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)

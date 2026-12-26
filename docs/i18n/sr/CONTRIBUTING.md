# Contributing to OmniRoute (Српски)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Hvala vam na interesovanju za doprinos! Ovaj vodič obuhvata sve što je potrebno da počnete.

Za zvanični tok rada po pojedinačnoj izmeni, počnite od
[Contribution Golden Path](docs/ops/CONTRIBUTION_GOLDEN_PATH.md). Ovaj dokument mapira izmene provajdera, rutiranja,
UI/UX-a, i18n-a, CLI-ja, baze podataka i build/deploy izmena na njihove ugovore, fokusirane testove, pokrivenost CI-jem
i korake usaglašavanja.

---

## Девелопмент Сетуп

### Предуслови

- **Node.js** `>=22.22.2 <23` или `>=24.0.0 <27` (препоручено: 24 LTS)
- **нпм** 10 +

> **Windows са чвором 24:** користите актуелно издање закрпе 24 LTS (најмање 24.20.0). Ранија издања се могу прекинути након успешних тестова када `--test-force-exit` затвори процес. Нодеов [Windows либув поправак](https://github.com/nodejs/node/pull/61999) адресира ово рушење током извршавања; нека тестне тврдње и излазне провере покретача буду омогућене.

- **Гит**

### Клонирај и инсталирај

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

Користите цхецкоут са сопственим стаблом зависности за инсталацију. Да бисте ускладили CI-ову нпм верзију, користите пин у [config/ci/toolchain.json](../../../config/ci/toolchain.json).

`setup:dev` припрема закључани Bun извршни фајл, проверава инсталирана изворна времена извођења, синхронизује `.env` и инсталира Хуски куке. Припремите OpenCode извршну датотеку пре локалног покретања интеграционог пакета.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### Променљиве окружења

Покрените `npm run env:sync` да креирате `.env` из шаблона или додате уносе који недостају. Генерише машинску ID сол за ново окружење и чува постојеће вредности. Сервер обезбеђује тајне кључа JWT и API при првом покретању.

Кључне варијабле за развој:

| Променљива             | Девелопмент Дефаулт        | Опис                                                                                                                                                |
| ---------------------- | -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                    | Порт сервера                                                                                                                                        |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128`   | База URL за фронтенд                                                                                                                                |
| `JWT_SECRET`           | (генерисано при покретању) | тајна потписивања JWT                                                                                                                               |
| `INITIAL_PASSWORD`     | _(неподешено)_             | Опциона лозинка за прво покретање; оставите неподешеним за чаробњака за укључивање (једнократни токен за покретање у евиденцији без повратне петље) |
| `APP_LOG_LEVEL`        | `info`                     | Ниво опширности дневника                                                                                                                            |

### Подешавања контролне табле

Контролна табла пружа UI прекидаче за функције које се такође могу конфигурисати преко променљивих окружења:

| Подешавање локације   | Пребаци                    | Опис                                                 |
| --------------------- | -------------------------- | ---------------------------------------------------- |
| Подешавања → Адванцед | Режим за отклањање грешака | Омогући евиденцију захтева за отклањање грешака (UI) |
| Подешавања → Генерал  | Видљивост бочне траке      | Show/hide секције бочне траке                        |

Ова подешавања се чувају у бази података и трају током поновних покретања, замењујући подразумеване вредности енв вар када су подешене.

### Трчање локално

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

Цонтрибутор буилд врши проверу ваљаности само за компајлирање: не саставља самосталну дистрибуцију нити прави опционе изворне материјале за паковање. Користите редовну производњу када треба да потврдите пакет који се може испоручити.

### Израдите излазни изглед

| Именик    | Садржај                                                                        | Трацкед |
| --------- | ------------------------------------------------------------------------------ | ------- |
| `src/`    | Извор апликације (TypeScript / TSX)                                            | Да      |
| `.build/` | Интермедијари — `next build` излаз (гитигноред, `distDir = .build/next`)       | бр      |
| `dist/`   | Пакет — који може да се испоручи, саставио `assembleStandalone` (гитигнорисан) | бр      |

Цјевовод изградње је један пролаз:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` додатно чисти оба директоријума и уписује `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) као стражар интегритета имплементације.

`npm run build:contributor` користи профил изградње само за позадину. Привремено затвара UI датотеке на контролној табли током изградње, чува руковаоце рута API и враћа оригиналне датотеке након изградње. Користите `npm run build` за промене које утичу на UI контролну таблу или за потпуну валидацију издања; профил сарадника није замена за верзију издања.

> **белешка о примени VPS :** удаљени директоријум слика `/usr/lib/node_modules/omniroute/app/` је непромењен. Вештине постављања рсинц садржај `dist/` у њега. Померена је само излазна путања изградње у репо-у (`app/` → `dist/`).

Подразумевано URLs:

- **Дасхбоард** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Git radni tok

> ⚠️ **NIKADA ne commit-ujte direktno na `main`.** Uvek koristite feature grane.
>
> **PR baza:** cilj je aktivna `release/vX.Y.Z` grana (ne `main`). Pogledajte
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) za
> release-per-branch + tag-at-ship model.

```bash
# Napravite granu od aktivnog release tip-a (primer: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... napravite izmene ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# Otvorite Pull Request sa base = release/v3.8.49
```

### Imenovanje grana

| Prefiks     | Namena                     |
| ----------- | -------------------------- |
| `feat/`     | Nove funkcionalnosti       |
| `fix/`      | Ispravke grešaka           |
| `refactor/` | Restrukturiranje koda      |
| `docs/`     | Izmene dokumentacije       |
| `test/`     | Dodavanje/ispravke testova |
| `chore/`    | Alati, CI, zavisnosti      |

### Poruke commit-a

Pratite [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add circuit breaker for provider calls
fix: resolve JWT secret validation edge case
docs: update SECURITY.md with PII protection
test: add observability unit tests
refactor(db): consolidate rate limit tables
```

Obim (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## Руннинг Тестс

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

Напомене о покривености:

- `npm run test:coverage` брише `coverage/` пре покретања `c8`. Мери покривеност извора за главни тестни пакет јединице, искључује `tests/**` и укључује `open-sse/**`.
- Његове `--check-coverage` заставице примењују 60% statements/lines/functions/branches. То је апсолутни доњи ниво тврдог правила 9 у [`AGENTS.md`](../../../AGENTS.md), а не трака која одлучује о захтеву за повлачење.
- Блокирајућа трака је мерач покривености: `coverage.*` метрика у [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json), оцењена према CI** Покривеност** проверити. Прочитајте тренутне вредности из те датотеке, а не из документа: издање их пооштрава помоћу `npm run quality:ratchet -- --update`. Вожња која пређе 60% пода још увек може да поквари чегртаљку.
- На типичној развојној машини монолитни `npm run test:coverage` можда неће завршити. Цео пакет пише десетине гигабајта сирове покривености В8, а `c8` све то преклапа на крају покретања. CI га не покреће на тај начин. Свака деоница јединице савија сопствену покривеност, а посао покривености комбинује резултате шарда у један извештај ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), одељци „Покривеност јединице: спојено по шарду“ и „Развој покривености ради у `test-coverage`“).
- Да бисте прочитали резултат који одлучује о захтеву за повлачење, отворите га** Покривеност** проверити. Резиме посла носи извештај о покривености и резултат забрављивања, а `coverage-report` артефакт садржи `coverage-summary.json` и `coverage-report.md`. Посао се покреће само када се сваки део јединице покрене и прође. На захтеву за повлачење нацрта, на захтеву за повлачење, CI се класификује као да нема промена кода, или после црвене фракције,** Покривеност** приказује као прескочено, без резимеа или артефакта. На захтев за повлачење без нацрта који мења код и отворен је из гране овог спремишта, тхе**PR Цовераге Цоммент** посао објављује извештај као коментар. Када се покривеност није покренула, тај коментар каже да артефакт покривености није био доступан.
- Ако PR промени производни код у `src/`, `open-sse/`, `electron/` или `bin/`, мора додати или ажурирати аутоматизоване тестове у истом PR
- `npm run coverage:report` штампа детаљан извештај фајл по фајл из последњег покретања покривености
- `npm run test:coverage:legacy` чува старију метрику за историјско поређење
- Погледајте `docs/ops/COVERAGE_PLAN.md` за мапу пута побољшања покривености у фазама

### Захтеви за захтев за повлачењем

Пре него што отворите PR, користите [Златну путању доприноса](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) да покренете фокусирану петљу за оно што сте променили. Комплетан пакет јединица (исјечен у CI, види [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ), Vitest, доњи део покривености и ратцхет (погледајте „Напомене о покривености“ изнад), и производна верзија су одговорност CI-а — њихово локално покретање не додаје никакав сигнал који вам PR провере већ неће дати, а на мањим машинама може да засити хост: (#8084):

- Покрените тест датотеке које покривају вашу промену: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- Рун `npm run lint`
- Укључите или ажурирајте аутоматизоване тестове у истом PR у кад год се производни код промени
- У `node:test` датотекама, ставите сваки `await` највишег нивоа (као што је `await import(...)`) пре првог `test()` / `describe()`: под `--test-force-exit`, тестови регистровани након тога никада се не могу тихо покренути (#18045; спроводи `npm run check:test-tla-order`)
- Укључите измењене или додате тест датотеке у опис PR када се производни код промени
- Проверите SonarQube резултат на PR када су тајне пројекта конфигурисане у CI

Тренутни статус теста:** 122 датотеке теста јединице** покрива:

- Провајдер преводиоци и конверзија формата
- Ограничавање брзине, прекидач и отпорност
- Семантичка кеш меморија, идемпотенција, праћење напретка
- Операције и шема базе података (21 DB модул)
- OAuth токови и аутентификација
- API провјера крајње тачке (Zod в4)
- MCP серверски алати и примена обима
- Системи памћења и вештина

---

## Стил кода

- **ESLint** — Покрените `npm run lint` пре комитовања
- **Prettier** — Аутоматско форматирање преко `lint-staged` приликом комита (2 размака, тачка-запета, дупли наводници, ширина од 100 карактера, es5 зарези на крају)
- **TypeScript** — Сав `src/` код користи `.ts`/`.tsx`; `open-sse/` користи `.ts`/`.js`; документовати уз TSDoc (`@param`, `@returns`, `@throws`)
- **Без `eval()`** — ESLint примењује `no-eval`, `no-implied-eval`, `no-new-func`
- **Zod валидација** — Користити Zod v4 шеме за сву валидацију API уноса
- **Именовање**: Фајлови = camelCase/kebab-case, компоненте = PascalCase, константе = UPPER_SNAKE

### Обрада грешака / празни catch блокови

Никада не остављајте `catch` необјашњен. Класифицирајте га у једну од две категорије (операционализује
строго правило "никада не гутати грешке ћутке у SSE токовима"):

- **Намерно (наше сопствено чишћење/телеметрија по принципу најбољег покушаја)** — грешка овде је очекивана и
  безопасна; додајте једноредни коментар са образложењем, без логовања (логовање на сваком захтеву представља
  шум који ова конвенција избегава).

  ```ts
  } catch {} // затварање већ затвореног controller-а након прекида везе клијента је очекивано
  ```

- **Треба логовати (спољашњи код, или код испоручен од позивача, или гутање мења ток контроле)** — задржите
  catch (никада не дозволите да прекине ток), али емитујте контекстуалну `console.debug`/`warn` поруку тако да
  грешка буде уочљива.

  ```ts
  } catch (e) {
    console.debug("[STREAM] onFailure callback error:", e);
  }
  ```

Погледајте `open-sse/utils/stream.ts` и `open-sse/utils/streamHandler.ts` за примењене примере.

---

## Структура пројекта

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

## Додавање новог провајдера

### Корак 1: Регистрација константи провајдера

Додајте у `src/shared/constants/providers.ts` — валидира се Zod-ом при учитавању модула.

### Корак 2: Додавање извршитеља (executor) (ако је потребна прилагођена логика)

Направите извршитеља у `open-sse/executors/your-provider.ts` који проширује основни (base) извршитељ.

### Корак 3: Додавање преводиоца (translator) (ако формат није OpenAI)

Направите преводиоце захтева/одговора у `open-sse/translator/`.

### Корак 4: Додавање OAuth конфигурације (ако се заснива на OAuth-у)

Додајте OAuth креденцијале у `src/lib/oauth/constants/oauth.ts` и сервис у `src/lib/oauth/services/`.

Ако upstream провајдер дистрибуира јавни OAuth client_id/secret или Firebase Web API кључ унутар свог јавног CLI / browser пакета, **немојте** га уграђивати као стринг литерал. Користите `resolvePublicCred()` из `open-sse/utils/publicCreds.ts` и додајте маскирани byte запис у `EMBEDDED_DEFAULTS`. Комплетан обавезан ток рада документован је у [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md).

Унутар handler-а/executor-а, поруке о грешкама које стижу до клијента морају пролазити кроз `buildErrorBody()` / `sanitizeErrorMessage()` из `open-sse/utils/error.ts` — никада не стављајте сирове `err.stack` или `err.message` у тело Response-а. Погледајте [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md).

### Корак 5: Регистрација модела

Додајте дефиниције модела у `open-sse/config/providerRegistry.ts`.

### Корак 6: Додавање тестова

Напишите унит тестове у `tests/unit/` који покривају минимално:

- Регистрацију провајдера
- Превод захтева/одговора
- Обраду грешака

---

## Поправите бесплатни план за 10 минута

1. Отворите званичну страницу провајдера. Копирајте реченицу или JSON поље које показује промену.
2. Пронађите ред у `open-sse/config/freeModelCatalog.data.ts`. Ажурирајте `monthlyTokens`, `freeType` или IDs по потреби. Ажурирајте коментар `// evidence:` са URL, датумом и цитатом. Подесите `FREE_CATALOG_CURATED_AT` на датум када сте проверили извор.
3. За ред који и даље даје слободан приступ, покрените помоћник са ажурираним провајдером и моделом IDs и званичним извором URL.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   Додајте JSON у `evidence` низ у `config/quality/free-catalog-evidence.json`, замењујући било који унос за тај ред. Попуните сваки `TODO` изворним изводом ако се то тражи, резимеом, ограничењима и вашим именом или GitHub ручком. Уклоните стари кључ реда из `debt` ако постоји. Уклоните застареле записе за модел IDs који су уклоњени, преименовани или означени `discontinued`.

4. У истом PR, ажурирајте сонду провајдера у `scripts/quality/catalog-drift/manifest.json`. Ажурирајте очекивану фразу или JSON тврдњу, `excerpt.sha256_16` и `backs` према потреби. Додајте сонду ако је провајдер нема. Користите јавни GET на страници или API на сопственом домену провајдера. Ако је данашњи извор у супротности са каталогом и поправка мора да сачека, немојте мењати `backs` да бисте је сакрили. Реците то у издању и у опису PR. Ако сонда и даље детектује исту промену након што је проблем затворен као завршен, детектор коментарише да сонда и даље види стару основну линију.
5. Извршите обе провере.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. Отворите PR и додајте `Closes #<issue>` у његов опис.

[Пријавите промену бесплатног плана](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). Када је писање проблема омогућено, дневни детектор отвара `catalog-drift` проблеме које свако може да открије.

---

## Контролна листа за Pull Request

- [ ] Тестови пролазе (`npm test`)
- [ ] Провера lint правила пролази (`npm run lint`)
- [ ] Изградња је успешна (`npm run build`)
- [ ] Додати су TypeScript типови за нове јавне функције и интерфејсе
- [ ] Нема хардкодованих тајни или резервних вредности
- [ ] Јавни приступни подаци узводног система уграђени су помоћу `resolvePublicCred()` (погледајте [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md)), никада као литерали
- [ ] Одговори са грешкама пролазе кроз `buildErrorBody()` / `sanitizeErrorMessage()` — нема необрађених stack trace-ова у телима одговора (погледајте [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md))
- [ ] Команде љуске (`exec` / `spawn`) прослеђују вредности током извршавања преко `env`, а не путем интерполације стрингова
- [ ] Сви улази су валидирани помоћу Zod шема
- [ ] Додат је **фрагмент** евиденције измена у `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` за измене видљиве корисницима (погледајте [`changelog.d/README.md`](../../../changelog.d/README.md)) — немојте директно уређивати `CHANGELOG.md`; фрагменти се обједињују приликом издавања и никада не изазивају конфликте између PR-ова
- [ ] Документација је ажурирана (ако је применљиво)
- [ ] Нису отворена нова CodeQL упозорења нити упозорења Secret-Scanning-а, или је свако одбачено уз техничко образложење које упућује на релевантни документ у `docs/security/`
- [ ] Руте које покрећу подређене процесе (`/api/mcp/`, `/api/cli-tools/runtime/`) класификоване су као `isLocalOnlyPath()` у `src/server/authz/routeGuard.ts` — погледајте [Строго правило #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] Нема AI/bot `Co-authored-by` завршних редова у порукама commit-а (Строго правило #16) — људски сарадници чији је рад поново употребљен наводе се помоћу стандардних `Co-authored-by: Name <email>` завршних редова

---

## Издавање

Издања се управљају путем `/generate-release` радног тока. Када се направи ново GitHub Release издање, пакет се **аутоматски објављује на npm** путем GitHub Actions.

За VPS деплојеве, користите `npm run build:release` (не `npm run build`) — он изводи чисту
поновну изградњу, склапа пакет у `dist/`, и уписује `dist/BUILD_SHA` сентинел.
Затим користите `/deploy-vps-*-cc` вештине које rsync-ују `dist/` у удаљени `app/` директоријум.

---

## Добивање помоћи

- **Архитектура** : Види [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **API Референце** : Види [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **Сигурносни документи** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Опс доцс** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **Проблеми** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)

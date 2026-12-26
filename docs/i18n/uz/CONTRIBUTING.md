# Contributing to OmniRoute (Oʻzbekcha)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Hissa qoʻshishga qiziqish bildirganingiz uchun rahmat! Ushbu qoʻllanma ishni boshlash uchun kerak boʻladigan barcha maʼlumotlarni qamrab oladi.

Har bir oʻzgarish uchun rasmiy ish jarayonini
[Hissa qoʻshishning asosiy yoʻli](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) bilan boshlang. Unda provayder, marshrutlash,
UI/UX, i18n, CLI, maʼlumotlar bazasi hamda build/deploy oʻzgarishlari ularning shartnomalari, yoʻnaltirilgan testlari, CI
qamrovi va muvofiqlashtirish bosqichlari bilan bogʻlangan.

---

## Rivojlanishni sozlash

### Old shartlar

- **Node.js** `>=22.22.2 <23` yoki `>=24.0.0 <27` (tavsiya etiladi: 24 LTS)
- **npm** 10 +

> **24-tugun bilan Windows :** joriy 24 LTS yamoq versiyasidan foydalaning (kamida 24.20.0). `--test-force-exit` jarayonni yopib qo'yganda, muvaffaqiyatli sinovlardan so'ng oldingi versiyalar to'xtatilishi mumkin. Tugunning [Windows libuv tuzatishi](https://github.com/nodejs/node/pull/61999) ushbu ish vaqtining ishdan chiqishini hal qiladi; sinov tasdiqlarini va yuguruvchining chiqish tekshiruvlarini yoqilgan holda saqlang.

- **Git**

### Klonlash va o'rnatish

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

O'rnatish uchun o'z qaramlik daraxti bilan kassadan foydalaning. CI ning npm versiyasiga mos kelish uchun [config/ci/toolchain.json](../../../config/ci/toolchain.json) dagi pindan foydalaning.

`setup:dev` qulflangan Bun bajariladigan faylni tayyorlaydi, o'rnatilgan mahalliy ish vaqtlarini tekshiradi, `.env` sinxronlashtiradi va Husky ilgaklarini o'rnatadi. Integratsiya to'plamini mahalliy sifatida ishga tushirishdan oldin OpenCode bajariladigan faylni tayyorlang.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### Atrof-muhit o'zgaruvchilari

Shablondan `.env` yaratish yoki etishmayotgan yozuvlarni qo'shish uchun `npm run env:sync` ishga tushiring. U yangi muhit uchun mashina ID tuzini ishlab chiqaradi va mavjud qiymatlarni saqlaydi. Server birinchi ishga tushirishda JWT va API kalit sirlarini taqdim etadi.

Rivojlanish uchun asosiy o'zgaruvchilar:

| O'zgaruvchan           | Rivojlanish standarti    | Tavsif                                                                                                                                                     |
| ---------------------- | ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                  | Server porti                                                                                                                                               |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128` | Frontend uchun URL bazasi                                                                                                                                  |
| `JWT_SECRET`           | (boshlashda yaratilgan)  | JWT imzolash siri                                                                                                                                          |
| `INITIAL_PASSWORD`     | _(o'rnatilmagan)_        | Ixtiyoriy birinchi yuklash paroli; ishga tushirish ustasi uchun sozlanmagan holda qoldiring (loopbackdan tashqari jurnallarda bir martalik yuklash tokeni) |
| `APP_LOG_LEVEL`        | `info`                   | Jurnalning aniqlik darajasi                                                                                                                                |

### Boshqaruv paneli sozlamalari

Boshqaruv panelida atrof-muhit o'zgaruvchilari orqali ham sozlanishi mumkin bo'lgan xususiyatlar uchun UI o'tish tugmalari mavjud:

| Joylashuvni sozlash   | Oʻchirish                     | Tavsif                                                 |
| --------------------- | ----------------------------- | ------------------------------------------------------ |
| Sozlamalar → Advanced | Nosozliklarni tuzatish rejimi | Nosozliklarni tuzatish so‘rov jurnallarini yoqish (UI) |
| Sozlamalar → General  | Yon panelning ko'rinishi      | Show/hide yon panel bo'limlari                         |

Ushbu sozlamalar ma'lumotlar bazasida saqlanadi va o'rnatilganda env var standartlarini bekor qilib, qayta ishga tushirishda saqlanib qoladi.

### Mahalliy ishga tushirish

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

Himoyachi qurilishi faqat kompilyatsiya tekshiruvini amalga oshiradi: u mustaqil tarqatishni yig'maydi yoki ixtiyoriy mahalliy qadoqlash aktivlarini yaratmaydi. Yuborilishi mumkin bo'lgan to'plamni tasdiqlash kerak bo'lganda oddiy ishlab chiqarish qurilmasidan foydalaning.

### Chiqish tartibini yaratish

| Katalog   | Tarkib                                                                         | Kuzatilgan |
| --------- | ------------------------------------------------------------------------------ | ---------- |
| `src/`    | Ilova manbasi (TypeScript / TSX)                                               | Ha         |
| `.build/` | Oraliq — `next build` chiqishi (gitignored, `distDir = .build/next`)           | Yo'q       |
| `dist/`   | Yuboriladigan — toʻplami `assembleStandalone` tomonidan yigʻilgan (gitignored) | Yo'q       |

Qurilish quvuri bitta o'tishdan iborat:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` qo'shimcha ravishda avval ikkala katalogni tozalaydi va `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) ni tarqatish yaxlitligi nazoratchisi sifatida yozadi.

`npm run build:contributor` faqat backend qurilish profilidan foydalanadi. U qurilayotganda asboblar panelidagi UI fayllarini vaqtincha o'chirib qo'yadi, API marshrutni qayta ishlovchilarini saqlaydi va tuzilgandan so'ng asl fayllarni tiklaydi. Boshqaruv paneli UI ta'sir qiladigan o'zgarishlar yoki to'liq nashrni tekshirish uchun `npm run build` foydalaning; hissa qo'shuvchi profili reliz tuzilishini almashtirmaydi.

> **VPS deploy eslatmasi:** masofaviy tasvirlar katalogi `/usr/lib/node_modules/omniroute/app/` o'zgarmaydi. Joylashtirish ko'nikmalari `dist/` tarkibini unga sinxronlashtiradi. Faqat in-repo qurish chiqish yo'li ko'chirildi (`app/` → `dist/`).

Standart URLs:

- **Boshqaruv paneli** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Git ish jarayoni

> ⚠️ **HECH QACHON toʻgʻridan-toʻgʻri `main` tarmogʻiga commit qilmang.** Har doim xususiyat tarmoqlaridan foydalaning.
>
> **PR bazasi:** faol `release/vX.Y.Z` tarmogʻini (`main` emas) maqsad qilib belgilang. Har bir reliz uchun alohida tarmoq + chiqarishda teg qoʻyish modeli haqida
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) fayliga
> qarang.

```bash
# Faol relizning eng soʻnggi nuqtasidan tarmoq yarating (misol: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... oʻzgartirishlar kiriting ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# base = release/v3.8.49 bilan Pull Request oching
```

### Tarmoqlarni nomlash

| Prefiks     | Maqsad                              |
| ----------- | ----------------------------------- |
| `feat/`     | Yangi xususiyatlar                  |
| `fix/`      | Xatolarni tuzatish                  |
| `refactor/` | Kod tuzilishini qayta tashkil etish |
| `docs/`     | Hujjatlardagi oʻzgartirishlar       |
| `test/`     | Testlarni qoʻshish/tuzatish         |
| `chore/`    | Vositalar, CI, bogʻliqliklar        |

### Commit xabarlari

[Conventional Commits](https://www.conventionalcommits.org/) qoidalariga amal qiling:

```
feat: add circuit breaker for provider calls
fix: resolve JWT secret validation edge case
docs: update SECURITY.md with PII protection
test: add observability unit tests
refactor(db): consolidate rate limit tables
```

Qoʻllanish sohalari (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## Ishlayotgan testlar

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

Qoplama eslatmalari:

- `npm run test:coverage` `c8` ishga tushirishdan oldin `coverage/` tozalaydi. U asosiy blok sinov to'plami uchun manba qamrovini o'lchaydi, `tests/**` istisno qiladi va `open-sse/**` o'z ichiga oladi.
- Uning `--check-coverage` bayroqlari 60% statements/lines/functions/branches. qo'llaydi. Bu tortishish so'rovini hal qiluvchi satr emas, [`AGENTS.md`](../../../AGENTS.md) dagi 9-Qattiq qoidaning mutlaq qavatidir.
- Bloklash chizig'i qamrovli kalitdir: [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json) dagi `coverage.*` ko'rsatkichlari, CI tomonidan baholanadi** Qoplash** tekshirish. Joriy qiymatlarni hujjatdan emas, balki ushbu fayldan o'qing: nashr ularni `npm run quality:ratchet -- --update` bilan qattiqlashtiradi. 60% qavatdan o'tgan yugurish hali ham ratchetni ishlamay qolishi mumkin.
- Oddiy ishlab chiqish mashinasida monolit `npm run test:coverage` tugamasligi mumkin. Butun to'plam o'nlab gigabaytlik xom V8 qamrovini yozadi va `c8` ish oxirida hammasini katlaydi. CI bu tarzda ishlamaydi. Har bir birlik parchasi o'zining qamrovini katlaydi va Qoplama ishi parcha natijalarini bitta hisobotga birlashtiradi ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), "Birlik qamrovi: har bir parcha uchun birlashtirilgan" va "Qoplama ratcheti `test-coverage` da ishlaydi" bo'limlari).
- Pull so'rovini hal qiladigan natijani o'qish uchun uni oching** Qoplash** tekshirish. Vazifa xulosasida qamrov hisoboti va ratchet natijasi, `coverage-report` artefaktida `coverage-summary.json` va `coverage-report.md` mavjud. Ish faqat har bir birlik parchasi ishlagan va o'tganda ishlaydi. Qoralamani tortib olish so'rovida, tortib olish so'rovida CI kodni o'zgartirmagan yoki qizil parchadan keyin tasniflanadi,** Qoplash** o'tkazib yuborilgan deb ko'rsatadi, xulosa yoki artefaktsiz. Kodni o'zgartiradigan va ushbu omborning filialidan ochilgan qoralama bo'lmagan tortib olish so'rovida**PR Qoplama sharhi** ish hisobotni sharh sifatida joylashtiradi. Qamrov ishga tushirilmaganda, bu izohda qamrov artefakti mavjud emasligi aytiladi.
- Agar PR `src/`, `open-sse/`, `electron/` yoki `bin/` da ishlab chiqarish kodini o'zgartirsa , u bir xil PR ga avtomatlashtirilgan testlarni qo'shishi yoki yangilashi kerak
- `npm run coverage:report` eng so'nggi qamrovdan fayl bo'yicha batafsil hisobotni chop etadi
- `npm run test:coverage:legacy` tarixiy taqqoslash uchun eski metrikani saqlaydi
- Qamrovni bosqichma-bosqich yaxshilash yo'l xaritasi uchun `docs/ops/COVERAGE_PLAN.md` qarang

### Pull so'roviga qo'yiladigan talablar

PR ochishdan oldin, o'zgartirgan narsangizga qaratilgan tsiklni ishga tushirish uchun [Hissa Oltin Yo'ldan](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) foydalaning. To'liq birlik to'plami ( CI bilan ajratilgan, [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) qarang), Vitest, qamrov qavati va ratchet (yuqoridagi "Qoplama eslatmalari" ga qarang) va ishlab chiqarish qurilishi CI zimmasiga yuklangan — ularni mahalliy sifatida ishga tushirish PR tekshiruvlari sizga hech qanday signal qo'shmaydi, kichikroq mashinalarda esa u host (#8084) qila oladi):

- O'zgartirishingizni qamrab oluvchi test fayllarini ishga tushiring: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- `npm run lint` ishga tushiring
- Ishlab chiqarish kodi har doim o'zgarganda bir xil PR ga avtomatlashtirilgan testlarni qo'shing yoki yangilang
- `node:test` fayllarida har bir yuqori darajadagi `await` (masalan, `await import(...)`) birinchi `test()` / `describe()` dan oldin qo'ying: `--test-force-exit` ostida, undan keyin ro'yxatdan o'tgan testlar hech qachon jimgina ishlamaydi (#18045; `npm run check:test-tla-order` tomonidan amalga oshiriladi )
- Ishlab chiqarish kodi o'zgarganda o'zgartirilgan yoki qo'shilgan test fayllarini PR tavsifiga qo'shing
- Loyiha sirlari CI da sozlanganda SonarQube natijasini PR da tekshiring

Hozirgi sinov holati:** 122 birlik sinov fayllari** qoplash:

- Provayder tarjimonlari va formatni o'zgartirish
- Tezlikni cheklash, o'chirish to'xtatuvchisi va chidamlilik
- Semantik kesh, idempotentlik, taraqqiyotni kuzatish
- Ma'lumotlar bazasi operatsiyalari va sxemasi (21 DB moduli)
- OAuth oqimlari va autentifikatsiya
- API oxirgi nuqtasini tekshirish (Zod v4)
- MCP server vositalari va amal qilish doirasi
- Xotira va ko'nikmalar tizimlari

---

## Kod uslubi

- **ESLint** — Oʻzgarishlarni yuborishdan oldin `npm run lint` buyrugʻini ishga tushiring
- **Prettier** — Oʻzgarishlarni yuborishda `lint-staged` orqali avtomatik formatlanadi (2 ta boʻsh joy, nuqtali vergullar, qoʻsh tirnoqlar, 100 ta belgi kengligi, es5 uslubidagi yakuniy vergullar)
- **TypeScript** — Barcha `src/` kodi `.ts`/`.tsx` dan foydalanadi; `open-sse/` esa `.ts`/`.js` dan foydalanadi; TSDoc (`@param`, `@returns`, `@throws`) bilan hujjatlashtiring
- **`eval()` taqiqlanadi** — ESLint `no-eval`, `no-implied-eval`, `no-new-func` qoidalarini majburiy qoʻllaydi
- **Zod validatsiyasi** — Barcha API kirish maʼlumotlarini tekshirish uchun Zod v4 sxemalaridan foydalaning
- **Nomlash**: Fayllar = camelCase/kebab-case, komponentlar = PascalCase, konstantalar = UPPER_SNAKE

### Xatolarni qayta ishlash / boʻsh catch bloklari

Hech qachon `catch` blokini izohsiz qoldirmang. Uni quyidagi ikki toifadan biriga ajrating (bu
“SSE oqimlaridagi xatolarni hech qachon indamay yutib yubormang” qatʼiy qoidasini amalda qoʻllaydi):

- **Ataylab (oʻzimizning imkon qadar bajariladigan tozalash/telemetriya kodimiz)** — bu yerdagi xatolik kutiladi va
  zararsizdir; bir qatorli sabab izohini qoʻshing, jurnalga yozmang (har bir soʻrovni jurnalga yozish
  ushbu kelishuv oldini oladigan ortiqcha shovqindir).

  ```ts
  } catch {} // mijoz uzilganidan keyin allaqachon yopilgan kontrollerni yopishga urinish kutiladi
  ```

- **Jurnalga yozilishi kerak (tashqi/chaqiruvchi taqdim etgan kod yoki xatoni yutish boshqaruv oqimini oʻzgartirsa)** — `catch`
  blokini saqlang (uning oqimni buzishiga hech qachon yoʻl qoʻymang), ammo xatoni aniqlash mumkin boʻlishi uchun kontekstli
  `console.debug`/`warn` xabarini chiqaring.

  ```ts
  } catch (e) {
    console.debug("[STREAM] onFailure qayta chaqiruv funksiyasi xatosi:", e);
  }
  ```

Amalda qoʻllangan misollar uchun `open-sse/utils/stream.ts` va `open-sse/utils/streamHandler.ts` fayllariga qarang.

---

## Loyiha tuzilishi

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

## Yangi provayder qoʻshish

### 1-qadam: Provayder konstantalarini roʻyxatdan oʻtkazish

`src/shared/constants/providers.ts` fayliga qoʻshing — modul yuklanganda Zod yordamida tekshiriladi.

### 2-qadam: Ijrochini qoʻshish (agar maxsus mantiq kerak boʻlsa)

Asosiy ijrochini kengaytiruvchi ijrochini `open-sse/executors/your-provider.ts` faylida yarating.

### 3-qadam: Tarjimonni qoʻshish (agar format OpenAI formatida boʻlmasa)

Soʻrov/javob tarjimonlarini `open-sse/translator/` ichida yarating.

### 4-qadam: OAuth konfiguratsiyasini qoʻshish (agar OAuth asosida boʻlsa)

OAuth hisob maʼlumotlarini `src/lib/oauth/constants/oauth.ts` fayliga, xizmatni esa `src/lib/oauth/services/` ichiga qoʻshing.

Agar yuqori oqim provayderi ommaviy OAuth client_id/secret yoki Firebase Web API kalitini oʻzining ommaviy CLI / brauzer toʻplami ichida tarqatsa, uni satr literali sifatida joylashtirmang. `open-sse/utils/publicCreds.ts` faylidagi `resolvePublicCred()` funksiyasidan foydalaning va `EMBEDDED_DEFAULTS` ichiga niqoblangan bayt yozuvini qoʻshing. Toʻliq majburiy ish jarayoni [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) hujjatida bayon qilingan.

Ishlov beruvchilar/ijrochilar ichida mijozga yetib boradigan xato xabarlari `open-sse/utils/error.ts` faylidagi `buildErrorBody()` / `sanitizeErrorMessage()` orqali oʻtishi shart — hech qachon xom `err.stack` yoki `err.message` qiymatini Response tanasiga joylashtirmang. [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) hujjatiga qarang.

### 5-qadam: Modellarni roʻyxatdan oʻtkazish

Model taʼriflarini `open-sse/config/providerRegistry.ts` fayliga qoʻshing.

### 6-qadam: Testlarni qoʻshish

`tests/unit/` ichida kamida quyidagilarni qamrab oluvchi birlik testlarini yozing:

- Provayderni roʻyxatdan oʻtkazish
- Soʻrov/javobni tarjima qilish
- Xatolarni qayta ishlash

---

## Bepul rejani 10 daqiqada tuzating

1. Provayderning rasmiy sahifasini oching. O'zgarishlarni ko'rsatadigan jumla yoki JSON maydonidan nusxa oling.
2. `open-sse/config/freeModelCatalog.data.ts` qatorini toping. Zarur bo'lganda `monthlyTokens`, `freeType` yoki IDs yangilang. `// evidence:` sharhini URL, sana va iqtibos bilan yangilang. `FREE_CATALOG_CURATED_AT` manbani tekshirgan sanaga o'rnating.
3. Hali ham bepul kirish huquqini beruvchi qator uchun yordamchini yangilangan provayder va IDs modeli va rasmiy manba URL bilan ishga tushiring.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   `config/quality/free-catalog-evidence.json` dagi `evidence` massiviga JSON qo‘shing, shu qator uchun istalgan yozuvni almashtiring. Agar so'ralsa, har bir `TODO` manba parchasi, xulosa, cheklovlar va ismingiz yoki GitHub dastagi bilan to'ldiring. Agar mavjud bo'lsa, qatorning eski kalitini `debt` dan olib tashlang. Oʻchirilgan, nomi oʻzgartirilgan yoki `discontinued` belgilangan IDs modeli uchun eskirgan yozuvlarni olib tashlang.

4. Xuddi shu PR, provayderning probini `scripts/quality/catalog-drift/manifest.json`-da yangilang. Kutilgan iborani yoki JSON tasdiqini, `excerpt.sha256_16` va `backs` ni tegishlicha yangilang. Agar provayderda prob bo'lmasa, prob qo'shing. Sahifaga umumiy GET yoki provayderning shaxsiy domenidagi API foydalaning. Agar bugungi manba katalogga zid bo'lsa va tuzatish kutishga to'g'ri kelsa, uni yashirish uchun `backs` o'zgartirmang. Nashrda va PR tavsifida shunday ayting. Agar muammo tugallanganidek yopilgandan keyin ham prob bir xil o'zgarishlarni aniqlasa, detektor zond hali ham eski bazani ko'rishini izohlaydi.
5. Ikkala tekshiruvni ham bajaring.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. PR ni oching va uning tavsifiga `Closes #<issue>` qo'shing.

[Bepul rejaga o'zgartirish haqida xabar bering](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). Muammoni yozish yoqilgan bo'lsa, kundalik detektor har kim ko'rishi mumkin bo'lgan `catalog-drift` masalalarini ochadi.

---

## Pull Request tekshiruv roʻyxati

- [ ] Testlar muvaffaqiyatli oʻtadi (`npm test`)
- [ ] Linting tekshiruvi muvaffaqiyatli oʻtadi (`npm run lint`)
- [ ] Build muvaffaqiyatli yakunlanadi (`npm run build`)
- [ ] Yangi ommaviy funksiyalar va interfeyslar uchun TypeScript turlari qoʻshilgan
- [ ] Hardkodlangan maxfiy maʼlumotlar yoki zaxira qiymatlar mavjud emas
- [ ] Ommaviy upstream hisob maʼlumotlari literal qiymatlar sifatida emas, `resolvePublicCred()` orqali kiritilgan ([`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) ga qarang)
- [ ] Xato javoblari `buildErrorBody()` / `sanitizeErrorMessage()` orqali yoʻnaltirilgan — javob tanalarida xom stack trace mavjud emas ([`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) ga qarang)
- [ ] Shell buyruqlari (`exec` / `spawn`) bajarilish vaqtidagi qiymatlarni satr interpolyatsiyasi orqali emas, `env` orqali uzatadi
- [ ] Barcha kirish maʼlumotlari Zod sxemalari bilan tekshirilgan
- [ ] Foydalanuvchiga taʼsir qiluvchi oʻzgarishlar uchun `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` ostiga changelog **fragmenti** qoʻshilgan ([`changelog.d/README.md`](../../../changelog.d/README.md) ga qarang) — `CHANGELOG.md` faylini toʻgʻridan-toʻgʻri tahrirlamang; fragmentlar reliz vaqtida birlashtiriladi va PRlar oʻrtasida hech qachon ziddiyatga olib kelmaydi
- [ ] Hujjatlar yangilangan (agar tegishli boʻlsa)
- [ ] Yangi CodeQL / Secret-Scanning ogohlantirishlari yaratilmagan yoki ularning har biri tegishli `docs/security/` hujjatiga havola qilingan texnik asos bilan rad etilgan
- [ ] Quyi jarayonlarni ishga tushiradigan marshrutlar (`/api/mcp/`, `/api/cli-tools/runtime/`) `src/server/authz/routeGuard.ts` ichida `isLocalOnlyPath()` sifatida tasniflangan — [Qatʼiy qoida #15](docs/security/ROUTE_GUARD_TIERS.md) ga qarang
- [ ] Commit xabarlarida AI/botga tegishli `Co-authored-by` treylerlari mavjud emas (Qatʼiy qoida #16) — ishidan qayta foydalanilgan inson hamkorlar standart `Co-authored-by: Name <email>` treylerlari bilan eʼtirof etiladi

---

## Reliz qilish

Relizlar `/generate-release` ish jarayoni orqali boshqariladi. Yangi GitHub Release yaratilganda, paket GitHub Actions orqali **avtomatik ravishda npm’ga nashr qilinadi**.

VPS’ga joylashtirish uchun `npm run build:release` buyrug‘idan foydalaning (`npm run build` emas) — u toza
qayta yig‘ishni amalga oshiradi, to‘plamni `dist/` ichiga jamlaydi va `dist/BUILD_SHA` nazorat faylini yozadi.
So‘ng `dist/` tarkibini masofaviy `app/` katalogiga rsync orqali sinxronlaydigan `/deploy-vps-*-cc` ko‘nikmalaridan foydalaning.

---

## Yordam olish

- **Arxitektura** : Qarang [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **API havolasi** : [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md) ga qarang
- **Xavfsizlik hujjatlari** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Operatsiya hujjatlari** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **Muammolar** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)

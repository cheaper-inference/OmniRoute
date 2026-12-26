# Contributing to OmniRoute (Azərbaycan dili)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Thank you for your interest in contributing! This guide covers everything you need to get started.

---

## İnkişaf Quraşdırma

### İlkin şərtlər

- **Node.js** `>=22.22.2 <23` və ya `>=24.0.0 <27` (tövsiyə olunur: 24 LTS)
- **npm** 10 +

> **Node 24 ilə Windows :** cari 24 LTS yamaq buraxılışını istifadə edin (ən azı 24.20.0). Əvvəlki buraxılışlar `--test-force-exit` prosesi bağlayanda uğurlu sınaqlardan sonra dayandırıla bilər. Node-un [Windows libuv düzəlişi](https://github.com/nodejs/node/pull/61999) bu iş vaxtı qəzasını həll edir; test təsdiqlərini və qaçışçı çıxış yoxlamalarını aktiv saxlayın.

- **Git**

### Klonlayın və Quraşdırın

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

Quraşdırma üçün öz asılılıq ağacı ilə yoxlamadan istifadə edin. CI-nın npm versiyasına uyğunlaşdırmaq üçün [config/ci/toolchain.json](../../../config/ci/toolchain.json) də pindən istifadə edin.

`setup:dev` kilidlənmiş Bun icraedicisini hazırlayır, quraşdırılmış yerli iş vaxtlarını yoxlayır, `.env` sinxronizasiya edir və Husky qarmaqlarını quraşdırır. İnteqrasiya dəstini yerli olaraq işə salmazdan əvvəl icra olunan OpenCode faylını hazırlayın.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### Ətraf Mühit Dəyişənləri

Şablondan `.env` yaratmaq və ya çatışmayan qeydləri əlavə etmək üçün `npm run env:sync` işə salın. O, yeni mühit üçün maşın ID duzunu yaradır və mövcud dəyərləri qoruyur. Server ilk başlanğıcda JWT və API əsas sirlərini təmin edir.

İnkişaf üçün əsas dəyişənlər:

| Dəyişən                | Defolt İnkişaf           | Təsvir                                                                                                                              |
| ---------------------- | ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                  | Server portu                                                                                                                        |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128` | Frontend üçün əsas URL                                                                                                              |
| `JWT_SECRET`           | (başlanğıcda yaradılır)  | JWT imza sirri                                                                                                                      |
| `INITIAL_PASSWORD`     | _(ayarlanmadı)_          | Könüllü ilk yükləmə parolu; onboarding sehrbazı üçün təyin olunmamış buraxın (loopback-dənkənar loglarda birdəfəlik yükləmə nişanı) |
| `APP_LOG_LEVEL`        | `info`                   | Qeydin təfərrüatlılıq səviyyəsi                                                                                                     |

### İdarə Paneli Parametrləri

İdarə paneli ətraf mühit dəyişənləri vasitəsilə də konfiqurasiya edilə bilən funksiyalar üçün UI keçidlərini təmin edir:

| Yerin qurulması        | Dəyişdirin         | Təsvir                                      |
| ---------------------- | ------------------ | ------------------------------------------- |
| Parametrlər → Advanced | Sazlama rejimi     | Sazlama sorğu qeydlərini aktivləşdirin (UI) |
| Parametrlər → Ümumi    | Yan Panel Görünüşü | Show/hide yan panel bölmələri               |

Bu parametrlər verilənlər bazasında saxlanılır və quraşdırıldıqda env var defoltlarına üstünlük verərək, yenidən başlatmalarda davam edir.

### Yerli olaraq çalışır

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

Töhfəçi quruluşu yalnız tərtib üçün doğrulama həyata keçirir: o, müstəqil paylanmanı yığmır və ya isteğe bağlı yerli qablaşdırma aktivləri yaratmır. Göndərilə bilən paketi təsdiqləmək lazım olduqda adi istehsal quruluşundan istifadə edin.

### Çıxış Layout qurun

| kataloq   | İçindəkilər                                                                       | İzlənib |
| --------- | --------------------------------------------------------------------------------- | ------- |
| `src/`    | Tətbiq mənbəyi (TypeScript / TSX)                                                 | Bəli    |
| `.build/` | Aralıq — `next build` çıxışı (gitignored, `distDir = .build/next`)                | yox     |
| `dist/`   | Göndərilə bilən — paketi `assembleStandalone` tərəfindən yığılmışdır (gitignored) | yox     |

Tikinti boru kəməri bir keçiddir:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` əlavə olaraq hər iki qovluğu təmizləyir və `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) bütövlük nəzarətçisi kimi yazır.

`npm run build:contributor` yalnız backend qurma profilindən istifadə edir. O, qurarkən idarə paneli UI fayllarını müvəqqəti olaraq sındırır, API marşrut idarəçilərini saxlayır və qurulduqdan sonra orijinal faylları bərpa edir. Tablosuna təsir edən dəyişikliklər üçün `npm run build` istifadə edin UI və ya tam buraxılış yoxlanışı; ianəçi profili buraxılış quruluşunu əvəz etmir.

> **VPS yerləşdirmə qeydi:** uzaq görüntü qovluğu `/usr/lib/node_modules/omniroute/app/` dəyişməzdir. Yerləşdirmə bacarıqları `dist/` məzmununu ona rsync edir. Yalnız repodaxili qurma çıxış yolu köçürüldü (`app/` → `dist/`).

Defolt URLs:

- **İdarə paneli** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Git İş Axını

> ⚠️ **HEÇ VAXT birbaşa `main` budağına commit etməyin.** Həmişə xüsusiyyət budaqlarından istifadə edin.
>
> **PR bazası:** aktiv `release/vX.Y.Z` budağını (`main` deyil) hədəfləyin. Hər buraxılış üçün ayrıca budaq + buraxılış zamanı teq modelinə dair
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) sənədinə
> baxın.

```bash
# Aktiv buraxılışın son nöqtəsindən budaq yaradın (nümunə: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... dəyişiklikləri edin ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# base = release/v3.8.49 olmaqla Pull Request açın
```

### Budaqların Adlandırılması

| Prefiks     | Məqsəd                       |
| ----------- | ---------------------------- |
| `feat/`     | Yeni xüsusiyyətlər           |
| `fix/`      | Xəta düzəlişləri             |
| `refactor/` | Kodun yenidən qurulması      |
| `docs/`     | Sənədləşdirmə dəyişiklikləri |
| `test/`     | Test əlavələri/düzəlişləri   |
| `chore/`    | Alətlər, CI, asılılıqlar     |

### Commit Mesajları

[Conventional Commits](https://www.conventionalcommits.org/) qaydalarına əməl edin:

```
feat: add circuit breaker for provider calls
fix: resolve JWT secret validation edge case
docs: update SECURITY.md with PII protection
test: add observability unit tests
refactor(db): consolidate rate limit tables
```

Əhatə dairələri (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## Çalışan Testlər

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

Əhatə qeydləri:

- `npm run test:coverage` `c8`-i işə salmazdan əvvəl `coverage/` təmizləyir. O, əsas vahid test paketi üçün mənbə əhatəsini ölçür, `tests/**` istisna edir və `open-sse/**` ehtiva edir.
- Onun `--check-coverage` bayraqları 60% statements/lines/functions/branches. tətbiq edir Bu, [`AGENTS.md`](../../../AGENTS.md) -də Sərt Qayda 9-un mütləq mərtəbəsidir, çəkmə sorğusunu həll edən çubuq deyil.
- Bloklama çubuğu əhatə dairəsidir: [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json) də `coverage.*` ölçüləri, CI tərəfindən qiymətləndirilib** Əhatə** yoxlayın. Cari dəyərləri sənəddən deyil, həmin fayldan oxuyun: buraxılış onları `npm run quality:ratchet -- --update` ilə sıxır. 60% mərtəbədən keçən qaçış hələ də cırcırdan çıxa bilər.
- Tipik bir inkişaf maşınında monolit `npm run test:coverage` bitməyə bilər. Bütün komplekt onlarla gigabayt xam V8 əhatə dairəsini yazır və `c8` işin sonunda hamısını qatlayır. CI bu şəkildə işləmir. Hər bir vahid parçası öz əhatə dairəsini qatlayır və Əhatə işi parça nəticələrini bir hesabatda birləşdirir ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), bölmələr "Vahidin əhatə dairəsi: hər bir parça üçün birləşdirildi" və "Əhatə dairəsi `test-coverage` ilə işləyir ").
- Çəkmə sorğusuna qərar verən nəticəni oxumaq üçün onu açın** Əhatə** yoxlayın. İşin xülasəsi əhatə hesabatını və ratchet nəticəsini, `coverage-report` artefaktı isə `coverage-summary.json` və `coverage-report.md` ehtiva edir. İş yalnız hər vahid parçası qaçıb keçdikdə işləyir. Qaralama çəkmə sorğusunda, çəkmə sorğusunda CI kod dəyişikliyi olmayan və ya qırmızı parçadan sonra təsnif edilir,** Əhatə** xülasə və ya artefakt olmadan atlanmış kimi göstərilir. Kodu dəyişdirən və bu deponun filialından açılan qaralama olmayan çəkmə sorğusunda**PR Əhatə Şərh** iş hesabatı şərh olaraq yerləşdirir. Əhatə dairəsi işləmədikdə, bu şərh əhatə artefaktının mövcud olmadığını bildirir.
- Əgər PR `src/`, `open-sse/`, `electron/` və ya `bin/`-də istehsal kodunu dəyişirsə, o, eyni PR də avtomatlaşdırılmış testləri əlavə etməli və ya yeniləməlidir.
- `npm run coverage:report` ən son əhatə dairəsindən ətraflı fayl-fayl hesabatını çap edir
- `npm run test:coverage:legacy` tarixi müqayisə üçün köhnə metrikanı saxlayır
- Mərhələli əhatə dairəsinin təkmilləşdirilməsi yol xəritəsi üçün `docs/ops/COVERAGE_PLAN.md` baxın

### Pull Sorğu Tələbləri

PR açmazdan əvvəl, dəyişdirdiyiniz şeyə yönəlmiş döngəni işə salmaq üçün [Töhfə Qızıl Yolundan](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) istifadə edin. Tam bölmə dəsti ( CI ilə parçalanıb, [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) baxın), Vitest, əhatə dairəsi və ratchet (yuxarıda "Əhatə dairəsi qeydləri"nə baxın) və istehsal quruluşu CI-nin məsuliyyətidir — onları yerli olaraq idarə etmək PR yoxlamalarının sizə artıq verməyəcəyi heç bir siqnal əlavə etmir və daha kiçik maşınlarda o, host (#8084) edə bilər:

- Dəyişikliklərinizi əhatə edən test fayllarını işə salın: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- `npm run lint` çalıştırın
- İstehsal kodu dəyişdikdə avtomatlaşdırılmış testləri eyni PR -ya daxil edin və ya yeniləyin
- `node:test` fayllarında hər bir yüksək səviyyəli `await` (məsələn, `await import(...)`) birinci `test()` / `describe()` dən əvvəl qoyun: `--test-force-exit` altında, ondan sonra qeydə alınmış testlər heç vaxt səssizcə işləyə bilməz (#18045; `npm run check:test-tla-order` tərəfindən tətbiq edilir )
- İstehsal kodu dəyişdirildikdə, dəyişdirilmiş və ya əlavə edilmiş test fayllarını PR təsvirinə daxil edin
- Layihə sirləri CI-də konfiqurasiya edildikdə SonarQube nəticəsini PR -də yoxlayın

Cari test vəziyyəti:** 122 vahid test faylı** əhatə:

- Provayder tərcüməçiləri və formatın çevrilməsi
- Məhdudiyyət dərəcəsi, elektrik açarı və möhkəmlik
- Semantik keş, idempotentlik, tərəqqinin izlənməsi
- Verilənlər bazası əməliyyatları və sxemi (21 DB modulu)
- OAuth axınları və autentifikasiya
- API son nöqtənin doğrulanması (Zod v4)
- MCP server alətləri və əhatə dairəsinin tətbiqi
- Yaddaş və Bacarıq sistemləri

---

## Kod üslubu

- **ESLint** — Dəyişiklikləri təsdiqləməzdən əvvəl `npm run lint` əmrini icra edin
- **Prettier** — Dəyişikliklərin təsdiqlənməsi zamanı `lint-staged` vasitəsilə avtomatik formatlanır (2 boşluq, nöqtəli vergüllər, qoşa dırnaqlar, 100 simvol eni, es5 son vergülləri)
- **TypeScript** — Bütün `src/` kodu `.ts`/`.tsx` istifadə edir; `open-sse/` isə `.ts`/`.js` istifadə edir; TSDoc (`@param`, `@returns`, `@throws`) ilə sənədləşdirin
- **`eval()` qadağandır** — ESLint `no-eval`, `no-implied-eval`, `no-new-func` qaydalarını tətbiq edir
- **Zod validasiyası** — Bütün API girişlərinin validasiyası üçün Zod v4 sxemlərindən istifadə edin
- **Adlandırma**: Fayllar = camelCase/kebab-case, komponentlər = PascalCase, sabitlər = UPPER_SNAKE

### Xətaların idarə edilməsi / boş catch blokları

Heç vaxt `catch` blokunu izahsız saxlamayın. Onu iki kateqoriyadan birinə aid edin (bu,
"SSE axınlarında xətaları heç vaxt səssizcə udmayın" sərt qaydasını praktikləşdirir):

- **Qəsdən edilən (özümüzə aid maksimum səy prinsipi ilə təmizləmə/telemetriya)** — burada xəta gözləniləndir və
  zərərsizdir; bir sətirlik əsaslandırıcı şərh əlavə edin, loqlama etməyin (hər sorğuda loqlama
  bu konvensiyanın qarşısını aldığı lazımsız səs-küydür).

  ```ts
  } catch {} // müştəri bağlantısı kəsildikdən sonra artıq bağlanmış kontrollerin bağlanması gözləniləndir
  ```

- **Loqlanmalıdır (xarici/çağıran tərəfindən təqdim edilən kod və ya xətanın udulması idarəetmə axınını dəyişir)** — `catch` blokunu
  saxlayın (onun axını pozmasına heç vaxt imkan verməyin), lakin xətanın aşkarlana bilməsi üçün kontekstli `console.debug`/`warn` çıxışı
  verin.

  ```ts
  } catch (e) {
    console.debug("[STREAM] onFailure geri çağırışında xəta:", e);
  }
  ```

Tətbiq edilmiş nümunələr üçün `open-sse/utils/stream.ts` və `open-sse/utils/streamHandler.ts` fayllarına baxın.

---

## Layihənin strukturu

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

## Yeni Provayderin Əlavə Edilməsi

### Addım 1: Provayder Sabitlərini Qeydiyyatdan Keçirin

`src/shared/constants/providers.ts` faylına əlavə edin — modul yüklənərkən Zod ilə doğrulanır.

### Addım 2: İcra Modulunu Əlavə Edin (xüsusi məntiq tələb olunarsa)

Baza icra modulunu genişləndirən icra modulunu `open-sse/executors/your-provider.ts` faylında yaradın.

### Addım 3: Tərcüməçi Əlavə Edin (OpenAI-dan fərqli format üçün)

Sorğu/cavab tərcüməçilərini `open-sse/translator/` qovluğunda yaradın.

### Addım 4: OAuth Konfiqurasiyasını Əlavə Edin (OAuth əsaslıdırsa)

OAuth giriş məlumatlarını `src/lib/oauth/constants/oauth.ts` faylına, xidməti isə `src/lib/oauth/services/` qovluğuna əlavə edin.

Əgər yuxarı axın provayderi açıq `CLI` / brauzer paketində ictimai OAuth `client_id`/`secret` və ya Firebase Web API açarı paylayırsa, onu sətir literalı kimi **yerləşdirməyin**. `open-sse/utils/publicCreds.ts` faylındakı `resolvePublicCred()` funksiyasından istifadə edin və `EMBEDDED_DEFAULTS` siyahısına maskalanmış bayt qeydi əlavə edin. Tam məcburi iş prosesi [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) sənədində təsvir edilib.

Emalçılar/icra modulları daxilində müştəriyə çatan xəta mesajları `open-sse/utils/error.ts` faylındakı `buildErrorBody()` / `sanitizeErrorMessage()` funksiyalarından keçməlidir — xam `err.stack` və ya `err.message` dəyərlərini heç vaxt Response gövdəsinə yerləşdirməyin. Baxın: [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md).

### Addım 5: Modelləri Qeydiyyatdan Keçirin

Model təriflərini `open-sse/config/providerRegistry.ts` faylına əlavə edin.

### Addım 6: Testləri Əlavə Edin

`tests/unit/` qovluğunda ən azı aşağıdakıları əhatə edən vahid testləri yazın:

- Provayderin qeydiyyatı
- Sorğu/cavab tərcüməsi
- Xətaların emalı

---

## Pulsuz planı 10 dəqiqə ərzində düzəldin

1. Provayderin rəsmi səhifəsini açın. Dəyişikliyi göstərən cümləni və ya JSON sahəsini kopyalayın.
2. `open-sse/config/freeModelCatalog.data.ts`-da sıra tapın. Lazım olduqda `monthlyTokens`, `freeType` və ya IDs -ni yeniləyin. `// evidence:` şərhini URL, tarix və sitat ilə yeniləyin. Mənbəni yoxladığınız tarixə `FREE_CATALOG_CURATED_AT` təyin edin.
3. Hələ də pulsuz giriş imkanı verən sıra üçün köməkçini yenilənmiş provayder və IDs modeli və rəsmi mənbə URL ilə işlədin.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   `config/quality/free-catalog-evidence.json`-də `evidence` massivinə JSON əlavə edin, həmin cərgə üçün istənilən girişi əvəz edin. İstənilən halda hər bir `TODO` mənbə çıxarışı, xülasə, məhdudiyyətlər və adınız və ya GitHub sapı ilə doldurun. Əgər varsa, cərgənin köhnə açarını `debt` dən çıxarın. Silinmiş, adı dəyişdirilmiş və ya `discontinued` kimi qeyd edilmiş IDs modeli üçün köhnə qeydləri silin.

4. Eyni PR-da `scripts/quality/catalog-drift/manifest.json`-də provayderin sondasını yeniləyin. Gözlənilən ifadəni və ya JSON təsdiqini, `excerpt.sha256_16` və `backs` uyğun olaraq yeniləyin. Provayderdə heç bir prob yoxdursa, əlavə edin. Bir səhifə üçün ictimai GET və ya provayderin öz domenində API istifadə edin. Bugünkü mənbə kataloqla ziddiyyət təşkil edirsə və düzəliş gözləmək məcburiyyətindədirsə, onu gizlətmək üçün `backs` dəyişməyin. Məsələdə və PR təsvirində belə deyin. Problem başa çatdıqdan sonra prob hələ də eyni dəyişikliyi aşkar edərsə, detektor qeyd edir ki, zond hələ də köhnə əsas xətti görür.
5. Hər iki yoxlamanı həyata keçirin.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. PR açın və onun təsvirinə `Closes #<issue>` əlavə edin.

[Pulsuz plana dəyişiklik barədə məlumat verin](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). Problemin yazılması aktiv olduqda, gündəlik detektor hər kəsin ala biləcəyi `catalog-drift` məsələlərini açır.

---

## Pull Request yoxlama siyahısı

- [ ] Testlər uğurla keçir (`npm test`)
- [ ] Lint yoxlaması uğurla keçir (`npm run lint`)
- [ ] Build uğurla tamamlanır (`npm run build`)
- [ ] Yeni ictimai funksiyalar və interfeyslər üçün TypeScript tipləri əlavə edilib
- [ ] Sərt kodlaşdırılmış məxfi məlumatlar və ya ehtiyat dəyərlər yoxdur
- [ ] İctimai upstream giriş məlumatları literal kimi deyil, `resolvePublicCred()` vasitəsilə daxil edilib (bax: [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md))
- [ ] Xəta cavabları `buildErrorBody()` / `sanitizeErrorMessage()` vasitəsilə yönləndirilir — cavab gövdələrində emal edilməmiş stack trace-lər yoxdur (bax: [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md))
- [ ] Shell komandaları (`exec` / `spawn`) icra vaxtı dəyərlərini sətir interpolasiyası ilə deyil, `env` vasitəsilə ötürür
- [ ] Bütün girişlər Zod sxemləri ilə yoxlanılır
- [ ] İstifadəçiyə təsir edən dəyişikliklər üçün `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` altında dəyişiklik jurnalının **fraqmenti** əlavə edilib (bax: [`changelog.d/README.md`](../../../changelog.d/README.md)) — `CHANGELOG.md` faylını birbaşa redaktə **etməyin**; fraqmentlər buraxılış zamanı birləşdirilir və PR-lər arasında heç vaxt ziddiyyət yaratmır
- [ ] Sənədləşmə yenilənib (tətbiq olunduğu halda)
- [ ] Yeni CodeQL / Secret-Scanning xəbərdarlıqları açılmayıb və ya hər biri müvafiq `docs/security/` sənədinə istinad edən texniki əsaslandırma ilə rədd edilib
- [ ] Alt proseslər yaradan marşrutlar (`/api/mcp/`, `/api/cli-tools/runtime/`) `src/server/authz/routeGuard.ts` faylında `isLocalOnlyPath()` kimi təsnif edilib — bax: [Sərt Qayda #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] Commit mesajlarında AI/bot `Co-authored-by` treylerləri yoxdur (Sərt Qayda #16) — işindən yenidən istifadə edilən insan əməkdaşlara standart `Co-authored-by: Name <email>` treylerləri ilə istinad edilir

---

## Buraxılış

Buraxılışlar `/generate-release` iş axını vasitəsilə idarə olunur. Yeni GitHub Release yaradıldıqda, paket GitHub Actions vasitəsilə **avtomatik olaraq npm-də dərc edilir**.

VPS-də yerləşdirmələr üçün `npm run build` deyil, `npm run build:release` istifadə edin — bu əmr təmiz
yenidən qurma həyata keçirir, paketi `dist/` daxilində toplayır və `dist/BUILD_SHA` nəzarət faylını yazır.
Daha sonra `dist/` qovluğunu uzaq `app/` qovluğuna rsync edən `/deploy-vps-*-cc` bacarıqlarından istifadə edin.

---

## Yardım əldə etmək

- **Memarlıq** : Bax [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **API İstinad** : Bax [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **Təhlükəsizlik sənədləri** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Əməliyyat sənədləri** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **Məsələlər** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)

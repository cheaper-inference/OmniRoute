# Contributing to OmniRoute (Türkçe)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Katkıda bulunmaya gösterdiğiniz ilgi için teşekkür ederiz! Bu kılavuz, başlamak için ihtiyacınız olan her şeyi kapsar.

Her değişiklik için izlenecek resmi iş akışı konusunda
[Katkı Altın Yolu](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) ile başlayın. Bu belge; sağlayıcı, yönlendirme,
UI/UX, i18n, CLI, veritabanı ve derleme/dağıtım değişikliklerini bunların sözleşmeleri, odaklı testleri, CI
kapsamı ve uzlaştırma adımlarıyla eşleştirir.

---

## Geliştirme Kurulumu

### Önkoşullar

- **Node.js** `>=22.22.2 <23` veya `>=24.0.0 <27` (önerilen: 24 LTS)
- **npm** 10 +

> **Düğüm 24 ile Windows :** mevcut 24 LTS yama sürümünü kullanın (en az 24.20.0). Başarılı testlerden sonra `--test-force-exit` süreci kapattığında önceki sürümler iptal edilebilir. Node'un [Windows libuv düzeltmesi](https://github.com/nodejs/node/pull/61999) bu çalışma zamanı çökmesini giderir; test iddialarını ve koşucu çıkış kontrollerini etkin tutun.

- **Git**

### Klonla ve Yükle

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

Kurulum için kendi bağımlılık ağacına sahip bir ödeme kullanın. CI npm sürümünü eşleştirmek için [config/ci/toolchain.json](../../../config/ci/toolchain.json) pini kullanın.

`setup:dev` kilitli Bun yürütülebilir dosyasını hazırlar, kurulu yerel çalışma zamanlarını doğrular, `.env` senkronize eder ve Husky kancalarını yükler. Entegrasyon paketini yerel olarak çalıştırmadan önce OpenCode yürütülebilir dosyasını hazırlayın.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### Ortam Değişkenleri

Şablondan `.env` oluşturmak veya eksik girişleri eklemek için `npm run env:sync` çalıştırın. Yeni bir ortam için makine ID tuzu üretir ve mevcut değerleri korur. Sunucu, ilk başlangıçta JWT ve API anahtar sırlarını sağlar.

Gelişim için temel değişkenler:

| Değişken               | Geliştirme Varsayılanı    | Tanım                                                                                                                                       |
| ---------------------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                   | Sunucu bağlantı noktası                                                                                                                     |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128`  | Ön uç için temel URL                                                                                                                        |
| `JWT_SECRET`           | (başlangıçta oluşturulur) | JWT imzalama sırrı                                                                                                                          |
| `INITIAL_PASSWORD`     | _(ayarlanmadı)_           | İsteğe bağlı ilk açılış şifresi; katılım sihirbazı için ayarlanmadan bırakın (geri döngü dışı günlüklerde tek seferlik önyükleme belirteci) |
| `APP_LOG_LEVEL`        | `info`                    | Günlük ayrıntı düzeyi                                                                                                                       |

### Kontrol Paneli Ayarları

Kontrol paneli, ortam değişkenleri yoluyla da yapılandırılabilen özellikler için UI geçişleri sağlar:

| Konumu Ayarlama    | Değiştir                 | Tanım                                              |
| ------------------ | ------------------------ | -------------------------------------------------- |
| Ayarlar → Gelişmiş | Hata Ayıklama Modu       | Hata ayıklama isteği günlüklerini etkinleştir (UI) |
| Ayarlar → Genel    | Kenar Çubuğu Görünürlüğü | Show/hide kenar çubuğu bölümleri                   |

Bu ayarlar veritabanında saklanır ve ayarlandığında env var varsayılanlarını geçersiz kılarak yeniden başlatmalarda kalıcı olur.

### Yerel Olarak Çalıştırma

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

Katkıda bulunan yapı, yalnızca derleme doğrulaması gerçekleştirir: bağımsız dağıtımı birleştirmez veya isteğe bağlı yerel paketleme varlıkları oluşturmaz. Gönderilebilir paketi doğrulamanız gerektiğinde normal üretim yapısını kullanın.

### Çıktı Düzeni Oluştur

| Rehber    | İçindekiler                                                                              | Takip edilen |
| --------- | ---------------------------------------------------------------------------------------- | ------------ |
| `src/`    | Uygulama kaynağı (TypeScript / TSX)                                                      | Evet         |
| `.build/` | Ara ürünler — `next build` çıktısı (gitignored, `distDir = .build/next`)                 | HAYIR        |
| `dist/`   | `assembleStandalone` tarafından bir araya getirilen gönderilebilir — paketi (gitignored) | HAYIR        |

Derleme hattı tek geçişlidir:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` ayrıca öncelikle her iki dizini de temizler ve dağıtım bütünlüğü bekçisi olarak `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) yazar.

`npm run build:contributor` yalnızca arka uç derleme profilini kullanır. Oluşturma sırasında pano UI dosyalarını geçici olarak durdurur, API rota işleyicilerini korur ve derlemeden sonra orijinal dosyaları geri yükler. Kontrol paneli UI etkileyen değişiklikler veya tam sürüm doğrulaması için `npm run build` kullanın; Katkıda bulunan profili sürüm yapısının yerini almaz.

> **VPS dağıtım notu:** uzak görüntü dizini `/usr/lib/node_modules/omniroute/app/` değişmedi. Dağıtım becerileri, `dist/` içeriğini onunla senkronize eder. Yalnızca depo içi derleme çıktı yolu taşındı (`app/` → `dist/`).

Varsayılan URLs:

- **Kontrol Paneli** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Git İş Akışı

> ⚠️ **Doğrudan `main` dalına ASLA commit yapmayın.** Her zaman özellik dallarını kullanın.
>
> **PR tabanı:** aktif `release/vX.Y.Z` dalını hedefleyin (`main` değil). Dal başına sürüm +
> yayımlama sırasında etiket modeline ilişkin bilgi için
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) belgesine bakın.

```bash
# Aktif sürümün en son noktasından dal oluşturun (örnek: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... değişiklikleri yapın ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# base = release/v3.8.49 olacak şekilde bir Pull Request açın
```

### Dal Adlandırma

| Önek        | Amaç                           |
| ----------- | ------------------------------ |
| `feat/`     | Yeni özellikler                |
| `fix/`      | Hata düzeltmeleri              |
| `refactor/` | Kodun yeniden yapılandırılması |
| `docs/`     | Dokümantasyon değişiklikleri   |
| `test/`     | Test eklemeleri/düzeltmeleri   |
| `chore/`    | Araçlar, CI, bağımlılıklar     |

### Commit Mesajları

[Conventional Commits](https://www.conventionalcommits.org/) standardını izleyin:

```
feat: add circuit breaker for provider calls
fix: resolve JWT secret validation edge case
docs: update SECURITY.md with PII protection
test: add observability unit tests
refactor(db): consolidate rate limit tables
```

Kapsamlar (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## Testleri Çalıştırma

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

Kapsam notları:

- `npm run test:coverage` `c8` çalıştırmadan önce `coverage/` temizler. Ana ünite test paketi için kaynak kapsamını ölçer, `tests/**` hariç tutar ve `open-sse/**` içerir.
- `--check-coverage` bayrakları %60 statements/lines/functions/branches. uygular. Bu, [`AGENTS.md`](../../../AGENTS.md) Sert Kural 9'un mutlak tabanıdır, çekme isteğine karar veren çubuk değil.
- Engelleme çubuğu kapsama mandalıdır: [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json) `coverage.*` ölçümleri, CI tarafından değerlendirilir** Kapsam** kontrol etmek. Geçerli değerleri bir belgeden değil, bu dosyadan okuyun: sürüm bunları `npm run quality:ratchet -- --update` ile sıkılaştırır. Tabanın %60'ını geçen bir koşu yine de mandalı geçemeyebilir.
- Tipik bir geliştirme makinesinde monolitik `npm run test:coverage` tamamlanmayabilir. Paketin tamamı onlarca gigabaytlık ham V8 kapsamı yazıyor ve `c8` çalışmanın sonunda bunların hepsini katlıyor. CI onu bu şekilde çalıştırmaz. Her birim parçacığı kendi kapsamını katlar ve Kapsama işi, parça sonuçlarını tek bir raporda birleştirir ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), bölümler "Birim kapsamı: parça başına birleştirilmiş" ve "Kapsama mandalı `test-coverage` çalışır").
- Bir çekme isteğine karar veren sonucu okumak için** Kapsam** kontrol etmek. İş özeti kapsam raporunu ve mandal sonucunu taşır ve `coverage-report` yapıtı `coverage-summary.json` ve `coverage-report.md` içerir. İş yalnızca her birim parçası çalışıp geçtiğinde çalışır. Bir taslak çekme isteğinde, bir çekme isteğinde CI hiçbir kod değişikliğinin olmadığı veya kırmızı bir parçanın ardından sınıflandırır,** Kapsam** hiçbir özet veya yapıt olmaksızın atlanmış olarak gösterilir. Kodu değiştiren ve bu havuzun bir dalından açılan, taslak olmayan bir çekme isteği üzerine,**PR Kapsamı Yorumu** job raporu yorum olarak yayınlıyor. Kapsama çalışmadığında bu yorum, kapsama yapısının mevcut olmadığını belirtir.
- Bir PR, `src/`, `open-sse/`, `electron/` veya `bin/` üretim kodunu değiştirirse, aynı PR otomatik testler eklemeli veya güncellemelidir.
- `npm run coverage:report` en son kapsama çalışmasının ayrıntılı dosya dosya raporunu yazdırır
- `npm run test:coverage:legacy` tarihsel karşılaştırma için eski metriği koruyor
- Aşamalı kapsama iyileştirme yol haritası için `docs/ops/COVERAGE_PLAN.md` bakın

### Çekme İsteği Gereksinimleri

Bir PR açmadan önce, değiştirdiğiniz şeye odaklanan döngüyü çalıştırmak için [Katkı Altın Yolunu](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) kullanın. Tam birim paketi ( CI parçalanmıştır, bkz. [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ), Vitest, kapsama alanı ve mandal (yukarıdaki "Kapsama notlarına" bakın) ve üretim yapısı CI sorumluluğundadır — bunları yerel olarak çalıştırmak PR kontrollerinin size zaten vermeyeceği bir sinyal eklemez ve daha küçük makinelerde ana bilgisayarı (#8084) doyurabilir:

- Değişikliğinizi kapsayan test dosyalarını çalıştırın: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- `npm run lint` çalıştır
- Üretim kodu değiştiğinde otomatik testleri aynı PR ekleyin veya güncelleyin
- `node:test` dosyalarında, her üst düzey `await` ( `await import(...)` gibi) ilk `test()` / `describe()` önüne koyun: `--test-force-exit` altında, bundan sonra kaydedilen testler hiçbir zaman sessizce çalıştırılamaz (#18045; `npm run check:test-tla-order` tarafından uygulanır)
- Üretim kodu değiştiğinde değiştirilen veya eklenen test dosyalarını PR açıklamasına ekleyin
- Proje gizli dizileri CI yapılandırıldığında PR SonarQube sonucunu kontrol edin

Mevcut test durumu:** 122 birim test dosyası** kapsayan:

- Sağlayıcı çevirmenleri ve format dönüştürme
- Hız sınırlama, devre kesici ve esneklik
- Anlamsal önbellek, önemsizlik, ilerleme takibi
- Veritabanı işlemleri ve şeması (21 DB modülü)
- OAuth akışları ve kimlik doğrulama
- API uç nokta doğrulaması (Zod v4)
- MCP sunucu araçları ve kapsam uygulaması
- Bellek ve Beceri sistemleri

---

## Kod Stili

- **ESLint** — Commit etmeden önce `npm run lint` komutunu çalıştırın
- **Prettier** — Commit sırasında `lint-staged` aracılığıyla otomatik olarak biçimlendirilir (2 boşluk, noktalı virgüller, çift tırnaklar, 100 karakter genişliği, es5 son virgülleri)
- **TypeScript** — Tüm `src/` kodları `.ts`/`.tsx` kullanır; `open-sse/` ise `.ts`/`.js` kullanır; TSDoc (`@param`, `@returns`, `@throws`) ile belgelendirin
- **`eval()` kullanmayın** — ESLint, `no-eval`, `no-implied-eval`, `no-new-func` kurallarını uygular
- **Zod doğrulaması** — Tüm API girdi doğrulamaları için Zod v4 şemalarını kullanın
- **Adlandırma**: Dosyalar = camelCase/kebab-case, bileşenler = PascalCase, sabitler = UPPER_SNAKE

### Hata işleme / boş catch blokları

Bir `catch` bloğunu asla açıklamasız bırakmayın. Bunu iki kategoriden birine ayırın ("SSE akışlarındaki hataları asla sessizce yutmayın" katı kuralını uygulanabilir hâle getirir):

- **Kasıtlı (bize ait olan ve başarısı garanti edilmeyen temizleme/telemetri)** — buradaki bir hata beklenir ve zararsızdır; tek satırlık bir gerekçe yorumu ekleyin, günlük kaydı tutmayın (bu yaklaşımın amacı, her istekte günlük kaydı tutulmasından kaynaklanan gürültüyü önlemektir).

  ```ts
  } catch {} // istemcinin bağlantısı kesildikten sonra zaten kapalı bir controller'ı kapatmak beklenen bir durumdur
  ```

- **Günlüğe kaydedilmeli (harici/çağıran tarafından sağlanan kod veya hatanın yutulması kontrol akışını değiştiriyorsa)** — `catch` bloğunu koruyun (akışı bozmasına asla izin vermeyin), ancak hatanın bulunabilmesi için bağlamsal bir `console.debug`/`warn` mesajı yayınlayın.

  ```ts
  } catch (e) {
    console.debug("[STREAM] onFailure callback error:", e);
  }
  ```

Uygulanmış örnekler için `open-sse/utils/stream.ts` ve `open-sse/utils/streamHandler.ts` dosyalarına bakın.

---

## Proje Yapısı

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

## Yeni Bir Sağlayıcı Ekleme

### Adım 1: Sağlayıcı Sabitlerini Kaydedin

`src/shared/constants/providers.ts` dosyasına ekleyin — modül yüklenirken Zod ile doğrulanır.

### Adım 2: Yürütücü Ekleyin (özel mantık gerekiyorsa)

Temel yürütücüyü genişleten bir yürütücüyü `open-sse/executors/your-provider.ts` içinde oluşturun.

### Adım 3: Dönüştürücü Ekleyin (OpenAI dışı bir biçim kullanılıyorsa)

İstek/yanıt dönüştürücülerini `open-sse/translator/` içinde oluşturun.

### Adım 4: OAuth Yapılandırması Ekleyin (OAuth tabanlıysa)

OAuth kimlik bilgilerini `src/lib/oauth/constants/oauth.ts` dosyasına, servisi ise `src/lib/oauth/services/` dizinine ekleyin.

Üst sağlayıcı, herkese açık CLI / tarayıcı paketi içinde herkese açık bir OAuth client_id/secret veya Firebase Web API anahtarı dağıtıyorsa bunu **kesinlikle** bir dize sabiti olarak gömmeyin. `open-sse/utils/publicCreds.ts` içindeki `resolvePublicCred()` işlevini kullanın ve `EMBEDDED_DEFAULTS` içine maskelenmiş bir bayt girdisi ekleyin. Zorunlu iş akışının tamamı [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) belgesinde açıklanmıştır.

İşleyiciler/yürütücüler içinde istemciye ulaşan hata mesajları, `open-sse/utils/error.ts` içindeki `buildErrorBody()` / `sanitizeErrorMessage()` üzerinden geçmelidir — ham `err.stack` veya `err.message` değerlerini asla bir Response gövdesine koymayın. Bkz. [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md).

### Adım 5: Modelleri Kaydedin

Model tanımlarını `open-sse/config/providerRegistry.ts` dosyasına ekleyin.

### Adım 6: Testleri Ekleyin

`tests/unit/` içinde en azından aşağıdakileri kapsayan birim testleri yazın:

- Sağlayıcı kaydı
- İstek/yanıt dönüştürme
- Hata işleme

---

## 10 dakika içinde ücretsiz bir planı düzeltin

1. Sağlayıcının resmi sayfasını açın. Değişikliği gösteren cümleyi veya JSON alanını kopyalayın.
2. `open-sse/config/freeModelCatalog.data.ts` satırı bulun. `monthlyTokens`, `freeType` veya IDs gerektiği gibi güncelleyin. `// evidence:` yorumunu URL, tarih ve alıntıyla güncelleyin. `FREE_CATALOG_CURATED_AT` kaynağı kontrol ettiğiniz tarihe ayarlayın.
3. Hâlâ ücretsiz erişim sağlayan bir satır için yardımcıyı güncellenmiş sağlayıcı ve IDs modeliyle ve resmi kaynak URL ile çalıştırın.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   JSON `config/quality/free-catalog-evidence.json` içindeki `evidence` dizisine ekleyin ve o satırdaki herhangi bir girişi değiştirin. İstenirse her `TODO` kaynak alıntıyla, bir özetle, sınırlamalarla ve adınız veya GitHub tanıtıcınızla doldurun. Varsa satırın eski anahtarını `debt` kaldırın. IDs modelinin kaldırılmış, yeniden adlandırılmış veya `discontinued` olarak işaretlenmiş eski kayıtlarını kaldırın.

4. Aynı PR, sağlayıcının probunu `scripts/quality/catalog-drift/manifest.json` güncelleyin. Beklenen ifadeyi veya JSON iddiasını, `excerpt.sha256_16` ve `backs` uygun şekilde güncelleyin. Sağlayıcıda yok ise bir araştırma ekleyin. Sağlayıcının kendi etki alanındaki bir sayfaya veya API genel GET kullanın. Bugünkü kaynak katalogla çelişiyorsa ve düzeltmenin beklemesi gerekiyorsa `backs` gizlemek için değiştirmeyin. Sayıda ve PR açıklamasında bunu söyleyin. Bir sorun tamamlanarak kapatıldıktan sonra araştırma hala aynı değişikliği tespit ederse algılayıcı, araştırmanın hala eski taban çizgisini gördüğü yorumunu yapar.
5. Her iki kontrolü de çalıştırın.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. PR açın ve açıklamasına `Closes #<issue>` ekleyin.

[Ücretsiz planda yapılan bir değişikliği bildirin](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). Sorun yazma etkinleştirildiğinde, günlük algılayıcı herkesin alabileceği `catalog-drift` sorunlarını açar.

---

## Pull Request Kontrol Listesi

- [ ] Testler geçiyor (`npm test`)
- [ ] Lint denetimi geçiyor (`npm run lint`)
- [ ] Derleme başarıyla tamamlanıyor (`npm run build`)
- [ ] Yeni genel kullanıma açık fonksiyonlar ve arayüzler için TypeScript türleri eklendi
- [ ] Sabit kodlanmış gizli bilgiler veya geri dönüş değerleri yok
- [ ] Genel kullanıma açık üst kaynak kimlik bilgileri değişmez değer olarak değil, `resolvePublicCred()` aracılığıyla gömüldü (bkz. [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md))
- [ ] Hata yanıtları `buildErrorBody()` / `sanitizeErrorMessage()` üzerinden yönlendiriliyor — yanıt gövdelerinde işlenmemiş yığın izleri yok (bkz. [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md))
- [ ] Kabuk komutları (`exec` / `spawn`), çalışma zamanı değerlerini dize interpolasyonu yoluyla değil `env` aracılığıyla iletiyor
- [ ] Tüm girdiler Zod şemalarıyla doğrulandı
- [ ] Kullanıcıya yönelik değişiklikler için `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` altında değişiklik günlüğü **parçası** eklendi (bkz. [`changelog.d/README.md`](../../../changelog.d/README.md)) — `CHANGELOG.md` dosyasını doğrudan düzenlemeyin; parçalar sürüm yayımlanırken birleştirilir ve PR'lar arasında hiçbir zaman çakışmaz
- [ ] Dokümantasyon güncellendi (uygunsa)
- [ ] Yeni CodeQL / Secret-Scanning uyarısı açılmadı veya her biri ilgili `docs/security/` belgesine atıfta bulunan teknik bir gerekçeyle reddedildi
- [ ] Alt süreç başlatan rotalar (`/api/mcp/`, `/api/cli-tools/runtime/`), `src/server/authz/routeGuard.ts` içindeki `isLocalOnlyPath()` kapsamında sınıflandırıldı — bkz. [Kesin Kural #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] Commit mesajlarında AI/bot `Co-authored-by` son bilgileri yok (Kesin Kural #16) — çalışmalarından yararlanılan insan iş ortaklarına standart `Co-authored-by: Name <email>` son bilgileriyle atıfta bulunuldu

---

## Sürüm Yayınlama

Sürümler `/generate-release` iş akışı aracılığıyla yönetilir. Yeni bir GitHub Sürümü oluşturulduğunda paket, GitHub Actions aracılığıyla **otomatik olarak npm'de yayımlanır**.

VPS dağıtımları için `npm run build` yerine `npm run build:release` kullanın — bu komut temiz bir
yeniden derleme gerçekleştirir, paketi `dist/` içinde oluşturur ve `dist/BUILD_SHA` gözcü dosyasını yazar.
Ardından `dist/` dizinini uzak `app/` dizinine rsync ile aktaran `/deploy-vps-*-cc` becerilerini kullanın.

---

## Yardım Alma

- **Mimarlık** : Bkz [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **API Referansı** : Bkz [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **Güvenlik belgeleri** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **İşlem belgeleri** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **Sorunlar** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)

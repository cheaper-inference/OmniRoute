# Repository Map (Türkçe)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/REPOSITORY_MAP.md) · 🇪🇹 [am](../../../am/docs/architecture/REPOSITORY_MAP.md) · 🇸🇦 [ar](../../../ar/docs/architecture/REPOSITORY_MAP.md) · 🇦🇿 [az](../../../az/docs/architecture/REPOSITORY_MAP.md) · 🇧🇬 [bg](../../../bg/docs/architecture/REPOSITORY_MAP.md) · 🇧🇩 [bn](../../../bn/docs/architecture/REPOSITORY_MAP.md) · 🇧🇦 [bs](../../../bs/docs/architecture/REPOSITORY_MAP.md) · 🇨🇿 [cs](../../../cs/docs/architecture/REPOSITORY_MAP.md) · 🇩🇰 [da](../../../da/docs/architecture/REPOSITORY_MAP.md) · 🇩🇪 [de](../../../de/docs/architecture/REPOSITORY_MAP.md) · 🇬🇷 [el](../../../el/docs/architecture/REPOSITORY_MAP.md) · 🇪🇸 [es](../../../es/docs/architecture/REPOSITORY_MAP.md) · 🇪🇪 [et](../../../et/docs/architecture/REPOSITORY_MAP.md) · 🇮🇷 [fa](../../../fa/docs/architecture/REPOSITORY_MAP.md) · 🇫🇮 [fi](../../../fi/docs/architecture/REPOSITORY_MAP.md) · 🇫🇷 [fr](../../../fr/docs/architecture/REPOSITORY_MAP.md) · 🇮🇪 [ga](../../../ga/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [gu](../../../gu/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [ha](../../../ha/docs/architecture/REPOSITORY_MAP.md) · 🇮🇱 [he](../../../he/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [hi](../../../hi/docs/architecture/REPOSITORY_MAP.md) · 🇭🇷 [hr](../../../hr/docs/architecture/REPOSITORY_MAP.md) · 🇭🇺 [hu](../../../hu/docs/architecture/REPOSITORY_MAP.md) · 🇦🇲 [hy](../../../hy/docs/architecture/REPOSITORY_MAP.md) · 🇮🇩 [id](../../../id/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [ig](../../../ig/docs/architecture/REPOSITORY_MAP.md) · 🇮🇹 [it](../../../it/docs/architecture/REPOSITORY_MAP.md) · 🇯🇵 [ja](../../../ja/docs/architecture/REPOSITORY_MAP.md) · 🇬🇪 [ka](../../../ka/docs/architecture/REPOSITORY_MAP.md) · 🇰🇭 [km](../../../km/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [kn](../../../kn/docs/architecture/REPOSITORY_MAP.md) · 🇰🇷 [ko](../../../ko/docs/architecture/REPOSITORY_MAP.md) · 🇱🇹 [lt](../../../lt/docs/architecture/REPOSITORY_MAP.md) · 🇱🇻 [lv](../../../lv/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [ml](../../../ml/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [mr](../../../mr/docs/architecture/REPOSITORY_MAP.md) · 🇲🇾 [ms](../../../ms/docs/architecture/REPOSITORY_MAP.md) · 🇲🇹 [mt](../../../mt/docs/architecture/REPOSITORY_MAP.md) · 🇲🇲 [my](../../../my/docs/architecture/REPOSITORY_MAP.md) · 🇳🇵 [ne](../../../ne/docs/architecture/REPOSITORY_MAP.md) · 🇳🇱 [nl](../../../nl/docs/architecture/REPOSITORY_MAP.md) · 🇳🇴 [no](../../../no/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [or](../../../or/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [pa](../../../pa/docs/architecture/REPOSITORY_MAP.md) · 🇵🇭 [phi](../../../phi/docs/architecture/REPOSITORY_MAP.md) · 🇵🇱 [pl](../../../pl/docs/architecture/REPOSITORY_MAP.md) · 🇵🇹 [pt](../../../pt/docs/architecture/REPOSITORY_MAP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/REPOSITORY_MAP.md) · 🇷🇴 [ro](../../../ro/docs/architecture/REPOSITORY_MAP.md) · 🇷🇺 [ru](../../../ru/docs/architecture/REPOSITORY_MAP.md) · 🇱🇰 [si](../../../si/docs/architecture/REPOSITORY_MAP.md) · 🇸🇰 [sk](../../../sk/docs/architecture/REPOSITORY_MAP.md) · 🇸🇮 [sl](../../../sl/docs/architecture/REPOSITORY_MAP.md) · 🇷🇸 [sr](../../../sr/docs/architecture/REPOSITORY_MAP.md) · 🇸🇪 [sv](../../../sv/docs/architecture/REPOSITORY_MAP.md) · 🇰🇪 [sw](../../../sw/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [ta](../../../ta/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [te](../../../te/docs/architecture/REPOSITORY_MAP.md) · 🇹🇭 [th](../../../th/docs/architecture/REPOSITORY_MAP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/REPOSITORY_MAP.md) · 🇵🇰 [ur](../../../ur/docs/architecture/REPOSITORY_MAP.md) · 🇺🇿 [uz](../../../uz/docs/architecture/REPOSITORY_MAP.md) · 🇻🇳 [vi](../../../vi/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [yo](../../../yo/docs/architecture/REPOSITORY_MAP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/REPOSITORY_MAP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/REPOSITORY_MAP.md)

---

> **Neyin nerede yaşadığı: izlenen her üst düzey dizin ve kök dosya, tek satırlık bir amaçla.**
>
> Kod tabanında yolunuzu bulmak için bu haritayı kullanın, ardından özel dokümanlara giden bağlantıları izleyin. Dosya sayıları `git ls-files` gelir ve neredeyse her sürümde değişir. Onlara büyüklük sıraları olarak davranın.

## Üst düzey ağaç

```
OmniRoute/
├── src/              # Next.js 16 app: dashboard, /api and /v1 routes, server libs, domain, i18n
├── open-sse/         # Streaming engine workspace (@omniroute/open-sse): handlers, executors, translator, services, MCP server
├── packages/         # npm workspaces: ui-kit (vendored Keak CI UI Kit) and browser-pool
├── @omniroute/       # Separately published npm packages (OpenCode plugins and provider)
├── bin/              # Published `omniroute` CLI, MCP/bridge entry points, self-host ops scripts (*.sh)
├── electron/         # Desktop app (Electron main/preload + helpers + icons)
├── public/           # Static assets served by Next.js (provider logos, PWA icons, sw.js, openapi.yaml copy)
├── skills/           # Agent Skills (SKILL.md) served by /api/agent-skills, MCP and A2A
├── tests/            # All test suites: unit, integration, e2e, homolog, fixtures, snapshots
├── scripts/          # Build, quality gates, i18n, release, ops, perf and one-off scripts (allow-listed subfolders)
├── config/           # Versioned config: i18n, payload rules, CLI manifest, quality-gate baselines, release inventories
├── changelog.d/      # Per-PR changelog fragments, aggregated into CHANGELOG.md at release time
├── docs/             # Public documentation (served at /docs via Fumadocs) + translated mirrors in docs/i18n/
├── examples/         # Example plugins and quickstart clients
├── deploy/           # Kubernetes deployment: Helm chart + Kustomize base/overlays
├── docker/           # Auxiliary container images (not the main image, which is the root Dockerfile)
├── contrib/          # Community recipes: Podman quadlets, VPS compose, Windows launchers, session-sync note
├── .github/          # GitHub Actions workflows, composite actions, issue/PR templates, CODEOWNERS, labels
├── .husky/           # Tracked git hooks: commit-msg, pre-commit, pre-push
├── .vale/            # Vale prose-lint vocabulary (styles/Vocab/OmniRoute/accept.txt)
├── .vscode/          # Shared VS Code workspace settings (settings.json)
└── (root files — see below)
```

Yerel, oluşturulmuş veya özel yollar (tümü gitignore edilmiş, hiçbir zaman taahhüt edilmemiş, daha fazla açıklanmamıştır):

```
node_modules/            # npm dependencies
.build/                  # Next.js build output (default distDir .build/next, see next.config.mjs)
dist/                    # npm staging directory assembled by scripts/build/prepublish.ts
.source/                 # fumadocs-mdx output that feeds the /docs viewer
.husky/_/                # Husky runtime generated on install (core.hooksPath target)
coverage/ logs/ test-results/ playwright-report/   # coverage, runtime logs, Playwright output
.env                     # local secrets generated from .env.example
_*/                      # private local-only folders (anchored /_* ignore); never tracked
.claude/ .agents/        # local AI-assistant state and skills; never tracked
```

---

## Kök dosyalar

Depo kökünde (`git ls-files | grep -v /`) izlenen tüm dosyalar, işleve göre gruplandırılmıştır.

### Proje dokümantasyonu

| Dosya                    | Amaç                                                                               |
| ------------------------ | ---------------------------------------------------------------------------------- |
| `README.md`              | Açılış sayfası: özelliklere genel bakış, hızlı başlangıç, yükleme yöntemleri       |
| `CHANGELOG.md`           | Sürüm başına değişiklik günlüğü ( `changelog.d/` parçalar buraya katlanmıştır)     |
| `ROADMAP.md`             | Genel yol haritası                                                                 |
| `LICENSE`                | MIT lisansı                                                                        |
| `THIRD_PARTY_NOTICES.md` | Paketlenmiş üçüncü taraf koduna ilişkin bildirimler (örneğin, wreq-js bağlamaları) |
| `CONTRIBUTING.md`        | Katılımcı kılavuzu: kurulum, geleneksel taahhütler, test matrisi, PR akışı         |
| `SECURITY.md`            | Güvenlik açığı raporlama politikası                                                |
| `CODE_OF_CONDUCT.md`     | Topluluk davranış beklentileri                                                     |
| `llm.txt`                | LLM tarayıcıları ve asistanları için düz metinli proje özeti                       |

### Yapay zeka asistanı talimatları

| Dosya       | Amaç                                                                                |
| ----------- | ----------------------------------------------------------------------------------- |
| `AGENTS.md` | Her AI asistanı için tek gerçek kaynak: sözleşmeler, kalite kapıları, Sert Kurallar |
| `CLAUDE.md` | Claude Koduna özgü deltalar; `AGENTS.md` ithal ediyor                               |
| `GEMINI.md` | İkizler'e özgü deltalar; `AGENTS.md` geri dönüyor                                   |

Açıkladıkları kodun yanında iç içe kılavuzlar da mevcuttur: `open-sse/services/AGENTS.md` ve `src/lib/db/AGENTS.md`.

### Paket bildirimleri ve Düğüm araç zinciri

| Dosya                      | Amaç                                                                                           |
| -------------------------- | ---------------------------------------------------------------------------------------------- |
| `package.json`             | npm bildirimi: komut dosyaları, bağımlılıklar, `engines`, `workspaces`, yayınlanan `files`     |
| `package-lock.json`        | Kilitli bağımlılık ağacı                                                                       |
| `pnpm-workspace.yaml`      | pnpm çalışma alanı listesi (`packages/*`, `open-sse`) ve yerel derleme izin verilenler listesi |
| `.npmrc` / `.npmignore`    | npm yapılandırması ve hariç tutmaları yayınlama                                                |
| `.node-version` / `.nvmrc` | Sürüm yöneticileri için düğüm sürümü pinleri                                                   |
| `flake.nix` / `flake.lock` | Nix dev kabuğu ve kilidi                                                                       |
| `Makefile`                 | npm komut dosyalarına yetki veren `make` kısayolları                                           |

### TypeScript, Next.js ve dokümanlar derlemesi

| Dosya                                     | Amaç                                                                               |
| ----------------------------------------- | ---------------------------------------------------------------------------------- |
| `tsconfig.json`                           | Temel TypeScript yapılandırması ve yol takma adları (`@/*`, `@omniroute/open-sse`) |
| `tsconfig.typecheck-core.json`            | `npm run typecheck:core` dilimi                                                    |
| `tsconfig.typecheck-noimplicit-core.json` | `npm run typecheck:noimplicit:core` (katı `noImplicitAny`) dilimi                  |
| `tsconfig.typecheck-api.json`             | API rota tipi kontrol dilimi (`scripts/check/check-api-typecheck.mjs`)             |
| `tsconfig.typecheck-dashboard.json`       | Kontrol paneli yazım denetimi dilimi (`npm run check:dashboard-typecheck`)         |
| `tsconfig.build.json`                     | Üretim tipi kontrolü (`npm run typecheck:build`, `check:build-typecheck`)          |
| `tsconfig.mitm.json`                      | `scripts/build/buildMitm.mjs` tarafından kullanılan MITM build yapılandırması      |
| `next.config.mjs`                         | Next.js 16 yapılandırması (bağımsız çıktı, derleme profili takma adları)           |
| `source.config.ts`                        | Fumadocs `defineDocs` yapılandırması: hangi `docs/` bölümleri `/docs` derlenir     |
| `postcss.config.mjs`                      | PostCSS / Tailwind boru hattı                                                      |

### Tüy bırakma ve biçimlendirme

| Dosya                                     | Amaç                                                                                                                |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `eslint.config.mjs`                       | Ana ESLint düz yapılandırması (`npm run lint`, `config/quality/eslint-suppressions.json` ile)                       |
| `eslint.complexity-ratchets.config.mjs`   | Tek ESLint geçişinde karmaşıklık ve bilişsel karmaşıklık mandalları tarafından kullanılan bağımsız yapılandırma     |
| `eslint.complexity.config.mjs`            | Yalnızca çekirdek `complexity` + `max-lines-per-function` ile bağımsız yapılandırma (testler tarafından kullanılır) |
| `prettier.config.mjs` / `.prettierignore` | Prettier kuralları ve istisnalar                                                                                    |
| `.editorconfig`                           | Düzenleyici varsayılanları (2 boşluklu girinti)                                                                     |
| `.markdownlint.json`                      | Tavsiye niteliğindeki indirim tüyosu (`npm run lint:md`)                                                            |
| `.vale.ini`                               | Tavsiye niteliğinde düzyazı tüyü (`npm run lint:prose`), `.vale/` kelime dağarcığı                                  |

### Testler, değerlendirme ve kapsam

| Dosya                         | Amaç                                                                                                   |
| ----------------------------- | ------------------------------------------------------------------------------------------------------ |
| `vitest.config.ts`            | jsdom Vitest suite: `npm run test:vitest:ui` (kontrol paneli `.tsx`, kancalar, memory/skills testleri) |
| `vitest.mcp.config.ts`        | Düğüm Vitest paketi: `npm run test:vitest` (MCP sunucusu, autoCombo, birleşik, API `.spec.ts`)         |
| `vitest.quarantine.config.ts` | `config/quality/vitest-exclusions.json` listelenen karantinaya alınmış dosyaları çalıştırır            |
| `vitest.e2e-live.config.ts`   | Canlı sunucu Vitest paketleri (`tests/e2e/ecosystem.test.ts`, `tests/e2e/protocol-clients.test.ts`)    |
| `playwright.config.ts`        | Playwright E2E (`tests/e2e/**/*.spec.ts`, `npm run test:e2e`)                                          |
| `stryker.conf.mjs`            | Stryker mutasyon testi (`npm run test:mutation`; `tap.testFiles` `mutate` hesaplar)                    |
| `stryker.disablebail.mjs`     | Test artıklığı ölçümü için kefaletsiz Stryker çeşidi                                                   |
| `promptfooconfig.yaml`        | Promptfoo LLM-güvenlik paketi                                                                          |
| `codecov.yml`                 | Codecov yama kapsamı ayarları                                                                          |

### Docker ve dağıtım

| Dosya                             | Amaç                                                                                        |
| --------------------------------- | ------------------------------------------------------------------------------------------- |
| `Dockerfile`                      | Çok aşamalı görüntü (`builder` → `runner-base` → `runner-web` / `runner-cli*`)              |
| `Dockerfile.bun`                  | Bun çalışma zamanındaki alternatif resim ( `docker-publish.yml` tarafından oluşturulmuştur) |
| `docker-compose.yml`              | Profillerle varsayılan oluşturma (temel, web, cli, ana bilgisayar, bellek, Cliproxyapi,…)   |
| `docker-compose.prod.yml`         | 20130 numaralı bağlantı noktasında ayrı üretim anlık görüntüsü örneği                       |
| `docker-compose.selfhost.yml`     | Tek komutlu geridöngü kendi kendine sunucu ( `.env.selfhost.example` ile eşleşir)           |
| `docker-compose.ollama-local.yml` | Docker OmniRoute ana makinedeki Ollama ile konuşuyor                                        |
| `.dockerignore`                   | Docker yapı bağlamı hariç tutmaları                                                         |
| `fly.toml`                        | Fly.io uygulama yapılandırması (bağlantı noktası 20128, `/data` birimi)                     |

### Güvenlik, tedarik zinciri ve depo botları

| Dosya                                        | Amaç                                                                                          |
| -------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `.gitleaks.toml`                             | gitleaks gizli tarama kuralları ve izin verilenler listeleri                                  |
| `.trivyignore`                               | Konteyner görüntüsü taraması için kabul edilen risk bastırmaları                              |
| `.zizmor.yml`                                | zizmor GitHub Eylemler güvenlik denetimi yapılandırması                                       |
| `socket.yml`                                 | Socket.dev uygulama yapılandırması (yol yok sayılır; CI kapısı değil)                         |
| `sonar-project.properties`                   | SonarQube/SonarCloud proje yapılandırması                                                     |
| `knip.json`                                  | Kullanılmayan files/exports/deps yapılandırmasını kırpın ( `npm run check:dead-code` besler)  |
| `.size-limit.json`                           | Paket boyutunda bütçeler                                                                      |
| `.mergify.yml`                               | Birleştirme kuyruğu yapılandırmasını birleştirme                                              |
| `.coderabbit.yaml`                           | CodeRabbit inceleme yapılandırması                                                            |
| `.cbmignore`                                 | Codebase-memory-mcp kod dizini için yoksayma listesi                                          |
| `.gitignore` / `.gitattributes` / `.mailmap` | Kuralları, komut dosyaları için LF satır sonlarını, standart yazar kimliklerini göz ardı edin |

### Ortam şablonları, durum ve yayınlar

| Dosya                       | Amaç                                                                         |
| --------------------------- | ---------------------------------------------------------------------------- |
| `.env.example`              | Şablon ilk kurulumda `.env` kopyalandı; env değişkenlerinin referans listesi |
| `.env.selfhost.example`     | `docker-compose.selfhost.yml` için şablon                                    |
| `.env.homolog.example`      | Homologasyon koşucusu için şablon (`npm run homolog`)                        |
| `.env.devin-bridge.example` | Devin köprüsü kurulumu için örnek env dosyası                                |
| `.i18n-state.json`          | Artımlı çeviri durumu (belge ve yerel ayar başına kaynak karmaları)          |
| `news.json`                 | Kontrol paneli tarafından okunan yerelleştirilmiş duyuru akışı (şema v2)     |

---

## `src/` — Next.js uygulaması

Yaklaşık 4.550 izlenen dosya. Yol takma adı `@/*` → `src/*`.

```
src/
├── app/                  # App Router: pages, layouts and route handlers (file-convention loaded)
│   ├── (dashboard)/      # Route group for the dashboard: dashboard/<section>/ pages + home widgets
│   ├── api/              # HTTP routes: v1/ (OpenAI-compatible), v1beta/ (Gemini-style), management routes
│   ├── docs/             # Embedded docs viewer (lib/openapi.generated.ts is generated)
│   ├── a2a/ .well-known/ # A2A JSON-RPC entry point and Agent Card discovery
│   ├── healthz/ livez/ readyz/ status/   # Health probes and status page
│   ├── landing/ login/ auth/ authorize/ callback/ connect/   # Public, auth and OAuth pages
│   ├── miniapp/          # Telegram Mini App page
│   └── 400/ … 503/       # Static HTTP error pages
├── lib/                  # Server-side libraries and domain modules (largest folder)
├── shared/               # Code shared by server and client: components, constants, validation, utils
├── sse/                  # Next.js side of the SSE pipeline: handlers/ (chat*), services/ (auth, leases, quotas)
├── mitm/                 # MITM / TPROXY capture: cert/, dns/, handlers/, targets/, inspector/, tproxy/ (C addon)
├── server/               # Server-only: authz/ (route guard pipeline), auth/, cors/, origin/, ws/
├── domain/               # Policy engine, fallback, cost rules, lockout, quota cache, assessment/
├── i18n/                 # next-intl: messages/ (67 locales), global-error-messages/ (generated), routeNamespaces.generated.json
├── store/                # Zustand client stores (theme, notifications, …)
├── hooks/                # Client hooks (live dashboard, compression preview, breaker health)
├── types/                # Ambient and shared type declarations
├── models/               # Compatibility barrel re-exporting db functions
├── middleware/           # promptInjectionGuard.ts (facade over the guardrail system)
├── scripts/              # backfillAggregation.ts (`npm run backfill-aggregation`)
├── proxy.ts              # Next.js 16 proxy: headless gate + authz pipeline for dashboard, /api and /v1-style paths
├── instrumentation.ts    # Next.js instrumentation hook (delegates Node-only work)
└── instrumentation-node.ts   # Node-only startup work
```

### `src/app/` — Uygulama Yönlendiricisi

| Yol                                                                 | Amaç                                                                                                                                                                                                           |
| ------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `app/api/v1/`                                                       | Herkese açık OpenAI uyumlu API: sohbet, tamamlamalar, yanıtlar, mesajlar, yerleştirmeler, resimler, ses, videolar, müzik, yeniden sıralama, denetlemeler, arama, dosyalar, gruplar, ws, modeller,…             |
| `app/api/v1beta/`                                                   | Gemini tarzı uç noktalar                                                                                                                                                                                       |
| `app/api/` (diğer klasörler)                                        | Yönetim ve yönetici yolları: sağlayıcılar, kombinasyonlar, ayarlar, anahtarlar, kullanım, günlükler, mcp, a2a, acp, bellek, beceriler, değerlendirmeler, web kancaları, tüneller, eklentiler, radar, araçlar,… |
| `app/api/tools/agent-bridge/`                                       | AgentBridge REST API — bkz [AGENTBRIDGE.md](../frameworks/AGENTBRIDGE.md)                                                                                                                                      |
| `app/api/tools/traffic-inspector/`                                  | Trafik Müfettişi REST API — bkz [TRAFFIC_INSPECTOR.md](../frameworks/TRAFFIC_INSPECTOR.md)                                                                                                                     |
| `app/(dashboard)/dashboard/`                                        | Kontrol paneli bölümü başına bir klasör (sağlayıcılar, kombinasyonlar, günlükler, kullanım, maliyetler, önbellek, sıkıştırma, bellek, oyun alanı, arama araçları, ayarlar, araçlar,…)                          |
| `app/(dashboard)/home/`                                             | Ana ekran ve widget'ları                                                                                                                                                                                       |
| `app/docs/`                                                         | `source.config.ts` listelenen Fumadocs bölümlerini görüntüleyen Doküman görüntüleyici                                                                                                                          |
| `app/layout.tsx`, `page.tsx`, `manifest.ts`, `globals.css`          | Kök düzeni, kök girişi (yönlendirmeler), PWA bildirimi, global CSS                                                                                                                                             |
| `app/error.tsx`, `global-error.tsx`, `not-found.tsx`, `loading.tsx` | Hata sınırları ve geri dönüşler                                                                                                                                                                                |

API rotaları `Route → CORS → Zod validation → optional auth → policy → handler` takip eder; [ARCHITECTURE.md](ARCHITECTURE.md) ve [API_REFERENCE.md'ye](../reference/API_REFERENCE.md) bakın.

Radar ekranları varsayılan olarak görünür durumdadır. Feed senkronizasyonu, Radar veya Ücretsiz Katmanlar ekranından izin alındıktan sonra başlar. Bkz. [Radar aktivasyonu](../frameworks/RADAR.md#flag-radar_enabled-default-off).

### `src/lib/` — sunucu kitaplıkları

Yaklaşık 90 alt klasör artı yaklaşık 90 üst düzey modül. Ana gruplar:

| Alan                               | Klasörler / dosyalar                                                                                                | Derin dalış                                                                                                                                    |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Veritabanı                         | `db/` — alan modülleri, `migrations/`, `adapters/`, `repositories/`, `migrationRunner/`                             | [`src/lib/db/AGENTS.md`](../../src/lib/db/AGENTS.md), [DATABASE_GUIDE.md](../ops/DATABASE_GUIDE.md)                                            |
| Kullanım, kota ve harcama          | `usage/`, `quota/`, `spend/`                                                                                        | [QUOTA_SHARE.md](../routing/QUOTA_SHARE.md), [COST_TRACKING.md](../guides/COST_TRACKING.md)                                                    |
| Sağlayıcılar ve modeller           | `providers/`, `providerModels/`, `modelValidation/`, `catalog/`, `radar/`, `freeProxyProviders/`                    | [RADAR.md](../frameworks/RADAR.md), [MODEL-VALIDATION.md](../guides/MODEL-VALIDATION.md)                                                       |
| OAuth ve kimlik bilgileri          | `oauth/` (sağlayıcılar/, hizmetler/, yardımcılar/), `zed-oauth/`, `copilot/`, `cursor/`, `credentialHealth/`        | `resolvePublicCred()` (operatör belgesi, kamuya açıklanmaz)                                                                                    |
| Güvenlik ve yönetim                | `guardrails/`, `compliance/`, `pii/`, `security/`                                                                   | [GUARDRAILS.md](../security/GUARDRAILS.md), [COMPLIANCE.md](../security/COMPLIANCE.md)                                                         |
| Temsilci özellikleri               | `a2a/`, `acp/`, `cloudAgent/`, `memory/`, `skills/`, `agentSkills/`                                                 | [AGENT_PROTOCOLS_GUIDE.md](../frameworks/AGENT_PROTOCOLS_GUIDE.md), [MEMORY.md](../frameworks/MEMORY.md), [SKILLS.md](../frameworks/SKILLS.md) |
| Eklentiler ve hizmetler            | `plugins/`, `services/` (yerleşik hizmet yükleyicileri ve denetçisi)                                                | [PLUGINS.md](../frameworks/PLUGINS.md), [EMBEDDED-SERVICES.md](../frameworks/EMBEDDED-SERVICES.md)                                             |
| Yönlendirme ve dayanıklılık        | `combos/`, `routing/`, `resilience/`, `reasoningRouting/`, `promptCache/`                                           | [RESILIENCE_GUIDE.md](RESILIENCE_GUIDE.md)                                                                                                     |
| Proxy'ler ve ağ oluşturma          | `proxyHealth/`, `proxySubscription/`, `proxyRelay/`, `proxyEvents/`, tünel modülleri                                | [PROXY_GUIDE.md](../ops/PROXY_GUIDE.md), [TUNNELS_GUIDE.md](../ops/TUNNELS_GUIDE.md)                                                           |
| İşler ve zamanlama                 | `jobs/`, `jobRegistry/`, `warmupScheduler/`                                                                         |                                                                                                                                                |
| Gözlemlenebilirlik ve dışa aktarma | `monitoring/`, `logExport/`, `webhooks/`, `audit/`, `events/`                                                       | [LOG-EXPORT.md](../frameworks/LOG-EXPORT.md), [WEBHOOKS.md](../frameworks/WEBHOOKS.md)                                                         |
| CLI ve IDE entegrasyonu            | `cliTools/`, `cli-helper/`, `vscode/`, `inspector/`, `versionManager/`                                              | [CLI-TOOLS.md](../reference/CLI-TOOLS.md), [VSCODE-COPILOT.md](../guides/VSCODE-COPILOT.md)                                                    |
| Bağlam kaynakları                  | `localCorpus/`, `notion/`, `obsidian/`                                                                              | [LOCAL_CORPUS_CONTEXT.md](../frameworks/LOCAL_CORPUS_CONTEXT.md)                                                                               |
| Diğer özellikler                   | `evals/`, `playground/`, `gamification/`, `telegram/`, `conductor/`, `batches/`, `deploy/`, `transfer/`, `sync/`, … | [EVALS.md](../frameworks/EVALS.md), [PLAYGROUND_STUDIO.md](../frameworks/PLAYGROUND_STUDIO.md)                                                 |

Bilmeye değer üst düzey modüller:

| Dosya                                                          | Amaç                                                                 |
| -------------------------------------------------------------- | -------------------------------------------------------------------- |
| `cacheLayer.ts`, `idempotencyLayer.ts`, `semanticCache.ts`     | Yanıt önbelleğe alma ve geçicilik                                    |
| `webhookDispatcher.ts`                                         | HMAC imzalı web kancası teslimi                                      |
| `cloudflaredTunnel.ts`, `ngrokTunnel.ts`, `tailscaleTunnel.ts` | Tünel yöneticileri                                                   |
| `tokenHealthCheck*.ts`, `tokenRefreshCircuit.ts`               | Arka plan kimlik bilgisi sağlık kontrolleri ve yenileme devresi      |
| `streamingPiiTransform.ts`, `streamingCredentialTransform.ts`  | Akış yanıtı temizleyicileri                                          |
| `gracefulShutdown.ts`, `serverLifecycle.ts`                    | Süreç yaşam döngüsü                                                  |
| `*.stub.ts`                                                    | `next.config.mjs` takma adlarla değiştirilen yapı profili taslakları |

### `src/lib/db/` — veritabanı

| Yol                   | Amaç                                                                                                                                 |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `db/core.ts`          | `getDbInstance()` singleton (WAL günlük kaydı)                                                                                       |
| `db/migrations/`      | Numaralandırılmış, bağımsız `.sql` geçişleri (yazma sırasında 236 dosya; `check-migration-numbering.mjs` numaralandırmayı korur)     |
| `db/migrationRunner/` | Taşıma koşucusu                                                                                                                      |
| `db/adapters/`        | SQLite sürücü adaptörleri (better-sqlite3, node:sqlite, bun:sqlite, sql.js)                                                          |
| `db/repositories/`    | SQLite deposu uygulamaları (kombinasyonlar, oyun alanı ön ayarları, yönlendirme yapılandırması)                                      |
| `db/<domain>.ts`      | Yaklaşık 175 etki alanı modülü (sağlayıcılar, kombinasyonlar, apiKeys, ayarlar, kullanım,…) — bunları her zaman doğrudan içe aktarır |

### `src/domain/`, `src/server/`, `src/shared/`

| Yol                                                            | Amaç                                                                                                                                                     |
| -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `domain/policyEngine.ts`                                       | Politika motoru                                                                                                                                          |
| `domain/fallbackPolicy.ts`, `lockoutPolicy.ts`, `costRules.ts` | Geri dönüş kararları, kilitleme politikası, maliyet kuralları                                                                                            |
| `domain/quotaCache*.ts`, `quotaSnapshot*.ts`                   | Kota önbelleği ve anlık görüntü kalıcılığı                                                                                                               |
| `domain/assessment/`                                           | Model değerlendirmesi (değerlendirici, kategorize edici, kendini iyileştirici)                                                                           |
| `server/authz/`                                                | Yetkilendirme hattı ve rota koruması (`routeGuard.ts`) — bkz. [AUTHZ_GUIDE.md](AUTHZ_GUIDE.md), [ROUTE_GUARD_TIERS.md](../security/ROUTE_GUARD_TIERS.md) |
| `server/origin/`, `server/cors/`                               | Public/MCP/WS köken çözünürlüğü ve CORS — bkz [CORS.md](../security/CORS.md)                                                                             |
| `server/ws/`                                                   | Canlı kontrol paneli WebSocket sunucusu                                                                                                                  |
| `shared/components/`                                           | `packages/ui-kit` — üzerindeki kontrol paneli bileşenleri ve bağdaştırıcıları bkz. [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)                                  |
| `shared/constants/`                                            | Sağlayıcı kataloğu (`providers.ts`), yönlendirme stratejileri, CLI araçları, simge haritası, yukarı akış başlığı reddetme listesi,…                      |
| `shared/validation/`                                           | Zod şemaları ve doğrulama yardımcıları                                                                                                                   |
| `shared/utils/`                                                | Devre kesici, API anahtarı kimlik doğrulaması, zaman aşımlarını getirme, özellik işaretleri,…                                                            |
| `shared/middleware/`, `network/`, `services/`, `hooks/`        | Sohbete giriş ara yazılımı, ağ yardımcıları, istemci hizmetleri, React kancaları                                                                         |

---

## `open-sse/` — akış motoru çalışma alanı

npm çalışma alanı `@omniroute/open-sse` (yaklaşık 2.390 izlenen dosya). İstek işlemeyi ve sağlayıcı yürütmeyi yapar. Genel Bakış: [OPEN_SSE_ARCHITECTURE.md](../frameworks/OPEN_SSE_ARCHITECTURE.md).

```
open-sse/
├── handlers/       # Request handlers: chatCore.ts + chatCore/, responses, embeddings, audio, imageGeneration/,
│                   #   videoGeneration/, search/, fal/, mediaGeneration/, sseParser/, responseSanitizer/, …
├── executors/      # Provider-specific HTTP dispatch, registered in executors/registry.ts; base/ holds shared recovery helpers
├── translator/     # Format conversion: request/, response/, helpers/, image/, registry.ts, bootstrap.ts
├── transformer/    # responsesTransformer.ts (Responses API ↔ Chat Completions TransformStream)
├── services/       # Combo routing, rate limits, fallback, caching, usage, token refresh, compression (see below)
├── config/         # Provider registry (config/providers/registry/<id>/), constants, model/media registries
├── mcp-server/     # MCP server: tools/, schemas/, toolSearch/, transports, audit, scopes, __tests__/
├── utils/          # Stream, error, TLS, proxy-fetch and logging utilities
├── vendor/         # codex-chatgpt-web/ — vendored adapter (provenance in vendor.json)
├── lib/            # DeepSeek proof-of-work worker and hash
├── shared/         # zedAuth.ts
├── index.ts        # Workspace entry
└── package.json · tsconfig.json · types.d.ts
```

### `open-sse/services/`

| Yol                                                                                            | Amaç                                                                                                                                                               |
| ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `combo.ts` + `combo/`                                                                          | Birleşik yönlendirme stratejileri — bkz [AUTO-COMBO.md](../routing/AUTO-COMBO.md)                                                                                  |
| `autoCombo/`                                                                                   | Otomatik Kombo puanlama ve mod paketleri                                                                                                                           |
| `accountFallback.ts` + `accountFallback/`                                                      | Bağlantı bekleme süresi ve model kilitleme — bkz [.RESILIENCE_GUIDE.md](RESILIENCE_GUIDE.md)                                                                       |
| `rateLimitManager.ts` + `rateLimitManager/`                                                    | Hız sınırı izleme ve başlık ayrıştırma                                                                                                                             |
| `compression/`                                                                                 | Sıkıştırma motorları (`engines/`), kural paketleri (`rules/`), `eval/`, `harness/`, `riskGate/` — bkz [.COMPRESSION_GUIDE.md](../compression/COMPRESSION_GUIDE.md) |
| `tokenRefresh/`, `usage/`, `cache/`, `admission/`, `sessionPool/`, `codexAccount/`, `routing/` | Belirteç yenileme, kullanım muhasebesi, önbelleğe alma, giriş yolları, oturum havuzları, Codex hesapları, yönlendirme yardımcıları                                 |
| `__tests__/`                                                                                   | Ortak konumlu Vitest paketleri ( Vitest yapılandırmaları tarafından toplanır)                                                                                      |
| `AGENTS.md`                                                                                    | Bu klasör için temsilci kılavuzu                                                                                                                                   |

Desen: `X/` klasörünün yanındaki büyük `X.ts` modülü, modülün daha küçük dosyalara bölündüğü anlamına gelir (`handlers/chatCore.ts` + `handlers/chatCore/`, `services/combo.ts` + `services/combo/`).

### `open-sse/mcp-server/`

| Yol                   | Amaç                                                                             |
| --------------------- | -------------------------------------------------------------------------------- |
| `server.ts`           | MCP sunucusu yaşam döngüsü                                                       |
| `httpTransport.ts`    | Akış yapılabilir HTTP ve SSE aktarımları                                         |
| `scopeEnforcement.ts` | Araç bazında kapsam kontrolleri                                                  |
| `audit.ts`            | Araç çağrısı denetim günlüğü                                                     |
| `schemas/`            | Araç tanımları ve kapsamları                                                     |
| `tools/`              | Araç uygulamaları (bellek, beceriler, sıkıştırma,…)                              |
| `toolSearch/`         | Araç arama                                                                       |
| `README.md`           | İç mimari notları; kataloğun tamamı [MCP-SERVER.md](../frameworks/MCP-SERVER.md) |

---

## `packages/` — npm çalışma alanları

| Yol                      | Amaç                                                                                                                                                                                                                                                                                                                                                                            |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/ui-kit/`       | `@omniroute/ui-kit`: kaynak olarak tüketilen Keak CI UI Kitinin satıcı tarafından sağlanan anlık görüntüsü. `UPSTREAM.md` yukarı akış taahhüdünü sabitler, `PATCHES.md` yerel yamaları listeler. `src/` yalnızca `scripts/dev/sync-ui-kit.sh` tarafından senkronize edilir ve `npm run check:ui-kit-snapshot` tarafından korunur. [DESIGN_SYSTEM.md'ye](DESIGN_SYSTEM.md) bakın |
| `packages/browser-pool/` | `@omniroute/browser-pool`: tarayıcı havuzu arayüzleri ve uygulaması (`packages/browser-pool/src/index.ts`, `packages/browser-pool/src/interfaces.ts`). `workspaces` listelenmiştir; ağ geçidi tarafından kullanılan çalışma zamanı tarayıcı havuzu `open-sse/services/` bulunur                                                                                                 |

## `@omniroute/` — ayrı olarak yayınlanan paketler

Bunlar npm çalışma alanları değil. Her birinin kendi `package.json` ve kilit dosyası vardır; klasör `omniroute` tarball'ında (`files: ["@omniroute/"]`) gönderilir.

| Yol                              | Amaç                                                                                                                                                             |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@omniroute/opencode-plugin/`    | OpenCode eklentisi (model keşfi, `/connect` kimlik doğrulaması); `omniroute setup-opencode` — tarafından kullanılır bkz [OPENCODE.md](../frameworks/OPENCODE.md) |
| `@omniroute/opencode-plugin-v2/` | v2 Promise için OpenCode eklentisi API — bkz [OPENCODE-V2-PLUGIN.md](../guides/OPENCODE-V2-PLUGIN.md)                                                            |
| `@omniroute/opencode-provider/`  | Statik yapılandırma oluşturucu; kendi `package.json` `opencode-plugin` lehine kullanımdan kaldırılmış olarak işaretlendi                                         |

---

## `bin/` — CLI ve işlem komut dosyaları

| Yol                                                                         | Amaç                                                                                                     |
| --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `omniroute.mjs`                                                             | Ana CLI girişi (`omniroute serve`, `setup`, `doctor`, `providers`, `combo`, …)                           |
| `reset-password.mjs`                                                        | `omniroute-reset-password` ikili                                                                         |
| `mcp-server.mjs`                                                            | MCP stdio giriş noktası                                                                                  |
| `antigravity-bridge.mjs`, `chatgpt-web-codex-mcp.mjs`                       | Yardımcı köprü / MCP giriş noktaları                                                                     |
| `aliasResolver.mjs`, `aliasResolverHook.mjs`                                | ESM küresel kurulumlar için tsconfig yol takma adlarını eşleştiren kancayı çözer                         |
| `nodeRuntimeSupport.mjs`                                                    | Desteklenen Node.js sürüm kontrolü                                                                       |
| `snapshot-data.sh`, `restore-data.sh`, `restore-policies.sh`, `rollback.sh` | Kendi kendine barındırılan olay kurtarma komut dosyaları ( `_ops-common.sh` paylaş)                      |
| `cold-start-bench.sh`                                                       | Soğuk başlangıç karşılaştırması — bkz. [PERF_BASELINE.md](../ops/PERF_BASELINE.md)                       |
| `cli/commands/`                                                             | CLI komutu başına bir modül ( `setup-*` entegrasyonları dahil yaklaşık 100)                              |
| `cli/api-commands/`                                                         | `docs/openapi.yaml` `npm run build:cli-api` — tarafından oluşturuldu, düzenlemeyin                       |
| `cli/locales/`                                                              | CLI mesaj katalogları (67 yerel ayar)                                                                    |
| `cli/tui/`, `cli/tui-components/`                                           | Terminal UI                                                                                              |
| `cli/tray/`                                                                 | Sistem tepsisi ve otomatik başlatma (Windows PowerShell arka uç, macOS/Linux sistem tepsisi)             |
| `cli/runtime/`                                                              | Yerel çalışma zamanı çözünürlüğü (`sqliteRuntime.mjs`, `magicBytes.mjs`), süreç sorumlusu                |
| `cli/*.mjs`                                                                 | Paylaşılan yardımcılar (args, API istemcisi, veri dizini, şifreleme, sağlayıcı deposu, ayarlar deposu,…) |
| `cli/README.md`, `cli/CONVENTIONS.md`                                       | CLI içleri ve kuralları                                                                                  |

Bkz. [CLI-TOOLS.md](../reference/CLI-TOOLS.md) ve [CLI-COMPANION.md](../guides/CLI-COMPANION.md).

## `electron/` — masaüstü uygulaması

| Yol                                                        | Amaç                                                                               |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `main.js`                                                  | Electron ana süreci (pencere, yerleşik sunucu, tepsi, güncellemeler)               |
| `preload.js`                                               | IPC köprüsü oluşturucuya açık                                                      |
| `lib/`                                                     | Pencere yaşam döngüsü, sunucu hazırlığı, sağlık gözlemcisi, uzak sunucu tercihleri |
| `remoteServerPrompt*.js`, `assets/remoteServerPrompt.html` | Uzak sunucu istemi penceresi                                                       |
| `processTree.js`, `sqlite-inspection.js`                   | Alt süreç temizleme ve SQLite inceleme yardımcıları                                |
| `package.json` / `package-lock.json`                       | elektron oluşturucu yapılandırması ve Electron bağımlılıkları                      |
| `assets/`                                                  | Uygulama ve tepsi simgeleri (`.ico`, `.icns`, `.png`)                              |
| `README.md`                                                | Dahili notlar — bkz. [ELECTRON_GUIDE.md](../guides/ELECTRON_GUIDE.md)              |

## `public/` — statik varlıkları

| Yol                                         | Amaç                                                                                                                       |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `providers/`                                | Kimliğe (`/providers/<id>.svg`) göre yüklenen sağlayıcı logoları; `config/quality/provider-assets-provenance.jsonl` kaynak |
| `favicon.*`, `apple-touch-icon.*`, `icon-*` | Tarayıcı ve PWA simgeleri                                                                                                  |
| `sw.js`                                     | Hizmet çalışanı — bkz. [PWA_GUIDE.md](../guides/PWA_GUIDE.md)                                                              |
| `openapi.yaml`                              | `npm run gen:public-openapi` tarafından oluşturulan `docs/openapi.yaml` kopyası                                            |
| `images/`, `sponsors/`, `deyin.svg`         | Katman akışı diyagramları, sponsor banner'ı, README çizimi                                                                 |

## `skills/` — Temsilci Becerileri

46 beceri, her birinde `SKILL.md` (`cli-*`, `omni-*`, `config-codex-cli`, `ponytail`) artı `skills/README.md` bulunan bir klasör. `src/lib/agentSkills/catalog.ts` bunları çalışma zamanında okur ve `/api/agent-skills`, MCP ve A2A aracılığıyla kullanıma sunar. Çoğu bildirim `src/lib/agentSkills/generator.ts` tarafından oluşturulur (`scripts/skills/generate-agent-skills.mjs`; `npm run check:agent-skills-sync` sürüklenmeyi kontrol eder). Bkz [AGENT-SKILLS.md](../frameworks/AGENT-SKILLS.md).

---

## `scripts/` — yapısı, kapılar ve aletler

Yaklaşık 435 izlenen dosya. Yeni komut dosyaları `AGENTS.md` izin verdiği alt klasörlerden birine gider; tek seferlik kod `scripts/ad-hoc/` girer.

```
scripts/
├── check-permissions.sh   # Container ENTRYPOINT (copied to /app by the Dockerfile)
├── postinstall.mjs        # Native-runtime warm-up run after scripts/build/postinstall.mjs
├── start-ws-server.mjs    # Starts the live-dashboard WebSocket server as a separate process
├── build/                 # Build, standalone assembly, npm pack/publish, postinstall, MITM, Electron prep
├── check/                 # Quality gates behind most `npm run check:*` scripts; lib/ holds shared helpers
├── quality/               # Ratchets, gate manifest, impact map, mutation tooling, release acceptance
├── ci/                    # Steps invoked only by workflows (Docker publish, Release-Green, scanners)
├── dev/                   # Dev runners (run-next, Playwright/protocol/ecosystem runners) and runtime helpers shipped in the package
├── docs/                  # README SVG/diagram generators, OpenAPI module, provider reference, wiki sync
├── i18n/                  # UI and docs translation pipeline, coverage checks, glossary/, lib/
├── release/               # Changelog aggregation, contributors, merge train, LTS cut, publish verification
├── ops/                   # Canary deploy, OpenCode free relay, runner janitor, allowlist sync
├── perf/                  # Benchmarks and one-off performance A/B scripts
├── cli/                   # CLI tooling (API-command generator, SSO, CLI smoke tests, media MCP)
├── homolog/               # Homologation against a running instance + promptfoo config generation
├── features/              # Feature-triage engine and its lib/
├── router-eval/           # Offline router evaluation (`npm run eval:router*`)
├── compression/           # Compression benchmark (`npm run bench:compression`, runs on Bun)
├── compression-eval/      # Compression quality evaluation (`npm run eval:compression`)
├── devin-bridge/          # Shell entry points for the Devin bridge (build, launch, tests)
├── docker/                # Base-path patching for the standalone server inside containers
├── integrations/          # MarkItDown MCP launchers — see docs/integrations/MARKITDOWN_MCP.md
├── launchers/             # Double-click launchers and desktop-shortcut creators (Windows/macOS/Linux)
├── packs/                 # Optional-pack manifest and installer (shipped in the npm package)
├── test/                  # Live smoke scripts (combo-live, OpenCode/ChatGPT Web)
├── sre/                   # On-call rotation, log redaction, TCP close analyzer
├── vps/                   # Start/stop the release runner
├── skills/                # Agent Skills generator CLI
├── research/              # Free-tier budget card SVG generator
└── ad-hoc/                # One-shot diagnostics and migrations
```

Sık kullanılan giriş noktaları:

| Senaryo                                                             | Amaç                                                                                                           |
| ------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `dev/run-next.mjs`                                                  | `npm run dev` / `npm start` koşucusu                                                                           |
| `build/build-next-isolated.mjs`                                     | `npm run build` ve `npm run build:fast` yerel bağımlılık kontrolünden sonra Next.js oluşturur                  |
| `build/colocate-standalone.mjs`                                     | Next.js `npm run build` başarılı olduktan sonra bağımsız çalışanları paketler                                  |
| `build/prepublish.ts`                                               | `npm run build:cli`: npm `dist/` birleştirir                                                                   |
| `build/postinstall.mjs`                                             | npm `postinstall` kancası                                                                                      |
| `build/publicOpenApi.mjs`                                           | `npm run gen:public-openapi`                                                                                   |
| `docs/gen-provider-reference.ts`                                    | `npm run gen:provider-reference` ( PROVIDER_REFERENCE.md'yi yeniden oluşturur)                                 |
| `docs/gen-openapi-module.mjs`                                       | `npm run build:docs` ( `src/app/docs/lib/openapi.generated.ts` üretir)                                         |
| `i18n/run-translation.mjs`                                          | `npm run i18n:run` (belgelerin aynaları)                                                                       |
| `i18n/generate-route-namespaces.mjs`                                | `npm run gen:i18n-routes`                                                                                      |
| `release/aggregate-changelog.mjs`                                   | `changelog.d/` parçalarını `CHANGELOG.md` katlar                                                               |
| `check/check-fabricated-docs.mjs`                                   | `npm run check:fabricated-docs` (belge doğruluk kapısı)                                                        |
| `check/check-tracked-artifacts.mjs`                                 | `npm run check:tracked-artifacts` (izlenen kök `_*` yollarını engeller)                                        |
| `quality/check-quality-ratchet.mjs`                                 | `npm run quality:ratchet` ( `config/quality/` karşı metrik mandal)                                             |
| `dev/run-playwright-tests.mjs`                                      | `npm run test:e2e`                                                                                             |
| `dev/run-protocol-clients-tests.mjs`, `dev/run-ecosystem-tests.mjs` | `npm run test:protocols:e2e`, `npm run test:ecosystem`                                                         |
| `dev/new-worktree.sh`                                               | Yalıtılmış bir geliştirme çalışma ağacı oluşturur — bkz [.WORKTREE_ISOLATION.md](../ops/WORKTREE_ISOLATION.md) |
| `dev/sync-ui-kit.sh`                                                | `packages/ui-kit/src` sabitlenmiş bir yukarı akış işlemiyle senkronize eder                                    |

Kapı envanteri ve politikaları: [QUALITY_GATES.md](QUALITY_GATES.md).

## `config/` — versiyonlu konfigürasyon ve kapı durumu

| Yol                                      | Amaç                                                                                                                             |
| ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `i18n.json` / `i18n-schema.json`         | Desteklenen yerel ayarlar (yerel ayar sayısının kaynağı) ve şemaları                                                             |
| `payloadRules.json`                      | Yukarı akış yükü kuralları (`open-sse/services/payloadRules.ts`)                                                                 |
| `cli-tools-manifest.json`                | Bütünleştirilebilir CLI araçlarının bildirimi (`bin/cli/cli-manifest.mjs`)                                                       |
| `alibaba-free-tier-allowlist.json`       | Alibaba ücretsiz katmanlı model izin verilenler listesi                                                                          |
| `ci/toolchain.json`                      | CI araç zinciri versiyonları                                                                                                     |
| `quality/quality-baseline.json`          | Çok metrik cırcır temel çizgisi (kapsam, uyarılar, çoğaltma,…)                                                                   |
| `quality/*-baseline.json`                | Bireysel geçitler için dondurulmuş taban çizgileri (karmaşıklık, çoğaltma, dosya boyutu, yazım denetimi dilimleri, test keşfi,…) |
| `quality/*-allowlist.json`               | Gate izin verilenler listeleri (bağımlılıklar, lisanslar, AI ilişkilendirmesi, unutulan kardeş testleri,…)                       |
| `quality/eslint-suppressions.json`       | `npm run lint` tarafından uygulanan donmuş ESLint bastırmaları                                                                   |
| `quality/gate-manifest.json`             | Kapı manifestosu `scripts/quality/gate-manifest.mjs` tarafından kontrol edildi                                                   |
| `quality/vitest-exclusions.json`         | `vitest.quarantine.config.ts` için karantina envanteri                                                                           |
| `quality/skill-templates/`               | `scripts/quality/check-skill-contract.mjs` tarafından kontrol edilen kanonik SKILL.md şablonları                                 |
| `quality/release-acceptance.schema.json` | Yayın kabul kanıtı şeması — bkz [.QUALITY_EVIDENCE_CONTRACT.md](QUALITY_EVIDENCE_CONTRACT.md)                                    |
| `release/`                               | Değişiklik günlüğü mutabakatları ve wreq-js yerel bildirimi, lisans envanteri ve bildirimleri                                    |

## `changelog.d/` — değişiklik günlüğü parçaları

Bir PR `CHANGELOG.md` düzenlemek yerine bir parça ekler: `features/`, `fixes/` veya `maintenance/`, `<PR-number>-<slug>.md` adında. Yayınlanma zamanında `scripts/release/aggregate-changelog.mjs` bunları `CHANGELOG.md` katlar ve siler; `npm run check:changelog-integrity` bunları doğrular. Ayrıntılar `changelog.d/README.md`.

---

## `docs/` — genel belgeleri

`source.config.ts` listelenen bölümler `/docs` sitesinde derlenir (yalnızca operatörlere yönelik birkaç güvenlik sayfası hariç); `docs/meta.json` kenar çubuğu sırasını ayarlar. [README.md](../README.md) başlayın.

| Yol                | İçindekiler                                                                                                                                                                        |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `getting-started/` | Hızlı başlangıç, kendi kendine barındırma, sağlayıcılar, ücretsiz katmanlar, Otomatik Kombinasyon ve web çerezi kılavuzları                                                        |
| `guides/`          | Operatör ve geliştirici kılavuzları: kurulum, Docker, Electron, PWA, Termux, CLIs, i18n, sorun giderme, kullanım kılavuzu                                                          |
| `architecture/`    | Mimari, kod tabanı referansı, değişiklik tarifleri, yetkilendirme, esneklik, kalite kapıları, tasarım sistemi, bu harita                                                           |
| `reference/`       | API referansı, ortam değişkenleri, özellik işaretleri, CLI araçları, ücretsiz katmanlar, oluşturulan sağlayıcı referansı, kaldırılan sağlayıcılar                                  |
| `frameworks/`      | MCP, A2A, ACP, beceriler, bellek, eklentiler, bulut aracıları, web kancaları, değerlendirmeler, günlük aktarımı, Radar, Oyun Alanı,…                                               |
| `routing/`         | Otomatik Kombinasyon, akıl yürütme replay/routing, kota paylaşımı, abonelik merdiveni, katı sıfır maliyet,…                                                                        |
| `security/`        | Korkuluklar, hata giderme, CORS, SSO, çıkış politikası, rota koruma katmanları, tedarik zinciri,…                                                                                  |
| `compression/`     | Sıkıştırma kılavuzu, motorlar, RTK, kural formatı, dil paketleri, içerik düzenleme                                                                                                 |
| `ops/`             | Yayın akışı, dallanma, birleştirme dizisi, dağıtım (VM, Fly.io, Kubernetes), veritabanı, proxy'ler, çalışma ağaçları, Sert Kurallar ayrıntıları                                    |
| `providers/`       | Sağlayıcıya özel kılavuzlar (Claude Code, ChatGPT Web, Cursor, GitHub Copilot, …)                                                                                                  |
| `comparison/`      | alternatiflerle karşılaştırıldığında OmniRoute                                                                                                                                     |
| `integrations/`    | Entegrasyon notları (fal.ai native, MarkItDown MCP); `/docs` derlenmemiş                                                                                                           |
| `openapi.yaml`     | OpenAPI kaynağı; `src/app/docs/lib/openapi.generated.ts`, `public/openapi.yaml` ve `bin/cli/api-commands/` besler                                                                  |
| `diagrams/`        | Denizkızı kaynakları (`.mmd`), SVGs (`exported/`) ve `scripts/docs/gen-readme-*` README SVGs olarak dönüştürülmüştür                                                               |
| `assets/`          | Dil bayrağı SVGs ve diğer README varlıkları                                                                                                                                        |
| `screenshots/`     | README ve kılavuzlar tarafından kullanılan ekran görüntüleri                                                                                                                       |
| `i18n/`            | Çevrilmiş aynalar: kök belgeler ve bir `docs/` alt kümesi içeren yerel ayar başına bir klasör (66); `npm run i18n:run` tarafından üretilmiştir — bkz. [I18N.md](../guides/I18N.md) |
| üst düzey `*.md`   | `README.md` (belge dizini), `DEVELOPER-ENVIRONMENT.md` ve birkaç bağımsız not                                                                                                      |

Anahtar giriş noktaları: [ARCHITECTURE.md](ARCHITECTURE.md), [CODEBASE_DOCUMENTATION.md](CODEBASE_DOCUMENTATION.md), [MODIFICATION_SCENARIOS.md](MODIFICATION_SCENARIOS.md), [ENVIRONMENT.md](../reference/ENVIRONMENT.md), [PROVIDER_REFERENCE.md](../reference/PROVIDER_REFERENCE.md) ( `npm run gen:provider-reference` tarafından oluşturulmuştur).

---

## `tests/` — test paketleri

Yaklaşık 9.670 izlenen dosya. Test dosyaları proje köküne değil buraya aittir. İstisnalar: Vitest yapılandırmalarının topladığı, `src/` ve `open-sse/` aynı yerde bulunan `__tests__/` klasörleri.

| Yol                                                    | İçindekiler                                                                                                                                                                               | Koşucu                                                                                  |
| ------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `tests/unit/`                                          | Birim testleri (9.000'den fazla dosya): çoğu üst düzeyde, ayrıca etki alanı klasörleri (`ui/`, `compression/`, `build/`, `guardrails/`, `db/`, `cli/`, `api/`, `dashboard/`, `combo/`, …) | Düğüm testi çalıştırıcısı (`npm run test:unit`); `test:vitest:ui` aracılığıyla `*.tsx`  |
| `tests/unit/serial/`                                   | CPU'ya duyarlı testler eşzamanlılık 1 ile çalıştırılır                                                                                                                                    | `npm run test:unit:serial`                                                              |
| `tests/unit/autoCombo/`, `tests/unit/api/**/*.spec.ts` | Birim ağacının içindeki Vitest süitleri                                                                                                                                                   | `npm run test:vitest`                                                                   |
| `tests/integration/`                                   | Çoklu modül ve DB entegrasyon testleri; `combo-matrix/`, `combo-live/`, `services/`                                                                                                       | `npm run test:integration`, `test:combo:matrix`, `test:combo:live`, `test:services:int` |
| `tests/e2e/`                                           | Playwright `*.spec.ts` + canlı süitler `ecosystem.test.ts`, `protocol-clients.test.ts`                                                                                                    | `npm run test:e2e`, `test:ecosystem`, `test:protocols:e2e`                              |
| `tests/boundary/`                                      | Çalışan bir örneğe karşı `*.live.test.ts`                                                                                                                                                 | `npm run test:boundary:live`                                                            |
| `tests/homolog/`                                       | Homologasyon paketleri (`api/`, `ui/` kendi Playwright yapılandırmasıyla)                                                                                                                 | `npm run homolog` — bkz [HOMOLOGATION.md](../ops/HOMOLOGATION.md)                       |
| `tests/load/`                                          | Komut dosyalarını yükleyin ve ıslatın (k6)                                                                                                                                                | Gecelik esneklik iş akışı                                                               |
| `tests/_setup/`                                        | `--import` / kurulum dosyaları (yalıtılmış veri dizini, çıkış koruması, Vitest UI çoklu doldurmaları)                                                                                     | Koşucular tarafından yüklendi                                                           |
| `tests/_helpers/`, `tests/helpers/`                    | Paylaşılan test yardımcıları (altın anlık görüntüler, yönetim oturumu,…)                                                                                                                  | Testlerle içe aktarıldı                                                                 |
| `tests/fixtures/`                                      | Fikstür verileri ve alt proses fikstürleri                                                                                                                                                | Testlerle içe aktarıldı                                                                 |
| `tests/snapshots/`                                     | `tests/helpers/goldenSnapshot.ts` için altın dosyalar                                                                                                                                     | Testlerle içe aktarıldı                                                                 |
| `tests/manual/`                                        | manuel REST çağrıları için `.http` dosyaları                                                                                                                                              | Manuel                                                                                  |
| `tests/security/`                                      | Güvenlik kabuğu komut dosyaları                                                                                                                                                           | Manuel / birim test fikstürleri                                                         |
| `tests/types/`                                         | Tip düzeyinde sözleşme fikstürleri                                                                                                                                                        | —                                                                                       |

Tam matris: `CONTRIBUTING.md` → "Çalışan Testler" ve [COVERAGE_PLAN.md](../ops/COVERAGE_PLAN.md).

---

## `deploy/` — Kubernetes

| Yol                                                | Amaç                                                                                                                 |
| -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `deploy/helm/omniroute/`                           | Dümen şeması (`Chart.yaml`, `values.yaml`, dağıtım, hizmet, giriş, PVC, gizli, yapılandırma haritası için şablonlar) |
| `deploy/kubernetes/base/`                          | Tabanı özelleştirin (ad alanı, dağıtım, hizmet, PVC, configmap, `secret.example.yaml`)                               |
| `deploy/kubernetes/overlays/k3s/`, `overlays/k8s/` | Kümeye özgü katmanlar (giriş, depolama sınıfı, kaynaklar, yoklamalar)                                                |

[KUBERNETES_DEPLOYMENT_GUIDE.md'ye](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md) bakın.

## `docker/` — yardımcı görselleri

| Yol                                 | Amaç                                                                                                                             |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `docker/chatgpt-web-codex-browser/` | ChatGPT Web yürütücüsü — için CDP proxy'sine sahip başsız tarayıcı görüntüsü, bkz. [CHATGPT_WEB.md](../providers/CHATGPT_WEB.md) |
| `docker/devin-bridge/`              | Devin köprü görüntüsü, dosya oluşturma, modeller ve ağ koruması                                                                  |
| `docker/vnc-browser/`               | Etkileşimli tarayıcı oturumları için VNC Chromium                                                                                |

Ana görüntü kök `Dockerfile`; [DOCKER_GUIDE](../guides/DOCKER_GUIDE.md) bakın.

## `contrib/` — topluluk tarifleri (resmi olarak desteklenmiyor)

| Yol                     | Amaç                                                                                                                                      |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `contrib/podman/`       | Podman dörtlüleri (konteyner, hacim, ağ, Redis)                                                                                           |
| `contrib/vps/`          | VPS `compose.yaml` + `.env.example`                                                                                                       |
| `contrib/windows/`      | Windows ödemesinden çalıştırmak için `.bat` başlatıcıları                                                                                 |
| `contrib/session-sync/` | üçüncü taraf oturum senkronizasyonu tarayıcı uzantısı için README — bkz. [SESSION-SYNC-EXTENSION.md](../guides/SESSION-SYNC-EXTENSION.md) |

## `examples/`

| Yol                             | Amaç                                                                               |
| ------------------------------- | ---------------------------------------------------------------------------------- |
| `examples/omniroute-cmd-hello/` | Minimal komut eklentisi — bkz [PLUGINS.md](../frameworks/PLUGINS.md)               |
| `examples/plugins/`             | Örnek eklentiler: langfuse, request-logger, tema yöneticisi, hoş geldiniz banner'ı |
| `examples/quickstart/`          | İstemci parçacıkları: curl, Node.js (axios), PHP, Python                           |

---

## `.github/` — GitHub entegrasyonu

| Yol                                                          | Amaç                                                                                                                                                                                                                                                                           |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `.github/workflows/`                                         | CI (`ci.yml`, `quality.yml`, `build.yml`), güvenlik taramaları (`codeql.yml`, `semgrep.yml`, `scorecard.yml`, `dast-smoke.yml`), planlanmış `nightly-*.yml` paketleri, yayınlama (`npm-publish.yml`, `docker-publish.yml`, `electron-release.yml`), sürüm ve bakım iş akışları |
| `.github/actions/npm-ci-retry/`                              | Bileşik eylem: önbellek ve yeniden deneme ile `npm ci`                                                                                                                                                                                                                         |
| `.github/actions/prepare-unit-storage/`                      | Bileşik eylem: koşucunun disk alanını boşaltır, ardından bağımlılıkları yükler                                                                                                                                                                                                 |
| `.github/ISSUE_TEMPLATE/`                                    | Hata, özellik ve test kapsamı sorun formları                                                                                                                                                                                                                                   |
| `.github/pull_request_template.md`, `PULL_REQUEST_TEMPLATE/` | Varsayılan PR şablonu artı bugfix/feature çeşitleri                                                                                                                                                                                                                            |
| `.github/CODEOWNERS`, `FUNDING.yml`, `dependabot.yml`        | Kod sahipleri, sponsorluk bağlantıları, bağımlılık güncellemeleri                                                                                                                                                                                                              |
| `.github/labels.yml`                                         | `npm run labels:sync` tarafından uygulanan etiket tanımları                                                                                                                                                                                                                    |
| `.github/copilot-instructions.md`                            | GitHub Copilot talimatları (bir aracı-talimat yüzeyi)                                                                                                                                                                                                                          |

CI iş haritası: [QUALITY_GATES.md](QUALITY_GATES.md).

## `.husky/` — git kancaları

| Dosya        | Amaç                                                                                                                                                                                                     |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pre-commit` | Git kimlik kontrolü, tüy bırakmayan aşamalı, geçit bildirimi, doküman senkronizasyonu, herhangi bir bütçeye uygun, tür ölçeğinde mandal, izlenen yapıtlar ve kullanıcı arayüzü anlık görüntü kontrolleri |
| `commit-msg` | taahhüt mesajında `scripts/check/check-ai-attribution.mjs`                                                                                                                                               |
| `pre-push`   | Kasıtlı olarak hafif: 0'dan çıkan bir PATH/npm akıl sağlığı kontrolü                                                                                                                                     |

`.husky/_/` kanca çalışma zamanı kurulum sırasında oluşturulur ve izlenmez.

---

## Gezinme ipuçları

- **Yeni katkıda bulunan mı var?** `CONTRIBUTING.md` → `AGENTS.md` → [ARCHITECTURE.md](ARCHITECTURE.md) → [CODEBASE_DOCUMENTATION.md](CODEBASE_DOCUMENTATION.md).
- **Yaygın bir şeyi değiştirmek** (sağlayıcı, rota, DB modülü, MCP aracı, A2A becerisi)? [MODIFICATION_SCENARIOS.md'yi](MODIFICATION_SCENARIOS.md) takip edin.
- **Sağlayıcı mı ekliyorsunuz?** Önce [REMOVED_PROVIDERS.md](../reference/REMOVED_PROVIDERS.md) dosyasını kontrol edin, ardından [PROVIDER_REFERENCE.md](../reference/PROVIDER_REFERENCE.md) dosyasını çapraz kontrol edin.
- **Yerel olarak mı çalışıyorsunuz?** [SETUP_GUIDE.md](../guides/SETUP_GUIDE.md).
- **Konuşlandırılıyor musunuz?** [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md), [SELF_HOST_GUIDE.md](../getting-started/SELF_HOST_GUIDE.md), [VM_DEPLOYMENT_GUIDE.md](../ops/VM_DEPLOYMENT_GUIDE.md), [FLY_IO_DEPLOYMENT_GUIDE.md](../ops/FLY_IO_DEPLOYMENT_GUIDE.md), [KUBERNETES_DEPLOYMENT_GUIDE.md](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).
- **Serbest bırakılıyor mu?** [RELEASE_CHECKLIST.md](../ops/RELEASE_CHECKLIST.md).
- **Kalite kapısı başarısız mı oldu?** [QUALITY_GATES.md](QUALITY_GATES.md) ve [QUALITY_GATE_PLAYBOOK.md](../ops/QUALITY_GATE_PLAYBOOK.md).

# Repository Map (Azərbaycan dili)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/REPOSITORY_MAP.md) · 🇪🇹 [am](../../../am/docs/architecture/REPOSITORY_MAP.md) · 🇸🇦 [ar](../../../ar/docs/architecture/REPOSITORY_MAP.md) · 🇧🇬 [bg](../../../bg/docs/architecture/REPOSITORY_MAP.md) · 🇧🇩 [bn](../../../bn/docs/architecture/REPOSITORY_MAP.md) · 🇧🇦 [bs](../../../bs/docs/architecture/REPOSITORY_MAP.md) · 🇨🇿 [cs](../../../cs/docs/architecture/REPOSITORY_MAP.md) · 🇩🇰 [da](../../../da/docs/architecture/REPOSITORY_MAP.md) · 🇩🇪 [de](../../../de/docs/architecture/REPOSITORY_MAP.md) · 🇬🇷 [el](../../../el/docs/architecture/REPOSITORY_MAP.md) · 🇪🇸 [es](../../../es/docs/architecture/REPOSITORY_MAP.md) · 🇪🇪 [et](../../../et/docs/architecture/REPOSITORY_MAP.md) · 🇮🇷 [fa](../../../fa/docs/architecture/REPOSITORY_MAP.md) · 🇫🇮 [fi](../../../fi/docs/architecture/REPOSITORY_MAP.md) · 🇫🇷 [fr](../../../fr/docs/architecture/REPOSITORY_MAP.md) · 🇮🇪 [ga](../../../ga/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [gu](../../../gu/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [ha](../../../ha/docs/architecture/REPOSITORY_MAP.md) · 🇮🇱 [he](../../../he/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [hi](../../../hi/docs/architecture/REPOSITORY_MAP.md) · 🇭🇷 [hr](../../../hr/docs/architecture/REPOSITORY_MAP.md) · 🇭🇺 [hu](../../../hu/docs/architecture/REPOSITORY_MAP.md) · 🇦🇲 [hy](../../../hy/docs/architecture/REPOSITORY_MAP.md) · 🇮🇩 [id](../../../id/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [ig](../../../ig/docs/architecture/REPOSITORY_MAP.md) · 🇮🇹 [it](../../../it/docs/architecture/REPOSITORY_MAP.md) · 🇯🇵 [ja](../../../ja/docs/architecture/REPOSITORY_MAP.md) · 🇬🇪 [ka](../../../ka/docs/architecture/REPOSITORY_MAP.md) · 🇰🇭 [km](../../../km/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [kn](../../../kn/docs/architecture/REPOSITORY_MAP.md) · 🇰🇷 [ko](../../../ko/docs/architecture/REPOSITORY_MAP.md) · 🇱🇹 [lt](../../../lt/docs/architecture/REPOSITORY_MAP.md) · 🇱🇻 [lv](../../../lv/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [ml](../../../ml/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [mr](../../../mr/docs/architecture/REPOSITORY_MAP.md) · 🇲🇾 [ms](../../../ms/docs/architecture/REPOSITORY_MAP.md) · 🇲🇹 [mt](../../../mt/docs/architecture/REPOSITORY_MAP.md) · 🇲🇲 [my](../../../my/docs/architecture/REPOSITORY_MAP.md) · 🇳🇵 [ne](../../../ne/docs/architecture/REPOSITORY_MAP.md) · 🇳🇱 [nl](../../../nl/docs/architecture/REPOSITORY_MAP.md) · 🇳🇴 [no](../../../no/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [or](../../../or/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [pa](../../../pa/docs/architecture/REPOSITORY_MAP.md) · 🇵🇭 [phi](../../../phi/docs/architecture/REPOSITORY_MAP.md) · 🇵🇱 [pl](../../../pl/docs/architecture/REPOSITORY_MAP.md) · 🇵🇹 [pt](../../../pt/docs/architecture/REPOSITORY_MAP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/REPOSITORY_MAP.md) · 🇷🇴 [ro](../../../ro/docs/architecture/REPOSITORY_MAP.md) · 🇷🇺 [ru](../../../ru/docs/architecture/REPOSITORY_MAP.md) · 🇱🇰 [si](../../../si/docs/architecture/REPOSITORY_MAP.md) · 🇸🇰 [sk](../../../sk/docs/architecture/REPOSITORY_MAP.md) · 🇸🇮 [sl](../../../sl/docs/architecture/REPOSITORY_MAP.md) · 🇷🇸 [sr](../../../sr/docs/architecture/REPOSITORY_MAP.md) · 🇸🇪 [sv](../../../sv/docs/architecture/REPOSITORY_MAP.md) · 🇰🇪 [sw](../../../sw/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [ta](../../../ta/docs/architecture/REPOSITORY_MAP.md) · 🇮🇳 [te](../../../te/docs/architecture/REPOSITORY_MAP.md) · 🇹🇭 [th](../../../th/docs/architecture/REPOSITORY_MAP.md) · 🇹🇷 [tr](../../../tr/docs/architecture/REPOSITORY_MAP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/REPOSITORY_MAP.md) · 🇵🇰 [ur](../../../ur/docs/architecture/REPOSITORY_MAP.md) · 🇺🇿 [uz](../../../uz/docs/architecture/REPOSITORY_MAP.md) · 🇻🇳 [vi](../../../vi/docs/architecture/REPOSITORY_MAP.md) · 🇳🇬 [yo](../../../yo/docs/architecture/REPOSITORY_MAP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/REPOSITORY_MAP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/REPOSITORY_MAP.md)

---

> **Harada yaşayır: hər bir izlənilən üst səviyyəli kataloq və kök fayl, bir sətirli məqsədlə.**
>
> Kod bazası ətrafında yolunuzu tapmaq üçün bu xəritədən istifadə edin, sonra xüsusi sənədlərə keçidləri izləyin. Faylların sayı `git ls-files` dan gəlir və demək olar ki, hər buraxılışla dəyişir. Onları böyüklük əmrləri kimi qəbul edin.

## Ən yüksək səviyyəli ağac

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

Yerli, yaradılan və ya şəxsi yollar (hamısı yoxlanılır, heç vaxt törədilmir, daha ətraflı təsvir edilmir):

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

## Kök faylları

Depozit kökündə (`git ls-files | grep -v /`) bütün izlənilən fayllar funksiyaya görə qruplaşdırılmışdır.

### Layihə sənədləri

| Fayl                     | Məqsəd                                                                                  |
| ------------------------ | --------------------------------------------------------------------------------------- |
| `README.md`              | Açılış səhifəsi: xüsusiyyətlərə ümumi baxış, sürətli başlanğıc, quraşdırma üsulları     |
| `CHANGELOG.md`           | Buraxılış üzrə dəyişikliklər jurnalı ( `changelog.d/` -dan fraqmentlər burada qatlanır) |
| `ROADMAP.md`             | İctimai yol xəritəsi                                                                    |
| `LICENSE`                | MIT lisenziyası                                                                         |
| `THIRD_PARTY_NOTICES.md` | Paketlənmiş üçüncü tərəf kodu üçün bildirişlər (məsələn, wreq-js bağlamaları)           |
| `CONTRIBUTING.md`        | İştirakçı bələdçisi: quraşdırma, şərti öhdəliklər, test matrisi, PR axını               |
| `SECURITY.md`            | Zəiflik barədə hesabat siyasəti                                                         |
| `CODE_OF_CONDUCT.md`     | Cəmiyyətin davranış gözləntiləri                                                        |
| `llm.txt`                | LLM tarayıcıları və köməkçiləri üçün düz mətnli layihə xülasəsi                         |

### AI-köməkçi təlimatları

| Fayl        | Məqsəd                                                                                          |
| ----------- | ----------------------------------------------------------------------------------------------- |
| `AGENTS.md` | Hər bir AI köməkçisi üçün tək həqiqət mənbəyi: konvensiyalar, keyfiyyət qapıları, sərt qaydalar |
| `CLAUDE.md` | Klod koduna məxsus deltalar; `AGENTS.md` idxal edir                                             |
| `GEMINI.md` | Əkizlər bürcünə xas deltalar; `AGENTS.md` qayıdır                                               |

İç-içə bələdçilər də təsvir etdikləri kodun yanında mövcuddur: `open-sse/services/AGENTS.md` və `src/lib/db/AGENTS.md`.

### Paket manifestləri və Node alətlər silsiləsi

| Fayl                       | Məqsəd                                                                                  |
| -------------------------- | --------------------------------------------------------------------------------------- |
| `package.json`             | npm manifest: skriptlər, asılılıqlar, `engines`, `workspaces`, dərc edilmiş `files`     |
| `package-lock.json`        | Bağlı asılılıq ağacı                                                                    |
| `pnpm-workspace.yaml`      | pnpm iş sahəsi siyahısı (`packages/*`, `open-sse`) və yerli quraşdırma icazəli siyahısı |
| `.npmrc` / `.npmignore`    | npm konfiqurasiyası və istisnaları dərc edin                                            |
| `.node-version` / `.nvmrc` | Versiya menecerləri üçün node versiyası sancaqları                                      |
| `flake.nix` / `flake.lock` | Nix dev qabığı və onun kilidi                                                           |
| `Makefile`                 | npm skriptlərinə həvalə edən `make` qısa yolları                                        |

### TypeScript, Next.js və sənədlər qurur

| Fayl                                      | Məqsəd                                                                              |
| ----------------------------------------- | ----------------------------------------------------------------------------------- |
| `tsconfig.json`                           | Baza TypeScript konfiqurasiyası və yol ləqəbləri (`@/*`, `@omniroute/open-sse`)     |
| `tsconfig.typecheck-core.json`            | `npm run typecheck:core` dilimi                                                     |
| `tsconfig.typecheck-noimplicit-core.json` | `npm run typecheck:noimplicit:core` (ciddi `noImplicitAny`) dilim                   |
| `tsconfig.typecheck-api.json`             | API marşrutu tip yoxlama dilimi (`scripts/check/check-api-typecheck.mjs`)           |
| `tsconfig.typecheck-dashboard.json`       | Tablosuna yazın yoxlanılması dilimi (`npm run check:dashboard-typecheck`)           |
| `tsconfig.build.json`                     | İstehsal növü yoxlanışı (`npm run typecheck:build`, `check:build-typecheck`)        |
| `tsconfig.mitm.json`                      | `scripts/build/buildMitm.mjs` tərəfindən istifadə edilən MITM qurma konfiqurasiyası |
| `next.config.mjs`                         | Next.js 16 konfiqurasiyası (müstəqil çıxış, qurma profili ləqəbləri)                |
| `source.config.ts`                        | Fumadocs `defineDocs` konfiqurasiyası: hansı `docs/` bölmələri `/docs`-ə yığılır    |
| `postcss.config.mjs`                      | PostCSS / Tailwind boru kəməri                                                      |

### Lint və formatlaşdırma

| Fayl                                      | Məqsəd                                                                                                                |
| ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `eslint.config.mjs`                       | Əsas ESLint düz konfiqurasiyası (`npm run lint`, `config/quality/eslint-suppressions.json` ilə)                       |
| `eslint.complexity-ratchets.config.mjs`   | Bir ESLint keçidində mürəkkəblik və koqnitiv-mürəkkəblik cırcırları tərəfindən istifadə edilən müstəqil konfiqurasiya |
| `eslint.complexity.config.mjs`            | Yalnız əsas `complexity` + `max-lines-per-function` ilə müstəqil konfiqurasiya (testlər tərəfindən istifadə olunur)   |
| `prettier.config.mjs` / `.prettierignore` | Prettier qaydaları və istisnalar                                                                                      |
| `.editorconfig`                           | Redaktor defoltları (2 boşluq girinti)                                                                                |
| `.markdownlint.json`                      | Məsləhət işarəsi (`npm run lint:md`)                                                                                  |
| `.vale.ini`                               | Məsləhət nəsri lint (`npm run lint:prose`), `.vale/`-də lüğət                                                         |

### Testlər, qiymətləndirmə və əhatə dairəsi

| Fayl                          | Məqsəd                                                                                              |
| ----------------------------- | --------------------------------------------------------------------------------------------------- |
| `vitest.config.ts`            | jsdom Vitest paketi: `npm run test:vitest:ui` (iş paneli `.tsx`, qarmaqlar, memory/skills testləri) |
| `vitest.mcp.config.ts`        | Node Vitest paketi: `npm run test:vitest` (MCP server, autoCombo, combo, API `.spec.ts`)            |
| `vitest.quarantine.config.ts` | `config/quality/vitest-exclusions.json` da sadalanan karantinə alınmış faylları işə salır           |
| `vitest.e2e-live.config.ts`   | Canlı server Vitest paketləri (`tests/e2e/ecosystem.test.ts`, `tests/e2e/protocol-clients.test.ts`) |
| `playwright.config.ts`        | Playwright E2E (`tests/e2e/**/*.spec.ts`, `npm run test:e2e`)                                       |
| `stryker.conf.mjs`            | Stryker mutasiya testi (`npm run test:mutation`; `tap.testFiles` `mutate` dən hesablayır)           |
| `stryker.disablebail.mjs`     | Stryker variantı girov olmadan, sınaqdan artıqlığın ölçülməsi üçün                                  |
| `promptfooconfig.yaml`        | promptfoo LLM təhlükəsizlik dəsti                                                                   |
| `codecov.yml`                 | Codecov yamaq əhatəsi parametrləri                                                                  |

### Docker və yerləşdirmə

| Fayl                              | Məqsəd                                                                                  |
| --------------------------------- | --------------------------------------------------------------------------------------- |
| `Dockerfile`                      | Çoxmərhələli şəkil (`builder` → `runner-base` → `runner-web` / `runner-cli*`)           |
| `Dockerfile.bun`                  | Bun işləmə müddətində alternativ şəkil ( `docker-publish.yml` tərəfindən yaradılmışdır) |
| `docker-compose.yml`              | Profillərlə defolt tərtib (əsas, veb, cli, host, yaddaş, cliproxyapi, …)                |
| `docker-compose.prod.yml`         | 20130 portunda istehsal-snapshot nümunəsini ayırın                                      |
| `docker-compose.selfhost.yml`     | Bir əmrli geri dönmə öz-özünə host ( `.env.selfhost.example` ilə cütləşir)              |
| `docker-compose.ollama-local.yml` | Docker OmniRoute ev sahibi-doğma Ollama ilə danışır                                     |
| `.dockerignore`                   | Docker quruluş kontekstində istisnalar                                                  |
| `fly.toml`                        | Fly.io proqram konfiqurasiyası (port 20128, `/data` həcmi)                              |

### Təhlükəsizlik, təchizat zənciri və repozitor botları

| Fayl                                         | Məqsəd                                                                                                  |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `.gitleaks.toml`                             | gitleaks gizli tarama qaydaları və icazə siyahıları                                                     |
| `.trivyignore`                               | Konteyner şəklinin skan edilməsi üçün qəbul edilən riskin qarşısının alınması                           |
| `.zizmor.yml`                                | zizmor GitHub Actions təhlükəsizlik-audit konfiqurasiyası                                               |
| `socket.yml`                                 | Socket.dev proqram konfiqurasiyası (yol nəzərə alınmır; CI qapısı deyil)                                |
| `sonar-project.properties`                   | SonarQube/SonarCloud layihə konfiqurasiyası                                                             |
| `knip.json`                                  | İstifadə edilməmiş files/exports/deps konfiqurasiyasını kəsin ( `npm run check:dead-code` qidalandırır) |
| `.size-limit.json`                           | Paket ölçülü büdcələr                                                                                   |
| `.mergify.yml`                               | Birləşmə növbəsi konfiqurasiyasını birləşdirin                                                          |
| `.coderabbit.yaml`                           | CodeRabbit baxış konfiqurasiyası                                                                        |
| `.cbmignore`                                 | Codebase-memory-mcp kod indeksi üçün siyahıya məhəl qoymayın                                            |
| `.gitignore` / `.gitattributes` / `.mailmap` | Qaydalara, skriptlər üçün LF sətir sonlarına, kanonik müəllif şəxsiyyətlərinə məhəl qoymayın            |

### Ətraf mühit şablonları, vəziyyət və lentlər

| Fayl                        | Məqsəd                                                                               |
| --------------------------- | ------------------------------------------------------------------------------------ |
| `.env.example`              | Şablon ilk quraşdırma zamanı `.env` -ya kopyalandı; env varslarının istinad siyahısı |
| `.env.selfhost.example`     | `docker-compose.selfhost.yml` üçün şablon                                            |
| `.env.homolog.example`      | Homologasiya qaçışı üçün şablon (`npm run homolog`)                                  |
| `.env.devin-bridge.example` | Devin körpü quraşdırması üçün nümunə env faylı                                       |
| `.i18n-state.json`          | Artan tərcümə vəziyyəti (sənəd və yerli üçün mənbə hashları)                         |
| `news.json`                 | İdarə paneli tərəfindən oxunan lokallaşdırılmış elan lenti (şema v2).                |

---

## `src/` — Next.js tətbiqi

Təxminən 4550 izlənilən fayl. Yol ləqəbi `@/*` → `src/*`.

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

### `src/app/` — Proqram Router

| Yol                                                                 | Məqsəd                                                                                                                                                                                                              |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `app/api/v1/`                                                       | İctimai OpenAI uyğun API: söhbət, tamamlamalar, cavablar, mesajlar, daxiletmələr, şəkillər, audio, videolar, musiqi, yenidən sıralama, moderasiyalar, axtarış, fayllar, partiyalar, ws, modellər, …                 |
| `app/api/v1beta/`                                                   | Əkizlər tipli son nöqtələr                                                                                                                                                                                          |
| `app/api/` (digər qovluqlar)                                        | İdarəetmə və idarəetmə marşrutları: provayderlər, kombinasiyalar, parametrlər, açarlar, istifadə, qeydlər, mcp, a2a, acp, yaddaş, bacarıqlar, qiymətləndirmələr, webhooks, tunellər, plaginlər, radar, alətlər, ... |
| `app/api/tools/agent-bridge/`                                       | AgentBridge REST API — bax [AGENTBRIDGE.md](../frameworks/AGENTBRIDGE.md)                                                                                                                                           |
| `app/api/tools/traffic-inspector/`                                  | Traffic Inspector REST API — bax [TRAFFIC_INSPECTOR.md](../frameworks/TRAFFIC_INSPECTOR.md)                                                                                                                         |
| `app/(dashboard)/dashboard/`                                        | İdarə paneli bölməsi üçün bir qovluq (provayderlər, kombinlər, qeydlər, istifadə, xərclər, keş, sıxılma, yaddaş, oyun meydançası, axtarış alətləri, parametrlər, alətlər, …)                                        |
| `app/(dashboard)/home/`                                             | Əsas ekran və onun vidjetləri                                                                                                                                                                                       |
| `app/docs/`                                                         | `source.config.ts` da sadalanan Fumadocs bölmələrini göstərən sənəd görüntüləyicisi                                                                                                                                 |
| `app/layout.tsx`, `page.tsx`, `manifest.ts`, `globals.css`          | Kök düzümü, kök girişi (yönləndirmələr), PWA manifest, qlobal CSS                                                                                                                                                   |
| `app/error.tsx`, `global-error.tsx`, `not-found.tsx`, `loading.tsx` | Səhv sərhədləri və geri dönmələr                                                                                                                                                                                    |

API marşrutları `Route → CORS → Zod validation → optional auth → policy → handler` izləyir; [ARCHITECTURE.md](ARCHITECTURE.md) və [API_REFERENCE bax .md](../reference/API_REFERENCE.md).

Radar ekranları standart olaraq görünür. Lent sinxronizasiyası Radar və ya Pulsuz Səviyyələr ekranından razılıq alındıqdan sonra başlayır. [Radarın aktivləşdirilməsinə](../frameworks/RADAR.md#flag-radar_enabled-default-off) baxın.

### `src/lib/` — server kitabxanaları

Təxminən 90 alt qovluq və təxminən 90 yüksək səviyyəli modul. Əsas qruplar:

| Ərazi                         | Qovluqlar / fayllar                                                                                                 | Dərin dalış                                                                                                                                    |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Verilənlər bazası             | `db/` — domen modulları, `migrations/`, `adapters/`, `repositories/`, `migrationRunner/`                            | [`src/lib/db/AGENTS.md`](../../src/lib/db/AGENTS.md), [DATABASE_GUIDE.md](../ops/DATABASE_GUIDE.md)                                            |
| İstifadə, kvota və xərcləmə   | `usage/`, `quota/`, `spend/`                                                                                        | [QUOTA_SHARE.md](../routing/QUOTA_SHARE.md), [COST_TRACKING.md](../guides/COST_TRACKING.md)                                                    |
| Provayderlər və modellər      | `providers/`, `providerModels/`, `modelValidation/`, `catalog/`, `radar/`, `freeProxyProviders/`                    | [RADAR.md](../frameworks/RADAR.md), [MODEL-VALIDATION.md](../guides/MODEL-VALIDATION.md)                                                       |
| OAuth və etimadnamələr        | `oauth/` (provayderlər/, xidmətlər/, utils/), `zed-oauth/`, `copilot/`, `cursor/`, `credentialHealth/`              | `resolvePublicCred()` (operator sənədi, ictimaiyyətə təqdim edilmir)                                                                           |
| Təhlükəsizlik və idarəetmə    | `guardrails/`, `compliance/`, `pii/`, `security/`                                                                   | [GUARDRAILS.md](../security/GUARDRAILS.md), [COMPLIANCE.md](../security/COMPLIANCE.md)                                                         |
| Agent xüsusiyyətləri          | `a2a/`, `acp/`, `cloudAgent/`, `memory/`, `skills/`, `agentSkills/`                                                 | [AGENT_PROTOCOLS_GUIDE.md](../frameworks/AGENT_PROTOCOLS_GUIDE.md), [MEMORY.md](../frameworks/MEMORY.md), [SKILLS.md](../frameworks/SKILLS.md) |
| Pluginlər və xidmətlər        | `plugins/`, `services/` (quraşdırılmış xidmət quraşdırıcıları və nəzarətçi)                                         | [PLUGINS.md](../frameworks/PLUGINS.md), [EMBEDDED-SERVICES.md](../frameworks/EMBEDDED-SERVICES.md)                                             |
| Marşrutlaşdırma və davamlılıq | `combos/`, `routing/`, `resilience/`, `reasoningRouting/`, `promptCache/`                                           | [RESILIENCE_GUIDE.md](RESILIENCE_GUIDE.md)                                                                                                     |
| Proksilər və şəbəkə           | `proxyHealth/`, `proxySubscription/`, `proxyRelay/`, `proxyEvents/`, tunel modulları                                | [PROXY_GUIDE.md](../ops/PROXY_GUIDE.md), [TUNNELS_GUIDE.md](../ops/TUNNELS_GUIDE.md)                                                           |
| İş və planlaşdırma            | `jobs/`, `jobRegistry/`, `warmupScheduler/`                                                                         |                                                                                                                                                |
| Müşahidə və ixrac             | `monitoring/`, `logExport/`, `webhooks/`, `audit/`, `events/`                                                       | [LOG-EXPORT.md](../frameworks/LOG-EXPORT.md), [WEBHOOKS.md](../frameworks/WEBHOOKS.md)                                                         |
| CLI və IDE inteqrasiyası      | `cliTools/`, `cli-helper/`, `vscode/`, `inspector/`, `versionManager/`                                              | [CLI-TOOLS.md](../reference/CLI-TOOLS.md), [VSCODE-COPILOT.md](../guides/VSCODE-COPILOT.md)                                                    |
| Kontekst mənbələri            | `localCorpus/`, `notion/`, `obsidian/`                                                                              | [LOCAL_CORPUS_CONTEXT.md](../frameworks/LOCAL_CORPUS_CONTEXT.md)                                                                               |
| Digər xüsusiyyətlər           | `evals/`, `playground/`, `gamification/`, `telegram/`, `conductor/`, `batches/`, `deploy/`, `transfer/`, `sync/`, … | [EVALS.md](../frameworks/EVALS.md), [PLAYGROUND_STUDIO.md](../frameworks/PLAYGROUND_STUDIO.md)                                                 |

Bilməyə dəyər yüksək səviyyəli modullar:

| Fayl                                                           | Məqsəd                                                                   |
| -------------------------------------------------------------- | ------------------------------------------------------------------------ |
| `cacheLayer.ts`, `idempotencyLayer.ts`, `semanticCache.ts`     | Cavab önbelleği və idempotensiyası                                       |
| `webhookDispatcher.ts`                                         | HMAC imzalı webhook çatdırılması                                         |
| `cloudflaredTunnel.ts`, `ngrokTunnel.ts`, `tailscaleTunnel.ts` | Tunel menecerləri                                                        |
| `tokenHealthCheck*.ts`, `tokenRefreshCircuit.ts`               | Fon etimadnaməsini sağlamlıq yoxlamaları və yeniləmə dövrəsi             |
| `streamingPiiTransform.ts`, `streamingCredentialTransform.ts`  | Axın cavab dezinfeksiyaediciləri                                         |
| `gracefulShutdown.ts`, `serverLifecycle.ts`                    | Prosesin həyat dövrü                                                     |
| `*.stub.ts`                                                    | Quraşdırma profili stubları `next.config.mjs`-da ləqəblərlə dəyişdirildi |

### `src/lib/db/` — verilənlər bazası

| Yol                   | Məqsəd                                                                                                                              |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `db/core.ts`          | `getDbInstance()` singleton (WAL jurnalı)                                                                                           |
| `db/migrations/`      | Nömrələnmiş, idempotent `.sql` miqrasiyaları (yazı zamanı 236 fayl; `check-migration-numbering.mjs` mühafizəçilərinin nömrələnməsi) |
| `db/migrationRunner/` | Miqrasiya qaçışı                                                                                                                    |
| `db/adapters/`        | SQLite driver adapterləri (better-sqlite3, node:sqlite, bun:sqlite, sql.js)                                                         |
| `db/repositories/`    | SQLite repository tətbiqləri (kombolar, oyun meydançası əvvəlcədən təyinləri, marşrutlaşdırma konfiqurasiyası)                      |
| `db/<domain>.ts`      | Təxminən 175 domen modulu (provayderlər, kombinatlar, apiKeys, parametrlər, istifadə, …) — həmişə bunları birbaşa idxal edir.       |

### `src/domain/`, `src/server/`, `src/shared/`

| Yol                                                            | Məqsəd                                                                                                                                                            |
| -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `domain/policyEngine.ts`                                       | Siyasət mühərriki                                                                                                                                                 |
| `domain/fallbackPolicy.ts`, `lockoutPolicy.ts`, `costRules.ts` | Geri çəkilmə qərarları, lokavt siyasəti, xərc qaydaları                                                                                                           |
| `domain/quotaCache*.ts`, `quotaSnapshot*.ts`                   | Kvota keşi və snapshot davamlılığı                                                                                                                                |
| `domain/assessment/`                                           | Model qiymətləndirməsi (qiymətləndirici, kateqoriyalaşdırıcı, özünü müalicə edən)                                                                                 |
| `server/authz/`                                                | Avtorizasiya boru kəməri və marşrut mühafizəsi (`routeGuard.ts`) — bax [AUTHZ_GUIDE.md](AUTHZ_GUIDE.md), [ROUTE_GUARD_TIERS.md](../security/ROUTE_GUARD_TIERS.md) |
| `server/origin/`, `server/cors/`                               | Public/MCP/WS mənşəli qətnamə və CORS — bax [CORS.md](../security/CORS.md)                                                                                        |
| `server/ws/`                                                   | Canlı tablosuna WebSocket server                                                                                                                                  |
| `shared/components/`                                           | `packages/ui-kit` — üzərindən tablosuna komponentlər və adapterlər bax [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)                                                       |
| `shared/constants/`                                            | Provayder kataloqu (`providers.ts`), marşrutlaşdırma strategiyaları, CLI alətləri, ikon xəritəsi, yuxarı başlıq redaktəsi, ...                                    |
| `shared/validation/`                                           | Zod sxemləri və doğrulama köməkçiləri                                                                                                                             |
| `shared/utils/`                                                | Devre açarı, API açarı auth, gətirmə fasilələri, xüsusiyyət bayraqları, ...                                                                                       |
| `shared/middleware/`, `network/`, `services/`, `hooks/`        | Çat qəbulu ara proqramı, şəbəkə köməkçiləri, müştəri xidmətləri, React qarmaqları                                                                                 |

---

## `open-sse/` — axın mühərriki iş sahəsi

npm iş sahəsi `@omniroute/open-sse` (təxminən 2390 izlənilən fayl). O, sorğunun işlənməsini və provayderin icrasını həyata keçirir. Baxış: [OPEN_SSE_ARCHITECTURE.md](../frameworks/OPEN_SSE_ARCHITECTURE.md).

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

| Yol                                                                                            | Məqsəd                                                                                                                                                            |
| ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `combo.ts` + `combo/`                                                                          | Kombo marşrutlaşdırma strategiyaları — bax [AUTO-COMBO.md](../routing/AUTO-COMBO.md)                                                                              |
| `autoCombo/`                                                                                   | Avtomatik Kombo xal və rejim paketləri                                                                                                                            |
| `accountFallback.ts` + `accountFallback/`                                                      | Bağlantının soyudulması və modelin kilidlənməsi — bax [RESILIENCE_GUIDE.md](RESILIENCE_GUIDE.md)                                                                  |
| `rateLimitManager.ts` + `rateLimitManager/`                                                    | Rate-limit izləmə və başlıq təhlili                                                                                                                               |
| `compression/`                                                                                 | Sıxılma mühərrikləri (`engines/`), qayda paketləri (`rules/`), `eval/`, `harness/`, `riskGate/` — bax [COMPRESSION_GUIDE.md](../compression/COMPRESSION_GUIDE.md) |
| `tokenRefresh/`, `usage/`, `cache/`, `admission/`, `sessionPool/`, `codexAccount/`, `routing/` | Token yeniləməsi, istifadə uçotu, keşləmə, giriş zolaqları, sessiya hovuzları, Codex hesabları, marşrutlaşdırma köməkçiləri                                       |
| `__tests__/`                                                                                   | Birgə yerləşdirilmiş Vitest paketləri ( Vitest konfiqurasiyaları tərəfindən toplanır)                                                                             |
| `AGENTS.md`                                                                                    | Bu qovluq üçün agent bələdçisi                                                                                                                                    |

Nümunə: `X/` qovluğunun yanında böyük modul `X.ts` modulun daha kiçik fayllara bölünməsi deməkdir (`handlers/chatCore.ts` + `handlers/chatCore/`, `services/combo.ts` + `services/combo/`).

### `open-sse/mcp-server/`

| Yol                   | Məqsəd                                                                                   |
| --------------------- | ---------------------------------------------------------------------------------------- |
| `server.ts`           | MCP server həyat dövrü                                                                   |
| `httpTransport.ts`    | Streamable HTTP və SSE nəqliyyatları                                                     |
| `scopeEnforcement.ts` | Hər bir alətin əhatə dairəsini yoxlayır                                                  |
| `audit.ts`            | Alət-zəng auditinin qeydi                                                                |
| `schemas/`            | Alətlərin tərifləri və əhatə dairələri                                                   |
| `tools/`              | Alət tətbiqləri (yaddaş, bacarıqlar, sıxılma, ...)                                       |
| `toolSearch/`         | Alət axtarışı                                                                            |
| `README.md`           | Daxili memarlıq qeydləri; tam kataloq [MCP-SERVER.md](../frameworks/MCP-SERVER.md) dadır |

---

## `packages/` — npm iş yerləri

| Yol                      | Məqsəd                                                                                                                                                                                                                                                                                                                                                          |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/ui-kit/`       | `@omniroute/ui-kit`: mənbə kimi istehlak edilən Keak CI UI Dəstinin təchiz edilmiş snapshotı. `UPSTREAM.md` yuxarı axın öhdəliyini bağlayır, `PATCHES.md` yerli yamaları siyahıya alır. `src/` yalnız `scripts/dev/sync-ui-kit.sh` tərəfindən sinxronlaşdırılır və `npm run check:ui-kit-snapshot` tərəfindən qorunur. Bax [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) |
| `packages/browser-pool/` | `@omniroute/browser-pool`: brauzer hovuzu interfeysləri və tətbiqi (`packages/browser-pool/src/index.ts`, `packages/browser-pool/src/interfaces.ts`). `workspaces` siyahısında; şlüz tərəfindən istifadə edilən iş vaxtı brauzer hovuzu `open-sse/services/`-də yaşayır                                                                                         |

## `@omniroute/` — ayrıca nəşr edilmiş paketlər

Bunlar npm iş sahələri deyil. Hər birinin öz `package.json` və kilid faylı var; qovluq `omniroute` tarballda (`files: ["@omniroute/"]`) göndərilir.

| Yol                              | Məqsəd                                                                                                                                                 |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `@omniroute/opencode-plugin/`    | OpenCode plagini (model kəşfi, `/connect` auth); `omniroute setup-opencode` — tərəfindən istifadə olunur, bax [OPENCODE.md](../frameworks/OPENCODE.md) |
| `@omniroute/opencode-plugin-v2/` | v2 Promise API — OpenCode plagininə baxın [OPENCODE-V2-PLUGIN.md](../guides/OPENCODE-V2-PLUGIN.md)                                                     |
| `@omniroute/opencode-provider/`  | Statik konfiqurasiya generatoru; `opencode-plugin` lehinə öz `package.json` -da köhnəlmişdir                                                           |

---

## `bin/` — CLI və ops skriptləri

| Yol                                                                         | Məqsəd                                                                                                            |
| --------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `omniroute.mjs`                                                             | Əsas CLI girişi (`omniroute serve`, `setup`, `doctor`, `providers`, `combo`, …)                                   |
| `reset-password.mjs`                                                        | `omniroute-reset-password` ikili                                                                                  |
| `mcp-server.mjs`                                                            | MCP stdio giriş nöqtəsi                                                                                           |
| `antigravity-bridge.mjs`, `chatgpt-web-codex-mcp.mjs`                       | Köməkçi körpü / MCP giriş nöqtələri                                                                               |
| `aliasResolver.mjs`, `aliasResolverHook.mjs`                                | ESM qlobal quraşdırmalar üçün tsconfig yolu ləqəblərini xəritələyən çəngəl həll edir                              |
| `nodeRuntimeSupport.mjs`                                                    | Dəstəklənən Node.js versiyası yoxlanışı                                                                           |
| `snapshot-data.sh`, `restore-data.sh`, `restore-policies.sh`, `rollback.sh` | Öz-özünə ev sahibi insident-bərpa skriptləri ( `_ops-common.sh` paylaşın)                                         |
| `cold-start-bench.sh`                                                       | Soyuq başlanğıc benchmark — bax [PERF_BASELINE.md](../ops/PERF_BASELINE.md)                                       |
| `cli/commands/`                                                             | Hər CLI əmri üçün bir modul ( `setup-*` inteqrasiyaları daxil olmaqla, təxminən 100)                              |
| `cli/api-commands/`                                                         | `docs/openapi.yaml` dan — `npm run build:cli-api` yaradılıb redaktə etməyin                                       |
| `cli/locales/`                                                              | CLI mesaj kataloqları (67 dil)                                                                                    |
| `cli/tui/`, `cli/tui-components/`                                           | Terminal UI                                                                                                       |
| `cli/tray/`                                                                 | Sistem tepsisi və avtostart (Windows PowerShell backend, systray on macOS/Linux)                                  |
| `cli/runtime/`                                                              | Doğma icra vaxtı həlli (`sqliteRuntime.mjs`, `magicBytes.mjs`), proses nəzarətçisi                                |
| `cli/*.mjs`                                                                 | Paylaşılan köməkçilər (args, API müştəri, data direktoru, şifrələmə, provayder mağazası, parametrlər mağazası, …) |
| `cli/README.md`, `cli/CONVENTIONS.md`                                       | CLI daxili və konvensiyaları                                                                                      |

[CLI-TOOLS.md](../reference/CLI-TOOLS.md) və [CLI-COMPANION.md](../guides/CLI-COMPANION.md) baxın.

## `electron/` — masa üstü proqramı

| Yol                                                        | Məqsəd                                                                                    |
| ---------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `main.js`                                                  | Electron əsas proses (pəncərə, quraşdırılmış server, tray, yeniləmələr)                   |
| `preload.js`                                               | IPC körpüsü renderə məruz qalır                                                           |
| `lib/`                                                     | Pəncərənin həyat dövrü, server hazırlığı, sağlamlıq nəzarətçisi, uzaqdan server seçimləri |
| `remoteServerPrompt*.js`, `assets/remoteServerPrompt.html` | Uzaqdan server sorğu pəncərəsi                                                            |
| `processTree.js`, `sqlite-inspection.js`                   | Uşaq prosesinin təmizlənməsi və SQLite yoxlama köməkçiləri                                |
| `package.json` / `package-lock.json`                       | elektron qurucu konfiqurasiyası və Electron asılılıqları                                  |
| `assets/`                                                  | Tətbiq və lövhə nişanları (`.ico`, `.icns`, `.png`)                                       |
| `README.md`                                                | Daxili qeydlər — bax [ELECTRON_GUIDE.md](../guides/ELECTRON_GUIDE.md)                     |

## `public/` — statik aktivlər

| Yol                                         | Məqsəd                                                                                                               |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `providers/`                                | id (`/providers/<id>.svg`) ilə yüklənmiş provayder loqoları; mənşə `config/quality/provider-assets-provenance.jsonl` |
| `favicon.*`, `apple-touch-icon.*`, `icon-*` | Brauzer və PWA nişanları                                                                                             |
| `sw.js`                                     | Xidmət işçisi — bax [PWA_GUIDE.md](../guides/PWA_GUIDE.md)                                                           |
| `openapi.yaml`                              | `npm run gen:public-openapi` tərəfindən yaradılan `docs/openapi.yaml` surəti                                         |
| `images/`, `sponsors/`, `deyin.svg`         | Səviyyə axını diaqramları, sponsor banneri, README sənət əsəri                                                       |

## `skills/` — Agent Bacarıqları

46 bacarıq, hər biri `SKILL.md` (`cli-*`, `omni-*`, `config-codex-cli`, `ponytail`) olan bir qovluq , üstəgəl `skills/README.md`. `src/lib/agentSkills/catalog.ts` onları iş vaxtında oxuyur və `/api/agent-skills`, MCP və A2A vasitəsilə ifşa edir. Əksər manifestlər `src/lib/agentSkills/generator.ts` tərəfindən yaradılır (`scripts/skills/generate-agent-skills.mjs`; `npm run check:agent-skills-sync` sürüşməni yoxlayır). [AGENT-SKILLS.md](../frameworks/AGENT-SKILLS.md) baxın.

---

## `scripts/` — qurmaq, qapılar və alətlər

Təxminən 435 izlənilən fayl. Yeni skriptlər `AGENTS.md` tərəfindən icazə verilən alt qovluqlardan birinə daxil olur; birdəfəlik kod `scripts/ad-hoc/` də gedir.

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

Tez-tez istifadə olunan giriş nöqtələri:

| Skript                                                              | Məqsəd                                                                                      |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `dev/run-next.mjs`                                                  | `npm run dev` / `npm start` qaçışçısı                                                       |
| `build/build-next-isolated.mjs`                                     | `npm run build` və `npm run build:fast` yerli asılılıq yoxlanışından sonra Next.js qurur    |
| `build/colocate-standalone.mjs`                                     | Next.js `npm run build` də uğur qazandıqdan sonra müstəqil işçiləri paketlər                |
| `build/prepublish.ts`                                               | `npm run build:cli`: npm `dist/` ni yığır                                                   |
| `build/postinstall.mjs`                                             | npm `postinstall` çəngəl                                                                    |
| `build/publicOpenApi.mjs`                                           | `npm run gen:public-openapi`                                                                |
| `docs/gen-provider-reference.ts`                                    | `npm run gen:provider-reference` ( PROVIDER_REFERENCE.md-ni bərpa edir)                     |
| `docs/gen-openapi-module.mjs`                                       | `npm run build:docs` ( `src/app/docs/lib/openapi.generated.ts` yaradır)                     |
| `i18n/run-translation.mjs`                                          | `npm run i18n:run` (sənəd güzgüləri)                                                        |
| `i18n/generate-route-namespaces.mjs`                                | `npm run gen:i18n-routes`                                                                   |
| `release/aggregate-changelog.mjs`                                   | `changelog.d/` fraqmentlərini `CHANGELOG.md` yə qatlayır                                    |
| `check/check-fabricated-docs.mjs`                                   | `npm run check:fabricated-docs` (sənəd dəqiqliyi qapısı)                                    |
| `check/check-tracked-artifacts.mjs`                                 | `npm run check:tracked-artifacts` (izlənən kök `_*` yollarını bloklayır)                    |
| `quality/check-quality-ratchet.mjs`                                 | `npm run quality:ratchet` ( `config/quality/` qarşı metrik cırcır)                          |
| `dev/run-playwright-tests.mjs`                                      | `npm run test:e2e`                                                                          |
| `dev/run-protocol-clients-tests.mjs`, `dev/run-ecosystem-tests.mjs` | `npm run test:protocols:e2e`, `npm run test:ecosystem`                                      |
| `dev/new-worktree.sh`                                               | Təcrid olunmuş iş ağacı yaradır — bax [WORKTREE_ISOLATION.md](../ops/WORKTREE_ISOLATION.md) |
| `dev/sync-ui-kit.sh`                                                | `packages/ui-kit/src` bərkidilmiş yuxarı axın öhdəliyi ilə sinxronlaşdırır                  |

Gate inventar və siyasətləri: [QUALITY_GATES.md](QUALITY_GATES.md).

## `config/` — versiyalı konfiqurasiya və qapı vəziyyəti

| Yol                                      | Məqsəd                                                                                                                           |
| ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `i18n.json` / `i18n-schema.json`         | Dəstəklənən yerli dillər (yerli sayının mənbəyi) və onların sxemi                                                                |
| `payloadRules.json`                      | Upstream faydalı yük qaydaları (`open-sse/services/payloadRules.ts`)                                                             |
| `cli-tools-manifest.json`                | İnteqrasiya edilə bilən CLI alətlərinin manifestləri (`bin/cli/cli-manifest.mjs`)                                                |
| `alibaba-free-tier-allowlist.json`       | Alibaba pulsuz səviyyəli model icazə siyahısı                                                                                    |
| `ci/toolchain.json`                      | CI alət zəncirinin versiyaları                                                                                                   |
| `quality/quality-baseline.json`          | Çox metrik ratchet bazası (əhatə, xəbərdarlıqlar, təkrarlama, ...)                                                               |
| `quality/*-baseline.json`                | Fərdi qapılar üçün dondurulmuş əsas xətlər (mürəkkəblik, təkrarlama, fayl ölçüsü, yazının yoxlanılması dilimləri, test kəşfi, …) |
| `quality/*-allowlist.json`               | Gate icazə siyahıları (asılılıqlar, lisenziyalar, AI atributları, unudulmuş qardaş testləri, …)                                  |
| `quality/eslint-suppressions.json`       | `npm run lint` tərəfindən tətbiq edilən dondurulmuş ESLint bastırmaları                                                          |
| `quality/gate-manifest.json`             | Qapı manifesti `scripts/quality/gate-manifest.mjs` tərəfindən yoxlanılıb                                                         |
| `quality/vitest-exclusions.json`         | `vitest.quarantine.config.ts` üçün karantin inventar                                                                             |
| `quality/skill-templates/`               | Kanonik SKILL.md şablonları `scripts/quality/check-skill-contract.mjs` tərəfindən yoxlanılır                                     |
| `quality/release-acceptance.schema.json` | Buraxılış-qəbul sübut sxemi — bax [QUALITY_EVIDENCE_CONTRACT.md](QUALITY_EVIDENCE_CONTRACT.md)                                   |
| `release/`                               | Dəyişikliklərin uzlaşması və wreq-js yerli manifest, lisenziya inventar və bildirişlər                                           |

## `changelog.d/` — changelog fraqmentləri

PR `CHANGELOG.md` redaktə etmək əvəzinə bir fraqment əlavə edir : `features/`, `fixes/` və ya `maintenance/`, `<PR-number>-<slug>.md` adlı . Buraxılış zamanı `scripts/release/aggregate-changelog.mjs` onları `CHANGELOG.md` a qatlayır və silir; `npm run check:changelog-integrity` onları təsdiqləyir. Təfərrüatlar `changelog.d/README.md` də.

---

## `docs/` — ictimai sənədləri

`source.config.ts` -da sadalanan bölmələr `/docs` saytına yığılır (yalnız bir neçə operator üçün təhlükəsizlik səhifələri istisna olmaqla); `docs/meta.json` yan panel sırasını təyin edir. [README.md](../README.md) -dan başlayın.

| Yol                     | İçindəkilər                                                                                                                                                                            |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `getting-started/`      | Sürətli başlanğıc, öz-özünə ev sahibi, provayderlər, pulsuz səviyyələr, Auto-Combo və veb-kuki təlimatları                                                                             |
| `guides/`               | Operator və tərtibatçı təlimatları: quraşdırma, Docker, Electron, PWA, Termux, CLIs, i18n, problemlərin aradan qaldırılması, istifadəçi təlimatı                                       |
| `architecture/`         | Memarlıq, kod bazası arayışı, modifikasiya reseptləri, authz, möhkəmlik, keyfiyyət qapıları, dizayn sistemi, bu xəritə                                                                 |
| `reference/`            | API arayışı, mühit dəyişənləri, xüsusiyyət bayraqları, CLI alətləri, pulsuz səviyyələr, yaradılmış provayder arayışı, silinmiş provayderlər                                            |
| `frameworks/`           | MCP, A2A, ACP, bacarıqlar, yaddaş, plaginlər, bulud agentləri, webhooks, qiymətləndirmələr, log ixracı, Radar, Oyun meydançası, …                                                      |
| `routing/`              | Auto-Combo, əsaslandırma replay/routing, kvota payı, abunə nərdivanı, ciddi sıfır qiymət, ...                                                                                          |
| `security/`             | Korkuluklar, səhvlərin təmizlənməsi, CORS, SSO, çıxış siyasəti, marşrut qoruyucu səviyyələri, təchizat zənciri, ...                                                                    |
| `compression/`          | Sıxılma təlimatı, mühərriklər, RTK, qayda formatı, dil paketləri, kontekst redaktəsi                                                                                                   |
| `ops/`                  | Buraxılış axını, budaqlanma, qatar birləşdirin, yerləşdirmə (VM, Fly.io, Kubernetes), verilənlər bazası, proksilər, iş ağacları, Sərt Qaydalar təfərrüatı                              |
| `providers/`            | Provayderlər üçün təlimatlar (Claude Code, ChatGPT Web, Cursor, GitHub Copilot, …)                                                                                                     |
| `comparison/`           | OmniRoute alternativlərlə müqayisədə                                                                                                                                                   |
| `integrations/`         | İnteqrasiya qeydləri (fal.ai yerli, MarkItDown MCP); `/docs`-də tərtib edilməyib                                                                                                       |
| `openapi.yaml`          | OpenAPI mənbəyi; `src/app/docs/lib/openapi.generated.ts`, `public/openapi.yaml` və `bin/cli/api-commands/` qidalandırır                                                                |
| `diagrams/`             | Su pərisi mənbələri (`.mmd`), göstərilən SVGs (`exported/`) və `scripts/docs/gen-readme-*` dən README SVGs                                                                             |
| `assets/`               | Dil-bayraq SVGs və digər README aktivləri                                                                                                                                              |
| `screenshots/`          | README və bələdçilərin istifadə etdiyi ekran görüntüləri                                                                                                                               |
| `i18n/`                 | Tərcümə edilmiş güzgülər: kök sənədləri və `docs/` alt çoxluğu olan hər bir dil üçün bir qovluq (66); `npm run i18n:run` — tərəfindən istehsal edilib bax [I18N.md](../guides/I18N.md) |
| yüksək səviyyəli `*.md` | `README.md` (sənəd indeksi), `DEVELOPER-ENVIRONMENT.md` və bir neçə müstəqil qeyd                                                                                                      |

Əsas giriş nöqtələri: [ARCHITECTURE.md](ARCHITECTURE.md), [CODEBASE_DOCUMENTATION.md](CODEBASE_DOCUMENTATION.md), [MODIFICATION_SCENARIOS.md](MODIFICATION_SCENARIOS.md), [ENVIRONMENT.md](../reference/ENVIRONMENT.md), [PROVIDER_REFERENCE.md](../reference/PROVIDER_REFERENCE.md) ( `npm run gen:provider-reference` tərəfindən yaradılıb).

---

## `tests/` — test paketləri

Təxminən 9670 izlənilən fayl. Test faylları layihə kökünə deyil, buraya aiddir. İstisnalar: Vitest konfiqurasiyalarının topladığı `src/` və `open-sse/` də birgə yerləşən `__tests__/` qovluqları.

| Yol                                                    | İçindəkilər                                                                                                                                                                            | Qaçışçı                                                                                 |
| ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `tests/unit/`                                          | Vahid testləri (9000-dən çox fayl): bir çox üst səviyyədə, üstəgəl domen qovluqları (`ui/`, `compression/`, `build/`, `guardrails/`, `db/`, `cli/`, `api/`, `dashboard/`, `combo/`, …) | Node test runner (`npm run test:unit`); `test:vitest:ui` vasitəsilə `*.tsx`             |
| `tests/unit/serial/`                                   | CPU-həssas testlər paralellik 1 ilə işləyir                                                                                                                                            | `npm run test:unit:serial`                                                              |
| `tests/unit/autoCombo/`, `tests/unit/api/**/*.spec.ts` | vahid ağacının içərisində Vitest suitləri                                                                                                                                              | `npm run test:vitest`                                                                   |
| `tests/integration/`                                   | Çox modullu və DB inteqrasiya testləri; `combo-matrix/`, `combo-live/`, `services/`                                                                                                    | `npm run test:integration`, `test:combo:matrix`, `test:combo:live`, `test:services:int` |
| `tests/e2e/`                                           | Playwright `*.spec.ts` + live suites `ecosystem.test.ts`, `protocol-clients.test.ts`                                                                                                   | `npm run test:e2e`, `test:ecosystem`, `test:protocols:e2e`                              |
| `tests/boundary/`                                      | `*.live.test.ts` işləyən nüsxəyə qarşı                                                                                                                                                 | `npm run test:boundary:live`                                                            |
| `tests/homolog/`                                       | Homoloqasiya dəstləri (öz Playwright konfiqurasiyası ilə `api/`, `ui/` )                                                                                                               | `npm run homolog` — bax [HOMOLOGATION.md](../ops/HOMOLOGATION.md)                       |
| `tests/load/`                                          | Skriptləri yükləyin və isladın (k6)                                                                                                                                                    | Gecə davamlılıq iş axını                                                                |
| `tests/_setup/`                                        | `--import` / quraşdırma faylları (izolyasiya edilmiş məlumat direktoru, çıxış mühafizəsi, Vitest UI polyfills)                                                                         | Qaçışçılar tərəfindən yüklənir                                                          |
| `tests/_helpers/`, `tests/helpers/`                    | Paylaşılan test köməkçiləri (qızıl görüntülər, idarəetmə sessiyası, …)                                                                                                                 | Testlərlə idxal edilmişdir                                                              |
| `tests/fixtures/`                                      | Quraşdırma məlumatları və uşaq prosesi qurğuları                                                                                                                                       | Testlərlə idxal edilmişdir                                                              |
| `tests/snapshots/`                                     | `tests/helpers/goldenSnapshot.ts` üçün qızıl fayllar                                                                                                                                   | Testlərlə idxal edilmişdir                                                              |
| `tests/manual/`                                        | əl ilə REST zəngləri üçün `.http` faylları                                                                                                                                             | Manual                                                                                  |
| `tests/security/`                                      | Təhlükəsizlik qabığı skriptləri                                                                                                                                                        | Manual / vahid sınaq qurğuları                                                          |
| `tests/types/`                                         | Tip səviyyəli müqavilə qurğuları                                                                                                                                                       | —                                                                                       |

Tam matris: `CONTRIBUTING.md` → "İşləyən Testlər" və [COVERAGE_PLAN.md](../ops/COVERAGE_PLAN.md).

---

## `deploy/` — Kubernetes

| Yol                                                | Məqsəd                                                                                                            |
| -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `deploy/helm/omniroute/`                           | Helm diaqramı (`Chart.yaml`, `values.yaml`, yerləşdirmə, xidmət, giriş, PVC, gizli, konfiqurasiya üçün şablonlar) |
| `deploy/kubernetes/base/`                          | Baza fərdiləşdirin (ad sahəsi, yerləşdirmə, xidmət, PVC, konfiqurasiya, `secret.example.yaml`)                    |
| `deploy/kubernetes/overlays/k3s/`, `overlays/k8s/` | Klasterə aid örtüklər (giriş, saxlama sinfi, resurslar, zondlar)                                                  |

Bax [KUBERNETES_DEPLOYMENT_GUIDE.md](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).

## `docker/` — köməkçi şəkillər

| Yol                                 | Məqsəd                                                                                                                 |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `docker/chatgpt-web-codex-browser/` | ChatGPT Web icraçısı — üçün CDP proxy ilə başsız brauzer şəkli. [CHATGPT_WEB.md-ə](../providers/CHATGPT_WEB.md) baxın. |
| `docker/devin-bridge/`              | Devin körpü şəkli, fayl, istehza və şəbəkə qoruyucusu yaradın                                                          |
| `docker/vnc-browser/`               | İnteraktiv brauzer seansları üçün VNC ilə Chromium                                                                     |

Əsas təsvir kök `Dockerfile`; bax [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md).

## `contrib/` — icma reseptləri (rəsmi olaraq dəstəklənmir)

| Yol                     | Məqsəd                                                                                                                                  |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `contrib/podman/`       | Podman kvadletləri (konteyner, həcm, şəbəkə, Redis)                                                                                     |
| `contrib/vps/`          | VPS `compose.yaml` + `.env.example`                                                                                                     |
| `contrib/windows/`      | Windows checkout-dan işləmək üçün `.bat` başlatma qurğuları                                                                             |
| `contrib/session-sync/` | üçüncü tərəf seansı-sinxronizasiya brauzeri uzantısı üçün README — bax [SESSION-SYNC-EXTENSION.md](../guides/SESSION-SYNC-EXTENSION.md) |

## `examples/`

| Yol                             | Məqsəd                                                                     |
| ------------------------------- | -------------------------------------------------------------------------- |
| `examples/omniroute-cmd-hello/` | Minimal komanda plagini — bax [PLUGINS.md](../frameworks/PLUGINS.md)       |
| `examples/plugins/`             | Nümunə plaginlər: langfuse, sorğu-logger, mövzu meneceri, salamlama-banner |
| `examples/quickstart/`          | Müştəri fraqmentləri: curl, Node.js (axios), PHP, Python                   |

---

## `.github/` — GitHub inteqrasiyası

| Yol                                                          | Məqsəd                                                                                                                                                                                                                                                                                         |
| ------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `.github/workflows/`                                         | CI (`ci.yml`, `quality.yml`, `build.yml`), təhlükəsizlik skanları (`codeql.yml`, `semgrep.yml`, `scorecard.yml`, `dast-smoke.yml`), planlaşdırılmış `nightly-*.yml` paketləri, nəşr (`npm-publish.yml`, `docker-publish.yml`, `electron-release.yml`), buraxılış və texniki xidmət iş axınları |
| `.github/actions/npm-ci-retry/`                              | Kompozit fəaliyyət: keş ilə `npm ci` və yenidən cəhd edin                                                                                                                                                                                                                                      |
| `.github/actions/prepare-unit-storage/`                      | Mürəkkəb fəaliyyət: qaçış diskini boşaldır, sonra asılılıqları quraşdırır                                                                                                                                                                                                                      |
| `.github/ISSUE_TEMPLATE/`                                    | Baq, xüsusiyyət və test əhatə məsələsi formaları                                                                                                                                                                                                                                               |
| `.github/pull_request_template.md`, `PULL_REQUEST_TEMPLATE/` | Defolt PR şablonu plus bugfix/feature variantları                                                                                                                                                                                                                                              |
| `.github/CODEOWNERS`, `FUNDING.yml`, `dependabot.yml`        | Kod sahibləri, sponsorluq əlaqələri, asılılıq yeniləmələri                                                                                                                                                                                                                                     |
| `.github/labels.yml`                                         | `npm run labels:sync` tərəfindən tətbiq olunan etiket tərifləri                                                                                                                                                                                                                                |
| `.github/copilot-instructions.md`                            | GitHub Copilot təlimatları (agent-təlimat səthi)                                                                                                                                                                                                                                               |

CI iş xəritəsi: [QUALITY_GATES.md](QUALITY_GATES.md).

## `.husky/` — git qarmaqları

| Fayl         | Məqsəd                                                                                                                                                                                |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pre-commit` | Git identifikasiyası yoxlanışı, lint-mərhələli, gate manifest, sənədlər sinxronizasiyası, istənilən büdcə, tip-miqyaslı ratchet, izlənilən artefaktlar və ui-kit snapshot yoxlamaları |
| `commit-msg` | `scripts/check/check-ai-attribution.mjs` commit mesajında                                                                                                                             |
| `pre-push`   | Qəsdən yüngül: 0-dan çıxan PATH/npm ağlı başında olma yoxlanışı                                                                                                                       |

`.husky/_/` da çəngəl işləmə vaxtı quraşdırma zamanı yaradılır və izlənilmir.

---

## Naviqasiya məsləhətləri

- **Yeni ianəçi?** `CONTRIBUTING.md` → `AGENTS.md` → [ARCHITECTURE.md](ARCHITECTURE.md) → [CODEBASE_DOCUMENTATION.md](CODEBASE_DOCUMENTATION.md).
- **Ümumi bir şeyi dəyişdirmək** (provayder, marşrut, DB modulu, MCP aləti, A2A bacarıq)? [MODIFICATION_SCENARIOS.md](MODIFICATION_SCENARIOS.md) izləyin .
- **Provayder əlavə edilir?** Əvvəlcə [REMOVED_PROVIDERS.md-ni](../reference/REMOVED_PROVIDERS.md) yoxlayın, sonra [PROVIDER_REFERENCE.md](../reference/PROVIDER_REFERENCE.md) -ni çarpaz yoxlayın.
- **Yerli olaraq qaçırsınız?** [SETUP_GUIDE.md](../guides/SETUP_GUIDE.md).
- **Yerləşdirilir?** [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md), [SELF_HOST_GUIDE.md](../getting-started/SELF_HOST_GUIDE.md), [VM_DEPLOYMENT_GUIDE.md](../ops/VM_DEPLOYMENT_GUIDE.md), [FLY_IO_DEPLOYMENT_GUIDE.md](../ops/FLY_IO_DEPLOYMENT_GUIDE.md), [KUBERNETES_DEPLOYMENT_GUIDE.md](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).
- **Buraxılır?** [RELEASE_CHECKLIST.md](../ops/RELEASE_CHECKLIST.md).
- **Keyfiyyətli qapı uğursuz oldu?** [QUALITY_GATES.md](QUALITY_GATES.md) və [QUALITY_GATE_PLAYBOOK.md](../ops/QUALITY_GATE_PLAYBOOK.md).

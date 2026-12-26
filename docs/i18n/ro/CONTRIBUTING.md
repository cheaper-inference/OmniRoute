# Contributing to OmniRoute (Română)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Thank you for your interest in contributing! This guide covers everything you need to get started.

---

## Configurare dezvoltare

### Cerințe preliminare

- **Node.js** `>=22.22.2 <23` sau `>=24.0.0 <27` (recomandat: 24 LTS)
- **npm** 10 +

> **Windows cu Nodul 24:** utilizați versiunea curentă de corecție 24 LTS (cel puțin 24.20.0). Versiunile anterioare se pot anula după teste de succes atunci când `--test-force-exit` închide procesul. [Remedierea Windows libuv](https://github.com/nodejs/node/pull/61999) de la Node abordează această prăbușire de rulare; păstrați aserțiunile de testare și verificările de ieșire ale alergătorului activate.

- **Git**

### Clonează și instalează

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

Utilizați o casă cu propriul arbore de dependență pentru instalare. Pentru a potrivi versiunea npm a lui CI, utilizați pinul din [config/ci/toolchain.json](../../../config/ci/toolchain.json).

`setup:dev` pregătește executabilul Bun blocat, verifică runtimele native instalate, sincronizează `.env` și instalează cârlige Husky. Pregătiți executabilul OpenCode înainte de a rula suita de integrare local.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### Variabile de mediu

Rulați `npm run env:sync` pentru a crea `.env` din șablon sau adăugați intrările lipsă. Acesta generează mașina ID sare pentru un mediu nou și păstrează valorile existente. Serverul furnizează secretele cheilor JWT și API la prima pornire.

Variabile cheie pentru dezvoltare:

| Variabilă              | Implicit de dezvoltare   | Descriere                                                                                                                             |
| ---------------------- | ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                  | Port server                                                                                                                           |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128` | Baza URL pentru frontend                                                                                                              |
| `JWT_SECRET`           | (generat la pornire)     | secret de semnare JWT                                                                                                                 |
| `INITIAL_PASSWORD`     | _(dezactivat)_           | Parolă opțională de prima pornire; lăsați nesetat pentru vrăjitorul de onboarding (jeton de bootstrap unic în jurnalele off-loopback) |
| `APP_LOG_LEVEL`        | `info`                   | Nivelul de verbozitate în jurnal                                                                                                      |

### Setări tablou de bord

Tabloul de bord oferă comutări UI pentru funcții care pot fi configurate și prin variabile de mediu:

| Setarea locației  | Comutați                     | Descriere                                         |
| ----------------- | ---------------------------- | ------------------------------------------------- |
| Setări → Advanced | Modul de depanare            | Activați jurnalele de solicitări de depanare (UI) |
| Setări → General  | Vizibilitatea barei laterale | secțiunile barei laterale Show/hide               |

Aceste setări sunt stocate în baza de date și persistă la reporniri, suprascriind valorile implicite env var atunci când sunt setate.

### Rulează local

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

Compilarea contribuitorului efectuează validare doar prin compilare: nu asamblează distribuția autonomă și nu construiește active de ambalare native opționale. Utilizați versiunea obișnuită de producție atunci când trebuie să validați pachetul care poate fi expediat.

### Creați aspectul de ieșire

| Director  | Cuprins                                                                  | Urmărit |
| --------- | ------------------------------------------------------------------------ | ------- |
| `src/`    | Sursa aplicației (TypeScript / TSX)                                      | Da      |
| `.build/` | Ieșire intermediară — `next build` (gitignored, `distDir = .build/next`) | Nu      |
| `dist/`   | Pachet expediabil — asamblat de `assembleStandalone` (gitignored)        | Nu      |

Conducta de construcție este o singură trecere:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

În plus,`npm run build:release` curăță mai întâi ambele directoare și scrie `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) ca sentinelă de integritate a implementării.

`npm run build:contributor` utilizează profilul de compilare numai pentru backend. Acesta blochează temporar fișierele UI din tabloul de bord în timpul construirii, păstrează gestionatorii de rute API și restaurează fișierele originale după compilare. Utilizați `npm run build` pentru modificări care afectează tabloul de bord UI sau pentru validarea completă a versiunii; profilul de colaborator nu este un înlocuitor pentru versiunea de versiune.

> **VPS deploy notă:** directorul de imagini la distanță `/usr/lib/node_modules/omniroute/app/` este neschimbat. Abilitățile de implementare rsync conținutul `dist/` în el. Doar calea de ieșire a compilației din repo a fost mutată (`app/` → `dist/`).

URLs implicit:

- **Bord** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Flux de lucru Git

> ⚠️ **Nu efectuați NICIODATĂ commit-uri direct în `main`.** Utilizați întotdeauna ramuri pentru funcționalități.
>
> **Baza PR-ului:** vizați ramura activă `release/vX.Y.Z` (nu `main`). Consultați
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) pentru modelul
> cu câte o ramură per versiune și etichetare la livrare.

```bash
# Creați ramura pornind de la cel mai recent commit al versiunii active (exemplu: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... efectuați modificările ...
git commit -m "feat: descrieți modificarea"
git push -u origin feat/your-feature-name
# Deschideți un Pull Request cu baza = release/v3.8.49
```

### Denumirea ramurilor

| Prefix      | Scop                         |
| ----------- | ---------------------------- |
| `feat/`     | Funcționalități noi          |
| `fix/`      | Remedierea erorilor          |
| `refactor/` | Restructurarea codului       |
| `docs/`     | Modificări ale documentației |
| `test/`     | Adăugări/remedieri de teste  |
| `chore/`    | Instrumente, CI, dependențe  |

### Mesajele commit-urilor

Urmați [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: adăugați un disjunctor pentru apelurile furnizorilor
fix: rezolvați cazul-limită al validării secretului JWT
docs: actualizați SECURITY.md cu protecția PII
test: adăugați teste unitare pentru observabilitate
refactor(db): consolidați tabelele pentru limitarea ratei
```

Domenii (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## Teste de rulare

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

Note de acoperire:

- `npm run test:coverage` șterge `coverage/` înainte de a rula `c8`. Măsoară acoperirea sursei pentru suita principală de teste unitare, exclude `tests/**` și include `open-sse/**`.
- Steagul său `--check-coverage` impune 60% statements/lines/functions/branches. Acesta este pragul absolut al regulii Hard 9 în [`AGENTS.md`](../../../AGENTS.md), nu bara care decide o cerere de extragere.
- Bara de blocare este clichetul de acoperire: valorile `coverage.*` în [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json), judecate după CI** Acoperire** verifica. Citiți valorile curente din acel fișier, nu dintr-un document: eliberarea le strânge cu `npm run quality:ratchet -- --update`. O alergare care trece de podeaua de 60% poate eșua totuși clichetul.
- Pe o mașină de dezvoltare tipică `npm run test:coverage` monolitic poate să nu se termine. Întreaga suită scrie zeci de gigaocteți de acoperire brută V8, iar `c8` o pliază pe toate la sfârșitul rulării. CI nu rulează așa. Fiecare fragment de unitate își pliază propria acoperire, iar lucrarea Acoperire combină rezultatele fragmentului într-un singur raport ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), secțiunile „Acoperire unitară: îmbinat pe fragment” și „Clichet de acoperire rulează în `test-coverage`”).
- Pentru a citi rezultatul care decide o cerere de extragere, deschideți-o** Acoperire** verifica. Rezumatul postului conține raportul de acoperire și rezultatul clichetului, iar artefactul `coverage-report` conține `coverage-summary.json` și `coverage-report.md`. Lucrarea rulează numai când fiecare fragment de unitate a fugit și a trecut. La o cerere de extragere nefinalizată, la o solicitare de extragere, CI clasifică ca neavând modificări de cod sau după un fragment roșu,** Acoperire** se afișează ca omis, fără rezumat sau artefact. La o cerere de extragere non-schiță care modifică codul și a fost deschisă dintr-o ramură a acestui depozit, the**PR Acoperire Comentariu** job postează raportul ca comentariu. Când Acoperirea nu a rulat, acel comentariu spune că artefactul de acoperire nu era disponibil.
- Dacă un PR modifică codul de producție în `src/`, `open-sse/`, `electron/` sau `bin/`, trebuie să adauge sau să actualizeze teste automate în același PR
- `npm run coverage:report` tipărește raportul detaliat fișier cu fișier de la cea mai recentă rulare de acoperire
- `npm run test:coverage:legacy` păstrează valoarea mai veche pentru comparație istorică
- Consultați `docs/ops/COVERAGE_PLAN.md` pentru foaia de parcurs de îmbunătățire a acoperirii în faze

### Cerințe pentru cererea de tragere

Înainte de a deschide un PR, utilizați [Calea de Aur Contribuție](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) pentru a rula bucla concentrată pentru ceea ce ați schimbat. Suita completă de unități (sharded în CI, vezi [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ), Vitest, podeaua de acoperire și clichetul (vezi „Notele de acoperire” de mai sus) și construcția de producție sunt responsabilitatea lui CI— rularea lor local nu adaugă niciun semnal pe care verificările PR nu vă vor da deja, iar pe mașinile mai mici poate satura gazda: (#8084)

- Rulați fișierele de testare care acoperă modificarea dvs.: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- Rulați `npm run lint`
- Includeți sau actualizați testele automate în același PR ori de câte ori se modifică codul de producție
- În fișierele `node:test`, puneți fiecare `await` de nivel superior (cum ar fi `await import(...)`) înaintea primului `test()` / `describe()`: sub `--test-force-exit`, testele înregistrate după el nu pot rula niciodată (#18045; impus de `npm run check:test-tla-order`)
- Includeți fișierele de testare modificate sau adăugate în descrierea PR atunci când codul de producție a fost modificat
- Verificați rezultatul SonarQube pe PR când secretele proiectului sunt configurate în CI

Starea actuală a testului:** 122 de fișiere de test unitar** acoperire:

- Furnizor de traducători și conversie de format
- Limitarea ratei, întrerupătorul de circuit și rezistența
- Cache semantic, idempotenta, urmarirea progresului
- Operații și schemă cu baze de date (21 module DB )
- OAuth fluxuri și autentificare
- validarea punctului final API (Zod v4)
- instrumentele serverului MCP și aplicarea domeniului de aplicare
- Sisteme de memorie și abilități

---

## Stilul codului

- **ESLint** — Rulați `npm run lint` înainte de commit
- **Prettier** — Formatare automată prin `lint-staged` la commit (2 spații, punct și virgulă, ghilimele duble, lățime de 100 de caractere, virgule finale es5)
- **TypeScript** — Tot codul din `src/` utilizează `.ts`/`.tsx`; `open-sse/` utilizează `.ts`/`.js`; documentați cu TSDoc (`@param`, `@returns`, `@throws`)
- **Fără `eval()`** — ESLint impune `no-eval`, `no-implied-eval`, `no-new-func`
- **Validare Zod** — Utilizați scheme Zod v4 pentru validarea tuturor datelor de intrare API
- **Denumire**: fișiere = camelCase/kebab-case, componente = PascalCase, constante = UPPER_SNAKE

### Gestionarea erorilor / blocuri catch goale

Nu lăsați niciodată un `catch` neexplicat. Clasificați-l într-una dintre cele două categorii (punând
în practică regula strictă „nu ignorați niciodată în tăcere erorile din fluxurile SSE”):

- **Intenționat (propria noastră curățare/telemetrie de tip best-effort)** — o eroare în acest caz este așteptată și
  inofensivă; adăugați un comentariu explicativ pe un singur rând, fără jurnalizare (jurnalizarea la fiecare cerere este
  zgomotul pe care această convenție îl evită).

  ```ts
  } catch {} // închiderea unui controler deja închis după deconectarea clientului este de așteptat
  ```

- **Trebuie jurnalizat (cod extern/furnizat de apelant sau ignorarea erorii modifică fluxul de control)** — păstrați
  blocul catch (nu permiteți niciodată ca acesta să întrerupă fluxul), dar emiteți un mesaj contextual prin `console.debug`/`warn`, astfel încât
  eroarea să poată fi identificată.

  ```ts
  } catch (e) {
    console.debug("[STREAM] eroare în callback-ul onFailure:", e);
  }
  ```

Consultați `open-sse/utils/stream.ts` și `open-sse/utils/streamHandler.ts` pentru exemple aplicate.

---

## Structura proiectului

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

## Adăugarea unui furnizor nou

### Pasul 1: Înregistrați constantele furnizorului

Adăugați-le în `src/shared/constants/providers.ts` — validate cu Zod la încărcarea modulului.

### Pasul 2: Adăugați executorul (dacă este necesară logică personalizată)

Creați executorul în `open-sse/executors/your-provider.ts`, extinzând executorul de bază.

### Pasul 3: Adăugați translatorul (dacă formatul nu este OpenAI)

Creați translatoare pentru cereri/răspunsuri în `open-sse/translator/`.

### Pasul 4: Adăugați configurația OAuth (dacă se bazează pe OAuth)

Adăugați credențialele OAuth în `src/lib/oauth/constants/oauth.ts` și serviciul în `src/lib/oauth/services/`.

Dacă furnizorul din amonte distribuie un client_id/secret OAuth public sau o cheie Firebase Web API în CLI-ul său public / pachetul pentru browser, **nu** îl/o încorporați ca literal de tip șir. Utilizați `resolvePublicCred()` din `open-sse/utils/publicCreds.ts` și adăugați o intrare de octeți mascată în `EMBEDDED_DEFAULTS`. Fluxul de lucru complet și obligatoriu este documentat în [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md).

În interiorul handlerelor/executorilor, mesajele de eroare care ajung la client trebuie să treacă prin `buildErrorBody()` / `sanitizeErrorMessage()` din `open-sse/utils/error.ts` — nu includeți niciodată valorile brute `err.stack` sau `err.message` în corpul unui răspuns. Consultați [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md).

### Pasul 5: Înregistrați modelele

Adăugați definițiile modelelor în `open-sse/config/providerRegistry.ts`.

### Pasul 6: Adăugați teste

Scrieți teste unitare în `tests/unit/` care să acopere cel puțin:

- Înregistrarea furnizorului
- Traducerea cererilor/răspunsurilor
- Gestionarea erorilor

---

## Remediați un plan gratuit în 10 minute

1. Deschideți pagina oficială a furnizorului. Copiați propoziția sau câmpul JSON care arată modificarea.
2. Găsiți rândul în `open-sse/config/freeModelCatalog.data.ts`. Actualizați `monthlyTokens`, `freeType` sau IDs după cum este necesar. Actualizați comentariul `// evidence:` cu URL, data și citatul. Setați `FREE_CATALOG_CURATED_AT` la data la care ați verificat sursa.
3. Pentru un rând care încă oferă acces gratuit, rulați ajutorul cu furnizorul actualizat și modelul IDs și sursa oficială URL.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   Adăugați JSON la matricea `evidence` din `config/quality/free-catalog-evidence.json`, înlocuind orice intrare pentru acel rând. Completați fiecare `TODO` cu fragmentul sursei, dacă este solicitat, un rezumat, limitări și numele dvs. sau mânerul GitHub. Îndepărtați cheia veche a rândului din `debt` dacă este prezentă. Eliminați înregistrările învechite pentru modelul IDs care au fost eliminate, redenumite sau marcate `discontinued`.

4. În același PR, actualizați sonda furnizorului în `scripts/quality/catalog-drift/manifest.json`. Actualizați expresia așteptată sau afirmația JSON, `excerpt.sha256_16` și `backs`, după caz. Adăugați o sondă dacă furnizorul nu are niciuna. Utilizați un GET public pentru o pagină sau API pe domeniul propriu al furnizorului. Dacă sursa de astăzi contrazice catalogul și remedierea trebuie să aștepte, nu schimbați `backs` pentru a o ascunde. Spuneți așa în problemă și în descrierea PR. Dacă sonda detectează în continuare aceeași modificare după ce o problemă este închisă, detectorul comentează că sonda încă vede linia de bază veche.
5. Efectuați ambele verificări.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. Deschideți PR și adăugați `Closes #<issue>` la descrierea acestuia.

[Raportați o modificare a unui plan gratuit](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). Când scrierea problemelor este activată, detectorul zilnic deschide probleme `catalog-drift` pe care oricine le poate detecta.

---

## Lista de verificare a cererii de tragere

- [ ] Testele trec (`npm test`)
- [ ] Treci de scame (`npm run lint`)
- [ ] Construirea reușește (`npm run build`)
- [ ] Tipuri TypeScript adăugate pentru noi funcții publice și interfețe
- [ ] Fără secrete hardcoded sau valori alternative
- [ ] Acreditări publice în amonte încorporate prin `resolvePublicCred()` (vezi [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) ), niciodată ca literale
- [ ] Răspunsurile de eroare sunt direcționate prin `buildErrorBody()` / `sanitizeErrorMessage()` — fără urme brute de stivă în corpurile de răspuns (a se vedea [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) )
- [ ] Comenzile Shell (`exec` / `spawn`) trec valorile de rulare prin `env`, nu prin interpolare de șiruri
- [ ] Toate intrările validate cu scheme Zod
- [ ] Jurnalul modificărilor** fragment** adăugat sub `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` pentru modificări adresate utilizatorului (vezi [`changelog.d/README.md`](../../../changelog.d/README.md) ) — do** nu** editați `CHANGELOG.md` direct; fragmentele sunt agregate la momentul lansării și nu intră niciodată în conflict între PRs
- [ ] Documentația actualizată (dacă este cazul)
- [ ] Nu s-au deschis alerte noi CodeQL /Scanare secretă sau fiecare a fost respinsă cu o justificare tehnică care face referire la documentul `docs/security/` relevant
- [ ] Rute care generează procese secundare (`/api/mcp/`, `/api/cli-tools/runtime/`) clasificate ca `isLocalOnlyPath()` în `src/server/authz/routeGuard.ts` — vezi [Hard Rule #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] Fără trailere AI/bot `Co-authored-by` în mesajele de confirmare (Hard Rule #16) Colaboratorii umani — a căror muncă este reutilizată sunt creditați cu trailere `Co-authored-by: Name <email>` standard

---

## Publicarea versiunilor

Versiunile sunt gestionate prin fluxul de lucru `/generate-release`. Când este creată o nouă versiune GitHub, pachetul este **publicat automat pe npm** prin GitHub Actions.

Pentru implementările pe VPS, utilizați `npm run build:release` (nu `npm run build`) — acesta efectuează o
recompilare de la zero, asamblează pachetul în `dist/` și scrie fișierul santinelă `dist/BUILD_SHA`.
Apoi utilizați abilitățile `/deploy-vps-*-cc`, care sincronizează prin rsync directorul `dist/` cu directorul `app/` de la distanță.

---

## Obține ajutor

- **Arhitectură** : Vezi [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **API Referință** : Vezi [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **Documente de securitate** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Documente operaționale** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **Probleme** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)

# Contributing to OmniRoute (Italiano)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Thank you for your interest in contributing! This guide covers everything you need to get started.

---

## Configurazione dello sviluppo

### Prerequisiti

- **Node.js** `>=22.22.2 <23`, o `>=24.0.0 <27` (consigliato: 24 LTS)
- **npm** 10 +

> **Windows con il Nodo 24:** utilizzare l'attuale versione della patch 24 LTS (almeno 24.20.0). Le versioni precedenti possono interrompersi dopo che i test hanno avuto esito positivo quando `--test-force-exit` chiude il processo. [La correzione Windows libuv](https://github.com/nodejs/node/pull/61999) di Node risolve questo arresto anomalo del runtime; mantenere abilitate le asserzioni di test e i controlli di uscita del runner.

- **Va bene**

### Clona e installa

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

Utilizza un checkout con il proprio albero delle dipendenze per l'installazione. Per abbinare la versione npm di CI, utilizzare il pin in [config/ci/toolchain.json](../../../config/ci/toolchain.json).

`setup:dev` prepara l'eseguibile Bun bloccato, verifica i runtime nativi installati, sincronizza `.env` e installa gli hook Husky. Preparare l'eseguibile OpenCode prima di eseguire la suite di integrazione localmente.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### Variabili d'ambiente

Esegui `npm run env:sync` per creare `.env` dal modello o aggiungere voci mancanti. Genera la macchina ID salt per un nuovo ambiente e preserva i valori esistenti. Il server fornisce le chiavi segrete JWT e API al primo avvio.

Variabili chiave per lo sviluppo:

| Variabile              | Impostazione predefinita dello sviluppo | Descrizione                                                                                                                                           |
| ---------------------- | --------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                                 | Porta del server                                                                                                                                      |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128`                | Base URL per il frontend                                                                                                                              |
| `JWT_SECRET`           | (generato all'avvio)                    | JWT firma segreta                                                                                                                                     |
| `INITIAL_PASSWORD`     | _(non impostato)_                       | Password di primo avvio opzionale; lasciare non impostato per la procedura guidata di onboarding (token di bootstrap una tantum nei log off-loopback) |
| `APP_LOG_LEVEL`        | `info`                                  | Registra il livello di verbosità                                                                                                                      |

### Impostazioni della dashboard

La dashboard fornisce UI per funzionalità che possono essere configurate anche tramite variabili di ambiente:

| Impostazione della posizione | Attiva/disattiva                | Descrizione                                 |
| ---------------------------- | ------------------------------- | ------------------------------------------- |
| Impostazioni → Avanzate      | Modalità di debug               | Abilita i log delle richieste di debug (UI) |
| Impostazioni → Generale      | Visibilità della barra laterale | sezioni della barra laterale Show/hide      |

Queste impostazioni vengono archiviate nel database e persistono dopo i riavvii, sovrascrivendo le impostazioni predefinite di env var quando impostate.

### Esecuzione locale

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

La build del collaboratore esegue la convalida di sola compilazione: non assembla la distribuzione autonoma né crea risorse di packaging native opzionali. Utilizza la normale build di produzione quando è necessario convalidare il pacchetto spedibile.

### Crea layout di output

| Direttorio | Contenuto                                                             | Seguito |
| ---------- | --------------------------------------------------------------------- | ------- |
| `src/`     | Origine dell'applicazione (TypeScript / TSX)                          | SÌ      |
| `.build/`  | Intermedi — `next build` output (gitignored, `distDir = .build/next`) | NO      |
| `dist/`    | Pacchetto spedibile — assemblato da `assembleStandalone` (gitignored) | NO      |

La pipeline di compilazione è un singolo passaggio:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` inoltre pulisce prima entrambe le directory e scrive `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) come sentinella dell'integrità della distribuzione.

`npm run build:contributor` utilizza il profilo di build solo backend. Blocca temporaneamente i file UI del dashboard durante la creazione, mantiene i gestori di percorsi API e ripristina i file originali dopo la compilazione. Utilizza `npm run build` per modifiche che influiscono sulla dashboard UI o per la convalida completa della versione; il profilo del collaboratore non sostituisce la build di rilascio.

> **nota di distribuzione VPS :** la directory delle immagini remote `/usr/lib/node_modules/omniroute/app/` è rimasta invariata. Le abilità di distribuzione sincronizzano i contenuti di `dist/` al suo interno. È stato spostato solo il percorso di output della build in-repo (`app/` → `dist/`).

URLs predefinito:

- **Pannello di controllo** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Flusso di lavoro Git

> ⚠️ **NON eseguire MAI commit direttamente su `main`.** Utilizzare sempre branch di funzionalità.
>
> **Base della PR:** utilizzare come destinazione il branch `release/vX.Y.Z` attivo (non `main`). Consultare
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) per il modello
> con una release per branch e tag al momento della pubblicazione.

```bash
# Crea un branch dalla punta della release attiva (esempio: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... apporta le modifiche ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# Apri una Pull Request con base = release/v3.8.49
```

### Denominazione dei branch

| Prefisso    | Scopo                         |
| ----------- | ----------------------------- |
| `feat/`     | Nuove funzionalità            |
| `fix/`      | Correzioni di bug             |
| `refactor/` | Ristrutturazione del codice   |
| `docs/`     | Modifiche alla documentazione |
| `test/`     | Aggiunte/correzioni dei test  |
| `chore/`    | Strumenti, CI, dipendenze     |

### Messaggi di commit

Seguire [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add circuit breaker for provider calls
fix: resolve JWT secret validation edge case
docs: update SECURITY.md with PII protection
test: add observability unit tests
refactor(db): consolidate rate limit tables
```

Ambiti (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## Esecuzione di test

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

Note sulla copertura:

- `npm run test:coverage` cancella `coverage/` prima di eseguire `c8`. Misura la copertura del codice sorgente per la suite di unit test principale, esclude `tests/**` e include `open-sse/**`.
- I suoi flag `--check-coverage` applicano il 60% statements/lines/functions/branches. Questo è il minimo assoluto della Hard Rule 9 in [`AGENTS.md`](../../../AGENTS.md), non la barra che decide una richiesta pull.
- La barra di blocco è il cricchetto di copertura: i parametri `coverage.*` in [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json), giudicati dallo CI** Copertura** controllo. Leggi i valori correnti da quel file, non da un documento: la versione li stringe con `npm run quality:ratchet -- --update`. Una corsa che supera il livello del 60% può comunque fallire.
- Su una tipica macchina di sviluppo, `npm run test:coverage` monolitico potrebbe non terminare. L'intera suite scrive decine di gigabyte di copertura V8 grezza e `c8` li ripiega tutti alla fine dell'esecuzione. CI non lo esegue in questo modo. Ogni frammento di unità piega la propria copertura e il processo di copertura combina i risultati del frammento in un unico report ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), sezioni "Copertura unità: unita per frammento" e "Il meccanismo di copertura funziona in `test-coverage`").
- Per leggere il risultato che decide una richiesta pull, apri il suo file** Copertura** controllo. Il riepilogo del lavoro contiene il rapporto di copertura e il risultato del cricchetto, mentre l'artefatto `coverage-report` contiene `coverage-summary.json` e `coverage-report.md`. Il lavoro viene eseguito solo quando ogni frammento di unità è stato eseguito e passato. In una richiesta pull in bozza, in una richiesta pull CI si classifica come senza modifiche al codice o dopo un frammento rosso,** Copertura** viene visualizzato come saltato, senza riepilogo o artefatto. In una richiesta pull non in bozza che modifica il codice ed è stata aperta da un ramo di questo repository, il file**PR Commento sulla copertura** job pubblica il report come commento. Quando la copertura non è stata eseguita, il commento indica che l'elemento di copertura non era disponibile.
- Se uno PR modifica il codice di produzione in `src/`, `open-sse/`, `electron/` o `bin/`, deve aggiungere o aggiornare i test automatizzati nello stesso PR
- `npm run coverage:report` stampa il report dettagliato file per file dell'ultima esecuzione di copertura
- `npm run test:coverage:legacy` conserva la metrica precedente per il confronto storico
- Consulta `docs/ops/COVERAGE_PLAN.md` per la tabella di marcia per il miglioramento graduale della copertura

### Requisiti della richiesta pull

Prima di aprire uno PR, utilizza il [percorso d'oro del contributo](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) per eseguire il ciclo mirato per ciò che hai modificato. La suite di unità completa (shardizzata in CI, vedere [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ), Vitest, il piano di copertura e il cricchetto (vedere "Note sulla copertura" sopra) e la build di produzione sono responsabilità di CI— eseguirli localmente non aggiunge alcun segnale che i controlli PR non ti forniranno già e su macchine più piccole può saturare l'host (#8084):

- Esegui i file di test che coprono la tua modifica: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- Corri `npm run lint`
- Includi o aggiorna i test automatizzati nella stessa PR ogni volta che cambia il codice di produzione
- Nei file `node:test`, inserisci ogni `await` di livello superiore (come `await import(...)`) prima del primo `test()` / `describe()`: sotto `--test-force-exit`, i test registrati dopo non potranno mai essere eseguiti silenziosamente (#18045; imposto da `npm run check:test-tla-order`)
- Includere i file di test modificati o aggiunti nella descrizione PR quando il codice di produzione è cambiato
- Controlla il risultato SonarQube su PR quando i segreti del progetto sono configurati in CI

Stato attuale del test:** 122 file di test unitari** copertura:

- Traduttori del fornitore e conversione del formato
- Limitazione della velocità, interruttore automatico e resilienza
- Cache semantica, idempotenza, tracciamento dei progressi
- Operazioni e schema del database (21 moduli DB )
- flussi OAuth e autenticazione
- Convalida dell'endpoint API (Zod v4)
- Strumenti server MCP e applicazione dell'ambito
- Sistemi di memoria e abilità

---

## Stile del codice

- **ESLint** — Esegui `npm run lint` prima di effettuare il commit
- **Prettier** — Formattazione automatica tramite `lint-staged` al momento del commit (2 spazi, punti e virgola, virgolette doppie, larghezza di 100 caratteri, virgole finali es5)
- **TypeScript** — Tutto il codice in `src/` usa `.ts`/`.tsx`; `open-sse/` usa `.ts`/`.js`; documenta con TSDoc (`@param`, `@returns`, `@throws`)
- **Nessun `eval()`** — ESLint applica le regole `no-eval`, `no-implied-eval`, `no-new-func`
- **Validazione Zod** — Usa schemi Zod v4 per convalidare tutti gli input delle API
- **Convenzioni di denominazione**: file = camelCase/kebab-case, componenti = PascalCase, costanti = UPPER_SNAKE

### Gestione degli errori / blocchi catch vuoti

Non lasciare mai un `catch` senza spiegazione. Classificalo in una delle due categorie seguenti (rendendo operativa
la regola rigida «non ignorare mai silenziosamente gli errori nei flussi SSE»):

- **Intenzionale (operazioni interne di pulizia/telemetria best-effort)** — un errore in questo caso è previsto e
  innocuo; aggiungi un commento di una riga che ne spieghi il motivo, senza logging (questa convenzione evita il
  rumore causato dal logging a ogni richiesta).

  ```ts
  } catch {} // la chiusura di un controller già chiuso dopo la disconnessione del client è prevista
  ```

- **Da registrare nei log (codice esterno/fornito dal chiamante, oppure l'errore ignorato modifica il flusso di controllo)** — mantieni
  il catch (senza mai consentirgli di interrompere il flusso), ma emetti un `console.debug`/`warn` contestuale affinché
  l'errore sia individuabile.

  ```ts
  } catch (e) {
    console.debug("[STREAM] errore del callback onFailure:", e);
  }
  ```

Consulta `open-sse/utils/stream.ts` e `open-sse/utils/streamHandler.ts` per alcuni esempi applicati.

---

## Struttura del progetto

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

## Aggiunta di un nuovo provider

### Passaggio 1: registrare le costanti del provider

Aggiungerle a `src/shared/constants/providers.ts` — con convalida Zod al caricamento del modulo.

### Passaggio 2: aggiungere un executor (se è necessaria una logica personalizzata)

Creare un executor in `open-sse/executors/your-provider.ts` estendendo l'executor di base.

### Passaggio 3: aggiungere un traduttore (se il formato non è OpenAI)

Creare i traduttori di richiesta/risposta in `open-sse/translator/`.

### Passaggio 4: aggiungere la configurazione OAuth (se basata su OAuth)

Aggiungere le credenziali OAuth in `src/lib/oauth/constants/oauth.ts` e il servizio in `src/lib/oauth/services/`.

Se il provider upstream distribuisce un client_id/secret OAuth pubblico o una chiave API Web Firebase all'interno della propria CLI pubblica o del proprio bundle per browser, **non** incorporarlo come stringa letterale. Utilizzare `resolvePublicCred()` da `open-sse/utils/publicCreds.ts` e aggiungere una voce di byte mascherata a `EMBEDDED_DEFAULTS`. Il flusso di lavoro completo e obbligatorio è documentato in [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md).

All'interno di handler/executor, i messaggi di errore inviati al client devono passare attraverso `buildErrorBody()` / `sanitizeErrorMessage()` da `open-sse/utils/error.ts` — non inserire mai `err.stack` o `err.message` non elaborati nel corpo di una Response. Consultare [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md).

### Passaggio 5: registrare i modelli

Aggiungere le definizioni dei modelli in `open-sse/config/providerRegistry.ts`.

### Passaggio 6: aggiungere i test

Scrivere test unitari in `tests/unit/` che coprano almeno:

- Registrazione del provider
- Traduzione di richieste/risposte
- Gestione degli errori

---

## Fissa un piano gratuito in 10 minuti

1. Apri la pagina ufficiale del fornitore. Copia la frase o il campo JSON che mostra la modifica.
2. Trova la riga in `open-sse/config/freeModelCatalog.data.ts`. Aggiorna `monthlyTokens`, `freeType` o IDs secondo necessità. Aggiorna il commento `// evidence:` con URL, data e citazione. Imposta `FREE_CATALOG_CURATED_AT` sulla data in cui hai controllato la fonte.
3. Per una riga che garantisce ancora l'accesso gratuito, esegui l'helper con il provider e il modello aggiornati IDs e la fonte ufficiale URL.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   Aggiungi JSON all'array `evidence` in `config/quality/free-catalog-evidence.json`, sostituendo qualsiasi voce per quella riga. Compila ogni `TODO` con l'estratto della fonte, se richiesto, un riepilogo, le limitazioni e il tuo nome o handle GitHub. Rimuovi la vecchia chiave della riga da `debt`, se presente. Rimuovere i record obsoleti per il modello IDs che sono stati rimossi, rinominati o contrassegnati come `discontinued`.

4. Nello stesso PR, aggiorna la sonda del provider in `scripts/quality/catalog-drift/manifest.json`. Aggiorna la frase prevista o l'asserzione JSON, `excerpt.sha256_16` e `backs` a seconda dei casi. Aggiungi una sonda se il provider non ne ha. Utilizza uno GET pubblico su una pagina o API sul dominio del provider. Se la fonte odierna contraddice il catalogo e la correzione deve attendere, non modificare `backs` per nasconderlo. Ditelo nel numero e nella descrizione PR. Se la sonda rileva ancora la stessa modifica dopo che un problema è stato chiuso come completato, il rilevatore commenta che la sonda vede ancora la vecchia linea di base.
5. Esegui entrambi i controlli.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. Apri PR e aggiungi `Closes #<issue>` alla sua descrizione.

[Segnala una modifica a un piano gratuito](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). Quando la scrittura dei problemi è abilitata, il rilevatore giornaliero apre i problemi `catalog-drift` che chiunque può raccogliere.

---

## Elenco di controllo delle richieste pull

- [ ] Superamento dei test (`npm test`)
- [ ] Passaggi di sfilacciatura (`npm run lint`)
- [ ] La creazione ha successo (`npm run build`)
- [ ] Tipi TypeScript aggiunti per nuove funzioni e interfacce pubbliche
- [ ] Nessun segreto codificato o valore di fallback
- [ ] Credenziali upstream pubbliche incorporate tramite `resolvePublicCred()` (vedi [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) ), mai come valori letterali
- [ ] Le risposte agli errori instradano attraverso `buildErrorBody()` / `sanitizeErrorMessage()` — nessuna traccia dello stack non elaborata nei corpi delle risposte (vedere [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) )
- [ ] I comandi shell (`exec` / `spawn`) passano i valori di runtime tramite `env`, non tramite interpolazione di stringhe
- [ ] Tutti gli input convalidati con schemi Zod
- [ ] Registro delle modifiche** frammento** aggiunto sotto `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` per modifiche rivolte all'utente (vedi [`changelog.d/README.md`](../../../changelog.d/README.md) ) — do** non** modifica direttamente `CHANGELOG.md` ; i frammenti vengono aggregati al momento del rilascio e non entrano mai in conflitto tra PRs
- [ ] Documentazione aggiornata (se applicabile)
- [ ] Nessun nuovo avviso CodeQL /Scansione segreta aperto o ciascuno respinto con giustificazione tecnica che fa riferimento al documento `docs/security/` pertinente
- [ ] Percorsi che generano processi figli (`/api/mcp/`, `/api/cli-tools/runtime/`) classificati come `isLocalOnlyPath()` in `src/server/authz/routeGuard.ts` — vedere [Hard Rule #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] Nessun trailer AI/bot `Co-authored-by` nei messaggi di commit (regola dura #16) Ai collaboratori umani — il cui lavoro viene riutilizzato vengono accreditati i trailer `Co-authored-by: Name <email>` standard

---

## Rilascio

I rilasci vengono gestiti tramite il workflow `/generate-release`. Quando viene creata una nuova release su GitHub, il pacchetto viene **pubblicato automaticamente su npm** tramite GitHub Actions.

Per i deployment su VPS, usa `npm run build:release` (non `npm run build`): esegue una
ricompilazione pulita, assembla il bundle in `dist/` e scrive il file sentinella `dist/BUILD_SHA`.
Quindi usa le skill `/deploy-vps-*-cc`, che sincronizzano `dist/` tramite rsync con la directory remota `app/`.

---

## Ottenere aiuto

- **Architettura** : Vedi [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **API Riferimento** : Vedi [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **Documenti sulla sicurezza** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Documenti operativi** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **Problemi** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)

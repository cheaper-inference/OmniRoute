# Contributing to OmniRoute (Deutsch)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Thank you for your interest in contributing! This guide covers everything you need to get started.

---

## Entwicklungs-Setup

### Voraussetzungen

- **Node.js** `>=22.22.2 <23` oder `>=24.0.0 <27` (empfohlen: 24 LTS)
- **npm** 10 +

> **Windows mit Knoten 24:** Verwenden Sie die aktuelle 24- LTS -Patch-Version (mindestens 24.20.0). Frühere Versionen können nach erfolgreichen Tests abbrechen, wenn `--test-force-exit` den Prozess schließt. [Windows libuv-Fix](https://github.com/nodejs/node/pull/61999) von Node behebt diesen Laufzeitabsturz. Lassen Sie die Testzusicherungen und Runner-Exit-Prüfungen aktiviert.

- **Git**

### Klonen und installieren

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

Verwenden Sie für die Installation einen Checkout mit eigenem Abhängigkeitsbaum. Um mit der NPM-Version von CI übereinzustimmen, verwenden Sie den Pin in [config/ci/toolchain.json](../../../config/ci/toolchain.json).

`setup:dev` bereitet die gesperrte ausführbare Bun Datei vor, überprüft die installierten nativen Laufzeiten, synchronisiert `.env` und installiert Husky-Hooks. Bereiten Sie die ausführbare OpenCode vor, bevor Sie die Integrationssuite lokal ausführen.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### Umgebungsvariablen

Führen Sie `npm run env:sync` aus, um `.env` aus der Vorlage zu erstellen oder fehlende Einträge hinzuzufügen. Es generiert den Maschinen ID Salt für eine neue Umgebung und behält vorhandene Werte bei. Der Server stellt beim ersten Start die JWT und API Schlüsselgeheimnisse bereit.

Schlüsselvariablen für die Entwicklung:

| Variable               | Entwicklungsstandard        | Beschreibung                                                                                                                                                              |
| ---------------------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                     | Server-Port                                                                                                                                                               |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128`    | Basis URL für Frontend                                                                                                                                                    |
| `JWT_SECRET`           | (wird beim Start generiert) | JWT -Signaturgeheimnis                                                                                                                                                    |
| `INITIAL_PASSWORD`     | _(unscharf)_                | Optionales Erststart-Passwort; Lassen Sie die Einstellung für den Onboarding-Assistenten deaktiviert (einmaliges Bootstrap-Token in Protokollen außerhalb des Loopbacks). |
| `APP_LOG_LEVEL`        | `info`                      | Ausführlichkeitsgrad des Protokolls                                                                                                                                       |

### Dashboard-Einstellungen

Das Dashboard bietet UI -Schalter für Funktionen, die auch über Umgebungsvariablen konfiguriert werden können:

| Standort festlegen        | Umschalten                    | Beschreibung                                 |
| ------------------------- | ----------------------------- | -------------------------------------------- |
| Einstellungen → Erweitert | Debug-Modus                   | Debug-Anforderungsprotokolle aktivieren (UI) |
| Einstellungen → Allgemein | Sichtbarkeit der Seitenleiste | Show/hide Seitenleistenabschnitte            |

Diese Einstellungen werden in der Datenbank gespeichert und bleiben über Neustarts hinweg bestehen, wobei sie bei Festlegung die Standardeinstellungen der Umgebungsvariablen überschreiben.

### Lokal ausgeführt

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

Der Contributor-Build führt eine reine Kompilierungsvalidierung durch: Er assembliert weder die eigenständige Distribution noch erstellt er optionale native Paketierungsressourcen. Verwenden Sie den regulären Produktions-Build, wenn Sie das versandfähige Paket validieren müssen.

### Erstellen Sie ein Ausgabelayout

| Verzeichnis | Inhalt                                                                     | Verfolgt |
| ----------- | -------------------------------------------------------------------------- | -------- |
| `src/`      | Anwendungsquelle (TypeScript / TSX)                                        | Ja       |
| `.build/`   | Zwischenausgabe — `next build` (gitignored, `distDir = .build/next`)       | NEIN     |
| `dist/`     | Lieferbares Paket — zusammengestellt von `assembleStandalone` (gitignored) | NEIN     |

Die Build-Pipeline ist ein einzelner Durchgang:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` bereinigt außerdem zuerst beide Verzeichnisse und schreibt `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) als Deploy Integrity Sentinel.

`npm run build:contributor` verwendet das reine Backend-Build-Profil. Während der Erstellung werden UI Dateien des Dashboards vorübergehend gestuft, API Routenhandler bleiben erhalten und die Originaldateien werden nach der Erstellung wiederhergestellt. Verwenden Sie `npm run build` für Änderungen, die sich auf das Dashboard UI auswirken, oder für die vollständige Release-Validierung. Das Mitwirkendenprofil ist kein Ersatz für den Release-Build.

> **VPS -Bereitstellungshinweis:** Das Remote-Image-Verzeichnis `/usr/lib/node_modules/omniroute/app/` bleibt unverändert. Die Deploy-Skills rsyncen den Inhalt von `dist/` hinein. Nur der In-Repo-Build-Ausgabepfad wurde verschoben (`app/` → `dist/`).

Standard URLs:

- **Armaturenbrett** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Git-Workflow

> ⚠️ **NIEMALS direkt in `main` committen.** Verwende immer Feature-Branches.
>
> **PR-Basis:** Verwende den aktiven `release/vX.Y.Z`-Branch als Ziel (nicht `main`). Siehe
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) für das Modell
> „ein Branch pro Release“ mit Tagging bei der Veröffentlichung.

```bash
# Vom aktuellen Stand des aktiven Release-Branches abzweigen (Beispiel: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... Änderungen vornehmen ...
git commit -m "feat: describe your change"
git push -u origin feat/your-feature-name
# Einen Pull Request mit base = release/v3.8.49 öffnen
```

### Branch-Benennung

| Präfix      | Zweck                             |
| ----------- | --------------------------------- |
| `feat/`     | Neue Funktionen                   |
| `fix/`      | Fehlerbehebungen                  |
| `refactor/` | Umstrukturierung des Codes        |
| `docs/`     | Änderungen an der Dokumentation   |
| `test/`     | Ergänzungen/Korrekturen von Tests |
| `chore/`    | Tooling, CI, Abhängigkeiten       |

### Commit-Nachrichten

Befolge [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add circuit breaker for provider calls
fix: resolve JWT secret validation edge case
docs: update SECURITY.md with PII protection
test: add observability unit tests
refactor(db): consolidate rate limit tables
```

Scopes (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## Ausführen von Tests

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

Hinweise zur Deckung:

- `npm run test:coverage` löscht `coverage/` bevor `c8` ausgeführt wird. Es misst die Quellenabdeckung für die Testsuite der Haupteinheit, schließt `tests/**` aus und schließt `open-sse/**` ein.
- Seine `--check-coverage` Flags erzwingen 60 % statements/lines/functions/branches. Das ist die absolute Untergrenze von Hard Rule 9 in [`AGENTS.md`](../../../AGENTS.md), nicht die Leiste, die über eine Pull-Anfrage entscheidet.
- Der Blockierbalken ist die Abdeckungsratsche: die `coverage.*` Metriken in [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json), beurteilt durch den CI** Abdeckung** überprüfen. Lesen Sie die aktuellen Werte aus dieser Datei, nicht aus einem Dokument: Die Version verschärft sie mit `npm run quality:ratchet -- --update`. Bei einem Lauf, der die 60 %-Marke überschreitet, kann die Ratsche immer noch scheitern.
- Auf einer typischen Entwicklungsmaschine wird der monolithische `npm run test:coverage` möglicherweise nicht fertiggestellt. Die gesamte Suite schreibt Dutzende Gigabyte an roher V8-Abdeckung, und `c8` faltet sie am Ende des Laufs vollständig zusammen. CI führt es nicht auf diese Weise aus. Jeder Unit-Shard faltet seine eigene Coverage, und der Coverage-Job kombiniert die Shard-Ergebnisse in einem Bericht ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), Abschnitte „Unit-Coverage: pro Shard zusammengeführt“ und „Die Coverage-Ratsche läuft in `test-coverage`“).
- Um das Ergebnis zu lesen, das über eine Pull-Anfrage entscheidet, öffnen Sie diese** Abdeckung** überprüfen. Die Jobzusammenfassung enthält den Abdeckungsbericht und das Ratchet-Ergebnis, und das `coverage-report` Artefakt enthält `coverage-summary.json` und `coverage-report.md`. Der Job wird nur ausgeführt, wenn jeder Unit-Shard ausgeführt und bestanden wurde. Bei einem Pull-Request-Entwurf, bei einem Pull-Request klassifiziert der CI als ohne Codeänderungen vorliegend oder nach einem Red Shard,** Abdeckung** wird als übersprungen angezeigt, ohne Zusammenfassung oder Artefakt. Bei einer Nicht-Entwurfs-Pull-Anfrage, die den Code ändert und aus einem Zweig dieses Repositorys geöffnet wurde, wird die** Kommentar PR -Berichterstattung** job postet den Bericht als Kommentar. Wenn Coverage nicht ausgeführt wurde, heißt es in diesem Kommentar, dass das Coverage-Artefakt nicht verfügbar war.
- Wenn ein PR den Produktionscode in `src/`, `open-sse/`, `electron/` oder `bin/` ändert, muss er automatisierte Tests im selben PR hinzufügen oder aktualisieren
- `npm run coverage:report` druckt den detaillierten Datei-für-Datei-Bericht des letzten Coverage-Laufs
- `npm run test:coverage:legacy` behält die ältere Metrik für den historischen Vergleich bei
- Die Roadmap zur schrittweisen Verbesserung der Abdeckung finden Sie unter `docs/ops/COVERAGE_PLAN.md`

### Pull-Request-Anforderungen

Before opening a PR, use the [Contribution Golden Path](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) to run the focused loop for what you changed. The full unit suite (sharded in CI, see [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md)), Vitest, the coverage floor and ratchet (see "Coverage notes" above), and the production build are CI's responsibility — running them locally adds no signal the PR checks will not already give you, and on smaller machines it can saturate the host (#8084):

- Führen Sie die Testdateien aus, die Ihre Änderung abdecken: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- Führen Sie `npm run lint` aus
- Fügen Sie automatisierte Tests in denselben PR ein oder aktualisieren Sie sie, wenn sich der Produktionscode ändert
- Platzieren Sie in `node:test` Dateien jedes `await` der obersten Ebene (z. B. `await import(...)`) vor dem ersten `test()` / `describe()`: Unter `--test-force-exit` können danach registrierte Tests niemals stillschweigend ausgeführt werden (#18045; erzwungen durch `npm run check:test-tla-order`).
- Fügen Sie die geänderten oder hinzugefügten Testdateien in die PR -Beschreibung ein, wenn sich der Produktionscode ändert
- Überprüfen Sie das SonarQube Ergebnis auf dem PR, wenn die Projektgeheimnisse in CI konfiguriert sind

Aktueller Teststatus:** 122 Unit-Testdateien** Abdeckung:

- Anbieter von Übersetzern und Formatkonvertierungen
- Ratenbegrenzung, Leistungsschalter und Belastbarkeit
- Semantischer Cache, Idempotenz, Fortschrittsverfolgung
- Datenbankoperationen und Schema (21 DB Module)
- OAuth Flows und Authentifizierung
- API -Endpunktvalidierung (Zod V4)
- MCP Server-Tools und Bereichsdurchsetzung
- Gedächtnis- und Fähigkeitssysteme

---

## Codestil

- **ESLint** — Vor dem Commit `npm run lint` ausführen
- **Prettier** — Beim Commit automatisch über `lint-staged` formatiert (2 Leerzeichen, Semikolons, doppelte Anführungszeichen, 100 Zeichen Zeilenbreite, nachgestellte Kommas gemäß es5)
- **TypeScript** — Der gesamte Code unter `src/` verwendet `.ts`/`.tsx`; `open-sse/` verwendet `.ts`/`.js`; mit TSDoc dokumentieren (`@param`, `@returns`, `@throws`)
- **Kein `eval()`** — ESLint erzwingt `no-eval`, `no-implied-eval`, `no-new-func`
- **Zod-Validierung** — Zod-v4-Schemas für die Validierung aller API-Eingaben verwenden
- **Benennung**: Dateien = camelCase/kebab-case, Komponenten = PascalCase, Konstanten = UPPER_SNAKE

### Fehlerbehandlung / leere catch-Blöcke

Ein `catch` darf niemals unerklärt bleiben. Ordne es einer von zwei Kategorien zu (dies setzt
die strikte Regel „Fehler in SSE-Streams niemals stillschweigend verschlucken“ praktisch um):

- **Beabsichtigt (eigene Best-Effort-Bereinigung/Telemetrie)** — ein Fehler ist hier zu erwarten und
  harmlos; füge einen einzeiligen Kommentar zur Begründung hinzu, ohne Logging (diese Konvention
  vermeidet störende Log-Ausgaben bei jeder Anfrage).

  ```ts
  } catch {} // das Schließen eines bereits geschlossenen Controllers nach einem Client-Verbindungsabbruch ist zu erwarten
  ```

- **Sollte protokolliert werden (externer/vom Aufrufer bereitgestellter Code oder das Verschlucken ändert den Kontrollfluss)** — behalte
  den catch-Block bei (der Stream darf dadurch niemals unterbrochen werden), gib aber eine kontextbezogene `console.debug`-/`warn`-Meldung aus, damit der
  Fehler auffindbar ist.

  ```ts
  } catch (e) {
    console.debug("[STREAM] Fehler im onFailure-Callback:", e);
  }
  ```

Anwendungsbeispiele findest du unter `open-sse/utils/stream.ts` und `open-sse/utils/streamHandler.ts`.

---

## Projektstruktur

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

## Hinzufügen eines neuen Providers

### Schritt 1: Provider-Konstanten registrieren

Zu `src/shared/constants/providers.ts` hinzufügen — wird beim Laden des Moduls mit Zod validiert.

### Schritt 2: Executor hinzufügen (falls benutzerdefinierte Logik erforderlich ist)

Einen Executor in `open-sse/executors/your-provider.ts` erstellen, der den Basis-Executor erweitert.

### Schritt 3: Translator hinzufügen (falls kein OpenAI-Format verwendet wird)

Request-/Response-Translator in `open-sse/translator/` erstellen.

### Schritt 4: OAuth-Konfiguration hinzufügen (falls OAuth-basiert)

OAuth-Anmeldedaten in `src/lib/oauth/constants/oauth.ts` und den Service in `src/lib/oauth/services/` hinzufügen.

Wenn der Upstream-Provider eine öffentliche OAuth-client_id/ein öffentliches OAuth-Secret oder einen Firebase-Web-API-Schlüssel innerhalb seiner öffentlichen CLI bzw. seines Browser-Bundles bereitstellt, darf dieser **nicht** als Stringliteral eingebettet werden. `resolvePublicCred()` aus `open-sse/utils/publicCreds.ts` verwenden und einen maskierten Byte-Eintrag zu `EMBEDDED_DEFAULTS` hinzufügen. Der vollständige verpflichtende Workflow ist in [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) dokumentiert.

In Handlern/Executors müssen Fehlermeldungen, die den Client erreichen, über `buildErrorBody()` / `sanitizeErrorMessage()` aus `open-sse/utils/error.ts` verarbeitet werden — niemals unverarbeitete Werte aus `err.stack` oder `err.message` in einen Response-Body einfügen. Siehe [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md).

### Schritt 5: Modelle registrieren

Modelldefinitionen in `open-sse/config/providerRegistry.ts` hinzufügen.

### Schritt 6: Tests hinzufügen

Unit-Tests in `tests/unit/` schreiben, die mindestens Folgendes abdecken:

- Provider-Registrierung
- Request-/Response-Übersetzung
- Fehlerbehandlung

---

## Erstellen Sie in 10 Minuten einen kostenlosen Plan

1. Öffnen Sie die offizielle Seite des Anbieters. Kopieren Sie den Satz oder JSON Feld, das die Änderung anzeigt.
2. Suchen Sie die Zeile in `open-sse/config/freeModelCatalog.data.ts`. Aktualisieren Sie `monthlyTokens`, `freeType` oder IDs nach Bedarf. Aktualisieren Sie den `// evidence:` -Kommentar mit URL, Datum und Zitat. Setzen Sie `FREE_CATALOG_CURATED_AT` auf das Datum, an dem Sie die Quelle überprüft haben.
3. Für eine Zeile, die weiterhin freien Zugriff gewährt, führen Sie das Hilfsprogramm mit dem aktualisierten Anbieter und Modell IDs und der offiziellen Quelle URL aus.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   Fügen Sie JSON zum `evidence` Array in `config/quality/free-catalog-evidence.json` hinzu und ersetzen Sie dabei alle Einträge für diese Zeile. Füllen Sie jedes `TODO` bei Bedarf mit dem Quellauszug, einer Zusammenfassung, den Einschränkungen und Ihrem Namen oder GitHub Handle. Entfernen Sie den alten Schlüssel der Zeile aus `debt`, falls vorhanden. Entfernen Sie veraltete Datensätze für das Modell IDs, die entfernt, umbenannt oder mit `discontinued` markiert wurden.

4. Aktualisieren Sie im selben PR die Probe des Anbieters in `scripts/quality/catalog-drift/manifest.json`. Aktualisieren Sie gegebenenfalls die erwartete Phrase oder JSON -Behauptung, `excerpt.sha256_16` und `backs`. Fügen Sie eine Sonde hinzu, wenn der Anbieter keine hat. Verwenden Sie ein öffentliches GET für eine Seite oder API für die eigene Domain des Anbieters. Wenn die heutige Quelle im Widerspruch zum Katalog steht und der Fix warten muss, ändern Sie `backs` nicht, um ihn auszublenden. Sagen Sie es in der Ausgabe und in der PR -Beschreibung. Wenn das Probe immer noch dieselbe Änderung erkennt, nachdem ein Problem als abgeschlossen geschlossen wurde, meldet der Detektor, dass das Probe immer noch die alte Baseline sieht.
5. Führen Sie beide Prüfungen durch.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. Öffnen Sie das PR und fügen Sie `Closes #<issue>` zu seiner Beschreibung hinzu.

[Melden Sie eine Änderung an einem kostenlosen Plan](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). Wenn das Schreiben von Vorgängen aktiviert ist, öffnet der tägliche Detektor `catalog-drift` Vorgänge, die jeder lesen kann.

---

## Pull-Request-Checkliste

- [ ] Tests bestanden (`npm test`)
- [ ] Fusseldurchgänge (`npm run lint`)
- [ ] Build erfolgreich (`npm run build`)
- [ ] TypeScript -Typen für neue öffentliche Funktionen und Schnittstellen hinzugefügt
- [ ] Keine fest codierten Geheimnisse oder Fallback-Werte
- [ ] Öffentliche Upstream-Anmeldeinformationen, eingebettet über `resolvePublicCred()` (siehe [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) ), niemals als Literale
- [ ] Fehlerantworten werden über `buildErrorBody()` / `sanitizeErrorMessage()` — weitergeleitet, keine Rohstack-Traces in den Antworttexten (siehe [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) )
- [ ] Shell-Befehle (`exec` / `spawn`) übergeben Laufzeitwerte über `env`, nicht über String-Interpolation
- [ ] Alle Eingaben mit Zod -Schemas validiert
- [ ] Änderungsprotokoll** Fragment** unter `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` für benutzerseitige Änderungen hinzugefügt (siehe [`changelog.d/README.md`](../../../changelog.d/README.md) ) — do** nicht** `CHANGELOG.md` direkt bearbeiten; Fragmente werden zum Zeitpunkt der Veröffentlichung aggregiert und stehen niemals in Konflikt zwischen PRs
- [ ] Dokumentation aktualisiert (falls zutreffend)
- [ ] Es wurden keine neuen CodeQL /Secret-Scanning-Warnungen geöffnet oder jede einzelne wurde mit technischer Begründung unter Bezugnahme auf das entsprechende `docs/security/` -Dokument abgewiesen
- [ ] Routen, die untergeordnete Prozesse (`/api/mcp/`, `/api/cli-tools/runtime/`) erzeugen, die in `src/server/authz/routeGuard.ts` — als `isLocalOnlyPath()` klassifiziert sind, siehe [Hard Rule #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] Keine AI/bot `Co-authored-by` Trailer in Commit-Nachrichten (harte Regel #16). — Mitarbeitern, deren Arbeit wiederverwendet wird, werden Standard- `Co-authored-by: Name <email>` Trailer gutgeschrieben

---

## Veröffentlichung

Veröffentlichungen werden über den Workflow `/generate-release` verwaltet. Wenn ein neues GitHub Release erstellt wird, wird das Paket über GitHub Actions **automatisch auf npm veröffentlicht**.

Verwenden Sie für VPS-Deployments `npm run build:release` (nicht `npm run build`) — dieser Befehl führt einen sauberen
Neuaufbau durch, stellt das Bundle in `dist/` zusammen und schreibt die Sentinel-Datei `dist/BUILD_SHA`.
Verwenden Sie anschließend die Skills `/deploy-vps-*-cc`, die `dist/` per rsync mit dem Remote-Verzeichnis `app/` synchronisieren.

---

## Hilfe bekommen

- **Architektur** : Siehe [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **API Referenz** : Siehe [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **Sicherheitsdokumente** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Ops-Dokumente** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **Probleme** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)

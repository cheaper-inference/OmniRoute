# Release Checklist (Deutsch)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> Optimierter Release-Ablauf, der Claude -Code-Kenntnisse für die Automatisierung nutzt.
>
> **Halten Sie die queue/branch zwischen den Veröffentlichungen grün:** siehe [RELEASE_GREEN.md](./RELEASE_GREEN.md) (`/green-prs` Familie + `npm run check:release-green` + `/babysit` + nightly). Führen Sie dies regelmäßig — und insbesondere aus** vor** Diese Checkliste — sorgt dafür, dass das Release PR grün startet.

## Kurzfassung

```bash
# 1. Version erhöhen + CHANGELOG generieren (Skill)
/version-bump-cc patch    # oder minor/major

# 2. Qualitätsprüfung lokal ausführen
npm run check              # Linting + Tests
npm run test:coverage      # vollständige Coverage-Prüfung (60/60/60/60)

# 3. Build & Smoke-Test
npm run build
npm run test:e2e           # optional, aber empfohlen

# 4. Release generieren (Skill)
/generate-release-cc

# 5. Bereitstellen (Skill)
/deploy-vps-both-cc        # oder akamai-cc / local-cc

# 6. Release-Nachweise erfassen (Skill)
/capture-release-evidences-cc
```

## npm Trusted Publishing (Standard seit v3.8.51) — auf Anfrage bereitgestellt, direkt als Fallback

`npm-publish.yml` veröffentlicht über** npm Trusted Publishing (OIDC)** Standardmäßig: Der `stage-npm` Job (von Github gehostet) tauscht das ID-Token von GitHub gegen einen kurzlebigen NPM-Anmeldedatensatz für diesen Lauf aus — Kein langlebiger NPM-Token in den Repository-Geheimnissen, keine 2FA-Eingabeaufforderung, Herkunft angehängt. Das ist die Umgehung der NPM-Sanktionen, da Token, die 2FA überspringen, zurückgezogen werden; Es stellt den vollautomatischen Ablauf wieder her, den das Projekt bis Version 3.8.48 hatte, und behält dabei die WS1-Garantie bei (ein durchgesickertes Token kann nicht allein veröffentlicht werden, — es gibt kein Token).

**Einmalige Einrichtung (Inhaber):** npmjs.com →-Paket `omniroute` →-Einstellungen → _Trusted Publisher_ → GitHub: Eigentümer `diegosouzapw`, Repo `OmniRoute`, Workflow `npm-publish.yml` (Umgebung: keine). Bis dies der Fall ist, schlägt der automatische Schritt mit `ENEEDAUTH` fehl: erneutes Versenden mit `publish_mode=staged` (unten) oder `direct`.

**Vor jedem Tag erforderlich:** Senden Sie `npm-publish.yml` mit `dry_run=true` beim letzten Commit. Es erstellt, packt, bootet und installiert den Tarball auf die gleiche Weise wie die Veröffentlichung, ohne Veröffentlichung; Die Laufzusammenfassung zeichnet den SHA-256 auf.

```bash
gh workflow run npm-publish.yml --ref release/vX.Y.Z -f dry_run=true   # dry_run defaults to false, which publishes
```

- **Grün** bedeutet, dass `publish` und jeder `validate-npm-install` Abschnitt erfolgreich waren und die Veröffentlichungsjobs übersprungen wurden.
- **Rot** bedeutet kein Tag: Reparieren Sie den Release-Zweig und proben Sie den neuen Kopf.
- Wiederholen Sie die Probe, wenn sich eine versendete Datei seit der Probe geändert hat oder wenn sie älter als 24 Stunden ist: `npm install` löst Abhängigkeitsbereiche am Tag der Ausführung auf.
- Das Tag wird bei einem Commit von `main` verwendet. Führen Sie `git fetch origin main` aus. Wenn `git diff --name-only <rehearsed commit> origin/main` eine Datei auflistet, die versendet wird, testen Sie auch `main` (`--ref main`).

### Gestaffelte Veröffentlichung (auf Anfrage — `publish_mode=staged`)

Der npm-publish-Workflow veröffentlicht nicht mehr direkt: Er startet den gepackten Tarball (`check:pack-boot`) und führt dann `npm stage publish` — aus. Die genauen Bytes werden in der Registrierung geparkt.** nicht installierbar** bis der Eigentümer zustimmt. Das menschliche 2FA-Tor bewegte sich, um den Beweis zu AFTER, nicht davor.

**Besitzerfluss, nachdem der Workflow grün wird:**

1. `npm stage list omniroute` — finden Sie die Phasen-ID (auch in der Workflow-Zusammenfassung gedruckt).
2. Überprüfen Sie die bereitgestellten Bytes (empfohlen): `npm stage download <id>`, installieren Sie dann den heruntergeladenen Tarball in einem temporären Präfix und starten Sie ihn (`npm run check:pack-boot` automatisiert das gleiche Pack →-install-→ Boot-Urteil in CI).
3. `npm stage approve <id>` — die 2FA-Eingabeaufforderung IS die Veröffentlichung. `npm stage reject <id>` verwirft.
4. Post-Publish-Netz: Der Post-Publish-Verifizierer (WS1.4 des v3.8.49-Plans) installiert die veröffentlichte Version aus der öffentlichen Registrierung in einem sauberen Container und startet sie.

**Notfall-Fallback:** `workflow_dispatch` mit `publish_mode=direct` stellt das alte sofortige `npm publish` wieder her (nur verwenden, wenn sich das Staging selbst schlecht verhält; notieren Sie, warum).

**Einmalige Härtung (Inhaber, npmjs.com):** Konfigurieren Sie den vertrauenswürdigen Herausgeber für `omniroute` im Nur-Stufen-Modus, sodass ein durchgesickertes langlebiges Token nicht direkt von einem beliebigen Ort aus `npm publish` kann. — CI kann nur bereitstellen; nur die 2FA-Releases des Eigentümers.

**Playbook zu kaputten Artefakten (unverändert):** `npm deprecate omniroute@<bad> "<reason> — use <fixed>"` als Standardreflex (Minuten, reversibel); `npm unpublish` nur innerhalb des 72h/no-dependents Fensters und niemals als erster Zug. Docker: Niemals ein Versions-Tag neu schreiben. — Rollback wird `latest` auf den letzten guten Digest verwiesen.

**Docker Hub `latest` (erforderlich bei jeder stabilen SemVer Veröffentlichung):** Der `docker-publish` Workflow muss taggen** beide** `X.Y.Z` und, wenn `should-promote-latest.sh` zustimmt, ist dies der höchste stabile SemVer, `:latest` mit dem** gleiche Zusammenfassung** . Nach dem Job: Der Hub `latest`-Digest entspricht dem neuen SemVer-Digest und `last_updated` wird verschoben. Belassen Sie `:latest` nicht auf einem älteren Build, während in den Versionshinweisen Korrekturen erwähnt werden, die nur auf Git vorhanden sind. Verfassen Sie Schnellstarts mit `:latest`; GitOps sollte `X.Y.Z` weiterhin pinnen. Siehe [Docker Release-Kanäle](../guides/DOCKER_GUIDE.md#release-channels) und #10317.

**Docker Hub-Organisations-Repository (`cheaperinference/omniroute`):** Docker Hub kann ein Repository nicht zwischen Namespaces verschieben, daher behält `diegosouzapw/omniroute` seinen Pull-Verlauf und jede Veröffentlichung bei, und der `mirror-org-dockerhub` Job von `docker-publish` kopiert jede veröffentlichte Version (und `:latest` wenn sie hochgestuft wird) von `ghcr.io/cheaper-inference/omniroute` in das Organisations-Repository. Es benötigt die `DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN`-Geheimnisse; Ohne sie bleibt der Job grün mit der Warnung „Docker Hub org Mirror übersprungen“ und die anderen Registrys veröffentlichen normal. Um dort später eine freigegebene Version zu veröffentlichen, führen Sie Folgendes aus:** Aktionen → Docker Image in den Docker Hub org → Run-Workflow spiegeln** mit `version=X.Y.Z` (und `promote_latest` für die höchste stabile Version): Es kopiert die vorhandenen Images, kein Neuaufbau. Die Docker Hub-Übersicht dieses Repositorys wird von Hand festgelegt: Der API, der sie bearbeitet, lehnt Organisationszugriffstoken ab. Fügen Sie den Inhalt von `deploy/dockerhub/README.md` ein, derselben Datei, die der Veröffentlichungsworkflow an `diegosouzapw/omniroute` sendet.

Der gleiche Workflow kopiert auch jede Version bis zum 30.06.2027 in das alte GHCR Paket `ghcr.io/diegosouzapw/omniroute`, sodass Installationen, die noch daran angeheftet sind, weiterhin aktualisiert werden. Sein Index trägt die Beschreibung „nach `ghcr.io/cheaper-inference/omniroute` verschoben“. Es benötigt das `GHCR_LEGACY_TOKEN` Geheimnis (ein klassisches persönliches Zugriffstoken von `diegosouzapw` mit `write:packages`); Ohne diese Funktion wird der Job mit der Warnung „Legacy GHCR Mirror übersprungen“ übersprungen.

### Kandidatenbild für eine eingefrorene Veröffentlichung

`docker-publish` überspringt Pushvorgänge zu einem Release-Zweig, sobald dieser nicht mehr der Standardzweig ist. Vor dem Taggen manuell ausführen**Docker Kandidatenbild** wobei `ref` auf den eingefrorenen Release-Zweig oder den vollständigen Commit SHA eingestellt ist. Der Workflow erstellt das Image, testet Login und Passkeys und behält das Image standardmäßig als dreitägiges Ausführungsartefakt bei, ohne es zu veröffentlichen.

### DigitalOcean Marketplace-Bild

Sobald der Workflow den Standardzweig erreicht, kann der [DigitalOcean Marketplace-Bildworkflow](../../.github/workflows/digitalocean-marketplace.yml) erfolgreich sein** Auf Docker Hub veröffentlichen** Führen Sie einen Stable-Tag aus. Die Repository-Variable `DO_MARKETPLACE_AUTO` ist standardmäßig nur dann auf manuellen Versand eingestellt, wenn sie nicht gesetzt oder `off`. Verwenden Sie `build` für den Schnappschuss und HTTPS-Rauchtest oder `submit`, um auch den getesteten Schnappschuss zur Überprüfung zu senden. Automatische Ausführungen überspringen Versionen mit einem vorhandenen Snapshot.

Versenden Sie manuell mit der Release-Version, um sie neu zu erstellen. Die Standard- `submit=false`-Builds und Smoke-Tests; `submit=true` reicht auch ein. Beide Trigger erfordern passende Digests für das Release-Tag und `cheaperinference/omniroute:latest`. Anmeldeinformationen und Eintragsüberprüfung finden Sie im [Bildkit](../../deploy/digitalocean/README.md).

## Hotfix-Schnellspur (Label `hotfix`)

Ein mit `hotfix` gekennzeichneter PR überspringt die umfangreiche CI-Matrix (E2E mit 9 Shards, Coverage-Ratchet,
Quality-Gate, Quality-Extended) und behält die schnellen Gates mit hoher Aussagekraft bei: Build,
Unit-Shards, Integration, Vitest, Lint/Typecheck, Docs-Sync, `check:pack-artifact`
und den Boot-Smoke-Test des Tarballs (`check:pack-boot`). Ziel: grün in ≤15 Min. statt in ~33 Min.

**Zugangsrichtlinie — alle vier Voraussetzungen sind erforderlich (nach dem Vorbild der Notfallspuren von Chromium/VS Code/Node):**

1. **Schweregrad**: Die Produktion ist defekt — ein veröffentlichtes Artefakt stürzt beim Start ab /
   ein Sicherheitsfix / jeder Benutzer des Releases ist betroffen. „Wichtig“ bedeutet nicht „defekt“.
2. **Berechtigung**: Nur der Repository-Eigentümer wendet das Label `hotfix` an. Das Label IST
   die Genehmigung — bei einem Kampagnen-PR darf es niemals eigenmächtig verwendet werden.
3. **Nachweis**: Der PR-Text verlinkt den vorherigen vollständig grünen umfangreichen Lauf (die Suite,
   die von den übersprungenen Jobs erneut validiert würde) sowie den eigenen Test des Fixes, der zuerst fehlschlägt und anschließend erfolgreich ist.
4. **Umfang**: Nur Cherry-Pick — der minimale Fix, keine Refactorings, keine beiläufig mitgenommenen Änderungen.

Die übersprungene Coverage-/Ratchet-Oberfläche wird durch den nächsten vollständigen Lauf auf dem
Release-Branch erneut validiert (kontinuierlich grüner Release-Status) — die Spur überspringt nur das WARTEN, niemals die Validierung.
Reine Test-Diffs (alle Dateien unter `tests/`, keine unter `tests/e2e/`) überspringen die E2E-
Matrix automatisch und ohne Label.

## Detaillierte Checkliste

### Vorabversion

- [ ] Alle für diese Version vorgesehenen PRs werden mit `release/vX.Y.0` zusammengeführt
- [ ] Alle offenen Linear/issue Elemente für diese Version werden geschlossen oder auf den nächsten Meilenstein verschoben
- [ ] CI grün auf `release/vX.Y.0` Zweig
- [ ] Keine `TODO(release)`-Markierungen im Code: `grep -r "TODO(release)" src/ open-sse/`
- [ ] Docker `runtime-os` Basis-Image auf dem neuesten Stand (derzeit `cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd`)

### Version und Änderungsprotokoll

- [ ] Führen Sie `/version-bump-cc <patch|minor|major>` aus (Claude Code Skill)
  - Unebenheiten `package.json`, `electron/package.json`
  - Generiert `CHANGELOG.md` aus Git-Commits seit dem letzten Tag neu
  - Aktualisiert README.md Abzeichen
- [ ] Überprüfen Sie CHANGELOG.md manuell und bereinigen Sie Commit-Nachrichten bei Bedarf
- [ ] Stellen Sie sicher, dass der neueste Semver-Abschnitt in `CHANGELOG.md` mit `package.json` Version übereinstimmt
- [ ] Behalten Sie `## [Unreleased]` als ersten Changelog-Abschnitt für anstehende Arbeiten bei
- [ ] Das Update `docs/openapi.yaml` → `info.version` muss mit `package.json` Version übereinstimmen

### Codequalität

- [ ] `npm run lint` — 0 Fehler (Warnungen liegen bereits vor)
- [ ] `npm run typecheck:core` — sauber
- [ ] `npm run typecheck:noimplicit:core` — sauber (streng)
- [ ] `npm run check:cycles:ratchet` — innerhalb der gefrorenen `metrics.cycles` Decke (nackter `check:cycles` verlässt 1 in jedem Zyklus, #15281)
- [ ] `npm run check:any-budget:t11` — innerhalb des Budgets
- [ ] `npm run check:route-validation:t06` — sauber
- [ ] `npm run check:node-runtime` — unterstützte Laufzeituntergrenze erfüllt (`>=22.22.2 <23`, `>=24.0.0 <27`, pro `SUPPORTED_NODE_RANGE` in `src/shared/utils/nodeRuntimeSupport.ts`; abgestimmt auf `package.json` `engines`)

### Testen

- [ ] `npm run test:unit` — pass
- [ ] `npm run test:vitest` — pass (MCP Server, autoCombo, Cache)
- [ ] `npm run test:coverage` — Tor 60/60/60/60 zufrieden (statements/lines/functions/branches)
- [ ] `npm run test:integration` — pass (bei Änderungen berühren Sie DB / Handler)
- [ ] `npm run test:combo:matrix` — pass (Combo-Strategiematrix: beweist die Auswahlentscheidungen aller 22 öffentlichen Routing-Strategien deterministisch; wird ausgeführt, wenn Combo-Routing, Strategieauflösung oder Fallback-Logik berührt werden)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` —**optional/manual** (Gated Real-Upstream Smoke; bezieht einen schreibgeschützten DB Snapshot von VPS `root@192.168.0.15`; trifft echte Anbieter, kostet Credits; läuft nie in CI; überspringt sauber ohne das Gate)
- [ ] `npm run test:combo:live:vps` —**optional/manual** (Phase-3 VPS Live Smoke: 7 HTTP Szenarien gegen den Live `.15` Server über einfachen Knoten ESM; erfordert `ssh root@192.168.0.15`; creates/deletes nur `__live_test__*` Kombinationen; trifft echte Anbieter; läuft nie in CI)
- [ ] `npm run test:e2e` — pass (UI ändert sich)
- [ ] `npm run test:protocols:e2e` — pass (MCP/A2A ändert sich)
- [ ] `npm run test:ecosystem` — pass

### Haken (Husky validiert)

Husky-Hooks leben in `.husky/` und werden automatisch bei Git-Operationen ausgeführt.

- **vorab festlegen:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **Vorschub:** schnelle deterministische Tore — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (aktiviert am 13.06.2026). Schließt absichtlich `test:unit` aus (langsam; abgedeckt durch den CI `test-unit` Job).
  - Führen Sie `npm run test:unit` manuell aus, bevor Sie Release-Zweige pushen.

Wenn ein Hook fehlschlägt: Beheben Sie das zugrunde liegende Problem und umgehen Sie es nicht mit `--no-verify`.

### Konventionelle Commits

Alle releasegebundenen Commits müssen dem `type(scope): subject` Format folgen.

**Gültige Typen:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**Gültige Bereiche:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`

Wichtige Änderungen: `BREAKING CHANGE:` Fußzeile oder `!` nach dem Bereich hinzufügen (z. B. `feat(api)!: drop /v0`).

### Dokumentation

- [ ] `npm run check:docs-sync` besteht (automatische Ausführung durch Pre-Commit)
- [ ] `npm run check:docs-all` geht vorbei. Die Empfehlung `check:deprecated-versions` markiert Versionen, die explizit OmniRoute zugeschrieben werden (3.6.x und früher) und ignoriert Datumsangaben.
- [ ] `npm run check:env-doc-sync` beendet 0 — Code ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env-Vertrag ist intakt
- [ ] `npm run check:doc-links` beendet 0 — keine defekten internen Markdown-Referenzen nach der Umstrukturierung
- [ ] `docs/architecture/ARCHITECTURE.md` auf storage/runtime Drift überprüft
- [ ] `docs/guides/TROUBLESHOOTING.md` überprüfte die Umgebungsvariable und die Betriebsdrift
- [ ] Wenn sich `.env.example` geändert hat: `docs/reference/ENVIRONMENT.md` aktualisiert
- [ ] Wenn eine neue Funktion ein UI hat: `docs/guides/USER_GUIDE.md` erwähnt es
- [ ] Wenn die neue Funktion API: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` aktualisiert hat
- [ ] Wenn es sich bei der neuen Funktion um ein Modul handelt: Es ist ein dediziertes `docs/<MODULE>.md` vorhanden
- [ ] Bei Breaking Change: `docs/guides/TROUBLESHOOTING.md` hat einen Migrationshinweis

### i18n

- [ ] `npm run i18n:check` beendet 0 — Übersetzungsstatus (`.i18n-state.json`) in Synchronisierung mit Quelldokumenten (keine verschobenen Quellen im strikten Modus; Warnungsmodus-Hinweis ist für Dokumentkorrekturen in letzter Minute akzeptabel, sollte aber vor dem Markieren 0 sein)
- [ ] `npm run i18n:check-ui-coverage` beendet 0 — jedes UI Gebietsschema bei oder über der 80 %-Abdeckungsuntergrenze
- [ ] `npm run i18n:sync-ui:dry` meldet 0 fehlende Schlüssel in allen 66 Zielgebietsschemas (jedes Gebietsschema außer der `en` Quelle).
- [ ] Wenn sich die englischen Quelldokumente geändert haben, führen Sie vor dem Taggen `npm run i18n:run` aus (erfordert `OMNIROUTE_TRANSLATION_API_KEY` in `.env`).
- [ ] Übersetzungsbeiträge können auf die nächste Veröffentlichung verschoben werden, wenn sie geringfügig sind (Spur in CHANGELOG).

### Datenbankmigrationen

- [ ] Wenn `src/lib/db/migrations/` neue Dateien hat:
  - [ ] Jede Migration ist idempotent (`CREATE TABLE IF NOT EXISTS` usw.)
  - [ ] In Transaktionen verpackte Migrationen
  - [ ] Korrekt nummeriert (keine Lücken in der Reihenfolge)
- [ ] Test bei Neuinstallation: Löschen Sie `~/.omniroute/omniroute.db` und führen Sie `npm run dev` aus
- [ ] Testen Sie die vorhandene Installation: Sichern Sie DB, führen Sie die Migration aus und überprüfen Sie das Schema
- [ ] WAL Dateien (`-wal`, `-shm`) werden korrekt behandelt, wenn bei der Migration Tabellen neu geschrieben werden

### Anbieterkatalog (Zod-validiert)

- [ ] `src/shared/constants/providers.ts` Zod Schema zum Ladezeitpunkt gültig
  - [ ] Alle Anbieter verfügen über Pflichtfelder (`id`, `label`, `kind` usw.)
  - [ ] `freeNote` sorgte für neue kostenlose Anbieter
  - [ ] OAuth Anbieter haben `oauthConfig` in `src/lib/oauth/constants/oauth.ts` registriert
- [ ] Wenn neuer Anbieter hinzugefügt: entsprechender Executor in `open-sse/executors/`
- [ ] Bei Nicht-OpenAI-Format: Übersetzer in `open-sse/translator/`
- [ ] Im `open-sse/config/providerRegistry.ts` registrierte Modelle
- [ ] Unit-Tests zur Klassifizierung und Weiterleitung von `tests/unit/`-Anbietern

### Desktop (Electron)

Wenn sich `electron/` geändert hat:

- [ ] `npm run electron:smoke:packaged` geht vorbei
- [ ] Builds, die für mindestens eines von `:win`, `:mac` und `:linux` getestet wurden
- [ ] Code Signing-Zertifikate sind nicht abgelaufen (bei Signierung)
- [ ] `electron/package.json` Version entspricht dem Root- `package.json`
- [ ] Der Kanalzeiger für die automatische Aktualisierung wurde aktualisiert, wenn er für `stable` freigegeben wurde

### Build-Layout

Das Repository verwendet drei unterschiedliche Ausgabeverzeichnisse — niemals verwechselt werden sollten:

| Verzeichnis | Zweck                                                              | Verfolgt?        |
| ----------- | ------------------------------------------------------------------ | ---------------- |
| `src/`      | Anwendungsquelle (TypeScript / TSX)                                | Ja               |
| `.build/`   | Erstellen Sie Zwischenprodukte — `next build`-Ausgabe (`distDir`)  | Nein (ignoriert) |
| `dist/`     | Lieferbares NPM-Bundle — zusammengestellt von `assembleStandalone` | Nein (ignoriert) |

> **Betreiberhinweis:** Das Remote- VPS Image-Verzeichnis bleibt `/usr/lib/node_modules/omniroute/app/`. Nur die** im Repo** Build-Ausgabe verschoben (`app/` → `dist/`). Die Bereitstellungsfähigkeiten rsync `dist/` Inhalte in das Remote- `app/` Verzeichnis — keine Änderungen VPS-Pfads erforderlich.

**Ablauf für einen einzelnen Build:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

Führen Sie NOT `npm run build` aus, gefolgt von einem separaten `npm run build:cli` für die Bereitstellung — Verwenden Sie `npm run build:release` das einen sauberen + Sentinel-Neuaufbau in einem Befehl durchführt.

### Artefaktvalidierung

- [ ] `npm run build:release` ist erfolgreich und `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` reinigt — ohne `app.__qa_backup`, `scripts/scratch`, `package-lock.json` oder andere lokale Rückstände
- [ ] `dist/server.js` existiert nach dem Build
- [ ] Optionaler lokaler gepackter Laufzeitrauch: `npm run dev:candidate -- validate` nach `npm run dev:candidate -- build` bootet den gepackten Tarball auf einem isolierten `DATA_DIR` und prüft `/api/health` + `/v1/models` (siehe [Beitrag Golden Path](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) )

<a id="tagging--release"></a>

### Markieren und Freigeben

- [ ] Vor dem Zusammenführen der Veröffentlichung PR: jedes Bein von**Docker Installationsvalidierung** ist auf den Kopf gestellt. Durch das Schließen eines PR werden die Ausführungen abgebrochen, die noch in der Warteschlange stehen oder ausgeführt werden
- [ ] Vor dem Tag: Die `npm-publish.yml`-Probe (`dry_run=true`) ist grün für das Commit-Tag ( [Details](#npm-trusted-publishing-default-since-v3851--staged-on-request-direct-as-fallback) ).
- [ ] Auf dem Kopf von PR wurden die Jobs `Lint`, `Build` und `Unit Tests` als `success` beendet. `Gate / CI` passiert auch, wenn sie übersprungen wurden
- [ ] Führen Sie nach der Zusammenführung `git fetch origin main` aus und vergleichen Sie die Dateien: `git diff --name-only <release PR head> origin/main`. Keine Ausgabe bedeutet, dass `main` die gleichen Dateien wie PR hat. Warten Sie vor dem Tag, bis jeder Job von `main` ausgeführt wird, da einige nur dort ausgeführt werden, z. B. `Ecosystem E2E` und `Electron Package Smoke`. Die Ausnahmen sind `Unit Tests`, das PR bereits weitergegeben hat, und die Jobs, die sie benötigen: `Coverage`, `SonarQube`, `Gate / CI` und `CI Dashboard`. Lesen Sie diese, wenn der Lauf endet. Ein roter Job stoppt das Tag, bis es jemand liest. Jede Ausgabe bedeutet, dass der gesamte Lauf abgewartet werden muss. In jedem Fall bleiben die NPM-Probe und die oben genannten Docker Installationen erforderlich
- [ ] Führen Sie `/generate-release-cc` (Claude Code Skill) aus:
  - Erstellt das Tag `vX.Y.Z`
  - Pusht Tag und Branch
  - Öffnet GitHub Version mit dem Änderungsprotokolltext
  - Hängt Electron-Installer an (falls erstellt)

Die Veröffentlichungsstatistiken stammen aus der `CHANGELOG.md` des Tags. Überprüfen Sie daher vor dem Taggen die Gesamtwerte. Ein Gremium, das vor der letzten Versöhnung einberufen wurde, kann andere Punkte haben. Rendern Sie beide Dateien zusammen** nach dem Markieren** und stoppt, wenn das Rendern fehlschlägt. Das vollständige Hauptbuch kann das Textlimit von GitHub auf 125.000 Zeichen überschreiten, daher wird es in den Anhang aufgenommen und der Hauptteil enthält den kuratierten Entwurf mit den getaggten Statistiken.

- [ ] Oder manuell:

  ```bash
  tag=vX.Y.Z
  git tag -a "$tag" -m "Release $tag"
  git push origin "$tag"
  release_files="$(mktemp -d)"
  draft_body=path/to/release-draft.md
  node scripts/release/render-release-notes.mjs "$tag" "$release_files" "$draft_body" &&
    gh release create "$tag" "$release_files/CHANGELOG-$tag.md" \
      --verify-tag --notes-file "$release_files/release-body.md"
  ```

Das dritte Argument ist der kuratierte Markdown-Entwurf: Upgrade-Notizen, Highlights und Credits. Ohne sie verfügt der Textkörper nur über die getaggten Statistiken und einen Zeiger auf den Anhang.

Verwenden Sie ein neues Ausgabeverzeichnis. Der Entwurf muss einen `Release by the numbers` Abschnitt mit beiden Mitwirkendenzeilen enthalten. Wenn das angrenzende `Entries by type` Label vorhanden ist, muss ihm seine Tabelle folgen. Der Renderer ersetzt die generierten Tabellen durch die getaggte Version und behält die umgebenden Hervorhebungen bei; Es liest niemals das Änderungsprotokoll des Arbeitsbaums oder berechnet die Gesamtzahl der Mitwirkenden neu. Überprüfen Sie den gerenderten Körper und das Asset, bevor Sie eine GitHub Version veröffentlichen oder aktualisieren. Veröffentlichen Sie den früheren Entwurf nicht.

### Einsetzen

Bereitstellungsfähigkeiten verwenden den leichten Rsync-Flow — nein `npm pack`, nein `npm i -g`:

- [ ] Verwenden Sie den Bereitstellungs-Skill, der dem Ziel entspricht:
  - `/deploy-vps-local-cc` — lokal VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Akamai VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — beides
- [ ] Bestätigen Sie vor der Bereitstellung `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] Build muss dort ausgeführt werden, wo `node_modules` real ist (Haupt-Checkout oder `npm ci`'d worktree — NOT ein symbolischer Arbeitsbaum)
- [ ] Bereitgestellte Instanz des Rauchtests:
  - Öffnen Sie `/dashboard/health` → und prüfen Sie, ob die Versionszeichenfolge mit der Version übereinstimmt
  - Führen Sie eine `/v1/chat/completions` Anfrage bei einem bekannten Anbieter aus
  - Überprüfen Sie, `/api/monitoring/health` `CLOSED`-Leistungsschalter zurückgibt
  - Bestätigen Sie, dass MCP Transporte antworten (`/mcp` HTTP, `/mcp-sse` SSE).

### Nach der Veröffentlichung

- [ ] Bevor Sie den PR öffnen, der `main` zurück in den nächsten Release-Zweig bringt, führen Sie die Katalogregel aus, mit der PR konfrontiert wird. Führen Sie es auf dem eigenen Zweig von PR aus (auf dem Release-Zweig wird `SKIP` ausgegeben), wobei `BASE_SHA` auf die Spitze des Release-Zweigs gesetzt ist: `node scripts/i18n/check-key-completeness.mjs --mode=pr`, dann erneut mit `--catalog=cli`. Öffnen Sie das PR zur Überprüfung, nicht als Entwurf
- [ ] Führen Sie `/capture-release-evidences-cc` aus (Claude Code Skill)
  - Erfasst WebP screenshots/recordings neuer Funktionen
  - Wird den Versionshinweisen/Blogbeiträgen beigefügt
- [ ] Aktualisieren Sie GitHub Discussions / Discord mit der Veröffentlichungsankündigung
- [ ] Offener Meilenstein für die nächste Version
- [ ] Wenn kritisch: Diskussion anpinnen oder im `news.json` für In-App-Banner posten

### Öffentliches Radar-Starttor

Die Radarankündigung erfolgt absichtlich mit `active: false`. Die Aktivierung ist eine separate Änderung, nachdem jedes der folgenden Elemente nachgewiesen wurde:

- [ ] Alle gestapelten Radar- PRs werden zusammengeführt und der Release-Tip CI ist grün
- [ ] Stellen Sie es bereit und bestätigen Sie, dass Radarbildschirme standardmäßig sichtbar sind und die Feed-Synchronisierung bis zur Aktivierung inaktiv bleibt
- [ ] Rauchen Sie `GET /planos`, `/termos`, `/privacidade` und `/reembolso` auf dem genannten Radar-Host
- [ ] Plattenbetreiber identity/contact/address und inhabergenehmigte Rechtsprüfung im privaten Dienst
- [ ] Üben Sie Stripe Checkout und den signierten Webhook nur im Testmodus aus
- [ ] Führen Sie eine verschlüsselte Transaktions-E-Mail-Zustellung mit dem genehmigten sender/domain durch
- [ ] Nachweis der Backup-Wiederherstellung und eines überwachten, budgetbegrenzten Forschungslaufs
- [ ] Genehmigen Sie die BRL/PIX-Überprüfungsrichtlinie, bevor Sie Spendennachweise annehmen
- [ ] Aktivieren Sie den öffentlichen Checkout erst nach den vorherigen Toren und aktivieren Sie dann das neue `news.json` ID
- [ ] Stellen Sie sicher, dass das Home-Banner eine lokalisierte Kopie verwendet und ein neues ID erneut angezeigt wird, nachdem ein älteres ID verworfen wurde

## Smoke-Test für eingebettete Dienste (v3.8.4+)

Vor der Veröffentlichung eines Releases, das Änderungen an eingebetteten Diensten enthält, Folgendes überprüfen:

### Start mit frischer DB (erkennt Migrationskollisionen — nach dem v3.8.4-Hotfix hinzugefügt)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — 10 s auf den Start warten
- [ ] `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` gibt `"9router"` zurück (NICHT 404, NICHT 500). Bestätigt, dass die Migration `071_services.sql` angewendet und die Zeile eingefügt wurde.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` gibt 3 Zeilen zurück.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` gibt 2 Zeilen zurück (bestätigt, dass `070_webhooks_kind_metadata.sql` angewendet wurde).
- [ ] `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` wird erfolgreich ausgeführt — schützt vor zukünftigen Kollisionen.

### 9Router

- [ ] `POST /api/services/9router/install` gibt innerhalb von 2 min den Status 200 mit `installedVersion` zurück
- [ ] `POST /api/services/9router/start` gibt innerhalb von 30 s den Status 200 und `state: "running"` zurück
- [ ] `GET /api/services/9router/status` meldet `health: "healthy"`
- [ ] `POST /v1/chat/completions` mit `"model": "9router/auto/..."` gibt den Status 200 zurück (End-to-End-Routing über 9Router)
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard` rendert die native Benutzeroberfläche von 9Router innerhalb des Proxys (kein direktes `127.0.0.1:port`-iframe)
- [ ] `POST /api/services/9router/rotate-key` gibt `{ keyRotated: true }` zurück und der Dienst wird ordnungsgemäß neu gestartet
- [ ] `POST /api/services/9router/stop` gibt den Status 200 und `state: "stopped"` zurück
- [ ] `GET /api/services/9router/logs?tail=50` gibt einen SSE-Stream mit einem `snapshot`-Ereignis zurück, das die letzten Zeilen enthält
- [ ] Die Installation in einer Umgebung ohne `npm` im PATH gibt den Status 500 mit einer verständlichen Fehlermeldung (ohne Stacktrace) zurück

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install` gibt innerhalb von 2 min den Status 200 zurück
- [ ] `POST /api/services/cliproxy/start` gibt innerhalb von 30 s den Status 200 und `state: "running"` zurück
- [ ] `GET /api/services/cliproxy/status` meldet `health: "healthy"`
- [ ] `POST /api/services/cliproxy/stop` gibt den Status 200 und `state: "stopped"` zurück
- [ ] `GET /api/services/cliproxy/logs?tail=50` gibt einen SSE-Stream zurück

### Sicherheitsregression

- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` gibt `403 LOCAL_ONLY` zurück
- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` gibt `403 LOCAL_ONLY` zurück
- [ ] Fehlerantworten von `/api/services/*` enthalten weder `err.stack` noch absolute Dateipfade

## v3.8.0 + prüft

Überprüfen Sie vor dem Versand einer Version 3.8.x die folgenden zusätzlichen Punkte:

- [ ] `omniroute --tray` bootet auf macOS (systray2 in `~/.omniroute/runtime/` installiert)
- [ ] `omniroute --tray` bootet auf Linux (erfordert DISPLAY; eleganter Fehler, wenn nicht festgelegt)
- [ ] `omniroute --tray` bootet auf Windows (PowerShell NotifyIcon, keine zusätzlichen Binärdateien)
- [ ] `omniroute config tray enable` erstellt einen Autostart-Eintrag; deaktivieren entfernt es
- [ ] `npm install -g omniroute@<this-version>` führt die Postinstallation ohne schwerwiegenden Exit aus
- [ ] Der Update-Pfad behält optionale Deps bei: `omniroute update --apply` und der Auto-Updater führen `npm install -g … --include=optional` aus, sodass `optionalDependencies` (better-sqlite3, keytar und der llmlingua SLM Stack: `@atjsh/llmlingua-2@3.0.0`, `@huggingface/transformers`, `js-tiktoken`) ein Update überleben. Für die Stufe „ultra `modelPath` SLM ist außerdem das Tinybert-Modell erforderlich, das bei der ersten Verwendung automatisch auf `${DATA_DIR}/models/llmlingua` heruntergeladen wird. Postinstall (`scripts/build/colocateOptionals.mjs`) ordnet dann den optionalen SLM-Abschluss gemeinsam in `dist/node_modules` ein, sodass der Worker eine SINGLE `@huggingface/transformers` ^4.3.2-Instanz auflöst. — Der eigenständige Trace bündelt nur Transformatoren, nicht die dynamisch importierten Optionen. Ohne dies würde der Worker also llmlingua-2 für die Transformatoren des Stammverzeichnisses laden und die SLM Ebene würde sich stillschweigend öffnen.
- [ ] `omniroute status` funktioniert ohne `.env` (CLI Token-Pfad, nur Loopback)
- [ ] `curl http://localhost:20128/api/shutdown` gibt 401 zurück (immer geschützte Route)
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` gibt 401 zurück (Loopback-Guard)
- [ ] SQLite-Laufzeit wird beim ersten Start in `bundled` aufgelöst (gebündelte Binärdatei, gültig für die Plattform).
- [ ] SQLite-Laufzeit greift auf `runtime` zurück, wenn `node_modules/better-sqlite3` gelöscht wird
- [ ] Der intelligente MCP Filter komprimiert die echte `playwright-mcp browser_snapshot` Ausgabe (≥ Reduzierung um 50 %).
- [ ] Alle 10 `skills/omniroute*/SKILL.md` Dateien können öffentlich über Raw GitHub URL abgerufen werden
- [ ] Der Onboarding-Assistent zeigt den Stufentourschritt „So funktioniert es“ bei der Neueinrichtung
- [ ] Das Home-Dashboard-Tierabdeckungs-Widget zeigt configured/active Anzahl an

---

## 3.9.0 LTS-Schnitt (in 3.8.58 einstudiert)

Nach v3.8.59 ist die nächste Version 3.9.0, und ihre Spitze wird zu zwei langlebigen Zweigen: `stable/v3` (die v3- LTS Linie, npm `latest`) und `develop` (v4, angehoben auf 4.0.0, npm `nightly`). Das branch/channel Modell, der Forward-Port und die Labels befinden sich in [RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md) ; Der Plan befindet sich im [ROADMAP](../../ROADMAP.md) (Phase 3). Der Schnitt läuft einmal; 3.8.58 probt es Ende für Ende auf einer Verzweigung und 3.8.59 schließt mit der [GO/NO-GO-Checkliste](./LTS_GO_NO_GO.md).

### Probelauf (schreibgeschützt, jederzeit sicher)

```bash
npm run release:dry-run-lts-cut                       # the real cut: 3.9.0 from HEAD, previous tag v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # pin the source commit
```

`scripts/release/dry-run-lts-cut.mjs` führt nichts aus: Es liest git und `gh` und gibt die gesamte Sequenz aus —-Vorbedingungen (Quelle wird aufgelöst, das Quell-Repository hat den vollständigen Verlauf — ein flacher Klon kann `stable/v3` nicht pushen, die empfangende Seite lehnt das Paket beim ersten gepfropften übergeordneten Element ab, also schneidet es von einem vollständigen Klon oder `git fetch --unshallow origin` ab, erstes — Vorheriges-Tag existiert, `package.json` ist die Zielversion, ein `release-freeze` Problem ist offen, kein offenes `Release branch not green` Problem auf einem bestehenden Release-Zweig — a Zweig, der nicht existiert, meldet `?` unbekannt, nie grün. Die —-Omni-Warteschlange landet den Release- PRs (G11: `config/merge-queue/config.json` gültig, sein `bases` verwaltet den Release-Zweig, `mode` `live`, sein Label existiert), der `release/*` Regelsatz blockiert immer noch Löschung und Force-Push, und `stable/v3` und `develop` existieren noch nicht), die beiden Verzweigungsschritte, die Ruhe-Workflow auslösen und `if:` Bedingungen wahr werden (und die durch a Repository-Variable oder an das kanonische Repository angeheftet), die erwarteten Dist-Tags (`latest` → 3.9.0, `next` und `nightly` leer) und das Rollback. Exit `0` = `RESULT: READY`, `1` = eine Blockierungsvorbedingung fehlgeschlagen (`✗`), `2` = Verwendungsfehler. `--advisory <id,...>` stuft einen Scheck auf eine Warnung (`!`) herab, ohne ihn auszublenden.

Führen Sie den Probelauf des echten Schnitts aus, während der 3.9.0-Release-Freeze noch offen ist — die Zweige nach dem Tag erstellt werden und bevor Phase 12c den Freeze aufhebt.

### 3.8.58 Probe (nur Gabel)

```bash
# 1. Dry-run on the current tip with rehearsal parameters
npm run release:dry-run-lts-cut -- --target-version 3.8.58 --previous-tag v3.8.57 \
  --advisory freeze,base-green

# 2. Execute against a FORK remote (origin, or any remote whose URL is the canonical
#    repository, is refused; every step asks for confirmation on the terminal)
git remote add rehearsal https://github.com/<you>/OmniRoute.git
node scripts/release/dry-run-lts-cut.mjs --execute --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green

# 3. Exercise the dormant workflows in the fork (workflow_dispatch where the dry-run
#    reports a canonical-repository pin), then roll back
node scripts/release/dry-run-lts-cut.mjs --execute --rollback --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green
```

Der Develop-Bump-Commit wird mit Git-Plumbing erstellt (kein Arbeitsbaum wird berührt) und stößt dieselben fünf Dateien wie ein Cycle-Open-Commit an: `package.json`, `open-sse/package.json`, `electron/package.json`, `package-lock.json` und `docs/openapi.yaml`. Der Abschnitt `[4.0.0]` CHANGELOG und seine i18n-Spiegel werden anschließend auf `develop` vor seinem ersten PR geöffnet. Das Skript ändert niemals die npm dist-tags — und testet diese auf einem Scratch-Paket.

### PR-Vorschauartefakt (einmal erstellen, dieselben Bytes hochstufen)

`.github/workflows/preview-artifact.yml` erstellt einen Produktions-Tarball aus einem PR Kopf und validiert genau diesen Build (#8084-Slice (a)). Nur Same-Repository PRs ; nichts wird veröffentlicht.

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # or add the `preview-artifact` label
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # preview install
```

Der Lauf führt `npm ci`, `npm run build:cli-api`, `npm run build:release`, `npm run check:pack-artifact` aus, packt den Tarball, führt `npm run check:pack-boot` (gefälschte Geheimnisse, ephemeres Datenverzeichnis) aus, packt neu und schlägt fehl, sofern der Digest nicht identisch ist, zeichnet dann `artifact-identity.json` auf (Kopf SHA, Basis SHA, Lockfile-Hash, Plattform, Arch, Knoten ABI, Bundler, Build-Richtlinie — `scripts/release/artifact-identity.mjs`) und attestiert den Tarball in einem separaten Job. Um eine Vorschau zu bewerben, muss dieser Tarball installiert werden: Niemals aus dem Quellcode neu erstellen.

### Der Schnitt (3.9.0, nach GO)

1. GO wurde in [LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md) aufgezeichnet.
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` gibt `RESULT: READY` aus.
3. Erstellen Sie die Zweige auf `origin` manuell mit den Befehlen, die im Probelauf — gedruckt werden. Das Skript weigert sich, sie an `origin` zu übertragen. Um einen überprüften Entwicklungs-Commit wiederzuverwenden, führen Sie zuerst die `--execute` Probe auf der 3.9.0-Spitze für Ihren Fork aus. Es gibt beide SHAs aus und die gleichen Commits können gepusht werden:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. Schützen Sie `stable/v3` und `develop` (Regelsätze + Merge-Warteschlange), bevor der erste PR landet.
5. Die ruhenden Workflows werden je nach Branch-Existenz aktiviert: `forward-port.yml` (push to `stable/v3`), `validate-stable-pr.yml` (PRs to `stable/v3`) und `nightly-v4-build.yml` (builds `develop`). Legen Sie vor dem Go-Live das `secrets.FORWARD_PORT_TOKEN` Repository-Geheimnis fest (damit CI auf dem Forward-Port PRs ausgeführt wird). Die nächtliche Veröffentlichung bleibt deaktiviert, bis der Eigentümer die Repository-Variable `vars.NIGHTLY_PUBLISH` auf `true` setzt und npm Trusted Publishing `nightly-v4-build.yml` akzeptiert. Die Kanalauflösung ist `scripts/release/dist-tag.mjs`, derselbe Resolver `npm-publish.yml` verwendet.
6. Überprüfen Sie die Kanäle: `npm view omniroute dist-tags --json` zeigt `latest` = 3.9.0 und kein `next` / `nightly`, bis Version 4 veröffentlicht wird.
7. Rollback, falls erforderlich: `git push origin --delete refs/heads/stable/v3 refs/heads/develop` und `npm dist-tag add omniroute@3.8.59 latest`.

---

## Rollback

Wenn ein Release ein kritisches Problem aufweist:

1. `gh release edit vX.Y.Z --prerelease` (markiert es als nicht neueste Version)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (nur, wenn es noch nicht von Benutzern übernommen wurde)
3. Oder: Hotfix auf `release/vX.Y.0` → Patch-Release `vX.Y.(Z+1)`
4. Sofort in GitHub Discussions und Discord kommunizieren

## Strikte Regeln

- Niemals direkt nach `main` committen
- Niemals `git push --force` für `main` oder `release/*`-Branches verwenden
- Niemals Husky-Hooks überspringen (`--no-verify`)
- Niemals Secrets, Anmeldedaten oder `.env`-Dateien committen
- Die Testabdeckung muss bei ≥60/60/60/60 (Anweisungen/Zeilen/Funktionen/Verzweigungen) bleiben
- Bei Änderungen am Produktionscode in `src/`, `open-sse/`, `electron/` oder `bin/` immer Tests hinzufügen oder aktualisieren

## Automatisierte Synchronisierungsprüfung

Vor dem Öffnen eines PR den Schutzmechanismus für die Dokumentationssynchronisierung lokal ausführen:

```bash
npm run check:docs-sync
```

CI führt diese Prüfung ebenfalls in `.github/workflows/ci.yml` (Lint-Job) aus.

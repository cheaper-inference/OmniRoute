# Quality Gates Reference (Deutsch)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

Dieses Dokument ist die verbindliche Referenz für alle CI-Qualitätsprüfungen in OmniRoute.
Es beschreibt jede Prüfung, was sie validiert, in welchem CI-Job sie ausgeführt wird, ob sie
eine Ratchet-Baseline oder eine Bestanden/Nicht-bestanden-Richtlinie verwendet und ob sie den Build blockiert oder nur informativen Charakter hat.

Eine kurze Zusammenfassung und die Allowlist-Richtlinie finden Sie im Abschnitt „Quality Gates & Ratchets“
in `AGENTS.md`. Die kritische Bewertung, Reifegradklassifizierung und den werkzeugunabhängigen
Replikationsplan desselben Systems finden Sie im
[Quality Gate Playbook](../ops/QUALITY_GATE_PLAYBOOK.md).

---

## Gate-Inventar und Ausführungsprofile

### Aufnahme von Kandidaten

Die Workflows für CI und Quality Gates geben jeweils ein stabiles Urteil aus: `Gate / CI` und
`Gate / Quality`. Ihre versionierte Aufnahmerichtlinie führt jeden vorgelagerten Job als
erforderlich oder beratend auf. Ein anwendbarer erforderlicher Job muss erfolgreich sein:
Fehlende, abgebrochene, übersprungene, ausstehende und unbekannte Ergebnisse können keinen PASS
begründen. Eine gültige Einstufung als nur Dokumentation oder nur Katalog kann eine Code-Spur
unanwendbar machen; ein PR ohne Code muss stattdessen den Job `test-doc-pinned` (Bedingung
`pr-without-code`) erfüllen; ein Entwurfs-PR ist kein akzeptierter Kandidat. Ein Label
`hotfix` setzt den Nachweis nicht außer Kraft.

Beide Workflows decken PRs in Main-/Release-Branches, Pushes auf `main`, manuelle Ausführungen
und Merge-Group-Ereignisse ab. Pushes, manuelle Ausführungen und Merge-Groups führen die
vollständige Auswahl aus. Pushes auf `release/**` starten sie nicht (2026-10-18): Jede Änderung
hat die Matrix bereits in ihrem PR durchlaufen, und die zusammengeführte Kombination ist die
Aufgabe von Release-Green (`docs/ops/RUNNER_BOX.md` → Hosted-Spur). Für Forks und Merge-Groups
werden für Jobs, die andernfalls selbst gehostete Runner auswählen, gehostete Runner verwendet;
vor dem Rollout muss eine ausreichende Kapazität gehosteter Runner überprüft werden.

Ein gewöhnlicher PR führt die schnelle Auswahl aus. Die `full-code`-Spuren der
Aufnahmerichtlinie (Package-Artefakt, Electron-Smoke-Test, Bun-SQLite, Ökosystem- und
Protokoll-Clients) laufen nur bei einem Mergify-Warteschlangenentwurf oder bei einer
vollständigen Ausführung:
`gh workflow run ci.yml --ref <branch>`. Die Integrationssuite (`test-integration`, zwei
Shards) wurde am 2026-11-28 aus diesen Spuren herausgelöst und läuft bei jedem bereiten
Code-PR: Solange sie nur im Omni-Queue-Batch lief, war ein PR, der einen Integrationstest
beschädigte, für sich genommen grün und im Batch rot.

Browser-E2E (`test-e2e`, neun Shards, Bedingung `e2e-surface`) wurde am 2026-11-29 aus
demselben Grund aus ihnen herausgelöst: #21442 änderte ein Dashboard-Modal, übersprang E2E in
seinem eigenen CI-Lauf und ließ eine Spezifikation im Omni-Queue-Batch fehlschlagen. Eine
vollständige Ausführung führt sie weiterhin für jeden Diff mit Code aus, der nicht ausschließlich
Tests enthält. Ein bereiter PR führt sie aus, und `Gate / CI` verlangt sie, wenn der Diff die
E2E-Oberfläche berührt; andere PRs überspringen sie. Die Oberfläche ist eine einzige Ausgabe
des Klassifizierers, `e2eSurface`
(`touchesE2eSurface()` in `scripts/quality/classify-pr-changes.mjs`), die sowohl vom
`if` des Jobs als auch von der Aufnahmebedingung gelesen wird. Sie liest, was der PR auf dem
aktuellen Stand der Basis ändert: die Dateien des Merge-Commits, den die Ausführung auscheckt,
gegen dessen ersten Parent
(`scripts/quality/pr-merge-files.mjs`, übergeben mit `--e2e-surface-from`). Die anderen Flags
lesen `base.sha..head.sha`; bei einem PR, der hinter seiner Basis zurückliegt, listet dieser
Diff außerdem umgekehrt auf, was die Basis seit dem Abzweigungspunkt geändert hat (#21344, 103
Commits zurück: 333 Dateien gegenüber 8). Wenn die Liste des Merge-Commits nicht gelesen werden
kann, ist `e2eSurface` `true`. Die Oberfläche:

- die Benutzeroberfläche: die Änderungsdomäne `ui` (`src/app/(dashboard)/**` und
  `src/shared/components/**`), der übrige Teil von `src/app/**` ohne `src/app/api/**` und ohne
  die Route-Handler (die Seiten außerhalb des Dashboards, die Layouts, `globals.css`, die
  Fehlerseiten) sowie das vendorte Kit `packages/ui-kit/**`, jeweils ohne die zugehörigen Tests
  und Dokumente;
- die Einträge, die jede Seite durchläuft: `src/proxy.ts` und `src/server/authz/**` (die
  Authz-Pipeline entscheidet über den Zugriff auf jede Seite, einschließlich des Wegs zu
  `/login`), `next.config.*`, `postcss.config.*`, `package-lock.json` (eine Aktualisierung von
  `next`, `react` oder `@playwright/test` ändert die App oder den eigenen Runner der Suite),
  `src/i18n/request.ts` und `src/i18n/routeNamespaces.generated.json`, ohne die zugehörigen
  Tests und Dokumente;
- die eigenen Dateien der Suite: `tests/e2e/**` ohne die dort befindlichen
  `*.test.*`-Dateien (`ecosystem`, `protocol-clients` und `system-failover` gehören zu anderen
  Jobs; Playwrights `testMatch` ist `**/*.spec.ts`, daher zählen die Spezifikationen und die
  Module daneben, die sie importieren), `playwright.config.*`,
  `scripts/quality/balance-e2e-shards.mjs`, `config/quality/e2e-timings.json` und
  `scripts/dev/run-next-playwright.mjs` (der Server, den Playwright startet).

Absichtlich nicht enthalten, damit ein solcher PR die E2E-Spezifikationen weiterhin zuerst im
Omni-Queue-Batch erfüllt:

- allein `package.json`: Seine Skripte ändern sich häufig und ändern die App nicht (eine
  Abhängigkeitserhöhung ändert außerdem `package-lock.json`, was zählt);
- `public/**`: statische Dateien, die der Server unverändert ausliefert;
- `src/i18n/messages/**`: Ein ausschließlich den Katalog betreffender Diff ist kein Code,
  daher wird der für den E2E-Job erforderliche Build dafür nicht ausgeführt, und die
  Übersetzungswelle gehört zum Release;
- gemeinsame Hooks und Stores außerhalb dieser Pfade: Ohne Importgraph grenzt kein
  Pfadpräfix sie ab;
- Backend-Code: `src/app/api/**` und jeder Next-Route-Handler
  (`route.ts`, `.tsx`, `.js`, `.mjs`) an anderer Stelle unter `src/app/**`, etwa
  `src/app/a2a/route.ts` und `src/app/healthz/route.ts`. Ein Handler unter
  `src/app/(dashboard)/**` bleibt in der Domäne `ui`.

PRs, die aufgrund dieser Bedingung die neun Shards vor `Gate / CI` erfüllen müssen, zusätzlich
zu Feature-PRs auf der Oberfläche:

- der Release-PR nach `main`, sobald er den Entwurfsstatus verlässt: Sein Merge-Commit enthält
  den gesamten Zyklus;
- die Sync-back-PRs (`main` in das nächste `release/vX.Y.Z`), deren Merge eine
  Oberflächendatei oder einen der oben genannten Einträge einbringt;
- der Robot-PR von `chore/derived-refresh`, wenn er `config/quality/e2e-timings.json` ändert.

Jeder JSON-Beleg identifiziert den ausgecheckten SHA, den Workflow-Lauf und den Versuch.
Die CLI lehnt eine Abweichung zwischen Checkout- und Ereignis-SHA ab. Workflow-Tests binden die
Zugehörigkeit zur Richtlinie an die `needs`-Liste des Urteil-Jobs, damit eine neue oder entfernte
Spur nicht unbemerkt verschwinden kann. Die Belege decken ihren eigenen Workflow ab, nicht die
Veröffentlichung, die Bereitstellung oder die Interna eines bereits vorhandenen beratenden
Scanners. Die Aktivierung beider Prüfungsnamen in den Branch-Regeln ist eine separate
administrative Änderung; das Hinzufügen dieser Jobs schützt einen Branch nicht automatisch.

### Merge-Warteschlange

> **2026-11-19: Die Mergify-Merge-Queue wurde eingestellt** (Entscheidung des Eigentümers). `.mergify.yml` definiert
> keine Queue mehr und weist die Mergify-Befehle zurück, die einen Pull Request mergen oder umschreiben.
> Release-PRs werden gemäß dem Repository-Regelsatz „Require green gates on the active release“
> (`Gate / CI` + `Gate / Quality`) manuell gemergt, bis omni-queue im Live-Modus läuft, und danach
> über omni-queue ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)). Die unten beschriebene Workflow-Verarbeitung
> von Mergify-Entwürfen ist weiterhin in `ci.yml` und `quality.yml` enthalten, aber es wird kein
> Mergify-Entwurf mehr geöffnet.

Das Label `queue` sendet einen PR an die Mergify-Queue (`.mergify.yml`). Mergify öffnet einen Entwurfs-PR
auf einem `mergify/merge-queue/`-Branch, CI führt dort die vollständige Auswahl aus, und der ursprüngliche
PR wird gemergt, wenn `Gate / CI`, `Gate / Quality` und `Merge integrity (changelog + generated skills)` erfolgreich sind.

Nach dem Entfernen aus der Queue wird der PR durch einen Push nicht immer erneut eingereiht. Kommentiere
`@mergifyio queue` darauf.

### Bearbeitungen von PR-Titel/-Text und neue Ziel-Branches

`ci.yml`, `quality.yml` und `api-route-typecheck.yml` reagieren auf das `pull_request`-Ereignis `edited`,
das GitHub aus zwei verschiedenen Gründen sendet:

- **Eine Änderung der Basis** (eine neue Zielausrichtung, wie bei jedem Release-Freeze). Das Ereignis enthält
  `changes.base`. Der Lauf validiert den Head auf seiner neuen Basis genau wie ein `synchronize`-Ereignis,
  in der gemeinsamen Nebenläufigkeitsgruppe, sodass der veraltete Lauf auf der alten Basis abgebrochen wird.
- **Eine Bearbeitung von Titel oder Text** (`changes.title` oder `changes.body`, ohne `changes.base`). Bots
  erzeugen mehrere davon pro Pull Request: Mergify schreibt seine Queue-Zusammenfassung in seine Entwürfe,
  CodeRabbit seine Zusammenfassung und die Blacksmith-App ihre Fußzeile. Ein solcher Lauf erhält seine eigene
  Nebenläufigkeitsgruppe (`-metadata-edit-<run_id>`), sodass er den echten Lauf auf demselben Head nicht
  abbrechen kann; außerdem wird jeder Job übersprungen, einschließlich `Merge integrity`. Der Lauf endet
  mit `skipped`.

Ein `edited`-Ereignis, das keine der beiden Änderungen benennt, führt alles aus.

Ein übersprungener Job erhält den Namen aus seinem unausgewerteten `name:`-Ausdruck. Daher besitzt jeder
Job, dessen Check von einem Verbraucher anhand des Namens gelesen wird (`Gate / CI`, `Gate / Quality`,
`Merge integrity (changelog + generated skills)`, `API Route Typecheck`), einen Ausdrucksnamen. Der
übersprungene Job eines Bearbeitungslaufs erhält dann nie den erforderlichen Namen, und der Check des
echten Laufs bleibt für die Branch-Regeln, Mergify und omni-queue der neueste Check dieses Namens für
den Branch. Ein übersprungener Check mit dem erforderlichen Namen würde von den Branch-Regeln als
bestanden und von Mergify als fehlgeschlagen gelesen; dadurch wurde #18961 bei einem Lauf (2026-11-04)
aus der Queue entfernt. omni-queue lässt keinen Lauf, der mit `skipped` endete, die echten Läufe auf
diesem Head verdrängen ([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)).
Der Vertrag ist durch `tests/unit/ci-mergify-candidate.test.mjs` und
`tests/unit/merge-queue/workflows.test.mjs` festgeschrieben.

### Beibehaltene Nachweise im Acceptance-Reducer

`scripts/quality/validate-release-acceptance.mjs` reduziert einen bereitgestellten Plan und dessen
Manifeste; es stellt nicht fest, dass der Plan die vollständige Release-Pipeline abdeckt.
Seine Berichte setzen ausdrücklich `releaseAcceptance: false`, selbst wenn dieser Plan `VERIFIED` ist.
Der Workflow `release-acceptance.yml` verwendet weiterhin Schatten-Fixtures und keine echten Nachweise
für Build, Paketierung, Boot oder Promotion.

Die CLI erfordert `--evidence-root`, um beibehaltene Nachweise zu verifizieren. Dateien werden als
`<evidence-root>/<artifact_id>/<member>` aufgelöst und als SHA-256 gehasht. Ein PASS-Datensatz ohne
Nachweis, eine fehlende oder geänderte Datei, ein unsicherer Pfad oder ein Symlink verhindert die
Verifizierung. Fehlende Dateien sind nicht gleichbedeutend mit leeren, erfolgreichen Logs. Die
bestehenden SHA-/Run-/Attempt-Prüfungen bleiben unabhängig: Übereinstimmende Bytes können einen
veralteten Nachweis nicht retten. Die Dateiintegrität ist kein Beweis für die Authentizität der
Ausführung oder die Promotion des Artefakts.

### Inventar des statischen Scans

Das versionierte npm-Alias-Inventar und die Zugehörigkeit zum statischen Scan befinden sich in
`config/quality/gate-manifest.json`. Führe `npm run check:gate-manifest` aus, um Skriptnamen und
exakte Befehle anhand von `package.json` zu validieren; Hinzufügungen, Entfernungen und
Befehlsabweichungen lassen sowohl den lokalen Hook als auch die Änderungsklassifizierungsjobs in CI
fehlschlagen. Ein Alias ist weder ein Workflow-Job noch eine Matrix-Instanz oder ein Testfall:
Diese Zählungen dürfen nicht als austauschbar dargestellt werden.

Verwende `npm run quality:scan -- --list` oder `npm run quality:scan:fast -- --list`, um die
ausgewählten Aliase zu prüfen, ohne sie auszuführen. Der Runner ruft den npm-Einstiegspunkt auf,
sodass dessen Laufzeit (einschließlich Bun, sofern konfiguriert) erhalten bleibt. Das Manifest
verzeichnet Aliase außerhalb dieser Profile als separat aufgerufen, und Wartungsbefehle sind in
schreibgeschützten Scan-Profilen verboten.

Diese Profile decken ausschließlich den statischen Scan ab. Sie zertifizieren weder Produkttests,
Coverage, Paketierung, externe Prüfungen noch die vollständige Release-Akzeptanz eines Kandidaten.
Die Workflow-Aufnahme verwendet die verknüpfte `config/quality/admission-policy.json` und
`scripts/quality/admission-verdict.mjs`. Release-Observer-Profile bleiben getrennt; prüfe deren
jeweils anwendbare Checks und Nachweise unabhängig voneinander. Die vollständigen statischen Befehle
des Observers sind in `config/quality/release-green-static-profile.json` definiert, einschließlich
`audit:deps`, der Auswahl von Mutationstests und der Übersetzungsprüfungen. Der Loader validiert
npm-Befehle anhand von package.json und modellierten CI-/Quality-Deklarationen; er weist
Abweichungen zurück, statt Shell-Tokens als Argumente auszuführen. Erforderliche
SKIP-/INCOMPLETE-Ausgaben des Scanners können keinen PASS-Zustand begründen. Das Profil verzeichnet
seine externen Ausschlüsse und ersetzt weder gehostete Coverage, Testmatrizen, Paket- noch
Deployment-Nachweise. Das folgende Prosa-Inventar dient als Referenz und ist kein Beweis dafür,
dass ein Gate tatsächlich ausgeführt wurde.

Skripte befinden sich unter `scripts/check/` (Policy-Gates) und `scripts/quality/` (Ratchet-Engine).
Die maßgebliche CI-Quelle ist `.github/workflows/ci.yml`.

### Schnellpfad für Release-PRs (`quality.yml`)

`.github/workflows/quality.yml` ergänzt CI bei PRs und Pushes auf `main`/`release`,
bei Dispatches und Merge-Gruppen. PRs verwenden pfadgefilterte schnelle Prüfungen. Der dauerhaft
deaktivierte doppelte Build wurde entfernt; die eigentlichen Build-/Package-/Boot-Prüfungen bleiben
in CI erhalten. Die Unit-Test-Suite und Vitest laufen nur in CI (`Unit Tests (N/16)` und `Vitest`).

| Job                                              | Bereich                                                                                                                                           | Blockierend              |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| `Docs Gates (fast-path)`                         | Docs-/Code-PRs; API-Doku-Referenzen und docs-all                                                                                                  | Ja                       |
| `Fast Quality Gates`                             | Code-PRs; die statischen Prüfungen, die kein ci.yml-Job ausführt, Ratchets für neuen Code, TS7-Ratchet, vergessene Geschwistertests (nur Hinweis) | Ja                       |
| `Impacted unit tests (TIA shadow)`               | Code-PRs; die von der Änderung betroffenen Unit-Tests als Beleg für #8084 (außerhalb von `Gate / Quality`)                                        | Nein                     |
| `Merge integrity (changelog + generated skills)` | Nicht-Entwurfs-PRs; Changelog und Synchronisierung generierter Skills                                                                             | Ja, einschließlich Forks |

#### Bericht zu vergessenen Geschwistertests

`npm run check:forgotten-sibling-tests` wird als nicht blockierender Schritt von `Fast Quality Gates` ausgeführt und verwendet
erneut den Import-Resolver hinter der Test-Auswirkungsübersicht.
Für jedes geänderte Produktionsmodul werden deterministische
`changed module/symbol -> static consumer -> candidate sibling test`-Ketten gemeldet, wenn der Kandidatentest
im Pull-Request-Diff fehlt. Die Markdown-Zusammenfassung und das JSON-Ergebnis werden als
Workflow-Artefakt `forgotten-sibling-tests` aufbewahrt, um sie vor einer blockierenden Einführung zu kalibrieren.

Barrel-Re-Exports und dynamische Importe dienen nur als Auflösungsdiagnosen; sie erzeugen niemals einen
blockierenden Befund. Geprüfte Ausnahmen befinden sich in
`config/quality/forgotten-sibling-allowlist.json`. Jeder Eintrag muss den Consumer und den Kandidatentest benennen,
eine konkrete Begründung liefern und auf ein GitHub-Issue oder einen Pull Request verweisen. Fehlerhafte
Einträge schlagen standardmäßig fehl. Ausnahmen können weder einen gelöschten Kandidatentest noch einen Diff
unterdrücken, der `.skip`/`.todo` hinzufügt; das Abschwächen von Assertions und andere Verschleierungen bleiben dem unabhängig blockierenden
`check:test-masking`-Gate vorbehalten.

### Job: `lint`

Wird bei Codeänderungen in zugelassenen PRs auf `main` oder `release/**` ausgeführt. Verhindert das Zusammenführen bei einem Fehler.

| Skript (`npm run ...`)            | Validiert                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Blockierend                             |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| `check:node-runtime`              | Die Node.js-Version liegt innerhalb des unterstützten Bereichs                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Ja                                      |
| `check:cycles`                    | Zirkuläre Importe in `src/` + `open-sse/` (AST-basiert, tsconfig-`paths` aufgelöst). Der reine Aufruf beendet sich immer mit 1, sobald ein Zyklus vorhanden ist (seit #15281 fehlschlagend) und listet die SCCs auf. `check:cycles:ratchet` (wird von CI ausgeführt) blockiert, wenn die Anzahl den Grenzwert `metrics.cycles` in `quality-baseline.json` überschreitet — derzeit 14, `direction: down`, kann also nur sinken (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Ja (Ratchet)                            |
| `check:boundary`                  | Kopplung von `open-sse → src`: eindeutige Datei-zu-Datei-Importe von der Engine in die Anwendung (`scripts/quality/measure-boundary.mjs`; die Kantenliste ist der v4-Core-/Module-Split-Remediation-Backlog). Der reine Aufruf erstellt einen Hinweisbericht (wie `quality:boundary`). `check:boundary:ratchet` (wird von CI ausgeführt und ist ebenfalls in der Ratchet-Schleife der schnellen Gates von `quality.yml` enthalten) blockiert, wenn die Anzahl den Grenzwert `metrics.boundaryOpenSseToSrc` in `quality-baseline.json` überschreitet — festgelegt auf den gemessenen Wert 771, `direction: down`; `--update` kann den Wert nur senken; bei PRs relativ zur Basis (`--base-ref`, siehe unten)                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Ja (Ratchet)                            |
| `check:route-validation:t06`      | Zod-Schemas sind auf allen Routen vorhanden (Richtlinie für Tier 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Ja                                      |
| `check:any-budget:t11`            | Die Anzahl von `@ts-expect-error // any` überschreitet das Budget nicht (Tier-11-Drehkreuz)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Ja                                      |
| `check:provider-consistency`      | Jeder Provider in `providers.ts` verfügt über einen entsprechenden Eintrag in `providerRegistry.ts` (und umgekehrt, innerhalb der Allowlist)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Ja                                      |
| `check:model-lifecycle`           | Die drei manuell gepflegten Routing-Tabellen bleiben mit dem eingecheckten Lifecycle-Snapshot (#11503) konsistent: `FITNESS_TABLE` (`taskFitness.ts`) bewertet keine ausgemusterte ID, die `REGISTRY` routen kann; jedes Ziel von `BUILT_IN_ALIASES` ist in `REGISTRY` vorhanden und fehlt im Snapshot der ausgemusterten IDs; jede weiterhin in `REGISTRY` enthaltene ausgemusterte ID wird weitergeleitet oder in `allowedRetiredInCatalog` aufgeführt; und weder eine Quelle noch ein Ziel von `DEFAULT_DEGRADATION_MAP` ist in diesem Snapshot als ausgemustert gekennzeichnet. Dies belegt nicht, dass ein Modell derzeit von einem aktiven Upstream bedient wird. Offline — vergleicht mit `config/quality/model-lifecycle.json`, das manuell mit `npm run quality:refresh-model-lifecycle` aktualisiert wird (Netzwerk erforderlich; nicht in CI eingebunden). `allowedRetiredInCatalog` ist ein Burn-down-Ratchet: Füge einen Eintrag nur zusammen mit einem Tracking-Issue hinzu.                                                                                                                                                                                            | Ja                                      |
| `check:fetch-targets`             | Jeder `fetch("/api/...")` im clientseitigen `src/` wird in eine echte `route.ts` aufgelöst                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Ja                                      |
| `check:deps`                      | Alle mit `npm install` installierbaren Abhängigkeiten in sämtlichen `package.json`-Dateien des Repositorys sind in `dependency-allowlist.json` enthalten; neue nicht gepinnte oder typosquattende Pakete werden gekennzeichnet                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Ja                                      |
| `audit:deps`                      | npm audit aller fünf unabhängigen Lockfiles (Root, Electron, OpenCode-Plugins v1/v2 und Provider). Warnungen mit hoher und kritischer Priorität blockieren einen Pull Request, der eine `package.json`- oder `package-lock.json`-Datei dieser Roots ändert, sowie jeden Nicht-PR-Lauf (der nächtliche Release-Green-Lauf öffnet den Status base-red); andere Pull Requests erhalten eine Warnung. Geprüfte, ablaufende Ausnahmen in `config/quality/dependency-audit-exceptions.json` (gemeinsam mit `check:vuln-ratchet` verwendet) können aufgelistete, nicht kritische Warnungen eines ausschließlich für die Entwicklung verwendeten Pakets abdecken; siehe unten „Ausnahmen für Abhängigkeitswarnungen“. Fehlende oder fehlgeschlagene Audits gelten als INCOMPLETE und blockieren. Lock-Hashes und Berichte pro Geltungsbereich werden aufbewahrt.                                                                                                                                                                                                                                                                                                                              | Ja                                      |
| `check:lockfile`                  | Integrität von `package-lock.json` — HTTPS-Registry, Integritätshashes, keine Host-Überschreibungen                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Ja                                      |
| `check:licenses`                  | SPDX-Lizenz-Allowlist für Produktionsabhängigkeiten                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Ja                                      |
| `check:tracked-artifacts`         | Keine Build-Artefakte / keine versionierten `node_modules`-Symlinks (wird auch im Husky-Pre-Commit ausgeführt; Pre-Push ist absichtlich schlank — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Ja                                      |
| `check:ai-attribution`            | Kein AI-/Bot-`Co-Authored-By`-Trailer und kein Footer zur KI-Generierung in PR-Commits, Titel oder Beschreibung — Harte Regel #16 (in der `quality.yml`-Fast-Gates-Schleife für PR→`release/**` — liest die Event-Payload, keine Aktion außerhalb von PRs — und ein PR-exklusiver Schritt im `ci.yml`-Lint für PR→`main`; außerdem der Husky-`commit-msg`-Hook; menschliche Co-Autoren sind zulässig; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `check:vitest-exclusions`         | Jede Vitest-Ausnahme nennt ein Tracking-Issue und ist in `config/quality/vitest-exclusions.json` aufgeführt (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Ja                                      |
| `check:file-size`                 | Quelldateien (`.ts`/`.tsx` in `src/`, `open-sse/`, `electron/`, `bin/`) bleiben innerhalb von `cap`, und Testdateien (`*.test.ts(x)`) innerhalb von `testCap`; in `file-size-baseline.json` eingefrorene Dateien (`frozen` / `testFrozen`) dürfen nicht über ihre aufgezeichnete Größe hinauswachsen                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Ja                                      |
| `check:error-helper`              | Fehlerantworten in Executors/Handlern verwenden `buildErrorBody()` / `sanitizeErrorMessage()` (Harte Regel #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Ja                                      |
| `check:migration-numbering`       | Namen von Migrationsdateien: Die alte Serie `001`–`241` ist eingefroren und neue Dateien haben das Format `YYYYMMDDHHMMSS_<description>.sql`. Im Vergleich zur PR-Basis weist der Check eine entfernte Migration, eine umbenannte Migration ohne Kompatibilitätseintrag sowie eine Migration mit falscher Reihenfolge oder eine bearbeitete Migration zurück, deren finales Schema nicht kommutiert. Der Check läuft außerdem im Husky-Pre-Commit-Hook, wenn der Commit eine Datei unter `src/lib/db/migrations/` staged (nur Namen, Duplikate und die eingefrorene Serie; der Vergleich mit der Basis bleibt in CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `check:public-creds`              | Keine literalen OAuth-`client_id`/`client_secret` oder Firebase-Webschlüssel außerhalb von `publicCreds.ts` (Harte Regel #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Ja                                      |
| `check:db-rules`                  | Kein rohes SQL außerhalb der Module unter `src/lib/db/`; keine Barrel-Imports aus `localDb.ts` (Harte Regeln #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Ja                                      |
| `check:known-symbols`             | Provider-Executors, Routing-Strategien und in ihren Dispatch-Tabellen registrierte Übersetzer stimmen mit den Dateien auf dem Datenträger überein — keine verwaisten oder nicht deklarierten Symbole                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Ja                                      |
| `check:route-guard-membership`    | Jede Route, die einen Kindprozess startet, wird durch `isLocalOnlyPath()` klassifiziert (Harte Regeln #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Ja                                      |
| `check:test-discovery`            | Jede `*.test.ts`- / `*.spec.ts`-Datei im Repository wird von mindestens einem Test-Runner erfasst (Ratchet: Die verwaiste Liste in `test-discovery-baseline.json` kann nur kürzer werden)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Ja                                      |
| `check:test-tla-order`            | Keine `node:test`-Datei unter `tests/unit` registriert einen Test, erreicht anschließend ein Top-Level-`await` und registriert danach weitere Tests (#18045; Ratchet: `test-tla-order-allowlist.json` kann nur kürzer werden)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Ja                                      |
| `check:agent-skills-sync`         | Generierte Agent-Skills-Artefakte stimmen mit ihrem Quellkatalog überein (keine Abweichungen). Der Release-Modus prüft jeden Skill; ein Feature-PR (`pr`-Modus) prüft nur die Skills, deren generierten Text er bearbeitet — siehe [Generierte Dateien und abgeleitete Baselines](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `check:provider-asset-provenance` | Provider-Logos/-Assets verfügen über einen dokumentierten Herkunftsnachweis                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `lint:json`                       | JSON-Konfigurationsdateien lassen sich parsen und erfüllen die Lint-Regeln des Repositorys                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `typecheck:core`                  | TypeScript-Kompilierung ohne Fehler (nur informative Warnungen)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Ja                                      |
| `typecheck:noimplicit:core`       | Striktes `noImplicitAny` — zukunftsorientiert; viele bereits bestehende Aufrufstellen benötigen noch Annotationen                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | **Hinweis** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | Auf `src/app/(dashboard)/**` beschränktes `tsc` (#7033) — die kuratierte 27-Dateien-Allowlist von `typecheck:core` enthält kein Dashboard-TSX, und `next build` führt ebenfalls keine Typprüfung dafür durch (`next.config.mjs` setzt `ignoreBuildErrors: true`), sodass Regressionen bei verwaisten Bezeichnern dort (#6625/#6909) für CI unsichtbar waren. Vergleicht Änderungen mit einer eingefrorenen, datei- und TS-Code-spezifischen Anzahl-Baseline (`config/quality/dashboard-typecheck-baseline.json`, dasselbe Muster veralteter Durchsetzung wie bei `check:known-symbols`) — nur NEUE Fehler über die in der Baseline erfasste Anzahl hinaus lassen das Gate fehlschlagen; mit `--update` kann die Anzahl reduziert werden, wenn ein bereits bestehender Fehler behoben wurde.                                                                                                                                                                                                                                                                                                                                                                                           | Ja                                      |
| `check:build-typecheck`           | Typprüfung der gesamten Produktionsanwendung über `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), die von der 27-Dateien-Allowlist von `typecheck:core` abgedeckte Oberfläche und das Dashboard-Gate hinaus. Vergleicht Änderungen mit `config/quality/build-typecheck-baseline.json`; eine neue oder erhöhte Anzahl pro (Datei, Code) lässt den Check fehlschlagen, eine niedrigere Anzahl fordert dich zum Nachjustieren auf. `--update` wird verweigert, solange der Lauf ein neues oder erhöhtes Paar enthält, sofern nicht `--force-regressions` übergeben wird, und eine neu stummgeschaltete Datei wird verweigert, sofern nicht `--force-nocheck` übergeben wird. Dadurch sind das Erweitern der Baseline, um einen grünen Status zu erhalten, und das Gewähren einer dauerhaften Stummschaltung zwei getrennte, bewusst vorzunehmende Aktionen. Ein einfaches `--force` wird abgelehnt. Außerdem wird der Build-Bereich auf `@ts-nocheck` anhand von `config/quality/ts-nocheck-baseline.json` überprüft, da eine Datei, die dies verwendet, überhaupt keine Diagnosen meldet und andernfalls für jedes Gate unsichtbar wäre. | Ja                                      |

#### Zwei Typprüfungsprogramme liefern unterschiedliche Antworten

`typecheck:core` und `check:build-typecheck` kompilieren unterschiedliche Programme mit unterschiedlichen
Optionen, und dieselbe Datei kann in einem Programm fehlerfrei und im anderen voller Fehler sein.

`tsconfig.build.json` setzt `"strict": false`, daher ist `noImplicitAny` deaktiviert. Die Core-
Konfiguration kompiliert eine kuratierte 27-Dateien-Allowlist mit strengeren Optionen und folgt dem
Importgraphen jedes Eintrags, sodass Dateien, die niemals im Build-Programm erscheinen, dort trotzdem
geprüft werden.

Das ist wichtig, wenn beurteilt werden soll, ob eine Datei typisiert ist: **null Diagnosen
unter `check:build-typecheck` bedeutet nicht null**. Das Entfernen von `@ts-nocheck` aus 26
Dateien zeigte, dass 23 davon im Build-Programm fehlerfrei waren; bei sechzehn dieser Dateien
traten im strengen Programm etwa 120 Fehler durch implizite `any`-Typen auf. Prüfe beide,
bevor du eine Datei als fehlerfrei bezeichnest.

### Aufgabe: `quality-gate`

Wird nach `lint` ausgeführt (es liest den ESLint-Bericht des Lint-Jobs), parallel zu den Unit-Test-Shards und
`test-coverage`: Es wartet nicht auf die Abdeckung. Bei einem Fehler wird der Merge blockiert.

| Skript                       | Validiert                                                                                                                                                                                                                        | Blockierend                  |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| `quality:collect`            | Gibt `quality-metrics.json` aus (ESLint-Warnungs-/Fehleranzahlen aus dem Bericht des Lint-Jobs, OpenAPI- und i18n-UI-Abdeckung; kein Abdeckungsbericht in diesem Job)                                                            | Ja (vorgelagert für Ratchet) |
| `quality:ratchet`            | Jede Metrik in `quality-baseline.json` außer `coverage.*` ist nicht schlechter geworden (`--allow-missing --except coverage.`; ESLint-Warnungen ≤ Baseline)                                                                      | Ja                           |
| `check:duplication`          | Codeduplizierung (jscpd@4) überschreitet die Baseline in `quality-baseline.json` nicht                                                                                                                                           | Ja                           |
| `check:complexity`           | Die zyklomatische Komplexität auf Dateiebene überschreitet das Limit nicht (Core-ESLint `complexity` + `max-lines-per-function`)                                                                                                 | Ja                           |
| `check:cognitive-complexity` | Ratchet für kognitive Komplexität (`eslint-plugin-sonarjs`) — separater ESLint-Durchlauf; CI führt beide als einzigen Schritt `check:complexity-ratchets` aus                                                                    | Ja                           |
| `check:dead-code`            | Das Ratchet für nicht verwendete Exporte/Dateien (knip) verschlechtert sich gegenüber der Baseline nicht                                                                                                                         | Ja                           |
| `check:compression-budget`   | Budget für den Komprimierungs-Benchmark — die Mindestwerte für Token-Einsparungen pro Engine dürfen sich nicht verschlechtern                                                                                                    | Ja                           |
| `check:type-coverage`        | Das Ratchet für den Anteil typisierter Elemente (`type-coverage`) verschlechtert sich nicht; umfasst weitgehend `typecheck:noimplicit:core`                                                                                      | Ja                           |
| `check:codeql-ratchet`       | Die Anzahl offener CodeQL-Warnungen verschlechtert sich nicht (wird über `gh api` gelesen; ohne Token wird der Schritt ordnungsgemäß übersprungen) — Aktualisierungsrhythmus und manueller Trigger: siehe unten „CodeQL-Ratchet“ | Ja                           |
| `check:type-scale-ratchet`   | Kit-Typenskalierung: Größen unter 12 px und `font-bold` in `src/` werden nur verringert (`typeScaleSubFloorSizes`, `typeScaleFontBold`); ebenfalls im Pre-Commit-Hook                                                            | Ja                           |

#### Das Abdeckungs-Ratchet wird in `test-coverage` ausgeführt

Die `coverage.*`-Metriken von `quality-baseline.json` werden in `quality-gate` nicht bewertet. Der
Job `test-coverage` („Abdeckung“) bewertet sie selbst, direkt nach dem Schritt, der den zusammengeführten
Bericht (`coverage/coverage-summary.json`) erstellt:

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` behält die Metriken, deren Name mit dem Präfix beginnt, `--except <prefix>`
  behält alle anderen Metriken (`scripts/quality/lib/metric-filter.mjs`). Mit `--only coverage.`
  liest der Collector nur die Abdeckungszusammenfassung und nichts anderes: keinen ESLint-Durchlauf
  und kein Lint-Artefakt, daher hängt `test-coverage` nicht von `lint` ab.
- Der Lauf in `test-coverage` ist strikt: Er verwendet kein `--allow-missing`, daher führt eine
  `coverage.*`-Metrik der Baseline, die der Bericht nicht enthält, zum Fehlschlagen des Jobs. Ein Filter,
  der keine Baseline-Metrik auswählt (ein Tippfehler im Präfix), wird mit 2 beendet, anstatt mit null
  Metriken erfolgreich zu sein.
- Jede Metrik der Baseline wird genau von einem der beiden Jobs bewertet;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` liest die Baseline und `ci.yml` und
  schlägt fehl, wenn sich die beiden Teilmengen überschneiden oder eine Metrik auslassen.

Warum die Aufteilung: `quality-gate` wartete früher auf `test-coverage`, nur um die Abdeckungszusammenfassung
zu lesen. Dadurch wurde der gesamte Job ans Ende des kritischen CI-Pfads verschoben, und sein
`--allow-missing` verwandelte einen fehlenden Abdeckungsbericht in ein übersprungenes Abdeckungs-Ratchet.
Die deterministischen Ratchets laufen jetzt unabhängig davon, was mit den Unit-Shards oder dem
Abdeckungsjob geschieht. Eine Verschlechterung der Abdeckung lässt den Job `test-coverage` (Prüfung
„Abdeckung“) fehlschlagen, nicht mehr „Quality Ratchet“.

#### Unit-Abdeckung: pro Shard zusammengeführt

Jeder `test-unit`-Shard führt seine eigene rohe V8-Abdeckung zusammen, und `test-coverage` führt die 16
Ergebnisse in dem Bericht zusammen, der die Entscheidung bestimmt. Bei jedem Ereignis (einem Pull Request,
einem Push, einem Omni-Queue-Kandidaten, `merge_group`, einem Dispatch):

- Jeder Shard führt die Testsuite mit roher V8-Abdeckung aus, versiegelt sie (`prepare-v8-coverage.mjs pack`),
  führt das versiegelte Artefakt zu einem partiellen Gesamtbestand zusammen (`prepare-v8-coverage.mjs merge-shard`,
  mit der Aufnahme, der Verifizierung und dem Zusammenführungsschritt, die `prepare` verwendet) und lädt
  es als `coverage-partial-<attempt>-<shard>` hoch. Das Partielle enthält das versiegelte Rohmanifest,
  aus dem es zusammengeführt wurde (`pack-manifest.json`, Byte für Byte). Ein erfolgreicher Shard lädt
  nichts anderes hoch; ein fehlgeschlagener Shard lädt seine Rohdateien weiterhin als
  `failed-unit-coverage-<attempt>-<shard>` hoch;
- `test-coverage` wählt mit `select-v8-coverage.mjs <receipt> 16 partial` den Produzenten jedes Shards aus
  (der neueste Versuch des Shards, erfolgreich, mit abgeschlossenen Paketierungs-, Zusammenführungs- und
  Upload-Schritten: die Regel, der die Rohartefakte folgten, gemäß seiner eigenen Quittungsrichtlinie
  `v8-shard-partial-provenance-v1`), lädt diese 16 Partials anhand der Artefakt-ID herunter, führt sie
  zusammen (`prepare-v8-coverage.mjs combine`) und rendert den c8-Bericht mit den oben genannten
  Schwellenwerten und dem Abdeckungs-Ratchet.

Es schlägt geschlossen fehl. `combine` stoppt den Job, bevor c8 ausgeführt wird, wenn ein Partial
fehlt, zu einem anderen Versuch, Lauf oder Kandidaten gehört, verändert wurde (sein gepackter oder
roher Hash), ein Rohartefakt unter dem Namen eines Partials ist, nicht zu den vom Beleg ausgewählten
gehört, unter einer anderen Checkout-Wurzel als die übrigen zusammengeführt wurde oder Rohdaten,
Bytes oder Kandidatenquellen angibt, die nicht mit dem von ihm mitgeführten versiegelten Manifest
übereinstimmen. `prepare` und `merge-shard` lehnen ein Partial unter dem Namen eines Rohartefakts
ab, und jeder erwartete Shard muss instrumentierte Coverage mitbringen. Die Prüfung gegen das
versiegelte Manifest ist deklarativ: Sie beweist, dass das Partial und das von ihm mitgeführte
Manifest übereinstimmen, nicht, dass das Partial aus diesen Rohdateien zusammengeführt wurde; ein
Partial, das gefälscht und anschließend mit einem passenden Manifest erneut versiegelt wurde,
besteht die Prüfung, so wie zuvor ein gefälschtes Rohartefakt. `tests/unit/build/v8-shard-partials.test.mjs` und
`tests/unit/build/v8-partial-selection.test.mjs` verankern die Ablehnungen;
`tests/unit/build/ci-coverage-per-shard.test.mjs` verankert den Workflow und führt seine Schritte
von Anfang bis Ende aus.

Gemessen an den echten Läufen (46251359087 und 46277472990): Ein Partial ist 25–29 MB groß, während
das Rohartefakt des Shards 2.6–2.8 GB groß war. Ein Shard läuft 40–70 s länger: `merge-shard`
benötigt 55–90 s, während der dadurch ersetzte Rohdaten-Upload 15–26 s benötigte. Der langsamste
Shard, gemessen mit integriertem Merge, dauerte 27.8 Minuten, also etwa 7 unter dem
`test-unit`-Limit von 35 (bei jedem Ereignis). Der Merge-Schritt hat zwei Obergrenzen, sodass ein
hängender Merge den Schritt fehlschlagen lässt und der Shard seine Rohdateien trotzdem behält: Der
Befehl läuft innerhalb der Shell des Jobs unter `timeout --kill-after=30s 300`, und das
6-Minuten-`timeout-minutes` des Schritts bleibt das Sicherheitsnetz des Runner-Agents. Nur die
Obergrenze des Agents griff nicht, als Shard 3 des Kandidaten b156 hängen blieb (Job 142010779551,
abgebrochen 30 Minuten später am Job-Limit). Sein Heap beträgt 2048 MB pro V8-Isolat: Der
Hauptthread und bis zu 4 Verifizierungsthreads bleiben innerhalb der 16 GB des Runners, während
8192 MB pro Thread 40 GB ermöglichten. Die Zeit wird in `test-coverage` zurückgewonnen: Dort
werden die Rohartefakte nicht mehr heruntergeladen (126–259 s; 211 MB Partials statt 21.8 GB),
der Runner-Speicherplatz wird nicht mehr zuerst freigegeben (52–147 s; ein gehosteter Runner hatte
vor der Ausführung dieses Schritts 87 GB frei), und der Rohdaten-Fold wird nicht mehr ausgeführt,
sodass Merge + Bericht + Gate 711–764 s benötigten; `combine` benötigte 26–29 s.

**Eine Änderung bei den Zahlen.** Der Fold pro Shard stimmt beim Ausführungszähler an jedem Offset
jeder Funktion mit dem vollständigen Fold jeder Rohdatei überein (87,079 Funktionen wurden bei
diesem Lauf verglichen, keine davon mit einem anderen Zähler), ebenso bei Anweisungen, Zeilen und
Funktionen, die identisch waren. Er stimmt jedoch nicht darin überein, wie benachbarte Bereiche
verschachtelt werden: Die Merge-Bibliothek verbindet in jedem Schritt benachbarte Bereiche mit
gleichem Zähler, sodass die Verschachtelung von der Reihenfolge abhängt, in der Samples
aufeinandertreffen, und c8 zählt einen Branch pro Bereich. Bei diesem Lauf zählte der Fold pro
Shard 1,360 mehr abgedeckte Branches und insgesamt 1,359 mehr Branches: Aus 84.86% wurden 84.93%
(+0.07 Punkt). Dies ist eine einmalige Verschiebung der Methode, kein Rauschen: Das Neuordnen
derselben Eingaben des vollständigen Folds veränderte den Branch-Zähler in einer Stichprobe von
159 Rohdateien um höchstens 5 von 10,838. Der Coverage-Ratchet verschiebt sich dadurch nicht:
`coverage.branches` (Baseline 65.08, Richtung aufwärts) schlägt nur bei einem Rückgang fehl, und
`--require-tighten` ist hinweisend, während `_policy.requireTighten` `false` ist (die
Geschwindigkeitsphase). Die Baseline wird vom Release neu gemessen, niemals durch diese Änderung.

**Wie die Umschaltung entschieden wurde.** Bis zur Umschaltung lief der Merge pro Shard bei
Pull-Requests im Shadow-Modus neben dem vollständigen Fold, und
`scripts/ci/compare-v8-coverage-shadow.mjs` verglich beide (Artefakt `coverage-shadow-compare`,
14 Tage aufbewahrt). Sein Wert `acceptable` verlangte zusätzlich, dass die Branch-Summen
innerhalb des gemessenen Reihenfolge-Rauschens (0.05% der Referenz) blieben, was die oben
beschriebene Verschachtelungsdifferenz konstruktionsbedingt überschreitet; daher ist das Kriterium
für die Umschaltung `equivalent`: dieselben Eingaben, Skripte, Funktionen und Source Maps, derselbe
Zähler an jedem Offset sowie identische Anweisungen, Zeilen und Funktionen. Der vollständige Fold
(`prepare`, das `select-v8-coverage.mjs` weiterhin verwendet, wenn kein Typ angegeben ist) und der
Vergleich bleiben für die lokale Verwendung erhalten: Die gleichen versiegelten Rohartefakte auf
beide Arten falten und vergleichen.

**Bekannte Einschränkung.** Ein Partial enthält keine Transformationsnachweise, daher kann
`combine` das Layout einer Quelle aus einem Shard nicht auf ein anderes projizieren: Es lehnt
Partials, die unter unterschiedlichen Checkout-Wurzeln zusammengeführt wurden, von vornherein ab
(`partial-checkout-roots-differ`). Gehostete Runner führen den Checkout unter einem Pfad aus,
daher unterscheiden sich die Shards dort nie. Die Repository-Variable, die die Test-Shards eines
Pull-Requests an die selbst gehosteten Slots sendet (seit 2026-10-28 deaktiviert), führt sie unter
unterschiedlichen Pfaden aus: Ist sie aktiviert, schlägt der Coverage-Job jedes solchen
Pull-Requests mit dieser Ablehnung fehl, bis Partials diesen Nachweis enthalten
(`docs/ops/RUNNER_BOX.md`).

Ein Fall ist bekannt, der Ausführungszähler ändert: ein Sample auf Funktionsebene (ohne
Blockdetails), das einen Zähler mitführt. V8 meldet Funktionen ohne Blockdetails nur, wenn sie
nie ausgeführt wurden, und in 171 tausend echten Funktions-Samples erschien keines mit einem
Zähler; der inkrementelle Merge würde den Zähler der ersten beiden solchen Samples beibehalten,
sodass das Ergebnis davon abhinge, welche Samples zuerst aufeinandertreffen.

### Job: `quality-extended`

Gemischter Job ohne `continue-on-error` auf Job-Ebene: Ein Schritt, der `--ratchet` übergibt,
lässt den Job bei einer gemessenen Regression gegenüber `quality-baseline.json` fehlschlagen. Nur
`check:circular-deps` und der Installationsschritt des Scanners sind hinweisend
(`continue-on-error: true` auf Schritt-Ebene). Die externen Scanner werden über `gh release download`
installiert; `check:secrets` überspringt sich selbst (Exit 0), wenn gitleaks fehlt, während
`check:vuln-ratchet`, `check:workflows` und `check:openapi-breaking` bei fehlender Messung
geschlossen fehlschlagen.

| Script                   | Validiert                                                                                                                                                                                                                                         | Blockierung                                             |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| `check:circular-deps`    | Keine zirkulären Abhängigkeiten (dpdm)                                                                                                                                                                                                            | **Hinweis**                                             |
| `check:bundle-size`      | Die Bundle-Größe überschreitet das Limit nicht; auch eine nicht messbare Größe führt zum Fehlschlag                                                                                                                                               | **Blockierend mit --ratchet**                           |
| `check:secrets`          | Geheimnis-Scan (gitleaks) — wird übersprungen, wenn die Binärdatei nicht vorhanden ist                                                                                                                                                            | **Blockierend mit --ratchet**                           |
| `check:vuln-ratchet`     | Sicherheitslücken in Abhängigkeiten (osv-scanner) verschlechtern sich nicht — `--ratchet` schlägt mit INCOMPLETE (Exit-Code 2) fehl, wenn keine Messung vorliegt                                                                                  | **Blockierend mit --ratchet**                           |
| `check:workflows`        | Workflow-Linting (actionlint + zizmor); fehlende oder fehlerhafte Scanner, ungültige Berichte oder eine fehlende Ratchet-Baseline führen zu INCOMPLETE. Gültige Befunde folgen der ausgewählten Strict-/Hinweis-/Ratchet-Richtlinie               | Ausführung erforderlich; Zizmor-Ratchet blockiert in CI |
| `check:openapi-breaking` | Öffentlicher API-Vertrag gegenüber festgelegten Event-Commits (PR-Merge-Base, Push-Vorgänger, Merge-Group-Basis; bei geplanten/manuellen Ausführungen zuerst der erste Parent des Checkouts); eine erforderliche Messung schlägt geschlossen fehl | **Blockierend mit --ratchet**                           |

### Job: `docs-sync-strict`

Wird bei Dokumentations- oder Codeänderungen in zugelassenen PRs auf `main` oder `release/**` ausgeführt. Verhindert bei einem Fehlschlag das Zusammenführen.
Der Job `docs-gates` in `quality.yml` führt bei diesen Änderungen ebenfalls `check:docs-all` aus.

| Script                         | Validiert                                                                                                                                                                                               | Blockierung                |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `check:docs-all`               | Meta-Gate, das die folgenden 6 Unter-Gates nacheinander ausführt                                                                                                                                        | Ja                         |
| ↳ `check:docs-sync`            | Konsistenz der CHANGELOG- und OpenAPI-Versionen, strikte `llm.txt`-Spiegelungen, wenn der PR das Stammverzeichnis ändert, sowie vollständige Spiegelprüfungen im Release-Modus                          | Ja                         |
| ↳ `check:docs-counts`          | Angaben in der Prosa (Anzahl der Provider, Anzahl der Migrationen usw.). Zwei Modi: `pr` bei Feature-PRs, `release` anderweitig — siehe unten „Abgeleitete Werte“                                       | Ja                         |
| ↳ `check:env-doc-sync`         | Jede Umgebungsvariable in `.env.example` ist in einer Dokumentationstabelle beschrieben und umgekehrt                                                                                                   | Ja                         |
| ↳ `check:deprecated-versions`  | Kennzeichnet Versionen, die OmniRoute ausdrücklich zugeschrieben werden (3.6.x und früher). Datumsangaben werden ignoriert.                                                                             | Nur mit `--strict`         |
| ↳ `check:doc-links`            | Interne Markdown-Links in der Dokumentation verweisen auf tatsächlich vorhandene Dateien (`[text]`/`(path)`-Form)                                                                                       | Ja                         |
| ↳ `check:fabricated-docs`      | In der Dokumentation genannte Routen, Umgebungsvariablen, CLI-Befehle, Hook-Namen und Dateipfade sind in der Codebasis vorhanden. Mit `--strict` ein hartes Gate; ohne das Flag ein weicher Fehlschlag. | Ja (über `--strict` in CI) |
| `check:cli-i18n`               | CLI-`t()`-Schlüssel sind in `bin/cli/locales/en.json` vorhanden (beide Modi); Parität von pt-BR / zh-CN / zh-TW mit `en.json` nur im Release-Modus                                                      | Ja                         |
| `check:openapi-coverage`       | Die OpenAPI-Spezifikation deckt mindestens eine per Ratchet festgelegte Untergrenze realer Routen ab                                                                                                    | Ja                         |
| `check:openapi-security-tiers` | Die Sicherheitsstufen-Anmerkungen in `openapi.yaml` stimmen mit den Klassifizierungen von `routeGuard.ts` überein                                                                                       | **Hinweis**                |
| `check:openapi-routes`         | Jeder Pfad in `openapi.yaml` verweist auf eine tatsächlich vorhandene `route.ts` (Anti-Halluzination)                                                                                                   | Ja                         |
| `check:docs-symbols`           | Jede `/api/...`-Referenz in `docs/**/*.md` verweist auf eine tatsächlich vorhandene `route.ts` (Anti-Halluzination)                                                                                     | Ja                         |
| `i18n translation drift`       | Spiegelungen unter `docs/i18n/**` gegenüber `.i18n-state.json` — Hinweis bei PRs (Spiegelungen werden durch die Übersetzungswelle aktualisiert), strikt bei Pushes und nächtlichen Ausführungen         | **Hinweis** bei PRs        |

#### Übersetzungsspiegelungen sind abgeleitete Dateien (PR-Modus vs. Release-Modus)

Die Übersetzungswelle (`docs/i18n-*` / `chore/i18n-*`, einschließlich des geplanten
`i18n-mirror-refresh.yml`) und die Release-Aktualisierung schreiben übersetzte Mirrors und `.i18n-state.json` neu.
Feature-PRs, die das Root-`llm.txt` ändern, committen auch dessen mechanische Kopien. Die Mirror-Gates
ermitteln ihren Modus über `scripts/check/lib/gateMode.mjs` in dieser Reihenfolge: `--mode=pr|release`,
`OMNIROUTE_GATE_MODE`, dann das Actions-Ereignis. Lokale Läufe verwenden standardmäßig `release`.

- `check:docs-sync` führt jede Prüfung im Release-Modus aus. Der PR-Modus prüft die Versionen in package.json/OpenAPI,
  die Überschriften des Root-CHANGELOG und abgelöste Dokumentation. Ein Head-Branch, der in
  `config/quality/derived-paths/*.json` als Übersetzungs-Writer deklariert ist, führt beide Mirror-Prüfungen strikt aus.
  Ein PR, der `llm.txt` oder dessen Kopien bearbeitet, führt die strikte `llm.txt`-Prüfung aus, und ein PR, der übersetzte
  CHANGELOG-Mirrors bearbeitet, führt die strikte CHANGELOG-Prüfung aus. Beide Dokumentationsjobs verwenden den ersten
  Parent des Actions-PR-Merge-Commits als Diff-Basis. Wenn ein PR das Root-`llm.txt` ändert, führe
  `node scripts/i18n/sync-llm-mirrors.mjs` aus und committe dessen Ausgabe zusammen mit der Root-Änderung. Bei anderen
  PRs toleriert die Konsistenzprüfung geerbte `llm.txt`-Abweichungen, wenn jeder Mirror vorhanden ist,
  seinen `---`-Trenner beibehält und entweder den Root-Text oder den Text enthält, den die meisten Mirrors gemeinsam haben.
- `check:pr-derived-paths` erlaubt diese mechanischen Kopien zusammen mit einer Root-`llm.txt`-Änderung, wenn die
  committeten Kopien mit der Copier-Ausgabe aus den Basisversionen einschließlich ihrer Locale-Überschriften übereinstimmen.
  Für andere Übersetzungen gelten die bestehenden Regeln für abgeleitete Familien.
- Der Pre-Commit-Hook führt `check-docs-sync.mjs --mode=pr` aus, da ein einfacher lokaler Lauf standardmäßig den
  Release-Modus verwendet, in dem ein vom Basis-Branch geerbter veralteter Mirror jeden nachfolgenden Commit blockieren
  würde, bis die Übersetzungswelle ausgeführt wird. Dieselbe Regel gilt für jedes modusbewusste Gate, das von einem
  Husky-Hook ausgeführt wird: Der Hook übergibt `--mode=pr`, während Läufe im Release-Modus das strikte Ergebnis liefern.
- Mirror-Inhalt-Unit-Tests (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — der Release-Modus prüft jede Locale. Der PR-Modus prüft nur die Mirrors, die laut
  `.i18n-state.json` mit der englischen Quelle aktuell sind (gesamter Datei-Hash oder der aufgezeichnete
  Abschnitts-Hash des Abschnitts, den der Test festlegt), und überspringt die veralteten mit einer Begründung. Die
  `target_hash`-Herkunftsprüfungen laufen in beiden Modi für jede Locale. Die Aktualität gilt pro `## `-
  Abschnitt; die Unit `run-translation.mjs` hasht. Ein langer Abschnitt (das Gate-Inventar dieser Datei macht
  etwa die Hälfte davon aus) bedeutet, dass jede Änderung darin diese Mirrors veraltet macht und ihre Prüfungen im
  PR-Modus bis zur nächsten Welle übersprungen werden. Ein Anker, den die englische Quelle nicht mehr enthält, fällt
  auf den Vergleich der gesamten Datei zurück.
- `i18n translation drift` — auf PRs beratend, bei Pushes, nächtlichen Läufen und dem Release-Schnitt strikt, damit
  kein veralteter Mirror in einem Release ausgeliefert werden kann.

`scripts/i18n/sync-llm-mirrors.mjs` (auch als `syncLlmMirrors()` exportiert, mit `--dry-run`)
schreibt die `llm.txt`-Mirrors in dem PR neu, der ihre Quelle ändert. Die Release-Aktualisierung, die
Übersetzungswelle und der geplante `i18n-mirror-refresh.yml` führen es ebenfalls aus. Die geplante Aktualisierung
erkennt geerbte Abweichungen mit einem Dry-Run und synchronisiert die Kopien vor `check:docs-all`.

Die zwölf README-SVGs unter `docs/diagrams/` werden generiert (`scripts/docs/gen-readme-<name>.mjs`;
`npm run docs:readme-diagrams` generiert alle neu). Für jedes gibt es einen Bytevergleichs-Unit-Test
(`tests/unit/docs/readme-*-svg.test.ts`, Job `test-unit`), der fehlschlägt, wenn die committete Datei im
Release-Modus veraltet ist; in einem PR bewertet `check:generated-artifacts` ein vom PR bearbeitetes SVG, während
die Abweichung der Basis der Release-Aktualisierung überlassen wird (siehe
[Generierte Dateien und abgeleitete Baselines, die beim Release geschrieben werden](#generated-files-and-derived-baselines-written-at-release)) — und `check:docs-counts` liest kanonische Zahlen aus deren `<text>`-Knoten — weshalb der
Umriss-Schritt jede umrandete Zeichenfolge als unsichtbares `<text>` in der Datei belässt. Die Prüfung der
kanonischen SVG-Zahlen liest die in `SVG_DIAGRAM_FILES` aufgeführten Dateien
(`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg` sowie `public/images/tier-flow-dark.svg` und `tier-flow-light.svg`;
die Angaben zu free-forever, catalog-entry, recurring-pool und scoring-factors lesen ebenfalls
`promise-pillars.svg`, `free-tier-budget.svg` und `strategies-grid.svg`. Die Zahlen, die diese
Generatoren zeichnen (Gesamtzahl der Provider, MCP-Tools, Routing-Strategien, free-forever-Provider usw.), stammen
über `scripts/docs/readmeFacts.mjs` aus dem Fakten-Snapshot `docs/reference/derived-facts.json`
und nicht aus Literalen, sodass die erneute Generierung eines Diagramms auf jedem Branch die committete Datei
reproduziert. `free-tier-budget.svg` zeichnet seine Zeilen aus demselben Snapshot
(`code.freeTierBudget`, der vom Fakten-Check aufgezeichnete Katalogüberblick), sodass eine Änderung an
`FREE_MODEL_BUDGETS` die Karte bei der nächsten Aktualisierung erreicht, statt CI rot werden zu lassen.

### Abgeleitete Werte: die Gate-Modi `pr` und `release`

Ein Feature-PR schreibt niemals einen Wert, der vom Zustand seiner Basis abhängt: Provider-, Migrations-,
MCP-Tool- und Strategie-Zählungen, die README-SVG-Zahlen oder der Fakten-Snapshot. Ein Schritt berechnet sie alle
neu: `npm run release:refresh-derived`, ausgeführt vom Release und vom nächtlichen
Derived-Refresh-PR. Daher **liegt die Basis zwischen Releases absichtlich hinter dem Live-Code zurück**, und ein Gate
oder Test, der den Tree mit dem Live-Code vergleichen würde, wäre nach dem Hinzufügen eines Providers durch einen
benachbarten PR bei jedem PR rot. Die Gates, die abgeleitete Werte bewerten, laufen daher in einem von zwei Modi,
die durch `scripts/check/lib/gateMode.mjs` ermittelt werden (der erste Treffer gewinnt):

1. `--mode=pr|release` in der Befehlszeile;
2. die Umgebungsvariable `OMNIROUTE_GATE_MODE` (`pr` oder `release`);
3. automatisch anhand des GitHub-Actions-Ereignisses: ein `pull_request`, dessen Head nicht `release/v*` ist,
   ein `merge_group` oder ein Push auf `omni-queue/**` → `pr`; alles andere (Push, Zeitplan,
   Dispatch, der Release-PR `release/v* → main`, jeder lokale Lauf) → `release`.

Woran `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) in den einzelnen Modi scheitert:

| Modus     | Schlägt fehl                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Benötigt die aktuellen Fakten |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| `release` | Jede Prüfung, strikte Gleichheit mit den aus dem Tree erfassten Fakten (das Verhalten, das der Gate immer hatte): Eine veraltete Anzahl, Version, Abdeckungsuntergrenze oder SVG-Zahl ist eine STRICT-Abweichung                                                                                                                                                                                                                                                                                                                        | Ja                            |
| `pr`      | Nur das, was die Änderung bewirkt hat, verglichen mit der PR-Basis unter Verwendung derselben Claim-Extraktoren: (1) ein verwalteter Wert, der für diese Prüfung und Datei in der Basis nicht existierte („PR hat eine verwaltete Zahl bearbeitet — stelle die Zeile auf den Basistext zurück“); (2) ein erforderlicher Claim, den die Basis enthielt, aber der Head verloren hat. Inhaltsinvarianten, die keine Fakten benötigen, laufen wie im Release-Modus; nur für Releases geltende Prüfungen werden aufgelistet und übersprungen | Nein                          |

Die Agent-Anweisungsdateien enthalten überhaupt keine abgeleiteten Zählungen: `AGENTS.md`, `llm.txt` (und dessen
Kopien unter `docs/i18n/*/llm.txt`), der bs-`AGENTS.md`-Fork,
`open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`,
`skills/README.md` und jedes `skills/*/SKILL.md` verweisen stattdessen auf die Quelle (zum Beispiel
`ROUTING_STRATEGY_VALUES` in `src/shared/constants/routingStrategies.ts`) und auf
`npm run facts`. Die Invariante „Keine abgeleiteten Zählungen (Agent-Anweisungsdatei …)“ schlägt in beiden Modi bei einer Zählung fehl (Provider, Migrationen, MCP-Tools und Scopes,
Routing-Strategien, Bewertungsfaktoren, Mode-Packs), sodass die Release-Aktualisierung niemals eine Anweisungsdatei umschreiben muss.

Im `pr`-Modus dürfen die Writer-Branches verwaltete Werte bearbeiten: `chore/derived-*` (der nächtliche Aktualisierungs-
PR), `release/v*` sowie die Übersetzungswellen `docs/i18n-*` und `chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`). Queue-Batches (`merge_group`, Mergify-Entwürfe,
`omni-queue/**`) werden nicht erneut bewertet: Sie summieren PRs, die der Gate bereits einzeln bewertet hat.

Exit-Codes: `0` sauber · `1` STRICT-Abweichung (oder weiche Abweichung mit `--strict`) oder ein Verstoß gegen einen verwalteten Wert · `2` Infrastruktur — die Code-Fakten konnten nicht erfasst werden (die tsx-Prüfung ist fehlgeschlagen oder hat das Zeitlimit überschritten; das Zeitlimit ist `OMNIROUTE_FACTS_TIMEOUT_MS`, Standardwert 600000 ms) oder die PR-Diff-Basis konnte in CI nicht aufgelöst werden. Ein Exit-Code 2 ist niemals eine Dokumentationsabweichung: Führe den Job erneut aus oder behebe die Umgebung.

Wo die einzelnen Modi ausgeführt werden:

| Wo                                                                                                                    | Modus                                                                                                                                                                                                                                                  |
| --------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Feature-PR — `ci.yml`-Job `docs-sync-strict`, `quality.yml`-Schritt „Docs accuracy“                                   | `pr` (automatisch); der Job übergibt die Basis als `BASE_SHA` und checkt mit `fetch-depth: 2` aus                                                                                                                                                      |
| `merge_group`, `omni-queue/**`-Kandidaten, die vollständige Gate-Liste des Merge-Trains                               | `pr`                                                                                                                                                                                                                                                   |
| Release-PR (`release/v* → main`), Pushes, geplante und manuelle Ausführungen                                          | `release`                                                                                                                                                                                                                                              |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                                          | HARD-Elemente werden mit `OMNIROUTE_GATE_MODE=pr` ausgeführt („hat die Basis den Fehler verursacht?“); das DRIFT-Element `derived-refresh` führt `npm run release:refresh-derived -- --check` aus (strikte Ansicht, öffnet niemals einen Basis-Fehler) |
| Release (`/generate-release`-Phasen 0a und 1; die Skill-Verdrahtung ist eine separate, vom Owner genehmigte Änderung) | `npm run release:refresh-derived` schreibt die abgeleiteten Dateien; die eigenen Prüfungen der Release-PR laufen anschließend im `release`-Modus                                                                                                       |
| `nightly-derived-refresh.yml` (täglich, höchstes `release/vX.Y.Z`, während des Release-Freeze übersprungen)           | `npm run release:refresh-derived -- --profile=nightly`; bei einer Differenz bleibt EINE PR von `chore/derived-refresh` geöffnet; sie wird niemals gemergt                                                                                              |

Die zugrunde liegenden Befehle:

- `npm run facts` gibt jede abgeleitete Zahl als JSON aus (`scripts/release/facts.mjs`).
  `--key=code.mcpTools` gibt einen einzelnen Wert aus, `--snapshot` liest den versionierten Snapshot statt des Live-Baums. Exit-Code 2, wenn die Fakten nicht erfasst werden können.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) berechnet die abgeleiteten Dateien in einem Durchlauf und in dieser Reihenfolge neu (Schritt-IDs für `--only=`): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (der Snapshot), `docker-pulls`, `numbers`
  (der Umschreibplan des Counts-Gates wird auf die Dokumentation angewendet und anschließend in deren
  `docs/i18n/`-Spiegel übernommen), `readme-diagrams`, `skills` (generierte `SKILL.md`), `e2e-timings` (übersprungen, bis der Baum `syncE2eTimings` enthält), `ui-keys` (entfernt Schlüssel, die aus `en.json` entfernt wurden, und stellt mit
  `--rewritten-since=<ref>` — standardmäßig `origin/main` — englische Werte erneut in die Warteschlange, die seit dem letzten Release umgeschrieben wurden; die Werte werden im selben Durchlauf durch das im Umfeld oder in `.env` konfigurierte Backend (`OMNIROUTE_TRANSLATION_*`, nur diese Schlüssel werden gelesen) oder durch die Google-Engine übersetzt. Ohne Backend schreibt es niemals `__MISSING__`-Markierungen: Das Release-Profil schlägt fehl, der nächtliche Lauf überspringt die Schlüssel und `--allow-untranslated` schreibt sie absichtlich), `llm-mirrors` und `verify-generated` (nach einem Schreibvorgang müssen `check:generated-artifacts` und `check:agent-skills-sync` im Release-Modus erfolgreich sein; in `--check` und wenn `--only` diesen Schritt auslässt, übersprungen; ein Fehler führt zu Exit-Code 2). Der
  `changelog`-Schritt ist optional (`--with-changelog`, nur im Release-Profil). `--profile=nightly`
  ändert niemals einen Versionsanspruch. Mit `-- --check` wird nichts geschrieben und der Befehl beendet sich mit Exit-Code 1, wenn eine Datei geändert würde oder ein verwalteter Wert manuell bearbeitet werden muss (beides wird aufgelistet); Exit-Code 2 bei einem Infrastrukturfehler. `--json` gibt das Ergebnis als JSON aus. Der `docker-pulls`-Schritt summiert die Pull-Zahlen von `diegosouzapw/omniroute` und `cheaperinference/omniroute` auf Docker Hub und schreibt das formatierte Badge nach `docs/badges/docker-pulls.json`. Der Schritt wird in `--check` übersprungen, und die Aktualisierung läuft mit einer vorhandenen Badge-Datei unverändert weiter, wenn eine Anfrage an Docker Hub fehlschlägt.
- `docs/reference/derived-facts.json` ist der Snapshot der Fakten, die bei der letzten Aktualisierung verwendet wurden. Nur die Aktualisierung schreibt diese Datei. Die README-SVG-Generatoren lesen sie, und Unit-Tests zur PR-Zeit vergleichen die versionierte Dokumentation und die generierten Dateien mit ihr — niemals mit dem Live-Code. Der einzige Live-Vergleich der Testsuite ist „die Release-Aktualisierung schließt den Zyklus“ in
  `tests/unit/check-docs-counts-sync.test.ts`: Bei den Live-Fakten hinterlässt der im Speicher angewendete Umschreibplan der Aktualisierung keine STRICT-Abweichung, die er nicht meldet, und eine erneute Planung ändert nichts.

So lässt sich dies lokal reproduzieren (ein lokaler Lauf verwendet standardmäßig `release`):

```bash
npm run check:docs-counts                                       # release: strikt, Live-Fakten
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # woran ein Feature-PR gemessen wird
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # was das Release umschreiben würde
```

Ohne eine auflösbare Basis (kein `BASE_SHA`/`BASE_REF`, kein lokales `origin/release/v<version>`) gibt ein lokaler
`pr`-Lauf eine Warnung aus und überspringt die Differenz, anstatt fehlzuschlagen.

### Job: `i18n-ui-coverage`

| Skript                            | Validiert                                                                                                                                                                                                           | Blockierend            |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| `check-ui-keys-coverage` (inline) | Die Abdeckung der UI-i18n-Schlüssel beträgt ≥ 65 %                                                                                                                                                                  | Ja (beide Modi)        |
| `check:ui-icu`                    | Jede Nachricht jedes UI-Katalogs wird mit `IntlMessageFormat` kompiliert                                                                                                                                            | Ja (beide Modi)        |
| `check-ui-value-drift` (inline)   | Ein neu geschriebener englischer **Wert** lässt keine veraltete Übersetzung zurück                                                                                                                                  | Ja (nur Release-Modus) |
| `check-new-key-coverage` (inline) | Ein **neuer** englischer Schlüssel ist in jedem Gebietsschema übersetzt — eine `__MISSING__:`-Markierung wird abgelehnt                                                                                             | Ja (nur Release-Modus) |
| `check-key-completeness` (inline) | Jeder UI-Katalog (und mit `--catalog=cli` jeder CLI-Katalog) enthält exakt die Schlüsselmenge seiner `en.json`; im `pr`-Modus jeder Katalog, den der PR gegenüber der Merge-Basis geändert hat                      | Ja (beide Modi)        |
| `check-translation-ratio`         | Das Verhältnis echter Übersetzungen pro Gebietsschema (mit Englisch identisch / Platzhalter / fehlend, außerhalb der Allowlist) darf `config/quality/i18n-translation-baseline.json` + Toleranz nicht überschreiten | Ja (nur Release-Modus) |

Benötigt `fetch-depth: 0` — der Value-Drift-Gate vergleicht `en.json` mit der Merge-Basis.

**Zwei Modi (seit 2026-11-13).** Ein Feature-PR fügt Schlüssel zu `en.json` (und
`bin/cli/locales/en.json`) hinzu oder schreibt sie neu und verändert kein anderes Gebietsschema;
`check:pr-derived-paths` (Job `pr-test-policy`, Familie `config/quality/derived-paths/translation.json`) schlägt bei einem Feature-PR fehl, der dies tut. Die anderen Gebietsschemata werden einmal pro Release durch `release:refresh-derived` vervollständigt, das `syncUiKeys()` in `scripts/i18n/sync-ui-keys.mjs` aufruft (fehlende Schlüssel hinzufügen, entfernte Schlüssel entfernen, Übersetzungen neu geschriebener englischer Texte mit `rewrittenSinceRef` markieren, übersetzen), oder durch eine Übersetzungswelle.
Die Gates lesen den Modus aus `scripts/check/lib/gateMode.mjs`: Im `pr`-Modus (Feature-PRs,
`merge_group`, `omni-queue/**`) geben die oben genannten Gates im Release-Modus
`SKIP reason=pr-mode` aus und beenden sich mit 0; im `release`-Modus (der Release-PR,
Pushes auf `main`, `workflow_dispatch`, lokale Ausführungen) sind sie wie zuvor strikt, und beim
Release-PR erhalten die diff-bewussten Gates `BASE_REF=origin/main`, sodass sie jeden Schlüssel
bewerten, den der Zyklus hinzugefügt oder neu geschrieben hat. Die Bewertung des Feature-PRs kann
lokal mit `--mode=pr` vorab geprüft werden.

Ein PR, der im `pr`-Modus weiterhin Gebietsschema-Kataloge ändert (eine Übersetzungswelle, die
Release-Aktualisierung, eine übersetzungsbezogene Korrektur), wird nicht übersprungen:
`check-key-completeness` bewertet jeden von ihm geänderten Katalog gegenüber demselben Katalog an
der Merge-Basis (`scripts/i18n/lib/touched-catalogs.mjs`) und schlägt fehl, wenn der Katalog einen
Schlüssel verloren hat, ein Schlüssel in `en.json` fehlt, eine echte Übersetzung in eine
`__MISSING__:`-Markierung oder in den englischen Text umgewandelt wurde oder ein Wert die
Platzhalter/Tags eines englischen Textes, den der PR nicht geändert hat, nicht mehr interpoliert.
Ein im PR neuer Katalog muss die gesamte Schlüsselmenge von `en.json` enthalten. Damit wird für die
Kataloge, die ein PR ändert, abgedeckt, was die Ratio- und CLI-Paritäts-Gates sehen würden.

Die Unit-Tests zur Gebietsschema-Parität (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) folgen über `tests/_helpers/localeParityMode.ts` denselben Modi: Im
`pr`-Modus überspringen sie Assertions zur Schlüsselparität und überlassen dem Release-Refresh die
Platzhalterparität von Schlüsseln, deren Englisch sich seit der Merge-Basis geändert hat (jeden
Schlüssel, wenn der flache Checkout des Unit-Test-Jobs sie nicht lesen kann). Dieser Helper ist der
**einzige** genehmigte bedingte Modus-Skip:
`check:test-masking` zählt `.skip(` und `{ skip: true }`, jedoch nicht das berechnete
`{ skip: "<reason>" }`, das er zurückgibt, sodass `tests/unit/locale-parity-mode.test.ts` die Liste
der Tests festschreibt, die ihn verwenden dürfen — das Hinzufügen eines weiteren Tests ist eine
überprüfte Änderung an dieser Liste.

#### `check-ui-value-drift` — Gate für veraltete Übersetzungen

Erkennt die eine i18n-Regression, die die anderen Gates strukturell nicht sehen können: Ein
englischer Wert wird neu geschrieben und die aus dem _vorherigen_ englischen Text abgeleiteten
Übersetzungen bleiben unverändert, sodass nicht-englischsprachige Benutzer weiterhin einen
selbstsicher formulierten, nun falschen Text lesen.

Dies wurde tatsächlich ausgeliefert. `oauthModal.googleOAuthWarning` wurde neu geschrieben, als
der Antigravity-Anmeldehelfer eingeführt wurde (#5203); **39 von 43 Gebietsschemata** behielten
einen Text bei, der Operatoren aufforderte, „die vollständige URL zu kopieren und unten
einzufügen“ — ein Ablauf, der für diesen Anbieter nicht abgeschlossen werden kann. Dies blieb bis
#8463 unbemerkt, weil:

- `sync-ui-keys` füllt nur Schlüssel nach, die **fehlen**, niemals solche, die **veraltet** sind;
- `check-ui-keys-coverage` zählt das _Vorhandensein_ eines Schlüssels, sodass eine veraltete Übersetzung als abgedeckt gilt;
- `check-translation-drift` verfolgt die Dokumentationsspiegel `docs/i18n/<locale>/**.md` —
  es liest niemals `src/i18n/messages/*.json`. Es läuft im Job `docs-sync-strict`: bei PRs
  beratend, bei Pushes und nächtlichen Ausführungen strikt; die Übersetzungswelle aktualisiert die
  Spiegel, nicht den Feature-PR.

**Diff-bewusst, nicht baseline-gestützt.** Es vergleicht `en.json` am Merge-Basispunkt mit dem
Arbeitsbaum; für jeden Schlüssel, dessen englischer Wert geändert wurde, ist jede Locale, die
noch eine unveränderte Übersetzung enthält, veraltet. Dadurch wird bestehende **Altlast
bewusst eingefroren** — ein Diff kann nicht erkennen, von welchem alten englischen Text eine
lang bestehende Übersetzung stammt, daher bewertet der Gate nur, was die aktuelle Änderung
berührt. Die Alternative (eine Hash-Baseline pro Schlüssel) würde eine generierte Datei von
etwa 600 KB kosten, das Dreifache der größten vorhandenen Baseline, und bei jedem i18n-PR
Änderungen erzeugen.

Zwei Möglichkeiten, die Prüfung zu erfüllen:

1. die betroffenen Übersetzungen aktualisieren oder
2. sie auf `__MISSING__:<new english>` setzen — zur Laufzeit wird dann das korrigierte Englisch
   ausgeliefert (`src/i18n/request.ts::deepMergeFallback`, #7258), und der Schlüssel wird zur
   Übersetzung vorgemerkt.

Wenn sich die **Bedeutung** des Textes geändert hat, sollte der Schlüssel **umbenannt werden**:
Ein neuer Schlüssel kann keine veraltete Übersetzung übernehmen. Dieses Muster wurde in #8463
verwendet.

```bash
npm run i18n:check-value-drift          # strikt (wird von CI ausgeführt)
npm run i18n:check-value-drift:warn     # nur Bericht
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Beendet sich mit 0 und `SKIP reason=base-unresolved`, wenn der Basis-Katalog nicht gelesen
werden kann (flacher Klon ohne den Basis-Ref), analog zu `check-openapi-breaking`. Nur im
Release-Modus: Ein Feature-PR schreibt das Englische neu und beendet sich dort; die
Release-Aktualisierung markiert die zurückgebliebenen Übersetzungen
(`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, dasselbe
`findStaleTranslations`).

### Job: `i18n`

Vollständige i18n-Validierungsmatrix (ein Job pro Locale). Der gesamte Job dient nur zur
Information.

| Script                          | Validiert                                  | Blockierend                                                         |
| ------------------------------- | ------------------------------------------ | ------------------------------------------------------------------- |
| `validate_translation.py quick` | Vollständigkeit der Übersetzung pro Locale | **Nur informativ** (`continue-on-error: true` für den gesamten Job) |

### Job: `pr-test-policy`

Wird nur für Pull Requests ausgeführt.

| Script                 | Validiert                                                                                                                                        | Blockierend |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| `check:pr-test-policy` | PRs, die Produktionscode in `src/`, `open-sse/`, `electron/` oder `bin/` ändern, müssen Tests enthalten oder aktualisieren (Harte Regel #8)      | Ja          |
| `check:test-masking`   | Geänderte Testdateien reduzieren nicht die Nettoanzahl der Assertions und fügen keine Tautologien wie `assert.ok(true)` hinzu                    | Ja          |
| `check:pr-evidence`    | Der PR-Text nennt Test-/VPS-Nachweise für die Änderung (mechanisiert die Harte Regel #18 durch Durchsuchen des PR-Texts — fragil, siehe Backlog) | Ja          |

### Job: `test-vitest`

Wird nach `build` ausgeführt. Bei einem Fehler wird der Merge blockiert.

| Suite            | Validiert                                                | Blockierend                                                                                                                                 |
| ---------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP-Server (110 Tools), autoCombo, Cache — Vitest-Runner | Ja                                                                                                                                          |
| `test:vitest:ui` | UI-Komponententests — Vitest-Runner                      | **Blockierend** — bereits bestehende Fehler sind in `vitest.config.ts` ausdrücklich ausgeschlossen; neue Fehler lassen den Job fehlschlagen |

### Job: `test-doc-pinned`

Wird für einen Pull Request ohne Code ausgeführt, der Dokumente oder Nachrichtenkataloge
ändert (`code != 'true'` und `docs == 'true'` oder `i18n == 'true'`). Bei einem Fehler wird
der Merge blockiert (Zulassungsbedingung `pr-without-code`, die der `if`-Bedingung des Jobs
entspricht).

Ein solcher PR überspringt die Unit-, Vitest- und Integrationsjobs, aber einige Tests lesen
ein Dokument oder einen Katalog als Datei (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`,
`docs/openapi.yaml`, `src/i18n/messages/en.json`). Bis zum 28.11.2026 wurden sie nur im
Omni-Queue-Batch ausgeführt, wobei ein fehlerhafter Docs-PR den gesamten Batch rot werden
ließ.

| Script                                        | Zweck                                                                                                                                         |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Listet die versionierten Testdateien auf, die ein geändertes Dokument oder einen Katalog oder ein Verzeichnis nennen, das dieses enthält      |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Führt diese Liste mit den Befehlen von `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` und `test:vitest:ui` aus `package.json` aus |

Die geänderten Dateien werden aus dem Merge-Commit des Pull Requests gelesen, wobei der erste
Parent mit dem Merge verglichen wird (`git diff --name-only --no-renames HEAD^1 HEAD`): also
das, was der PR zusätzlich zum Basisstand ändert, einschließlich beider Pfade bei einer
Umbenennung. Der Job verwendet keine Event-SHA und lädt nichts herunter. Er schlägt fehl,
wenn der Checkout kein Merge mit zwei Parents ist.

Ein Test nennt eine Datei durch ein Pfadliteral, durch einen Import (relativ oder über die
Aliase `@/` und `@omniroute/open-sse/`) oder durch ein Template mit Interpolation, dessen
statisches Verzeichnis berücksichtigt wird (`docs/i18n/${locale}/...` nennt `docs/i18n`).
Eine Ebene von Hilfsmodulen wird verfolgt: Ein Nicht-Testmodul unter `tests/` oder `scripts/`,
das die geänderte Datei nennt, bindet jeden Test ein, der es importiert oder seinen Pfad
nennt. Bei der Auswahl wird vorsichtshalber eher ein Test ausgeführt. Eine Datei, die von
keiner Suite dieses Jobs erfasst wird (eine E2E-Spezifikation oder ein Test eines
Unterpakets), wird in der Job-Zusammenfassung aufgeführt und nicht ausgeführt.

Eine leere Auswahl beendet den Job vor jeder Installation. Bei Code im Diff überspringt der Job die
Unit-, Vitest- und Integrations-Jobs führen jeden Test aus.

Was die Auswahl weiterhin nicht erkennen kann und daher weiterhin nur im Batch ausführt:

- ein Dokument, das über zwei oder mehr Hilfsmodule erreicht wird (ein Hilfsmodul eines Hilfsmoduls);
- ein Dokument, das von einem Skript gelesen wird, das der Test startet, ohne den Pfad des Skripts als Literal anzugeben,
  oder von einem Modul unter `src/` oder `open-sse/`, das der Test importiert.

### Nächtliche Workflows (geplant, informativ)

Diese laufen nach einem Cron-Zeitplan (und über `workflow_dispatch`), niemals bei PRs. Alle sind informativ.

| Workflow               | Validiert                                                                                                                                                                    | Blockierend    |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| `nightly-property`     | fast-check-Property-Tests mit zufälligem Seed + hoher Anzahl an Durchläufen                                                                                                  | **Informativ** |
| `nightly-resilience`   | Heap-Wachstums-Gate, Chaos-Fehlerinjektion, k6-Last-/Stresstests                                                                                                             | **Informativ** |
| `nightly-llm-security` | promptfoo-Injection-Schutz (Blockiermodus) + garak-Sonden (ohne Provider-Secret übersprungen)                                                                                | **Informativ** |
| `nightly-schemathesis` | OpenAPI-Vertrags-Fuzzing (schemathesis) gegen eine laufende OmniRoute mit `docs/openapi.yaml` — macht Spezifikationsverletzungen / unbehandelte 500er sichtbar (Phase 8 B.4) | **Informativ** |
| `nightly-mutation`     | Stryker-Mutation-Testing-Score über die schnelle Unit-Spur — überlebende Mutanten machen schwache Assertions sichtbar                                                        | **Informativ** |
| `nightly-compat`       | Kompatibilitätsmatrix der Node-Engine über die unterstützten `engines.node`-Bereiche hinweg                                                                                  | **Informativ** |

Performance-Baselines (Heap, TTFB, Build-Zeit) werden aufgezeichnet, aber nicht als Gate verwendet: siehe [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

---

## Geschwindigkeitsphase (30.08.2026 → v4.0 LTS): Jede Basislinie um 20 % gelockert

Entscheidung des Eigentümers (30.08.2026): Bis zur Modularisierung v4.0 ist die Versandgeschwindigkeit wichtiger als die Einhaltung der Schuldengrenze. Jeder** numerisch** Die Ratschen-Grundlinie wurde in einem überprüfbaren Durchgang um 20 % gelockert, und die Phase wird in `config/quality/quality-baseline.json` deklariert:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| Was hat sich geändert?                                                                                                                                                                                                             | Wo                                                                                                     |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — niedrigere-ist-besser-Zählungen × 1,2, höhere-ist-besser-Prozentsätze ÷ 1,2 (Abdeckungsuntergrenze 60 beibehalten, `eslintErrors` bleibt 0, `eslintWarnings` 0 → 20 % der eingefrorenen Unterdrückungszählung) | `quality-baseline.json` (`_relax_velocity_2026_08_30` Notizliste alle davor → danach)                  |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                                                                   | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, jede `frozen[*]` / `testFrozen[*]` -Zeilenkappe × 1.2                                                                                                                                                            | `file-size-baseline.json`                                                                              |
| pro Datei / pro TS-Code zählt × 1.2                                                                                                                                                                                                | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                                                                | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` wird beratend, während `_policy.requireTighten === false`                                                                                                                                                      | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| nächtliche `bank-ratchet-shrinks` -Pausen (es würde den gemessenen Schrumpf auffangen und den Headroom zunichte machen)                                                                                                            | `.github/workflows/nightly-release-green.yml`                                                          |

Zulassungslisten (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, …) sind** nicht** Budgets und wurden nicht berührt. Pass/fail -Policy-Gates (Geheimnisse, SQL Regeln, docs/env Vertrag, i18n-Parität, Unit-Tests) sind unverändert — ein roter Test ist immer noch ein roter Test.

**Werkzeuge**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — die einmalige Entspannung (`scripts/quality/relax-baselines.mjs`); weigert sich, zweimal mit derselben Note zu laufen.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — misst jedes numerische Gate wie CI und gibt den verbleibenden Headroom pro Gate (`scripts/quality/baseline-headroom.mjs`) aus. Der nächtliche `baseline-headroom` Job veröffentlicht die Tabelle in der Zusammenfassung der Workflow-Ausführung und lädt seinen JSON/Markdown -Bericht als `baseline-headroom-<run_id>` hoch, der 90 Tage lang aufbewahrt wird. Warn- und kritische Zeilen identifizieren Tore, die innerhalb von 10 % ihrer Obergrenze liegen oder bereits darüber liegen. Sehen Sie sich diese Berichte als Frühwarnung für ausgeschöpfte Budgets an. Überprüfen Sie die `_rebaseline_*` Notizen des betreffenden Tors. Der Job erstellt oder aktualisiert kein permanentes Problem mehr; #12149 behält den früheren Berichtsverlauf bei.

**Neuer-Code-Modus (Clean-as-You-Code) — seit 30.08.2026, nur PR Fast-Path**

Bei `pull_request` -Ereignissen übergibt `quality.yml` `--base-ref <PR base SHA>` an `check:file-size`, `check:complexity-ratchets` und `check:dead-code`. Für `check:complexity-ratchets` und `check:dead-code` vergleicht das Gate HEAD mit der Merge-Basis** auf die Dateien beschränkt, die der PR berührt hat** (`scripts/check/newCodeMode.mjs`: Die Zusammenführungsbasis wird in einem Wegwerf `git worktree` materialisiert, ESLint/knip läuft dort und auf HEAD sind die Zählungen pro Datei unterschiedlich):

- **Blockierung** — der PR hat cyclomatic/cognitive -Verstöße oder tote Exporte in den von ihm geänderten Dateien hinzugefügt (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` im Protokoll);
- **beratend** — die globale Gesamtsumme im Vergleich zur eingefrorenen Basislinie. Vererbte Drift macht niemals einen unschuldigen PR rot; Die Abweichung wird bei der Freigabeabstimmung erneut eingefroren und vom Headroom-Job überwacht.

`check:file-size` verwendet die Basisreferenz zu seinen eigenen Bedingungen (`scripts/check/check-file-size.mjs`, #8522): Es überprüft jede Quell- und Testdatei im Baum, liest die Zeilenanzahl jeder einzelnen Datei an der PR Basis mit `git show` und schlägt eine Datei nur dann fehl, wenn sie über den größeren Wert ihrer Basislinienobergrenze (`frozen` / `testFrozen` oder `cap` / `testCap` für eine Datei außerhalb der Basislinie) und ihrer Basisgröße hinaus wächst. Eine Datei, die bereits auf der Basis gedriftet ist, löscht daher niemals einen unschuldigen PR.

`check:boundary:ratchet` wendet die gleiche Regel auf seine einzelne Zahl (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`) an: Bei PR Ereignissen passieren sowohl `quality.yml` Fast-Gates als auch der `ci.yml` Lint-Job die PR Basis SHA, der Basis-Commit wird anhand eines `git archive` Exports gemessen und PR schlägt nur fehl, wenn seine `open-sse → src` Kantenanzahl den größeren von `metrics.boundaryOpenSseToSrc` und der Anzahl auf der Basis überschreitet. Eine Basisdrift über der Decke wird gemeldet (`base drift herdado`), aber niemals ein unschuldiger PR; push → main behält die absolute Obergrenze bei und ein nicht auflösbarer Basis SHA greift mit einer Warnung darauf zurück. Bei einem relativen Fehler listet das Gate vor dem Urteil bis zu zehn Importkanten auf, die in der Basis fehlen, als `[boundary] new edge: <from> → <to>` und meldet, wie viele es ausgelassen hat. In GitHub Aktionen erzeugt jede aufgelistete Kante auch eine Fehleranmerkung, die mit der Importdatei verknüpft ist, wenn ihr Pfad innerhalb der Anzeigebeschränkung von 200 Zeichen liegt und keine ältere `##[` Workflow-Befehlsmarkierung enthält.

Ein Omni-Queue-Kandidat (ein Push an `omni-queue/**`, siehe [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ) wird genauso behandelt wie eine Pull-Anfrage: Beide Workflows übergeben die Kandidatenbasis (`needs.changes.outputs.candidateBase`) als `--base-ref` und `check:ts7-diagnostics-ratchet` wird auch dagegen ausgeführt. Für die beiden neuen Code-Gates ist die Vergleichsbasis das SHA selbst, nicht das erste übergeordnete Element des obersten Merge-Commits, sodass jede Pull-Anfrage des Stapels beurteilt wird.

`workflow_dispatch` Läufe, der Release-Green-Sweep und der Nightly-Headroom-Job haben keine PR Basis und behalten den absoluten (globalen) Vergleich bei. Abdeckung, Duplizierung und Typabdeckung bleiben vorerst global (ihre Tools erzeugen keinen kostengünstigen Unterschied pro Datei). — -Kandidaten für die gleiche Behandlung.

**Abschluss der Phase bei Version 4.0 (LTS = enger als zuvor, nicht „zurück zur Normalität“)**

1. Zum reinen `release/v4.0.0` Tipp: `npm run quality:headroom --json` für den Datensatz, dann `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, jedes Typecheck-Gate `--update` —, jede Basislinie fällt auf den gemessenen Wert.
2. Löschen Sie `_policy` aus `quality-baseline.json` (aktivieren Sie `--require-tighten` und das Nightly Banking erneut), stellen Sie `THRESHOLD = 36` (oder höher) in `check-openapi-coverage.mjs` wieder her.
3. Über das Maß hinaus verschärfen, wo sich die Modularisierung ausgezahlt hat: Dateigröße `cap` zurück auf 1000 (oder 800), Abdeckungsuntergrenzen + 5, tote Exporte 0 für die modularisierten Pakete.

## Ratchet-Baseline (`quality-baseline.json`)

Die Ratchet-Engine (`scripts/quality/check-quality-ratchet.mjs`) liest `quality-baseline.json`
und vergleicht sie mit der frisch erfassten `quality-metrics.json`. Jede Metrik, die sich
über ihr Epsilon hinaus verschlechtert, lässt den Build fehlschlagen. In `ci.yml` wird die Engine
zweimal für disjunkte Ausschnitte der Baseline ausgeführt: `--only coverage.` in `test-coverage`
und `--except coverage.` in `quality-gate` (siehe
[Der Coverage-Ratchet läuft in `test-coverage`](#the-coverage-ratchet-runs-in-test-coverage)).

Aktuell erfasste Metriken:

| Metrik                | Richtung | Bedeutung                                          |
| --------------------- | -------- | -------------------------------------------------- |
| `eslintWarnings`      | `down`   | Die Anzahl der ESLint-Warnungen darf nicht steigen |
| `coverage.statements` | `up`     | Die Statement-Coverage darf nicht sinken           |
| `coverage.lines`      | `up`     | Die Zeilen-Coverage darf nicht sinken              |
| `coverage.functions`  | `up`     | Die Function-Coverage darf nicht sinken            |
| `coverage.branches`   | `up`     | Die Branch-Coverage darf nicht sinken              |

So aktualisieren Sie die Baseline nach einer tatsächlichen Verbesserung:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

Das Flag `--update` schreibt die aktuell gemessenen Werte in `quality-baseline.json`.
Das Festschreiben einer Verbesserung ist Release-/Nightly-Arbeit, nicht die Arbeit eines Feature-PRs:
`--require-tighten` (Phase 6A.5) lässt eine nicht festgeschriebene Verbesserung nur im Release-Modus
(Push, Zeitplan, Release-PR, lokale Ausführungen) fehlschlagen. In einem Feature-PR (`pr`-Gate-Modus)
gibt es die Verbesserung als Information aus und läuft erfolgreich durch; eine Regression schlägt in
beiden Modi fehl. Während der Velocity-Phase ist die Prüfung überall nur hinweisend
(`_policy.requireTighten: false`). Siehe
[Generierte Dateien und abgeleitete Baselines, die beim Release geschrieben werden](#generated-files-and-derived-baselines-written-at-release).

### CodeQL-Ratchet: Aktualisierungsintervall und manueller Trigger

**Geltungsbereich.** Bei einem Pull Request (`CODEQL_RATCHET_SCOPE: auto` in `ci.yml` → `quality-gate` und
`quality.yml` → `lint-guard`) bewertet das Gate, was der PR einführt: die offenen CodeQL-Warnungen aus
der eigenen Analyse des PRs (`refs/pull/N/head` beim Head-Commit), deren Warnungsnummer im Basis-Branch
nicht offen ist. Es schlägt nur fehl, wenn der PR mindestens eine Warnung einführt und die Anzahl der
Warnungen im Basis-Branch plus der eingeführten Warnungen den Wert von `metrics.codeqlAlerts.value`
überschreitet. Es wartet bis zu
`CODEQL_RATCHET_WAIT_SECONDS` (900 in beiden Workflows; `--wait` hat Vorrang), wobei alle 60 Sekunden
für die Analyse des Heads abgefragt wird. Ein 5xx-Fehler wird einmal wiederholt. Gibt es keine Analyse
oder einen anderen API-Fehler, fällt die Prüfung auf den unten beschriebenen Release-Geltungsbereich
zurück und gibt dies im Log an. Wenn die Basis bereits über dem Grenzwert liegt, gibt der PR-Geltungsbereich
eine `::warning`-Annotation ("release over the CodeQL ceiling: N > M") im PR-Check aus, ohne den PR
fehlschlagen zu lassen. Ein PR-Ergebnis kann lokal mit
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`
reproduziert werden.

**Wo der Release-Geltungsbereich blockiert.** Der Release-Geltungsbereich zählt die offenen Warnungen
des Default-Branches und vergleicht sie mit dem Grenzwert. Er blockiert nur bei Pushes auf `main`:
`ci.yml` und `quality.yml` werden bei Pushes nur für `main` und `omni-queue/**` ausgeführt, der Schritt
ist für einen Omni-Queue-Kandidaten mit `continue-on-error` versehen, und Release-Green erfasst ihn als
DRIFT-Element, das niemals einen Base-Red-Zustand eröffnet. Vor `main` blockiert ein Release über dem
Grenzwert daher nichts: Zwei PRs, die jeweils eine Warnung zu einer Basis mit 5 Warnungen hinzufügen,
laufen beide erfolgreich durch, und das Release erreicht 7 ohne roten Check, lediglich mit der
`::warning`-Annotation bei späteren PRs. Die optionale Einstellung
`validate-release-green.mjs --codeql-hard` (standardmäßig deaktiviert; Entscheidung des Verantwortlichen)
macht eine gemessene Anzahl über dem Grenzwert zu einem HARD-Fehler und eröffnet damit das Base-Red-Issue,
das Merges blockiert. Eine übersprungene Messung bleibt DRIFT. Wird die Einstellung in
`nightly-release-green.yml` aktiviert, werden außerdem `security-events: read` und
`GH_TOKEN` im Validierungsschritt benötigt. Ohne diese Angaben überspringt der Ratchet die Prüfung,
und das Element meldet "not measured".

Der Release-Geltungsbereich liest den **Repository-Zustand, der nach einem Zeitplan aktualisiert wird —
nicht pro PR.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` meldet
`state: configured`, `schedule: weekly`: eine Scan-Konfiguration über GitHubs Default-Setup, keine
Analyse pro Push. Konsequenz: Nach dem Mergen eines PRs, der Warnungen BEHEBT, liest der
Release-Geltungsbereich weiterhin die alte, höhere Anzahl, bis der nächste planmäßige Scan ausgeführt
wird. Offene PRs werden im PR-Geltungsbereich bewertet, sodass die veraltete Release-Anzahl für sie
keinen roten Status mehr erzeugt.

**Manuelle Aktualisierung**: `gh workflow run codeql.yml --ref release/vX.Y.Z` führt die
Analyse erneut aus und veröffentlicht die Warnungen innerhalb weniger Minuten erneut. Lesen Sie
zuerst `.github/workflows/codeql.yml` — im Header wird erklärt, dass der Workflow ausschließlich
`workflow_dispatch` verwendet, **weil er mit GitHubs „Default setup“ kollidiert**
(`CodeQL analyses from advanced configurations cannot be processed when the default setup is enabled`).
Das Wiederherstellen von `push`-/`pull_request`-/`schedule`-Triggern erfordert **zuerst eine Aktion
des Verantwortlichen**: Einstellungen → Codesicherheit →
CodeQL: Default → Advanced. Fügen Sie keinen `schedule:`-Trigger ohne diese Umschaltung hinzu —
dies würde lediglich fehlschlagende Ausführungen erzeugen.

**Die Baseline nach dem Sinken der Anzahl verschärfen** — `node scripts/check/check-codeql-ratchet.mjs
--update` schreibt die neu gemessene Anzahl in `quality-baseline.json` →
`metrics.codeqlAlerts.value`, sodass der Ratchet nicht stillschweigend eine Regression zurück auf den
alten Grenzwert zulässt. Beispiel (2026-09-02/03): PR #12502 behob 7 echte Warnungen
(13 → 6 gemessene offene Warnungen); PR #12530 verschärfte die eingefrorene Baseline von 11 → 6,
um sie anzupassen; die verbleibenden 6 wurden anschließend mit einer Begründung pro Warnung
geschlossen, sodass 0 offene Warnungen verblieben.

**Das Schließen von Warnungen liegt im Ermessen der verantwortlichen Person (Harte Regel #14)** —
schließen Sie niemals eine CodeQL-Warnung, ohne die technische Begründung im Kommentar zum Schließen
zu dokumentieren: `won't fix` für eine Anforderung des Upstream-Protokolls, `used in tests` für ein
Test-Fixture, `false positive` für einen Sanitizer, den CodeQL nicht erkennen kann
(Präzedenzfall: `docs/security/ERROR_SANITIZATION.md`).

---

## Test-Wiederholungsrichtlinie (WS5.4, v3.8.49)

Wiederholungen gelten pro Runner, niemals pauschal global — pauschale Wiederholungen
verwandeln echte Regressionen in unsichtbare Flakes:

| Runner           | Richtlinie                                                                                                                               | Warum                                                                                                                                                               |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | `retries: 2` nur in CI, mit `trace: on-first-retry`                                                                                      | Browser-/Netzwerk-Timing ist tatsächlich nichtdeterministisch; jeder Wiederholungsversuch mit einem Trace verwandelt einen Flake in ein diagnostizierbares Artefakt |
| Vitest           | KEINE globale Wiederholung. Ein nachweislich flakiger Test erhält eine explizite Wiederholung pro Test (im Diff sichtbar, im PR geprüft) | Die Quarantäneliste bleibt im Repository und ist niemals intransparent                                                                                              |
| node:test (unit) | NIEMALS Wiederholungen                                                                                                                   | Ein flakiger Unit-Test ist ein Fehler im Test — behebe ihn, statt ihn erneut auszuführen                                                                            |

Ziel-SLOs, sobald die Flake-Telemetrie verfügbar ist (WS5.2/5.3): <1 % Flake-Rate pro Test
(Schwellenwert „jetzt beheben“), ≥95 % Erfolgsrate pro Pipeline. Referenzwerte aus der
Branche — anhand unserer eigenen Messungen neu kalibrieren.

## Drift der Ratchets auf Release-Ebene (WS5.5, v3.8.49)

Wenn sich ein Ratchet (Dateigröße, Komplexität, eslint-Warnungen) am REINEN Release-
Tip verschlechtert — d. h., die KOMBINATION der Merges hat die Verschlechterung verursacht und kein einzelner PR reproduziert sie
in seinem eigenen Branch — obliegt die Behebung **einmalig dem Release Captain auf dem
Release-Branch**: Extraktion/Refactoring bevorzugen; die Baseline nur mit dem dokumentierten
Begründungseintrag neu setzen. Kombinationsbedingte Drift niemals auf einen Contributor-PR abwälzen und niemals
pro PR neu baselinen (das verbirgt echte Regressionen). Zuerst differenzieren: Den
roten Status in einem Probe-Worktree gegen den reinen Tip reproduzieren, bevor angenommen wird, dass der eigene PR ihn verursacht hat.

## Generierte Dateien und abgeleitete Baselines (bei der Veröffentlichung geschrieben)

Plan 2026-11-13 („abgeleitete Zahlen und Texte werden erst bei der Veröffentlichung aufgelöst“): Ein Feature-PR ändert die
**Quelle** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, den Skill-Katalog,
den Katalog der kostenlosen Kontingente und eine neue E2E-Spezifikation. Er generiert die aus dieser Quelle berechneten Dateien nicht neu
und übernimmt keine gemessene Verbesserung in eine Baseline. Diese Dateien werden einmalig durch die
Veröffentlichungsaktualisierung (`release:refresh-derived`) oder durch einen nächtlichen Aktualisierungs-PR neu geschrieben. Zuvor enthielt jeder
benachbarte PR eine eigene neu generierte Kopie, die mit dem nächsten Merge kollidierte (2026-11-13: 30 von 321 offenen
PRs schrieben `PROVIDER_REFERENCE.md` neu, 26–28 schrieben die README-Diagramme neu).

**Die Prüfung.** `check:pr-derived-paths` (Job `pr-test-policy`) schlägt bei einem Feature-PR fehl, der eine
Datei aus einer Familie in `config/quality/derived-paths/` ändert:

| Familie     | Dateien                                                                                                                                                                                                                                                             | Neu geschrieben durch                                                                                                                                                                       |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; die zwölf generierten README-SVGs; `skills/*/references/**`; die `SKILL.md`-Dateien ohne benutzerdefinierten Block | `release:refresh-derived` (Fakten, docker-pulls), `node scripts/release/reach-facts.mjs` (nächtlich), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                                   | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                        |

Schreiber (`release/v*`, `chore/derived-*` und `chore/bank-ratchet-*` für Baselines) sind ausgenommen; ebenso
ein PR, der nur eine Familie plus deren Begleitdateien ändert (für `generated`: die Generator-Skripte, deren
Tests, die Agent-Skill-Eingaben — `src/shared/constants/agentSkills.ts`, die manuell verfasste `skills/**`
-Dokumentation, `docs/openapi.yaml` — und `changelog.d/**`), z. B. eine Änderung des Hero-Layouts mit dem
dazugehörigen neu generierten SVG oder eine Skill-Korrektur, deren Test die neu generierten `SKILL.md`-Dateien liest. Eine `SKILL.md` mit
einem manuell verfassten `<!-- skill:custom-start -->`-Block gehört nicht zur Familie: Ihr benutzerdefinierter Block bleibt neben einem Feature
bearbeitbar.

Die Bereinigung verwaister Dateien wird ebenfalls nicht nach den Familien beurteilt: Ein PR darf `docs/i18n/<locale>/<doc>` löschen,
wenn die Merge-Basis dieses Spiegel-Dokument enthielt und `<doc>` im Kopf des PRs nicht mehr existiert, und darf
`.i18n-state.json` nur bearbeiten, um solche Dokumente aus `sources` zu entfernen. Die Prüfung führt diese Dateien unter
`orphan-cleanup` auf. Das Löschen des Spiegels eines Dokuments, das weiterhin existiert, bleibt ein Verstoß: Keine andere
Pipeline verfolgt diesen Zustand, und die Spiegel von `llm.txt` und `CHANGELOG.md` haben eigene Schreiber.

**Die Prüfungen je Gate-Modus** (`scripts/check/lib/gateMode.mjs`; Hilfsprogramm
`scripts/check/lib/derivedArtifactScope.mjs`):

| Prüfung                                                                                       | `release` (Push, Zeitplan, Release-PR, lokal)                                  | `pr` (Feature-PR, Queue-Batch)                                                                                                                                                                                                                               |
| --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `check:agent-skills-sync`                                                                     | Jeder Skill muss der Ausgabe des Generators entsprechen                        | Nur die Skills, deren generierter Text (außerhalb des benutzerdefinierten Blocks) oder deren `references/` die PR bearbeitet; andernfalls `SKIP reason=pr-mode`                                                                                              |
| `check:generated-artifacts` (README-SVGs + E2E-Zeitmessungen; benötigt vollständige Historie) | Jedes SVG entspricht seinem Generator; jede Spec hat einen Zeitmessungseintrag | Nur die Artefakte, die die PR bearbeitet; für den Rest `SKIP reason=pr-mode`; keine Diff-Basis → jedes Artefakt wird bewertet (standardmäßig fehlschlagend)                                                                                                  |
| Bytevergleichstests für README-SVGs (`tests/unit/docs/readme-*-svg.test.ts`)                  | Jedes SVG                                                                      | Nur ein SVG, das die PR bearbeitet, wenn die Basis aufgelöst werden kann; der flache PR-Checkout von `test-unit` hat keine Basis, daher überspringt der Test dort mit `SKIP reason=base-unresolved`, und `check:generated-artifacts` übernimmt den Vergleich |
| Vollständigkeit der E2E-Zeitmessungen (`tests/unit/balance-e2e-shards.test.ts`)               | Jede Spec hat einen Eintrag                                                    | Dieselbe Regel wie bei den SVG-Tests (eine neue Spec läuft mit dem Median-Gewicht)                                                                                                                                                                           |
| `check-quality-ratchet.mjs --require-tighten`                                                 | Nicht verbuchte Verbesserung schlägt fehl (außer `_policy`)                    | Verbesserung wird gemeldet, führt aber nie zu einem Fehler; eine Regression schlägt weiterhin fehl                                                                                                                                                           |

Der Release-Modus behält die Bewertungen, Exit-Codes und Meldungen bei, die diese Prüfungen vor der Aufteilung hatten; höchstens eine Zeile wird hinzugefügt, die den aufgelösten Modus nennt (`[agent-skills-sync] mode=release (auto: local run)`).  
Die Tests werden über die Option `{ skip: releaseOnlyUnlessTouched(...) }` von node:test übersprungen, die `check:test-masking` in einem Nur-Bericht-Block auflistet (sie ist weder `.skip(` noch `{ skip: true }` und zählt daher nicht als harter Skip). `check:generated-artifacts` läuft dort, wo die Basis aufgelöst werden kann: im Job `lint` (`fetch-depth: 0`), direkt nach `check:agent-skills-sync`. Lokal zeigt `npm run check:generated-artifacts -- --mode=pr`, was dieser Schritt in einer PR bewertet. Der Abgleich der Provider-Gesamtzahl von `check:docs-counts` („Gesamtzahl der Provider-Referenzen (Dokumentation vs. Live-Module)“) ist Teil des Counts-Gates und folgt den eigenen Modi dieses Gates.

Absichtlich keiner Familie zugeordnet: von Menschen festgelegte Richtliniendateien (`gate-manifest.json`, die Allowlists, `admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`) sowie Obergrenzen, die ein Feature-PR möglicherweise zusammen mit Code bearbeiten muss (`quality-baseline.json`-Metrikeinträge, die Baselines für Typecheck, Dateigröße und Komplexität, `eslint-suppressions.json` — wird durch den Pre-Commit-ESLint-Lauf bereinigt, wenn eine PR einen eingefrorenen Verstoß behebt). `src/i18n/routeNamespaces.generated.json` wird ebenfalls generiert, bleibt aber in Feature-PRs: Die App importiert es zur Laufzeit, daher kann es nicht auf eine Aktualisierung warten.

## Ratchet-Absenkungen übernehmen — die Abwärtsrichtung (#8584)

Das Ratchet ist nur zur Hälfte automatisiert, und zwar zur falschen Hälfte. Das **Anheben** eines Limits ist eine
manuelle JSON-Bearbeitung, die zehn Sekunden dauert und der schnellste Weg ist, einen roten PR wieder freizugeben.
Das **Absenken** erfordert, dass jemand `--update` ausführt und das Ergebnis committet — und bis
der Job `bank-ratchet-shrinks` eingeführt wurde, führte kein Workflow diesen Vorgang aus. Die gemessene Folge
(2026-07-25): 18 eingefrorene Dateien lagen bereits bei oder unter dem Limit von 800 Zeilen für neue Dateien, im schlimmsten
Fall beim 132-Fachen (`src/shared/validation/schemas.ts`, 19 Zeilen bei einem Limit von 2.523); die
Komplexitätsobergrenze stieg über etwa 37 Rebaseline-Hinweise hinweg von `1794 → 2169`, bei genau einer
Absenkung (−1); und „im nächsten Zyklus über `--update` verschärfen“ wurde 31-mal geschrieben und
einmal umgesetzt. Ein Limit, das länger bestehen bleibt als der Code, durch den es begründet wurde, verwandelt
jede abgeschlossene Zerlegung stillschweigend in zusätzlichen Wachstumsspielraum für die Person, die die Datei als Nächstes bearbeitet.

`nightly-release-green.yml` → Job **`bank-ratchet-shrinks`** schließt diesen Regelkreis:

|             |                                                                                                                           |
| ----------- | ------------------------------------------------------------------------------------------------------------------------- |
| Läuft bei   | `schedule` (3×/Tag) + `workflow_dispatch` — bewusst **nicht** bei `push`                                                  |
| Misst       | den höchsten `release/vX.Y.Z`, mit derselben Auflösung und demselben Injection Guard wie `release-green`                  |
| Schreibt    | `check:file-size --update` und `check:complexity-ratchets --update` (beide konstruktionsbedingt ausschließlich absenkend) |
| Verifiziert | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                                  |
| Liefert aus | einen stets aktuellen PR gegen den Release-Branch — per Force-Update aktualisiert, niemals als Spam                       |

Die Übernahme erfolgt gebündelt statt bei jedem Push, da es keine Latenzanforderung gibt (eine innerhalb von
8 Stunden übernommene Absenkung ist ausreichend), während eine Ausführung bei jedem Merge den PR-Branch während
Merge-Kampagnen wiederholt neu erstellen und jedes Mal einen vollständigen ESLint-Durchlauf verursachen würde. Die Erkennung erfolgt weiterhin bei
`push` (`release-green`); nur die Übernahme wird gebündelt.

### Der Sicherheitsprüfer

Der Job schreibt unbeaufsichtigt in die Baselines, daher sorgt `verify-ratchet-bank.mjs` dafür,
dass dies vertretbar ist. Er vergleicht den Baum nach `--update` mit `HEAD` und **bricht den Job ab,
bevor ein Commit existiert** — ohne einen PR zu öffnen —, sofern nicht jede Änderung einer der folgenden Kategorien entspricht:

- ein numerischer `frozen`- / `testFrozen`-Eintrag wurde **abgesenkt** oder **entfernt**
- `complexity-baseline.json` → `count` wurde **abgesenkt**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` wurde **abgesenkt**

Alles andere schlägt fehl: das Anheben einer Zahl, das Hinzufügen eines Eintrags, das Ändern von `cap`/`testCap` oder
das Löschen/Umschreiben eines `_rebaseline_*`-Hinweises (diese Hinweise bilden den Audit-Trail dafür, warum die jeweilige
Obergrenze existiert, und werden innerhalb desselben `frozen`-Objekts wie die Dateieinträge gespeichert).
Ein Bot, der ein Limit anheben könnte, wäre eindeutig schlechter als der Status quo. Regressions-
Guard: `tests/unit/verify-ratchet-bank.test.ts`.

Der Job pusht niemals nach `release/*` — ein Mensch mergt den PR, sodass eine fehlerhafte Messung
nicht ungeprüft übernommen werden kann.

## Richtlinie zur Zulassungsliste

Jedes Gate, das bei bereits bestehenden Verstößen nicht fehlschlagen kann, verwendet eine eingefrorene Zulassungsliste (z. B. `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). Die Richtlinie lautet:

**Beheben Sie die Grundursache. Verwenden Sie die Zulassungsliste nur, wenn der Verstoß bereits besteht und nicht im selben PR behoben werden kann.**

Beim Hinzufügen eines Eintrags zu einer Zulassungsliste:

1. Fügen Sie der Begründung einen Kommentar bei.
2. Verweisen Sie auf das Tracking-Problem (z. B. `// #3498 — Phase 2 feature, not yet implemented`).
3. Entfernen Sie den Eintrag in demselben PR, der den Verstoß behebt — Ein veralteter Eintrag, der einen aktiven Verstoß nicht mehr unterdrückt, ist selbst ein Fehler (6A.3 Stale-Enforcement führt dazu, dass das Gate bei einem verwaisten Zulassungslisteneintrag scheitert, sobald er implementiert ist).

Tun** nicht** Fügen Sie Zulassungslisteneinträge hinzu, um das Bestehen von Tests zu beschleunigen. Ein grünes Tor mit einer wachsenden Zulassungsliste ist ein falsches Qualitätsgefühl.

### Wenn ein Tor an Ihrem PR ausfällt

1. **Lesen Sie die Gate-Ausgabe sorgfältig durch** — sagt Ihnen genau, welche Datei oder welches Symbol gegen die Regel verstoßen hat.
2. **Beheben Sie den Verstoß** — den meisten Gates handelt es sich um deterministische Dateisystemprüfungen, die bestanden werden, sobald der Code korrekt ist.
3. **Wenn der Verstoß bereits vorliegt** (d. h. Sie haben es nicht eingeführt, aber das Tor deckt es jetzt ab): Fügen Sie einen Zulassungslisteneintrag mit einem Begründungskommentar und einem Tracking-Problem hinzu.
4. **Wenn das Tor eine Ratsche ist** (Abdeckung, ESLint Warnungen, Duplizierung, Komplexität): Ihre Änderung hat die Metrik verschlechtert. Beheben Sie das zugrunde liegende Problem oder führen Sie (selten) `npm run quality:ratchet -- --update` aus, wenn die Änderung beabsichtigt ist und die Metrikverschlechterung akzeptabel ist. —, aber dokumentieren Sie den Grund in der PR -Beschreibung.
5. **Beratungstore** (`continue-on-error: true`) sind Informations- — sie blockieren die Zusammenführung nicht, erscheinen aber in der CI Zusammenfassung. Repariere sie trotzdem.

---

## Hinzufügen eines neuen Prüfschritts

1. Erstellen Sie `scripts/check/check-<name>.mjs` (oder `.ts`). Richtlinienprüfschritte beenden sich mit 0/1.
   Ratchet-Prüfschritte schreiben über `collect-metrics.mjs` eine Metrik nach `quality-metrics.json`.
2. Fügen Sie `"check:<name>": "node scripts/check/check-<name>.mjs"` zu `package.json` hinzu.
3. Binden Sie ihn in `.github/workflows/ci.yml` unter dem passenden Job ein
   (Richtlinie → `lint` oder `docs-sync-strict`; Ratchet → `quality-gate`).
4. Falls er eine Positivliste verwendet, wenden Sie `reportStaleEntries()` aus
   `scripts/check/lib/allowlist.mjs` an, damit veraltete Einträge automatisch erkannt werden.
5. Schreiben Sie einen Test in `tests/unit/build/`, der die Erkennungslogik des Prüfschritts abdeckt.
6. Aktualisieren Sie dieses Dokument (fügen Sie der Tabelle des entsprechenden Jobs eine Zeile hinzu).

---

## Agentenwerkzeuge: LSP-in-the-loop (optional)

Zusätzlich zu den CI-Prüfschritten enthält OmniRoute ein **optionales** `agent-lsp`-Grundgerüst
(eine `.mcp.json` auf Projektebene, Phase 7, Aufgabe 15). Erstellen Sie `.mcp.json`,
um Coding-Agenten einen TypeScript-Sprachserver bereitzustellen, sodass sie Symbole /
Diagnosen **vor** dem Schreiben von Code auflösen — eine „Kompilieren vor dem Behaupten“-Ergänzung zu
`typecheck:core`, die Fehler durch „erfundene Symbole“ an der Quelle reduziert. Es wird absichtlich
nicht automatisch geladen (Sie wählen und überprüfen die MCP↔LSP-Brücke); ein fehlerhafter Eintrag protokolliert lediglich einen
Verbindungsfehler und unterbricht niemals Sitzungen.

---

## Rationalisierungs-Backlog (ROI-Überprüfung — Phase 9 Welle 3)

Dieses Inventar wurde am 2026-06-17 gegen `ci.yml` abgeglichen (in der vorherigen Version
fehlten `audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence`). Eine ROI-Überprüfung der abgeglichenen Menge
identifizierte die folgenden Rationalisierungskandidaten. **Die Zusammenführungen sind
mechanische CI-Änderungen; die Umschaltungen/Entfernungen sind Richtlinienentscheidungen,
die dem Betreiber vorbehalten sind.** Nichts davon ist bisher angewendet.

**Oben ebenfalls nicht dokumentiert** (informativ, geringe Aussagekraft): der `docs-lint`-Job
(markdownlint + Vale, der gesamte Job mit `continue-on-error`) und die eigenständigen
Scanner-Workflows `semgrep.yml` / `codeql.yml` / `scorecard.yml`. `semgrepFindings: 0` befindet
sich in `quality-baseline.json`, ist aber nicht mit einem blockierenden Ratchet in `ci.yml`
verbunden — die Metrik ist derzeit verwaist.

### Zusammenführung / Deduplizierung (mechanisch, geringeres Risiko)

Jeder Kandidat wurde am 2026-06-17 anhand des aktiven Gate-Zustands validiert (Vertrauen, aber
Überprüfung); mehrere „offensichtliche“ Zusammenführungen verbargen sich als technische Schulden
und sind **keine** sauberen Drop-ins.

- **`check:docs-sync` läuft zweimal** — eigenständig im `lint`-Job und erneut innerhalb von `check:docs-all` (`docs-sync-strict`) sowie im husky-Pre-Commit-Hook. ✅ **ERLEDIGT** — der eigenständige Aufruf im `lint`-Job wurde entfernt.
- **CVE-Scanning** — ❌ **KEINE saubere Zusammenführung.** `audit:deps` blockiert hohe und kritische Advisories (bei Nicht-PR-Läufen und bei Pull Requests, die ein Dependency-Manifest ändern) sowie unvollständige Audits über alle fünf Lockfiles hinweg. `check:vuln-ratchet` (osv) schlägt bei einer _Regression_ gegenüber der eingecheckten Baseline fehl und weist fehlende Messungen zurück, wenn diese erforderlich sind. Beide beibehalten, um den festgelegten npm-Schweregradschwellenwert, unabhängige Audit-Belege für Pakete und die OSV-Baseline-Prüfung zu erhalten.

### Ausnahmen für Dependency-Advisories

`config/quality/dependency-audit-exceptions.json` enthält die Advisories, die `audit:deps` und
`check:vuln-ratchet` zurückstellen, solange ein Fix nicht eingespielt werden kann (`scripts/lib/dependency-audit-exceptions.mjs`).
Ein Eintrag benennt ein Paket unterhalb einer Version, die abgedeckten GHSA-IDs, die Dev-Eltern,
die es anfordern dürfen, ein `expiresAt`, ein Tracking-Issue und den Grund. Ein Eintrag gilt nur,
solange:

- jede Kopie des Pakets unterhalb des Fixes in dieser Lockfile `dev: true` ist und nur von den aufgeführten Dev-Eltern angefordert wird (ein Produktionspfad lässt das Gate fehlschlagen);
- das Advisory aufgeführt und nicht kritisch ist (ein neues oder kritisches Advisory blockiert weiterhin);
- es nicht abgelaufen ist und die neuesten Releases in `retireWhenLatest` noch nicht von der korrigierten Major-Version abhängen.

Das Hinzufügen oder Verlängern eines Eintrags ist die Entscheidung des Eigentümers. Aktueller Eintrag: `tar` unterhalb von 8.0.0 (#21921).

- **Zykluserkennung** — ✅ **ERLEDIGT** (#15159 G-01/G-02). Der alte Text hier bezeichnete `check:cycles` als das „grüne, kuratierte“ Gate und begründete die Beibehaltung als blockierend damit, dass `check:circular-deps` (dpdm) 91 Zyklen meldete. Dieses Grün war ein **falsch positives Grün**: `check:cycles` durchsuchte 5 Unterverzeichnisse (450 Dateien), erkannte nur statische `import|export … from`-Konstrukte und verwarf jeden `@/`- sowie `@omniroute/open-sse/`-Specifier, sodass die dynamischen Import- und Alias-Zyklen, die das Repository dominierten, nicht erkannt werden konnten. Behoben: Das Gate durchläuft nun `src` + `open-sse` (5023 Dateien), sammelt Specifier aus dem TypeScript-AST (daher zählt `import("…")`, während `typeof import("…")` an einer Typposition nicht zählt) und löst tsconfig-`paths` auf. Es findet **14** Zyklen, nicht 0. Da 14 bereits vorhandene Zyklen nicht in einem Gate-PR behoben werden können, ist `check:cycles` nun ein **Ratchet** (`--ratchet`, Obergrenze `metrics.cycles.value = 14` in `quality-baseline.json`, `direction: down`) — es blockiert jede _Regression_ und die Anzahl kann nur sinken. CI führt `npm run check:cycles:ratchet` aus. Der Abbau erfolgt zusammen mit **A-01**. `check:circular-deps` (dpdm) bleibt als breitere zweite Einschätzung informativ.
- **Komplexität** — ✅ **ERLEDIGT** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): ein einziger ESLint-Durchlauf, Zählung nach ruleId, sodass zyklomatische Komplexität+max-lines und kognitive Baselines unabhängig bleiben; einzelne `check:complexity` / `check:cognitive-complexity` bleiben für lokale `--update`-Läufe erhalten.
- **`/api`-Schutz vor Halluzinationen** — ✅ **ERLEDIGT** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): ein einziges FS-Inventar von `src/app/api`, openapi-routes + docs-symbols melden weiterhin unabhängig; die einzelnen Prüfungen bleiben für lokale Läufe erhalten.
- **`check:node-runtime` läuft in 11 Jobs** — ⚠️ **geringer ROI.** Jeder Lauf erfolgt auf einem separaten Runner und die Prüfung dauert <1 s; die Gesamtersparnis beträgt etwa 10 s, dafür ginge ein kostengünstiger Schutz pro Job verloren. Den Aufwand nicht wert.
- **`typecheck:noimplicit:core` beim CI-Lint** — ✅ **aus dem lint-Job entfernt** (war informativ mit `continue-on-error`); die blockierende Typoberfläche besteht aus `typecheck:core` + `check:type-coverage`. Das lokale Skript bleibt erhalten.

### Umschalten / Entscheidung (Betreiberrichtlinie)

- `check:openapi-security-tiers` (informativ) — ❌ **nicht sauber umschaltbar.** Der Prozess endet mit 0, weist aber darauf hin, dass mehreren `traffic-inspector`-Routen unter `LOCAL_ONLY_API_PREFIXES` die Annotation `x-loopback-only: true` fehlt. Eine Erzwingung setzt voraus, dass diese Annotationen zunächst zu `openapi.yaml` hinzugefügt werden.
- `typecheck:noimplicit:core` (informativ) — wird weitgehend durch den blockierenden `check:type-coverage`-Ratchet abgedeckt. In einen Ratchet umwandeln oder den redundanten zweiten `tsc`-Durchlauf entfernen.
- `test:vitest:ui` (jetzt **blockierend**) — bereits vorhandene Fehler sind in `vitest.config.ts` mit `// #8618`-Tracking-Kommentaren ausdrücklich ausgeschlossen; neue Fehler lassen den Job fehlschlagen.
- `check:secrets` (gitleaks, blockierender Ratchet, eingefroren bei 3 dokumentierten Fehlalarmen) — die 3 Einträge auf die Allowlist setzen, um 0 zu erreichen, oder auf informativ zurückstufen. Überschneidet sich mit dem nativen GitHub-Secret-Scanning + `check:public-creds`.
- `check:pr-evidence` (blockierend, durchsucht den Fließtext des PR-Texts) — hohes Risiko für Fehlalarme; bei einer Entfernung würde die Durchsetzung von Hard Rule #18 geschwächt, daher handelt es sich hierbei um eine echte Richtlinienentscheidung.
- `semgrep` (eigenständig, informativ) — überschneidet sich bei den OWASP-Familien mit CodeQL; die Baseline mit einem Ratchet verbinden oder entfernen.

## Verwandte Dokumentation

- Lieferkette (Herkunft, SBOM, Trivy, Scorecard): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### `check-key-completeness` — Schlüsselsatz-Paritätsgatter

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, Job `i18n-ui-coverage`). Vergleicht den Blattschlüsselsatz jedes `src/i18n/messages/<locale>.json` mit `en.json` und schlägt bei jedem fehlenden oder zusätzlichen Blatt fehl, unabhängig davon, wann der Schlüssel hinzugefügt wurde. `__MISSING__:` Platzhalter gelten als vorhanden (ihr Inhalt ist Sache des Ratio-Gates). Es ist die absolute Ergänzung der beiden diff-based/percentage Gatter: `check-ui-keys-coverage` erzwingt eine Untergrenze von 80 % pro Gebietsschema (43 fehlende Schlüssel von 13.000 ~ lesen immer noch 99,7 %) und `check-new-key-coverage` beurteilt nur die Schlüssel, die ein PR zu `en.json` hinzufügt. Ein Locale-Batch wird aus dem `en.json` des Tages generiert, an dem sein Zweig geschnitten wird, und tagelang übersetzt, während die Basis weiterhin Schlüssel hinzufügt. Der Batch PR fügt selbst keinen Schlüssel hinzu, daher schwiegen beide Geschwister, als Batch 1 (#13044) in neun Lokalisierungen 43 Schlüssel fehlte und Batch 2 (#13660) in acht Lokalisierungen 10 Schlüssel fehlte (15.09.2026). Repariere ein Rot mit `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; ein `extra` Blatt bedeutet, dass die Quelle es gelöscht hat — `sync-ui-keys` es gelöscht hat (`--prune-extra`, die Standardeinstellung). `--warn` berichtet ohne Fehler. `--catalog=cli` führt den gleichen Vergleich über `bin/cli/locales` (`npm run i18n:check-keys:cli`) durch; Beide Schritte leben im Job `i18n-ui-coverage`. Die absolute Prüfung erfolgt nur im Release-Modus: Ein Feature- PR sieht `SKIP reason=pr-mode` und der Fix wird in der Release-Aktualisierung oder einer Übersetzungswelle ausgeführt, niemals in einem Feature- PR; Bei einem PR, der Gebietsschemakataloge ändert, wird stattdessen jeder von ihnen anhand der Zusammenführungsbasis beurteilt (siehe „Zwei Modi“ unter Job `i18n-ui-coverage`).

#### `check-new-key-coverage` — neuer Schlüssel i18n Gate

Geschwister von `check-ui-value-drift`. Das fängt einen englischen Wert ein, der war** umgeschrieben** während seine Übersetzungen zurückgelassen wurden; Dieser fängt einen englischen Schlüssel ein** hinzugefügt** während einige Orte es nie erhalten haben.

`check-ui-keys-coverage` kann diese Klasse nicht sehen: Sie erzwingt eine prozentuale Untergrenze pro Gebietsschema, und elf fehlende Schlüssel von ~ 13.000 belassen die Abdeckung bei 99,9 %. Ein Prozentsatz pro Sprache kann nicht ausdrücken, dass „diese Funktion unübersetzt ausgeliefert wurde“, — eine ganze Funktion kann in einem neuen Gebietsschema ohne Text landen und die Zahl nie verschieben.

Der Vorfall, den es kodiert: Phase 3 des Orchestration Canvas übersetzte seine elf Schlüssel in die 42 zu diesem Zeitpunkt existierenden Gebietsschemas. Stunden später brachte die EU-Sprachgruppe (#13044) das Repo auf 51 Standorte, und die neun Neuankömmlinge (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) erhielten sie nie. `deepMergeFallback` ersetzt einen fehlenden Schlüssel durch Englisch, daher war der Fehlermodus unübersetztes UI statt leeres UI — real und konstruktionsbedingt still.

Wie sein Geschwister ist es** diff-bewusst** Dabei wird Englisch an der Zusammenführungsbasis mit dem Arbeitsbaum verglichen, sodass bereits vorhandene Lücken eingefroren bleiben und das Gate keine Migration zum Einschalten benötigt.

**Ein `__MISSING__:<english>` Marker erfüllt dies nicht (seit 17.09.2026).** Früher war es die dokumentierte Verzögerung — bei der die Laufzeit auf korrektes englisches — zurückgreift, bis acht Feature PRs am 16.09.2026 61 Schlüssel hinzufügten und die Markierung in alle 65 Gebietsschemas einprägten, anstatt zu übersetzen: Dieses Gate akzeptierte alle, nichts blockierte das PRs, und das blockierende Real-Translation-Ratio-Gate schlug dann bei der Veröffentlichungsspitze für alle fehl (pt-BR 3,2 % > 2,5 % + 0,5). Eine Markierung wird nun als fehlende Übersetzung gewertet. Release-Modus erst seit dem 13.11.2026: Ein Feature PR sieht `SKIP reason=pr-mode`, und beim Release PR (`BASE_REF=origin/main`) beurteilt das Gate jeden Schlüssel, den der Zyklus hinzugefügt hat. Beheben Sie ein Rot in der Release-Aktualisierung oder eine Übersetzungswelle mit `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40` oder allen Gebietsschemas parallel mit `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, tached-safe, weigert sich, ohne die `OMNIROUTE_TRANSLATION_*` Umgebung zu starten). Ein Schlüssel, der englisch bleiben muss (ein angehefteter product/engine/flag Name), gehört in `scripts/i18n/untranslatable-keys.json` und niemals hinter eine Markierung. `vi` verbietet Marker komplett (`tests/unit/i18n-vi-completeness.test.ts`).

#### `check-vitest-exclusions` — geparktes Testtor

Eine Datei in der `exclude` Liste von `vitest.config.ts` ist ein Test, der nicht ausgeführt wird, und sieht für denjenigen, der den Baum liest, wie eine Abdeckung aus. Hinter dem Kommentar `// #8618 — pre-existing failure; remove this exclusion when fixed` haben sich 62 Dateien angesammelt. Die Ausgabe #8618 wurde am 11.08.2026 geschlossen, während die von ihr verfolgte Liste von 45 Einträgen auf 62 anwuchs, wobei jeder neue Eintrag einen Kommentar erbte, der auf eine tote Ausgabe verwies. Als die Liste schließlich Datei für Datei vermessen wurde (#13204),** 51 der 62 wurden ohne Quelländerung an den aktuellen Baum übergeben** .

Das Gate erfordert, dass jeder Ausschluss, der sich in eine echte Datei auflöst, (a) ein Tracking-Problem benennt und (b) mit seinem gemessenen Status in `config/quality/vitest-exclusions.json` erscheint. Das Hinzufügen eines solchen Ausschlusses ist also ein überprüfbarer Unterschied in einer dedizierten Datei und nicht eine weitere Zeile in einem Array mit 60 Einträgen. Die ausgeschlossenen Tests — werden absichtlich nicht erneut ausgeführt, was ~ 10 Minuten kostet und zu einem periodischen Job gehört; Die Bestandsaufzeichnungen zeigen, wann jeweils das letzte Mal gemessen wurde.

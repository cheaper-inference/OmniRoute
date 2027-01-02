# Account-Ban / Banned-Keyword Detection (Deutsch)

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇸🇦 [ar](../../../ar/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇨🇿 [cs](../../../cs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇫🇷 [fr](../../../fr/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇳🇬 [ha](../../../ha/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇦🇲 [hy](../../../hy/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇭 [phi](../../../phi/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

OmniRoute durchsucht Upstream-Fehlerantworten nach Signalen, die auf einen Anbieter hinweisen** Das Konto ist dauerhaft tot** (gesperrt/deaktiviert/ToS-gesperrt) und verschiebt diese Verbindung bei Übereinstimmung in eine** Terminal- `banned`-Status** Daher wird es nicht mehr für Anfragen ausgewählt. Das ist es, was die** Einstellungen → Resilienz → Gesperrte Schlüsselwörter** Die Einstellungskarte konfiguriert („Zusätzliche Schlüsselwörter, die die Erkennung einer dauerhaften Kontosperrung auslösen. Integrierte Schlüsselwörter gelten immer.“).

Auf dieser Seite werden die integrierte Liste, der Erkennungsablauf, sein Umfang, das sichere Hinzufügen benutzerdefinierter Schlüsselwörter und das Wiederherstellen einer markierten Verbindung dokumentiert. Der Endzustand selbst ist Teil des Resilienzmodells — siehe [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) („Terminalzustände“).

**Quelle der Wahrheit:** `open-sse/services/accountFallback.ts` (`ACCOUNT_DEACTIVATED_SIGNALS`, `getMergedBannedSignals()`, `isAccountDeactivated()`) plus `open-sse/services/errorClassifier.ts` für die nicht-terminale Verifizierungsklasse (`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) und für den 403-Zweig, der sie nutzt.

## Integrierte Schlüsselwörter

Diese 7 Teilzeichenfolgen gelten immer (ohne Berücksichtigung der Groß-/Kleinschreibung), unabhängig von einer benutzerdefinierten Liste:

```
account_deactivated
account has been deactivated
account has been disabled
your account has been suspended
this account is deactivated
this service has been disabled in this account for violation    (Antigravity)
this service has been disabled in this account                  (Antigravity)
```

> Diese Liste wird weiterentwickelt, wenn die Anbieter ihre Verbotsformulierung ändern. Die maßgebliche Kopie ist `ACCOUNT_DEACTIVATED_SIGNALS` in `open-sse/services/accountFallback.ts`; Behandeln Sie den obigen Block als Momentaufnahme.

### Kein Verbot: Vom Bediener umsetzbare Verifizierungsaufforderungen

`verify your account to continue`** Früher war es** in der Liste oben. Es ist kein Verbotssignal und befindet sich jetzt in `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS`, das als wiederherstellbares `PROJECT_ROUTE_ERROR` klassifiziert wird, anstatt die Verbindung zu beenden.

Google Cloud Code / Antigravity gibt es als `403 VALIDATION_REQUIRED` zurück. Es ist** vorübergehend und Brände auf gesunden, vollkontingentierten Konten** — hat bei einer Live-Bereitstellung gemessen (25.09.2026, `proxy_logs`): Eine Antigravity -Verbindung gab 33 dieser 403 innerhalb von 10 Minuten zurück und blieb `active`, während eine Geschwisterverbindung, die 100 % ihres Kontingents in allen 17 Fenstern hielt, dauerhaft von a gesperrt wurde** einzel** eins. Der einzige Unterschied bestand darin, welcher Versuch gerade zugestellt wurde.

Die Unterscheidung ist wichtig, da eine Endübereinstimmung `permanent: true` ist (1 Jahr Abklingzeit, nie automatische Wiederherstellung), während der Bediener eine Bestätigungsaufforderung in einem Browser löscht. Durch die Beibehaltung des Satzes in der Verbotsliste war auch der wiederherstellbare Cloud-Code-403-Zweig in `classifyProviderError` für diesen Wortlaut nicht erreichbar, da `accountDeactivated` zuerst — ausgewertet wird, sodass die für Gemini Code Assist in [#868](https://github.com/cheaper-inference/OmniRoute/pull/868) und [#6452](https://github.com/cheaper-inference/OmniRoute/pull/6452) hinzugefügte Projektroutenwiederherstellung nie ausgeführt werden konnte.

Drei benachbarte,** separate** Signaltabellen sind _nicht_ Teil der Erkennung gesperrter Schlüsselwörter:

- `CREDITS_EXHAUSTED_SIGNALS` — billing/quota erschöpft (`insufficient_quota`, `credit_balance_too_low`, `payment required`, …) → Terminal `credits_exhausted`.
- `OAUTH_INVALID_TOKEN_SIGNALS` —** nicht terminal** ; Eine Token-Aktualisierung kann wiederhergestellt werden.
- `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` —** nicht terminal** ; Der Betreiber muss das Konto vorab erneut verifizieren. Lebt in `open-sse/services/errorClassifier.ts` (die anderen beiden leben in `accountFallback.ts`). Siehe Abschnitt oben.

Hinweis: gängige vorübergehende Ausdrücke wie**`rate limit`** / `429` werden vom Rate-Limit-/Connection-Cooldown-Pfad behandelt und sind** nicht** Verbotssignale.

## Erkennungsfluss

```
upstream error response
  → body stringified + lowercased
  → isAccountDeactivated(body):
      a custom keyword anywhere in the body   [substring match]
      or a built-in keyword outside quotes, in a body that is not an HTML page
  → match?
      → connection testStatus = "banned"      (permanent — 1-year cooldown, never auto-recovers)
      → if setting `autoDisableBannedAccounts` is on and `autoDisableBannedScope`
        includes this connection (`all`, or `subscription` for OAuth/cookie/session)
        → also isActive = false. Prepaid API keys stay active when scope is
        `subscription`.
      → connection is skipped during account selection (combo QUOTA_BLOCKING statuses)
```

- Das Spiel ist ein** Teilzeichenfolge ohne Berücksichtigung der Groß- und Kleinschreibung** Suchen Sie nach der Antwort** Körper** (`isAccountDeactivated`, `accountFallback.ts`).
- A** eingebaut** Stichwort zählt nur in den eigenen Worten des Anbieters. Eine HTML-Seite stammt von einem Proxy oder einem CDN vor dem Anbieter, es handelt sich also nicht um ein Urteil. Ein Schlüsselwort, bei dem der Fehler nur zwischen Anführungszeichen wiederholt wird (`Unknown value: '...'`), ist ebenfalls keins.** Brauch** Schlüsselwörter haben keine Ausnahme.
- Die permanente `banned`-Terminalisierung feuert bei jedem HTTP-Status auf einen verbotenen Signalkörper** außer 408, 429 und 5xx** (Ein vorübergehender Status, der nur eine Verbotsphrase zitiert, ist kein Verbot), über `markAccountUnavailable` → `checkFallbackError`. Je schmaler**`deactivated`** Die Beschriftung wird durch den Inline- `chatCore.ts` Pfad geschrieben**HTTP 401 / 403** (klassifiziert über `classifyProviderError` → `ACCOUNT_DEACTIVATED`), wenn die Verbindung keine freien API-Tasten hat und die obige Einstellung sie ausschaltet. Bei deaktivierter Einstellung oder außerhalb seines Gültigkeitsbereichs schreibt dieser Pfad `banned` und lässt `isActive` unverändert. Beachten Sie, dass der `markAccountUnavailable()` Pfad einen _anderen_ Terminalstatus — schreibt**`expired`** — für dasselbe `ACCOUNT_DEACTIVATED`-Signal (über `resolveTerminalConnectionStatus`), sodass derselbe Ban entweder als `deactivated` oder `expired` angezeigt werden kann, je nachdem, welcher Pfad die Antwort verarbeitet hat. (Der ältere Codekommentar sagt „wenn ein 401-Körper diese Zeichenfolgen enthält“ —, was das aktuelle Verhalten unterschätzt.)
- Eine `banned`-Verbindung wird überall dort von der Auswahl ausgeschlossen, wo Terminalstatus gefiltert werden (`isTerminalConnectionStatus`, Combo `QUOTA_BLOCKING_CONNECTION_STATUSES`).

## Scope — welche Anbieter gescannt werden

**Alle Anbieter.** In der generischen Fehlerbehandlungspipeline wird überprüft, ob jede fehlgeschlagene Upstream-Anfrage über — fließt** nicht** auf OAuth/subscription Schaber beschränkt. Der resultierende Endzustand ist pro** Verbindung** , nicht pro Anbieter.

Allerdings sind die integrierten _Strings_ auf subscription/OAuth-Anbieter mit echtem Ban-Risiko ausgerichtet (ChatGPT Web Codex, Claude Web, Codex, Muse Spark, Antigravity). Ein API-Schlüsselanbieter löst den Detektor nur aus, wenn sein Fehlertext buchstäblich einen der Teilstrings enthält.

`autoDisableBannedScope` (`all` | `subscription`, Standard `all`) steuert, ob eine Übereinstimmung auch `isActive=false` umdreht. `subscription` steht für Sitzplätze im Login-Stil (kostenpflichtige Abonnements und kostenlose Konten, einschließlich Web-Cookie-Sitzungen). Es zeichnet weiterhin `testStatus=banned` für Prepaid- API-Schlüssel auf, belässt sie jedoch im Routing-Pool. Das dauerhafte Design ist eine Überschreibung pro Anbieter und pro Konto; Die globale Aufzählung ist der erste Schnitt.

Wenn `autoDisableBannedAccounts` deaktiviert ist (Standardeinstellung) oder sich außerhalb des Bereichs befindet, behält ein abgelehntes Konto `isActive=true` bei. Es erhält immer noch kein Datenverkehr, da allein der `banned`-Status es von der Auswahl ausschließt und der regelmäßige Test der Berechtigungsnachweise ihn überspringt: Ein bestandener Berechtigungstest beweist nicht, dass der Upstream die Ablehnung aufgehoben hat. Die Hintergrundjobs, die den Upstream selbst aufrufen (Modellsynchronisierung, Modellzustandsprüfung, Kontingent-Pings und Wakeups, Zurücksetzen von Credits, tägliches Einchecken), überspringen ebenfalls ein `banned` Konto. Eine Token-Aktualisierung, ein fehlgeschlagener Verbindungstest oder eine neue Abklingzeit ersetzen nicht den `banned` Status eines Kontos, das aktiv blieb.

## Benutzerdefinierte gesperrte Schlüsselwörter

Fügen Sie Schlüsselwörter hinzu oder entfernen Sie sie** Einstellungen → Resilienz → Gesperrte Schlüsselwörter** (wird über `PATCH /api/settings` als globale `customBannedSignals` Einstellung beibehalten). Sie sind** hinzugefügt** Die integrierte Liste — ersetzt niemals — und lädt beim Speichern (und beim Start) über `setCustomBannedSignals()` im laufenden Betrieb neu. Jedes Schlüsselwort ist auf 200 Zeichen begrenzt; Es gibt keine Begrenzung der Array-Länge.

**⚠ Falsch-positives Risiko — Wählen Sie bestimmte Ausdrücke.** Bei der Erkennung handelt es sich um eine rohe Teilzeichenfolgenübereinstimmung mit dem gesamten Antworttext, und eine Übereinstimmung ist dies** dauerhaft** (1 Jahr Abklingzeit, manuelle Wiederherstellung). Ein breites Schlüsselwort kann eine vollkommen gesunde Verbindung verhindern:

- **Schlecht:** `quota`, `limit`, `error`, `denied` — treten in vielen vorübergehenden Fehlern auf.
- **Gut:** vollständige Verbotssätze, z. B. `your account has been suspended for`, `account permanently banned`, `violation of our terms`.

Bevorzugen Sie den längsten eindeutigen Satz, den der Anbieter bei einem echten Verbot zurückgibt. Schauen Sie sich im Zweifelsfall zunächst die `lastError` der Verbindung an und fügen Sie dann den genauen Wortlaut hinzu.

## Wiederherstellen einer markierten Verbindung

Terminal- `banned` / `deactivated` Zustände** nie automatisch wiederherstellen** (Sie sind von der proaktiven Wiederherstellung ausgeschlossen — erholt sich nur von selbst `unavailable` Abklingzeiten.) Ein Bediener muss sie explizit löschen:

1. **Testen Sie die Verbindung erneut** — das Armaturenbrett** Prüfen** Aktion (`POST /api/providers/{id}/test`); Bei einer erfolgreichen Prüfung wird `testStatus` auf `active` zurückgesetzt und die Fehlerfelder gelöscht.
2. **Anmeldeinformationen erneut authentifizieren/bearbeiten** — für OAuth Anbieter, melden Sie sich erneut an; Speichern Sie für API-Schlüsselanbieter einen neuen Schlüssel. Anbieter create/import Routen festgelegt `isActive = true`. Durch eine Token-Aktualisierung allein wird ein Konto, das noch aktiv war, nicht gelöscht.
3. **Aktivieren Sie die Verbindung erneut** Wenn — die automatische Deaktivierung `isActive = false` (Bereich `all` oder `subscription` für eine OAuth/cookie/session-Verbindung) aktiviert, schalten Sie es nach der Korrektur des Kontos wieder ein. Wenn das Konto aktiviert war, schalten Sie es aus und wieder ein. In beiden Fällen kann der Status beim nächsten regelmäßigen Anmeldeinformationstest gelöscht werden, außer bei Kimi-Coding-Konten, deren Ablehnungen durch keinen Verbindungstest gelöscht werden.

Es gibt keine separate Schaltfläche zum Löschen der Ban-Flagge. — Wiederherstellung erfolgt erneut testen, erneut authentifizieren oder erneut aktivieren, was der allgemeinen Terminalstatusregel in [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) entspricht.

## Isolierung von Prüfungen (Modell-Test-all)

Ein **prüfungsbedingter Fehler** (Modell-Test-all-/Integritätsprüfungs-Dispatches,
die innerhalb von `runAsProbe` ausgeführt werden) entfernt niemals eine Verbindung
aus dem Pool (#9817): Er wird **zur Nachvollziehbarkeit aufgezeichnet**
(`last_error`, `last_error_type`, `error_code`, `last_error_at`), überspringt jedoch
**jede** Routing-Änderung — Abkühlzeiten, Endstatus (`banned` / `deactivated` /
`credits_exhausted`), modellspezifische Sperren, den Anbieter-Circuit-Breaker,
den 5-Minuten-Kontingentcache, die OAuth-Token-Aktualisierung und die automatische
Deaktivierung. Nur ein Fehler im realen Anfragepfad führt zur Deaktivierung.
Der aufgezeichnete Fehler sorgt dafür, dass ein markiertes Konto im Dashboard
sichtbar ist, während es weiterhin Anfragen verarbeitet.

Der zentrale Entscheidungspunkt ist `shouldIsolateProbeFailures()`
(`src/shared/utils/probeOrigin.ts`), der von **jeder** Stelle abgefragt wird,
die den Routing-Zustand aufgrund eines prüfungsbedingten Fehlers ändern könnte:

- `markAccountUnavailable` (`auth.ts`) — nur Aufzeichnung (`lastError` als Rohtext,
  `lastErrorType`, `errorCode`, `lastErrorAt`; bewusst **kein**
  `backoffLevel`, da dies den automatischen Abbau bei der Auswahl auslösen und
  den Eintrag löschen würde)
- `maybeAutoDisableBannedAccount` — keine automatische Deaktivierung
- `chatCore` — FORBIDDEN, ACCOUNT_DEACTIVATED, QUOTA_EXHAUSTED (nur Aufzeichnung,
  kein Endstatus `credits_exhausted`), GEO_BLOCKED (kein 24-stündiger Ausschluss),
  MODEL_NOT_FOUND (kein `lockModel`), das Codex-429-Failover mit Kontorotation
  (kein `markCodexScopeRateLimited`, kein persistiertes `rate_limited_until`, keine
  Aufhebung der Sitzungsaffinität), `persistCodexQuotaState` (kein Schreiben des
  Kontingentstatus, keine Cache-Invalidierung), `recordKeyHealthStatus`
  (Schlüsselstatus-Rotator bleibt unverändert)
- OAuth-Aktualisierung — sowohl die proaktive Aktualisierung in der Executor-Basisklasse
  (`base.ts` `execute()`, es wird keine Rotation des Aktualisierungstokens verbraucht)
  als auch der reaktive 401/403-Pfad in `chatCore` (keine `expired`-Deaktivierung)
- `chat.ts` — Anbieter-Circuit-Breaker und der 5-Minuten-Kontingentcache
  (`markAccountExhaustedFrom429`) werden niemals beeinträchtigt

Der aufgezeichnete Fehler sorgt dafür, dass ein markiertes Konto im Dashboard
sichtbar ist, während es weiterhin Anfragen verarbeitet. Hinweis: Der Prüfungseintrag
speichert den **rohen** (nicht gekürzten) Fehlertext, anders als die Kürzung
`slice(0,100)` im realen Pfad.

Administratoren, die Test-all als Wartungswerkzeug verwenden, können das bisherige
Verhalten (die Prüfung zählt als reale Generierung) auf eine der folgenden Arten
wiederherstellen:

- über die Einstellung `probeCanDisable` (`POST /api/settings` mit
  `{"probeCanDisable": true}` oder durch direkte Bearbeitung der `key_value`-Datenbank), oder
- über das Feature-Flag **`PROBE_CAN_DISABLE=true`** (Umgebungs- oder
  Datenbanküberschreibung; hat Vorrang vor der Einstellung).

Ausfallsicherheit: Falls die Abfrage des Flags oder der Einstellungen einen Fehler
auslöst, bleibt die Isolierung AKTIV.

## Quelldateien

| Bereich                                                    | Datei                                                                                                         |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Signaltabellen + Abgleich                                  | `open-sse/services/accountFallback.ts`                                                                        |
| Finalisierung / Persistierung                              | `src/sse/services/auth.ts` (`markAccountUnavailable`, `resolveTerminalConnectionStatus`, `clearAccountError`) |
| Geltungsbereich der automatischen Deaktivierung            | `src/shared/utils/autoDisableBanned.ts`, `src/sse/services/autoDisableBannedAccount.ts`                       |
| Inline-Klassifizierung                                     | `open-sse/handlers/chatCore.ts`, `open-sse/services/errorClassifier.ts`                                       |
| Ausschluss von der Wiederherstellung bei terminalem Status | `src/lib/quota/connectionRecovery.ts`                                                                         |
| Laden benutzerdefinierter Schlüsselwörter zur Laufzeit     | `src/lib/config/runtimeSettings.ts` (`setCustomBannedSignals`)                                                |
| Einstellungsoberfläche                                     | `src/app/(dashboard)/dashboard/settings/components/SecurityTab.tsx`                                           |

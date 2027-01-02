# Compliance & Audit (Deutsch)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **Quelle der Wahrheit:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute zeichnet Verwaltungsaktionen, Authentifizierungsereignisse, Änderungen im Lebenszyklus von Anbieteranmeldeinformationen und Aufrufe MCP Tools in SQLite-gestützten Prüftabellen auf. Auf dieser Seite erfahren Sie, was protokolliert wird, wo es gespeichert wird, wie lange es aufbewahrt wird, wie sich API Schlüssel abmelden können und wie die Daten abgefragt werden.

Die Implementierung befindet sich in `src/lib/compliance/index.ts` (T-43 — „Compliance Controls“) und `src/lib/compliance/providerAudit.ts`. Audit-Schreibvorgänge lösen nie aus: Bei jedem Fehler wird der Aufruf stillschweigend verschluckt, sodass die Audit-Protokollierung den Hauptanforderungsfluss nicht unterbrechen kann.

## Was protokolliert wird

### Administrative Audit-Ereignisse (`audit_log`)

Jeder Aufruf von `logAuditEvent({ action, actor, target, details, ... })` erzeugt eine Zeile. Aktionszeichenfolgen folgen einem `domain.verb` (oder `domain.verb.outcome`)-Muster. Zu den bestätigten In-Tree-Aktionstypen gehören:

| Aktion                               | Quelle                                                              |
| ------------------------------------ | ------------------------------------------------------------------- |
| `auth.login.success`                 | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.failed`                  | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.locked`                  | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.error`                   | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.misconfigured`           | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.setup_required`          | `src/app/api/auth/login/route.ts`                                   |
| `auth.logout.success`                | `src/app/api/auth/logout/route.ts`                                  |
| `auth.oidc.session_ended`            | `src/lib/auth/oidcSessionRevalidation.ts`, `src/lib/db/settings.ts` |
| `provider.credentials.created`       | `src/app/api/providers/route.ts`                                    |
| `provider.credentials.updated`       | `src/app/api/providers/[id]/route.ts`                               |
| `provider.credentials.revoked`       | `src/app/api/providers/[id]/route.ts`                               |
| `provider.credentials.batch_revoked` | `src/app/api/providers/route.ts`                                    |
| `sync.token.created`                 | `src/app/api/sync/tokens/route.ts`                                  |
| `sync.token.revoked`                 | `src/app/api/sync/tokens/[id]/route.ts`                             |
| `compliance.cleanup`                 | `src/lib/compliance/index.ts`                                       |
| `api_key.auth.touch`                 | `src/server/authz/policies/clientApi.ts`                            |

Jeder Eintrag erfasst `action`, `actor` (standardmäßig `"system"`), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id` und `timestamp`. Sensible Schlüssel (`apiKey`, `accessToken`, `refreshToken`, `password`, alles, was `*token`/`*secret`/`*apikey` übereinstimmt usw.) werden rekursiv in `"[redacted]"` umgeschrieben, bevor die Zeile geschrieben wird.

`api_key.auth.touch`-Zeilen zeichnen erfolgreiche API-Schlüssel-Metadaten und Discovery-Lesevorgänge (GET/HEAD) auf, die nie das Anforderungsprotokoll erreichen: Welcher Schlüssel, wann und der normalisierte Pfad, zusammengeführt und auf 1.000 Zeilen begrenzt. Schlüssel mit `noLog` und dem Umgebungsschlüssel werden übersprungen. Die IP Adresse und der Benutzeragent des Anrufers werden nur hinzugefügt, wenn das `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED`-Feature-Flag aktiviert ist (standardmäßig deaktiviert).

### MCP Tool-Aufrufe (`mcp_tool_audit`)

Jeder Aufruf MCP-Tools schreibt eine Zeile durch `open-sse/mcp-server/audit.ts`. Schema (von `src/lib/db/migrations/002_mcp_a2a_tables.sql`):

| Spalte           | Notizen                                         |
| ---------------- | ----------------------------------------------- |
| `id`             | Autoinkrement                                   |
| `tool_name`      | MCP Tool-ID                                     |
| `input_hash`     | sha256 der Eingabe (keine Nutzlast gespeichert) |
| `output_summary` | kurze, verkürzte Zusammenfassung                |
| `duration_ms`    | Wandzeit                                        |
| `api_key_id`     | Anrufer (nullbar)                               |
| `success`        | `1` / `0`                                       |
| `error_code`     | Terminal-Fehlercode bei Fehler                  |
| `created_at`     | ISO-Zeitstempel                                 |

### Anfrage-/Nutzungsprotokolle

Hierbei handelt es sich um betriebliche Telemetriedaten (keine reine Administratorprüfung), die jedoch dieselbe Aufbewahrungspipeline verwenden:

- Rollup der `usage_history` —-Nutzung pro Anfrage
- `call_logs` — vollständiges Pro-Anfrage-Protokoll (vorbehaltlich der Zeilenbeschränkung, siehe unten)
- `proxy_logs` — Proxy-Verkehrsprotokoll (vorbehaltlich der Zeilenbeschränkung)
- Detailliertes Anforderungsprotokoll `request_detail_logs` — Legacy (immer noch bereinigt, falls vorhanden)

## Speicherschema

`audit_log` wird bei der ersten Verwendung von `ensureAuditLogSchema()` bedarfsgesteuert erstellt:

```sql
CREATE TABLE IF NOT EXISTS audit_log (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  timestamp     TEXT NOT NULL DEFAULT (datetime('now')),
  action        TEXT NOT NULL,
  actor         TEXT NOT NULL DEFAULT 'system',
  target        TEXT,
  details       TEXT,
  ip_address    TEXT,
  resource_type TEXT,
  status        TEXT,
  request_id    TEXT,
  metadata      TEXT
);
```

Indizes werden für `timestamp`, `action`, `actor`, `resource_type`, `status` und `request_id` erstellt. Fehlende Spalten in älteren Datenbanken werden bei Bedarf über `ALTER TABLE` hinzugefügt.

## Aufbewahrung und Bereinigung

Die Umgebungskontrollen für die Protokollaufbewahrung und Zeilenlimits sind:

| Umgebungsvar                | Standard | Gilt für                                         |
| --------------------------- | -------- | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`      | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`      | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000` | Reihenkappenverkleidung für `call_logs`          |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000` | Reihenkappenverkleidung für `proxy_logs`         |

Beim Start und bei der geplanten Bereinigung des Nutzungsverlaufs wird `retention.usageHistory` verwendet, das je nach Bedarf erweitert wird, um aktive Nutzungsbeschränkungsfenster abzudecken. Wenn der Startup-Pass diese Richtlinie nicht lesen kann, wird das Löschen des Nutzungsverlaufs übersprungen.

`cleanupExpiredLogs()` führt den Retention Pass aus. Es wird nach dem Serverstart von `src/instrumentation-node.ts` ohne Warten geplant, sodass der Start nicht darauf wartet, dass ein großer abgelaufener `usage_history` Rückstand zusammengerollt und gelöscht wird. Der Durchlauf läuft einen UTC Tag pro Anweisung im Hintergrund und gibt zwischen den Tagen nach (das Rollup und Löschen jedes Tages wird weiterhin synchron auf SQLite ausgeführt), und der geplante Aufbewahrungsdurchlauf wird dahinter serialisiert, anstatt sich zu überlappen. Bei jedem Lauf wird ein `compliance.cleanup` Überwachungsereignis mit den Löschzahlen pro Tabelle protokolliert, und der Nutzungsverlaufsdurchlauf protokolliert eine Fortschrittszeile pro gelöschtem Tag. Das Trimmen des Proxy-Protokolls erfolgt stapelweise (`BATCH_SIZE = 5000`), um lange Schreibsperren zu vermeiden. Abgelaufene `call_logs` Zeilen und Zeilen über der `call_logs` Obergrenze werden jeweils 500 Mal gelöscht. Nach jedem dieser Stapel geht der Durchgang in die Ereignisschleife über, sodass zwischendurch Anfragen bedient werden.

Die manuelle Bereinigung des Anforderungsverlaufs erfolgt unabhängig von der Aufbewahrung. Die Seite „Anforderungsprotokolle“ ruft `POST /api/settings/purge-request-history` auf, wodurch `call_logs`, Legacy `request_detail_logs` und lokale Anforderungsartefakte unter `${DATA_DIR}/call_logs/` gelöscht werden.

Standardwerte werden in `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`) definiert.

## `noLog` -Opt-Out (pro API -Schlüssel)

API -Schlüssel können gekennzeichnet werden, sodass ihr Downstream-Anrufverkehr nicht protokolliert wird. Das Flag befindet sich in der `api_keys` Tabelle (`no_log INTEGER DEFAULT 0`) und wird in einen In-Memory-Satz für Hot-Path-Lookups gespiegelt.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

Helfer (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — schaltet den In-Memory-Eintrag um
- `isNoLog(apiKeyId)` — überprüfte den Anforderungspfad; greift auf einen 30 s lang zwischengespeicherten Lesevorgang von `api_keys.no_log` zurück
- `NO_LOG_API_KEY_IDS` (env, durch Kommas getrennt) — wird beim Booten vorab in den In-Memory-Satz geladen; nützlich, wenn Sie die Spalte nicht direkt umschalten können

Administrative Prüfereignisse (Anmeldung, Anbieteränderungen, MCP Tool-Aufrufe usw.) sind** nicht** Von `noLog` — betroffen ist nur die Protokollierung des Datenverkehrs pro Anfrage deaktiviert.

### Opt-out pro Anfrage (`x-omniroute-no-log`)

Ein Client kann eine einzelne Inferenzanforderung aus der Nutzlastpersistenz ausschließen, ohne einen dedizierten Schlüssel zu erstellen. Senden Sie `x-omniroute-no-log: true` auf die Anfrage (`1` und `yes` werden ebenfalls akzeptiert, Groß- und Kleinschreibung wird nicht beachtet). Es gilt für jede Chat-Familienroute, die über den Chat-Handler verläuft: Chat-Abschlüsse, Antworten, Nachrichten, Abschlüsse und den Gemini-kompatiblen Pfad. Die Anrufprotokollzeile wird weiterhin mit Zeitstempel, Modell, Anbieter, Status, Dauer und Tokenanzahl geschrieben, aber `request_body`, `response_body`, Anforderungszusammenfassungen und Pipeline-Artefakte werden weggelassen.

Der Header ist ORed mit dem Schlüsselflag: Ein No-Log-Schlüssel bleibt unabhängig vom Header No-Log, und der Header kann die Protokollierung für einen No-Log-Schlüssel nicht erneut aktivieren. Der Header wird entfernt, bevor die Anfrage stromaufwärts weitergeleitet wird.

Dieser Header tut es** nicht** Deaktivieren Sie die Speicherextraktion oder den semantischen Cache. Senden Sie `x-omniroute-no-memory: true` und `x-omniroute-no-cache: true` daneben, wenn die Anforderung den Inhalt auch in diesen Subsystemen nicht beibehalten darf.

## REST API

| Endpunkt                    | Verfahren | Beschreibung                                | Auth        |
| --------------------------- | --------- | ------------------------------------------- | ----------- |
| `/api/compliance/audit-log` | `GET`     | Paginierte Admin-Audit-Einträge mit Filtern | Management  |
| `/api/mcp/audit`            | `GET`     | Paginierte MCP Tool-Audit-Einträge          | (offen-sse) |
| `/api/mcp/audit/stats`      | `GET`     | Aggregierte MCP-Auditstatistiken            | (offen-sse) |

Heute wird kein CSV-Export-Endpunkt ausgeliefert. —-Export über das Dashboard oder direkte Abfrage der SQLite Datenbank.

### `/api/compliance/audit-log` wird abgefragt

Unterstützte Abfrageparameter (alle optional, alle verwenden `LIKE %value%` Matching für Textfilter):

- `action`, `actor`, `target`, `resourceType` (oder `resource_type`), `status`, `requestId` (oder `request_id`)
- `from` / `since`, `to` / `until` — ISO Zeitstempel oder nur ein Datum (`YYYY-MM-DD`). Ein Datum allein beginnt um Mitternacht UTC in `from` / `since` und umfasst den ganzen Tag, in UTC, in `to` / `until`
- `limit` (Standard `50`, min. `1`, max. `500`)
- `offset` (Standard `0`, max. `10_000`)

Die Antwort ist ein JSON Array. Paginierungsmetadaten werden in den Headern zurückgegeben: `x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## Dashboard

Das Dashboard stellt Audit-Daten unter **`/dashboard/audit`**
(`src/app/(dashboard)/dashboard/audit/page.tsx`) bereit. Die Seite verfügt über zwei Registerkarten:

- **Compliance** (`ComplianceTab.tsx`) — Admin-Audit-Ereignisse aus
  `/api/compliance/audit-log`. Filterung nach Ereignistyp, Schweregrad (Info / Warnung
  / Kritisch, abgeleitet aus Aktion und Status) und Datumsbereich. Der Schweregrad wird
  clientseitig aus den Aktions- und Statuszeichenfolgen berechnet.
- **MCP** (`McpAuditTab.tsx`) — Audit für MCP-Tools aus `/api/mcp/audit`, mit
  Filtern nach Toolname und Erfolg/Fehlschlag.

Beide Registerkarten verwenden eine Paginierung mit Seitengrößen von `50` (Compliance) bzw. `25` (MCP).

## Hilfsfunktionen für Anbieterzugangsdaten

`src/lib/compliance/providerAudit.ts` stellt Hilfsfunktionen zur Datenaufbereitung bereit, die von den
Routen zur Anbieterverwaltung beim Auslösen von Zugangsdatenereignissen verwendet werden:

- `summarizeProviderConnectionForAudit(connection)` — entfernt `apiKey`,
  `accessToken`, `refreshToken`, `idToken` und
  `providerSpecificData.consoleApiKey`, bevor der Snapshot der Verbindung in
  `details` geschrieben wird.
- `getProviderAuditTarget(connection)` — erzeugt eine stabile Zeichenfolge
  `"<provider>:<name|id>"` für das Feld `target`.
- `extractProviderWarnings(...payloads)` — durchsucht Anbieterantworten nach
  Richtlinien-/Sicherheitswarnungen (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) und
  gibt bis zu 5 Treffer aus, die jeweils auf 400 Zeichen gekürzt werden.

## Bewährte Vorgehensweisen

- Kennzeichnen Sie API-Schlüssel, die personenbezogene Daten verarbeiten (juristische, medizinische usw.), mit `noLog: true`.
- Passen Sie `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS` an Ihre
  Aufbewahrungsrichtlinie an. Die Standardwerte von 7 Tagen sind konservativ.
- Exportieren Sie die Audit-Tabelle außerhalb der Plattform (`sqlite3 dump`) in den von Ihrem
  Compliance-Programm geforderten Intervallen — eine integrierte Archivierung ist nicht vorhanden.
- Überwachen Sie die Anzahl von `auth.login.failed` und `auth.login.locked`, um
  Brute-Force-Angriffe zu erkennen.
- Rufen Sie beim Hinzufügen neuer Admin-Endpunkte `logAuditEvent({ ... })` mit einer stabilen
  Aktionszeichenfolge im Format `domain.verb.outcome` auf und übergeben Sie den Anfragekontext über
  `getAuditRequestContext(request)`, damit IP-Adresse und `requestId` automatisch
  erfasst werden.

## Siehe auch

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — Maskierung personenbezogener Daten, Prompt-Injection
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — MCP-Toolkatalog und Berechtigungsbereiche
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — vollständige Referenz der Umgebungsvariablen
- Quellcode: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`

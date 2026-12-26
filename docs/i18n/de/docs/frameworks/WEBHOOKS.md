# Webhooks (Deutsch)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **Quelle der Wahrheit:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute kann HTTP Webhooks bei Plattformereignissen auslösen. Verwenden Sie sie zur Integration mit Slack, PagerDuty, Datadog, internen Alarmierungsdiensten oder einem beliebigen HTTP -Empfänger.

Der Dispatcher signiert jede Zustellung mit HMAC-SHA256, versucht es bei vorübergehenden Fehlern erneut, verfolgt den Zustellungszustand per Webhook und deaktiviert automatisch Endpunkte, die ständig ausfallen.

## Unterstützte Veranstaltungen

Der `WebhookEvent` Typ (`src/lib/webhooks/eventDescriptions.ts`) definiert die unterstützten Ereignisse:

| Ereignis                  | Wird ausgelöst, wenn                                                                                                                             |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request.completed`       | Eine Proxy-Anfrage wird erfolgreich abgeschlossen                                                                                                |
| `request.failed`          | Eine Proxy-Anfrage schlägt schließlich fehl retries/fallback                                                                                     |
| `quota.exceeded`          | Ein API -Schlüssel überschreitet einen budget/quota -Schwellenwert                                                                               |
| `proxy.set_aside`         | Ein Mitglied des Proxy-Pools wird nach wiederholter Ablehnung außer Dienst gestellt (nur Übergang).                                              |
| `proxy.pool.exhausted`    | Jedes Mitglied eines Proxy-Pool-Bereichs wird beiseite gelegt                                                                                    |
| `provider.reset_redeemed` | Automatisch angewendete Bank-Resets lösen ein Reset-Guthaben oder den wöchentlichen Claude -Sitzungs-Reset ein                                   |
| `provider.exhausted`      | Jeder Account eines Anbieters wird abgekühlt (höchstens einmal pro Anbieter alle 10 Minuten)                                                     |
| `connection.auth_failed`  | Die Authentifizierung eines Kontos ist fehlgeschlagen oder eine erneute Authentifizierung ist erforderlich (explizites Abonnement erforderlich). |
| `token.refresh_failed`    | Eine OAuth -Token-Aktualisierung schlägt für eine Anbieterverbindung fehl (explizites Abonnement erforderlich)                                   |
| `test.ping`               | Synthetisches Ereignis, das vom Testendpunkt verwendet wird                                                                                      |

Abonnements akzeptieren `"*"` für Standardveranstaltungen. Fügen Sie `"token.refresh_failed"` explizit hinzu, um OAuth Aktualisierungswarnungen zu erhalten, auch beim Abonnieren mit `"*"`. Aktualisierungswarnungen enthalten den Anbieter, die Verbindungs- ID und die feste `refresh_failed` Klassifizierung. Anmeldeinformationen und Upstream-Fehlerdetails sind ausgeschlossen.

> Hinweis: Der Dispatcher API ist verkabelt, aber Produktionsanrufstandorte für einige der Nicht-`test.ping` Ereignisse landen immer noch. Überprüfen Sie `grep dispatchEvent` um zu sehen, welche Pfade derzeit den Dispatcher in Ihrer Version aufrufen.

### `connection.auth_failed`

Benennt das eine Konto (die Verbindung) eines Anbieterpools, bei dem die Authentifizierung fehlgeschlagen ist, sodass ein Betreiber von einer widerrufenen Anmeldung erfährt, während der Router weiterhin Clients von den anderen Konten bedient. Zwei Quellen senden es:

- `stage: "request"`: Eine Live-Anfrage hat zu einem 401/403 -Authentifizierungsurteil für dieses Konto geführt und der Router hat weitergemacht. Höchstens einmal pro Konto alle 10 Minuten. Eine Anfrage, deren Token rechtzeitig aktualisiert wurde und deren Wiederholungsversuch erfolgreich war, sendet nichts.
- `needsReauth: true`: Der Status des Kontos wurde auf `expired` verschoben (ein abgelehnter Aktualisierungstoken, ein fehlender Aktualisierungstoken, eine widerrufene Anmeldung). Einmal pro Episode gesendet, nie dedupliziert; `stage` ist `"request"` wenn eine Live-Anfrage das Konto geparkt hat, und `"refresh"` für Hintergrundaktualisierungen und Zustandsprüfungen. Ein ausgeschiedener Anbieter wird nicht gemeldet.

```json
{
  "provider": "codex",
  "connectionId": "conn-a",
  "account": "ali*******@*******com",
  "stage": "refresh",
  "status": null,
  "code": "refresh_token_reused",
  "needsReauth": true
}
```

`account` ist der Anzeigename der Verbindung oder ihre maskierte E-Mail-Adresse. `code` ist ein kurzer Maschinencode (ein Upstream-Fehlercode oder die Fehlerklasse von OmniRoute); Freitext wird gelöscht. Die Nutzlast enthält niemals Token, Aktualisierungstoken oder Upstream-Antworttexte.

Wie `token.refresh_failed` ist dieses Ereignis nicht durch ein `*` Abonnement abgedeckt: Ein Webhook empfängt es nur, wenn seine Ereignisliste `connection.auth_failed` heißt.

## Architektur

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

Der Worker startet mit dem Node.js -Server und nimmt nach dem Neustart ausstehende Lieferungen wieder auf. Jede Zustellung in der Warteschlange trägt bei allen Versuchen den gleichen `X-Webhook-Id`. Ein Neustart, nachdem der Empfänger die Anfrage akzeptiert hat und bevor SQLite das Ergebnis aufzeichnet, kann zu einem Duplikat führen. Empfänger können den ID zum Deduplizieren verwenden.

## HMAC-Signierung

Wenn ein Webhook über ein `secret` verfügt, signiert OmniRoute den JSON-Body und sendet:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <Ereignis>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(Secret, Body)>
```

> Die Header-Namen verwenden das Präfix `X-Webhook-*` (nicht `X-OmniRoute-*`). Der Signaturwert
> lautet `sha256=<hex>` — überprüfen Sie das vollständige Präfix.

Wenn `createWebhook` ohne Secret aufgerufen wird, generiert das DB-Modul eines (`whsec_<48 hex>`), sodass standardmäßig alle Webhooks signiert werden.

### Überprüfung auf der Empfängerseite

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

Überprüfen Sie die Signatur immer anhand des **unverarbeiteten** Anfrage-Bodys, bevor Sie JSON parsen.

## Richtlinie für Wiederholungsversuche und Fehler

Für Lieferungen in der Warteschlange gilt die folgende Richtlinie:

- 10 Sekunden Timeout pro Versuch (`AbortController`).
- HTTP 2xx gilt als Erfolg.
- HTTP 4xx und blockierte Ziele schlagen ohne Wiederholung fehl. Weiterleitungen werden bei jedem Hop vom ausgehenden URL Guard überprüft.
- HTTP 5xx und Netzwerkfehler werden mit exponentiellem Backoff wiederholt: `2^attempt * 1000 ms` (1s, 2s, 4s).
- Nach vier Versuchen gilt die Zustellung als fehlgeschlagen.
- Bei jeder Lieferung werden `last_triggered_at` und `last_status` aktualisiert und `failure_count` entweder zurückgesetzt oder erhöht.
- Ein Webhook mit `failure_count >= 10` wird automatisch deaktiviert.

## Datenbank

Tabelle `webhooks` (Migration `011_webhooks.sql`):

| Spalte              | Typ     | Notizen                                                      |
| ------------------- | ------- | ------------------------------------------------------------ |
| `id`                | TEXT PK | UUID                                                         |
| `url`               | TEXT    | Ziel URL                                                     |
| `events`            | TEXT    | JSON -Array; Standard `["*"]`                                |
| `secret`            | TEXT    | HMAC Geheimnis (automatisch generiert, wenn nicht angegeben) |
| `enabled`           | INT     | 0/1; Der Standardwert ist 1                                  |
| `description`       | TEXT    | Optionale menschliche Bezeichnung                            |
| `created_at`        | TEXT    | `datetime('now')`                                            |
| `last_triggered_at` | TEXT    | Bei jedem Zustellversuch aktualisiert                        |
| `last_status`       | INT     | HTTP Status des letzten Versuchs (0 = Netzwerk)              |
| `failure_count`     | INT     | Wird bei Erfolg auf 0 zurückgesetzt, + Misserfolg auf 1      |

Der Lieferverlauf wird in der dedizierten `webhook_deliveries` Tabelle (Migration `069_webhook_deliveries.sql`) gespeichert, wenn eine Lieferung ein Endergebnis erreicht, zusätzlich zu den aggregierten Zählern in der `webhooks` Zeile. In der `webhook_delivery_queue` -Tabelle werden ausstehende Nutzlasten, Versuchszahlen und Wiederholungspläne bis zum Abschluss gespeichert. Kind-Metadaten (Slack / Discord / Telegram / benutzerdefinierte Nutzlasttransformatoren) wurden von `070_webhooks_kind_metadata.sql` hinzugefügt.

## REST API

Alle Endpunkte erfordern eine Verwaltungsauthentifizierung (`requireManagementAuth`).

| Endpunkt                        | Verfahren | Beschreibung                                             |
| ------------------------------- | --------- | -------------------------------------------------------- |
| `/api/webhooks`                 | GET       | Webhooks auflisten (Geheimnisse maskiert)                |
| `/api/webhooks`                 | POST      | Webhook erstellen                                        |
| `/api/webhooks/[id]`            | GET       | Webhook-Details (vollständiges Geheimnis)                |
| `/api/webhooks/[id]`            | PUT       | Felder aktualisieren                                     |
| `/api/webhooks/[id]`            | DELETE    | Entfernen                                                |
| `/api/webhooks/[id]/test`       | POST      | Einen `test.ping` auslösen (keine Wiederholungsversuche) |
| `/api/webhooks/[id]/deliveries` | GET       | Letzte Zustellversuche für einen Webhook                 |
| `/api/webhooks/validate-url`    | POST      | URL -Validierung vor dem Flug (SSRF Guard)               |

`GET /api/webhooks` maskiert das Geheimnis gegenüber `<first 10 chars>...`, um ein Durchsickern auf Listing-Seiten zu verhindern. Verwenden Sie `[id]` GET wenn Sie das Geheimnis tatsächlich benötigen.

### Webhook erstellen

```bash
curl -X POST http://localhost:20128/api/webhooks \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://hooks.slack.com/services/...",
    "secret": "whsec_my_shared_secret",
    "events": ["quota.exceeded", "request.failed"],
    "description": "Slack alerts"
  }'
```

Wenn `secret` weggelassen wird, generiert der Server ein `whsec_<hex>` Geheimnis und gibt es in der Antwort zurück.

### Testen Sie den Webhook

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

Gibt `{ delivered, status, error }` zurück. Es werden keine Wiederholungsversuche unternommen — ist nützlich, um schnell zu überprüfen, ob der Empfänger die Nutzdaten und die Signatur akzeptiert.

## Dashboard

Die Dashboard-Seite unter `/dashboard/webhooks` (siehe
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) bietet:

- Erstellen/Bearbeiten von Webhooks mit einer Ereignisauswahl
- Statusanzeige (aktiv / inaktiv / fehlerhaft) basierend auf `enabled`,
  `failure_count` und `last_status`
- Testzustellung mit einem Klick
- Manuelles Aktivieren/Deaktivieren

## Payload-Beispiele

### request.completed

```json
{
  "event": "request.completed",
  "timestamp": "2026-05-13T20:30:00.123Z",
  "data": {
    "trace_id": "...",
    "api_key_id": "...",
    "provider": "openai",
    "model": "gpt-5",
    "status": 200,
    "tokens_in": 142,
    "tokens_out": 350,
    "cost_usd": 0.0042
  }
}
```

### test.ping

```json
{
  "event": "test.ping",
  "timestamp": "2026-05-13T20:32:00.000Z",
  "data": {
    "message": "Test webhook delivery from OmniRoute",
    "webhookId": "<uuid>"
  }
}
```

Die Feldstrukturen für Ereignisse außer `test.ping` werden durch die Aufrufstellen definiert, die
sie auslösen; behandeln Sie das `data`-Objekt als vorwärtskompatibel (Felder hinzufügen, nicht auf
deren Abwesenheit verlassen).

## Bewährte Vorgehensweisen

- **Überprüfen Sie die Signatur bei jeder Zustellung** anhand des unveränderten Bodys — dies verhindert
  gefälschte POST-Anfragen von Personen, die Ihre Webhook-URL erraten.
- **Antworten Sie innerhalb von ~5 Sekunden mit 2xx** — beim Dispatcher tritt nach 10 s ein Timeout auf. Langsame
  Empfänger verbrauchen Wiederholungsversuche und erhöhen `failure_count`.
- **Gestalten Sie Handler idempotent** — Wiederholungsversuche und die Semantik einer mindestens einmaligen Zustellung
  bedeuten, dass Duplikate möglich sind.
- **Abonnieren Sie nur das Nötigste** — führen Sie nur Ereignisse auf, die Sie tatsächlich verarbeiten; `"*"` verursacht
  zusätzliche Kosten bei Empfängern, die Sie nicht kontrollieren.
- **Überwachen Sie `failure_count`** — Endpunkte werden nach 10 aufeinanderfolgenden
  Fehlern automatisch deaktiviert; setzen Sie den Zähler zurück, indem Sie nach der Fehlerbehebung beim Empfänger
  `PUT /api/webhooks/[id]` mit `enabled: true` aufrufen.
- **Rotieren Sie Secrets regelmäßig** — übertragen Sie ein neues `secret` per `PUT`, stellen Sie den neuen Wert
  beim Empfänger bereit und bestätigen Sie ihn über den Testendpunkt.

## Siehe auch

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — vollständige Verwaltungs-API
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — Semantik von Circuit Breaker / Cooldown
  bei Provider-Fehlern, die über `request.failed` gemeldet werden
- Quelle: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`

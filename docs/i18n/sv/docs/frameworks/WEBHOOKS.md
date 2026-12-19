# Webhooks (Svenska)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **Sanningens källa:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute kan avfyra HTTP webhooks på plattformshändelser. Använd dem för att integrera med Slack, PagerDuty, Datadog, interna larmtjänster eller valfri HTTP mottagare.

Avsändaren signerar varje leverans med HMAC-SHA256, försöker igen på övergående misslyckanden, spårar leveranstillstånd per webhook och inaktiverar automatiskt slutpunkter som fortsätter att misslyckas.

## Events som stöds

Typen `WebhookEvent` (`src/lib/webhooks/eventDescriptions.ts`) definierar de händelser som stöds:

| Händelse                  | Bränder när                                                                                                                    |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `request.completed`       | En fullmaktsbegäran slutförs framgångsrikt                                                                                     |
| `request.failed`          | En fullmaktsbegäran misslyckas trots allt retries/fallback                                                                     |
| `quota.exceeded`          | En API -nyckel passerar en budget/quota -tröskel                                                                               |
| `proxy.set_aside`         | En proxypoolmedlem sätts åt sidan efter upprepade avslag (endast övergång)                                                     |
| `proxy.pool.exhausted`    | Varje medlem i en proxypool omfattning avsätts                                                                                 |
| `provider.reset_redeemed` | Automatisk applicering av bankåterställningar löste in en återställningskredit eller återställning av Claude veckovisa session |
| `provider.exhausted`      | Varje konto hos en leverantör kyls ner (högst en gång per leverantör var tionde minut)                                         |
| `connection.auth_failed`  | Ett konto misslyckades med autentisering eller behöver autentisering på nytt (explicit prenumeration krävs)                    |
| `token.refresh_failed`    | En uppdatering av OAuth -token misslyckas för en leverantörsanslutning (explicit prenumeration krävs)                          |
| `test.ping`               | Syntetisk händelse som används av testets slutpunkt                                                                            |

Prenumerationer accepterar `"*"` för standardevenemang. Lägg till `"token.refresh_failed"` uttryckligen för att få OAuth -uppdateringsvarningar, inklusive när du prenumererar med `"*"`. Uppdateringsvarningar bär leverantören, anslutningen ID och den fasta `refresh_failed` klassificeringen. Autentiseringsuppgifter och uppströmsfeldetaljer är exkluderade.

> Obs: avsändaren API är ansluten, men produktionsanropsplatser för några av icke-`test.ping` -händelserna landar fortfarande. Kontrollera `grep dispatchEvent` för att se vilka sökvägar som för närvarande anropar avsändaren i din version.

### `connection.auth_failed`

Namner det ena kontot (anslutningen) för en leverantörspool som misslyckades med autentisering, så att en operatör får reda på en återkallad inloggning medan routern fortsätter att betjäna klienter från de andra kontona. Två källor skickar det:

- `stage: "request"`: en live-begäran fick ett 401/403 -auth-utslag för detta konto och routern gick vidare. Högst en gång per konto var tionde minut. En begäran vars token uppdaterades i tid och vars försök igen lyckades skickar ingenting.
- `needsReauth: true`: kontots status flyttades till `expired` (en avvisad uppdateringstoken, en saknad uppdateringstoken, en återkallad inloggning). Skickas en gång per avsnitt, aldrig deduped; `stage` är `"request"` när en liveförfrågan parkerade kontot och `"refresh"` för bakgrundsuppdateringar och hälsokontroller. En pensionerad leverantör rapporteras inte.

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

`account` är anslutningens visningsnamn, eller dess maskerade e-post. `code` är en kort maskinkod (en uppströms felkod eller OmniRoute felklass); fritext tas bort. Nyttolasten bär aldrig tokens, refresh tokens eller uppströms responskroppar.

Liksom `token.refresh_failed` omfattas inte denna händelse av en `*` -prenumeration: en webhook tar emot den bara när dess eventlista namnger `connection.auth_failed`.

## Arkitektur

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

Arbetaren startar med Node.js servern och återupptar väntande leveranser efter omstart. Varje köad leverans har samma `X-Webhook-Id` vid alla försök. En omstart efter att mottagaren accepterat begäran och innan SQLite registrerar resultatet kan orsaka en dubblett. Mottagare kan använda ID för att deduplicera.

## HMAC-signering

När en webhook har en `secret` signerar OmniRoute JSON-brödtexten och skickar:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <händelse>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, brödtext)>
```

> Rubriknamnen använder prefixet `X-Webhook-*` (inte `X-OmniRoute-*`). Signaturens
> värde är `sha256=<hex>` — verifiera hela prefixet.

Om `createWebhook` anropas utan en hemlighet genererar databasmodulen en
(`whsec_<48 hex>`) så att alla webhooks signeras som standard.

### Verifiering hos mottagaren

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

Verifiera alltid mot den **råa** begärandetexten, innan någon JSON-tolkning görs.

## Försök igen & misslyckande policy

Leveranser i kö använder följande policy:

- 10 sekunders timeout per försök (`AbortController`).
- HTTP 2xx räknas som framgång.
- HTTP 4xx och blockerade destinationer misslyckas utan att försöka igen. Omdirigeringar kontrolleras av den utgående URL vakten vid varje hopp.
- HTTP 5xx och nätverksfel försöks med exponentiell backoff: `2^attempt * 1000 ms` (1s, 2s, 4s).
- Efter fyra försök registreras leveransen som misslyckad.
- Varje leverans uppdaterar `last_triggered_at`, `last_status` och antingen återställer eller ökar `failure_count`.
- En webhook med `failure_count >= 10` inaktiveras automatiskt.

## Databas

Tabell `webhooks` (migrering `011_webhooks.sql`):

| Kolumn              | Typ     | Anteckningar                                         |
| ------------------- | ------- | ---------------------------------------------------- |
| `id`                | TEXT PK | UUID                                                 |
| `url`               | TEXT    | Destination URL                                      |
| `events`            | TEXT    | JSON array; standard `["*"]`                         |
| `secret`            | TEXT    | HMAC secret (automatiskt genererad om den inte ges)  |
| `enabled`           | INT     | 0/1; standard till 1                                 |
| `description`       | TEXT    | Valfri mänsklig etikett                              |
| `created_at`        | TEXT    | `datetime('now')`                                    |
| `last_triggered_at` | TEXT    | Uppdaterad vid varje leveransförsök                  |
| `last_status`       | INT     | HTTP status för det senaste försöket (0 = nätverk)   |
| `failure_count`     | INT     | Återställs till 0 vid framgång, + 1 vid misslyckande |

Leveranshistorik finns kvar i den dedikerade `webhook_deliveries` tabellen (migrering `069_webhook_deliveries.sql`) när en leverans når ett slutgiltigt resultat, förutom de sammanlagda räknarna på `webhooks` raden. `webhook_delivery_queue` -tabellen lagrar väntande nyttolaster, försöksräkningar och försök igen tills de är klara. Typ metadata (Slack / Discord / Telegram / anpassade nyttolasttransformatorer) lades till av `070_webhooks_kind_metadata.sql`.

## REST API

Alla slutpunkter kräver hanteringsbehörighet (`requireManagementAuth`).

| Slutpunkt                       | Metod  | Beskrivning                                |
| ------------------------------- | ------ | ------------------------------------------ |
| `/api/webhooks`                 | GET    | Lista webhooks (hemligheter maskerade)     |
| `/api/webhooks`                 | POST   | Skapa webhook                              |
| `/api/webhooks/[id]`            | GET    | Webhook-detalj (fullständig hemlighet)     |
| `/api/webhooks/[id]`            | PUT    | Uppdatera fält                             |
| `/api/webhooks/[id]`            | DELETE | Ta bort                                    |
| `/api/webhooks/[id]/test`       | POST   | Avfyra en `test.ping` (inga försök igen)   |
| `/api/webhooks/[id]/deliveries` | GET    | Senaste leveransförsök för en webhook      |
| `/api/webhooks/validate-url`    | POST   | URL -validering före flygning (SSRF guard) |

`GET /api/webhooks` maskerar hemligheten till `<first 10 chars>...` för att undvika läckage på listningssidor. Använd `[id]` GET när du verkligen behöver hemligheten.

### Skapa webhook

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

Om `secret` utelämnas genererar servern en `whsec_<hex>` hemlighet och returnerar den i svaret.

### Testa webhook

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

Returnerar `{ delivered, status, error }`. Inga nya försök görs — användbara för att snabbt validera att mottagaren accepterar nyttolasten och signaturen.

## Instrumentpanel

Instrumentpanelsidan på `/dashboard/webhooks` (se
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) erbjuder:

- Skapa/redigera webhooks med en händelseväljare
- Statusindikator (aktiv/inaktiv/felaktig) baserad på `enabled`,
  `failure_count` och `last_status`
- Testleverans med ett klick
- Manuell växling mellan aktiverad och inaktiverad

## Exempel på nyttolaster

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
    "message": "Testleverans av webhook från OmniRoute",
    "webhookId": "<uuid>"
  }
}
```

Fältstrukturer för andra händelser än `test.ping` definieras av anropsställena som genererar
dem. Betrakta objektet `data` som framåtkompatibelt (lägg till fält, förlita dig inte på
att fält saknas).

## Bästa praxis

- **Verifiera signaturen för varje leverans** mot rådata i begäran – det förhindrar
  förfalskade POST-begäranden från personer som gissar din webhook-URL.
- **Svara med 2xx inom cirka 5 sekunder** – avsändaren har en tidsgräns på 10 s. Långsamma
  mottagare förbrukar omförsök och ökar `failure_count`.
- **Gör hanterare idempotenta** – omförsök och leveranssemantik med minst en leverans
  innebär att dubbletter kan förekomma.
- **Prenumerera minimalt** – ange endast händelser som du faktiskt använder. `"*"` medför
  extra kostnader för mottagare som du inte kontrollerar.
- **Övervaka `failure_count`** – slutpunkter inaktiveras automatiskt efter 10 på varandra följande
  fel. Återställ genom att anropa `PUT /api/webhooks/[id]` med `enabled: true`
  efter att mottagaren har åtgärdats.
- **Rotera hemligheter regelbundet** – skicka en ny `secret` med `PUT`, distribuera det nya värdet
  till mottagaren och bekräfta via testslutpunkten.

## Se även

- [API_REFERENCE.md](../reference/API_REFERENCE.md) – fullständig yta för hanterings-API:t
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) – semantik för kretsbrytare/nedkylning
  bakom leverantörsfel som exponeras via `request.failed`
- Källkod: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`

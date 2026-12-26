# Webhooks (Dansk)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **Sandhedens kilde:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute kan affyre HTTP webhooks på platformsbegivenheder. Brug dem til at integrere med Slack, PagerDuty, Datadog, interne alarmtjenester eller enhver HTTP modtager.

Afsenderen signerer hver levering med HMAC-SHA256, prøver igen på forbigående fejl, sporer leveringstilstand pr. webhook og deaktiverer automatisk slutpunkter, der bliver ved med at svigte.

## Understøttede begivenheder

`WebhookEvent` typen (`src/lib/webhooks/eventDescriptions.ts`) definerer de understøttede hændelser:

| Tilfælde                  | Brand når                                                                                                     |
| ------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `request.completed`       | En fuldmagtsanmodning fuldføres                                                                               |
| `request.failed`          | En proxy-anmodning mislykkes trods alt retries/fallback                                                       |
| `quota.exceeded`          | En API -nøgle krydser en budget/quota -tærskel                                                                |
| `proxy.set_aside`         | Et medlem af proxypuljen sættes til side efter gentagne afslag (kun overgang)                                 |
| `proxy.pool.exhausted`    | Hvert medlem af en proxy-pulje-omfang er afsat                                                                |
| `provider.reset_redeemed` | Auto-anvend bankerede nulstillinger indløste en nulstillingskredit eller Claude ugentlige sessionsnulstilling |
| `provider.exhausted`      | Hver konto hos en udbyder afkøles (højst én gang pr. udbyder hvert 10. minut)                                 |
| `connection.auth_failed`  | En konto mislykkedes med godkendelse eller skal godkendes igen (kræver eksplicit abonnement)                  |
| `token.refresh_failed`    | En OAuth token-opdatering mislykkes for en udbyderforbindelse (eksplicit abonnement påkrævet)                 |
| `test.ping`               | Syntetisk hændelse brugt af testendepunktet                                                                   |

Abonnementer accepterer `"*"` til standardbegivenheder. Tilføj `"token.refresh_failed"` eksplicit for at modtage OAuth -opdateringsadvarsler, herunder når du abonnerer med `"*"`. Opdateringsadvarsler bærer udbyderen, forbindelsen ID og fast `refresh_failed` klassifikation. Legitimationsoplysninger og upstream-fejldetaljer er udelukket.

> Bemærk: afsenderen API er tilsluttet, men produktionsopkaldssteder for nogle af ikke-`test.ping` -begivenhederne lander stadig. Tjek `grep dispatchEvent` for at se, hvilke stier der i øjeblikket kalder afsenderen i din udgivelse.

### `connection.auth_failed`

Navngiver den ene konto (forbindelse) for en udbyderpulje, der mislykkedes med godkendelse, så en operatør lærer om et tilbagekaldt login, mens routeren bliver ved med at betjene klienter fra de andre konti. To kilder sender det:

- `stage: "request"`: en live-anmodning fik en 401/403 -godkendelsesdom for denne konto, og routeren gik videre. Højst én gang pr. konto hvert 10. minut. En anmodning, hvis token blev opdateret i tide, og hvis genforsøg lykkedes, sender intet.
- `needsReauth: true`: Kontoens status blev flyttet til `expired` (et afvist opdateringstoken, et manglende opdateringstoken, et tilbagekaldt login). Sendt én gang pr. episode, aldrig deduperet; `stage` er `"request"` når en direkte anmodning parkerede kontoen og `"refresh"` til baggrundsopdateringer og sundhedstjek. En pensioneret udbyder indberettes ikke.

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

`account` er forbindelsens visningsnavn eller dens maskerede e-mail. `code` er en kort maskinkode (en opstrøms fejlkode eller OmniRoute's fejlklasse); fritekst udgår. Nyttelasten bærer aldrig tokens, opdateringstokens eller opstrøms responslegemer.

Ligesom `token.refresh_failed` er denne begivenhed ikke dækket af et `*` abonnement: en webhook modtager den kun, når dens begivenhedsliste navngiver `connection.auth_failed`.

## Arkitektur

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

Arbejderen starter med Node.js serveren og genoptager afventende leveringer efter genstart. Hver levering i kø bærer den samme `X-Webhook-Id` ved alle forsøg. En genstart, efter at modtageren har accepteret anmodningen, og før SQLite registrerer resultatet, kan forårsage en duplikat. Modtagere kan bruge ID til at deduplikere.

## HMAC-signering

Når en webhook har en `secret`, signerer OmniRoute JSON-bodyen og sender:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> Headernavnene bruger præfikset `X-Webhook-*` (ikke `X-OmniRoute-*`). Signaturværdien
> er `sha256=<hex>` — verificer hele præfikset.

Hvis `createWebhook` kaldes uden en secret, genererer DB-modulet en
(`whsec_<48 hex>`), så alle webhooks som standard er signerede.

### Verificering hos modtageren

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

Verificer altid mod den **rå** request-body, før nogen JSON-parsing.

## Forsøg igen og fejlpolitik

Leveringer i kø bruger følgende politik:

- 10 sekunders timeout pr. forsøg (`AbortController`).
- HTTP 2xx tæller som succes.
- HTTP 4xx og blokerede destinationer mislykkes uden at prøve igen. Omdirigeringer kontrolleres af den udgående URL vagt ved hvert hop.
- HTTP 5xx og netværksfejl forsøges igen med eksponentiel backoff: `2^attempt * 1000 ms` (1s, 2s, 4s).
- Efter fire forsøg registreres leveringen som mislykket.
- Hver levering opdaterer `last_triggered_at`, `last_status` og enten nulstilles eller øges `failure_count`.
- En webhook med `failure_count >= 10` deaktiveres automatisk.

## Database

Tabel `webhooks` (migrering `011_webhooks.sql`):

| Kolonne             | Type    | Noter                                             |
| ------------------- | ------- | ------------------------------------------------- |
| `id`                | TEXT PK | UUID                                              |
| `url`               | TEXT    | Destination URL                                   |
| `events`            | TEXT    | JSON array; standard `["*"]`                      |
| `secret`            | TEXT    | HMAC hemmelighed (autogenereret, hvis ikke givet) |
| `enabled`           | INT     | 0/1; standard til 1                               |
| `description`       | TEXT    | Valgfri menneskelig etiket                        |
| `created_at`        | TEXT    | `datetime('now')`                                 |
| `last_triggered_at` | TEXT    | Opdateret ved hvert leveringsforsøg               |
| `last_status`       | INT     | HTTP status for sidste forsøg (0 = netværk)       |
| `failure_count`     | INT     | Nulstiller til 0 ved succes, + 1 ved fiasko       |

Leveringshistorik forbliver i den dedikerede `webhook_deliveries` tabel (migrering `069_webhook_deliveries.sql`), når en levering når et endeligt resultat, ud over de samlede tællere på `webhooks` rækken. `webhook_delivery_queue` tabellen gemmer afventende nyttelaster, forsøgsoptællinger og genforsøgsplaner indtil færdiggørelse. Kind metadata (Slack / Discord / Telegram / brugerdefinerede nyttelast transformere) blev tilføjet af `070_webhooks_kind_metadata.sql`.

## REST API

Alle slutpunkter kræver administrationsgodkendelse (`requireManagementAuth`).

| Slutpunkt                       | Metode | Beskrivelse                                  |
| ------------------------------- | ------ | -------------------------------------------- |
| `/api/webhooks`                 | GET    | Liste over webhooks (hemmeligheder maskeret) |
| `/api/webhooks`                 | POST   | Opret webhook                                |
| `/api/webhooks/[id]`            | GET    | Webhook-detalje (fuld hemmelighed)           |
| `/api/webhooks/[id]`            | PUT    | Opdater felter                               |
| `/api/webhooks/[id]`            | DELETE | Fjerne                                       |
| `/api/webhooks/[id]/test`       | POST   | Affyr en `test.ping` (ingen genforsøg)       |
| `/api/webhooks/[id]/deliveries` | GET    | Seneste leveringsforsøg for én webhook       |
| `/api/webhooks/validate-url`    | POST   | URL -validering før flyvning (SSRF vagt)     |

`GET /api/webhooks` maskerer hemmeligheden bag `<first 10 chars>...` for at undgå at lække på listesider. Brug `[id]` GET når du rent faktisk har brug for hemmeligheden.

### Opret webhook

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

Hvis `secret` udelades, genererer serveren en `whsec_<hex>` hemmelighed og returnerer den i svaret.

### Test webhook

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

Returnerer `{ delivered, status, error }`. Ingen genforsøg er forsøgt — nyttige til hurtigt at validere, at modtageren accepterer nyttelasten og signaturen.

## Dashboard

Dashboardsiden på `/dashboard/webhooks` (se
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) giver mulighed for:

- At oprette/redigere webhooks med en hændelsesvælger
- Statusindikator (aktiv/inaktiv/fejlramt) baseret på `enabled`,
  `failure_count` og `last_status`
- Testlevering med ét klik
- Manuel aktivering/deaktivering

## Eksempler på payloads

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
    "message": "Test-webhooklevering fra OmniRoute",
    "webhookId": "<uuid>"
  }
}
```

Feltstrukturerne for andre hændelser end `test.ping` defineres af de kaldesteder, der udsender
dem. Betragt `data`-objektet som fremadkompatibelt (tilføj felter, og vær ikke afhængig af,
at felter mangler).

## Bedste praksis

- **Verificer signaturen ved hver levering** mod den rå body — det forhindrer
  forfalskede POST-anmodninger fra personer, der gætter din webhook-URL.
- **Svar med 2xx inden for ~5 sekunder** — dispatcheren får timeout efter 10 sek. Langsomme
  modtagere opbruger genforsøg og øger `failure_count`.
- **Gør handlers idempotente** — genforsøg og leveringssemantik med mindst én
  levering betyder, at dubletter kan forekomme.
- **Abonner minimalt** — angiv kun hændelser, du faktisk bruger; `"*"` vil
  medføre omkostninger for modtagere, du ikke kontrollerer.
- **Overvåg `failure_count`** — endpoints deaktiveres automatisk efter 10 på hinanden følgende
  fejl. Nulstil ved at kalde `PUT /api/webhooks/[id]` med `enabled: true`,
  efter at modtageren er blevet rettet.
- **Rotér secrets regelmæssigt** — send den nye `secret` via `PUT`, udrul den nye værdi
  til modtageren, og bekræft via test-endpointet.

## Se også

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — komplet overflade for administrations-API'et
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — circuit breaker-/cooldown-
  semantik bag providerfejl, der vises via `request.failed`
- Kilde: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`

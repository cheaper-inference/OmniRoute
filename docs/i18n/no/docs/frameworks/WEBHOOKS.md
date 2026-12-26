# Webhooks (Norsk)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **Kilde til sannhet:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute kan avfyre HTTP webhooks på plattformhendelser. Bruk dem til å integrere med Slack, PagerDuty, Datadog, interne varslingstjenester eller en hvilken som helst HTTP mottaker.

Senderen signerer hver levering med HMAC-SHA256, prøver på nytt på forbigående feil, sporer leveringshelse per webhook og deaktiverer automatisk endepunkter som stadig mislykkes.

## Støttede arrangementer

`WebhookEvent` typen (`src/lib/webhooks/eventDescriptions.ts`) definerer de støttede hendelsene:

| Hendelse                  | Fyrer når                                                                                           |
| ------------------------- | --------------------------------------------------------------------------------------------------- |
| `request.completed`       | En proxy-forespørsel fullføres                                                                      |
| `request.failed`          | En proxy-forespørsel mislykkes tross alt retries/fallback                                           |
| `quota.exceeded`          | En API -tast krysser en budget/quota terskel                                                        |
| `proxy.set_aside`         | Et medlem av proxy-poolen settes til side etter gjentatte avslag (kun overgang)                     |
| `proxy.pool.exhausted`    | Hvert medlem av en proxy pool-omfang er satt til side                                               |
| `provider.reset_redeemed` | Auto-apply banked resets innløste en tilbakestilt kreditt eller Claude ukentlig økt tilbakestilling |
| `provider.exhausted`      | Hver konto til en leverandør avkjøles (maks én gang per leverandør hvert 10. minutt)                |
| `connection.auth_failed`  | Én konto mislyktes med autentisering eller trenger re-autentisering (eksplisitt abonnement kreves)  |
| `token.refresh_failed`    | En OAuth -tokenoppdatering mislykkes for en leverandørtilkobling (eksplisitt abonnement kreves)     |
| `test.ping`               | Syntetisk hendelse brukt av testendepunktet                                                         |

Abonnementer godtar `"*"` for standardarrangementer. Legg til `"token.refresh_failed"` eksplisitt for å motta OAuth -oppdateringsvarsler, inkludert når du abonnerer med `"*"`. Oppdateringsvarsler har leverandøren, tilkoblingen ID og fast `refresh_failed` -klassifisering. Legitimasjon og oppstrømsfeildetaljer er ekskludert.

> Merk: dispatcher API er kablet, men produksjonsanropssteder for noen av ikke-`test.ping` -hendelsene lander fortsatt. Sjekk `grep dispatchEvent` for å se hvilke stier som for øyeblikket påkaller avsenderen i utgivelsen din.

### `connection.auth_failed`

Navngir den ene kontoen (tilkoblingen) til en leverandørpool som mislyktes med autentisering, slik at en operatør får vite om en tilbakekalt pålogging mens ruteren fortsetter å betjene klienter fra de andre kontoene. To kilder sender det:

- `stage: "request"`: en live-forespørsel fikk en 401/403 -godkjenningsdom for denne kontoen og ruteren gikk videre. Høyst én gang per konto hvert 10. minutt. En forespørsel hvis token ble oppdatert i tide og et nytt forsøk lyktes, sender ingenting.
- `needsReauth: true`: Kontoens status flyttet til `expired` (et avvist oppdateringstoken, et manglende oppdateringstoken, en tilbakekalt pålogging). Sendt en gang per episode, aldri deduped; `stage` er `"request"` når en direkteforespørsel parkerte kontoen og `"refresh"` for bakgrunnsoppdateringer og helsesjekker. En pensjonert forsørger rapporteres ikke.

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

`account` er tilkoblingens visningsnavn, eller dens maskerte e-post. `code` er en kort maskinkode (en oppstrøms feilkode eller OmniRoute feilklasse); fritekst faller bort. Nyttelasten har aldri tokens, oppdateringstokener eller oppstrøms responskropper.

I likhet med `token.refresh_failed` er ikke denne hendelsen dekket av et `*` -abonnement: en webhook mottar den bare når hendelseslisten heter `connection.auth_failed`.

## Arkitektur

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

Arbeideren starter med Node.js serveren og fortsetter ventende leveranser etter omstart. Hver levering i kø har samme `X-Webhook-Id` på alle forsøk. En omstart etter at mottakeren har godtatt forespørselen og før SQLite registrerer resultatet kan forårsake en duplikat. Mottakere kan bruke ID til å deduplisere.

## HMAC-signering

Når en webhook har en `secret`, signerer OmniRoute JSON-brødteksten og sender:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <hendelse>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<heksadesimal HMAC-SHA256(secret, brødtekst)>
```

> Topptekstnavn bruker prefikset `X-Webhook-*` (ikke `X-OmniRoute-*`). Signaturverdien
> er `sha256=<hex>` — verifiser hele prefikset.

Hvis `createWebhook` kalles uten en hemmelighet, genererer databasemodulen en
(`whsec_<48 hex>`), slik at alle webhooks signeres som standard.

### Verifisering hos mottakeren

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

Verifiser alltid mot den **rå** forespørselsbrødteksten før JSON-parsing.

## Retningslinjer for forsøk og feil

Leveringer i kø bruker følgende retningslinjer:

- 10 sekunders timeout per forsøk (`AbortController`).
- HTTP 2xx teller som suksess.
- HTTP 4xx og blokkerte destinasjoner mislykkes uten å prøve på nytt. Omdirigeringer sjekkes av den utgående URL vakten ved hvert hopp.
- HTTP 5xx og nettverksfeil prøves på nytt med eksponentiell backoff: `2^attempt * 1000 ms` (1s, 2s, 4s).
- Etter fire forsøk registreres leveringen som mislykket.
- Hver levering oppdaterer `last_triggered_at`, `last_status`, og enten tilbakestiller eller øker `failure_count`.
- En webhook med `failure_count >= 10` blir automatisk deaktivert.

## Database

Tabell `webhooks` (migrering `011_webhooks.sql`):

| Søyle               | Type    | Notater                                          |
| ------------------- | ------- | ------------------------------------------------ |
| `id`                | TEXT PK | UUID                                             |
| `url`               | TEXT    | Destinasjon URL                                  |
| `events`            | TEXT    | JSON array; standard `["*"]`                     |
| `secret`            | TEXT    | HMAC secret (automatisk generert hvis ikke gitt) |
| `enabled`           | INT     | 0/1; standard til 1                              |
| `description`       | TEXT    | Valgfri menneskelig etikett                      |
| `created_at`        | TEXT    | `datetime('now')`                                |
| `last_triggered_at` | TEXT    | Oppdatert ved hvert leveringsforsøk              |
| `last_status`       | INT     | HTTP status for siste forsøk (0 = -nettverk)     |
| `failure_count`     | INT     | Tilbakestilles til 0 ved suksess, + 1 ved feil   |

Leveringshistorikken opprettholdes i den dedikerte `webhook_deliveries` tabellen (migrering `069_webhook_deliveries.sql`) når en levering når et endelig utfall, i tillegg til de samlede tellerne på `webhooks` raden. `webhook_delivery_queue` tabellen lagrer ventende nyttelaster, forsøkstellinger og tidsplaner for forsøk på nytt til fullføring. Snille metadata (Slack / Discord / Telegram / tilpassede nyttelasttransformatorer) ble lagt til av `070_webhooks_kind_metadata.sql`.

## REST API

Alle endepunkter krever administrasjonsgodkjenning (`requireManagementAuth`).

| Endepunkt                       | Metode | Beskrivelse                            |
| ------------------------------- | ------ | -------------------------------------- |
| `/api/webhooks`                 | GET    | Liste webhooks (hemmeligheter maskert) |
| `/api/webhooks`                 | POST   | Lag webhook                            |
| `/api/webhooks/[id]`            | GET    | Webhook-detalj (full hemmelighet)      |
| `/api/webhooks/[id]`            | PUT    | Oppdater felt                          |
| `/api/webhooks/[id]`            | DELETE | Fjerne                                 |
| `/api/webhooks/[id]/test`       | POST   | Avfyr en `test.ping` (ingen forsøk)    |
| `/api/webhooks/[id]/deliveries` | GET    | Nylige leveringsforsøk for én webhook  |
| `/api/webhooks/validate-url`    | POST   | URL -validering før fly (SSRF vakt)    |

`GET /api/webhooks` maskerer hemmeligheten til `<first 10 chars>...` for å unngå lekkasje på oppføringssider. Bruk `[id]` GET når du faktisk trenger hemmeligheten.

### Lag webhook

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

Hvis `secret` utelates, genererer serveren en `whsec_<hex>` hemmelighet og returnerer den i svaret.

### Test webhook

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

Returnerer `{ delivered, status, error }`. Ingen gjenforsøk er forsøkt — for raskt å validere at mottakeren aksepterer nyttelasten og signaturen.

## Kontrollpanel

Kontrollpanelsiden på `/dashboard/webhooks` (se
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) tilbyr:

- Oppretting/redigering av webhooks med en hendelsesvelger
- Statusindikator (aktiv / inaktiv / feil) basert på `enabled`,
  `failure_count` og `last_status`
- Testlevering med ett klikk
- Manuell aktivering/deaktivering

## Eksempler på nyttelast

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
    "message": "Testlevering av webhook fra OmniRoute",
    "webhookId": "<uuid>"
  }
}
```

Feltstrukturene for andre hendelser enn `test.ping` defineres av kallestedene som sender
dem. Behandle `data`-objektet som foroverkompatibelt (legg til felt, ikke vær avhengig av
at felt mangler).

## Anbefalte fremgangsmåter

- **Verifiser signaturen ved hver levering** mot den ubehandlede forespørselskroppen — dette hindrer
  forfalskede POST-forespørsler fra hvem som helst som gjetter webhook-URL-en din.
- **Svar med 2xx innen ~5 sekunder** — dispatcheren får tidsavbrudd etter 10 s. Trege
  mottakere vil bruke opp nye forsøk og øke `failure_count`.
- **Gjør behandlerne idempotente** — nye forsøk og leveringssemantikk med minst én levering
  betyr at duplikater kan forekomme.
- **Abonner minimalt** — oppgi bare hendelsene du faktisk bruker. `"*"` vil
  påføre mottakere du ikke kontrollerer ekstra kostnader.
- **Overvåk `failure_count`** — endepunkter deaktiveres automatisk etter 10 påfølgende
  feil. Tilbakestill ved å kalle `PUT /api/webhooks/[id]` med `enabled: true`
  etter at mottakeren er rettet.
- **Roter hemmeligheter regelmessig** — bruk `PUT` for å angi en ny `secret`, distribuer den nye verdien
  til mottakeren, og bekreft via testendepunktet.

## Se også

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — fullstendig administrasjons-API
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — semantikk for effektbryter / nedkjøling
  ved leverandørfeil som eksponeres via `request.failed`
- Kilde: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`

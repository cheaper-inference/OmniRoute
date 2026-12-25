# Webhooks (Nederlands)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **Bron van waarheid:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute kan HTTP -webhooks afvuren op platformevenementen. Gebruik ze om te integreren met Slack, PagerDuty, Datadog, interne waarschuwingsdiensten of elke HTTP ontvanger.

De coördinator ondertekent elke levering met HMAC-SHA256, probeert opnieuw bij tijdelijke fouten, volgt de leveringsstatus per webhook en schakelt automatisch eindpunten uit die blijven mislukken.

## Ondersteunde evenementen

Het `WebhookEvent` type (`src/lib/webhooks/eventDescriptions.ts`) definieert de ondersteunde gebeurtenissen:

| Evenement                 | Brandt wanneer                                                                                               |
| ------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `request.completed`       | Een proxyverzoek is succesvol voltooid                                                                       |
| `request.failed`          | Een proxyed request mislukt immers retries/fallback                                                          |
| `quota.exceeded`          | Een API sleutel overschrijdt een budget/quota drempel                                                        |
| `proxy.set_aside`         | Een lid van de proxypool wordt na herhaalde weigeringen aan de kant gezet (alleen overgang)                  |
| `proxy.pool.exhausted`    | Elk lid van een proxypoolbereik wordt opzij gezet                                                            |
| `provider.reset_redeemed` | Automatisch toepassen van bankresets, ingewisseld voor een resettegoed of de Claude wekelijkse sessiereset   |
| `provider.exhausted`      | Ieder account van een aanbieder is aan het afkoelen (maximaal één keer per aanbieder per 10 minuten)         |
| `connection.auth_failed`  | Bij één account is de verificatie mislukt of moet opnieuw worden geverifieerd (expliciet abonnement vereist) |
| `token.refresh_failed`    | Het vernieuwen van een OAuth -token mislukt voor een providerverbinding (expliciet abonnement vereist)       |
| `test.ping`               | Synthetische gebeurtenis gebruikt door het testeindpunt                                                      |

Abonnementen accepteren `"*"` voor standaardevenementen. Voeg `"token.refresh_failed"` expliciet toe om OAuth vernieuwingswaarschuwingen te ontvangen, ook wanneer u zich abonneert op `"*"`. Vernieuwingswaarschuwingen dragen de classificatie provider, verbinding ID en vaste `refresh_failed`. Inloggegevens en upstream-foutdetails zijn uitgesloten.

> Let op: de coördinator API is aangesloten, maar productieoproeplocaties voor sommige niet-`test.ping` -evenementen komen nog steeds binnen. Controleer `grep dispatchEvent` om te zien welke paden momenteel de dispatcher in uw release aanroepen.

### `connection.auth_failed`

Noemt het ene account (verbinding) van een providerpool waarbij de authenticatie is mislukt, zodat een operator op de hoogte wordt gebracht van een ingetrokken login terwijl de router clients van de andere accounts blijft bedienen. Twee bronnen sturen het:

- `stage: "request"`: een live-verzoek kreeg een 401/403 -authenticatie voor dit account en de router ging verder. Maximaal één keer per account elke 10 minuten. Een verzoek waarvan het token op tijd is vernieuwd en waarvan de nieuwe poging is geslaagd, verzendt niets.
- `needsReauth: true`: de status van het account is verplaatst naar `expired` (een afgewezen vernieuwingstoken, een ontbrekend vernieuwingstoken, een ingetrokken login). Eén keer per aflevering verzonden, nooit ontdubbeld; `stage` is `"request"` wanneer een live-verzoek het account heeft geparkeerd en `"refresh"` voor vernieuwingen op de achtergrond en gezondheidscontroles. Een gepensioneerde aanbieder wordt niet gerapporteerd.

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

`account` is de weergavenaam van de verbinding, of het gemaskeerde e-mailadres. `code` is een korte machinecode (een stroomopwaartse foutcode of de foutklasse van OmniRoute); vrije tekst wordt verwijderd. De payload bevat nooit tokens, vernieuwingstokens of stroomopwaartse antwoordlichamen.

Net als `token.refresh_failed` valt deze gebeurtenis niet onder een `*` -abonnement: een webhook ontvangt deze alleen als de gebeurtenissenlijst `connection.auth_failed` noemt.

## Architectuur

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

De medewerker begint met de Node.js server en hervat de lopende leveringen na het opnieuw opstarten. Elke bezorging in de wachtrij heeft bij alle pogingen dezelfde `X-Webhook-Id`. Een herstart nadat de ontvanger het verzoek heeft geaccepteerd en voordat SQLite het resultaat registreert, kan een duplicaat veroorzaken. Ontvangers kunnen de ID gebruiken om te ontdubbelen.

## HMAC-ondertekening

Wanneer een webhook een `secret` heeft, ondertekent OmniRoute de JSON-body en verzendt het:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> Headernamen gebruiken het voorvoegsel `X-Webhook-*` (niet `X-OmniRoute-*`). De waarde van de
> handtekening is `sha256=<hex>` — verifieer het volledige voorvoegsel.

Als `createWebhook` zonder een secret wordt aangeroepen, genereert de DB-module er een
(`whsec_<48 hex>`), zodat alle webhooks standaard worden ondertekend.

### Verificatie aan de kant van de ontvanger

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

Verifieer altijd aan de hand van de **onbewerkte** requestbody, voordat de JSON wordt geparseerd.

## Beleid voor opnieuw proberen en mislukken

Voor leveringen in de wachtrij wordt het volgende beleid gehanteerd:

- Time-out van 10 seconden per poging (`AbortController`).
- HTTP 2xx geldt als succes.
- HTTP 4xx en geblokkeerde bestemmingen mislukken zonder nieuwe poging. Omleidingen worden bij elke hop gecontroleerd door de uitgaande URL bewaker.
- HTTP 5xx en netwerkfouten worden opnieuw geprobeerd met exponentieel uitstel: `2^attempt * 1000 ms` (1s, 2s, 4s).
- Na vier pogingen wordt de bezorging als mislukt geregistreerd.
- Bij elke levering worden `last_triggered_at` en `last_status` bijgewerkt en wordt `failure_count` opnieuw ingesteld of verhoogd.
- Een webhook met `failure_count >= 10` wordt automatisch uitgeschakeld.

## Database

Tabel `webhooks` (migratie `011_webhooks.sql`):

| Kolom               | Type    | Opmerkingen                                                 |
| ------------------- | ------- | ----------------------------------------------------------- |
| `id`                | TEXT PK | UUID                                                        |
| `url`               | TEXT    | Bestemming URL                                              |
| `events`            | TEXT    | JSON -array; standaard `["*"]`                              |
| `secret`            | TEXT    | HMAC geheim (automatisch gegenereerd indien niet opgegeven) |
| `enabled`           | INT     | 0/1; standaard ingesteld op 1                               |
| `description`       | TEXT    | Optioneel menselijk label                                   |
| `created_at`        | TEXT    | `datetime('now')`                                           |
| `last_triggered_at` | TEXT    | Bij elke bezorgpoging bijgewerkt                            |
| `last_status`       | INT     | HTTP status van de laatste poging (0 = netwerk)             |
| `failure_count`     | INT     | Wordt gereset naar 0 bij succes, + 1 bij mislukking         |

De leveringsgeschiedenis wordt bewaard in de speciale `webhook_deliveries` tabel (migratie `069_webhook_deliveries.sql`) wanneer een levering een eindresultaat bereikt, naast de verzamelde tellers op de `webhooks` rij. De `webhook_delivery_queue` tabel slaat openstaande payloads, aantal pogingen en schema's voor nieuwe pogingen op tot voltooiing. Soort metadata (Slack / Discord / Telegram / custom payload transformers) zijn toegevoegd door `070_webhooks_kind_metadata.sql`.

## REST API

Voor alle eindpunten is beheerauthenticatie (`requireManagementAuth`) vereist.

| Eindpunt                        | Methode | Beschrijving                                   |
| ------------------------------- | ------- | ---------------------------------------------- |
| `/api/webhooks`                 | GET     | Webhooks weergeven (geheimen gemaskeerd)       |
| `/api/webhooks`                 | POST    | Maak een webhook                               |
| `/api/webhooks/[id]`            | GET     | Webhookdetail (volledig geheim)                |
| `/api/webhooks/[id]`            | PUT     | Velden bijwerken                               |
| `/api/webhooks/[id]`            | DELETE  | Verwijderen                                    |
| `/api/webhooks/[id]/test`       | POST    | Vuur een `test.ping` af (geen nieuwe pogingen) |
| `/api/webhooks/[id]/deliveries` | GET     | Recente bezorgpogingen voor één webhook        |
| `/api/webhooks/validate-url`    | POST    | URL -validatie vóór de vlucht (SSRF bewaking)  |

`GET /api/webhooks` maskeert het geheim van `<first 10 chars>...` om lekken op vermeldingspagina's te voorkomen. Gebruik de `[id]` GET wanneer je het geheim echt nodig hebt.

### Maak een webhook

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

Als `secret` wordt weggelaten, genereert de server een `whsec_<hex>` geheim en retourneert dit in het antwoord.

### Webhook testen

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

Retourneert `{ delivered, status, error }`. Er worden geen nieuwe pogingen ondernomen. — is handig om snel te valideren dat de ontvanger de payload en handtekening accepteert.

## Dashboard

De dashboardpagina op `/dashboard/webhooks` (zie
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) biedt:

- Webhooks maken/bewerken met een gebeurteniskiezer
- Statusindicator (actief / inactief / fout opgetreden) op basis van `enabled`,
  `failure_count` en `last_status`
- Testlevering met één klik
- Handmatig in-/uitschakelen

## Voorbeelden van payloads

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

De veldstructuren voor andere gebeurtenissen dan `test.ping` worden gedefinieerd door de aanroeplocaties die
ze verzenden; behandel het `data`-object als voorwaarts compatibel (voeg velden toe, ga niet uit van
hun afwezigheid).

## Aanbevolen werkwijzen

- **Verifieer bij elke levering de handtekening** aan de hand van de onbewerkte body — dit voorkomt
  vervalste POST-verzoeken van iedereen die uw webhook-URL raadt.
- **Antwoord binnen circa 5 seconden met 2xx** — de dispatcher krijgt na 10 s een time-out. Trage
  ontvangers verbruiken nieuwe pogingen en verhogen `failure_count`.
- **Maak handlers idempotent** — nieuwe pogingen en leveringssemantiek waarbij minstens één levering wordt gegarandeerd,
  betekenen dat duplicaten mogelijk zijn.
- **Abonneer u zo beperkt mogelijk** — vermeld alleen gebeurtenissen die u daadwerkelijk verwerkt; `"*"` brengt
  kosten met zich mee voor ontvangers waarover u geen controle hebt.
- **Bewaak `failure_count`** — eindpunten worden na 10 opeenvolgende
  fouten automatisch uitgeschakeld; stel dit opnieuw in door `PUT /api/webhooks/[id]` aan te roepen met `enabled: true`
  nadat de ontvanger is hersteld.
- **Roteer geheimen periodiek** — voer een `PUT` uit met een nieuw `secret`, implementeer de nieuwe waarde
  op de ontvanger en bevestig dit via het testeindpunt.

## Zie ook

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — volledig oppervlak van de beheer-API
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — semantiek voor circuitonderbreking / afkoelperiode
  achter providerfouten die via `request.failed` zichtbaar worden gemaakt
- Bron: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`

# Webhooks (Latviešu)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **Patiesības avots:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute var aktivizēt HTTP tīmekļa aizķeres platformas notikumos. Izmantojiet tos, lai integrētu ar Slack, PagerDuty, Datadog, iekšējiem brīdināšanas pakalpojumiem vai jebkuru HTTP uztvērēju.

Dispečers katru piegādi paraksta ar HMAC-SHA256, mēģina atkārtoti pārejošas kļūmes, izseko piegādes stāvokli katram tīmekļa aizķerei un automātiski atspējo galapunktus, kas pastāvīgi neizdodas.

## Atbalstītie pasākumi

`WebhookEvent` tips (`src/lib/webhooks/eventDescriptions.ts`) nosaka atbalstītos notikumus:

| Pasākums                  | Aizdedzina, kad                                                                                                            |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `request.completed`       | Starpniekservera pieprasījums ir veiksmīgi pabeigts                                                                        |
| `request.failed`          | Starpniekservera pieprasījums neizdodas pēc visa retries/fallback                                                          |
| `quota.exceeded`          | API taustiņš šķērso budget/quota slieksni                                                                                  |
| `proxy.set_aside`         | Pēc atkārtotiem atteikumiem starpniekserveru pūla dalībnieks tiek atcelts (tikai pārejai)                                  |
| `proxy.pool.exhausted`    | Katrs starpniekservera pūla tvēruma dalībnieks ir rezervēts                                                                |
| `provider.reset_redeemed` | Automātiski lietot bankas atiestatīšanu, izpirktu atiestatīšanas kredītu vai Claude iknedēļas sesijas atiestatīšanu        |
| `provider.exhausted`      | Katrs pakalpojumu sniedzēja konts atdziest (ne vairāk kā reizi ik pēc 10 minūtēm)                                          |
| `connection.auth_failed`  | Viena konta autentifikācija neizdevās vai ir nepieciešama atkārtota autentifikācija (nepieciešams nepārprotams abonements) |
| `token.refresh_failed`    | OAuth marķiera atsvaidzināšana neizdodas nodrošinātāja savienojumam (nepieciešams nepārprotams abonements)                 |
| `test.ping`               | Sintētisks notikums, ko izmanto testa galapunkts                                                                           |

Abonementos tiek pieņemts `"*"` standarta pasākumiem. Pievienojiet `"token.refresh_failed"` tieši, lai saņemtu OAuth atsvaidzināšanas brīdinājumus, tostarp abonējot ar `"*"`. Atsvaidzināšanas brīdinājumos ir nodrošinātāja, savienojuma ID un fiksētā `refresh_failed` klasifikācija. Akreditācijas dati un informācija par iepriekšējām kļūdām ir izslēgta.

> Piezīme: dispečera API ir savienots ar vadu, bet dažu notikumu, kas nav `test.ping` ražošanas izsaukuma vietas joprojām tiek nolaistas. Pārbaudiet `grep dispatchEvent`, lai redzētu, kuri ceļi pašlaik izsauc dispečeru jūsu laidienā.

### `connection.auth_failed`

Nosauc vienu pakalpojumu sniedzēja pūla kontu (savienojumu), kuram neizdevās autentificēt, tāpēc operators uzzina par atsauktu pieteikšanos, kamēr maršrutētājs turpina apkalpot klientus no citiem kontiem. To nosūta divi avoti:

- `stage: "request"`: reāllaika pieprasījums saņēma 401/403 autentifikācijas spriedumu šim kontam, un maršrutētājs tika turpināts. Ne vairāk kā vienu reizi kontā ik pēc 10 minūtēm. Pieprasījums, kura marķieris tika laikus atsvaidzināts un kura atkārtotais mēģinājums bija veiksmīgs, neko nenosūta.
- `needsReauth: true`: konta statuss ir pārvietots uz `expired` (noraidīts atsvaidzināšanas pilnvaras, trūkst atsvaidzināšanas pilnvaras, atsaukta pieteikšanās). Nosūtīts vienu reizi epizodē, nekad nav noņemts; `stage` ir `"request"`, kad tiešsaistes pieprasījums ir bloķējis kontu, un `"refresh"` fona atsvaidzināšanai un veselības pārbaudēm. Par pensionāru pakalpojumu sniedzēju netiek ziņots.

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

`account` ir savienojuma parādāmais nosaukums vai tā maskētā e-pasta adrese. `code` ir īss mašīnas kods (augšupējās kļūdas kods vai OmniRoute kļūdu klase); brīvais teksts tiek atmests. Lietderīgā krava nekad nesaņem marķierus, atsvaidzināšanas pilnvaras vai augšpus atbildes korpusus.

Tāpat kā `token.refresh_failed`, arī uz šo notikumu neattiecas `*` abonements: tīmekļa aizķere to saņem tikai tad, ja notikumu sarakstā tiek nosaukts `connection.auth_failed`.

## Arhitektūra

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

Darbinieks sāk darbu ar Node.js serveri un pēc restartēšanas atsāk gaidītās piegādes. Katrai rindā esošajai piegādei visos mēģinājumos ir vienāds `X-Webhook-Id`. Restartēšana pēc tam, kad uztvērējs ir pieņēmis pieprasījumu un pirms SQLite ieraksta rezultātu, var izraisīt dublikātu. Uztvērēji var izmantot ID, lai noņemtu dublikātu.

## HMAC parakstīšana

Ja tīmekļa aizķerei ir `secret`, OmniRoute paraksta JSON pamattekstu un nosūta:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> Galveņu nosaukumi izmanto prefiksu `X-Webhook-*` (nevis `X-OmniRoute-*`). Paraksta
> vērtība ir `sha256=<hex>` — pārbaudiet pilno prefiksu.

Ja `createWebhook` tiek izsaukta bez noslēpuma, DB modulis to ģenerē
(`whsec_<48 hex>`), tāpēc pēc noklusējuma visas tīmekļa aizķeres tiek parakstītas.

### Pārbaude saņēmēja pusē

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

Vienmēr pārbaudiet parakstu pret **neapstrādāto** pieprasījuma pamattekstu pirms jebkādas JSON parsēšanas.

## Atkārtota mēģinājuma un neveiksmes politika

Piegādēm rindā tiek izmantota šāda politika:

- 10 sekunžu taimauts vienam mēģinājumam (`AbortController`).
- HTTP 2xx skaitās panākums.
- HTTP 4xx un bloķētie galamērķi neizdodas bez atkārtota mēģinājuma. Pāradresācijas pārbauda izejošo URL aizsargs katrā lēcienā.
- HTTP 5xx un tīkla kļūdas tiek mēģināts atkārtoti ar eksponenciālu atkāpšanos: `2^attempt * 1000 ms` (1s, 2s, 4s).
- Pēc četriem mēģinājumiem piegāde tiek reģistrēta kā neizdevusies.
- Katra piegāde atjaunina `last_triggered_at`, `last_status` un vai nu atiestata, vai palielina `failure_count`.
- Tīmekļa aizķere ar `failure_count >= 10` tiek automātiski atspējota.

## Datu bāze

Tabula `webhooks` (migrācija `011_webhooks.sql`):

| Kolonna             | Tips    | Piezīmes                                                            |
| ------------------- | ------- | ------------------------------------------------------------------- |
| `id`                | TEXT PK | UUID                                                                |
| `url`               | TEXT    | Galamērķis URL                                                      |
| `events`            | TEXT    | JSON masīvs; noklusējuma `["*"]`                                    |
| `secret`            | TEXT    | HMAC secret (automātiski ģenerēts, ja nav norādīts)                 |
| `enabled`           | INT     | 0/1; noklusējuma vērtība ir 1                                       |
| `description`       | TEXT    | Cilvēka etiķete pēc izvēles                                         |
| `created_at`        | TEXT    | `datetime('now')`                                                   |
| `last_triggered_at` | TEXT    | Atjaunināts katrā piegādes mēģinājumā                               |
| `last_status`       | INT     | pēdējā mēģinājuma HTTP statuss (0 = tīkls)                          |
| `failure_count`     | INT     | Veiksmes gadījumā tiek atiestatīts uz 0, neveiksmes gadījumā uz + 1 |

Piegādes vēsture tiek saglabāta speciālajā `webhook_deliveries` tabulā (migrācijas `069_webhook_deliveries.sql`), kad piegāde sasniedz gala rezultātu, papildus apkopotajiem skaitītājiem `webhooks` rindā. `webhook_delivery_queue` tabulā tiek saglabātas neapstiprinātās lietderīgās slodzes, mēģinājumu skaits un atkārtoto mēģinājumu grafiki līdz pabeigšanai. Veida metadatus (Slack / Discord / Telegram / pielāgotus kravas transformatorus) pievienoja `070_webhooks_kind_metadata.sql`.

## REST API

Visiem galapunktiem ir nepieciešama pārvaldības autentifikācija (`requireManagementAuth`).

| Gala punkts                     | Metode | Apraksts                                            |
| ------------------------------- | ------ | --------------------------------------------------- |
| `/api/webhooks`                 | GET    | Tīmekļa aizķeru saraksts (slēpti noslēpumi)         |
| `/api/webhooks`                 | POST   | Izveidojiet tīmekļa aizķeri                         |
| `/api/webhooks/[id]`            | GET    | Web aizķeres informācija (pilns noslēpums)          |
| `/api/webhooks/[id]`            | PUT    | Atjaunināt laukus                                   |
| `/api/webhooks/[id]`            | DELETE | Noņemt                                              |
| `/api/webhooks/[id]/test`       | POST   | Iedarbināt `test.ping` (nav atkārtotu mēģinājumu)   |
| `/api/webhooks/[id]/deliveries` | GET    | Nesenie piegādes mēģinājumi vienam tīmekļa aizķerei |
| `/api/webhooks/validate-url`    | POST   | Pirmslidojuma URL validācija (SSRF guard)           |

`GET /api/webhooks` maskē `<first 10 chars>...` noslēpumu, lai izvairītos no informācijas noplūdes saraksta lapās. Izmantojiet `[id]` GET kad jums patiešām ir nepieciešams noslēpums.

### Izveidojiet tīmekļa aizķeri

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

Ja `secret` ir izlaists, serveris ģenerē `whsec_<hex>` noslēpumu un atgriež to atbildē.

### Pārbaudiet tīmekļa aizķeri

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

Atgriež `{ delivered, status, error }`. Netiek mēģināts mēģināt — kas ir noderīgs, lai ātri pārbaudītu, vai uztvērējs pieņem lietderīgo slodzi un parakstu.

## Informācijas panelis

Informācijas paneļa lapa `/dashboard/webhooks` (skatiet
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) nodrošina:

- Tīmekļa aizķeru izveidi un rediģēšanu ar notikumu atlasītāju
- Statusa indikatoru (aktīvs / neaktīvs / ar kļūdu), kura pamatā ir `enabled`,
  `failure_count` un `last_status`
- Testa piegādi ar vienu klikšķi
- Manuālu ieslēgšanas/izslēgšanas slēdzi

## Derīgo datu piemēri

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

Lauku struktūras notikumiem, kas nav `test.ping`, nosaka izsaukuma vietas, kuras
tos emitē; uzskatiet objektu `data` par turpmāk saderīgu (pievienojiet laukus,
nepaļaujieties uz to neesamību).

## Labākā prakse

- **Pārbaudiet parakstu katrai piegādei**, izmantojot neapstrādāto pieprasījuma pamattekstu, — tas novērš
  viltotus POST pieprasījumus no ikviena, kurš uzmin jūsu tīmekļa aizķeres URL.
- **Atbildiet ar 2xx aptuveni 5 sekunžu laikā** — dispečera noildze ir 10 s. Lēni
  saņēmēji iztērēs atkārtotos mēģinājumus un palielinās `failure_count`.
- **Veidojiet apdarinātājus idempotentus** — atkārtoti mēģinājumi un piegādes semantika
  «vismaz vienreiz» nozīmē, ka iespējami dublikāti.
- **Abonējiet minimāli** — norādiet tikai tos notikumus, kurus faktiski patērējat; `"*"`
  palielinās izmaksas saņēmējiem, kurus jūs nekontrolējat.
- **Uzraugiet `failure_count`** — galapunkti tiek automātiski atspējoti pēc 10 secīgām
  kļūmēm; pēc saņēmēja salabošanas atiestatiet to, izsaucot `PUT /api/webhooks/[id]`
  ar `enabled: true`.
- **Periodiski mainiet noslēpumus** — ar `PUT` iestatiet jaunu `secret`, izvietojiet jauno vērtību
  saņēmējā un apstipriniet to, izmantojot testa galapunktu.

## Skatiet arī

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — pilna pārvaldības API saskarne
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — ķēdes pārtraucēja / nogaidīšanas perioda
  semantika pakalpojumu sniedzēju kļūmēm, kas tiek parādītas, izmantojot `request.failed`
- Pirmkods: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`

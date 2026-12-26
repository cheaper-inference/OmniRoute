# Webhooks (Eesti)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **Tõe allikas:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute saab käivitada platvormi sündmustel HTTP veebihaake. Kasutage neid Slack, PagerDuty, Datadogi, sisemiste hoiatusteenuste või mis tahes HTTP vastuvõtjaga integreerimiseks.

Dispetšer allkirjastab iga tarne tähisega HMAC-SHA256, proovib mööduvate tõrgete korral uuesti, jälgib kohaletoimetamise seisukorda veebihaagi kaupa ja keelab automaatselt lõpp-punktid, mis pidevalt ebaõnnestuvad.

## Toetatud sündmused

Tüüp `WebhookEvent` (`src/lib/webhooks/eventDescriptions.ts`) määratleb toetatud sündmused:

| Sündmus                   | Põleb, kui                                                                                                            |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `request.completed`       | Puhverserveri taotlus on edukalt lõpule viidud                                                                        |
| `request.failed`          | Puhverserveri taotlus nurjub pärast retries/fallback lõppu                                                            |
| `quota.exceeded`          | API klahv ületab budget/quota läve                                                                                    |
| `proxy.set_aside`         | Puhverserveri koguli liige jäetakse pärast korduvaid keeldumisi kõrvale (ainult üleminek)                             |
| `proxy.pool.exhausted`    | Iga puhverserveri kogumi liige on kõrvale jäetud                                                                      |
| `provider.reset_redeemed` | Panga lähtestamise automaatne rakendamine, mis on lunastatud lähtestamiskrediidi või Claude nädalaseansi lähtestamine |
| `provider.exhausted`      | Iga teenusepakkuja konto jahtub (maksimaalselt üks kord iga 10 minuti järel)                                          |
| `connection.auth_failed`  | Ühe konto autentimine ebaõnnestus või vajab uuesti autentimist (vajalik selgesõnaline tellimus)                       |
| `token.refresh_failed`    | OAuth märgi värskendamine teenusepakkuja ühenduse puhul ebaõnnestub (vajalik on selgesõnaline tellimus)               |
| `test.ping`               | Testi lõpp-punktis kasutatav sünteetiline sündmus                                                                     |

Tellimused aktsepteerivad tavaürituste jaoks `"*"`. Lisage `"token.refresh_failed"` selgesõnaliselt, et saada OAuth värskendusmärguandeid, sealhulgas `"*"` ga tellimisel. Värskendamismärguannetel on teenusepakkuja, ühenduse ID ja fikseeritud `refresh_failed` klassifikatsioon. Mandaadid ja ülesvoolu vea üksikasjad on välistatud.

> Märkus: dispetšeri API on juhtmega, kuid mõnede mitte-`test.ping` -sündmuste tootmiskõnekohad maanduvad endiselt. Kontrollige `grep dispatchEvent` et näha, millised teed teie versioonis praegu dispetšerit kutsuvad.

### `connection.auth_failed`

Nimetab pakkuja kogumi ühe konto (ühenduse), mille autentimine ebaõnnestus, nii et operaator saab teada tühistatud sisselogimisest, samal ajal kui ruuter teenindab kliente teistelt kontodelt. Kaks allikat saadavad selle:

- `stage: "request"`: reaalajas päring sai selle konto jaoks 401/403 autentimisotsuse ja ruuter liikus edasi. Kõige rohkem üks kord konto kohta iga 10 minuti järel. Taotlus, mille luba värskendati õigeaegselt ja mille uuesti proovimine õnnestus, ei saada midagi.
- `needsReauth: true`: konto olek teisaldati `expired` -sse (tagasi lükatud värskendusluba, puuduv värskendusluba, tühistatud sisselogimine). Saadetud üks kord episoodi kohta, kunagi ei eemaldatud; `stage` on `"request"`, kui reaalajas päring pargis konto ja `"refresh"` taustavärskenduste ja tervisekontrollide jaoks. Pensionile jäänud teenusepakkujast ei teatata.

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

`account` on ühenduse kuvatav nimi või selle maskeeritud e-posti aadress. `code` on lühike masinkood (ülesvoolu veakood või OmniRoute veaklass); vaba tekst jäetakse välja. Kasulik koormus ei kanna kunagi märke, värskendusmärke ega ülesvoolu vastusekehi.

Sarnaselt `token.refresh_failed` ei kata seda sündmust `*` tellimus: veebihaak võtab selle vastu ainult siis, kui selle sündmuste loendi nimi on `connection.auth_failed`.

## Arhitektuur

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

Töötaja alustab Node.js serveriga ja jätkab ootel tarneid pärast taaskäivitamist. Iga järjekorras oleva tarne puhul on kõigil katsetel sama `X-Webhook-Id`. Taaskäivitamine pärast seda, kui vastuvõtja on taotluse vastu võtnud ja enne SQLite salvestamist, võib põhjustada duplikaadi. Vastuvõtjad saavad dubleerimiseks kasutada ID.

## HMAC allkirjastamine

Kui veebihaagil on `secret`, allkirjastab OmniRoute JSON keha ja saadab:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> Päise nimed kasutavad `X-Webhook-*` eesliidet (mitte `X-OmniRoute-*`). Allkirja väärtus on `sha256=<hex>` — kontrollige täielikku eesliidet.

Kui `createWebhook` kutsutakse ilma saladuseta, genereerib DB moodul ühe (`whsec_<48 hex>`), nii et kõik veebihaagid allkirjastatakse vaikimisi.

### Vastuvõtja kontrollimine

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

Kontrollige alati vastu** toores** päringu sisu enne JSON sõelumist.

## Uuesti proovimise ja ebaõnnestumise eeskirjad

Järjekorras olevad tarned kasutavad järgmist poliitikat:

- 10-sekundiline ajalõpp katse kohta (`AbortController`).
- HTTP 2xx loetakse õnnestunuks.
- HTTP 4xx ja blokeeritud sihtkohad ebaõnnestuvad ilma uuesti proovimata. Ümbersuunamisi kontrollib väljaminev URL valvur igal hüppel.
- HTTP 5xx ja võrguvigu proovitakse uuesti eksponentsiaalse tagasilöögiga: `2^attempt * 1000 ms` (1s, 2s, 4s).
- Pärast nelja katset registreeritakse tarne ebaõnnestunuks.
- Iga tarne värskendab `last_triggered_at`, `last_status` ja kas lähtestab või suurendab `failure_count`.
- `failure_count >= 10` -ga veebihaak on automaatselt keelatud.

## Andmebaas

Tabel `webhooks` (migratsioon `011_webhooks.sql`):

| Veerg               | Tüüp    | Märkmed                                                        |
| ------------------- | ------- | -------------------------------------------------------------- |
| `id`                | TEXT PK | UUID                                                           |
| `url`               | TEXT    | Sihtkoht URL                                                   |
| `events`            | TEXT    | JSON massiiv; vaikimisi `["*"]`                                |
| `secret`            | TEXT    | HMAC secret (genereeritakse automaatselt, kui seda pole antud) |
| `enabled`           | INT     | 0/1; vaikimisi 1                                               |
| `description`       | TEXT    | Valikuline inimese silt                                        |
| `created_at`        | TEXT    | `datetime('now')`                                              |
| `last_triggered_at` | TEXT    | Uuendatakse igal tarnekatsel                                   |
| `last_status`       | INT     | viimase katse HTTP olek (0 = võrk)                             |
| `failure_count`     | INT     | Lähtestab 0 edu korral, + 1 ebaõnnestumise korral              |

Kui tarne jõuab lõpptulemuseni, säilitatakse kohaletoimetamise ajalugu lisaks `webhooks` rea koondloenduritele ka spetsiaalses `webhook_deliveries` tabelis (migratsiooni `069_webhook_deliveries.sql`). Tabel `webhook_delivery_queue` salvestab ootel olevad kasulikud koormused, katsete loendused ja uuesti proovimise ajakavad kuni lõpetamiseni. Kind metaandmed (Slack / Discord / Telegram / custom payload transformers) lisas `070_webhooks_kind_metadata.sql`.

## REST API

Kõik lõpp-punktid nõuavad haldamise autentimist (`requireManagementAuth`).

| Lõpp-punkt                      | meetod | Kirjeldus                                 |
| ------------------------------- | ------ | ----------------------------------------- |
| `/api/webhooks`                 | GET    | Veebihaagide loend (saladused varjatud)   |
| `/api/webhooks`                 | POST   | Loo veebihaak                             |
| `/api/webhooks/[id]`            | GET    | Veebihaagi üksikasjad (täielik saladus)   |
| `/api/webhooks/[id]`            | PUT    | Värskenda väljad                          |
| `/api/webhooks/[id]`            | DELETE | Eemalda                                   |
| `/api/webhooks/[id]/test`       | POST   | Käivitage `test.ping` (ei proovi uuesti)  |
| `/api/webhooks/[id]/deliveries` | GET    | Ühe veebihaagi hiljutised edastamiskatsed |
| `/api/webhooks/validate-url`    | POST   | Lennueelne URL valideerimine (SSRF valve) |

`GET /api/webhooks` varjab `<first 10 chars>...` saladust, et vältida loendilehtedele lekkimist. Kasutage `[id]` GET kui teil on tegelikult saladust vaja.

### Loo veebihaak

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

Kui `secret` jäetakse välja, genereerib server `whsec_<hex>` saladuse ja tagastab selle vastuses.

### Testige veebihaagi

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

Tagastab `{ delivered, status, error }`. Korduskatseid ei üritata. — on kasulik kiireks kinnitamiseks, et vastuvõtja aktsepteerib kasulikku lasti ja allkirja.

## Juhtpaneel

Juhtpaneeli leht aadressil `/dashboard/webhooks` (vt
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) võimaldab:

- Luua ja muuta webhook'e sündmuste valijaga
- Kuvada olekuindikaatorit (aktiivne / mitteaktiivne / veaga), mis põhineb väljadel `enabled`,
  `failure_count` ja `last_status`
- Saata testpäringu ühe klõpsuga
- Käsitsi lubada või keelata

## Päringu sisu näited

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

Muude kui `test.ping` sündmuste väljade struktuuri määravad neid väljastavad
väljakutsumiskohad; käsitlege objekti `data` edasiühilduvana (lisage välju, ärge eeldage
nende puudumist).

## Parimad tavad

- **Kontrollige iga edastuse signatuuri** töötlemata sisu põhjal — see takistab
  võltsitud POST-päringuid kõigilt, kes teie webhook'i URL-i ära arvavad.
- **Vastake 2xx-koodiga umbes 5 sekundi jooksul** — dispetšer katkestab päringu 10 sekundi pärast. Aeglased
  vastuvõtjad kulutavad korduskatseid ja suurendavad `failure_count` väärtust.
- **Muutke töötlejad idempotentseks** — korduskatsed ja vähemalt ühe edastuse semantika
  tähendavad, et duplikaadid on võimalikud.
- **Tellige minimaalselt** — loetlege ainult sündmused, mida tegelikult kasutate; `"*"`
  suurendab teie kontrolli alt väljas olevate vastuvõtjate kulusid.
- **Jälgige välja `failure_count`** — lõpp-punktid keelatakse automaatselt pärast 10 järjestikust
  tõrget; pärast vastuvõtja parandamist lähtestage see, kutsudes välja `PUT /api/webhooks/[id]`
  väärtusega `enabled: true`.
- **Vahetage saladusi regulaarselt** — saatke `PUT`-päring uue `secret` väärtusega, juurutage uus väärtus
  vastuvõtjasse ja kontrollige seda testimise lõpp-punkti kaudu.

## Vaadake ka

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — haldus-API täielik liides
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — teenusepakkuja tõrgete taga olevad circuit breaker'i / cooldown'i
  semantikad, mis avalduvad sündmuse `request.failed` kaudu
- Lähtekood: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`

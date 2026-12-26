# Webhooks (Suomi)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **Totuuden lähde:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute voi käynnistää HTTP webhookeja alustatapahtumissa. Käytä niitä integroidaksesi Slack:n, PagerDuty, Datadogin, sisäisten hälytyspalvelujen tai minkä tahansa HTTP vastaanottimen kanssa.

Välittäjä allekirjoittaa jokaisen toimituksen HMAC-SHA256:lla, yrittää uudelleen ohimenevien vikojen yhteydessä, seuraa toimituksen tilaa webhook-kohtaisesti ja poistaa automaattisesti käytöstä päätepisteet, jotka epäonnistuvat jatkuvasti.

## Tuetut tapahtumat

`WebhookEvent` -tyyppi (`src/lib/webhooks/eventDescriptions.ts`) määrittää tuetut tapahtumat:

| Tapahtuma                 | Syttyy kun                                                                                                                 |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `request.completed`       | Välityspalvelinpyyntö valmistuu onnistuneesti                                                                              |
| `request.failed`          | Välityspalvelinpyyntö epäonnistuu kaiken retries/fallback jälkeen                                                          |
| `quota.exceeded`          | API -näppäin ylittää budget/quota -kynnyksen                                                                               |
| `proxy.set_aside`         | Välityspalvelimen jäsen erotetaan toistuvien kieltäytymisten jälkeen (vain siirtyminen)                                    |
| `proxy.pool.exhausted`    | Jokainen välityspalvelimen laajuuden jäsen on varattu                                                                      |
| `provider.reset_redeemed` | Käytä automaattisesti pankin palautuksia, jotka lunastivat palautushyvityksen tai Claude viikoittaisen istunnon nollauksen |
| `provider.exhausted`      | Jokainen palveluntarjoajan tili jäähtyy (korkeintaan kerran per palveluntarjoaja 10 minuutin välein)                       |
| `connection.auth_failed`  | Yhden tilin todennus epäonnistui tai se vaatii uudelleentodennuksen (edellyttää nimenomaista tilausta)                     |
| `token.refresh_failed`    | OAuth -tunnuksen päivitys epäonnistuu palveluntarjoajan yhteydessä (edellyttää nimenomaista tilausta)                      |
| `test.ping`               | Testin päätepisteen käyttämä synteettinen tapahtuma                                                                        |

Tilaukset hyväksyvät `"*"` vakiotapahtumiin. Lisää `"token.refresh_failed"` nimenomaisesti saadaksesi OAuth -päivityshälytyksiä, mukaan lukien tilattaessa `"*"`. Päivityshälytykset sisältävät palveluntarjoajan, yhteyden ID ja kiinteän `refresh_failed` -luokituksen. Tunnistetiedot ja alkuvirran virhetiedot eivät sisälly.

> Huomautus: API lähettäjä on langallinen, mutta joidenkin muiden kuin `test.ping` -tapahtumien tuotantokutsupaikat laskeutuvat edelleen. Tarkista `grep dispatchEvent` nähdäksesi, mitkä polut kutsuvat tällä hetkellä julkaisusi lähettäjää.

### `connection.auth_failed`

Nimeä palveluntarjoajapoolin yhden tilin (yhteyden), jonka todennus epäonnistui, joten operaattori saa tietää peruutetusta kirjautumisesta samalla, kun reititin palvelee asiakkaita muilta tileiltä. Kaksi lähdettä lähettää sen:

- `stage: "request"`: live-pyyntö sai 401/403 -todennuspäätöksen tälle tilille ja reititin siirtyi eteenpäin. Korkeintaan kerran tiliä kohden 10 minuutin välein. Pyyntö, jonka tunnus päivitettiin ajoissa ja jonka uudelleenyritys onnistui, ei lähetä mitään.
- `needsReauth: true`: tilin tila on siirretty `expired` :hen (hylätty päivitystunnus, puuttuva päivitystunnus, peruutettu kirjautuminen). Lähetetty kerran per jakso, ei koskaan poistettu; `stage` on `"request"`, kun live-pyyntö pysäköi tilin, ja `"refresh"` taustapäivityksiä ja terveystarkastuksia varten. Eläkkeellä olevaa palveluntarjoajaa ei ilmoiteta.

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

`account` on yhteyden näyttönimi tai sen peitetty sähköposti. `code` on lyhyt konekoodi (ylävirran virhekoodi tai OmniRoute:n virheluokka); vapaa teksti jätetään pois. Hyötykuorma ei koskaan sisällä tunnuksia, virkistystunnuksia tai ylävirran vastauskappaleita.

Kuten `token.refresh_failed`, tämä tapahtuma ei kuulu `*` -tilauksen piiriin: webhook vastaanottaa sen vain, kun sen tapahtumaluettelon nimi on `connection.auth_failed`.

## Arkkitehtuuri

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

Työntekijä aloittaa Node.js -palvelimella ja jatkaa odottavia toimituksia uudelleenkäynnistyksen jälkeen. Jokaisella jonossa olevalla toimituksella on sama `X-Webhook-Id` kaikissa yrityksissä. Uudelleenkäynnistys sen jälkeen, kun vastaanotin on hyväksynyt pyynnön ja ennen kuin SQLite tallentaa tuloksen, voi aiheuttaa kaksoiskappaleen. Vastaanottimet voivat käyttää ID kopioiden poistamiseen.

## HMAC-allekirjoitus

Kun webhookilla on `secret`, OmniRoute allekirjoittaa JSON-rungon ja lähettää seuraavat otsakkeet:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <tapahtuma>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<heksadesimaalinen HMAC-SHA256(secret, body)>
```

> Otsakkeiden nimissä käytetään `X-Webhook-*`-etuliitettä (ei `X-OmniRoute-*`). Allekirjoituksen
> arvo on `sha256=<hex>` — tarkista koko etuliite.

Jos `createWebhook`-funktiota kutsutaan ilman salaisuutta, tietokantamoduuli luo sellaisen
(`whsec_<48 hex>`), joten kaikki webhookit allekirjoitetaan oletusarvoisesti.

### Tarkistaminen vastaanottimessa

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

Tarkista allekirjoitus aina **raakaa** pyyntörunkoa vasten ennen JSON-jäsennystä.

## Uudelleenyritys- ja epäonnistumiskäytäntö

Jonossa olevissa toimituksissa käytetään seuraavaa käytäntöä:

- 10 sekunnin aikakatkaisu yritystä kohden (`AbortController`).
- HTTP 2xx lasketaan menestykseksi.
- HTTP 4xx ja estetyt kohteet epäonnistuvat ilman uudelleenyritystä. Lähtevän URL -suoja tarkistaa uudelleenohjaukset jokaisen hypyn kohdalla.
- HTTP 5xx ja verkkovirheet yritetään uudelleen eksponentiaalisella perääntymisellä: `2^attempt * 1000 ms` (1s, 2s, 4s).
- Neljän yrityksen jälkeen toimitus kirjataan epäonnistuneeksi.
- Jokainen toimitus päivittää `last_triggered_at`, `last_status` ja joko nollaa tai lisää `failure_count`.
- Webhook, jossa on `failure_count >= 10` poistetaan automaattisesti käytöstä.

## Tietokanta

Taulukko `webhooks` (siirto `011_webhooks.sql`):

| Sarake              | Tyyppi  | Huomautuksia                                                |
| ------------------- | ------- | ----------------------------------------------------------- |
| `id`                | TEXT PK | UUID                                                        |
| `url`               | TEXT    | Kohde URL                                                   |
| `events`            | TEXT    | JSON array; oletus `["*"]`                                  |
| `secret`            | TEXT    | HMAC secret (generoitu automaattisesti, jos sitä ei anneta) |
| `enabled`           | INT     | 0/1; oletusarvo on 1                                        |
| `description`       | TEXT    | Valinnainen ihmismerkki                                     |
| `created_at`        | TEXT    | `datetime('now')`                                           |
| `last_triggered_at` | TEXT    | Päivitetään jokaisella toimitusyrityksellä                  |
| `last_status`       | INT     | viimeisen yrityksen HTTP -tila (0 = -verkko)                |
| `failure_count`     | INT     | Palautuu 0:aan onnistuessa, + 1:een epäonnistuessa          |

Toimitushistoria säilyy erillisessä `webhook_deliveries` taulukossa (migration `069_webhook_deliveries.sql`), kun toimitus saavuttaa lopullisen tuloksen, `webhooks` -rivin aggregaattilaskurien lisäksi. `webhook_delivery_queue` -taulukko tallentaa odottavat hyötykuormat, yritysmäärät ja uudelleenyritysten aikataulut loppuun asti. `070_webhooks_kind_metadata.sql` lisäsi lajin metatiedot (Slack / Discord / Telegram / custom payload transformers).

## REST API

Kaikki päätepisteet vaativat hallinnan todennuksen (`requireManagementAuth`).

| Päätepiste                      | Menetelmä | Kuvaus                                              |
| ------------------------------- | --------- | --------------------------------------------------- |
| `/api/webhooks`                 | GET       | Luettelo webhookit (salaisuudet peitetty)           |
| `/api/webhooks`                 | POST      | Luo webhook                                         |
| `/api/webhooks/[id]`            | GET       | Webhook-tiedot (täysi salaisuus)                    |
| `/api/webhooks/[id]`            | PUT       | Päivitä kentät                                      |
| `/api/webhooks/[id]`            | DELETE    | Poistaa                                             |
| `/api/webhooks/[id]/test`       | POST      | Ammu `test.ping` (ei uudelleenyrityksiä)            |
| `/api/webhooks/[id]/deliveries` | GET       | Viimeaikaiset toimitusyritykset yhdelle webhookille |
| `/api/webhooks/validate-url`    | POST      | Lentoa edeltävä URL vahvistus (SSRF guard)          |

`GET /api/webhooks` peittää `<first 10 chars>...` :n salaisuuden, jotta se ei vuotaisi listaussivuille. Käytä `[id]` GET, kun todella tarvitset salaisuuden.

### Luo webhook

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

Jos `secret` jätetään pois, palvelin luo `whsec_<hex>` salaisuuden ja palauttaa sen vastauksessa.

### Testaa webhookia

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

Palauttaa `{ delivered, status, error }`. Uudelleenyrityksiä ei yritetä. — on hyödyllinen nopeassa varmentamisessa, että vastaanotin hyväksyy hyötykuorman ja allekirjoituksen.

## Hallintapaneeli

Hallintapaneelin sivu polussa `/dashboard/webhooks` (katso
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) tarjoaa seuraavat toiminnot:

- Webhookien luominen ja muokkaaminen tapahtumavalitsimella
- Tilan ilmaisin (aktiivinen / ei-aktiivinen / virhetilassa), joka perustuu arvoihin `enabled`,
  `failure_count` ja `last_status`
- Testitoimitus yhdellä napsautuksella
- Manuaalinen käyttöönotto- ja käytöstäpoistokytkin

## Hyötykuormaesimerkit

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

Muiden kuin `test.ping`-tapahtumien kenttien rakenteet määräytyvät ne lähettävien
kutsukohtien mukaan. Käsittele `data`-objektia eteenpäin yhteensopivana (kenttiä
voidaan lisätä, älä luota niiden puuttumiseen).

## Parhaat käytännöt

- **Vahvista allekirjoitus jokaisella toimituskerralla** raakaa runkoa vasten — tämä estää
  väärennetyt POST-pyynnöt henkilöiltä, jotka arvaavat webhookisi URL-osoitteen.
- **Vastaa 2xx-koodilla noin 5 sekunnin kuluessa** — lähetin aikakatkaisee pyynnön 10 sekunnin
  kuluttua. Hitaat vastaanottajat kuluttavat uudelleenyrityksiä ja kasvattavat `failure_count`-arvoa.
- **Tee käsittelijöistä idempotentteja** — uudelleenyritykset ja vähintään kerran tapahtuvan
  toimituksen semantiikka tarkoittavat, että kaksoiskappaleet ovat mahdollisia.
- **Tilaa vain välttämättömät tapahtumat** — luettele ainoastaan tapahtumat, joita todella käytät;
  `"*"` lisää kuormitusta vastaanottajille, joita et hallitse.
- **Seuraa `failure_count`-arvoa** — päätepisteet poistetaan automaattisesti käytöstä 10 peräkkäisen
  epäonnistumisen jälkeen. Nollaa laskuri korjattuasi vastaanottajan kutsumalla
  `PUT /api/webhooks/[id]` arvolla `enabled: true`.
- **Vaihda salaisuudet säännöllisesti** — aseta uusi `secret` `PUT`-pyynnöllä, ota uusi arvo
  käyttöön vastaanottajassa ja vahvista toimivuus testipäätepisteen kautta.

## Katso myös

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — hallinta-API:n koko rajapinta
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — palveluntarjoajien virheiden taustalla
  oleva piirikatkaisimen ja jäähdytysajan semantiikka, joka näkyy `request.failed`-tapahtumina
- Lähdekoodi: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`

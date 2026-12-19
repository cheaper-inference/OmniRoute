# Webhooks (Hrvatski)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **Izvor istine:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute može aktivirati HTTP webhookove na događajima platforme. Koristite ih za integraciju sa Slack, PagerDuty, Datadog, internim servisima za uzbunjivanje ili bilo kojim HTTP prijemnikom.

Dispečer potpisuje svaku isporuku pomoću HMAC-SHA256, ponovno pokušava kod prolaznih kvarova, prati ispravnost isporuke po web-dojavniku i automatski onemogućuje krajnje točke koje stalno ne uspijevaju.

## Podržani događaji

Vrsta `WebhookEvent` (`src/lib/webhooks/eventDescriptions.ts`) definira podržane događaje:

| Događaj                   | Pali kada                                                                                                                            |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `request.completed`       | Proxy zahtjev uspješno je dovršen                                                                                                    |
| `request.failed`          | Proxy zahtjev ne uspijeva nakon svih retries/fallback                                                                                |
| `quota.exceeded`          | Ključ API prelazi prag budget/quota                                                                                                  |
| `proxy.set_aside`         | Član proxy skupa izdvaja se nakon opetovanih odbijanja (samo prijelaz)                                                               |
| `proxy.pool.exhausted`    | Svaki član opsega proxy skupa je izdvojen                                                                                            |
| `provider.reset_redeemed` | Automatska primjena bankovnih resetiranja iskoristio je kredit za resetiranje ili resetiranje tjedne sesije Claude                   |
| `provider.exhausted`      | Svaki račun pružatelja se hladi (najviše jednom po pružatelju svakih 10 minuta)                                                      |
| `connection.auth_failed`  | Jedan račun nije prošao provjeru autentičnosti ili mu je potrebna ponovna provjera autentičnosti (potrebna je eksplicitna pretplata) |
| `token.refresh_failed`    | Osvježavanje OAuth tokena ne uspijeva za vezu pružatelja usluga (potrebna je eksplicitna pretplata)                                  |
| `test.ping`               | Sintetički događaj koji koristi krajnja točka testa                                                                                  |

Pretplate prihvaćaju `"*"` za standardne događaje. Eksplicitno dodajte `"token.refresh_failed"` za primanje upozorenja o osvježavanju OAuth, uključujući pretplatu putem `"*"`. Upozorenja o osvježavanju nose davatelja, vezu ID i fiksnu `refresh_failed` klasifikaciju. Isključeni su vjerodajnice i pojedinosti o pogrešci uzvodnog toka.

> Napomena: dispečerska API je ožičena, ali proizvodne pozivne stranice za neke događaje koji nisu `test.ping` još uvijek slijeću. Provjerite `grep dispatchEvent` da vidite koji putovi trenutno pozivaju otpremnika u vašem izdanju.

### `connection.auth_failed`

Imenuje jedan račun (vezu) skupa pružatelja koji nije uspio provjeru autentičnosti, tako da operater doznaje za opozvanu prijavu dok usmjerivač nastavlja posluživati klijente s drugih računa. Šalju ga dva izvora:

- `stage: "request"`: zahtjev uživo dobio je 401/403 auth presudu za ovaj račun i ruter je krenuo dalje. Najviše jednom po računu svakih 10 minuta. Zahtjev čiji je token osvježen na vrijeme i čiji je ponovni pokušaj uspio ne šalje ništa.
- `needsReauth: true`: status računa premješten na `expired` (odbijen token za osvježavanje, token za osvježavanje koji nedostaje, opozvana prijava). Šalje se jednom po epizodi, nikada se ne deduplicira; `stage` je `"request"` kada je zahtjev uživo parkirao račun i `"refresh"` za pozadinsko osvježavanje i provjeru stanja. Nije prijavljen davatelj u mirovini.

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

`account` je naziv za prikaz veze ili njezina maskirana e-pošta. `code` je kratki strojni kod (uzvodni kod greške ili OmniRoute-ova klasa greške); slobodan tekst je izbačen. Korisni teret nikada ne nosi tokene, tokene za osvježavanje ili uzvodna tijela odgovora.

Kao i `token.refresh_failed`, ovaj događaj nije pokriven pretplatom na `*` : webhook ga prima samo kada njegov popis događaja imenuje `connection.auth_failed`.

## Arhitektura

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

Radnik počinje sa Node.js poslužiteljem i nastavlja s isporukama na čekanju nakon ponovnog pokretanja. Svaka isporuka u redu čekanja nosi isti `X-Webhook-Id` pri svim pokušajima. Ponovno pokretanje nakon što primatelj prihvati zahtjev i prije nego što SQLite zabilježi rezultat može uzrokovati duplikat. Primatelji mogu koristiti ID za uklanjanje duplikata.

## Potpisivanje HMAC-om

Kada webhook ima `secret`, OmniRoute potpisuje JSON tijelo i šalje:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <događaj>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<heksadecimalni HMAC-SHA256(tajna, tijelo)>
```

> Nazivi zaglavlja koriste prefiks `X-Webhook-*` (ne `X-OmniRoute-*`). Vrijednost potpisa
> je `sha256=<hex>` — provjerite cijeli prefiks.

Ako se `createWebhook` pozove bez tajne, DB modul generira jednu
(`whsec_<48 hex>`) pa su svi webhookovi prema zadanim postavkama potpisani.

### Provjera na primatelju

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

Uvijek provjeravajte prema **sirovom** tijelu zahtjeva, prije bilo kakvog parsiranja JSON-a.

## Politika ponovnog pokušaja i neuspjeha

Isporuke u redu čekanja koriste sljedeća pravila:

- 10 sekundi čekanja po pokušaju (`AbortController`).
- HTTP 2xx računa se kao uspjeh.
- HTTP 4xx i blokirana odredišta ne uspijevaju bez ponovnog pokušaja. Preusmjeravanja provjerava izlazni URL čuvar pri svakom skoku.
- HTTP 5xx i mrežne pogreške pokušavaju se ponovno s eksponencijalnim odmakom: `2^attempt * 1000 ms` (1s, 2s, 4s).
- Nakon četiri pokušaja isporuka se bilježi kao neuspjela.
- Svaka isporuka ažurira `last_triggered_at`, `last_status` i ili resetira ili povećava `failure_count`.
- Webhook sa `failure_count >= 10` automatski je onemogućen.

## Baza podataka

Tablica `webhooks` (migracija `011_webhooks.sql`):

| stupac              | Tip     | Bilješke                                                 |
| ------------------- | ------- | -------------------------------------------------------- |
| `id`                | TEXT PK | UUID                                                     |
| `url`               | TEXT    | Odredište URL                                            |
| `events`            | TEXT    | JSON niz; zadani `["*"]`                                 |
| `secret`            | TEXT    | HMAC tajna (automatski generirana ako nije dana)         |
| `enabled`           | INT     | 0/1; zadano je 1                                         |
| `description`       | TEXT    | Izborna ljudska oznaka                                   |
| `created_at`        | TEXT    | `datetime('now')`                                        |
| `last_triggered_at` | TEXT    | Ažurira se pri svakom pokušaju isporuke                  |
| `last_status`       | INT     | HTTP status posljednjeg pokušaja (0 = mreža)             |
| `failure_count`     | INT     | Resetira na 0 u slučaju uspjeha, + 1 u slučaju neuspjeha |

Povijest isporuke čuva se u namjenskoj tablici `webhook_deliveries` (migracija `069_webhook_deliveries.sql`) kada isporuka dosegne konačni ishod, uz skupne brojače u retku `webhooks`. Tablica `webhook_delivery_queue` pohranjuje korisne podatke na čekanju, broj pokušaja i rasporede ponovnih pokušaja do završetka. Metapodatke vrste (Slack / Discord / Telegram / prilagođeni transformatori nosivosti) dodao je `070_webhooks_kind_metadata.sql`.

## REST API

Sve krajnje točke zahtijevaju autorizaciju upravljanja (`requireManagementAuth`).

| Krajnja točka                   | metoda | Opis                                            |
| ------------------------------- | ------ | ----------------------------------------------- |
| `/api/webhooks`                 | GET    | Popis webdojavnika (maskirane tajne)            |
| `/api/webhooks`                 | POST   | Stvorite web-dojavnik                           |
| `/api/webhooks/[id]`            | GET    | Pojedinosti o web-dojavniku (potpuna tajna)     |
| `/api/webhooks/[id]`            | PUT    | Ažurirajte polja                                |
| `/api/webhooks/[id]`            | DELETE | Ukloniti                                        |
| `/api/webhooks/[id]/test`       | POST   | Ispali `test.ping` (bez ponovnih pokušaja)      |
| `/api/webhooks/[id]/deliveries` | GET    | Nedavni pokušaji isporuke za jedan web-dojavnik |
| `/api/webhooks/validate-url`    | POST   | URL validacija prije leta (SSRF čuvar)          |

`GET /api/webhooks` maskira tajnu za `<first 10 chars>...` kako bi se izbjeglo curenje na stranicama popisa. Koristite `[id]` GET kada stvarno trebate tajnu.

### Stvorite web-dojavnik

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

Ako je `secret` izostavljen, poslužitelj generira `whsec_<hex>` tajnu i vraća je u odgovoru.

### Testiraj webdojavnik

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

Vraća `{ delivered, status, error }`. Nema ponovnih pokušaja — korisno za brzu provjeru prihvaća li primatelj korisni teret i potpis.

## Nadzorna ploča

Stranica nadzorne ploče na `/dashboard/webhooks` (pogledajte
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) omogućuje:

- Stvaranje/uređivanje webhookova s izbornikom događaja
- Pokazatelj statusa (aktivan / neaktivan / s pogreškom) na temelju vrijednosti `enabled`,
  `failure_count` i `last_status`
- Testnu isporuku jednim klikom
- Ručno uključivanje/isključivanje

## Primjeri korisnog sadržaja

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
    "message": "Testna isporuka webhooka iz OmniRoutea",
    "webhookId": "<uuid>"
  }
}
```

Strukture polja za događaje koji nisu `test.ping` definirane su mjestima poziva koja ih
emitiraju; objekt `data` smatrajte kompatibilnim s budućim verzijama (dodajte polja, nemojte se oslanjati na
njihovu odsutnost).

## Najbolje prakse

- **Provjerite potpis pri svakoj isporuci** u odnosu na neobrađeno tijelo — time se sprječavaju
  lažirani POST zahtjevi od bilo koga tko pogodi URL vašeg webhooka.
- **Odgovorite statusom 2xx unutar ~5 sekundi** — dispečer prekida čekanje nakon 10 s. Spori
  primatelji trošit će ponovne pokušaje i povećavati `failure_count`.
- **Učinite rukovatelje idempotentnima** — ponovni pokušaji i semantika isporuke najmanje jednom
  znače da su duplikati mogući.
- **Pretplaćujte se minimalno** — navedite samo događaje koje doista obrađujete; `"*"` će
  povećati troškove na primateljima koje ne kontrolirate.
- **Pratite `failure_count`** — krajnje točke automatski se onemogućuju nakon 10 uzastopnih
  neuspjeha; ponovno ih postavite pozivom `PUT /api/webhooks/[id]` s `enabled: true`
  nakon ispravka primatelja.
- **Povremeno rotirajte tajne** — pošaljite novi `secret` metodom `PUT`, implementirajte novu vrijednost
  na primatelju i potvrdite je putem testne krajnje točke.

## Pogledajte i

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — cjelovito sučelje API-ja za upravljanje
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — semantika prekidača strujnog kruga / razdoblja čekanja
  iza neuspjeha pružatelja prikazanih putem `request.failed`
- Izvor: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`

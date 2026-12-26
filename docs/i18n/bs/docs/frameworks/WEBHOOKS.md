# Webhooks (Bosanski)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **Izvor istine:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute može pokrenuti HTTP webhookove na događajima platforme. Koristite ih za integraciju sa Slack, PagerDuty, Datadog, internim servisima za upozorenje ili bilo kojim HTTP prijemnikom.

Dispečer potpisuje svaku isporuku sa HMAC-SHA256, pokušava ponovo u slučaju prolaznih kvarova, prati zdravlje isporuke po webhooku i automatski onemogućuje krajnje tačke koje i dalje ne uspijevaju.

## Podržani događaji

Tip `WebhookEvent` (`src/lib/webhooks/eventDescriptions.ts`) definira podržane događaje:

| Događaj                   | Pali kada                                                                                                                      |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `request.completed`       | Proxy zahtjev je uspješno završen                                                                                              |
| `request.failed`          | Proxy zahtjev ne uspijeva nakon svih retries/fallback                                                                          |
| `quota.exceeded`          | API ključ prelazi budget/quota prag                                                                                            |
| `proxy.set_aside`         | Član skupa proksija se izdvaja nakon ponovljenih odbijanja (samo prijelaz)                                                     |
| `proxy.pool.exhausted`    | Svaki član opsega proxy pool-a je izdvojen                                                                                     |
| `provider.reset_redeemed` | Automatska primjena bankovnih poništavanja iskoristila je kredit za poništavanje ili resetiranje Claude sedmične sesije        |
| `provider.exhausted`      | Svaki račun provajdera se hladi (najviše jednom po provajderu svakih 10 minuta)                                                |
| `connection.auth_failed`  | Jedan račun nije uspio u autentifikaciji ili mu je potrebna ponovna provjera autentičnosti (potrebna je eksplicitna pretplata) |
| `token.refresh_failed`    | Osvježavanje OAuth tokena nije uspjelo za vezu provajdera (potrebna je eksplicitna pretplata)                                  |
| `test.ping`               | Sintetički događaj koji koristi krajnja točka testa                                                                            |

Pretplate prihvataju `"*"` za standardne događaje. Eksplicitno dodajte `"token.refresh_failed"` za primanje upozorenja o osvježavanju OAuth, uključujući i kada se pretplatite na `"*"`. Upozorenja o osvježavanju nose provajdera, vezu ID i fiksnu `refresh_failed` klasifikaciju. Isključuju se vjerodajnice i detalji o grešci u uzvodnom toku.

> Napomena: dispečer API je povezan, ali proizvodne pozivne lokacije za neke od događaja koji nisu `test.ping` još uvijek slijeću. Provjerite `grep dispatchEvent` da vidite koje staze trenutno pozivaju dispečera u vašem izdanju.

### `connection.auth_failed`

Imenuje jedan nalog (vezu) skupa provajdera koji nije uspeo u autentifikaciji, tako da operater sazna za opozvanu prijavu dok ruter nastavlja da opslužuje klijente sa drugih naloga. Šalju ga dva izvora:

- `stage: "request"`: zahtjev uživo je dobio 401/403 auth presudu za ovaj račun i ruter je krenuo dalje. Najviše jednom po računu svakih 10 minuta. Zahtjev čiji je token osvježen na vrijeme i čiji je ponovni pokušaj uspio ne šalje ništa.
- `needsReauth: true`: status naloga premješten na `expired` (odbijen token za osvježavanje, token za osvježavanje nedostaje, opozvana prijava). Šalje se jednom po epizodi, nikad ne dedupirano; `stage` je `"request"` kada je zahtjev uživo parkirao račun i `"refresh"` za pozadinsko osvježavanje i zdravstvene provjere. Penzionisani provajder nije prijavljen.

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

`account` je ime za prikaz veze ili njen maskirani email. `code` je kratak mašinski kod (uzvodni kod greške ili OmniRoute klasa greške); slobodni tekst je izbačen. Korisni teret nikada ne nosi tokene, tokene za osvježavanje ili tijela odgovora uzvodno.

Kao i `token.refresh_failed`, ovaj događaj nije pokriven `*` pretplatom: webhook ga prima samo kada njegova lista događaja ima naziv `connection.auth_failed`.

## Arhitektura

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

Radnik počinje sa Node.js serverom i nastavlja isporuke na čekanju nakon ponovnog pokretanja. Svaka isporuka u redu čekanja nosi isti `X-Webhook-Id` za sve pokušaje. Ponovno pokretanje nakon što primatelj prihvati zahtjev i prije nego što SQLite snimi rezultat može uzrokovati duplikat. Prijemnici mogu koristiti ID za uklanjanje duplikata.

## HMAC potpisivanje

Kada webhook ima `secret`, OmniRoute potpisuje JSON tijelo i šalje:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> Nazivi zaglavlja koriste `X-Webhook-*` prefiks (ne `X-OmniRoute-*`). Vrijednost potpisa je `sha256=<hex>` — verifikujte puni prefiks.

Ako se `createWebhook` pozove bez tajne, DB modul generiše jednu (`whsec_<48 hex>`) tako da su svi webhook-ovi podrazumijevano potpisani.

### Verifikacija na primaocu

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

Uvijek verifikujte protiv **sirovog** (raw) tijela zahtjeva, prije bilo kakvog JSON parsiranja.

## Politika ponovnog pokušaja i neuspjeha

Isporuke na čekanju koriste sljedeću politiku:

- 10 sekundi timeout po pokušaju (`AbortController`).
- HTTP 2xx se računa kao uspjeh.
- HTTP 4xx i blokirana odredišta ne uspijevaju bez ponovnog pokušaja. Preusmjeravanja provjerava izlazni URL čuvar na svakom skoku.
- HTTP 5xx i mrežne greške se ponovo pokušavaju s eksponencijalnim povlačenjem: `2^attempt * 1000 ms` (1s, 2s, 4s).
- Nakon četiri pokušaja, isporuka se evidentira kao neuspješna.
- Svaka isporuka ažurira `last_triggered_at`, `last_status` i resetuje ili povećava `failure_count`.
- Webhook sa `failure_count >= 10` je automatski onemogućen.

## Baza podataka

Tabela `webhooks` (migracija `011_webhooks.sql`):

| Kolona              | Tip     | Bilješke                                                    |
| ------------------- | ------- | ----------------------------------------------------------- |
| `id`                | TEXT PK | UUID                                                        |
| `url`               | TEXT    | Odredište URL                                               |
| `events`            | TEXT    | JSON array; default `["*"]`                                 |
| `secret`            | TEXT    | HMAC tajna (automatski generirana ako nije data)            |
| `enabled`           | INT     | 0/1; podrazumevano je 1                                     |
| `description`       | TEXT    | Opciona ljudska oznaka                                      |
| `created_at`        | TEXT    | `datetime('now')`                                           |
| `last_triggered_at` | TEXT    | Ažurirano pri svakom pokušaju isporuke                      |
| `last_status`       | INT     | HTTP status posljednjeg pokušaja (0 = mreža)                |
| `failure_count`     | INT     | Vraća se na 0 u slučaju uspjeha, + na 1 u slučaju neuspjeha |

Istorija isporuke se zadržava u namjenskoj tablici `webhook_deliveries` (migracija `069_webhook_deliveries.sql`) kada isporuka dostigne konačni ishod, pored agregatnih brojača u `webhooks` redu. Tabela `webhook_delivery_queue` pohranjuje korisne podatke na čekanju, broj pokušaja i raspored ponovnih pokušaja do završetka. Vrsta metapodataka (Slack / Discord / Telegram / prilagođeni transformatori tereta) je dodao `070_webhooks_kind_metadata.sql`.

## REST API

Svi endpointi zahtijevaju upravljačku autorizaciju (`requireManagementAuth`).

| Endpoint                        | Metoda | Opis                                        |
| ------------------------------- | ------ | ------------------------------------------- |
| `/api/webhooks`                 | GET    | Lista webhook-ova (tajne maskirane)         |
| `/api/webhooks`                 | POST   | Kreiraj webhook                             |
| `/api/webhooks/[id]`            | GET    | Detalji webhook-a (puna tajna)              |
| `/api/webhooks/[id]`            | PUT    | Ažuriraj polja                              |
| `/api/webhooks/[id]`            | DELETE | Ukloni                                      |
| `/api/webhooks/[id]/test`       | POST   | Pokreni `test.ping` (bez ponovnih pokušaja) |
| `/api/webhooks/[id]/deliveries` | GET    | Nedavni pokušaji isporuke za jedan webhook  |
| `/api/webhooks/validate-url`    | POST   | Pre-flight validacija URL-a (SSRF zaštita)  |

`GET /api/webhooks` maskira tajnu u `<first 10 chars>...` kako bi se izbjeglo
curenje na stranicama sa listama. Koristite `[id]` GET kada vam je zaista
potrebna tajna.

### Kreiranje webhook-a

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

Ako je `secret` izostavljen, server generiše `whsec_<hex>` tajnu i vraća je u
odgovoru.

### Testiranje webhook-a

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

Vraća `{ delivered, status, error }`. Ne pokušavaju se ponovni pokušaji —
korisno za brzu provjeru da li primalac prihvata payload i potpis.

## Kontrolna ploča

Stranica kontrolne ploče na `/dashboard/webhooks` (pogledajte `src/app/(dashboard)/dashboard/webhooks/page.tsx`) omogućava:

- Kreiranje/uređivanje webhookova pomoću birača događaja
- Indikator statusa (aktivan / neaktivan / greška) na osnovu `enabled`, `failure_count` i `last_status`
- Testna isporuka jednim klikom
- Ručni prekidač za omogućavanje/onemogućavanje

## Primjeri nosivosti

### zahtjev.završen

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

Oblici polja za događaje koji nisu `test.ping` definisani su pozivnim lokacijama koje ih emituju; tretirajte `data` objekat kao kompatibilan za naprijed (dodajte polja, ne ovise o odsustvu).

## Najbolje prakse

- **Provjerite potpis pri svakoj isporuci** u odnosu na neobrađeno tijelo (raw body) — sprječava lažne POST zahtjeve od bilo koga ko pogodi vaš webhook URL.
- **Odgovorite sa 2xx unutar ~5 sekundi** — dispečer prekida vezu nakon 10 s. Spori primaoci će trošiti ponovne pokušaje i povećavati `failure_count`.
- **Učinite rukovaoce idempotentnim** — ponovni pokušaji i semantika isporuke "barem jednom" znače da su duplikati mogući.
- **Pretplatite se minimalno** — navedite samo događaje koje zaista konzumirate; `"*"` će dodati trošak primaocima koje ne kontrolišete.
- **Pratite `failure_count`** — krajnje tačke se automatski onemogućavaju nakon 10 uzastopnih neuspjeha; resetujte pozivom `PUT /api/webhooks/[id]` sa `enabled: true` nakon popravke primaoca.
- **Periodično rotirajte tajne (secrets)** — `PUT`-ujte novu `secret` vrijednost, primijenite novu vrijednost na primaoca i potvrdite putem testne krajnje tačke.

## Pogledajte također

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — puna površina API-ja za upravljanje
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — semantika circuit breaker-a / hlađenja (cooldown) iza neuspjeha provajdera koji se pojavljuju putem `request.failed`
- Izvor: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`

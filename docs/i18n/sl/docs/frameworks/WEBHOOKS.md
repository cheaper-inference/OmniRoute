# Webhooks (Slovenščina)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **Vir resnice:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute lahko sproži HTTP webhooks na dogodkih platforme. Uporabite jih za integracijo z Slack, PagerDuty, Datadog, notranjimi storitvami opozarjanja ali katerim koli sprejemnikom HTTP.

Dispečer podpiše vsako dostavo z HMAC-SHA256, znova poskusi ob prehodnih napakah, sledi zdravju dostave na webhook in samodejno onemogoči končne točke, ki nenehno odpovedujejo.

## Podprti dogodki

Vrsta `WebhookEvent` (`src/lib/webhooks/eventDescriptions.ts`) definira podprte dogodke:

| Dogodek                   | Požari, ko                                                                                                           |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `request.completed`       | Posredovana zahteva se uspešno zaključi                                                                              |
| `request.failed`          | Proksi zahteva ne uspe po vseh retries/fallback                                                                      |
| `quota.exceeded`          | Ključ API preseže prag budget/quota                                                                                  |
| `proxy.set_aside`         | Član skupine proxy je po večkratnih zavrnitvah izločen (samo prehod)                                                 |
| `proxy.pool.exhausted`    | Vsak član obsega bazena proxy je postavljen na stran                                                                 |
| `provider.reset_redeemed` | Samodejna uporaba bančnih ponastavitev je unovčila dobroimetje za ponastavitev ali ponastavitev tedenske seje Claude |
| `provider.exhausted`      | Vsak račun ponudnika se ohladi (največ enkrat na ponudnika vsakih 10 minut)                                          |
| `connection.auth_failed`  | En račun ni uspel preveriti pristnosti ali potrebuje ponovno avtentikacijo (potrebna je izrecna naročnina)           |
| `token.refresh_failed`    | Osvežitev žetona OAuth ne uspe za povezavo ponudnika (potrebna je izrecna naročnina)                                 |
| `test.ping`               | Sintetični dogodek, ki ga uporablja preskusna končna točka                                                           |

Naročnine sprejemajo `"*"` za standardne dogodke. Izrecno dodajte `"token.refresh_failed"`, če želite prejemati opozorila o osvežitvi OAuth, tudi pri naročanju z `"*"`. Opozorila o osvežitvi vsebujejo ponudnika, povezavo ID in fiksno klasifikacijo `refresh_failed`. Poverilnice in podrobnosti o napakah navzgor so izključene.

> Opomba: dispečerska API je povezana, vendar produkcijska klicna mesta za nekatere dogodke, ki niso `test.ping` še vedno pristajajo. Preverite `grep dispatchEvent`, da vidite, katere poti trenutno kličejo dispečer v vaši izdaji.

### `connection.auth_failed`

Poimenuje en račun (povezavo) skupine ponudnikov, ki ni uspel preveriti pristnosti, tako da operater izve za preklicano prijavo, medtem ko usmerjevalnik še naprej služi strankam iz drugih računov. Pošiljata ga dva vira:

- `stage: "request"`: zahteva v živo je prejela razsodbo o avtorizaciji 401/403 za ta račun in usmerjevalnik je šel naprej. Največ enkrat na račun vsakih 10 minut. Zahteva, katere žeton je bil pravočasno osvežen in katere ponovni poskus je uspel, ne pošlje ničesar.
- `needsReauth: true`: stanje računa je premaknjeno na `expired` (zavrnjen žeton za osvežitev, manjkajoči žeton za osvežitev, preklicana prijava). Poslano enkrat na epizodo, nikoli razdvojeno; `stage` je `"request"`, ko je zahteva v živo parkirala račun, `"refresh"` pa za osvežitve ozadja in preglede stanja. Upokojenega ponudnika ne poročajo.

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

`account` je prikazno ime povezave ali njen maskirani e-poštni naslov. `code` je kratka strojna koda (koda napake navzgor ali razred napak OmniRoute); prosto besedilo je izpuščeno. Koristni tovor nikoli ne nosi žetonov, žetonov osveževanja ali odzivnih teles navzgor.

Tako kot `token.refresh_failed` tudi ta dogodek ni zajet v naročnini na `*` : webhook ga prejme samo, ko njegov seznam dogodkov imenuje `connection.auth_failed`.

## Arhitektura

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

Delavec se zažene s strežnikom Node.js in po ponovnem zagonu nadaljuje s čakajočimi dostavami. Vsaka dostava v čakalni vrsti nosi isti `X-Webhook-Id` pri vseh poskusih. Ponovni zagon po tem, ko prejemnik sprejme zahtevo in preden SQLite zabeleži rezultat, lahko povzroči dvojnik. Prejemniki lahko uporabijo ID za odstranitev dvojnikov.

## Podpisovanje HMAC

Ko ima spletni kavelj vrednost `secret`, OmniRoute podpiše telo JSON in pošlje:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <dogodek>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<šestnajstiški HMAC-SHA256(skrivnost, telo)>
```

> Imena glav uporabljajo predpono `X-Webhook-*` (ne `X-OmniRoute-*`). Vrednost podpisa je `sha256=<hex>` — preverite celotno predpono.

Če je `createWebhook` poklican brez skrivnosti, jo modul DB ustvari (`whsec_<48 hex>`), zato so vsi spletni kavlji privzeto podpisani.

### Preverjanje pri prejemniku

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

Vedno preverjajte glede na **neobdelano** telo zahteve, preden se izvede kakršno koli razčlenjevanje JSON.

## Pravilnik o ponovnem poskusu in neuspehu

Dostave v čakalni vrsti uporabljajo ta pravilnik:

- 10-sekundna časovna omejitev na poskus (`AbortController`).
- HTTP 2xx šteje za uspeh.
- HTTP 4xx in blokirani cilji ne uspejo brez ponovnega poskusa. Preusmeritve preveri izhodni URL stražar pri vsakem skoku.
- HTTP 5xx in omrežne napake se znova poskusijo z eksponentnim odmikom: `2^attempt * 1000 ms` (1s, 2s, 4s).
- Po štirih poskusih je dostava zabeležena kot neuspešna.
- Vsaka dostava posodobi `last_triggered_at`, `last_status` in ponastavi ali poveča `failure_count`.
- Webhook z `failure_count >= 10` je samodejno onemogočen.

## Baza podatkov

Tabela `webhooks` (migracija `011_webhooks.sql`):

| Stolpec             | Vrsta   | Opombe                                            |
| ------------------- | ------- | ------------------------------------------------- |
| `id`                | TEXT PK | UUID                                              |
| `url`               | TEXT    | Destinacija URL                                   |
| `events`            | TEXT    | JSON ; privzeto `["*"]`                           |
| `secret`            | TEXT    | skrivnost HMAC (samodejno ustvarjena, če ni dana) |
| `enabled`           | INT     | 0/1; privzeto je 1                                |
| `description`       | TEXT    | Izbirna človeška oznaka                           |
| `created_at`        | TEXT    | `datetime('now')`                                 |
| `last_triggered_at` | TEXT    | Posodobljeno ob vsakem poskusu dostave            |
| `last_status`       | INT     | stanje HTTP zadnjega poskusa (0 omrežje = )       |
| `failure_count`     | INT     | Ponastavi se na 0 ob uspehu, + 1 ob neuspehu      |

Zgodovina dostave se obdrži v namenski tabeli `webhook_deliveries` (migracija `069_webhook_deliveries.sql`), ko dostava doseže končni izid, poleg skupnih števcev v vrstici `webhooks`. Tabela `webhook_delivery_queue` shranjuje čakajoče koristne obremenitve, število poskusov in urnike ponovnih poskusov do zaključka. Vrste metapodatkov (Slack / Discord / Telegram / transformatorji tovora po meri) je dodal `070_webhooks_kind_metadata.sql`.

## REST API

Vse končne točke zahtevajo avtorizacijo upravljanja (`requireManagementAuth`).

| Končna točka                    | Metoda | Opis                                            |
| ------------------------------- | ------ | ----------------------------------------------- |
| `/api/webhooks`                 | GET    | Seznam webhookov (zamaskirane skrivnosti)       |
| `/api/webhooks`                 | POST   | Ustvari webhook                                 |
| `/api/webhooks/[id]`            | GET    | Podrobnosti spletnega trnka (popolna skrivnost) |
| `/api/webhooks/[id]`            | PUT    | Posodobi polja                                  |
| `/api/webhooks/[id]`            | DELETE | Odstrani                                        |
| `/api/webhooks/[id]/test`       | POST   | Sproži `test.ping` (brez ponovnih poskusov)     |
| `/api/webhooks/[id]/deliveries` | GET    | Nedavni poskusi dostave za en webhook           |
| `/api/webhooks/validate-url`    | POST   | Validacija URL pred letom (SSRF guard)          |

`GET /api/webhooks` prikrije skrivnost za `<first 10 chars>...`, da prepreči uhajanje na strani s seznami. Uporabite `[id]` GET, ko res potrebujete skrivnost.

### Ustvari webhook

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

Če je `secret` izpuščen, strežnik ustvari skrivnost `whsec_<hex>` in jo vrne v odgovoru.

### Test webhook

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

Vrne `{ delivered, status, error }`. Ponovnih poskusov ni. — je uporabno za hitro preverjanje, ali sprejemnik sprejema tovor in podpis.

## Nadzorna plošča

Stran nadzorne plošče na naslovu `/dashboard/webhooks` (glejte
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) omogoča:

- Ustvarjanje/urejanje webhookov z izbirnikom dogodkov
- Kazalnik stanja (aktivno / neaktivno / napaka) na podlagi `enabled`,
  `failure_count` in `last_status`
- Preskusno dostavo z enim klikom
- Ročni preklop med omogočenim/onemogočenim stanjem

## Primeri koristne vsebine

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
    "message": "Preskusna dostava webhooka iz OmniRoute",
    "webhookId": "<uuid>"
  }
}
```

Oblike polj za dogodke, ki niso `test.ping`, določajo mesta klicev, ki jih
oddajajo; objekt `data` obravnavajte kot združljiv za naprej (dodajajte polja in se ne zanašajte na
njihovo odsotnost).

## Najboljše prakse

- **Preverite podpis pri vsaki dostavi** glede na neobdelano telo — s tem preprečite
  ponarejene zahteve POST kogar koli, ki ugane URL vašega webhooka.
- **Odgovorite s stanjem 2xx v približno 5 sekundah** — časovna omejitev razpošiljevalnika je 10 s. Počasni
  prejemniki bodo porabili ponovne poskuse in povečali `failure_count`.
- **Poskrbite, da so obdelovalniki idempotentni** — ponovni poskusi in semantika dostave
  »vsaj enkrat« pomenijo, da so dvojniki mogoči.
- **Naročite se minimalno** — navedite samo dogodke, ki jih dejansko uporabljate; `"*"` bo
  povečal stroške za prejemnike, ki jih ne nadzorujete.
- **Spremljajte `failure_count`** — končne točke se samodejno onemogočijo po 10 zaporednih
  napakah; po odpravi težave s prejemnikom ga ponastavite tako, da pokličete `PUT /api/webhooks/[id]` z `enabled: true`.
- **Redno menjajte skrivnosti** — z zahtevo `PUT` nastavite nov `secret`, uvedite novo vrednost
  pri prejemniku in jo potrdite prek preskusne končne točke.

## Glejte tudi

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — celoten nabor upravljalnega API-ja
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — semantika odklopnika / obdobja ohlajanja
  za napake ponudnika, prikazane prek `request.failed`
- Izvorna koda: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`

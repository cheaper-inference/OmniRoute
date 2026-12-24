# Webhooks (Slovenčina)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **Zdroj pravdy:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute môže spúšťať webhooky HTTP na udalostiach platformy. Použite ich na integráciu so Slack, PagerDuty, Datadog, internými výstražnými službami alebo akýmkoľvek prijímačom HTTP.

Dispečer podpíše každú dodávku pomocou HMAC-SHA256, zopakuje prechodné zlyhania, sleduje stav doručenia podľa webhooku a automaticky deaktivuje koncové body, ktoré stále zlyhávajú.

## Podporované udalosti

Typ `WebhookEvent` (`src/lib/webhooks/eventDescriptions.ts`) definuje podporované udalosti:

| Udalosť                   | Požiare, keď                                                                                               |
| ------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `request.completed`       | Žiadosť cez proxy sa úspešne dokončí                                                                       |
| `request.failed`          | Žiadosť cez proxy zlyhá po všetkých retries/fallback                                                       |
| `quota.exceeded`          | Kláves API prekračuje prahovú hodnotu budget/quota                                                         |
| `proxy.set_aside`         | Po opakovaných odmietnutiach je člen skupiny proxy vyčlenený (iba prechod)                                 |
| `proxy.pool.exhausted`    | Každý člen rozsahu proxy fondu je vyčlenený                                                                |
| `provider.reset_redeemed` | Automaticky aplikované bankové resety uplatnili resetovaný kredit alebo resetovali týždennú reláciu Claude |
| `provider.exhausted`      | Každý účet poskytovateľa sa ochladzuje (maximálne raz za poskytovateľa každých 10 minút)                   |
| `connection.auth_failed`  | Overenie jedného účtu zlyhalo alebo vyžaduje opätovné overenie (vyžaduje sa explicitné predplatné)         |
| `token.refresh_failed`    | Obnovenie tokenu OAuth zlyhá pre pripojenie poskytovateľa (vyžaduje sa explicitné predplatné)              |
| `test.ping`               | Syntetická udalosť používaná koncovým bodom testu                                                          |

Predplatné akceptuje `"*"` pre štandardné udalosti. Explicitne pridajte `"token.refresh_failed"`, aby ste dostávali upozornenia na obnovenie OAuth, a to aj pri prihlásení na odber s `"*"`. Obnovovacie upozornenia obsahujú klasifikáciu poskytovateľa, pripojenia ID a pevného `refresh_failed`. Prihlasovacie údaje a podrobnosti o chybách v upstreame sú vylúčené.

> Poznámka: Dispečer API je pripojený, ale miesta volania produkcie pre niektoré udalosti, ktoré nie sú `test.ping` stále pristávajú. Skontrolujte `grep dispatchEvent`, aby ste videli, ktoré cesty momentálne vyvolávajú dispečera vo vašom vydaní.

### `connection.auth_failed`

Pomenuje jeden účet (pripojenie) fondu poskytovateľov, ktorý zlyhal pri autentifikácii, takže operátor sa dozvie o odvolanom prihlásení, zatiaľ čo smerovač naďalej obsluhuje klientov z iných účtov. Posielajú to dva zdroje:

- `stage: "request"`: Živá požiadavka získala verdikt 401/403 auth pre tento účet a smerovač sa posunul ďalej. Maximálne raz na účet každých 10 minút. Žiadosť, ktorej token bol obnovený včas a ktorej opakovanie bolo úspešné, neodošle nič.
- `needsReauth: true`: stav účtu sa presunul na `expired` (odmietnutý obnovovací token, chýbajúci obnovovací token, odvolané prihlásenie). Odoslané raz za epizódu, nikdy sa neodstránia; `stage` je `"request"` keď živá požiadavka zaparkovala účet a `"refresh"` pre obnovenie pozadia a kontroly stavu. Poskytovateľ na dôchodku nie je nahlásený.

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

`account` je zobrazovaný názov pripojenia alebo jeho maskovaný e-mail. `code` je krátky strojový kód (predradený chybový kód alebo chybová trieda OmniRoute); voľný text vypadne. Užitočné zaťaženie nikdy nenesie tokeny, obnovovacie tokeny ani telá odozvy proti prúdu.

Podobne ako `token.refresh_failed`, ani táto udalosť nie je pokrytá predplatným `*` : webhook ju dostane iba vtedy, keď jej zoznam udalostí pomenuje `connection.auth_failed`.

## Architektúra

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

Pracovník začína so serverom Node.js a po reštarte pokračuje v čakajúcich dodávkach. Každá dodávka vo fronte nesie rovnaký `X-Webhook-Id` pri všetkých pokusoch. Reštart po prijatí požiadavky prijímačom a pred zaznamenaním výsledku SQLite môže spôsobiť duplikáciu. Prijímače môžu použiť ID na deduplikáciu.

## Podpisovanie HMAC

Ak má webhook hodnotu `secret`, OmniRoute podpíše telo JSON a odošle:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> Názvy hlavičiek používajú predponu `X-Webhook-*` (nie `X-OmniRoute-*`). Hodnota
> podpisu je `sha256=<hex>` — overujte celú hodnotu vrátane predpony.

Ak sa `createWebhook` zavolá bez tajného kľúča, modul DB ho vygeneruje
(`whsec_<48 hex>`), takže všetky webhooky sú predvolene podpísané.

### Overenie na strane prijímača

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

Overenie vždy vykonávajte voči **surovému** telu požiadavky, ešte pred akýmkoľvek spracovaním JSON.

## Zásady opätovného pokusu a zlyhania

Doručenia vo fronte používajú nasledujúce pravidlá:

- 10 sekundový časový limit na pokus (`AbortController`).
- HTTP 2xx sa počíta ako úspech.
- HTTP 4xx a blokované ciele zlyhajú bez opätovného pokusu. Presmerovania kontroluje outbound URL guard pri každom skoku.
- HTTP 5xx a sieťové chyby sa opakujú s exponenciálnym stiahnutím: `2^attempt * 1000 ms` (1s, 2s, 4s).
- Po štyroch pokusoch je doručenie zaznamenané ako neúspešné.
- Každá dodávka aktualizuje `last_triggered_at`, `last_status` a buď resetuje alebo zvýši `failure_count`.
- Webhook so `failure_count >= 10` je automaticky zakázaný.

## Databáza

Tabuľka `webhooks` (migrácia `011_webhooks.sql`):

| Stĺpec              | Typ     | Poznámky                                                    |
| ------------------- | ------- | ----------------------------------------------------------- |
| `id`                | TEXT PK | UUID                                                        |
| `url`               | TEXT    | Cieľ URL                                                    |
| `events`            | TEXT    | JSON ; predvolené `["*"]`                                   |
| `secret`            | TEXT    | tajomstvo HMAC (vygenerované automaticky, ak nie je zadané) |
| `enabled`           | INT     | 0/1; predvolene je 1                                        |
| `description`       | TEXT    | Voliteľné označenie človeka                                 |
| `created_at`        | TEXT    | `datetime('now')`                                           |
| `last_triggered_at` | TEXT    | Aktualizované pri každom pokuse o doručenie                 |
| `last_status`       | INT     | HTTP stav posledného pokusu (0 = sieť)                      |
| `failure_count`     | INT     | Resetuje sa na 0 pri úspechu, + 1 pri neúspechu             |

História doručenia sa uchováva vo vyhradenej tabuľke `webhook_deliveries` (migrácia `069_webhook_deliveries.sql`), keď doručenie dosiahne konečný výsledok, okrem súhrnných počítadiel v riadku `webhooks`. Tabuľka `webhook_delivery_queue` ukladá čakajúce užitočné zaťaženia, počty pokusov a plány opakovania až do dokončenia. Druhové metadáta (Slack / Discord / Telegram / vlastné transformátory užitočného zaťaženia) pridal `070_webhooks_kind_metadata.sql`.

## REST API

Všetky koncové body vyžadujú autorizáciu správy (`requireManagementAuth`).

| Koncový bod                     | Metóda | Popis                                        |
| ------------------------------- | ------ | -------------------------------------------- |
| `/api/webhooks`                 | GET    | Zoznam webhookov (skryté tajomstvá)          |
| `/api/webhooks`                 | POST   | Vytvorte webhook                             |
| `/api/webhooks/[id]`            | GET    | Podrobnosti webhooku (úplné tajomstvo)       |
| `/api/webhooks/[id]`            | PUT    | Aktualizujte polia                           |
| `/api/webhooks/[id]`            | DELETE | Odstrániť                                    |
| `/api/webhooks/[id]/test`       | POST   | Vystreliť `test.ping` (žiadne pokusy)        |
| `/api/webhooks/[id]/deliveries` | GET    | Nedávne pokusy o doručenie pre jeden webhook |
| `/api/webhooks/validate-url`    | POST   | Predletové overenie URL (stráž SSRF )        |

`GET /api/webhooks` maskuje tajomstvo `<first 10 chars>...`, aby sa zabránilo úniku na stránkach so zoznamom. Použite `[id]` GET keď skutočne potrebujete tajomstvo.

### Vytvorte webhook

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

Ak je `secret` vynechané, server vygeneruje tajný kľúč `whsec_<hex>` a vráti ho v odpovedi.

### Testovací webhook

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

Vráti `{ delivered, status, error }`. Nepokúšajú sa žiadne pokusy — užitočné na rýchle overenie, že prijímač akceptuje užitočné zaťaženie a podpis.

## Ovládací panel

Stránka ovládacieho panela na adrese `/dashboard/webhooks` (pozri
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) poskytuje:

- Vytváranie a úpravu webhookov s výberom udalostí
- Indikátor stavu (aktívny / neaktívny / chybový) založený na `enabled`,
  `failure_count` a `last_status`
- Testovacie doručenie jedným kliknutím
- Manuálne zapnutie/vypnutie

## Príklady dátovej časti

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
    "message": "Testovacie doručenie webhooku zo služby OmniRoute",
    "webhookId": "<uuid>"
  }
}
```

Štruktúry polí pre udalosti iné než `test.ping` sú definované miestami volania,
ktoré ich vysielajú; objekt `data` považujte za dopredne kompatibilný (polia
pridávajte, nespoliehajte sa na ich neprítomnosť).

## Osvedčené postupy

- **Overujte podpis pri každom doručení** voči nespracovanému telu požiadavky —
  zabráni sa tým podvrhnutým požiadavkám POST od kohokoľvek, kto uhádne URL
  vášho webhooku.
- **Odpovedzte stavom 2xx približne do 5 sekúnd** — časový limit dispečera je
  10 s. Pomalí príjemcovia vyčerpajú opakované pokusy a zvýšia
  `failure_count`.
- **Zaistite idempotentnosť obslužných funkcií** — opakované pokusy a sémantika
  doručenia aspoň raz znamenajú, že sa môžu vyskytnúť duplikáty.
- **Prihlasujte sa len na nevyhnutné udalosti** — uveďte iba udalosti, ktoré
  skutočne spracúvate; `"*"` zvýši náklady príjemcov, ktorých nemáte pod
  kontrolou.
- **Sledujte `failure_count`** — koncové body sa automaticky vypnú po 10 po sebe
  idúcich zlyhaniach; po oprave príjemcu ich znova aktivujte zavolaním
  `PUT /api/webhooks/[id]` s `enabled: true`.
- **Pravidelne meňte tajné kľúče** — pomocou `PUT` nastavte nový `secret`,
  nasaďte novú hodnotu na strane príjemcu a overte ju prostredníctvom
  testovacieho koncového bodu.

## Pozri tiež

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — úplný rozsah API na správu
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — sémantika ističa / čakacej
  lehoty pri zlyhaniach poskytovateľa, ktoré sa zobrazujú prostredníctvom `request.failed`
- Zdroj: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`

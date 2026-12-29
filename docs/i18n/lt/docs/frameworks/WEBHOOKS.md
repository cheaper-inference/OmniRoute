# Webhooks (Lietuvių)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **Tiesos šaltinis:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute gali suaktyvinti HTTP žiniatinklio kabliukus platformos įvykiuose. Naudokite juos norėdami integruoti su Slack, PagerDuty, Datadog, vidinėmis įspėjimo tarnybomis ar bet kokiu HTTP imtuvu.

Dispečeris kiekvieną pristatymą pasirašo su HMAC-SHA256, bando dar kartą dėl trumpalaikių gedimų, stebi pristatymo būseną pagal žiniatinklio kabliuką ir automatiškai išjungia galutinius taškus, kurie nuolat sugenda.

## Palaikomi įvykiai

`WebhookEvent` tipas (`src/lib/webhooks/eventDescriptions.ts`) apibrėžia palaikomus įvykius:

| Renginys                  | Uždega, kai                                                                                                               |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `request.completed`       | Tarpinio serverio užklausa sėkmingai užbaigta                                                                             |
| `request.failed`          | Tarpinio serverio užklausa nepavyksta po visų retries/fallback                                                            |
| `quota.exceeded`          | API klavišas peržengia budget/quota slenkstį                                                                              |
| `proxy.set_aside`         | Įgaliotųjų serverių grupės narys pašalinamas po pakartotinio atsisakymo (tik pereinant)                                   |
| `proxy.pool.exhausted`    | Kiekvienas įgaliotojo serverio grupės narys yra atskirtas                                                                 |
| `provider.reset_redeemed` | Automatiškai taikykite banko nustatymų atkūrimą, išpirktą iš naujo kreditą arba Claude savaitės seanso nustatymą iš naujo |
| `provider.exhausted`      | Kiekviena paslaugų teikėjo paskyra vėsta (daugiausiai vieną kartą kas 10 minučių)                                         |
| `connection.auth_failed`  | Nepavyko autentifikuoti vienos paskyros arba ją reikia autentifikuoti iš naujo (reikalinga prenumerata)                   |
| `token.refresh_failed`    | Nepavyko atnaujinti OAuth prieigos rakto prisijungus prie teikėjo (reikalinga prenumerata)                                |
| `test.ping`               | Sintetinis įvykis, naudojamas bandymo galutiniame taške                                                                   |

Prenumeratos priima `"*"` standartiniams renginiams. Aiškiai pridėkite `"token.refresh_failed"`, kad gautumėte OAuth atnaujinimo įspėjimus, įskaitant prenumeruojant su `"*"`. Atnaujinimo įspėjimuose pateikiama teikėjo, ryšio ID ir fiksuota `refresh_failed` klasifikacija. Kredencialai ir išsami informacija apie klaidas neįtraukiami.

> Pastaba: dispečerinis API yra prijungtas, bet kai kurių ne `test.ping` įvykių gamybos iškvietimo vietos vis dar nusileidžia. Patikrinkite `grep dispatchEvent` kad sužinotumėte, kurie keliai šiuo metu iškviečia dispečerį jūsų leidime.

### `connection.auth_failed`

Pavadina vieną teikėjo telkinio paskyrą (ryšį), kurios autentifikavimas nepavyko, todėl operatorius sužino apie atšauktą prisijungimą, o maršrutizatorius toliau aptarnauja klientus iš kitų paskyrų. Jį siunčia du šaltiniai:

- `stage: "request"`: tiesioginė užklausa gavo 401/403 autentifikavimo verdiktą šiai paskyrai ir maršrutizatorius pajudėjo. Daugiausiai vieną kartą paskyroje kas 10 minučių. Užklausa, kurios prieigos raktas buvo atnaujintas laiku ir kurios pakartotinis bandymas pavyko, nieko nesiunčia.
- `needsReauth: true`: paskyros būsena perkelta į `expired` (atmestas atnaujinimo prieigos raktas, trūksta atnaujinimo prieigos rakto, atšauktas prisijungimas). Išsiųsta vieną kartą per seriją, niekada nebuvo pašalinta; `stage` yra `"request"` kai tiesioginė užklausa užblokavo paskyrą ir `"refresh"` fono atnaujinimui ir sveikatos patikrinimams. Apie išėjusį į pensiją paslaugų teikėjas nepranešamas.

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

`account` yra rodomas ryšio pavadinimas arba užmaskuotas el. pašto adresas. `code` yra trumpas mašinos kodas (prieš srauto klaidos kodas arba OmniRoute klaidos klasė); laisvas tekstas atmetamas. Naudingasis krovinys niekada neneša žetonų, atnaujinimo žetonų ar atsakomųjų elementų.

Kaip ir `token.refresh_failed`, šis įvykis neapima `*` prenumeratos: „Webhook“ jį gauna tik tada, kai įvykių sąraše yra `connection.auth_failed`.

## Architektūra

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

Darbuotojas pradeda nuo Node.js serverio ir atnaujina laukiančius pristatymus po pakartotinio paleidimo. Kiekvienas eilėje esantis pristatymas visuose bandymuose turi tą patį `X-Webhook-Id`. Iš naujo paleidus imtuvui priėmus užklausą ir prieš SQLite įrašant rezultatą, gali atsirasti dublikatas. Imtuvai gali naudoti ID norėdami panaikinti dublikatus.

## HMAC Pasirašymas

Kai žiniatinklio kabliukas turi `secret`, OmniRoute pasirašo JSON turinį ir siunčia:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> Antraštės pavadinimuose naudojamas `X-Webhook-*` priešdėlis (ne `X-OmniRoute-*`). Parašo reikšmė yra `sha256=<hex>` — patikrinkite visą priešdėlį.

Jei `createWebhook` iškviečiamas be paslapties, DB modulis sukuria vieną (`whsec_<48 hex>`), todėl pagal numatytuosius nustatymus visi žiniatinklio kabliukai yra pasirašyti.

### Tikrinama imtuve

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

Visada patikrinkite, ar nėra** neapdorotas** užklausos turinys prieš bet kokį JSON analizavimą.

## Pakartotinio bandymo ir nesėkmės politika

Pristatymams eilėje taikoma ši politika:

- 10 sekundžių skirtasis laikas vienam bandymui (`AbortController`).
- HTTP 2xx laikomas sėkme.
- HTTP 4xx ir užblokuotos paskirties vietos nepavyksta nebandant iš naujo. Peradresavimus tikrina išeinantis URL apsauga kiekvieno šuolio metu.
- HTTP 5xx ir tinklo klaidos bandomos iš naujo naudojant eksponentinį atsitraukimą: `2^attempt * 1000 ms` (1s, 2s, 4s).
- Po keturių bandymų pristatymas įrašomas kaip nepavykęs.
- Kiekvienas pristatymas atnaujina `last_triggered_at`, `last_status` ir iš naujo nustato arba padidina `failure_count`.
- Webhook su `failure_count >= 10` automatiškai išjungiamas.

## Duomenų bazė

Lentelė `webhooks` (migracija `011_webhooks.sql`):

| Stulpelis           | Tipas   | Pastabos                                                 |
| ------------------- | ------- | -------------------------------------------------------- |
| `id`                | TEXT PK | UUID                                                     |
| `url`               | TEXT    | Paskirtis URL                                            |
| `events`            | TEXT    | JSON masyvas; numatytasis `["*"]`                        |
| `secret`            | TEXT    | HMAC secret (sugeneruojama automatiškai, jei nenurodyta) |
| `enabled`           | INT     | 0/1; numatytasis 1                                       |
| `description`       | TEXT    | Neprivaloma žmogaus etiketė                              |
| `created_at`        | TEXT    | `datetime('now')`                                        |
| `last_triggered_at` | TEXT    | Atnaujinama kiekvieną kartą bandant pristatyti           |
| `last_status`       | INT     | paskutinio bandymo HTTP būsena (0 = tinklas)             |
| `failure_count`     | INT     | Sėkmės atveju atkuriama į 0, nesėkmės atveju – + 1       |

Pristatymo istorija išsaugoma specialioje `webhook_deliveries` lentelėje (perkėlimas `069_webhook_deliveries.sql`), kai pristatymas pasiekia galutinį rezultatą, be bendrų skaitiklių `webhooks` eilutėje. `webhook_delivery_queue` lentelėje saugomi laukiantys naudingieji kroviniai, bandymų skaičiavimai ir pakartotinių bandymų tvarkaraščiai, kol jie bus baigti. Natūralūs metaduomenys (Slack / Discord / Telegram / pasirinktiniai naudingosios apkrovos transformatoriai) pridėjo `070_webhooks_kind_metadata.sql`.

## REST API

Visiems galiniams taškams reikalingas valdymo autentifikavimas (`requireManagementAuth`).

| Galutinis taškas                | Metodas | Aprašymas                                              |
| ------------------------------- | ------- | ------------------------------------------------------ |
| `/api/webhooks`                 | GET     | Sąrašas žiniatinklio kabliukai (paslaptys užmaskuotos) |
| `/api/webhooks`                 | POST    | Sukurkite „Webhook“.                                   |
| `/api/webhooks/[id]`            | GET     | „Webhook“ detalė (visa paslaptis)                      |
| `/api/webhooks/[id]`            | PUT     | Atnaujinti laukus                                      |
| `/api/webhooks/[id]`            | DELETE  | Pašalinti                                              |
| `/api/webhooks/[id]/test`       | POST    | Suaktyvinkite `test.ping` (be bandymų)                 |
| `/api/webhooks/[id]/deliveries` | GET     | Naujausi vieno „Webhook“ pristatymo bandymai           |
| `/api/webhooks/validate-url`    | POST    | URL patvirtinimas prieš skrydį (SSRF apsauga)          |

`GET /api/webhooks` užmaskuoja `<first 10 chars>...` paslaptį, kad išvengtų nutekėjimo sąrašo puslapiuose. Naudokite `[id]` GET kai jums iš tikrųjų reikia paslapties.

### Sukurkite „Webhook“.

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

Jei `secret` praleistas, serveris sukuria `whsec_<hex>` paslaptį ir grąžina ją atsakyme.

### Išbandykite „Webhook“.

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

Grąžina `{ delivered, status, error }`. Nebandoma kartoti. — naudinga norint greitai patikrinti, ar imtuvas priima naudingą apkrovą ir parašą.

## Valdymo skydelis

Valdymo skydelio puslapyje `/dashboard/webhooks` (žr.
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) galima:

- Kurti ir redaguoti žiniatinklio kablius naudojant įvykių parinkiklį
- Matyti būsenos indikatorių (aktyvus / neaktyvus / su klaida), pagrįstą `enabled`,
  `failure_count` ir `last_status`
- Vienu spustelėjimu atlikti bandomąjį pristatymą
- Rankiniu būdu įjungti arba išjungti

## Naudingosios apkrovos pavyzdžiai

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
    "message": "Bandomasis žiniatinklio kablio pristatymas iš „OmniRoute“",
    "webhookId": "<uuid>"
  }
}
```

Ne `test.ping` įvykių laukų struktūras apibrėžia juos siunčiančios iškvietimo vietos;
`data` objektą laikykite suderinamu su būsimais pakeitimais (pridėkite laukų,
nepasikliaukite jų nebuvimu).

## Geriausios praktikos

- **Tikrinkite kiekvieno pristatymo parašą** pagal neapdorotą užklausos turinį —
  taip išvengsite suklastotų POST užklausų iš asmenų, atspėjusių jūsų žiniatinklio kablio URL.
- **Atsakykite 2xx per maždaug 5 sekundes** — siuntimo mechanizmas nutraukia užklausą
  po 10 s. Lėti gavėjai eikvos pakartotinius bandymus ir didins `failure_count`.
- **Užtikrinkite apdorojimo funkcijų idempotentiškumą** — dėl pakartotinių bandymų ir
  bent vieno pristatymo semantikos galimi dublikatai.
- **Prenumeruokite tik tai, kas būtina** — nurodykite tik tuos įvykius, kuriuos
  iš tikrųjų naudojate; `"*"` didins jūsų nevaldomų gavėjų išlaidas.
- **Stebėkite `failure_count`** — po 10 iš eilės įvykusių klaidų galiniai taškai
  automatiškai išjungiami; pataisę gavėją, nustatykite skaitiklį iš naujo iškviesdami
  `PUT /api/webhooks/[id]` su `enabled: true`.
- **Periodiškai keiskite slaptąsias reikšmes** — naudodami `PUT` nustatykite naują
  `secret`, įdiekite naują reikšmę gavėjo pusėje ir patvirtinkite ją per testavimo galinį tašką.

## Taip pat žr.

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — visa valdymo API sąsaja
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — grandinės pertraukiklio / atvėsimo
  semantika, taikoma teikėjo klaidoms, pateikiamoms per `request.failed`
- Šaltinis: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`

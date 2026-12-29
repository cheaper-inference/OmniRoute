# Webhooks (Српски)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **Извор истине:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute може покренути HTTP веб-хоокове на догађајима платформе. Користите их за интеграцију са Slack, PagerDuty, Датадог, интерним сервисима за упозорење или било којим HTTP пријемником.

Диспечер потписује сваку испоруку са HMAC-SHA256, покушава поново у случају пролазних кварова, прати здравље испоруке по веб-хуку и аутоматски онемогућава крајње тачке које и даље не успевају.

## Подржани догађаји

Тип `WebhookEvent` (`src/lib/webhooks/eventDescriptions.ts`) дефинише подржане догађаје:

| Догађај                   | Пали када                                                                                                               |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `request.completed`       | Прокси захтев је успешно завршен                                                                                        |
| `request.failed`          | Прокси захтев не успева после свих retries/fallback                                                                     |
| `quota.exceeded`          | API кључ прелази budget/quota праг                                                                                      |
| `proxy.set_aside`         | Члан скупа проксија се издваја након поновљених одбијања (само транзиција)                                              |
| `proxy.pool.exhausted`    | Сваки члан опсега скупа проксија је издвојен                                                                            |
| `provider.reset_redeemed` | Аутоматска примена банковних ресетовања је искористила кредит за ресетовање или ресетовање Claude недељне сесије        |
| `provider.exhausted`      | Сваки налог провајдера се хлади (највише једном по провајдеру сваких 10 минута)                                         |
| `connection.auth_failed`  | Један налог није успео у аутентификацији или му је потребна поновна аутентификација (потребна је експлицитна претплата) |
| `token.refresh_failed`    | Освежавање OAuth токена није успело за везу са провајдером (потребна је експлицитна претплата)                          |
| `test.ping`               | Синтетички догађај који користи крајња тачка теста                                                                      |

Претплате прихватају `"*"` за стандардне догађаје. Експлицитно додајте `"token.refresh_failed"` да бисте примали упозорења о освежавању OAuth, укључујући и када се претплатите на `"*"`. Упозорења о освежавању носе провајдера, везу ID и фиксну `refresh_failed` класификацију. Акредитиви и детаљи о грешци у горњем току су искључени.

> Напомена: диспечер API је повезан, али локације производних позива за неке од догађаја који нису `test.ping` још увек слећу. Проверите `grep dispatchEvent` да видите које путање тренутно позивају диспечера у вашем издању.

### `connection.auth_failed`

Именује један налог (везу) групе провајдера који није успео у аутентификацији, тако да оператер сазна за опозвану пријаву док рутер наставља да опслужује клијенте са других налога. Шаљу га два извора:

- `stage: "request"`: захтев уживо је добио 401/403 аутх пресуду за овај налог и рутер је наставио даље. Највише једном по налогу сваких 10 минута. Захтев чији је токен освежен на време и чији је поновни покушај успео не шаље ништа.
- `needsReauth: true`: статус налога је премештен на `expired` (одбијен токен за освежавање, токен за освежавање недостаје, опозвана пријава). Шаље се једном по епизоди, никад не дедупирано; `stage` је `"request"` када је захтев уживо паркирао налог и `"refresh"` за освежавање у позадини и проверу здравља. Пензионисани провајдер није пријављен.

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

`account` је име за приказ везе или њен маскирани емаил. `code` је кратак машински код (узводни код грешке или OmniRoute класа грешке); слободан текст се испушта. Корисни терет никада не носи токене, токене за освежавање или тела одговора узводно.

Као и `token.refresh_failed`, овај догађај није покривен `*` претплатом: веб-хук га прима само када његова листа догађаја именује `connection.auth_failed`.

## Архитектура

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

Радник почиње са Node.js сервером и наставља испоруке на чекању након поновног покретања. Свака испорука у реду чекања носи исти `X-Webhook-Id` за све покушаје. Поновно покретање након што прималац прихвати захтев и пре него што SQLite сними резултат може да изазове дупликат. Пријемници могу да користе ID за уклањање дупликата.

## HMAC потписивање

Када webhook има `secret`, OmniRoute потписује JSON тело и шаље:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> Називи заглавља користе префикс `X-Webhook-*` (не `X-OmniRoute-*`). Вредност потписа
> је `sha256=<hex>` — проверите цео префикс.

Ако се `createWebhook` позове без тајне, DB модул генерише једну
(`whsec_<48 hex>`), тако да су сви webhook-ови подразумевано потписани.

### Провера на пријемнику

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

Увек проверавајте у односу на **необрађено** тело захтева, пре било каквог JSON рашчлањивања.

## Политика поновног покушаја и неуспеха

Испоруке на чекању користе следеће смернице:

- Тајмаут од 10 секунди по покушају (`AbortController`).
- HTTP 2кк се рачуна као успех.
- HTTP 4кк и блокирана одредишта не успевају без поновног покушаја. Преусмеравања проверава излазни URL чувар на сваком скоку.
- HTTP 5кк и мрежне грешке се поново покушавају са експоненцијалним повлачењем: `2^attempt * 1000 ms` (1с, 2с, 4с).
- Након четири покушаја, испорука се евидентира као неуспела.
- Свака испорука ажурира `last_triggered_at`, `last_status` и ресетује или повећава `failure_count`.
- Веб-хук са `failure_count >= 10` је аутоматски онемогућен.

## База података

Табела `webhooks` (миграција `011_webhooks.sql`):

| Колона              | Тип     | Напомене                                                  |
| ------------------- | ------- | --------------------------------------------------------- |
| `id`                | TEXT PK | UUID                                                      |
| `url`               | TEXT    | Одредиште URL                                             |
| `events`            | TEXT    | JSON арраи; дефаулт `["*"]`                               |
| `secret`            | TEXT    | HMAC тајна (аутоматски генерисана ако није дата)          |
| `enabled`           | INT     | 0/1; подразумевано је 1                                   |
| `description`       | TEXT    | Опциона људска ознака                                     |
| `created_at`        | TEXT    | `datetime('now')`                                         |
| `last_triggered_at` | TEXT    | Ажурирано при сваком покушају испоруке                    |
| `last_status`       | INT     | HTTP статус последњег покушаја (0 = мрежа)                |
| `failure_count`     | INT     | Ресетује се на 0 у случају успеха, + 1 у случају неуспеха |

Историја испоруке се задржава у наменској табели `webhook_deliveries` (миграција `069_webhook_deliveries.sql`) када испорука достигне коначни исход, поред збирних бројача у `webhooks` реду. Табела `webhook_delivery_queue` складишти нерешена корисна оптерећења, број покушаја и распоред поновних покушаја до завршетка. Врста метаподатака (Slack / Discord / Telegram / прилагођени трансформатори терета) је додао `070_webhooks_kind_metadata.sql`.

## REST API

Све крајње тачке захтевају потврду управљања (`requireManagementAuth`).

| Крајња тачка                    | Метод  | Опис                                       |
| ------------------------------- | ------ | ------------------------------------------ |
| `/api/webhooks`                 | GET    | Листа веб-хукова (тајне маскиране)         |
| `/api/webhooks`                 | POST   | Креирајте веб-хук                          |
| `/api/webhooks/[id]`            | GET    | Детаљи веб-хука (потпуна тајна)            |
| `/api/webhooks/[id]`            | PUT    | Ажурирајте поља                            |
| `/api/webhooks/[id]`            | DELETE | Уклони                                     |
| `/api/webhooks/[id]/test`       | POST   | Пусти `test.ping` (без покушаја)           |
| `/api/webhooks/[id]/deliveries` | GET    | Недавни покушаји испоруке за један веб-хук |
| `/api/webhooks/validate-url`    | POST   | URL валидација пре лета (SSRF чувар)       |

`GET /api/webhooks` маскира тајну `<first 10 chars>...` -а да би се избегло цурење на страницама са листингом. Користите `[id]` GET када вам је тајна заиста потребна.

### Креирајте веб-хук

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

Ако је `secret` изостављен, сервер генерише `whsec_<hex>` тајну и враћа је у одговору.

### Тест вебхоок

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

Враћа `{ delivered, status, error }`. Не покушавају се поновљени покушаји. — је користан за брзу проверу да ли прималац прихвата терет и потпис.

## Kontrolna tabla

Stranica kontrolne table na `/dashboard/webhooks` (pogledajte
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) omogućava:

- Kreiranje/uređivanje webhook-ova pomoću birača događaja
- Indikator statusa (aktivan / neaktivan / sa greškom) na osnovu `enabled`,
  `failure_count` i `last_status`
- Probnu isporuku jednim klikom
- Ručno uključivanje/isključivanje

## Primeri korisnog sadržaja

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

Strukture polja za događaje koji nisu `test.ping` definisane su na mestima poziva
koja ih emituju; tretirajte objekat `data` kao kompatibilan sa budućim verzijama
(dodajte polja, nemojte se oslanjati na njihovo odsustvo).

## Najbolje prakse

- **Proverite potpis pri svakoj isporuci** u odnosu na neobrađeno telo — time se
  sprečavaju lažirani POST zahtevi od bilo koga ko pogodi URL vašeg webhook-a.
- **Odgovorite statusom 2xx u roku od ~5 sekundi** — dispečer prekida zahtev nakon
  10 s. Spori primaoci će trošiti ponovne pokušaje i povećavati `failure_count`.
- **Učinite obrađivače idempotentnim** — ponovni pokušaji i semantika isporuke
  najmanje jednom znače da su duplikati mogući.
- **Pretplaćujte se minimalno** — navedite samo događaje koje zaista koristite;
  `"*"` će povećati troškove na primaocima koje ne kontrolišete.
- **Pratite `failure_count`** — krajnje tačke se automatski onemogućavaju nakon
  10 uzastopnih neuspeha; resetujte ih pozivom `PUT /api/webhooks/[id]` sa
  `enabled: true` nakon što popravite primaoca.
- **Periodično menjajte tajne** — pošaljite novu vrednost `secret` pomoću `PUT`,
  postavite novu vrednost na primaocu i potvrdite je putem probne krajnje tačke.

## Pogledajte i

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — kompletan skup funkcionalnosti API-ja za upravljanje
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — semantika prekidača kola / perioda oporavka
  iza grešaka dobavljača prikazanih putem `request.failed`
- Izvor: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`

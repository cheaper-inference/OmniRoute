# Webhooks (Български)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **Източник на истината:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute може да задейства HTTP уебкукички на събития на платформа. Използвайте ги за интегриране с Slack, PagerDuty, Datadog, вътрешни услуги за предупреждение или всеки HTTP приемник.

Диспечерът подписва всяка доставка със HMAC-SHA256, прави повторни опити при преходни грешки, проследява изправността на доставката за уеб кукичка и автоматично деактивира крайни точки, които продължават да се провалят.

## Поддържани събития

Типът `WebhookEvent` (`src/lib/webhooks/eventDescriptions.ts`) дефинира поддържаните събития:

| Събитие                   | Пожари, когато                                                                                                       |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `request.completed`       | Прокси заявка завършва успешно                                                                                       |
| `request.failed`          | Прокси заявка е неуспешна след всички retries/fallback                                                               |
| `quota.exceeded`          | API ключ преминава прага на budget/quota                                                                             |
| `proxy.set_aside`         | Член на прокси пул се отделя след многократни откази (само при преход)                                               |
| `proxy.pool.exhausted`    | Всеки член на обхват на прокси пул е отделен                                                                         |
| `provider.reset_redeemed` | Автоматично прилагане на банкирани нулирания, осребрен кредит за нулиране или нулиране на седмичната сесия на Claude |
| `provider.exhausted`      | Всеки акаунт на доставчик се охлажда (най-много веднъж на доставчик на всеки 10 минути)                              |
| `connection.auth_failed`  | Един акаунт не успя да удостовери или се нуждае от повторно удостоверяване (изисква се изричен абонамент)            |
| `token.refresh_failed`    | Опресняването на OAuth токен е неуспешно за връзка с доставчик (изисква се изричен абонамент)                        |
| `test.ping`               | Синтетично събитие, използвано от крайната точка на теста                                                            |

Абонаментите приемат `"*"` за стандартни събития. Добавете `"token.refresh_failed"` изрично, за да получавате известия за опресняване OAuth, включително когато се абонирате с `"*"`. Сигналите за опресняване носят доставчика, връзката ID и фиксираната `refresh_failed` класификация. Идентификационните данни и подробностите за грешка нагоре са изключени.

> Забележка: API на диспечера е свързан, но производствените сайтове за повикване за някои от събитията, различни от `test.ping` все още се приземяват. Проверете `grep dispatchEvent`, за да видите кои пътища в момента извикват диспечера във вашето издание.

### `connection.auth_failed`

Наименува единия акаунт (връзка) на набор от доставчици, който не успя да удостовери, така че операторът научава за отменено влизане, докато рутерът продължава да обслужва клиенти от другите акаунти. Два източника го изпращат:

- `stage: "request"`: заявка на живо получи присъда за удостоверяване на 401/403 за този акаунт и рутерът продължи. Най-много веднъж на акаунт на всеки 10 минути. Заявка, чийто токен е бил обновен навреме и чийто повторен опит е успешен, не изпраща нищо.
- `needsReauth: true`: статусът на акаунта е преместен на `expired` (отхвърлен токен за опресняване, липсващ токен за опресняване, отменено влизане). Изпраща се веднъж на епизод, никога не се дедуплира; `stage` е `"request"`, когато заявка на живо паркира акаунта и `"refresh"` за фонови опреснявания и проверки на здравето. Не се съобщава за пенсиониран доставчик.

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

`account` е показваното име на връзката или нейният маскиран имейл. `code` е кратък машинен код (код за грешка нагоре по веригата или клас на грешка на OmniRoute); свободен текст отпада. Полезният товар никога не носи токени, токени за опресняване или тела на отговор нагоре по веригата.

Подобно на `token.refresh_failed`, това събитие не е обхванато от абонамент `*` : уеб кукичката го получава само когато неговият списък със събития именува `connection.auth_failed`.

## Архитектура

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

Работникът стартира със сървъра Node.js и възобновява чакащите доставки след рестартиране. Всяка доставка на опашка носи един и същ `X-Webhook-Id` при всички опити. Рестартиране, след като приемникът приеме заявката и преди SQLite да запише резултата, може да причини дублиране. Получателите могат да използват ID за дедупликация.

## Подписване с HMAC

Когато дадена уеб кука има `secret`, OmniRoute подписва JSON съдържанието и изпраща:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> Имената на заглавките използват префикса `X-Webhook-*` (а не `X-OmniRoute-*`). Стойността на
> подписа е `sha256=<hex>` — проверявайте пълния префикс.

Ако `createWebhook` бъде извикана без таен ключ, DB модулът генерира такъв
(`whsec_<48 hex>`), така че по подразбиране всички уеб куки са подписани.

### Проверка при приемника

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

Винаги проверявайте спрямо **необработеното** тяло на заявката, преди какъвто и да е JSON анализ.

## Политика за повторен опит и неуспех

Доставките на опашка използват следната политика:

- 10 секунди изчакване на опит (`AbortController`).
- HTTP 2xx се брои за успех.
- HTTP 4xx и блокираните дестинации се провалят без повторен опит. Пренасочванията се проверяват от изходящия URL guard при всеки скок.
- HTTP 5xx и мрежовите грешки се опитват повторно с експоненциално забавяне: `2^attempt * 1000 ms` (1s, 2s, 4s).
- След четири опита доставката се записва като неуспешна.
- Всяка доставка актуализира `last_triggered_at`, `last_status` и или нулира, или увеличава `failure_count`.
- Уеб кукичката със `failure_count >= 10` се деактивира автоматично.

## База данни

Таблица `webhooks` (миграция `011_webhooks.sql`):

| Колона              | Тип     | Бележки                                              |
| ------------------- | ------- | ---------------------------------------------------- |
| `id`                | TEXT PK | UUID                                                 |
| `url`               | TEXT    | Дестинация URL                                       |
| `events`            | TEXT    | JSON масив; по подразбиране `["*"]`                  |
| `secret`            | TEXT    | HMAC тайна (автоматично генерирана, ако не е дадена) |
| `enabled`           | INT     | 0/1; по подразбиране е 1                             |
| `description`       | TEXT    | Незадължителен човешки етикет                        |
| `created_at`        | TEXT    | `datetime('now')`                                    |
| `last_triggered_at` | TEXT    | Актуализира се при всеки опит за доставка            |
| `last_status`       | INT     | HTTP състояние на последния опит (0 = мрежа)         |
| `failure_count`     | INT     | Нулира се на 0 при успех, + 1 при неуспех            |

Историята на доставките се запазва в специалната таблица `webhook_deliveries` (миграция `069_webhook_deliveries.sql`), когато доставката достигне краен резултат, в допълнение към сборните броячи в реда `webhooks`. Таблицата `webhook_delivery_queue` съхранява чакащи полезни натоварвания, брой опити и графици за повторни опити до завършване. Типови метаданни (Slack / Discord / Telegram / персонализирани трансформатори на полезен товар) бяха добавени от `070_webhooks_kind_metadata.sql`.

## REST API

Всички крайни точки изискват удостоверяване за управление (`requireManagementAuth`).

| Крайна точка                    | Метод  | Описание                                      |
| ------------------------------- | ------ | --------------------------------------------- |
| `/api/webhooks`                 | GET    | Списък на уеб кукички (маскирани тайни)       |
| `/api/webhooks`                 | POST   | Създайте уеб кукичка                          |
| `/api/webhooks/[id]`            | GET    | Подробности за уеб кукичката (пълна тайна)    |
| `/api/webhooks/[id]`            | PUT    | Актуализиране на полета                       |
| `/api/webhooks/[id]`            | DELETE | Премахнете                                    |
| `/api/webhooks/[id]/test`       | POST   | Задействайте `test.ping` (без повторни опити) |
| `/api/webhooks/[id]/deliveries` | GET    | Скорошни опити за доставка за една уебкукичка |
| `/api/webhooks/validate-url`    | POST   | URL валидиране преди полет (SSRF guard)       |

`GET /api/webhooks` маскира тайната на `<first 10 chars>...`, за да избегне изтичане на страници със списъци. Използвайте `[id]` GET когато наистина имате нужда от тайната.

### Създайте уеб кукичка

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

Ако `secret` е пропуснат, сървърът генерира `whsec_<hex>` тайна и я връща в отговора.

### Тествайте webhook

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

Връща `{ delivered, status, error }`. Не се правят повторни опити — полезно за бързо потвърждаване дали приемникът приема полезния товар и подписа.

## Табло

Страницата на таблото на адрес `/dashboard/webhooks` (вижте
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) предоставя:

- Създаване/редактиране на уебкуки с инструмент за избор на събития
- Индикатор за състояние (активен / неактивен / с грешка) въз основа на `enabled`,
  `failure_count` и `last_status`
- Тестово изпращане с едно щракване
- Ръчно превключване между активирано и деактивирано състояние

## Примери за полезни данни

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
    "message": "Тестово изпращане на уебкук от OmniRoute",
    "webhookId": "<uuid>"
  }
}
```

Структурите на полетата за събития, различни от `test.ping`, се определят от местата на извикване, които ги генерират; третирайте обекта `data` като съвместим с бъдещи версии (добавяйте полета, не разчитайте на тяхното отсъствие).

## Добри практики

- **Проверявайте подписа при всяко изпращане** спрямо необработеното тяло — това предотвратява
  фалшифицирани POST заявки от всеки, който отгатне URL адреса на вашия уебкук.
- **Отговаряйте с 2xx в рамките на ~5 секунди** — диспечерът прекратява заявката след 10 s. Бавните
  получатели ще изчерпят повторните опити и ще увеличат `failure_count`.
- **Направете обработчиците идемпотентни** — повторните опити и семантиката за доставка поне веднъж
  означават, че са възможни дубликати.
- **Абонирайте се минимално** — посочвайте само събитията, които действително използвате; `"*"` ще
  увеличи разходите за получатели, които не контролирате.
- **Следете `failure_count`** — крайните точки се деактивират автоматично след 10 последователни
  неуспеха; нулирайте брояча, като извикате `PUT /api/webhooks/[id]` с `enabled: true`,
  след като коригирате получателя.
- **Сменяйте тайните периодично** — изпратете с `PUT` нова стойност за `secret`, внедрете новата стойност
  при получателя и потвърдете чрез тестовата крайна точка.

## Вижте също

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — пълният интерфейс на API за управление
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — семантика на прекъсвача на веригата / периода за възстановяване
  при грешки на доставчика, показвани чрез `request.failed`
- Изходен код: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`

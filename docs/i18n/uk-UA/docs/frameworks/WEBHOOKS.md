# Webhooks (Українська)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **Джерело правди:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute може запускати веб-хуки HTTP у подіях платформи. Використовуйте їх для інтеграції з Slack, PagerDuty, Datadog, внутрішніми службами оповіщення або будь-яким приймачем HTTP.

Диспетчер підписує кожну доставку за допомогою HMAC-SHA256, повторює спроби в разі тимчасових збоїв, відстежує стан доставки для кожного вебхука та автоматично вимикає кінцеві точки, які постійно виходять з ладу.

## Підтримувані події

Тип `WebhookEvent` (`src/lib/webhooks/eventDescriptions.ts`) визначає підтримувані події:

| Подія                     | Пожежі коли                                                                                                   |
| ------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `request.completed`       | Проксований запит виконано успішно                                                                            |
| `request.failed`          | Проксований запит завершується невдало після всіх retries/fallback                                            |
| `quota.exceeded`          | Ключ API перетинає поріг budget/quota                                                                         |
| `proxy.set_aside`         | Член проксі-пулу відкладається після повторних відмов (лише перехід)                                          |
| `proxy.pool.exhausted`    | Кожен член області проксі-пулу виділено                                                                       |
| `provider.reset_redeemed` | Автоматичне застосування банківських скидань викупив кредит скидання або скидання щотижневого сеансу Claude   |
| `provider.exhausted`      | Кожен обліковий запис постачальника охолоджується (щонайбільше один раз на постачальника кожні 10 хвилин)     |
| `connection.auth_failed`  | Один обліковий запис не пройшов автентифікацію або потребує повторної автентифікації (потрібна явна підписка) |
| `token.refresh_failed`    | Не вдається оновити маркер OAuth для підключення до постачальника (потрібна явна підписка)                    |
| `test.ping`               | Синтетична подія, яка використовується кінцевою точкою тесту                                                  |

Підписки приймають `"*"` для стандартних подій. Додайте `"token.refresh_failed"` явно, щоб отримувати сповіщення про оновлення OAuth, у тому числі під час підписки за допомогою `"*"`. Сповіщення про оновлення містять постачальника, підключення ID та фіксовану класифікацію `refresh_failed`. Облікові дані та деталі помилки висхідного потоку виключаються.

> Примітка: диспетчер API підключений, але сайти робочих викликів для деяких подій, не пов’язаних з `test.ping` усе ще приземляються. Перевірте `grep dispatchEvent`, щоб побачити, які шляхи зараз викликають диспетчер у вашому випуску.

### `connection.auth_failed`

Називає один обліковий запис (підключення) пулу провайдерів, який не пройшов автентифікацію, тому оператор дізнається про відкликаний вхід, тоді як маршрутизатор продовжує обслуговувати клієнтів з інших облікових записів. Його надсилають два джерела:

- `stage: "request"`: живий запит отримав вердикт автентифікації 401/403 для цього облікового запису, і маршрутизатор пішов далі. Щонайбільше один раз на обліковий запис кожні 10 хвилин. Запит, маркер якого було оновлено вчасно та повторна спроба вдала, нічого не надсилає.
- `needsReauth: true`: статус облікового запису змінено на `expired` (відхилений маркер оновлення, відсутній маркер оновлення, скасований вхід). Надсилається один раз за епізод, ніколи не дедуплюється; `stage` — це `"request"` коли живий запит припаркував обліковий запис, і `"refresh"` для фонових оновлень і перевірки справності. Про вихід провайдера не повідомляється.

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

`account` — відображуване ім’я підключення або його замаскована електронна адреса. `code` — це короткий машинний код (код помилки вище за течією або клас помилок OmniRoute); вільний текст вилучено. Корисне навантаження ніколи не містить жетони, токени оновлення або тіла відповіді вгору.

Подібно до `token.refresh_failed`, ця подія не покривається підпискою `*` : вебхук отримує її лише тоді, коли його список подій має назву `connection.auth_failed`.

## Архітектура

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

Працівник запускає сервер Node.js і відновлює незавершені доставки після перезапуску. Кожна доставка в черзі несе однаковий `X-Webhook-Id` під час усіх спроб. Перезапуск після того, як одержувач прийме запит і до того, як SQLite запише результат, може спричинити дублікат. Одержувачі можуть використовувати ID для дедуплікації.

## Підписування HMAC

Коли вебхук має `secret`, OmniRoute підписує тіло JSON і надсилає:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <подія>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<шістнадцятковий HMAC-SHA256(secret, body)>
```

> Назви заголовків використовують префікс `X-Webhook-*` (а не `X-OmniRoute-*`). Значення підпису
> має формат `sha256=<hex>` — перевіряйте повний префікс.

Якщо `createWebhook` викликається без секрету, модуль БД генерує його
(`whsec_<48 hex>`), тому за замовчуванням усі вебхуки підписуються.

### Перевірка на боці одержувача

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

Завжди перевіряйте підпис за **необробленим** тілом запиту до будь-якого розбору JSON.

## Політика повторних спроб і невдач

Для доставки в черзі використовується така політика:

- Тайм-аут 10 секунд на спробу (`AbortController`).
- HTTP 2xx вважається успіхом.
- HTTP 4xx і заблоковані адресати не вдаються без повторної спроби. Перенаправлення перевіряються вихідним URL guard під час кожного переходу.
- HTTP 5xx і помилки мережі повторюються з експоненціальним відстрочкою: `2^attempt * 1000 ms` (1s, 2s, 4s).
- Після чотирьох спроб доставка реєструється як невдала.
- Кожна доставка оновлює `last_triggered_at`, `last_status` і або скидає, або збільшує `failure_count`.
- Вебхук із `failure_count >= 10` автоматично вимикається.

## База даних

Таблиця `webhooks` (міграція `011_webhooks.sql`):

| Колонка             | Тип     | Примітки                                               |
| ------------------- | ------- | ------------------------------------------------------ |
| `id`                | TEXT PK | UUID                                                   |
| `url`               | TEXT    | Пункт призначення URL                                  |
| `events`            | TEXT    | масив JSON ; за замовчуванням `["*"]`                  |
| `secret`            | TEXT    | секрет HMAC (генерується автоматично, якщо не вказано) |
| `enabled`           | INT     | 0/1; за замовчуванням 1                                |
| `description`       | TEXT    | Додаткова мітка людини                                 |
| `created_at`        | TEXT    | `datetime('now')`                                      |
| `last_triggered_at` | TEXT    | Оновлюється під час кожної спроби доставки             |
| `last_status`       | INT     | статус HTTP останньої спроби (0 мережа = )             |
| `failure_count`     | INT     | Скидається до 0 у разі успіху, + 1 у разі невдачі      |

Історія доставки зберігається у спеціальній таблиці `webhook_deliveries` (міграція `069_webhook_deliveries.sql`), коли доставка досягає кінцевого результату, на додаток до сукупних лічильників у рядку `webhooks`. Таблиця `webhook_delivery_queue` зберігає незавершені корисні навантаження, кількість спроб і графіки повторів до завершення. Метадані Kind (Slack / Discord / Telegram / спеціальні трансформатори корисного навантаження) додав `070_webhooks_kind_metadata.sql`.

## REST API

Для всіх кінцевих точок потрібна автентифікація керування (`requireManagementAuth`).

| Кінцева точка                   | метод  | опис                                        |
| ------------------------------- | ------ | ------------------------------------------- |
| `/api/webhooks`                 | GET    | Список веб-хуків (замасковані секрети)      |
| `/api/webhooks`                 | POST   | Створити вебхук                             |
| `/api/webhooks/[id]`            | GET    | Деталі вебхуку (повний секрет)              |
| `/api/webhooks/[id]`            | PUT    | Оновити поля                                |
| `/api/webhooks/[id]`            | DELETE | видалити                                    |
| `/api/webhooks/[id]/test`       | POST   | Запустити `test.ping` (без повторних спроб) |
| `/api/webhooks/[id]/deliveries` | GET    | Останні спроби доставки для одного вебхуку  |
| `/api/webhooks/validate-url`    | POST   | Передпольотна перевірка URL (SSRF guard)    |

`GET /api/webhooks` маскує секрет для `<first 10 chars>...`, щоб уникнути витоку на сторінках списку. Використовуйте `[id]` GET коли вам дійсно потрібен секрет.

### Створити вебхук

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

Якщо `secret` опущено, сервер генерує секрет `whsec_<hex>` і повертає його у відповідь.

### Перевірте вебхук

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

Повертає `{ delivered, status, error }`. Немає повторних спроб. — корисно для швидкої перевірки того, що приймач приймає корисне навантаження та підпис.

## Панель керування

Сторінка панелі керування за адресою `/dashboard/webhooks` (див.
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) надає:

- Створення та редагування вебхуків із засобом вибору подій
- Індикатор стану (активний / неактивний / з помилкою) на основі `enabled`,
  `failure_count` і `last_status`
- Тестову доставку одним натисканням
- Ручне ввімкнення та вимкнення

## Приклади корисного навантаження

### запит.завершено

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

Форми полів для подій, не пов’язаних з `test.ping` визначаються сайтами викликів, які їх видають; обробляти об’єкт `data` як сумісний із напрямком (додавати поля, не залежати від відсутності).

## Рекомендації

- **Перевіряйте підпис кожної доставки** за необробленим тілом запиту — це запобігає підробленим POST-запитам від будь-кого, хто вгадає URL вашого вебхука.
- **Відповідайте кодом 2xx протягом ~5 секунд** — диспетчер перериває очікування через 10 с. Повільні отримувачі витрачатимуть повторні спроби та збільшуватимуть `failure_count`.
- **Зробіть обробники ідемпотентними** — повторні спроби та семантика доставки «щонайменше один раз» означають, що можливі дублікати.
- **Підписуйтеся лише на необхідні події** — указуйте тільки події, які ви фактично обробляєте; `"*"` збільшить навантаження на отримувачів, які ви не контролюєте.
- **Стежте за `failure_count`** — кінцеві точки автоматично вимикаються після 10 послідовних помилок; після виправлення отримувача скиньте лічильник, викликавши `PUT /api/webhooks/[id]` з `enabled: true`.
- **Періодично змінюйте секрети** — надішліть через `PUT` новий `secret`, розгорніть нове значення на отримувачі та підтвердьте його роботу через тестову кінцеву точку.

## Див. також

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — повний набір API керування
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — семантика автоматичного вимикача / періоду очікування
  для збоїв провайдера, що відображаються через `request.failed`
- Вихідний код: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`

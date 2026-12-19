# Webhooks (Русский)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **Источник истины:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute может запускать веб-перехватчики HTTP для событий платформы. Используйте их для интеграции с Slack, PagerDuty, Datadog, внутренними службами оповещения или любым приемником HTTP.

Диспетчер подписывает каждую доставку с помощью HMAC-SHA256, повторяет попытки в случае временных сбоев, отслеживает работоспособность доставки для каждого веб-перехватчика и автоматически отключает конечные точки, которые продолжают выходить из строя.

## Поддерживаемые события

Тип `WebhookEvent` (`src/lib/webhooks/eventDescriptions.ts`) определяет поддерживаемые события:

| Событие                   | Срабатывает, когда                                                                                           |
| ------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `request.completed`       | Прокси-запрос успешно завершен                                                                               |
| `request.failed`          | Прокси-запрос завершается неудачно после того, как retries/fallback                                          |
| `quota.exceeded`          | Ключ API пересекает порог budget/quota                                                                       |
| `proxy.set_aside`         | Участник пула прокси отстраняется после неоднократных отказов (только переход)                               |
| `proxy.pool.exhausted`    | Каждый член области пула прокси выделяется.                                                                  |
| `provider.reset_redeemed` | Автоматическое применение банковских сбросов, погашение кредита сброса или сброс еженедельного сеанса Claude |
| `provider.exhausted`      | Охлаждение каждой учетной записи провайдера (не чаще одного раза для каждого провайдера каждые 10 минут)     |
| `connection.auth_failed`  | Одна учетная запись не прошла аутентификацию или требует повторной аутентификации (требуется явная подписка) |
| `token.refresh_failed`    | Не удается обновить токен OAuth для подключения к поставщику (требуется явная подписка)                      |
| `test.ping`               | Синтетическое событие, используемое конечной точкой теста.                                                   |

Подписки принимают `"*"` для стандартных событий. Добавьте `"token.refresh_failed"` явно, чтобы получать оповещения об обновлении OAuth, в том числе при подписке с помощью `"*"`. Оповещения об обновлении содержат информацию о поставщике, соединении ID и фиксированной классификации `refresh_failed`. Учетные данные и сведения об ошибках восходящего потока исключаются.

> Примечание. Диспетчерская API подключена, но рабочие места вызовов для некоторых событий, не связанных `test.ping` все еще доступны. Проверьте `grep dispatchEvent` чтобы узнать, какие пути в настоящее время вызывают диспетчер в вашем выпуске.

### `connection.auth_failed`

Называет одну учетную запись (соединение) пула провайдеров, для которой не удалось пройти аутентификацию, поэтому оператор узнает об аннулированном входе в систему, в то время как маршрутизатор продолжает обслуживать клиентов из других учетных записей. Его присылают два источника:

- `stage: "request"`: живой запрос получил вердикт аутентификации 401/403 для этой учетной записи, и маршрутизатор продолжил работу. Максимум один раз на аккаунт каждые 10 минут. Запрос, токен которого был вовремя обновлен и повторная попытка которого завершилась успешно, ничего не отправляет.
- `needsReauth: true`: статус учетной записи изменен на `expired` (токен обновления отклонен, токен обновления отсутствует, вход в систему отозван). Отправляется один раз за серию, дедупликация не выполняется; `stage` — это `"request"` когда текущий запрос припарковал учетную запись, и `"refresh"` для фоновых обновлений и проверок работоспособности. О вышедшем на пенсию провайдере не сообщается.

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

`account` — отображаемое имя соединения или его замаскированный адрес электронной почты. `code` — короткий машинный код (код ошибки восходящего потока или класс ошибки OmniRoute); свободный текст удаляется. Полезная нагрузка никогда не содержит токены, токены обновления или тела ответа восходящего потока.

Как и `token.refresh_failed`, это событие не покрывается подпиской `*` : вебхук получает его только тогда, когда его список событий называет `connection.auth_failed`.

## Архитектура

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

Рабочий запускается с сервера Node.js и после перезапуска возобновляет ожидающие поставки. Каждая доставка в очереди несет один и тот же `X-Webhook-Id` при всех попытках. Перезапуск после того, как получатель примет запрос и до того, как SQLite запишет результат, может привести к дублированию. Получатели могут использовать ID для дедупликации.

## Подписание с помощью HMAC

Если у вебхука есть `secret`, OmniRoute подписывает тело JSON и отправляет:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> Имена заголовков используют префикс `X-Webhook-*` (а не `X-OmniRoute-*`). Значение подписи
> имеет вид `sha256=<hex>` — проверяйте его вместе с полным префиксом.

Если `createWebhook` вызывается без секрета, модуль БД генерирует его
(`whsec_<48 hex>`), поэтому по умолчанию все вебхуки подписываются.

### Проверка на стороне получателя

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

Всегда выполняйте проверку по **необработанному** телу запроса до любого разбора JSON.

## Политика повторных попыток и сбоев

Доставки в очереди используют следующую политику:

- 10-секундный тайм-аут на попытку (`AbortController`).
- HTTP 2xx считается успехом.
- HTTP 4xx и заблокированные места назначения завершаются неудачей без повторной попытки. Перенаправления проверяются исходящей защитой URL на каждом прыжке.
- HTTP 5xx и сетевые ошибки повторяются с экспоненциальной задержкой: `2^attempt * 1000 ms` (1 с, 2 с, 4 с).
- После четырех попыток доставка записывается как неудавшаяся.
- Каждая поставка обновляет `last_triggered_at`, `last_status` и либо сбрасывает, либо увеличивает `failure_count`.
- Вебхук с `failure_count >= 10` автоматически отключается.

## База данных

Таблица `webhooks` (миграция `011_webhooks.sql`):

| Столбец             | Тип     | Примечания                                              |
| ------------------- | ------- | ------------------------------------------------------- |
| `id`                | TEXT PK | UUID                                                    |
| `url`               | TEXT    | URL назначения                                          |
| `events`            | TEXT    | массив JSON ; стандартный `["*"]`                       |
| `secret`            | TEXT    | секрет HMAC (создается автоматически, если не указан)   |
| `enabled`           | INT     | 0/1; по умолчанию 1                                     |
| `description`       | TEXT    | Дополнительная человеческая метка                       |
| `created_at`        | TEXT    | `datetime('now')`                                       |
| `last_triggered_at` | TEXT    | Обновляется при каждой попытке доставки                 |
| `last_status`       | INT     | статус HTTP последней попытки (сеть 0 = )               |
| `failure_count`     | INT     | Сбрасывается в 0 в случае успеха, + 1 в случае неудачи. |

История доставки сохраняется в специальной таблице `webhook_deliveries` (миграция `069_webhook_deliveries.sql`), когда доставка достигает конечного результата, в дополнение к совокупным счетчикам в строке `webhooks`. В таблице `webhook_delivery_queue` хранятся ожидающие полезные данные, количество попыток и графики повторов до завершения. Вид метаданных (Slack / Discord / Telegram / пользовательские преобразователи полезной нагрузки) был добавлен `070_webhooks_kind_metadata.sql`.

## REST API

Все конечные точки требуют аутентификации управления (`requireManagementAuth`).

| Конечная точка                  | Метод  | Описание                                                   |
| ------------------------------- | ------ | ---------------------------------------------------------- |
| `/api/webhooks`                 | GET    | Получение списка веб-перехватчиков (секреты замаскированы) |
| `/api/webhooks`                 | POST   | Создать вебхук                                             |
| `/api/webhooks/[id]`            | GET    | Детали вебхука (полный секрет)                             |
| `/api/webhooks/[id]`            | PUT    | Обновить поля                                              |
| `/api/webhooks/[id]`            | DELETE | Удалять                                                    |
| `/api/webhooks/[id]/test`       | POST   | Запустить `test.ping` (без повторных попыток)              |
| `/api/webhooks/[id]/deliveries` | GET    | Недавние попытки доставки для одного вебхука               |
| `/api/webhooks/validate-url`    | POST   | Предполетная проверка URL (охрана SSRF )                   |

`GET /api/webhooks` маскирует секрет `<first 10 chars>...`, чтобы избежать утечки на страницах листинга. Используйте `[id]` GET когда вам действительно нужен секрет.

### Создать вебхук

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

Если `secret` опущен, сервер генерирует секрет `whsec_<hex>` и возвращает его в ответе.

### Тестовый вебхук

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

Возвращает `{ delivered, status, error }`. Повторные попытки не предпринимаются. — полезен для быстрой проверки того, что получатель принимает полезную нагрузку и подпись.

## Панель управления

Страница панели управления по адресу `/dashboard/webhooks` (см.
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) предоставляет следующие возможности:

- Создание и редактирование вебхуков с выбором событий
- Индикатор состояния (активен / неактивен / ошибка) на основе `enabled`,
  `failure_count` и `last_status`
- Тестовая доставка одним нажатием
- Ручное включение и отключение

## Примеры полезной нагрузки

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
    "message": "Тестовая доставка вебхука из OmniRoute",
    "webhookId": "<uuid>"
  }
}
```

Структура полей для событий, отличных от `test.ping`, определяется местами вызова,
которые их создают; считайте объект `data` обратно совместимым при расширении
(добавляйте поля, не полагайтесь на их отсутствие).

## Рекомендации

- **Проверяйте подпись при каждой доставке** по необработанному телу запроса — это
  предотвращает поддельные POST-запросы от тех, кто угадал URL вашего вебхука.
- **Отвечайте кодом 2xx в течение ~5 секунд** — время ожидания диспетчера истекает
  через 10 с. Медленные получатели будут расходовать повторные попытки и увеличивать
  `failure_count`.
- **Обеспечьте идемпотентность обработчиков** — повторные попытки и семантика
  доставки «как минимум один раз» означают, что возможны дубликаты.
- **Подписывайтесь только на необходимое** — указывайте только те события, которые
  вы действительно обрабатываете; `"*"` увеличит нагрузку на получателей, которыми
  вы не управляете.
- **Следите за `failure_count`** — конечные точки автоматически отключаются после
  10 последовательных сбоев; после исправления получателя сбросьте счётчик, вызвав
  `PUT /api/webhooks/[id]` с `enabled: true`.
- **Периодически меняйте секреты** — отправьте новый `secret` с помощью `PUT`,
  разверните новое значение на стороне получателя и проверьте его через тестовую
  конечную точку.

## См. также

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — полный набор методов API управления
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — семантика автоматического
  выключателя и периода восстановления для сбоев провайдера, передаваемых через `request.failed`
- Исходный код: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`

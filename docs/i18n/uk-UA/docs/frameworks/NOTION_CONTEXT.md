# Notion Context Source (Українська)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/NOTION_CONTEXT.md) · 🇪🇹 [am](../../../am/docs/frameworks/NOTION_CONTEXT.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/NOTION_CONTEXT.md) · 🇦🇿 [az](../../../az/docs/frameworks/NOTION_CONTEXT.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/NOTION_CONTEXT.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/NOTION_CONTEXT.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/NOTION_CONTEXT.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/NOTION_CONTEXT.md) · 🇩🇰 [da](../../../da/docs/frameworks/NOTION_CONTEXT.md) · 🇩🇪 [de](../../../de/docs/frameworks/NOTION_CONTEXT.md) · 🇬🇷 [el](../../../el/docs/frameworks/NOTION_CONTEXT.md) · 🇪🇸 [es](../../../es/docs/frameworks/NOTION_CONTEXT.md) · 🇪🇪 [et](../../../et/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/NOTION_CONTEXT.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/NOTION_CONTEXT.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇱 [he](../../../he/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/NOTION_CONTEXT.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/NOTION_CONTEXT.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/NOTION_CONTEXT.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇩 [id](../../../id/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇹 [it](../../../it/docs/frameworks/NOTION_CONTEXT.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/NOTION_CONTEXT.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/NOTION_CONTEXT.md) · 🇰🇭 [km](../../../km/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/NOTION_CONTEXT.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/NOTION_CONTEXT.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/NOTION_CONTEXT.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/NOTION_CONTEXT.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/NOTION_CONTEXT.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/NOTION_CONTEXT.md) · 🇲🇲 [my](../../../my/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇴 [no](../../../no/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [or](../../../or/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/NOTION_CONTEXT.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/NOTION_CONTEXT.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/NOTION_CONTEXT.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/NOTION_CONTEXT.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/NOTION_CONTEXT.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/NOTION_CONTEXT.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/NOTION_CONTEXT.md) · 🇱🇰 [si](../../../si/docs/frameworks/NOTION_CONTEXT.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/NOTION_CONTEXT.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/NOTION_CONTEXT.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/NOTION_CONTEXT.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/NOTION_CONTEXT.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [te](../../../te/docs/frameworks/NOTION_CONTEXT.md) · 🇹🇭 [th](../../../th/docs/frameworks/NOTION_CONTEXT.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/NOTION_CONTEXT.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/NOTION_CONTEXT.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/NOTION_CONTEXT.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/NOTION_CONTEXT.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/NOTION_CONTEXT.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/NOTION_CONTEXT.md)

---

> **Джерело істини:** `src/lib/notion/api.ts` (REST-клієнт), `src/lib/db/notion.ts`
> (зберігання токена), `open-sse/mcp-server/tools/notionTools.ts` (6 інструментів MCP),
> `src/app/api/settings/notion/route.ts` (API налаштувань). Реєстрація інструментів і
> налаштування областей доступу містяться в `open-sse/mcp-server/server.ts`.

## Що це таке

OmniRoute може підключатися до робочого простору **Notion** як до **джерела контексту** — бази
знань із доступом для читання та запису, до якої агенти звертаються через вбудований сервер MCP.
Після налаштування токена інтеграції Notion інструменти MCP дають змогу LLM шукати сторінки
й бази даних, читати вміст сторінок і дерева блоків, виконувати запити до баз даних із фільтрами
та сортуванням і додавати нові блоки — усе через проксі OmniRoute (із повторними спробами,
тайм-аутом і класифікацією помилок), тож модель ніколи не звертається до API Notion безпосередньо.

Інтеграція є тонкою, захищеною обгорткою над офіційним REST API Notion
(`https://api.notion.com/v1`, `Notion-Version: 2026-03-11`). Клієнт
(`src/lib/notion/api.ts`) додає:

- **Повторні спроби з експоненційною затримкою** (до 3 спроб) для `429` і `5xx`.
- **55-секундний тайм-аут запиту** через `AbortController`.
- **Типізовану класифікацію помилок** — `NotionAuthError` (401/403),
  `NotionNotFoundError` (404), `NotionRateLimitError` (429, враховує підказки `retry after`),
  `NotionValidationError` (400/409), `NotionServerError` (5xx),
  `NotionTimeoutError`.
- **Санітизацію повідомлень**, яка вилучає фрагменти, подібні до трасування стека, перед їх показом.

## Налаштування

Є** немає змінної середовища** для маркера Notion — зберігається в таблиці SQLite `key_value` (простір імен `notion`, ключ `integration_token`) через `src/lib/db/notion.ts`. Налаштуйте його з** Джерела контексту** на панелі інструментів кінцевої точки (родна сестра `ObsidianSourceCard` `NotionSourceCard`) або через налаштування REST API.

> [!NOTE]
> Лексема є a** маркер внутрішньої інтеграції Notion** . Створіть інтеграцію в <https://www.notion.com/my-integrations>, а потім надайте доступ до pages/databases до якого OmniRoute має отримати доступ, за допомогою цієї інтеграції (модель дозволів Notion базується на спільному доступі, а не на робочому просторі).

### Налаштувати через REST

```bash
# Save + validate the integration token (POST validates by issuing a test search)
curl -X POST http://localhost:20128/api/settings/notion \
  -H "Content-Type: application/json" \
  -d '{"token":"ntn_xxx"}'

# Check connection status
curl http://localhost:20128/api/settings/notion

# Disconnect (clears the stored token)
curl -X DELETE http://localhost:20128/api/settings/notion
```

Усі три методи вимагають автентифікації панелі інструментів (`isAuthenticated`). На `POST` OmniRoute спочатку запускає тестовий пошук з 1 результатом із новим маркером. Якщо Notion відмовляється або його неможливо зв’язати, виклик з `400` не вдається, і вже збережений маркер залишається на місці. Тоді дійсний маркер замінює збережений; якщо його неможливо зберегти, виклик не вдається за допомогою `500`.

## інструменти MCP (6)

Визначено в `open-sse/mcp-server/tools/notionTools.ts`. Маркер розпізнається під час виклику через `getNotionToken()`; якщо жодного не налаштовано, інструмент видає `"Notion integration token not configured. Set it in Settings > Context Sources."`

| Інструмент                   | Область застосування | опис                                                                                                           |
| ---------------------------- | -------------------- | -------------------------------------------------------------------------------------------------------------- |
| `notion_search`              | `read:notion`        | Пошук сторінок і баз даних за текстовим запитом (повертає заголовки, IDs, URLs). Пагінований.                  |
| `notion_get_page`            | `read:notion`        | Отримати вміст і метадані сторінки за її ID.                                                                   |
| `notion_list_block_children` | `read:notion`        | Список усіх дочірніх блоків блоку або сторінки (дерево блоків). Пагінований.                                   |
| `notion_query_database`      | `read:notion`        | Зробіть запит до бази даних за допомогою необов’язкового `filter` + `sorts` (формат Notion API ). Пагінований. |
| `notion_get_database`        | `read:notion`        | Отримайте schema/metadata бази даних за допомогою ID.                                                          |
| `notion_append_blocks`       | `write:notion`       | Додайте дочірні блоки до існуючого блоку або сторінки (максимум 100 блоків на запит).                          |

### Вхідні параметри

- `notion_search` — `query` (1–500 символів), `pageSize` (1–100, за замовчуванням 20), `startCursor` (необов’язково).
- `notion_get_page` — `pageId` (32-символьний hex або UUID).
- `notion_list_block_children` — `blockId`, `pageSize` (1–100, за замовчуванням 50), `startCursor` (необов’язково).
- `notion_query_database` — `databaseId`, `filter` (необов’язково, формат фільтра Notion ), `sorts` (необов’язковий масив), `pageSize` (1–100, за замовчуванням 50), `startCursor` (необов’язково).
- `notion_get_database` — `databaseId`.
- `notion_append_blocks` — `blockId`, `children` (масив блокових об’єктів), `after` (опціональна позиція).

### Області застосування

Для інструментів читання потрібен `read:notion`, а для запису – `write:notion`. Області примусово застосовуються `withScopeEnforcement()` у `open-sse/mcp-server/server.ts`, коли `OMNIROUTE_MCP_ENFORCE_SCOPES=true`, і завжди для викликаючого HTTP/SSE, чий ключ API не містить `manage`/`admin`; Дозволені області дії абонента походять із `OMNIROUTE_MCP_SCOPES` (розділених комами) або контексту області видимості автентифікованого ключа API. Див. [MCP-SERVER.md](./MCP-SERVER.md) для повної моделі.

## Кінцеві точки

| Метод    | Шлях                   | Призначення                             |
| -------- | ---------------------- | --------------------------------------- |
| `GET`    | `/api/settings/notion` | Повертає `{ connected, hasToken }`.     |
| `POST`   | `/api/settings/notion` | Зберігає та перевіряє токен інтеграції. |
| `DELETE` | `/api/settings/notion` | Від’єднує (видаляє збережений токен).   |

> Це маршрути налаштувань панелі керування. Публічної кінцевої точки проксі-сервера Notion
> `/v1` **немає** — доступ до Notion здійснюється виключно через наведені вище інструменти MCP.

## Варіанти використання

- **Відповіді на основі бази знань** — дозвольте агенту виконати `notion_search` у робочому просторі та
  `notion_get_page` для найрелевантнішого результату перед відповіддю, щоб відповіді посилалися на реальні внутрішні документи.
- **Робочі процеси на основі бази даних** — виконайте `notion_query_database` для бази даних завдань/CRM із
  фільтрами та сортуванням, а потім узагальніть або класифікуйте рядки.
- **Зворотний запис / журналювання** — використовуйте `notion_append_blocks`, щоб додавати нотатки зустрічей, підсумки
  виконання або результати роботи агента до наявної сторінки (лише додавання; без деструктивних змін).
- **Дослідження структури** — використовуйте `notion_list_block_children` для обходу дерева блоків сторінки
  або `notion_get_database`, щоб визначити схему властивостей бази даних перед надсиланням запитів до неї.

## Пов’язані матеріали

- [Сервер MCP](./MCP-SERVER.md) — транспорти, контроль областей доступу, повний перелік інструментів.
- [Джерело контексту Obsidian](./OBSIDIAN_CONTEXT.md) — інше вбудоване джерело контексту.
- [Система пам’яті](./MEMORY.md) — постійна пам’ять розмови (додатковий
  шар контексту, який додається автоматично, а не отримується через інструменти).

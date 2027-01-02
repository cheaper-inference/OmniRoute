# Notion Context Source (Русский)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/NOTION_CONTEXT.md) · 🇪🇹 [am](../../../am/docs/frameworks/NOTION_CONTEXT.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/NOTION_CONTEXT.md) · 🇦🇿 [az](../../../az/docs/frameworks/NOTION_CONTEXT.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/NOTION_CONTEXT.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/NOTION_CONTEXT.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/NOTION_CONTEXT.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/NOTION_CONTEXT.md) · 🇩🇰 [da](../../../da/docs/frameworks/NOTION_CONTEXT.md) · 🇩🇪 [de](../../../de/docs/frameworks/NOTION_CONTEXT.md) · 🇬🇷 [el](../../../el/docs/frameworks/NOTION_CONTEXT.md) · 🇪🇸 [es](../../../es/docs/frameworks/NOTION_CONTEXT.md) · 🇪🇪 [et](../../../et/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/NOTION_CONTEXT.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/NOTION_CONTEXT.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇱 [he](../../../he/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/NOTION_CONTEXT.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/NOTION_CONTEXT.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/NOTION_CONTEXT.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇩 [id](../../../id/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇹 [it](../../../it/docs/frameworks/NOTION_CONTEXT.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/NOTION_CONTEXT.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/NOTION_CONTEXT.md) · 🇰🇭 [km](../../../km/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/NOTION_CONTEXT.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/NOTION_CONTEXT.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/NOTION_CONTEXT.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/NOTION_CONTEXT.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/NOTION_CONTEXT.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/NOTION_CONTEXT.md) · 🇲🇲 [my](../../../my/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇴 [no](../../../no/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [or](../../../or/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/NOTION_CONTEXT.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/NOTION_CONTEXT.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/NOTION_CONTEXT.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/NOTION_CONTEXT.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/NOTION_CONTEXT.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/NOTION_CONTEXT.md) · 🇱🇰 [si](../../../si/docs/frameworks/NOTION_CONTEXT.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/NOTION_CONTEXT.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/NOTION_CONTEXT.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/NOTION_CONTEXT.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/NOTION_CONTEXT.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [te](../../../te/docs/frameworks/NOTION_CONTEXT.md) · 🇹🇭 [th](../../../th/docs/frameworks/NOTION_CONTEXT.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/NOTION_CONTEXT.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/NOTION_CONTEXT.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/NOTION_CONTEXT.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/NOTION_CONTEXT.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/NOTION_CONTEXT.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/NOTION_CONTEXT.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/NOTION_CONTEXT.md)

---

> **Источник истины:** `src/lib/notion/api.ts` (REST-клиент), `src/lib/db/notion.ts`
> (хранение токена), `open-sse/mcp-server/tools/notionTools.ts` (6 инструментов MCP),
> `src/app/api/settings/notion/route.ts` (API настроек). Регистрация инструментов и
> настройка областей доступа находятся в `open-sse/mcp-server/server.ts`.

## Что это такое

OmniRoute может подключаться к рабочему пространству **Notion** в качестве **источника контекста** — базы знаний с доступом на чтение и запись, к которой агенты обращаются через встроенный сервер MCP. После настройки токена интеграции Notion инструменты MCP позволяют LLM искать страницы и базы данных, читать содержимое страниц и деревья блоков, запрашивать базы данных с фильтрами и сортировкой, а также добавлять новые блоки — все запросы проксируются через OmniRoute (с повторными попытками, тайм-аутом и классификацией ошибок), поэтому модель никогда не обращается к API Notion напрямую.

Интеграция представляет собой тонкую и надёжно защищённую оболочку над официальным REST API Notion
(`https://api.notion.com/v1`, `Notion-Version: 2026-03-11`). Клиент
(`src/lib/notion/api.ts`) предоставляет:

- **Повторные попытки с экспоненциальной задержкой** (до 3 попыток) для `429` и `5xx`.
- **Тайм-аут запроса в 55 секунд** с помощью `AbortController`.
- **Типизированную классификацию ошибок** — `NotionAuthError` (401/403),
  `NotionNotFoundError` (404), `NotionRateLimitError` (429, учитывает указания `retry after`),
  `NotionValidationError` (400/409), `NotionServerError` (5xx),
  `NotionTimeoutError`.
- **Очистку сообщений**, удаляющую фрагменты, похожие на трассировку стека, перед их отображением.

## Настраивать

Есть** нет переменной среды** для токена — Notion он хранится в таблице SQLite `key_value` (пространство имен `notion`, ключ `integration_token`) через `src/lib/db/notion.ts`. Настройте его из** Источники контекста** на вкладке панели мониторинга Endpoint (родственный брат `ObsidianSourceCard` `NotionSourceCard`) или через настройки REST API.

> [!NOTE]
> Токен представляет собой** токен внутренней интеграции Notion** . Создайте интеграцию в <https://www.notion.com/my-integrations>, затем поделитесь pages/databases к которому вы хотите, чтобы OmniRoute имел доступ к этой интеграции (модель разрешений Notion основана на общем доступе, а не на уровне всей рабочей области).

### Настроить через REST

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

Все три метода требуют аутентификации панели управления (`isAuthenticated`). В `POST` OmniRoute сначала запускает тестовый поиск по одному результату с новым токеном. Если Notion отклоняет запрос или недоступен, вызов с `400` завершается неудачно, и уже сохраненный токен остается на месте. Действительный токен затем заменяет сохраненный; если его невозможно сохранить, вызов `500` завершается неудачей.

## инструменты MCP (6)

Определено в `open-sse/mcp-server/tools/notionTools.ts`. Токен разрешается во время вызова через `getNotionToken()`; если ничего не настроено, инструмент выдает `"Notion integration token not configured. Set it in Settings > Context Sources."`

| Инструмент                   | Объем          | Описание                                                                                                  |
| ---------------------------- | -------------- | --------------------------------------------------------------------------------------------------------- |
| `notion_search`              | `read:notion`  | Поиск страниц и баз данных по текстовому запросу (возвращает заголовки, IDs, URLs). Разбивка на страницы. |
| `notion_get_page`            | `read:notion`  | Получите содержимое и метаданные страницы по ее ID.                                                       |
| `notion_list_block_children` | `read:notion`  | Список всех дочерних блоков блока или страницы (дерево блоков). Разбивка на страницы.                     |
| `notion_query_database`      | `read:notion`  | Запрос к базе данных с необязательным `filter` + `sorts` (формат Notion API ). Разбивка на страницы.      |
| `notion_get_database`        | `read:notion`  | Получите schema/metadata базы данных с помощью ID.                                                        |
| `notion_append_blocks`       | `write:notion` | Добавьте дочерние блоки к существующему блоку или странице (максимум 100 блоков на запрос).               |

### Входные параметры

- `notion_search` — `query` (1–500 символов), `pageSize` (1–100, по умолчанию 20), `startCursor` (необязательно).
- `notion_get_page` — `pageId` (32-значный шестнадцатеричный код или UUID).
- `notion_list_block_children` — `blockId`, `pageSize` (1–100, по умолчанию 50), `startCursor` (необязательно).
- `notion_query_database` — `databaseId`, `filter` (необязательно, формат фильтра Notion ), `sorts` (необязательный массив), `pageSize` (1–100, по умолчанию 50), `startCursor` (необязательно).
- `notion_get_database` — `databaseId`.
- `notion_append_blocks` — `blockId`, `children` (массив блочных объектов), `after` (необязательная позиция).

### Области применения

Для инструментов чтения требуется `read:notion`, а для инструментов записи — `write:notion`. Области применяются `withScopeEnforcement()` в `open-sse/mcp-server/server.ts`, когда `OMNIROUTE_MCP_ENFORCE_SCOPES=true`, и всегда для вызывающей стороны HTTP/SSE у которой в ключе API отсутствует `manage`/`admin`; Разрешенные области вызывающего объекта берутся из контекста области действия `OMNIROUTE_MCP_SCOPES` (через запятую) или аутентифицированного ключа API. См. [MCP-SERVER.md](./MCP-SERVER.md) для получения полной модели.

## Конечные точки

| Метод    | Путь                   | Назначение                                        |
| -------- | ---------------------- | ------------------------------------------------- |
| `GET`    | `/api/settings/notion` | Возвращает `{ connected, hasToken }`.             |
| `POST`   | `/api/settings/notion` | Сохраняет и проверяет токен интеграции.           |
| `DELETE` | `/api/settings/notion` | Отключает интеграцию (удаляет сохранённый токен). |

> Это маршруты настроек панели управления. Публичной прокси-конечной точки
> `/v1` для Notion **нет** — доступ к Notion осуществляется исключительно через указанные выше инструменты MCP.

## Сценарии использования

- **Ответы на основе базы знаний** — позвольте агенту выполнить `notion_search` в рабочем пространстве и
  `notion_get_page` для первого результата перед ответом, чтобы ответы ссылались на реальные внутренние документы.
- **Рабочие процессы на основе базы данных** — выполните `notion_query_database` для базы данных задач/CRM с
  фильтрами и сортировкой, а затем обобщите или распределите строки по приоритетам.
- **Обратная запись / ведение журнала** — используйте `notion_append_blocks`, чтобы добавлять заметки со встреч, сводки
  запусков или результаты работы агента на существующую страницу (только добавление; без деструктивных изменений).
- **Исследование структуры** — используйте `notion_list_block_children` для обхода дерева блоков страницы
  или `notion_get_database`, чтобы узнать схему свойств базы данных перед выполнением запроса к ней.

## Связанные материалы

- [Сервер MCP](./MCP-SERVER.md) — способы передачи данных, применение ограничений области доступа и полный список инструментов.
- [Источник контекста Obsidian](./OBSIDIAN_CONTEXT.md) — другой встроенный источник контекста.
- [Система памяти](./MEMORY.md) — постоянная память бесед (дополнительный
  слой контекста, который внедряется автоматически, а не извлекается инструментами).

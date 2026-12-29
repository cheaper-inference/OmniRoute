# Providers — Claude Web (Русский)

🌐 **Languages:** 🇺🇸 [English](../../../../providers/CLAUDE_WEB.md) · 🇪🇹 [am](../../../am/docs/providers/CLAUDE_WEB.md) · 🇸🇦 [ar](../../../ar/docs/providers/CLAUDE_WEB.md) · 🇦🇿 [az](../../../az/docs/providers/CLAUDE_WEB.md) · 🇧🇬 [bg](../../../bg/docs/providers/CLAUDE_WEB.md) · 🇧🇩 [bn](../../../bn/docs/providers/CLAUDE_WEB.md) · 🇧🇦 [bs](../../../bs/docs/providers/CLAUDE_WEB.md) · 🇨🇿 [cs](../../../cs/docs/providers/CLAUDE_WEB.md) · 🇩🇰 [da](../../../da/docs/providers/CLAUDE_WEB.md) · 🇩🇪 [de](../../../de/docs/providers/CLAUDE_WEB.md) · 🇬🇷 [el](../../../el/docs/providers/CLAUDE_WEB.md) · 🇪🇸 [es](../../../es/docs/providers/CLAUDE_WEB.md) · 🇪🇪 [et](../../../et/docs/providers/CLAUDE_WEB.md) · 🇮🇷 [fa](../../../fa/docs/providers/CLAUDE_WEB.md) · 🇫🇮 [fi](../../../fi/docs/providers/CLAUDE_WEB.md) · 🇫🇷 [fr](../../../fr/docs/providers/CLAUDE_WEB.md) · 🇮🇪 [ga](../../../ga/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [gu](../../../gu/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ha](../../../ha/docs/providers/CLAUDE_WEB.md) · 🇮🇱 [he](../../../he/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [hi](../../../hi/docs/providers/CLAUDE_WEB.md) · 🇭🇷 [hr](../../../hr/docs/providers/CLAUDE_WEB.md) · 🇭🇺 [hu](../../../hu/docs/providers/CLAUDE_WEB.md) · 🇦🇲 [hy](../../../hy/docs/providers/CLAUDE_WEB.md) · 🇮🇩 [id](../../../id/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ig](../../../ig/docs/providers/CLAUDE_WEB.md) · 🇮🇹 [it](../../../it/docs/providers/CLAUDE_WEB.md) · 🇯🇵 [ja](../../../ja/docs/providers/CLAUDE_WEB.md) · 🇬🇪 [ka](../../../ka/docs/providers/CLAUDE_WEB.md) · 🇰🇭 [km](../../../km/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [kn](../../../kn/docs/providers/CLAUDE_WEB.md) · 🇰🇷 [ko](../../../ko/docs/providers/CLAUDE_WEB.md) · 🇱🇹 [lt](../../../lt/docs/providers/CLAUDE_WEB.md) · 🇱🇻 [lv](../../../lv/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ml](../../../ml/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [mr](../../../mr/docs/providers/CLAUDE_WEB.md) · 🇲🇾 [ms](../../../ms/docs/providers/CLAUDE_WEB.md) · 🇲🇹 [mt](../../../mt/docs/providers/CLAUDE_WEB.md) · 🇲🇲 [my](../../../my/docs/providers/CLAUDE_WEB.md) · 🇳🇵 [ne](../../../ne/docs/providers/CLAUDE_WEB.md) · 🇳🇱 [nl](../../../nl/docs/providers/CLAUDE_WEB.md) · 🇳🇴 [no](../../../no/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [or](../../../or/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [pa](../../../pa/docs/providers/CLAUDE_WEB.md) · 🇵🇭 [phi](../../../phi/docs/providers/CLAUDE_WEB.md) · 🇵🇱 [pl](../../../pl/docs/providers/CLAUDE_WEB.md) · 🇵🇹 [pt](../../../pt/docs/providers/CLAUDE_WEB.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/providers/CLAUDE_WEB.md) · 🇷🇴 [ro](../../../ro/docs/providers/CLAUDE_WEB.md) · 🇱🇰 [si](../../../si/docs/providers/CLAUDE_WEB.md) · 🇸🇰 [sk](../../../sk/docs/providers/CLAUDE_WEB.md) · 🇸🇮 [sl](../../../sl/docs/providers/CLAUDE_WEB.md) · 🇷🇸 [sr](../../../sr/docs/providers/CLAUDE_WEB.md) · 🇸🇪 [sv](../../../sv/docs/providers/CLAUDE_WEB.md) · 🇰🇪 [sw](../../../sw/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ta](../../../ta/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [te](../../../te/docs/providers/CLAUDE_WEB.md) · 🇹🇭 [th](../../../th/docs/providers/CLAUDE_WEB.md) · 🇹🇷 [tr](../../../tr/docs/providers/CLAUDE_WEB.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/providers/CLAUDE_WEB.md) · 🇵🇰 [ur](../../../ur/docs/providers/CLAUDE_WEB.md) · 🇺🇿 [uz](../../../uz/docs/providers/CLAUDE_WEB.md) · 🇻🇳 [vi](../../../vi/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [yo](../../../yo/docs/providers/CLAUDE_WEB.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/providers/CLAUDE_WEB.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/providers/CLAUDE_WEB.md)

---

## `claude-web`

`claude-web` отправляет запросы чата в формате OpenAI через аутентифицированный сеанс браузера `claude.ai`. Исполнитель нормализует предоставленный файл cookie, разрешает одну аутентифицированную организацию, подготавливает состояние диалога, выбирает прямой транспорт или транспорт браузера и строго транслирует восходящий ответ SSE. Оркестровка находится в `open-sse/executors/claude-web.ts:320`.

> **Вы впервые знакомы с поставщиками веб-куки?**
>
> Читать**`docs/getting-started/WEB-COOKIE-GUIDE.md`** для общего процесса настройки, рекомендаций по аутентификации, ограничений и устранения неполадок, прежде чем следовать этому руководству для конкретного поставщика.

### Каталог моделей

Реестр провайдера предоставляет именно эти четыре статические модели IDs (`open-sse/config/providers/registry/claude/web/index.ts:17`):

| Модель ID                | Отображаемое имя              |
| ------------------------ | ----------------------------- |
| `claude-sonnet-5-5`      | Claude Sonnet 5.5 (Интернет)  |
| `claude-haiku-5-5`       | Claude Haiku 5.5 (веб-версия) |
| `claude-sonnet-5`        | Claude Сонет 5 (Интернет)     |
| `claude-3-opus-20240229` | Claude Opus 3 (Интернет)      |

Любая другая модель ID отклоняется с кодом 400, прежде чем что-либо будет отправлено в `claude.ai`.

> **Устаревшая модель:** `claude-sonnet-4-6` больше не предлагается бесплатным средством выбора claude.ai (он был указан как устаревший в записи 2026-12-07 и удален 2026-12-15), поэтому его нет в реестре. Запросы, прикрепленные к `cw/claude-sonnet-4-6`, теперь возвращают 400; вместо этого используйте указанную модель (по умолчанию используется `claude-haiku-5-5` ).

Обнаружение динамических моделей не реализовано для этого поставщика. Список выше представляет собой каталог времени выполнения.

> [!WARNING]
> **Claude Web — это способ доступа к Claude для бесплатных пользователей claude.ai, а не для платных пользователей.** Платный аккаунт, использующий его, скорее всего, будет навсегда заблокирован за нарушение Условий обслуживания. По этой причине в списке моделей этого поставщика представлены только модели, которые может использовать бесплатная учетная запись, а также Opus 3, которую Claude Code не предлагает.** Платным пользователям настоятельно рекомендуется вместо этого использовать код Claude или Anthropic API** , если только им не нужен Опус 3.

### Полномочия и разрешение организации

Укажите либо полный заголовок файла cookie `claude.ai`, либо чистое значение сеанса. Голые значения нормализуются до `sessionKey`; другие файлы cookie сохраняются, если они предоставлены. Исполнитель принимает файл cookie через `cookie` или `apiKey` и считывает необязательные значения `deviceId` и `orgId` из данных соединения (`open-sse/executors/claude-web.ts:72`).

Если `orgId` отсутствует, исполнитель вызывает `GET https://claude.ai/api/organizations` и использует первую организацию, возвращенную аутентифицированным веб-сеансом Claude (`open-sse/executors/claude-web.ts:141`). Он не закрывается, когда не возвращается действующая организация, сообщает об отклоненной авторизации сеанса как 401 и отличает запрос Cloudflare от сбоя аутентификации.

### Разговорные операции

Необязательный объект `claude_web` верхнего уровня является строгим. Неизвестные поля отклоняются. Принимаемые поля определены в `open-sse/executors/claude-web/session.ts:50`:

| Поле                  | Значение                                                                                |
| --------------------- | --------------------------------------------------------------------------------------- |
| `operation`           | `completion` по умолчанию; используйте `retry` для повторного хода                      |
| `conversation_id`     | Явное UUID для существующего разговора                                                  |
| `parent_message_uuid` | Явное UUID для сообщения помощника для родителей                                        |
| `timezone`            | Действительное название часового пояса IANA                                             |
| `locale`              | Структурно допустимая локаль                                                            |
| `tool_states`         | Дополнительный массив состояний инструментов учетной записи, ограниченный 128 записями. |

Подготовленные запросы используют одну из двух вышестоящих конечных точек (`open-sse/executors/claude-web.ts:203`):

- Новая или последующая публикация сообщений на `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/completion`.
- Повторная попытка публикации в `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/retry_completion`.

Новый поворот включает в себя `create_conversation_params`. Кэшированное или явно связанное последующее действие включает `parent_message_uuid` и опускает `create_conversation_params`. Повторная попытка требует состояния диалога и родительского сообщения и не отправляет приглашение (`open-sse/executors/claude-web/session.ts:254`). Новые разговоры открывают аутентифицированный UI по адресу `/new`; кэшированные или явно связанные последующие действия открывают конкретную страницу разговора (`open-sse/executors/claude-web/session.ts:324`).

Состояние разговора — это кэш в памяти, ключ которого зависит от области учетной записи SHA-256 и канонической расшифровки вызывающего абонента. Срок действия записей истекает через 30 минут, а кеш ограничен 5000 записями (`open-sse/executors/claude-web/session.ts:12`). Состояние фиксируется только после того, как анализатор строгого потока обнаружит `message_stop`; процесс перезапускается, отбрасывает его. При промахе в кэше запрос из нескольких сообщений сериализуется в одно приглашение на восстановление вместо автоматического удаления более ранних сообщений.

Языковой стандарт и часовой пояс используют этот приоритет: запросите значение `claude_web`, значение соединения, значение времени выполнения, затем `en-US` для языкового стандарта или `UTC` для часового пояса (`open-sse/executors/claude-web/session.ts:218`).

### Инструменты и полезные данные запросов

Прямые запросы преобразуют только структурно допустимые инструменты функции OpenAI предоставленные вызывающей стороной. Не существует созданного статического списка инструментов по умолчанию (`open-sse/executors/claude-web/payload.ts:102`).

Вместо этого запросы браузера захватывают аутентифицированный запрос UI и сохраняют инструменты учетной записи, состояния инструментов и персонализированные стили. Подготовленные поля UUID беседы, модели, рассуждения, подсказки и сообщения по-прежнему переопределяют перехваченный запрос (`open-sse/executors/claude-web/browserTransport.ts:175`). Шаблоны браузера ограничены хэшем учетной записи, организации, файла cookie, локали и часового пояса и истекают через 30 минут (`open-sse/executors/claude-web/browserTransport.ts:11`, `open-sse/executors/claude-web/browserTransport.ts:158`). Если в прямом запросе нет инструментов вызывающей стороны, он может повторно использовать этот шаблон с областью действия; Инструменты явного вызова имеют приоритет (`open-sse/executors/claude-web/browserTransport.ts:214`).

### Выбор транспорта

Путь по умолчанию — `sendClaudeWebDirect()`, который вызывает `tlsFetchClaude()` с настроенным профилем Chrome 146 и предоставленным файлом cookie (`open-sse/services/claudeTlsClient.ts:23`). Он не запускает решатель и не создает заменяющий файл cookie.

Задайте для `WEB_COOKIE_USE_BROWSER` `1`, `true` или `on` чтобы сделать адаптер браузера на уровне учетной записи основным транспортом. Установите для `OMNIROUTE_BROWSER_POOL` одно из тех же значений, чтобы разрешить распознанному вызову Cloudflare 403 вернуться от прямой транспортировки к адаптеру браузера (`open-sse/executors/claude-web.ts:195`). Другие сбои HTTP не вызывают этот откат.

Адаптер браузера хранит файлы cookie внутри одного и того же объединенного контекста Playwright, использует хешированный ключ с ограниченной областью действия, описанный выше, и отправляет завершение из этого контекста (`open-sse/executors/claude-web/browserTransport.ts:444`). Он никогда не экспортирует файлы cookie, определенные браузером, в прямой клиент TLS. Для повторных попыток браузера требуется шаблон UI с неистекшим сроком действия, привязанный к тому же фактическому контексту Playwright (`open-sse/executors/claude-web/browserTransport.ts:467`). Чтение ответов браузера выполняется постепенно на аутентифицированной странице, учитывает отмену запроса и отменяет тело восходящего потока, как только оно превысит 16 MiB (`open-sse/executors/claude-web/browserTransport.ts:259`).

Исполнитель возвращает отредактированный прогноз аудита в общий регистратор запросов: исключаются организация, диалог и сообщение UUIDs, текст подсказки, определения инструментов, файлы cookie и идентификаторы устройств (`open-sse/executors/claude-web.ts:237`, `open-sse/executors/claude-web.ts:252`). Исключения транспорта также возвращают общую ошибку соединения, а не выданное сообщение.

### поведение SSE

`createClaudeWebResponse()` обрабатывает кадрирование LF или CRLF и многострочные поля `data:`. Он сопоставляет текстовые дельты с `content`, мыслительные дельты с `reasoning_content`, а известные события метаданных с расширением ответа `claude_web`. Каждое событие метаданных проецируется через собственный список разрешенных полей (`open-sse/executors/claude-web/stream.ts:37`). Метаданные разговора, родительского-сообщения, помощника-сообщения и операции также возвращаются в заголовках `X-OmniRoute-Claude-Web-*` (`open-sse/executors/claude-web/stream.ts:364`).

Анализатор не закрывается из-за неправильного формата JSON, восходящих событий `error`, неизвестных типов событий, неправильного порядка, несоответствия блоков содержимого или EOF перед `message_stop`. Потоковый вывод генерирует один завершающий фрагмент и один `[DONE]`; буферизованный вывод использует тот же синтаксический анализатор. Анализатор немедленно обрабатывает `message_stop` как терминал, отменяет конечные данные восходящего потока и передает отмену нисходящего потока восходящему читателю (`open-sse/executors/claude-web/stream.ts:461`, `open-sse/executors/claude-web/stream.ts:563`). Незавершенные линии SSE и накопленные события ограничены 1 MiB (`open-sse/executors/claude-web/stream.ts:17`, `open-sse/executors/claude-web/stream.ts:62`).

### Файлы

| Файл                                                     | Цель                                           |
| -------------------------------------------------------- | ---------------------------------------------- |
| `open-sse/config/providers/registry/claude/web/index.ts` | Реестр моделей статического поставщика         |
| `open-sse/executors/claude-web.ts`                       | Оркестровка исполнителя                        |
| `open-sse/executors/claude-web/payload.ts`               | Трансформация полезной нагрузки и инструментов |
| `open-sse/executors/claude-web/session.ts`               | Включение состояния и кэш транскриптов         |
| `open-sse/executors/claude-web/transport.ts`             | Адаптер для прямой транспортировки             |
| `open-sse/executors/claude-web/browserTransport.ts`      | Адаптер браузера на уровне учетной записи      |
| `open-sse/executors/claude-web/stream.ts`                | Строгий перевод SSE                            |
| `open-sse/services/claudeTlsClient.ts`                   | Родной транспорт TLS                           |
| `open-sse/services/browserPool.ts`                       | Объединенные контексты Playwright              |

### Тестирование

Запустите детерминированный веб-пакет Claude без реальных учетных данных:

```powershell
node --import tsx/esm --test tests/unit/claude-web-auto-refresh.test.ts tests/unit/claude-web-browser-transport.test.ts tests/unit/claude-web-executor-split.test.ts tests/unit/claude-web-live-alignment.test.ts tests/unit/claude-web-payload-runtime.test.ts tests/unit/claude-web-session.test.ts tests/unit/claude-web-sonnet5-registry-6209.test.ts tests/unit/claude-web-stream.test.ts tests/unit/claude-web-transport.test.ts tests/unit/claude-web.test.ts tests/unit/issue-6662-repro.test.ts
```

Случаи, зависящие от драматурга, в `tests/unit/claude-web-auto-refresh.test.ts` явно пропускаются. В настоящее время этот репозиторий не определяет сертифицированный скрипт интерактивного веб-тестирования Claude, поэтому пропущенные случаи не являются доказательством во время выполнения.

### Настраивать

1. Запустите OmniRoute с помощью `npm run dev` или встроенной установки.
2. Откройте информационную панель «Поставщики → → Добавить поставщика».
3. Выберите категорию веб-файлов cookie и Claude Web.
4. Вставьте полный заголовок файла cookie, скопированный из аутентифицированного запроса `claude.ai`.

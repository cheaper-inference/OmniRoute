# Providers — Claude Web (Українська)

🌐 **Languages:** 🇺🇸 [English](../../../../providers/CLAUDE_WEB.md) · 🇪🇹 [am](../../../am/docs/providers/CLAUDE_WEB.md) · 🇸🇦 [ar](../../../ar/docs/providers/CLAUDE_WEB.md) · 🇦🇿 [az](../../../az/docs/providers/CLAUDE_WEB.md) · 🇧🇬 [bg](../../../bg/docs/providers/CLAUDE_WEB.md) · 🇧🇩 [bn](../../../bn/docs/providers/CLAUDE_WEB.md) · 🇧🇦 [bs](../../../bs/docs/providers/CLAUDE_WEB.md) · 🇨🇿 [cs](../../../cs/docs/providers/CLAUDE_WEB.md) · 🇩🇰 [da](../../../da/docs/providers/CLAUDE_WEB.md) · 🇩🇪 [de](../../../de/docs/providers/CLAUDE_WEB.md) · 🇬🇷 [el](../../../el/docs/providers/CLAUDE_WEB.md) · 🇪🇸 [es](../../../es/docs/providers/CLAUDE_WEB.md) · 🇪🇪 [et](../../../et/docs/providers/CLAUDE_WEB.md) · 🇮🇷 [fa](../../../fa/docs/providers/CLAUDE_WEB.md) · 🇫🇮 [fi](../../../fi/docs/providers/CLAUDE_WEB.md) · 🇫🇷 [fr](../../../fr/docs/providers/CLAUDE_WEB.md) · 🇮🇪 [ga](../../../ga/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [gu](../../../gu/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ha](../../../ha/docs/providers/CLAUDE_WEB.md) · 🇮🇱 [he](../../../he/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [hi](../../../hi/docs/providers/CLAUDE_WEB.md) · 🇭🇷 [hr](../../../hr/docs/providers/CLAUDE_WEB.md) · 🇭🇺 [hu](../../../hu/docs/providers/CLAUDE_WEB.md) · 🇦🇲 [hy](../../../hy/docs/providers/CLAUDE_WEB.md) · 🇮🇩 [id](../../../id/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ig](../../../ig/docs/providers/CLAUDE_WEB.md) · 🇮🇹 [it](../../../it/docs/providers/CLAUDE_WEB.md) · 🇯🇵 [ja](../../../ja/docs/providers/CLAUDE_WEB.md) · 🇬🇪 [ka](../../../ka/docs/providers/CLAUDE_WEB.md) · 🇰🇭 [km](../../../km/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [kn](../../../kn/docs/providers/CLAUDE_WEB.md) · 🇰🇷 [ko](../../../ko/docs/providers/CLAUDE_WEB.md) · 🇱🇹 [lt](../../../lt/docs/providers/CLAUDE_WEB.md) · 🇱🇻 [lv](../../../lv/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ml](../../../ml/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [mr](../../../mr/docs/providers/CLAUDE_WEB.md) · 🇲🇾 [ms](../../../ms/docs/providers/CLAUDE_WEB.md) · 🇲🇹 [mt](../../../mt/docs/providers/CLAUDE_WEB.md) · 🇲🇲 [my](../../../my/docs/providers/CLAUDE_WEB.md) · 🇳🇵 [ne](../../../ne/docs/providers/CLAUDE_WEB.md) · 🇳🇱 [nl](../../../nl/docs/providers/CLAUDE_WEB.md) · 🇳🇴 [no](../../../no/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [or](../../../or/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [pa](../../../pa/docs/providers/CLAUDE_WEB.md) · 🇵🇭 [phi](../../../phi/docs/providers/CLAUDE_WEB.md) · 🇵🇱 [pl](../../../pl/docs/providers/CLAUDE_WEB.md) · 🇵🇹 [pt](../../../pt/docs/providers/CLAUDE_WEB.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/providers/CLAUDE_WEB.md) · 🇷🇴 [ro](../../../ro/docs/providers/CLAUDE_WEB.md) · 🇷🇺 [ru](../../../ru/docs/providers/CLAUDE_WEB.md) · 🇱🇰 [si](../../../si/docs/providers/CLAUDE_WEB.md) · 🇸🇰 [sk](../../../sk/docs/providers/CLAUDE_WEB.md) · 🇸🇮 [sl](../../../sl/docs/providers/CLAUDE_WEB.md) · 🇷🇸 [sr](../../../sr/docs/providers/CLAUDE_WEB.md) · 🇸🇪 [sv](../../../sv/docs/providers/CLAUDE_WEB.md) · 🇰🇪 [sw](../../../sw/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ta](../../../ta/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [te](../../../te/docs/providers/CLAUDE_WEB.md) · 🇹🇭 [th](../../../th/docs/providers/CLAUDE_WEB.md) · 🇹🇷 [tr](../../../tr/docs/providers/CLAUDE_WEB.md) · 🇵🇰 [ur](../../../ur/docs/providers/CLAUDE_WEB.md) · 🇺🇿 [uz](../../../uz/docs/providers/CLAUDE_WEB.md) · 🇻🇳 [vi](../../../vi/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [yo](../../../yo/docs/providers/CLAUDE_WEB.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/providers/CLAUDE_WEB.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/providers/CLAUDE_WEB.md)

---

## `claude-web`

`claude-web` надсилає запити на чат у форматі OpenAI через автентифікований сеанс браузера `claude.ai`. Виконавець нормалізує надані файли cookie, вирішує одну автентифіковану організацію, готує стан розмови, вибирає прямий транспорт або передачу через браузер і точно перекладає вихідну відповідь SSE. Оркестровка в `open-sse/executors/claude-web.ts:320`.

> **Не знайомі з постачальниками веб-файлів cookie?**
>
> Прочитайте**`docs/getting-started/WEB-COOKIE-GUIDE.md`** для ознайомлення з загальним процесом налаштування, вказівками щодо автентифікації, обмеженнями та усуненням несправностей, перш ніж слідувати цьому посібнику для конкретного постачальника.

### Каталог моделей

Реєстр постачальників надає саме ці чотири статичні моделі IDs (`open-sse/config/providers/registry/claude/web/index.ts:17`):

| Модель ID                | Відображуване ім'я      |
| ------------------------ | ----------------------- |
| `claude-sonnet-5-5`      | Claude Sonnet 5.5 (веб) |
| `claude-haiku-5-5`       | Claude Haiku 5.5 (веб)  |
| `claude-sonnet-5`        | Claude Сонет 5 (веб)    |
| `claude-3-opus-20240229` | Claude Opus 3 (веб)     |

Будь-яка інша модель ID відхиляється з 400 перед тим, як щось буде надіслано до `claude.ai`.

> **Модель на пенсії:** `claude-sonnet-4-6` більше не пропонується безкоштовним засобом вибору claude.ai (він був указаний як вилучений у записі 2026-12-07 і видалений 2026-12-15), тому його немає в реєстрі. Запити, закріплені в `cw/claude-sonnet-4-6`, тепер повертають 400; замість цього використовуйте модель із списку (`claude-haiku-5-5` є типовим).

Динамічне виявлення моделі не реалізовано для цього постачальника. Наведений вище список є каталогом часу виконання.

> [!WARNING]
> **Claude Web — це спосіб для безкоштовних користувачів claude.ai отримати доступ до Claude, а не для платних користувачів.** Платний обліковий запис, який його використовує, з високою ймовірністю буде назавжди забанений за порушення Умов використання. З цієї причини список моделей цього постачальника містить лише моделі, які можуть використовувати безкоштовні облікові записи, а також Opus 3, який не пропонує Claude Code.** Платним користувачам наполегливо радимо замість цього використовувати код Claude або Anthropic API** , якщо їм не потрібен Opus 3.

### Облікові дані та дозвіл організації

Укажіть або повний заголовок `claude.ai` Cookie, або чисте значення сеансу. Голі значення нормалізуються до `sessionKey`; інші файли cookie зберігаються, якщо їх надано. Виконавець приймає файл cookie через `cookie` або `apiKey` і зчитує необов’язкові значення `deviceId` і `orgId` із даних підключення (`open-sse/executors/claude-web.ts:72`).

Якщо `orgId` відсутній, виконавець викликає `GET https://claude.ai/api/organizations` і використовує першу організацію, повернуту автентифікованим веб-сеансом Claude (`open-sse/executors/claude-web.ts:141`). Він не закривається, якщо не повертається дійсна організація, повідомляє про відхилену авторизацію сеансу як 401 і відрізняє виклик Cloudflare від помилки автентифікації.

### Розмовні операції

Додатковий об’єкт `claude_web` верхнього рівня є суворим. Невідомі поля відхиляються. Його прийнятні поля визначені в `open-sse/executors/claude-web/session.ts:50`:

| Поле                  | Значення                                                                      |
| --------------------- | ----------------------------------------------------------------------------- |
| `operation`           | `completion` за замовчуванням; використовуйте `retry` для повторного ходу     |
| `conversation_id`     | Явний UUID для існуючої розмови                                               |
| `parent_message_uuid` | Явний UUID для повідомлення батьківського помічника                           |
| `timezone`            | Дійсна назва часового поясу IANA                                              |
| `locale`              | Структурно допустима локаль                                                   |
| `tool_states`         | Додатковий масив стану інструментів облікового запису, обмежений 128 записами |

Підготовлені запити використовують одну з двох вихідних кінцевих точок (`open-sse/executors/claude-web.ts:203`):

- Нова або наступна черга додає до `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/completion`.
- Повторна спроба публікації в `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/retry_completion`.

Нова черга включає `create_conversation_params`. Кешована або явно пов’язана подальша дія включає `parent_message_uuid` і пропускає `create_conversation_params`. Повторна спроба потребує як розмови, так і стану батьківського повідомлення та не надсилає запит (`open-sse/executors/claude-web/session.ts:254`). Нові розмови відкривають автентифікований UI за адресою `/new`; кешовані або явно пов’язані подальші дії відкривають точну сторінку розмови (`open-sse/executors/claude-web/session.ts:324`).

Стан розмови – це кеш у пам’яті, який визначається областю дії облікового запису SHA-256 та канонічної транскрипції абонента. Термін дії записів закінчується через 30 хвилин, а кеш-пам’ять обмежено 5000 записами (`open-sse/executors/claude-web/session.ts:12`). Стан фіксується лише після того, як аналізатор суворого потоку спостерігає за `message_stop`; процес перезапускається, відкиньте його. У разі промаху кешу запит із кількома повідомленнями серіалізується в одну підказку для відновлення замість тихого видалення попередніх повідомлень.

Локаль і часовий пояс використовують такий пріоритет: запитайте значення `claude_web`, значення з’єднання, значення часу виконання, потім `en-US` для локалі або `UTC` для часового поясу (`open-sse/executors/claude-web/session.ts:218`).

### Інструменти та запити корисного навантаження

Прямі запити перетворюють лише структурно дійсні інструменти функції OpenAI надані абонентом. Немає сфабрикованого статичного списку інструментів за замовчуванням (`open-sse/executors/claude-web/payload.ts:102`).

Натомість запити веб-переглядача фіксують автентифікований запит UI та зберігають його інструменти облікового запису, стани інструментів і персоналізовані стилі. Підготовлена розмова, модель, міркування, підказка та поля UUID повідомлення все ще замінюють захоплений запит (`open-sse/executors/claude-web/browserTransport.ts:175`). Шаблони веб-переглядача залежать від хешу облікового запису, організації, файлів cookie, локалі та часового поясу та закінчуються через 30 хвилин (`open-sse/executors/claude-web/browserTransport.ts:11`, `open-sse/executors/claude-web/browserTransport.ts:158`). Якщо прямий запит не має інструментів виклику, він може повторно використовувати цей шаблон із областю дії; інструменти явного виклику мають пріоритет (`open-sse/executors/claude-web/browserTransport.ts:214`).

### Вибір транспорту

Шлях за замовчуванням — `sendClaudeWebDirect()`, який викликає `tlsFetchClaude()` із налаштованим профілем Chrome 146 і наданим файлом cookie (`open-sse/services/claudeTlsClient.ts:23`). Він не запускає розв’язувач і не створює файл cookie на заміну.

Встановіть для `WEB_COOKIE_USE_BROWSER` `1`, `true` або `on` щоб зробити адаптер браузера з областю облікового запису основним транспортом. Встановіть для `OMNIROUTE_BROWSER_POOL` одне з тих самих значень, щоб дозволити розпізнаному виклику Cloudflare 403 повернутися від прямого транспортування до адаптера браузера (`open-sse/executors/claude-web.ts:195`). Інші збої HTTP не викликають цей відкат.

Адаптер браузера зберігає файли cookie в тому самому об’єднаному контексті Playwright, використовує описаний вище хешований ключ із областю дії та надсилає завершення з цього контексту (`open-sse/executors/claude-web/browserTransport.ts:444`). Він ніколи не експортує файли cookie, визначені браузером, у прямий клієнт TLS. Для повторних спроб браузера потрібен непрострочений шаблон UI прив’язаний до того самого фактичного контексту Playwright (`open-sse/executors/claude-web/browserTransport.ts:467`). Зчитування відповіді браузера виконується поступово на автентифікованій сторінці, виконується скасування запиту та скасовується вихідне тіло, щойно воно перевищує 16 MiB (`open-sse/executors/claude-web/browserTransport.ts:259`).

Виконавець повертає відредаговану проекцію аудиту до спільного реєстратора запитів: організація, розмова та повідомлення UUIDs, текст підказки, визначення інструментів, файли cookie та ідентифікатори пристроїв виключені (`open-sse/executors/claude-web.ts:237`, `open-sse/executors/claude-web.ts:252`). Транспортні винятки також повертають загальну помилку підключення, а не викинуте повідомлення.

### поведінка SSE

`createClaudeWebResponse()` обробляє кадрування LF або CRLF і багаторядкові поля `data:`. Він відображає текстові дельти на `content`, мисленні дельти на `reasoning_content` і відомі події метаданих на розширення відповіді `claude_web`. Кожна подія метаданих проектується через власний білий список полів (`open-sse/executors/claude-web/stream.ts:37`). Розмова, батьківське повідомлення, повідомлення помічника та метадані операції також повертаються в заголовках `X-OmniRoute-Claude-Web-*` (`open-sse/executors/claude-web/stream.ts:364`).

Синтаксичний аналізатор не закривається через неправильно сформований JSON, події `error` вгорі, невідомі типи подій, недійсне впорядкування, невідповідності блоків вмісту або EOF перед `message_stop`. Потоковий вихід видає один фінішний фрагмент і один `[DONE]`; буферизований вихід використовує той самий аналізатор. Синтаксичний аналізатор негайно розглядає `message_stop` як термінал, скасовує кінцеві дані висхідного потоку та поширює скасування низхідного потоку до зчитувача верхнього потоку (`open-sse/executors/claude-web/stream.ts:461`, `open-sse/executors/claude-web/stream.ts:563`). Незавершені рядки SSE та накопичені події обмежені 1 MiB (`open-sse/executors/claude-web/stream.ts:17`, `open-sse/executors/claude-web/stream.ts:62`).

### Файли

| Файл                                                     | призначення                                         |
| -------------------------------------------------------- | --------------------------------------------------- |
| `open-sse/config/providers/registry/claude/web/index.ts` | Статичний реєстр моделі провайдера                  |
| `open-sse/executors/claude-web.ts`                       | Оркестровка виконавця                               |
| `open-sse/executors/claude-web/payload.ts`               | Трансформація корисного навантаження та інструменту |
| `open-sse/executors/claude-web/session.ts`               | Увімкнути кеш стану та стенограми                   |
| `open-sse/executors/claude-web/transport.ts`             | Адаптер для прямого транспортування                 |
| `open-sse/executors/claude-web/browserTransport.ts`      | Адаптер браузера в межах облікового запису          |
| `open-sse/executors/claude-web/stream.ts`                | Строгий переклад SSE                                |
| `open-sse/services/claudeTlsClient.ts`                   | Рідний транспорт TLS                                |
| `open-sse/services/browserPool.ts`                       | Об’єднані контексти Playwright                      |

### Тестування

Запустіть детермінований веб-пакет Claude без справжніх облікових даних:

```powershell
node --import tsx/esm --test tests/unit/claude-web-auto-refresh.test.ts tests/unit/claude-web-browser-transport.test.ts tests/unit/claude-web-executor-split.test.ts tests/unit/claude-web-live-alignment.test.ts tests/unit/claude-web-payload-runtime.test.ts tests/unit/claude-web-session.test.ts tests/unit/claude-web-sonnet5-registry-6209.test.ts tests/unit/claude-web-stream.test.ts tests/unit/claude-web-transport.test.ts tests/unit/claude-web.test.ts tests/unit/issue-6662-repro.test.ts
```

Залежні від драматурга випадки в `tests/unit/claude-web-auto-refresh.test.ts` явно пропускаються. У цьому репозиторії наразі не визначено сценарій живого тестування Claude Web з обліковими даними, тому ці пропущені випадки не є доказом виконання.

### Налаштування

1. Запустіть OmniRoute за допомогою `npm run dev` або вбудованої інсталяції.
2. Відкрийте інформаційну панель → Providers → Add Provider.
3. Виберіть категорію Web Cookie і Claude Web.
4. Вставте повний заголовок Cookie, скопійований із автентифікованого запиту `claude.ai`.

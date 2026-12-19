# Providers — Claude Web (Български)

🌐 **Languages:** 🇺🇸 [English](../../../../providers/CLAUDE_WEB.md) · 🇪🇹 [am](../../../am/docs/providers/CLAUDE_WEB.md) · 🇸🇦 [ar](../../../ar/docs/providers/CLAUDE_WEB.md) · 🇦🇿 [az](../../../az/docs/providers/CLAUDE_WEB.md) · 🇧🇩 [bn](../../../bn/docs/providers/CLAUDE_WEB.md) · 🇧🇦 [bs](../../../bs/docs/providers/CLAUDE_WEB.md) · 🇨🇿 [cs](../../../cs/docs/providers/CLAUDE_WEB.md) · 🇩🇰 [da](../../../da/docs/providers/CLAUDE_WEB.md) · 🇩🇪 [de](../../../de/docs/providers/CLAUDE_WEB.md) · 🇬🇷 [el](../../../el/docs/providers/CLAUDE_WEB.md) · 🇪🇸 [es](../../../es/docs/providers/CLAUDE_WEB.md) · 🇪🇪 [et](../../../et/docs/providers/CLAUDE_WEB.md) · 🇮🇷 [fa](../../../fa/docs/providers/CLAUDE_WEB.md) · 🇫🇮 [fi](../../../fi/docs/providers/CLAUDE_WEB.md) · 🇫🇷 [fr](../../../fr/docs/providers/CLAUDE_WEB.md) · 🇮🇪 [ga](../../../ga/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [gu](../../../gu/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ha](../../../ha/docs/providers/CLAUDE_WEB.md) · 🇮🇱 [he](../../../he/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [hi](../../../hi/docs/providers/CLAUDE_WEB.md) · 🇭🇷 [hr](../../../hr/docs/providers/CLAUDE_WEB.md) · 🇭🇺 [hu](../../../hu/docs/providers/CLAUDE_WEB.md) · 🇦🇲 [hy](../../../hy/docs/providers/CLAUDE_WEB.md) · 🇮🇩 [id](../../../id/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ig](../../../ig/docs/providers/CLAUDE_WEB.md) · 🇮🇹 [it](../../../it/docs/providers/CLAUDE_WEB.md) · 🇯🇵 [ja](../../../ja/docs/providers/CLAUDE_WEB.md) · 🇬🇪 [ka](../../../ka/docs/providers/CLAUDE_WEB.md) · 🇰🇭 [km](../../../km/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [kn](../../../kn/docs/providers/CLAUDE_WEB.md) · 🇰🇷 [ko](../../../ko/docs/providers/CLAUDE_WEB.md) · 🇱🇹 [lt](../../../lt/docs/providers/CLAUDE_WEB.md) · 🇱🇻 [lv](../../../lv/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ml](../../../ml/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [mr](../../../mr/docs/providers/CLAUDE_WEB.md) · 🇲🇾 [ms](../../../ms/docs/providers/CLAUDE_WEB.md) · 🇲🇹 [mt](../../../mt/docs/providers/CLAUDE_WEB.md) · 🇲🇲 [my](../../../my/docs/providers/CLAUDE_WEB.md) · 🇳🇵 [ne](../../../ne/docs/providers/CLAUDE_WEB.md) · 🇳🇱 [nl](../../../nl/docs/providers/CLAUDE_WEB.md) · 🇳🇴 [no](../../../no/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [or](../../../or/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [pa](../../../pa/docs/providers/CLAUDE_WEB.md) · 🇵🇭 [phi](../../../phi/docs/providers/CLAUDE_WEB.md) · 🇵🇱 [pl](../../../pl/docs/providers/CLAUDE_WEB.md) · 🇵🇹 [pt](../../../pt/docs/providers/CLAUDE_WEB.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/providers/CLAUDE_WEB.md) · 🇷🇴 [ro](../../../ro/docs/providers/CLAUDE_WEB.md) · 🇷🇺 [ru](../../../ru/docs/providers/CLAUDE_WEB.md) · 🇱🇰 [si](../../../si/docs/providers/CLAUDE_WEB.md) · 🇸🇰 [sk](../../../sk/docs/providers/CLAUDE_WEB.md) · 🇸🇮 [sl](../../../sl/docs/providers/CLAUDE_WEB.md) · 🇷🇸 [sr](../../../sr/docs/providers/CLAUDE_WEB.md) · 🇸🇪 [sv](../../../sv/docs/providers/CLAUDE_WEB.md) · 🇰🇪 [sw](../../../sw/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ta](../../../ta/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [te](../../../te/docs/providers/CLAUDE_WEB.md) · 🇹🇭 [th](../../../th/docs/providers/CLAUDE_WEB.md) · 🇹🇷 [tr](../../../tr/docs/providers/CLAUDE_WEB.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/providers/CLAUDE_WEB.md) · 🇵🇰 [ur](../../../ur/docs/providers/CLAUDE_WEB.md) · 🇺🇿 [uz](../../../uz/docs/providers/CLAUDE_WEB.md) · 🇻🇳 [vi](../../../vi/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [yo](../../../yo/docs/providers/CLAUDE_WEB.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/providers/CLAUDE_WEB.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/providers/CLAUDE_WEB.md)

---

## `claude-web`

`claude-web` изпраща заявки за чат във формат OpenAI чрез удостоверена сесия на браузъра `claude.ai`. Изпълнителят нормализира предоставената бисквитка, разрешава една удостоверена организация, подготвя състояние на разговор, избира директен или браузърен транспорт и стриктно превежда SSE отговора нагоре по веригата. Оркестрацията е в `open-sse/executors/claude-web.ts:320`.

> **Нови доставчици на уеб бисквитки?**
>
> Прочетете**`docs/getting-started/WEB-COOKIE-GUIDE.md`** за общия процес на настройка, насоки за удостоверяване, ограничения и отстраняване на неизправности, преди да следвате това ръководство за конкретния доставчик.

### Каталог с модели

Регистърът на доставчика разкрива точно тези четири статични модела IDs (`open-sse/config/providers/registry/claude/web/index.ts:17`):

| Модел ID                 | Екранно име            |
| ------------------------ | ---------------------- |
| `claude-sonnet-5-5`      | Claude сонет 5.5 (уеб) |
| `claude-haiku-5-5`       | Claude Haiku 5.5 (уеб) |
| `claude-sonnet-5`        | Claude Сонет 5 (уеб)   |
| `claude-3-opus-20240229` | Claude Opus 3 (уеб)    |

Всеки друг модел ID се отказва с 400, преди нещо да бъде изпратено до `claude.ai`.

> **Пенсиониран модел:** `claude-sonnet-4-6` вече не се предлага от безплатния инструмент за избор на claude.ai (беше посочен като пенсиониран в записа на 2026-12-07 и премахнат от 2026-12-15), така че не е в регистъра. Заявките, фиксирани към `cw/claude-sonnet-4-6`, сега връщат 400; вместо това използвайте посочен модел (`claude-haiku-5-5` е по подразбиране).

Динамичното откриване на модел не е внедрено за този доставчик. Списъкът по-горе е каталогът за изпълнение.

> [!WARNING]
> **Claude Web е начин за безплатни потребители на claude.ai да достигнат до Claude, а не начин за платени потребители.** Платен акаунт, който го използва, е много вероятно да бъде забранен за постоянно поради нарушаване на Общите условия. Поради тази причина списъкът с модели на този доставчик съдържа само моделите, които може да използва безплатен акаунт, плюс Opus 3, който Claude Code не предлага.** На платените потребители се препоръчва да използват Claude кода или Anthropic API вместо това** , освен ако не се нуждаят от Opus 3.

### Резолюция на пълномощията и организацията

Предоставете или пълната заглавка `claude.ai` Cookie, или гола стойност на сесията. Голите стойности са нормализирани към `sessionKey`; други бисквитки се запазват, ако са предоставени. Изпълнителят приема бисквитката чрез `cookie` или `apiKey` и чете незадължителни стойности `deviceId` и `orgId` от данните за връзката (`open-sse/executors/claude-web.ts:72`).

Ако `orgId` липсва, изпълнителят извиква `GET https://claude.ai/api/organizations` и използва първата организация, върната от удостоверената Claude уеб сесия (`open-sse/executors/claude-web.ts:141`). Той се затваря неуспешно, когато не се върне валидна организация, отчита отхвърлена сесия като 401 и разграничава Cloudflare предизвикателство от грешка при удостоверяване.

### Операции за разговор

Незадължителният `claude_web` обект от най-високо ниво е строг. Неизвестните полета се отхвърлят. Неговите приети полета са дефинирани в `open-sse/executors/claude-web/session.ts:50`:

| Поле                  | Значение                                                                            |
| --------------------- | ----------------------------------------------------------------------------------- |
| `operation`           | `completion` по подразбиране; използвайте `retry` за повторен опит                  |
| `conversation_id`     | Изрично UUID за съществуващ разговор                                                |
| `parent_message_uuid` | Изрично UUID за съобщението за родителски асистент                                  |
| `timezone`            | Валидно име на часовата зона IANA                                                   |
| `locale`              | Структурно валиден локал                                                            |
| `tool_states`         | Незадължителен масив за състояние на инструмента за акаунт, ограничен до 128 записа |

Подготвените заявки използват една от двете крайни точки нагоре по веригата (`open-sse/executors/claude-web.ts:203`):

- Нов или последващ ред публикува в `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/completion`.
- Повторен опит за публикации в `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/retry_completion`.

Нов ред включва `create_conversation_params`. Кеширано или изрично свързано последващо действие включва `parent_message_uuid` и пропуска `create_conversation_params`. Повторният опит изисква както състояние на разговор, така и състояние на родителско съобщение и не изпраща подкана (`open-sse/executors/claude-web/session.ts:254`). Нови разговори отварят удостоверения UI в `/new`; кеширани или изрично свързани последващи действия отварят точната страница за разговор (`open-sse/executors/claude-web/session.ts:324`).

Състоянието на разговора е кеш в паметта, ключиран от обхвата на SHA-256 акаунта и каноничния препис на повикващия. Записите изтичат след 30 минути и кешът е ограничен до 5000 записа (`open-sse/executors/claude-web/session.ts:12`). Състоянието се ангажира само след като стриктният анализатор на потока спазва `message_stop`; процесът се рестартира, изхвърлете го. При пропуск в кеша, заявката за множество съобщения се сериализира в една подкана за възстановяване, вместо безшумно да се изпускат по-ранни съобщения.

Локалът и часовата зона използват този приоритет: поискайте `claude_web` стойност, стойност на връзката, стойност за време на изпълнение, след това `en-US` за локал или `UTC` за часова зона (`open-sse/executors/claude-web/session.ts:218`).

### Инструменти и заявка за полезни товари

Директните заявки трансформират само структурно валидни OpenAI функционални инструменти, предоставени от повикващия. Няма измислен статичен списък с инструменти по подразбиране (`open-sse/executors/claude-web/payload.ts:102`).

Заявките на браузъра вместо това улавят удостоверената UI заявка и запазват нейните инструменти за акаунт, състояния на инструменти и персонализирани стилове. Подготвен разговор, модел, разсъждение, подкана и полета UUID на съобщението все още заместват заснетата заявка (`open-sse/executors/claude-web/browserTransport.ts:175`). Шаблоните на браузъра са обхванати от хеш на акаунт, организация, бисквитка, локал и часова зона и изтичат след 30 минути (`open-sse/executors/claude-web/browserTransport.ts:11`, `open-sse/executors/claude-web/browserTransport.ts:158`). Когато директна заявка няма инструменти за повикване, тя може да използва повторно този шаблон с обхват; изричните инструменти за извикване имат предимство (`open-sse/executors/claude-web/browserTransport.ts:214`).

### Избор на транспорт

Пътят по подразбиране е `sendClaudeWebDirect()`, който извиква `tlsFetchClaude()` с конфигурирания профил на Chrome 146 и предоставената бисквитка (`open-sse/services/claudeTlsClient.ts:23`). Той не стартира решаващ инструмент или произвежда заместваща бисквитка.

Задайте `WEB_COOKIE_USE_BROWSER` на `1`, `true` или `on` за да направите адаптера на браузъра с обхват на акаунта основен транспорт. Задайте `OMNIROUTE_BROWSER_POOL` на една от същите стойности, за да позволите на разпознато предизвикателство Cloudflare 403 да се върне от директен транспорт към адаптера на браузъра (`open-sse/executors/claude-web.ts:195`). Други повреди HTTP не задействат този резервен вариант.

Адаптерът на браузъра запазва бисквитките в същия обединен Playwright контекст, използва описания по-горе хеширан ключ с обхват и изпраща завършването от този контекст (`open-sse/executors/claude-web/browserTransport.ts:444`). Той никога не експортира бисквитка, разрешена от браузъра, в директния TLS клиент. Повторните опити на браузъра изискват неизтекъл UI шаблон, обвързан със същия действителен Playwright контекст (`open-sse/executors/claude-web/browserTransport.ts:467`). Четенията на отговора на браузъра се изпълняват постепенно в удостоверената страница, уважават анулирането на заявката и отменят тялото нагоре по веригата веднага щом надхвърли 16 MiB (`open-sse/executors/claude-web/browserTransport.ts:259`).

Изпълнителят връща редактирана прогноза за одит към регистратора на споделени заявки: организация, разговор и съобщение UUIDs, подканващ текст, дефиниции на инструменти, бисквитки и идентификатори на устройства са изключени (`open-sse/executors/claude-web.ts:237`, `open-sse/executors/claude-web.ts:252`). Транспортните изключения също връщат обща грешка при свързване, а не хвърленото съобщение.

### SSE поведение

`createClaudeWebResponse()` обработва LF или CRLF рамки и многоредови `data:` полета. Той съпоставя текстови делти към `content`, мислещи делти към `reasoning_content` и известни събития с метаданни към разширението за отговор `claude_web`. Всяко събитие с метаданни се проектира чрез собствен списък с разрешени полета (`open-sse/executors/claude-web/stream.ts:37`). Метаданните за разговора, родителското съобщение, асистентското съобщение и операцията също се връщат в заглавките `X-OmniRoute-Claude-Web-*` (`open-sse/executors/claude-web/stream.ts:364`).

Анализаторът не успява да се затвори при неправилно образуван JSON, `error` събития нагоре по веригата, неизвестни типове събития, невалидно подреждане, несъответствия на блокове на съдържанието или EOF преди `message_stop`. Поточният изход излъчва една финална част и един `[DONE]`; буферираният изход използва същия анализатор. Анализаторът третира `message_stop` като терминал незабавно, отменя последващите данни нагоре по веригата и разпространява анулирането надолу по веригата към четеца нагоре по веригата (`open-sse/executors/claude-web/stream.ts:461`, `open-sse/executors/claude-web/stream.ts:563`). Непрекратените SSE линии и натрупаните събития са ограничени до 1 MiB (`open-sse/executors/claude-web/stream.ts:17`, `open-sse/executors/claude-web/stream.ts:62`).

### файлове

| Файл                                                     | Цел                                          |
| -------------------------------------------------------- | -------------------------------------------- |
| `open-sse/config/providers/registry/claude/web/index.ts` | Регистър на статичен модел на доставчик      |
| `open-sse/executors/claude-web.ts`                       | Оркестрация на изпълнителя                   |
| `open-sse/executors/claude-web/payload.ts`               | Полезен товар и трансформация на инструменти |
| `open-sse/executors/claude-web/session.ts`               | Обърнете кеша за състояние и препис          |
| `open-sse/executors/claude-web/transport.ts`             | Адаптер за директен транспорт                |
| `open-sse/executors/claude-web/browserTransport.ts`      | Адаптер за браузър с обхват на акаунт        |
| `open-sse/executors/claude-web/stream.ts`                | Строг SSE превод                             |
| `open-sse/services/claudeTlsClient.ts`                   | Роден TLS транспорт                          |
| `open-sse/services/browserPool.ts`                       | Обединени Playwright контексти               |

### Тестване

Стартирайте детерминирания уеб пакет Claude без реални идентификационни данни:

```powershell
node --import tsx/esm --test tests/unit/claude-web-auto-refresh.test.ts tests/unit/claude-web-browser-transport.test.ts tests/unit/claude-web-executor-split.test.ts tests/unit/claude-web-live-alignment.test.ts tests/unit/claude-web-payload-runtime.test.ts tests/unit/claude-web-session.test.ts tests/unit/claude-web-sonnet5-registry-6209.test.ts tests/unit/claude-web-stream.test.ts tests/unit/claude-web-transport.test.ts tests/unit/claude-web.test.ts tests/unit/issue-6662-repro.test.ts
```

Зависимите от драматурга случаи в `tests/unit/claude-web-auto-refresh.test.ts` са изрично пропуснати. Това хранилище понастоящем не дефинира скрипт за тестване на живо Claude Web с удостоверения, така че тези пропуснати случаи не са доказателство за изпълнение.

### Настройка

1. Стартирайте OmniRoute с `npm run dev` или вградена инсталация.
2. Отворете таблото за управление → Доставчици → Добавяне на доставчик.
3. Изберете категорията Web Cookie и Claude Web.
4. Поставете пълната заглавка на бисквитката, копирана от удостоверена `claude.ai` заявка.

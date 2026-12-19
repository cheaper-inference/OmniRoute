# Providers — Claude Web (Српски)

🌐 **Languages:** 🇺🇸 [English](../../../../providers/CLAUDE_WEB.md) · 🇪🇹 [am](../../../am/docs/providers/CLAUDE_WEB.md) · 🇸🇦 [ar](../../../ar/docs/providers/CLAUDE_WEB.md) · 🇦🇿 [az](../../../az/docs/providers/CLAUDE_WEB.md) · 🇧🇬 [bg](../../../bg/docs/providers/CLAUDE_WEB.md) · 🇧🇩 [bn](../../../bn/docs/providers/CLAUDE_WEB.md) · 🇧🇦 [bs](../../../bs/docs/providers/CLAUDE_WEB.md) · 🇨🇿 [cs](../../../cs/docs/providers/CLAUDE_WEB.md) · 🇩🇰 [da](../../../da/docs/providers/CLAUDE_WEB.md) · 🇩🇪 [de](../../../de/docs/providers/CLAUDE_WEB.md) · 🇬🇷 [el](../../../el/docs/providers/CLAUDE_WEB.md) · 🇪🇸 [es](../../../es/docs/providers/CLAUDE_WEB.md) · 🇪🇪 [et](../../../et/docs/providers/CLAUDE_WEB.md) · 🇮🇷 [fa](../../../fa/docs/providers/CLAUDE_WEB.md) · 🇫🇮 [fi](../../../fi/docs/providers/CLAUDE_WEB.md) · 🇫🇷 [fr](../../../fr/docs/providers/CLAUDE_WEB.md) · 🇮🇪 [ga](../../../ga/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [gu](../../../gu/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ha](../../../ha/docs/providers/CLAUDE_WEB.md) · 🇮🇱 [he](../../../he/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [hi](../../../hi/docs/providers/CLAUDE_WEB.md) · 🇭🇷 [hr](../../../hr/docs/providers/CLAUDE_WEB.md) · 🇭🇺 [hu](../../../hu/docs/providers/CLAUDE_WEB.md) · 🇦🇲 [hy](../../../hy/docs/providers/CLAUDE_WEB.md) · 🇮🇩 [id](../../../id/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ig](../../../ig/docs/providers/CLAUDE_WEB.md) · 🇮🇹 [it](../../../it/docs/providers/CLAUDE_WEB.md) · 🇯🇵 [ja](../../../ja/docs/providers/CLAUDE_WEB.md) · 🇬🇪 [ka](../../../ka/docs/providers/CLAUDE_WEB.md) · 🇰🇭 [km](../../../km/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [kn](../../../kn/docs/providers/CLAUDE_WEB.md) · 🇰🇷 [ko](../../../ko/docs/providers/CLAUDE_WEB.md) · 🇱🇹 [lt](../../../lt/docs/providers/CLAUDE_WEB.md) · 🇱🇻 [lv](../../../lv/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ml](../../../ml/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [mr](../../../mr/docs/providers/CLAUDE_WEB.md) · 🇲🇾 [ms](../../../ms/docs/providers/CLAUDE_WEB.md) · 🇲🇹 [mt](../../../mt/docs/providers/CLAUDE_WEB.md) · 🇲🇲 [my](../../../my/docs/providers/CLAUDE_WEB.md) · 🇳🇵 [ne](../../../ne/docs/providers/CLAUDE_WEB.md) · 🇳🇱 [nl](../../../nl/docs/providers/CLAUDE_WEB.md) · 🇳🇴 [no](../../../no/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [or](../../../or/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [pa](../../../pa/docs/providers/CLAUDE_WEB.md) · 🇵🇭 [phi](../../../phi/docs/providers/CLAUDE_WEB.md) · 🇵🇱 [pl](../../../pl/docs/providers/CLAUDE_WEB.md) · 🇵🇹 [pt](../../../pt/docs/providers/CLAUDE_WEB.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/providers/CLAUDE_WEB.md) · 🇷🇴 [ro](../../../ro/docs/providers/CLAUDE_WEB.md) · 🇷🇺 [ru](../../../ru/docs/providers/CLAUDE_WEB.md) · 🇱🇰 [si](../../../si/docs/providers/CLAUDE_WEB.md) · 🇸🇰 [sk](../../../sk/docs/providers/CLAUDE_WEB.md) · 🇸🇮 [sl](../../../sl/docs/providers/CLAUDE_WEB.md) · 🇸🇪 [sv](../../../sv/docs/providers/CLAUDE_WEB.md) · 🇰🇪 [sw](../../../sw/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ta](../../../ta/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [te](../../../te/docs/providers/CLAUDE_WEB.md) · 🇹🇭 [th](../../../th/docs/providers/CLAUDE_WEB.md) · 🇹🇷 [tr](../../../tr/docs/providers/CLAUDE_WEB.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/providers/CLAUDE_WEB.md) · 🇵🇰 [ur](../../../ur/docs/providers/CLAUDE_WEB.md) · 🇺🇿 [uz](../../../uz/docs/providers/CLAUDE_WEB.md) · 🇻🇳 [vi](../../../vi/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [yo](../../../yo/docs/providers/CLAUDE_WEB.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/providers/CLAUDE_WEB.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/providers/CLAUDE_WEB.md)

---

## `claude-web`

`claude-web` шаље захтеве за ћаскање у ОпенАИ формату кроз проверену сесију `claude.ai` претраживача. Извршитељ нормализује достављени колачић, решава једну аутентификовану организацију, припрема стање разговора, бира директан транспорт или транспорт претраживача и стриктно преводи упстреам SSE одговор. Оркестрација је у `open-sse/executors/claude-web.ts:320`.

> **Нови сте у добављачима веб колачића?**
>
> Читај**`docs/getting-started/WEB-COOKIE-GUIDE.md`** за општи процес подешавања, упутства за аутентификацију, ограничења и решавање проблема пре него што следите овај водич за специфичан провајдер.

### Каталог модела

Регистар добављача излаже управо ова четири статичка модела IDs (`open-sse/config/providers/registry/claude/web/index.ts:17`):

| Модел ID                 | Име за приказ          |
| ------------------------ | ---------------------- |
| `claude-sonnet-5-5`      | Claude сонет 5.5 (веб) |
| `claude-haiku-5-5`       | Claude Хаику 5.5 (веб) |
| `claude-sonnet-5`        | Claude сонет 5 (веб)   |
| `claude-3-opus-20240229` | Claude Опус 3 (веб)    |

Било који други модел ID је одбијен са 400 пре него што се било шта пошаље у `claude.ai`.

> **пензионисани модел:** `claude-sonnet-4-6` више не нуди бесплатни бирач цлауде.аи (наведен је као пензионисан у снимању 2026-12-07 и уклоњен до 2026-12-15), тако да није у регистру. Захтеви закачени на `cw/claude-sonnet-4-6` сада враћају 400; уместо тога користите наведени модел (`claude-haiku-5-5` је подразумевани).

Откривање динамичког модела није имплементирано за овог добављача. Горња листа је каталог времена извршавања.

> [!WARNING]
> **Claude Веб је начин да бесплатни цлауде.аи корисници дођу до Claude, а не начин за плаћене кориснике.** Плаћени налог који га користи ће врло вероватно бити трајно забрањен због кршења Услова коришћења услуге. Из тог разлога листа модела овог провајдера садржи само моделе које бесплатни налог може да користи, плус Опус 3, који Claude Цоде не нуди.** Корисницима који се плаћају веома се саветује да уместо њих користе Claude код или Anthropic API** , осим ако им не треба Опус 3.

### Акредитиви и организациона резолуција

Наведите или цело заглавље `claude.ai` колачића или вредност голе сесије. Голе вредности су нормализоване на `sessionKey`; остали колачићи се чувају ако су достављени. Извршитељ прихвата колачић преко `cookie` или `apiKey` и чита опционе вредности `deviceId` и `orgId` из података о вези (`open-sse/executors/claude-web.ts:72`).

Ако је `orgId` одсутан, извршилац позива `GET https://claude.ai/api/organizations` и користи прву организацију коју је вратила аутентификована Claude веб сесија (`open-sse/executors/claude-web.ts:141`). Не успева да се затвори када није враћена ниједна важећа организација, пријављује одбијену ауторизацију сесије као 401 и разликује Cloudflare изазов од неуспеха аутентификације.

### Операције разговора

Опциони `claude_web` објекат највишег нивоа је строг. Непозната поља се одбијају. Његова прихваћена поља су дефинисана у `open-sse/executors/claude-web/session.ts:50`:

| Поље                  | Значење                                                          |
| --------------------- | ---------------------------------------------------------------- |
| `operation`           | `completion` подразумевано; користите `retry` за поновни покушај |
| `conversation_id`     | Експлицитно UUID за постојећи разговор                           |
| `parent_message_uuid` | Експлицитно UUID за поруку помоћника родитеља                    |
| `timezone`            | Важеће име IANA временске зоне                                   |
| `locale`              | Структурно важећи локалитет                                      |
| `tool_states`         | Опциони низ стања алата налога, ограничен на 128 уноса           |

Припремљени захтеви користе једну од две горње крајње тачке (`open-sse/executors/claude-web.ts:203`):

- Ново или накнадно окретање објављује на `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/completion`.
- Поновни покушај објављује на `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/retry_completion`.

Нови окрет укључује `create_conversation_params`. Кеширано или експлицитно повезано праћење укључује `parent_message_uuid` и изоставља `create_conversation_params`. Поновни покушај захтева и разговор и стање родитељске поруке и не шаље промпт (`open-sse/executors/claude-web/session.ts:254`). Нови разговори отварају аутентификовани UI на `/new`; кеширане или експлицитно повезане наставке отварају тачну страницу разговора (`open-sse/executors/claude-web/session.ts:324`).

Стање разговора је кеш меморија који је кључан опсегом SHA-256 налога и канонским транскриптом позиваоца. Уноси истичу након 30 минута, а кеш меморија је ограничена на 5.000 уноса (`open-sse/executors/claude-web/session.ts:12`). Стање се урезује само након што стриктни парсер тока примети `message_stop`; процес се поново покреће одбаците га. У случају пропуста у кеш меморији, захтев за више порука се серијализује у једну промпт за опоравак уместо тихог испуштања ранијих порука.

Локал и временска зона користе овај приоритет: захтевајте вредност `claude_web`, вредност везе, вредност времена извршавања, затим `en-US` за локал или `UTC` за временску зону (`open-sse/executors/claude-web/session.ts:218`).

### Алати и захтеви

Директни захтеви трансформишу само структурно валидне алате OpenAI функције које обезбеђује позивалац. Не постоји фабрикована статичка подразумевана листа алата (`open-sse/executors/claude-web/payload.ts:102`).

Захтеви претраживача уместо тога хватају проверени UI захтев и задржавају његове алатке за налог, стања алата и персонализоване стилове. Припремљена поља за разговор, модел, образложење, промпт и UUID поруке и даље замењују снимљени захтев (`open-sse/executors/claude-web/browserTransport.ts:175`). Шаблони претраживача су обухваћени хешом налога, организације, колачића, локалитета и временске зоне и истичу након 30 минута (`open-sse/executors/claude-web/browserTransport.ts:11`, `open-sse/executors/claude-web/browserTransport.ts:158`). Када директни захтев нема алате за позивање, он може поново да користи тај шаблон са опсегом; Експлицитни алати позиваоца имају предност (`open-sse/executors/claude-web/browserTransport.ts:214`).

### Избор транспорта

Подразумевана путања је `sendClaudeWebDirect()`, која позива `tlsFetchClaude()` са конфигурисаним Цхроме 146 профилом и испорученим колачићем (`open-sse/services/claudeTlsClient.ts:23`). Не покреће решавач нити производи заменски колачић.

Поставите `WEB_COOKIE_USE_BROWSER` на `1`, `true` или `on` да бисте адаптер претраживача са опсегом налога учинили примарним транспортом. Поставите `OMNIROUTE_BROWSER_POOL` на једну од истих вредности да бисте дозволили да се препознати изазов Cloudflare 403 врати са директног транспорта на адаптер претраживача (`open-sse/executors/claude-web.ts:195`). Други HTTP кварови не покрећу тај резервни.

Адаптер претраживача чува колачиће унутар истог обједињеног Playwright контекста, користи хеширани кључ са опсегом описан горе и шаље завршетак из тог контекста (`open-sse/executors/claude-web/browserTransport.ts:444`). Никада не извози колачић који решава прегледач у директни TLS клијент. Поновни покушаји прегледача захтевају UI шаблон који није истекао везан за исти стварни Playwright контекст (`open-sse/executors/claude-web/browserTransport.ts:467`). Читања одговора претраживача се покрећу постепено на страници са аутентификацијом, поштују отказивање захтева и отказују узводно тело чим пређе 16 MiB (`open-sse/executors/claude-web/browserTransport.ts:259`).

Извршилац враћа редиговану пројекцију ревизије у дељени записивач захтева: организација, разговор и порука UUIDs, брзи текст, дефиниције алата, колачићи и идентификатори уређаја су искључени (`open-sse/executors/claude-web.ts:237`, `open-sse/executors/claude-web.ts:252`). Изузеци транспорта такође враћају генеричку грешку везе, а не избачену поруку.

### SSE понашање

`createClaudeWebResponse()` управља LF или CRLF оквиром и вишелинијским `data:` пољима. Пресликава делте текста у `content`, делте размишљања у `reasoning_content`, и познате догађаје метаподатака у `claude_web` екстензију одговора. Сваки догађај метаподатака се пројектује кроз сопствену листу дозвољених поља (`open-sse/executors/claude-web/stream.ts:37`). Разговор, порука родитеља, порука помоћника и метаподаци операције се такође враћају у `X-OmniRoute-Claude-Web-*` заглављима (`open-sse/executors/claude-web/stream.ts:364`).

Парсер не успева да се затвори на погрешно обликованом JSON, узводним `error` догађајима, непознатим типовима догађаја, неважећем редоследу, неподударностима блокова садржаја или EOF пре `message_stop`. Стреаминг излаз емитује један завршни комад и један `[DONE]`; баферовани излаз користи исти парсер. Парсер одмах третира `message_stop` као терминал, поништава пратеће податке узводно и пропагира отказивање низводно на узводни читач (`open-sse/executors/claude-web/stream.ts:461`, `open-sse/executors/claude-web/stream.ts:563`). Незавршене SSE линије и акумулирани догађаји су ограничени на 1 MiB (`open-sse/executors/claude-web/stream.ts:17`, `open-sse/executors/claude-web/stream.ts:62`).

### Фајлови

| Филе                                                     | Сврха                                     |
| -------------------------------------------------------- | ----------------------------------------- |
| `open-sse/config/providers/registry/claude/web/index.ts` | Регистар модела статичког добављача       |
| `open-sse/executors/claude-web.ts`                       | Оркестрација извршиоца                    |
| `open-sse/executors/claude-web/payload.ts`               | Корисно оптерећење и трансформација алата |
| `open-sse/executors/claude-web/session.ts`               | Окрените кеш стања и транскрипта          |
| `open-sse/executors/claude-web/transport.ts`             | Директан транспортни адаптер              |
| `open-sse/executors/claude-web/browserTransport.ts`      | Адаптер претраживача за опсег налога      |
| `open-sse/executors/claude-web/stream.ts`                | Строги превод SSE                         |
| `open-sse/services/claudeTlsClient.ts`                   | Нативе TLS транспорт                      |
| `open-sse/services/browserPool.ts`                       | Обједињени Playwright контексти           |

### Тестирање

Покрените детерминистички Claude веб пакет без правих акредитива:

```powershell
node --import tsx/esm --test tests/unit/claude-web-auto-refresh.test.ts tests/unit/claude-web-browser-transport.test.ts tests/unit/claude-web-executor-split.test.ts tests/unit/claude-web-live-alignment.test.ts tests/unit/claude-web-payload-runtime.test.ts tests/unit/claude-web-session.test.ts tests/unit/claude-web-sonnet5-registry-6209.test.ts tests/unit/claude-web-stream.test.ts tests/unit/claude-web-transport.test.ts tests/unit/claude-web.test.ts tests/unit/issue-6662-repro.test.ts
```

Случајеви зависни од драматичара у `tests/unit/claude-web-auto-refresh.test.ts` су експлицитно прескочени. Ово спремиште тренутно не дефинише акредитовану Claude веб скрипту за тестирање уживо, тако да ови прескочени случајеви нису доказ времена извршавања.

### Сетуп

1. Започните OmniRoute са `npm run dev` или уграђеном инсталацијом.
2. Отворите Дасхбоард → Провидерс → Адд Провидер.
3. Изаберите категорију веб колачића и Claude Веб.
4. Налепите цело заглавље колачића копирано из провереног `claude.ai` захтева.

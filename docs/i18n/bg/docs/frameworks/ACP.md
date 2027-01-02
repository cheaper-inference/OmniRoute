# ACP registry and registered CLI launchers (Български)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

OmniRoute разделя **откриването на CLI**, **собствения Agent Client Protocol** и
**наследените stdio адаптери**. Намирането на инсталиран изпълним файл не доказва
неговото удостоверяване, съвместимостта на модела или готовността му да обработи подкана.

Таблото използва `GET /api/acp/agents` и `POST /api/acp/agents` за инвентаризация
и регистриране на персонализирани агенти. Това са локални маршрути за управление, а не
публичен API за стартиране на процеси или подаване на подкани. Вътрешният
`AcpManager` не се превръща автоматично в резервен HTTP доставчик.

## Регистрирани договори

`config/cli-tools-manifest.json` е източникът на истината за вградени стартиращи двоични файлове, аргументи и режими на бекенд. Регистърът извлича своите определения от този манифест. Откриването се кешира за 60 секунди.

- `acp`: договорът Gemini стартира `gemini --acp`. Отделният запис Antigravity CLI (`agy`) проверява `agy --version` и стартира `agy acp`. И двата използват разделен с нов ред ACP JSON-RPC чрез официалния TypeScript SDK.
- `stdio-adapter`: други регистрирани договори запазват наследения адаптер за въвеждане на нов ред, stdout-изход. Период на неактивност на изхода от две секунди прекратява реакцията му. Този адаптер го прави** не** сертифицира вградена поддръжка ACP за тези CLIs.

Вижте официалната документация за стартиране [Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) и [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/). Клиентът използва [официалния ACP SDK](https://github.com/agentclientprotocol/typescript-sdk) за инициализация, създаване на сесия, подканващи заявки, известия и анулиране.

Дефинициите на потребителски агент остават договори за стартиране, контролирани от администратора. Регистриране на двоичен файл и предоставяне на аргументи, които обработват привилегиите за локално изпълнение на потребителя на сървъра; регистрацията не е sandbox. Пробите за версия приемат само регистрирания изпълним файл и флаг за разпозната версия.

## Вътрешно стартиране API

```typescript
import { acpManager } from "@/lib/acp";

const session = acpManager.spawn("gemini", {
  cwd: process.cwd(),
  // Pass only the provider variables deliberately assigned to this agent.
  env: {
    GEMINI_API_KEY: process.env.GEMINI_API_KEY,
  },
});

try {
  const response = await acpManager.sendPrompt(session.id, "Explain this project", 120_000);
  // Consume response in the calling application.
} finally {
  acpManager.kill(session.id);
}
```

`spawn(agentId, options)` разрешава изпълнимия файл и аргументите от регистрираната дефиниция и приема `cwd` и `env` като свои опции за стартиране. Кодът на довереното приложение може да предава отделен трети аргумент с `httpMcpServers` и обратно извикване за актуализиране на инструмента за собствена сесия. Предоставянето по подразбиране е празно. Агентът трябва да обяви поддръжката HTTP MCP, преди да получи сървърни дескриптори в `session/new`. Мениджърът улавя разрешението при стартиране и използва същите стойности за създаване на сесия. Стартирането на Antigravity използва `--process-per-session` за такова разрешение.

Детето наследява същата операционна система, терминал, локал и списък с разрешени сертификати като CLI стартовите програми. Server/provider тайните не се копират от родителската среда. Идентификационните данни, необходими на избрания CLI трябва да бъдат предадени изрично или предоставени чрез собственото локално удостоверяване на CLI. Детето все още има разрешения за файловата система на локалния потребител и може да чете собствената си конфигурация.

## Естествен жизнен цикъл и ограничения

1. Създайте регистрирания двоичен файл, инициализирайте ACP и създайте сесия, вкоренена в избраната работна директория. Инициализирането има ограничение от десет секунди.
2. Изпратете подкана и събирайте текстови известия само за тази сесия. `sendPromptResult` връща заснетия текст и причината, докладвана в естествения отговор на подкана RPC. `sendPrompt` връща текст за всеки бекенд.
3. Използвайте един бърз краен срок, включително всяка незавършена инициализация; по подразбиране е 120 секунди. Едновременните подкани в един и същи процес се отхвърлят.
4. При първоначално изчакване опитайте `session/cancel` и прекратете процеса. Ограничен прозорец от 100 ms позволява изтриване на известието преди прекратяване.
5. Затворете транспортното състояние и премахнете сесията, когато инициализацията е неуспешна, връзката се затвори, процесът излезе или повикващият го убие.

Заявките за разрешение за инструмент са отказани. Не се рекламират възможности за файлова система или терминален клиент. Тези ограничения не поставят в пясъчна среда самия дъщерен двоичен файл или не заместват собствените настройки за оторизация на CLI.

Както основният текст, така и наследеният stdout/stderr запазват най-много 1 MiB символи, запазвайки най-новия изход с известие за отрязване. Индивидуална естествена телена рамка е ограничена до 2 MiB байта преди SDK анализ. Буфери се нулират на подкана.

`kill(sessionId)` изпраща SIGTERM, след това SIGKILL след пет секунди, ако процесът не е излязъл. Времето за изчакване на наследената подкана освобождава слушатели и таймери, но оставя сесията достъпна за друга подкана; обаждащите се остават отговорни за `kill()` или `killAll()`, когато приключат.

## Събития и проверка

Мениджърът излъчва `stdout`, `stderr` и `exit`, всеки с `sessionId`. `sessionError` съобщава за дезинфекцирана транспортна грешка. `error` събитието за съвместимост се излъчва само когато има абонат, така че липсващ двоичен файл не може да причини необработена EventEmitter грешка.

Обратното извикване на незадължителния инструмент за актуализиране наблюдава `tool_call` и `tool_call_update` известия за текущия ход на първоначалната сесия. Всяка актуализация носи извикването на инструмента ID и може да включва данни за резултати или грешки. Работникът извършва извикването на инструмента и получава директно неговия резултат. Третирайте всички наблюдавани полезни товари като ненадеждни данни.

- `getSession(sessionId)` връща управлявана сесия или `undefined`.
- `getActiveSessions()` изключва спрени или спиращи сесии.
- `sendInput(sessionId, input)` се предлага само за наследен адаптер на живо; native ACP отхвърля необработения вход, за да защити своя JSON-RPC поток.
- `killAll()` прекратява всяка сесия, управлявана от този екземпляр.

## Граници на валидирането

Детерминистични фикстури обхващат собственото установяване на връзка, текстовия изход,
отказаните разрешения, отмяната, едновременните подкани, неуспешната инициализация,
приключването на процеса, ограниченията на изхода и изолирането на тайни. Съществуващите
регресии на наследени буфери/слушатели остават обхванати. Тези тестове не демонстрират
активно влизане в Gemini или успешно извеждане от доставчика; те изискват отделен
оторизиран базов тест в целевата среда.

## Свързана документация

- [Протоколи за агенти](./AGENT_PROTOCOLS_GUIDE.md)
- [Договори за стартиране на CLI](../guides/CLI-LAUNCH-CONTRACTS.md)
- [CLI инструменти](../reference/CLI-TOOLS.md)
- [A2A сървър](./A2A-SERVER.md)
- [Облачни агенти](./CLOUD_AGENT.md)

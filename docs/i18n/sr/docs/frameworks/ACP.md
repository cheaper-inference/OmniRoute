# ACP registry and registered CLI launchers (Српски)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

OmniRoute раздваја **откривање CLI алата**, **изворни Agent Client Protocol** и
**застареле stdio адаптере**. Проналажење инсталиране бинарне датотеке не доказује њену
аутентификацију, компатибилност модела нити спремност да обради упит.

Контролна табла користи `GET /api/acp/agents` и `POST /api/acp/agents` за инвентар
и регистрацију прилагођених агената. То су управљачке руте доступне само локално, а не
јавни API за покретање процеса или слање упита. Интерни
`AcpManager` не постаје аутоматски резервни HTTP провајдер.

## Регистровани уговори

`config/cli-tools-manifest.json` је извор истине за уграђене бинарне датотеке за покретање, аргументе и позадинске режиме. Регистар своје дефиниције изводи из тог манифеста. Детекција се кешује 60 секунди.

- `acp`: Gemini уговор покреће `gemini --acp`. Одвојени унос Antigravity CLI (`agy`) испитује `agy --version` и покреће `agy acp`. Оба користе ACP ЈСОН-РПЦ раздвојен новим редовима преко званичног TypeScript SDK.
- `stdio-adapter`: остали регистровани уговори задржавају застарели адаптер за унос новог реда, стдоут-оутпут. Период мировања излаза од две секунде завршава свој одговор. Овај адаптер ради** не** сертификовати изворну ACP подршку за те CLIs.

Погледајте званичну документацију за лансирање за [Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) и [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/). Клијент користи [званични ACP SDK](https://github.com/agentclientprotocol/typescript-sdk) за иницијализацију, креирање сесије, брзе захтеве, обавештења и отказивање.

Дефиниције прилагођеног агента остају уговори о покретању које контролише администратор. Регистровање бинарне датотеке и аргумената одобрава која обрађује привилегије локалног извршавања корисника сервера; регистрација није сандбок. Пробе верзије прихватају само регистровану извршну датотеку и ознаку препознате верзије.

## Интерно лансирање API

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

`spawn(agentId, options)` решава извршну датотеку и аргументе из регистроване дефиниције и прихвата `cwd` и `env` као своје опције покретања. Код поуздане апликације може проследити посебан трећи аргумент са `httpMcpServers` и повратним позивом за ажурирање алата за изворну сесију. Подразумевано одобрење је празно. Агент мора да рекламира подршку HTTP MCP пре него што прими било какве серверске дескрипторе у `session/new`. Менаџер хвата грант при покретању и користи исте вредности за креирање сесије. Покретање Antigravity-а користи `--process-per-session` за такав грант.

Дете наслеђује исти оперативни систем, терминал, локал и листу дозвољених сертификата као и CLI покретачи. Server/provider тајне се не копирају из родитељског окружења. Акредитиви који су потребни изабраном CLI морају бити експлицитно прослеђени или достављени путем сопствене локалне аутентификације тог CLI. Дете још увек има дозволе за систем датотека локалног корисника и може да чита сопствену конфигурацију.

## Природни животни циклус и ограничења

1. Покрените регистровани бинарни фајл, иницијализујте ACP и креирајте сесију засновану на изабраном радном директоријуму. Иницијализација има ограничење од десет секунди.
2. Пошаљите упит и прикупите текстуална обавештења само за ту сесију. `sendPromptResult` враћа снимљени текст и разлог пријављен у изворном промпт RPC одговору. `sendPrompt` враћа текст за било коју позадину.
3. Користите један брзи рок, укључујући све недовршене иницијализације; подразумевано је 120 секунди. Истовремени упити у истом процесу се одбијају.
4. На изворном временском ограничењу, покушајте `session/cancel` и прекинути процес. Ограничени прозор од 100 мс омогућава да се обавештење испразни пре завршетка.
5. Затворите транспортно стање и уклоните сесију када иницијализација не успе, веза се затвори, процес изађе или га позивалац убије.

Захтеви за дозволу алата су одбијени. Не оглашавају се могућности система датотека или терминалног клијента. Ова ограничења не постављају у сандбок саму подређену бинарну датотеку нити замењују CLI ова сопствена подешавања ауторизације.

И изворни текст и стари stdout/stderr задржавају највише 1 MiB карактера, задржавајући најновији излаз са обавештењем о скраћењу. Појединачни изворни жичани оквир је ограничен на 2 MiB бајтова пре SDK рашчлањивања. Ресетовање бафера по промпту.

`kill(sessionId)` шаље SIGTERM, затим SIGKILL након пет секунди ако процес није изашао. Временска ограничења застарелих одзивника ослобађају слушаоце и тајмере, али остављају сесију доступном за другу промпт; позиваоци остају одговорни за `kill()` или `killAll()` када заврше.

## Догађаји и инспекција

Менаџер емитује `stdout`, `stderr` и `exit`, сваки са `sessionId`. `sessionError` пријављује дезинфицирану грешку у транспорту. Догађај `error` компатибилности се емитује само када има претплатника, тако да недостајући бинарни фајл не може да изазове необрађену EventEmitter грешку.

Опциони повратни позив за ажурирање алата посматра `tool_call` и `tool_call_update` обавештења за тренутни заокрет полазне сесије. Свако ажурирање носи позив алата ID и може укључивати податке о резултату или грешци. Радник обавља позив алата и директно прима његов резултат. Третирајте све уочене корисне податке као непоуздане податке.

- `getSession(sessionId)` враћа управљану сесију или `undefined`.
- `getActiveSessions()` искључује заустављене или заустављене сесије.
- `sendInput(sessionId, input)` је доступан само за ливе легаци адаптер; изворни ACP одбија сирови унос да би заштитио свој ЈСОН-РПЦ ток.
- `killAll()` прекида сваку сесију којом управља та инстанца.

## Границе валидације

Детерминистичке фикстуре покривају изворно успостављање везе, текстуални излаз, одбијене
дозволе, отказивање, истовремене упите, неуспелу иницијализацију, завршетак процеса,
ограничења излаза и изолацију тајни. Постојеће регресије застарелих бафера/ослушкивача
остају покривене. Ови тестови не доказују активно пријављивање на Gemini нити успешно
извођење закључака код провајдера; за то је потребан засебно ауторизован основни тест
у циљном окружењу.

## Повезана документација

- [Протоколи агената](./AGENT_PROTOCOLS_GUIDE.md)
- [Уговори за покретање CLI алата](../guides/CLI-LAUNCH-CONTRACTS.md)
- [CLI алати](../reference/CLI-TOOLS.md)
- [A2A сервер](./A2A-SERVER.md)
- [Агенти у облаку](./CLOUD_AGENT.md)

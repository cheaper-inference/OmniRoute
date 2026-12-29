# Skills Framework (Српски)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **Извор истине:** `src/lib/skills/` и `src/app/api/skills/`

OmniRoute излаже прошириви оквир вештина који омогућава језичким моделима (и оператерима) да састављају могућности за вишекратну употребу — од читања система датотека и захтева HTTP до извршавања кода у заштићеном окружењу и курираних вештина тржишта.

Вештина је верзионисана, шемом дефинисана јединица рада. OmniRoute може унети вештине као дефиниције алата у одлазне захтеве, пресрести позиве алата који се враћају из модела, покренути обрађивач подударања и, на захтевима који се не стримују са укљученом петљом алата у власништву сервера, врати резултат назад моделу како би се разговор могао наставити (погледајте [Стреаминг и петља алата у власништву сервера](#streaming-and-the-server-owned-tool-loop) ). Модел никада не види имплементацију — само интерфејс алата.

---

## Вештине агента против Омни вештина

OmniRoute има два различита, али комплементарна система вештина:

| Димензија     | **Омни Скиллс** (овај документ)                                        | **Агент Скиллс**                                                                            |
| :------------ | :--------------------------------------------------------------------- | :------------------------------------------------------------------------------------------ |
| Сврха         | LLM убризгавање алата + извршење у заштићеном окружењу                 | SKILL.md каталог за спољне агенте за откривање и употребу                                   |
| Извор истине  | `src/lib/skills/` + маркетплаце                                        | `src/lib/agentSkills/` + `skills/` директоријум                                             |
| Рунтиме моде  | Убризгава се у одлазне захтеве, извршава се на догађајима позива алата | Каталог статичног смањења вредности + REST/MCP/A2A крајње тачке откривања                   |
| Ко га користи | сама OmniRoute (комбиновано рутирање, долазни LLM позиви)              | Екстерни агенти, MCP клијенти, A2A оркестратори                                             |
| Цоунт         | Променљива (на основу тржишта)                                         | 45 уноса у каталогу (23 API + 21 CLI + 1 конфигурација)                                     |
| Формат        | `SkillDefinition` са шемом алата + руковалац                           | `SKILL.md` фронтматтер + маркдовн боди                                                      |
| Дисцовери     | `/api/skills/*` REST + `omniroute_skills_*` MCP алати                  | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP тоолс + A2A `list-capabilities` |

**Омни Скиллс** су механизам за извршавање — они дефинишу шта OmniRoute _може да уради_ када LLM позове алатку.

**Агент Скиллс** су каталог документације — који објашњавају спољним агентима _како да користе_ OmniRouteREST API и CLI, са структурираним SKILL.md датотекама које се могу унети директно у упите агента.

За каталог вештина агента, генератор, MCP алате и A2A вештину, погледајте [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## Концепти

### Извори вештина

Три извора вештина коегзистирају у истом регистру:

1. **Уграђене вештине** (`src/lib/skills/builtins.ts`) — се испоручује са OmniRoute. Покријте уобичајене случајеве:
   - `file_read`, `file_write` — по-АПИ-кључ радни простор сандбок-а под `<DATA_DIR>/skills/workspaces/<hashed-key>/`
   - `http_request` — одлазни HTTP кроз `safeOutboundFetch` са `guard: "public-only"`
   - `web_search` — провајдер претраге који се може прикључити са кеширањем (`executeWebSearch`)
   - `eval_code` — Извршење `node` или `python` у Доцкер-у
   - `execute_command` — наредба љуске у Доцкер-у
2. **SkillsMP** ( OmniRoute Маркетплаце) — преузет из `https://skillsmp.com/api/v1/skills/search`. Захтева `skillsmpApiKey` у подешавањима.
3. **SkillsSH** ( каталог `skills.sh` заједнице) — преузет из `https://skills.sh/api/search`. Није потребна потврда; SKILL.md садржај преузет из GitHub рав.

Један „активни провајдер“ контролише из ког каталога се контролна табла инсталира (`src/lib/skills/providerSettings.ts`). Пребаците га испод** Подешавања → Меморија и вештине** . Подразумевано: `skillsmp`.

### Идентитет вештине

Вештине су кључне помоћу `name@version` у регистру у меморији (`src/lib/skills/registry.ts`). Верзија мора бити семвер (`^\d+\.\d+\.\d+$`). `resolveVersion()` разуме `^`, `~`, `>`, `>=`, `<`, `<=`, `==` и ограничења тачног подударања.

### Режим вештина

Свака вештина има режим рада који контролише када се убризгава:

| Моде   | Понашање                                                                                             |
| ------ | ---------------------------------------------------------------------------------------------------- |
| `on`   | Увек се убризгава као дефиниција алата                                                               |
| `off`  | Никада убризган, никада извршљив                                                                     |
| `auto` | Бодован против долазног захтева; убризгава се само ако резултат ≥ `AUTO_MIN_SCORE` (подразумевано 3) |

`auto` је подразумевана за вештине инсталиране на тржишту. `enabled=true` и `mode="off"` заједно значе "регистрован, али неактиван" — пребацивање `enabled` преко старе колоне такође утиче на `mode` тако да старије кодне путање остају доследне (`src/app/api/skills/[id]/route.ts`).

Вештине се убризгавају само у захтеве које OmniRoute покреће без стримовања, тако да захтев са `"stream": true` обично не добија ниједан, без обзира на режим. Погледајте [Стреаминг и петља алата у власништву сервера](#streaming-and-the-server-owned-tool-loop).

### Статус (погубљења)

Извршавања вештина се прате у табели `skill_executions` са следећим статусима (`src/lib/skills/types.ts`):

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### Кеш регистра

`SkillRegistry` је синглетон са TTL кеш меморијом од 60 секунди (`registry.ts:14`). `loadFromDatabase()` је идемпотентан и дедупира истовремене позиве преко `pendingLoad`. Било какво писање (`register`/`unregister`/`unregisterById`) поништава кеш. Потражите верзије преко `getSkillVersions(name)` и `resolveVersion(name, constraint)`.

### Провајдер-Аваре Ињецтион

`injectSkills()` у `src/lib/skills/injection.ts` је улазна тачка која претвара регистроване вештине у дефиниције алата за специфичне провајдере:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

Име алата је кодирано као `name@version` тако да руковалац може да изабере праву верзију када је модел позове назад.

### AUTO Сцоринг

Када `mode="auto"`, свака вештина кандидата се бодује у односу на контекст захтева (`scoreAutoSkill()` у `injection.ts`):

| Сигнал                                                     | Поени         |
| ---------------------------------------------------------- | ------------- |
| Назив вештине се појављује дословно у контексту            | +6            |
| Сваки токен имена одговара контекстуалном токену           | +2            |
| Сваки подниз ознаке одговара контексту                     | +3            |
| Сваки токен описа одговара контексту                       | +1            |
| Разлог у позадини одговара токену имена                    | + 2 по токену |
| Позадински разлог се подудара са ознаком                   | + 2 по токену |
| Наговештај добављача у ознакама одговара захтев провајдеру | +2 / −2       |

Врхунске `AUTO_MAX_SKILLS = 5` вештине са `score >= AUTO_MIN_SCORE = 3` се убризгавају. Везе се прекидају помоћу `installCount` (десц), затим по абецедном реду (`injection.ts:225-235`).

### Пресретање позива алатом

`handleToolCallExecution()` у `src/lib/skills/interception.ts` се позива од стране руковаоца ћаскања након што упстреам врати одговор за позивање алата:

1. `extractToolCalls()` чита облике специфичне за добављача (OpenAI `tool_calls` / Респонсес `function_call`, Anthropic `tool_use`, Gemini `functionCalls`).
2. Уграђени алиаси алата (нпр. `omniroute_web_search` → `web_search`) се прво решавају. Уграђени руковаоци раде у линији.
3. Било шта друго пролази кроз `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })`.
4. Резултати су спојени назад у одговор: `tool_results` низ на довршењима ћаскања, `function_call_output` ставке на одговорима API и обични текстуални блокови помоћника на Anthropic порукама, јер Anthropic прихвата `tool_result` блокове само у корисничким порукама. Изузетак је `omniroute_web_search`, који постаје `server_tool_use` + `web_search_tool_result` пар.

`customSkillExecutionEnabled` у контексту извршавања може да се подеси на `false` да дозволи само уграђено пресретање (користи га путање захтева које експлицитно онемогућавају руковаоце које дефинише корисник).

### Стреаминг и петља алата у власништву сервера

Вештине и уграђени меморијски алати се убацују само у захтеве које OmniRoute покреће без стримовања (`open-sse/handlers/chatCore/memorySkillsInjection.ts`). OmniRoute пресреће позиве алата само на путањи без стримовања, а клијент за стриминг сам покреће своје алате, тако да захтев са `"stream": true` не добија убризгане алате и никада му се не предаје алат који није декларисао. Изузетак је API клијент за стриминг Респонсес или Claude клијент преусмерен на Cursor, који декларише `web_search` алатку OmniRoute замењује сопственим резервним: OmniRoute покреће тај захтев без стримовања и поново репродукује коначни одговор као SSE (`open-sse/handlers/chatCore.ts`), тако да следи правила за нестриминг испод. Агент за стриминг коме су потребне вештине или меморија може их позвати преко MCP, помоћу `omniroute_skills_*` алата (погледајте [MCP алате](#mcp-tools) ) и `omniroute_memory_*` алата.

У захтеву који се не стримује, шта се дешава након што модел позове убачену вештину зависи од ознаке функције `SERVER_OWNED_TOOL_LOOP_ENABLED` ( [FEATURE_FLAGS.мд](../reference/FEATURE_FLAGS.md) ), која је подразумевано искључена:

- **Заставица искључена (подразумевано).** OmniRoute покреће вештину и додаје резултат одговору, као што је описано у [Пресретање позива алата](#tool-call-interception), али не позива поново модел, тако да модел никада не види резултат. На довршењима ћаскања одговор се и даље завршава позивом алата модела (`finish_reason: "tool_calls"`) и носи излаз у `tool_results`. Да би наставио, клијент мора сам послати резултат назад.
- **Застава укључена.** За завршетак ћаскања (`/v1/chat/completions`) и Anthropic поруке (`/v1/messages`), OmniRoute шаље резултате вештине назад у модел и враћа следећи одговор модела (`src/lib/skills/serverOwnedToolLoop.ts`). Обавља највише 3 накнадна позива (`MAX_FOLLOW_UPS`) у оквиру буџета од 120 секунди (`LOOP_BUDGET_MS`). Петља се рано зауставља, а одговор носи до сада прикупљене резултате вештина, када модел такође позове алат који је клијент декларисао, када излаз алата достигне ограничење величине, или када понестане број праћења или временски буџет.

The loop runs only for those two APIs. Никада се не покреће за захтеве за стримовање или за одговоре API (`/v1/responses`), шта год заставица каже (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`). Покретање на захтевима за стримовање се прати у [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478).

---

## Docker sandbox

Putanje koda koje nisu ugrađene (`eval_code`, `execute_command`) izvršavaju se unutar Docker-a putem `SandboxRunner` (`src/lib/skills/sandbox.ts`). Svaki kontejner se pokreće sa:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (kada je readOnly=true)
```

Podrazumevane vrednosti (`SandboxRunner.DEFAULT_CONFIG`):

| Polje            | Podrazumevana vrednost | Napomene                                                       |
| ---------------- | ---------------------- | -------------------------------------------------------------- |
| `cpuLimit`       | 100 (= 0.1 CPU)        | Deli se sa 1000 pre prosleđivanja opciji `--cpus`              |
| `memoryLimit`    | 256 MB                 | Čvrsto ograničenje                                             |
| `timeout`        | 30000 ms               | Blago zaustavljanje putem `SIGTERM` + `docker kill`            |
| `networkEnabled` | `false`                | Postaje `--network none`                                       |
| `readOnly`       | `true`                 | Korenski FS je samo za čitanje; `/tmp` i `/workspace` su tmpfs |

`SandboxRunner.kill(id)` i `killAll()` su dostupni za gašenje; aktivni kontejneri se prate u `runningContainers: Map<string, ChildProcess>`.

### Promenljive okruženja sandbox-a

Konfigurišu se putem `process.env` u `src/lib/skills/builtins.ts`:

| Promenljiva okruženja             | Podrazumevana vrednost | Namena                                                                                                  |
| --------------------------------- | ---------------------- | ------------------------------------------------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB)       | Ograničenje za `file_read` i `file_write`                                                               |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`               | Ograničenje veličine tela odgovora za `http_request`                                                    |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`               | Ograničenje za stdout/stderr koji se vraća pozivaocu                                                    |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`                | Podrazumevano vremensko ograničenje za komande u sandbox-u; najviše 60 s                                |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`                | Glavna kontrola izlaznog saobraćaja. Postavite `1` ili `true` da biste omogućili uključivanje po pozivu |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (pogledajte ispod)     | Lista dozvoljenih Docker slika razdvojenih zarezima                                                     |

Podrazumevano dozvoljene slike: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`. Svi dodaci navedeni putem `SKILLS_ALLOWED_SANDBOX_IMAGES` objedinjuju se sa podrazumevanim vrednostima; `normalizeImage()` odbacuje nepoznate slike.

> Napomena: ne postoji zasebna promenljiva okruženja `SKILLS_EXECUTION_TIMEOUT_MS`. Vremensko ograničenje rukovaoca van sandbox-a čvrsto je postavljeno na 30 s u `SkillExecutor` (`executor.ts:13`), ali se može promeniti tokom izvršavanja putem `skillExecutor.setTimeout(ms)`.

### Izolacija radnog prostora

`file_read` i `file_write` razrešavaju svaku putanju u odnosu na zaseban radni prostor po API ključu na lokaciji `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/`. Prolazak kroz putanju (`..`) i zabranjeni segmenti (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) odbacuju se pre bilo kakvog ulazno-izlaznog rada sa diskom.

### Ojačavanje HTTP bezbednosti

`http_request` (`builtins.ts:257`):

- Lista dozvoljenih metoda: `GET, HEAD, POST, PUT, PATCH, DELETE`
- Blokirana izlazna zaglavlja: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- Preusmeravanja su onemogućena (`allowRedirect: false`)
- Usmerava se kroz `safeOutboundFetch` sa `guard: "public-only"` (privatni/loopback opsezi su blokirani)
- Odgovor se skraćuje na `SKILLS_MAX_HTTP_RESPONSE_BYTES`; klijent dobija `truncated: true`

---

## Складиште

Шема се налази у две миграције:

- `src/lib/db/migrations/016_create_skills.sql` — основне табеле `skills` и `skill_executions`, са индексима над `(api_key_id, name)` и `(skill_id, status, created_at)`.
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — додаје `mode`, `source_provider`, `tags` (JSON), `install_count` у `skills`.

`skill_executions.status` је ограничен на нивоу базе података: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`.

---

## REST API

Све крајње тачке живе под `src/app/api/skills/`. Крајње тачке управљања (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`) захтевају** менаџмент аут** преко `requireManagementAuth()`. marketplace/install токови користе лакши `isAuthenticated()` (кључ сесије или API ).

| Крајња тачка | Метод | Сврха |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | Наведите регистроване вештине. Подржава `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, пагинацију |
| `/api/skills/[id]` | PUT | Ажурирајте `enabled` или `mode` |
| `/api/skills/[id]` | DELETE | Поништи регистрацију по ИД-у |
| `/api/skills/install` | POST | Инсталирајте прилагођену вештину ( + шема кода руковаоца) |
| `/api/skills/marketplace` | GET | Претражите SkillsMP каталог (враћа популарне подразумеване вредности када је `q` празан) |
| `/api/skills/marketplace/install` | POST | Инсталирајте SkillsMP вештину (захтева активан провајдер = `skillsmp`) |
| `/api/skills/skillssh` | GET | Претражите skills.sh каталог (`?q=&limit=`, ограничено на 100) |
| `/api/skills/skillssh/install` | POST | Инсталирајте skills.sh вештину (захтева активан провајдер = `skillssh`) |
| `/api/skills/executions` | GET | Пагинирана историја извршења (`?apiKeyId=`) |
| `/api/skills/executions` | POST | Извршите регистровану вештину ад-хоц |

Крајња тачка `POST /api/skills/executions` враћа HTTP `503` са `{ error: "Skills execution is disabled..." }` када `settings.skillsEnabled === false` (`executor.ts:42-45`). Оператери могу да пребаце главни прекидач** Подешавања → AI** .

### Пример: инсталирајте прилагођену вештину

```bash
curl -X POST http://localhost:20128/api/skills/install \
  -H "Authorization: Bearer $OMNIROUTE_MGMT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "reverse-text",
    "version": "1.0.0",
    "description": "Reverses a string",
    "schema": {
      "input":  { "type": "object", "properties": { "text": { "type": "string" } }, "required": ["text"] },
      "output": { "type": "object", "properties": { "reversed": { "type": "string" } } }
    },
    "handlerCode": "echo-handler",
    "apiKeyId": "your-api-key-id"
  }'
```

`handlerCode` стринг је а** тражење имена руковаоца** — није извршни код. Извршитељ га мапира преко `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`). Marketplace installs store the `SKILL.md` text in this field instead: when the model calls such a tool, OmniRoute returns that text as the tool result, up to 32,000 characters and with a notice when it was truncated. Произвољни извор који је доставио корисник се не процењује и ниједан код са тржишта се не извршава.

---

## MCP алати

Четири MCP алата обухватају површину вештина (`open-sse/mcp-server/tools/skillTools.ts`). Аутоматски се региструју када се MCP сервер покрене.

| Алат                          | Опис                                                              |
| ----------------------------- | ----------------------------------------------------------------- |
| `omniroute_skills_list`       | Приказ вештина, уз опционе филтере: `apiKeyId`, `name`, `enabled` |
| `omniroute_skills_enable`     | Омогућавање/онемогућавање вештине према `skillId`                 |
| `omniroute_skills_execute`    | Извршавање вештине са улазним садржајем                           |
| `omniroute_skills_executions` | Недавна историја извршавања (подразумевано 50, највише 100)       |

Погледајте [MCP-SERVER.md](./MCP-SERVER.md) за подешавање транспорта и доделу опсега.

---

## Додавање нове уграђене вештине

1. **Дефинишите руковаоца** у `src/lib/skills/builtins.ts`. Потпис: `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **Путања кода у заштићеном окружењу?** Цалл `sandboxRunner.run(image, command, env, sandboxConfig({...}))`. Користите `normalizeImage()` против листе дозвољених.
3. **Путања система датотека?** Увек прођите кроз `resolveWorkspacePath(input, context)` пре него што додирнете диск.
4. **Мрежни позив?** Користите `safeOutboundFetch` са `guard: "public-only"`; санирати заглавља преко `sanitizeHeaders()`.
5. **Региструјте се** додавањем уноса у `builtinSkills`.
6. **Повежите уграђене псеудониме алата** (опционо) у `BUILTIN_TOOL_ALIASES` (`interception.ts:23`) ако узводни модел емитује другачије име.
7. **Тестови** у `src/lib/skills/__tests__/` (Vitest).

---

## Додавање прилагођене (неуграђене) вештине

1. Региструјте обрађивач при покретању процеса:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. Додајте вештину путем `POST /api/skills/install` (поље `handlerCode` мора да одговара називу регистрованог обрађивача).
3. Промените `mode` на `on` или `auto` путем `PUT /api/skills/[id]`.

---

## Савети за рад

- **Главни прекидач:** `settings.skillsEnabled = false` блокира сва извршавања и враћа HTTP `503` на `/api/skills/executions`. Регистар наставља да се учитава.
- **Ограничите одлазни саобраћај:** оставите `SKILLS_SANDBOX_NETWORK_ENABLED` неподешеним (подразумевано) за потпуно мрежно изоловано окружење. `networkEnabled: true` по појединачном позиву и даље захтева главно одобрење.
- **Дозволите одређене слике:** подесите `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"` да бисте проширили листу дозвољених вредности.
- **Контролишите извршавања:** и `/dashboard/skills/executions` и `omniroute_skills_executions` упитују `skill_executions`. Успешна покретања садрже `durationMs`; неуспешна садрже `errorMessage`.
- **Поништавање кеша:** позовите `skillRegistry.invalidateCache()` након ручних измена базе података; у супротном, сачекајте 60 s.
- **Анонимни радни простор:** када је `apiKeyId` празан, сви позиви се хеширају у исти `"anonymous"` радни простор — кôд који узима у обзир дељење увек треба да проследи прави кључ.

---

## Животни циклус извршења (в3.8.16 +)

`SkillExecutor` (`src/lib/skills/executor.ts`) је а** синглетон** који управља сваким призивањем вештина. Разумевање његовог животног циклуса је кључно за отклањање грешака у временском ограничењу, поновним покушајима и стању извршења.

### Животни циклус од 5 фаза

```
   execute() called
        │
        ▼
  ┌─────────────┐
  │  PENDING    │  ← queued, not yet started (DB row created)
  └──────┬──────┘
         │ start handler
         ▼
  ┌─────────────┐
  │  RUNNING    │  ← handler invoked with timeout
  └──────┬──────┘
         │
    ┌────┴────┬──────────┬──────────┐
    │         │          │          │
    ▼         ▼          ▼          ▼
  SUCCESS   ERROR     TIMEOUT   (no other path — killed by parent)
    │         │          │
    └────┬────┴──────────┘
         │
         ▼
   DB row updated with status, output, durationMs
```

### Подразумевана конфигурација

| Подешавање | Подразумевано | Конфигурабилно преко           |
| ---------- | ------------- | ------------------------------ |
| `timeout`  | `30000` (30с) | `skillExecutor.setTimeout(ms)` |

> **Важно** : Извршилац је појединачни — који позива `setTimeout()` глобално утиче на све наредне позиве. Временска ограничења по вештини тренутно нису подржана; ако су вам потребна различита временска ограничења по вештини, пошаљите одвојене процесе или раздвојите извршиоца.

### Статусне вредности

Од `src/lib/skills/types.ts`:

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **Напомена** : `TIMEOUT` статус је дефинисан у енум-у, али јесте** заправо није написано у DB** по тренутној имплементацији извршиоца — тимеоутс се појављују као `ERROR` са поруком `"Skill execution timed out"`. Статус енум је резервисан за будућу употребу.

### Инспецтинг Екецутионс

```ts
import { skillExecutor } from "omniroute/skills/executor";

// Get a specific execution by ID
const exec = skillExecutor.getExecution("exec-uuid-123");
if (exec) {
  console.log(`${exec.skillName}: ${exec.status} in ${exec.durationMs}ms`);
}

// List recent executions for an API key
const recent = skillExecutor.listExecutions("api-key-id", 50, 0);
for (const e of recent) {
  console.log(`${e.skillName} → ${e.status} (${e.durationMs}ms)`);
}

// Count total executions
const total = skillExecutor.countExecutions("api-key-id");
```

### Поновите понашање

Извршитељ не покушава поново. Његова `execute()` метода чини само један покушај. `maxRetries` је и даље поље конфигурације вештине (`SkillConfigSchema` у `src/lib/skills/schemas.ts`, подразумевано `3`), али га извршилац не чита.

За сада, поновни покушаји морају бити имплементирани унутар самог руковаоца вештинама. Уграђене вештине се региструју против извршиоца (нпр. `registerBuiltinSkills(executor)`); који год обрађивач који региструјете може умотати сопствену петљу за поновни покушај:

```ts
// inside a skill handler
async function handler(input, ctx) {
  const maxRetries = 3;
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await fetchSomething(input);
    } catch (err) {
      lastError = err as Error;
      if (attempt < maxRetries) {
        await new Promise((r) => setTimeout(r, 1000 * attempt));
      }
    }
  }
  throw lastError;
}
```

---

## Детаљи о SkillMode

Енумерација `SkillMode` (`src/lib/skills/types.ts`) одређује **када и како** се вештине позивају:

```ts
enum SkillMode {
  AUTO = "auto", // LLM одлучује када да позове вештину
  MANUAL = "manual", // Позива се само на изричит захтев корисника
  HYBRID = "hybrid", // AUTO бодовање + ручно заобилажење
}
```

> **Напомена**: База кода дефинише `SkillMode` (AUTO/MANUAL/HYBRID), док поље `Skill.mode` користи другачији облик (`"on" | "off" | "auto"`). Они су повезани, али нису идентични — `SkillMode` служи за политику извршавача, док `Skill.mode` служи за омогућавање појединачне вештине.

### Када користити који режим

| Режим    | Понашање LLM-а                                                                  | Случај употребе                                      |
| -------- | ------------------------------------------------------------------------------- | ---------------------------------------------------- |
| `AUTO`   | LLM може да позове вештину када то сматра неопходним                            | Вештине опште намене (читање датотека, HTTP захтеви) |
| `MANUAL` | LLM не може да позове вештину; покреће је само изричит API позив `executeSkill` | Осетљиве операције (уписи у базу података, плаћања)  |
| `HYBRID` | LLM може да предложи вештину; корисник мора да потврди                          | Вештине које имају споредне ефекте, али нису опасне  |

### AUTO бодовање

Када је режим `AUTO` активан, свака вештина кандидат бодује се у односу на контекст
захтева помоћу функције `scoreAutoSkill()` у `src/lib/skills/injection.ts` — користи се адитивни
систем целобројних поена (подударање назива вештине, преклапање токена назива/ознака/описа,
назнаке разлога у позадини, бонус/пенал за назнаку добављача). Најбољих
`AUTO_MAX_SKILLS = 5` вештина са `score >= AUTO_MIN_SCORE = 3` убацују се као
алати који се могу позивати, при чему се изједначења разрешавају прво према `installCount`, а затим према називу. Погледајте целу табелу поена
у одељку [**Генерисање шеме алата → AUTO бодовање**](#auto-scoring) раније у овом
документу; не постоји праг са децималном вредношћу попут `0.6`, нити бодовање у `registry.ts`.

---

## Уграђени каталог вештина

OmniRoute се испоручује са одабраним скупом уграђених вештина (`src/lib/skills/builtins.ts`). Најчешћи:

### Друге уграђене категорије

| Категорија | Вештине                                                | Моде   |
| ---------- | ------------------------------------------------------ | ------ |
| Филе I/O   | `file_read`, `file_write`                              | AUTO   |
| HTTP       | `http_request`                                         | AUTO   |
| Тражи      | `web_search`                                           | AUTO   |
| Цоде Екец  | `eval_code` ( JavaScript/Python у сандбоку)            | HYBRID |
| Систем     | `execute_command` (извршење CLI у заштићеном окружењу) | MANUAL |

### Додавање прилагођене вештине

Погледајте [Плугин SDK & Скиллс Интегратион](./PLUGIN_SDK.md) да бисте сазнали како да додате прилагођену вештину преко система додатака.

---

## Такође погледајте

- [MCP-SERVER.md](./MCP-SERVER.md) — регистрација MCP алата и транспорти
- [A2A-SERVER.md](./A2A-SERVER.md) — животни циклус A2A задатка и прослеђивање вештина
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — увод намењен корисницима
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — ток обраде захтева и мапа компоненти
- Изворни код: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- Тестови: `src/lib/skills/__tests__/integration.test.ts`

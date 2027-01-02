# Compliance & Audit (Српски)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **Извор истине:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute бележи административне радње, догађаје аутентификације, промене животног циклуса акредитива добављача и позивање MCP алата у табеле ревизије које подржава СКЛите. Ова страница покрива шта се региструје, где живи, колико дуго се задржава, како API кључеви могу да се одустану и како се постављају упити за податке.

Имплементација живи у `src/lib/compliance/index.ts` (T-43 — "Контроле усклађености") и `src/lib/compliance/providerAudit.ts`. Ревизијски записи никада не бацају: у случају било каквог неуспеха позив се тихо прогута, тако да евиденција ревизије не може да прекине главни ток захтева.

## Шта се евидентира

### Догађаји административне ревизије (`audit_log`)

Сваки позив на `logAuditEvent({ action, actor, target, details, ... })` производи један ред. Акциони низови прате `domain.verb` (или `domain.verb.outcome`) образац. Потврђени типови радњи у стаблу укључују:

| Акција                               | Извор                                                               |
| ------------------------------------ | ------------------------------------------------------------------- |
| `auth.login.success`                 | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.failed`                  | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.locked`                  | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.error`                   | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.misconfigured`           | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.setup_required`          | `src/app/api/auth/login/route.ts`                                   |
| `auth.logout.success`                | `src/app/api/auth/logout/route.ts`                                  |
| `auth.oidc.session_ended`            | `src/lib/auth/oidcSessionRevalidation.ts`, `src/lib/db/settings.ts` |
| `provider.credentials.created`       | `src/app/api/providers/route.ts`                                    |
| `provider.credentials.updated`       | `src/app/api/providers/[id]/route.ts`                               |
| `provider.credentials.revoked`       | `src/app/api/providers/[id]/route.ts`                               |
| `provider.credentials.batch_revoked` | `src/app/api/providers/route.ts`                                    |
| `sync.token.created`                 | `src/app/api/sync/tokens/route.ts`                                  |
| `sync.token.revoked`                 | `src/app/api/sync/tokens/[id]/route.ts`                             |
| `compliance.cleanup`                 | `src/lib/compliance/index.ts`                                       |
| `api_key.auth.touch`                 | `src/server/authz/policies/clientApi.ts`                            |

Сваки унос обухвата `action`, `actor` (подразумевано на `"system"`), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id` и `timestamp`. Осетљиви кључеви (`apiKey`, `accessToken`, `refreshToken`, `password`, било шта што одговара `*token`/`*secret`/`*apikey`, итд.) се рекурзивно редигују у `"[redacted]"` пре него што се ред упише.

`api_key.auth.touch` редови бележе успешне метаподатке АПИ кључа и читања открића (GET/HEAD) која никада не доспевају у дневник захтева: који кључ, када и нормализована путања, спојени и ограничени на 1.000 редова. Кључеви са `noLog` и кључем окружења се прескачу. IP адреса позиваоца и кориснички агент се додају само када је ознака `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` функције укључена (подразумевано искључена).

### MCP позива алатке (`mcp_tool_audit`)

Свако позивање MCP алата уписује ред кроз `open-sse/mcp-server/audit.ts`. Шема (из `src/lib/db/migrations/002_mcp_a2a_tables.sql`):

| Колона           | Напомене                             |
| ---------------- | ------------------------------------ |
| `id`             | аутоинкремент                        |
| `tool_name`      | MCP идентификатор алата              |
| `input_hash`     | сха256 уноса (без похрањеног терета) |
| `output_summary` | кратак, скраћени резиме              |
| `duration_ms`    | зидно време                          |
| `api_key_id`     | позивалац (незначавање)              |
| `success`        | `1` / `0`                            |
| `error_code`     | код грешке терминала при квару       |
| `created_at`     | ISO тиместамп                        |

### Дневници захтева / коришћења

Ово су оперативна телеметрија (не стриктно администраторска ревизија) али деле исти цевовод задржавања:

- `usage_history` — сумирање коришћења по захтеву
- `call_logs` — пун дневник по захтеву (подложно ограничењу редова, погледајте испод)
- `proxy_logs` — проки евиденција саобраћаја (подложно ограничењу редова)
- `request_detail_logs` — наслијеђени детаљни дневник захтјева (и даље је скраћен ако постоји)

## Шема складиштења

`audit_log` се креира одложено помоћу `ensureAuditLogSchema()` при првој употреби:

```sql
CREATE TABLE IF NOT EXISTS audit_log (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  timestamp     TEXT NOT NULL DEFAULT (datetime('now')),
  action        TEXT NOT NULL,
  actor         TEXT NOT NULL DEFAULT 'system',
  target        TEXT,
  details       TEXT,
  ip_address    TEXT,
  resource_type TEXT,
  status        TEXT,
  request_id    TEXT,
  metadata      TEXT
);
```

Индекси се креирају над колонама `timestamp`, `action`, `actor`, `resource_type`,
`status` и `request_id`. Колоне које недостају у застарелим базама података додају се
по потреби помоћу `ALTER TABLE`.

## Задржавање и чишћење

Контроле окружења за задржавање евиденције и ограничења редова су:

| Енв вар                     | Подразумевано | Односи се на                                     |
| --------------------------- | ------------- | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`           | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`           | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000`      | Угаона капа за `call_logs`                       |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000`      | Угаона капа за `proxy_logs`                      |

Покретање и планирано чишћење историје коришћења користе `retention.usageHistory`, проширен по потреби да покрију прозоре са активним ограничењем употребе. Ако стартуп пасс не може да прочита ту политику, прескаче брисање историје коришћења.

`cleanupExpiredLogs()` покреће пролаз за задржавање. Заказује се након покретања сервера са `src/instrumentation-node.ts` без чекања, тако да покретање не чека да се велики истекли `usage_history` заостатак сакупи и избрише. Пролаз се покреће у позадини један UTC дан по наредби и даје између дана (свакодневно сакупљање и брисање се и даље извршавају синхроно на SQLite), а заказани пролаз задржавања се серијализује иза њега уместо да се преклапа. Свако покретање бележи `compliance.cleanup` догађај ревизије са бројем брисања по табели, а пролаз историје коришћења бележи једну линију напретка по обрисаном дану. Исецање дневника проксија је групно (`BATCH_SIZE = 5000`) да би се избегла дуга закључавања писања. Истекли `call_logs` редови и редови изнад `call_logs` цап бришу се 500 одједном. Пропусност се препушта петљи догађаја након сваке од ових група, тако да се захтеви сервирају између.

Ручно чишћење историје захтева је одвојено од задржавања. Страница Рекуест Логс позива `POST /api/settings/purge-request-history`, који брише `call_logs`, застарели `request_detail_logs` и локалне артефакте захтева под `${DATA_DIR}/call_logs/`.

Подразумеване вредности су дефинисане у `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`).

## `noLog` Опт-Оут (по API кључу)

API кључеви могу бити означени тако да се њихов низводни саобраћај не евидентира. Заставица живи на `api_keys` табели (`no_log INTEGER DEFAULT 0`) и огледа се у скупу у меморији за тражење хот-патх-а.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

Помоћници (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — пребацује унос у меморији
- `isNoLog(apiKeyId)` — проверен на путањи захтева; враћа се на 30 с кеширано читање из `api_keys.no_log`
- `NO_LOG_API_KEY_IDS` (енв, одвојено зарезима) — унапред учитан у меморијски скуп при покретању; корисно када не можете директно да мењате колону

Догађаји административне ревизије (пријава, промене провајдера, позиви MCP алата, итд.) су** не** на које утиче `noLog` — само евидентирање саобраћаја по захтеву је искључено.

### Онемогућавање по захтеву (`x-omniroute-no-log`)

Клијент може да одабере један захтев за закључивање из постојаности корисног оптерећења без креирања наменског кључа. Пошаљите `x-omniroute-no-log: true` на захтев (`1` и `yes` су такође прихваћени, без обзира на велика и мала слова). Примењује се на сваку руту породице ћаскања која пролази кроз руковалац ћаскања: Завршетак ћаскања, Одговори, Поруке, Завршеци и путања компатибилна са Близанцима. Ред евиденције позива је и даље написан са својом временском ознаком, моделом, добављачем, статусом, трајањем и бројем токена, али `request_body`, `response_body`, резимеи захтева и артефакти цевовода су изостављени.

Заглавље је ORed са заставицом кључа: кључ без евиденције остаје без евиденције без обзира на заглавље, а заглавље не може поново да омогући евидентирање за кључ без евиденције. Заглавље се уклања пре него што се захтев прослеђује узводно.

Ово заглавље ради** не** онемогућите екстракцију меморије или семантичку кеш меморију. Пошаљите `x-omniroute-no-memory: true` и `x-omniroute-no-cache: true` поред њега када захтев не сме да постоји ни у тим подсистемима.

## REST API

| Крајња тачка                | Метод | Опис                                                  | Аутх       |
| --------------------------- | ----- | ----------------------------------------------------- | ---------- |
| `/api/compliance/audit-log` | `GET` | Пагинирани уноси ревизије администратора са филтерима | менаџмент  |
| `/api/mcp/audit`            | `GET` | Пагинирани уноси ревизије MCP алата                   | (опен-ссе) |
| `/api/mcp/audit/stats`      | `GET` | Агрегирана статистика ревизије MCP                    | (опен-ссе) |

Данас се не испоручује зка крајња тачка за извоз CSV — са контролне табле или директно упитајте SQLite базу података.

### Куериинг `/api/compliance/audit-log`

Подржани параметри упита (сви опционални, сви користе `LIKE %value%` подударање за текстуалне филтере):

- `action`, `actor`, `target`, `resourceType` (или `resource_type`), `status`, `requestId` (или `request_id`)
- `from` / `since`, `to` / `until` — ISO временске ознаке или само датум (`YYYY-MM-DD`). Сам датум почиње у поноћ UTC у `from` / `since` и укључује цео дан, у UTC, у `to` / `until`
- `limit` (подразумевано `50`, мин `1`, мак `500`)
- `offset` (подразумевано `0`, мак `10_000`)

Одговор је JSON низ. Метаподаци пагинације се враћају у заглављима: `x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## Контролна табла

Контролна табла приказује податке ревизије на **`/dashboard/audit`**
(`src/app/(dashboard)/dashboard/audit/page.tsx`). Страница има две картице:

- **Усклађеност** (`ComplianceTab.tsx`) — догађаји администраторске ревизије из
  `/api/compliance/audit-log`. Филтрирање према типу догађаја, озбиљности (info / warning
  / critical, изведено из радње и статуса) и опсегу датума. Озбиљност се
  израчунава на клијентској страни на основу ниски радње/статуса.
- **MCP** (`McpAuditTab.tsx`) — MCP ревизија алатки из `/api/mcp/audit`, са
  филтерима према називу алатке и успеху/неуспеху.

Обе картице користе страничење са величинама странице од `50` (усклађеност) и `25` (MCP).

## Помоћне функције за акредитиве добављача

`src/lib/compliance/providerAudit.ts` обезбеђује помоћне функције за обликовање које користе
руте за управљање добављачима када емитују догађаје у вези са акредитивима:

- `summarizeProviderConnectionForAudit(connection)` — уклања `apiKey`,
  `accessToken`, `refreshToken`, `idToken` и
  `providerSpecificData.consoleApiKey` пре него што се снимак стања везе
  упише у `details`.
- `getProviderAuditTarget(connection)` — саставља стабилну ниску
  `"<provider>:<name|id>"` за поље `target`.
- `extractProviderWarnings(...payloads)` — претражује одговоре добављача у потрази за
  упозорењима о смерницама/безбедности (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) и
  приказује до 5 погодака, од којих је сваки скраћен на 400 знакова.

## Најбоље праксе

- Означите API кључеве који обрађују личне податке (правне, медицинске итд.) са `noLog: true`.
- Подесите `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS` тако да одговарају вашим
  правилима чувања података. Подразумевани период од 7 дана је конзервативан.
- Извозите табелу ревизије ван платформе (`sqlite3 dump`) учесталошћу коју
  захтева ваш програм усклађености — уграђено архивирање не постоји.
- Пратите број догађаја `auth.login.failed` и `auth.login.locked` ради откривања
  напада грубом силом.
- При додавању нових администраторских крајњих тачака, позовите `logAuditEvent({ ... })` са стабилном
  ниском радње `domain.verb.outcome` и проследите контекст захтева преко
  `getAuditRequestContext(request)` како би се IP адреса и `requestId` аутоматски
  забележили.

## Погледајте и

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — маскирање личних података, убацивање злонамерних инструкција у упит
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — каталог MCP алата и опсези
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — комплетна референца променљивих окружења
- Извор: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`

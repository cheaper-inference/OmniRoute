# Compliance & Audit (Հայերեն)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **Ճշմարտության աղբյուրը.** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute գրանցում է վարչական գործողություններ, նույնականացման իրադարձություններ, մատակարարի հավատարմագրերի կյանքի ցիկլի փոփոխությունները և MCP գործիքի կանչերը SQLite-ով ապահովված աուդիտի աղյուսակներում: Այս էջն ընդգրկում է, թե ինչն է գրանցվում, որտեղ է այն ապրում, որքան ժամանակ է այն պահպանվում, ինչպես կարող են API ստեղները հրաժարվել և ինչպես հարցումներ կատարել տվյալները:

Իրականացումը գործում է `src/lib/compliance/index.ts` ում (T-43 — «Համապատասխանության վերահսկում») և `src/lib/compliance/providerAudit.ts`: Աուդիտը գրում է, երբեք չի նետում. ցանկացած ձախողման դեպքում զանգը լուռ կուլ է տրվում, ուստի աուդիտի գրանցումը չի կարող խախտել հիմնական հարցումների հոսքը:

## Ինչ է գրանցվում

### Վարչական աուդիտի միջոցառումներ (`audit_log`)

`logAuditEvent({ action, actor, target, details, ... })` ի յուրաքանչյուր զանգ առաջացնում է մեկ տող: Գործողությունների տողերը հետևում են `domain.verb` (կամ `domain.verb.outcome`) օրինակին: Հաստատված ներծառային գործողությունների տեսակները ներառում են.

| Գործողություն                        | Աղբյուր                                                             |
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

Յուրաքանչյուր մուտքագրում է `action`, `actor` (կանխադրված է `"system"`), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id` և `timestamp`: Զգայուն ստեղները (`apiKey`, `accessToken`, `refreshToken`, `password`, `*token`/`*secret`/`*apikey`, և այլն) համապատասխանող ցանկացած բան, տողի գրվելուց առաջ վերադասավորվում են `"[redacted]"` :

`api_key.auth.touch` տողերը գրանցում են հաջող API ստեղնի մետատվյալներ և հայտնաբերման ընթերցումներ (GET/HEAD), որոնք երբեք չեն հասնում հարցումների մատյան. որ բանալին, երբ և նորմալացված ուղին միավորվել և փակվել է 1000 տողով: `noLog` ով և շրջակա միջավայրի ստեղներով ստեղները բաց են թողնվում: Զանգահարողի IP հասցեն և օգտագործողի գործակալը ավելացվում են միայն այն ժամանակ, երբ `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` հատկանիշի դրոշը միացված է (կանխադրված անջատված է):

### MCP գործիքի զանգեր (`mcp_tool_audit`)

Յուրաքանչյուր MCP գործիքի կանչում տող է գրում `open-sse/mcp-server/audit.ts` միջով: Սխեման ( `src/lib/db/migrations/002_mcp_a2a_tables.sql` ից):

| Սյունակ          | Նշումներ                                    |
| ---------------- | ------------------------------------------- |
| `id`             | ինքնաաճացում                                |
| `tool_name`      | MCP գործիքի նույնացուցիչ                    |
| `input_hash`     | sha256 մուտքագրում (օգտակար բեռ չի պահվում) |
| `output_summary` | կարճ, կտրված ամփոփում                       |
| `duration_ms`    | պատի ժամանակ                                |
| `api_key_id`     | զանգահարող (չեղարկվող)                      |
| `success`        | `1` / `0`                                   |
| `error_code`     | տերմինալի սխալի կոդը ձախողման դեպքում       |
| `created_at`     | ISO ժամանակի դրոշմ                          |

### Հարցման / օգտագործման տեղեկամատյաններ

Սրանք գործառնական հեռաչափություն են (ոչ խիստ ադմինիստրատիվ աուդիտ), բայց ունեն նույն պահպանման խողովակաշարը.

- `usage_history` — յուրաքանչյուր հարցման օգտագործման roll-up
- `call_logs` — ամբողջական յուրաքանչյուր հարցման մատյան (ենթակա է տողերի գլխարկով, տես ստորև)
- `proxy_logs` — վստահված անձի երթևեկության մատյան (ենթակա է տողերի գլխարկով)
- `request_detail_logs` — ժառանգության մանրամասն հարցումների մատյան (առկայության դեպքում դեռ կտրված է)

## Պահեստավորման սխեմա

`audit_log`-ը առաջին օգտագործման ժամանակ ստեղծվում է ըստ անհրաժեշտության՝ `ensureAuditLogSchema()`-ի միջոցով.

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

Ինդեքսներ են ստեղծվում `timestamp`, `action`, `actor`, `resource_type`,
`status` և `request_id` սյունակների համար։ Ժառանգված տվյալների բազաներում բացակայող սյունակներն ըստ
անհրաժեշտության ավելացվում են `ALTER TABLE`-ի միջոցով։

## Պահպանում և մաքրում

Մատյանների պահպանման և տողերի սահմանաչափերի շրջակա միջավայրի վերահսկիչները հետևյալն են.

| Env var                     | Կանխադրված | Կիրառվում է                                      |
| --------------------------- | ---------- | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`        | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`        | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000`   | Շարքով գլխարկ `call_logs` համար                  |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000`   | Շարքով գլխարկ `proxy_logs` համար                 |

Գործարկման և օգտագործման պատմության պլանավորված մաքրումը երկուսն էլ օգտագործում են `retention.usageHistory`, որը երկարաձգվում է ըստ անհրաժեշտության՝ ծածկելու ակտիվ օգտագործման սահմանաչափի պատուհանները: Եթե մեկնարկային տոմսը չի կարող կարդալ այդ քաղաքականությունը, այն բաց է թողնում օգտագործման պատմության ջնջումը:

`cleanupExpiredLogs()` վարում է պահպանման անցագիրը: Այն նախատեսված է `src/instrumentation-node.ts` ից սերվերի գործարկումից հետո՝ առանց սպասելու, այնպես որ գործարկումը չի սպասում, որ մեծ ժամկետանց `usage_history` հետքաղք հավաքվի և ջնջվի: Անցումն աշխատում է հետին պլանում մեկ UTC օր յուրաքանչյուր հայտարարության մեջ և զիջում է օրերի միջև (յուրաքանչյուր օրվա հավաքագրումն ու ջնջումը դեռևս կատարվում են սինխրոն SQLite ում), և պլանավորված պահպանման անցագիրը սերիականացվում է դրա հետևում՝ համընկնման փոխարեն: Յուրաքանչյուր գործարկում գրանցում է `compliance.cleanup` աուդիտի իրադարձություն՝ յուրաքանչյուր աղյուսակի ջնջման հաշվարկներով, իսկ օգտագործման պատմության անցագիրը գրանցում է մեկ առաջընթաց տող մեկ ջնջված օրվա համար: Վստահված տեղեկամատյանների կտրումը խմբավորված է (`BATCH_SIZE = 5000`)՝ երկար գրելու կողպումներից խուսափելու համար: Ժամկետանց `call_logs` տողերը և `call_logs` գլխարկի վրայի տողերը ջնջվում են միանգամից 500-ով: Անցումը զիջում է իրադարձությունների հանգույցին այս խմբաքանակներից յուրաքանչյուրից հետո, ուստի հարցումները մատուցվում են արանքում:

Ձեռքով հարցում-պատմության մաքրումը առանձնացված է պահպանումից: Հարցման մատյանների էջը կանչում է `POST /api/settings/purge-request-history`, որը ջնջում է `call_logs`, ժառանգական `request_detail_logs` և տեղական հարցումների արտեֆակտները `${DATA_DIR}/call_logs/` ի տակ:

Կանխադրվածները սահմանվում են `src/lib/logEnv.ts` ում (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`):

## `noLog` Հեռացում (ըստ API ստեղնի)

API ստեղները կարող են դրոշակվել, որպեսզի դրանց ներքևի զանգերի տրաֆիկը չգրանցվի: Դրոշը ապրում է `api_keys` սեղանի վրա (`no_log INTEGER DEFAULT 0`) և արտացոլվում է հիշողության մեջ՝ թեժ ճանապարհով որոնումների համար:

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

Օգնականներ (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — միացնել հիշողության մուտքը
- `isNoLog(apiKeyId)` — ստուգվել է հարցման ուղու վրա; վերադառնում է `api_keys.no_log` ից 30 վ քեշավորված ընթերցմանը
- `NO_LOG_API_KEY_IDS` (env, ստորակետերով բաժանված) — նախապես ներբեռնված հիշողության մեջ բեռնախցիկի վրա; օգտակար է, երբ դուք չեք կարող ուղղակիորեն փոխարկել սյունակը

Վարչական աուդիտի իրադարձությունները (մուտք, մատակարարի փոփոխություններ, MCP գործիքների զանգեր և այլն) են** ոչ** `noLog` — ի վրա ազդում է միայն յուրաքանչյուր հարցման երթևեկության գրանցումը:

### Մեկ խնդրանքով հրաժարվել (`x-omniroute-no-log`)

Հաճախորդը կարող է ընտրել մեկ եզրակացության հարցում՝ առանց ծանրաբեռնվածության կայունության, առանց հատուկ բանալի ստեղծելու: Ուղարկեք `x-omniroute-no-log: true` հարցումով (`1` և `yes` նույնպես ընդունված են, մեծատառերի համար զգայուն չեն): Այն կիրառվում է զրույցի ընտանիքի յուրաքանչյուր երթուղու համար, որն անցնում է զրույցի մշակողի միջոցով. Զանգերի գրանցամատյանի տողը դեռ գրված է իր ժամանակի դրոշմակնիքով, մոդելի, մատակարարի, կարգավիճակի, տևողության և նշանների քանակով, սակայն `request_body`, `response_body`, հարցումների ամփոփագրերը և խողովակաշարի արտեֆակտները բաց են թողնվել:

Վերնագիրն ORed է բանալու դրոշակով. no-log ստեղնը մնում է no-log՝ անկախ վերնագրից, և վերնագիրը չի կարող կրկին ակտիվացնել գրանցամատյան առանց գրանցման ստեղնի համար: Վերնագիրը հանվում է նախքան հարցումը հոսանքին հակառակ փոխանցելը:

Այս վերնագիրը կատարում է** ոչ** անջատել Հիշողության արդյունահանումը կամ իմաստային քեշը: Ուղարկեք `x-omniroute-no-memory: true` և `x-omniroute-no-cache: true` դրա կողքին, երբ հարցումը չպետք է պահպանի բովանդակությունը նաև այդ ենթահամակարգերում:

## REST API

| Վերջնակետ                   | Մեթոդ | Նկարագրություն                                         | Հաստատություն |
| --------------------------- | ----- | ------------------------------------------------------ | ------------- |
| `/api/compliance/audit-log` | `GET` | Էջավորված ադմինիստրատորի աուդիտի գրառումները զտիչներով | կառավարում    |
| `/api/mcp/audit`            | `GET` | Էջավորված MCP գործիքի աուդիտի գրառումներ               | (բաց)         |
| `/api/mcp/audit/stats`      | `GET` | MCP աուդիտի ընդհանուր վիճակագրություն                  | (բաց)         |

CSV արտահանման վերջնակետն այսօր չի առաքվում — արտահանում վահանակից կամ ուղղակիորեն հարցնում SQLite տվյալների բազան:

### Հարցում `/api/compliance/audit-log`

Աջակցվող հարցումների պարամետրերը (բոլորը կամընտիր, բոլորն օգտագործում են `LIKE %value%` համապատասխանությունը տեքստային զտիչների համար).

- `action`, `actor`, `target`, `resourceType` (կամ `resource_type`), `status`, `requestId` (կամ `request_id`)
- `from` / `since`, `to` / `until` — ISO ժամադրոշմներ կամ միայն ամսաթիվ (`YYYY-MM-DD`): Միայն ժամադրությունը սկսվում է կեսգիշերին UTC ում `from` / `since` ում և ներառում է այդ ամբողջ օրը, UTC ով, `to` / `until` ով:
- `limit` (կանխադրված `50`, min `1`, առավելագույն `500`)
- `offset` (կանխադրված `0`, առավելագույն `10_000`)

Պատասխանը JSON զանգված է: Էջավորման մետատվյալները վերադարձվում են վերնագրերով՝ `x-total-count`, `x-page-limit`, `x-page-offset`:

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## Կառավարման վահանակ

Կառավարման վահանակը աուդիտի տվյալները հասանելի է դարձնում **`/dashboard/audit`** հասցեում
(`src/app/(dashboard)/dashboard/audit/page.tsx`)։ Էջն ունի երկու ներդիր․

- **Համապատասխանություն** (`ComplianceTab.tsx`) — ադմինիստրատորի աուդիտի իրադարձություններ՝
  `/api/compliance/audit-log`-ից։ Զտում է ըստ իրադարձության տեսակի, կարևորության աստիճանի (տեղեկատվական / նախազգուշացում
  / կրիտիկական, որոնք ածանցվում են գործողությունից և կարգավիճակից) և ամսաթվերի միջակայքի։ Կարևորության աստիճանը
  հաշվարկվում է հաճախորդի կողմում՝ գործողության և կարգավիճակի տողերից։
- **MCP** (`McpAuditTab.tsx`) — MCP գործիքների աուդիտ՝ `/api/mcp/audit`-ից՝
  գործիքի անվան և հաջողության/ձախողման զտիչներով։

Երկու ներդիրներն էլ էջավորում են՝ համապատասխանաբար `50` (համապատասխանություն) և `25` (MCP)
գրառում մեկ էջում։

## Մատակարարի հավատարմագրերի օժանդակ գործառույթներ

`src/lib/compliance/providerAudit.ts`-ը տրամադրում է տվյալների ձևավորման օժանդակ գործառույթներ, որոնք օգտագործվում են
մատակարարների կառավարման երթուղիների կողմից՝ հավատարմագրերի իրադարձություններ գրանցելիս․

- `summarizeProviderConnectionForAudit(connection)` — հեռացնում է `apiKey`,
  `accessToken`, `refreshToken`, `idToken` և
  `providerSpecificData.consoleApiKey` դաշտերը, նախքան կապի պատկերը
  `details`-ում գրելը։
- `getProviderAuditTarget(connection)` — `target` դաշտի համար կազմում է կայուն
  `"<provider>:<name|id>"` տող։
- `extractProviderWarnings(...payloads)` — մատակարարների պատասխաններում որոնում է
  քաղաքականության/անվտանգության նախազգուշացումներ (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) և
  վերադարձնում է մինչև 5 համընկնում՝ յուրաքանչյուրը կրճատելով մինչև 400 նիշ։

## Լավագույն գործելակերպեր

- PII (իրավական, բժշկական և այլն) մշակող API բանալիները նշեք `noLog: true`-ով։
- Կարգավորեք `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS` արժեքները՝ ձեր
  պահպանման քաղաքականությանը համապատասխան։ Լռելյայն 7-օրյա արժեքները պահպանողական են։
- Աուդիտի աղյուսակը հարթակից դուրս արտահանեք (`sqlite3 dump`) այն հաճախականությամբ,
  որը պահանջում է ձեր համապատասխանության ծրագիրը․ ներկառուցված արխիվացում չկա։
- Հետևեք `auth.login.failed` և `auth.login.locked` դեպքերի քանակին՝ կոպիտ ուժով
  հարձակումները հայտնաբերելու համար։
- Նոր ադմինիստրատորական վերջնակետեր ավելացնելիս կանչեք `logAuditEvent({ ... })`-ը՝ կայուն
  `domain.verb.outcome` գործողության տողով, և փոխանցեք հարցման համատեքստը
  `getAuditRequestContext(request)`-ի միջոցով, որպեսզի IP-ն ու `requestId`-ն
  ինքնաբերաբար գրանցվեն։

## Տես նաև

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — անձնական նույնականացնող տվյալների (PII) քողարկում, հրահանգների ներարկում
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — MCP գործիքների կատալոգ և հասանելիության շրջանակներ
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — միջավայրի փոփոխականների ամբողջական տեղեկատու
- Սկզբնաղբյուր՝ `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`

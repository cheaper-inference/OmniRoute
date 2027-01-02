# Compliance & Audit (Kiswahili)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **Chanzo cha ukweli:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute hurekodi vitendo vya usimamizi, matukio ya uthibitishaji, mabadiliko ya kitambulisho cha maisha ya mtoa huduma, na maombi ya zana za MCP kwenye majedwali ya ukaguzi yanayoungwa mkono na SQLite. Ukurasa huu unashughulikia kile kinachoingia, mahali kinapoishi, muda gani kinahifadhiwa, jinsi vitufe vya API vinaweza kujiondoa, na jinsi ya kuuliza data.

Utekelezaji unaishi `src/lib/compliance/index.ts` (T-43 — "Udhibiti wa Uzingatiaji") na `src/lib/compliance/providerAudit.ts`. Ukaguzi huandika usitupe kamwe: kwa kushindwa yoyote simu inamezwa kimya kwa hivyo ukataji wa magogo hauwezi kuvunja mtiririko wa ombi kuu.

## Nini Anapata Logged

### Matukio ya ukaguzi wa kiutawala (`audit_log`)

Kila wito kwa `logAuditEvent({ action, actor, target, details, ... })` hutoa safu moja. Mifuatano ya vitendo hufuata muundo wa `domain.verb` (au `domain.verb.outcome`). Aina zilizothibitishwa za vitendo vya ndani ya mti ni pamoja na:

| Kitendo                              | Chanzo                                                              |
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

Kila ingizo linanasa `action`, `actor` (chaguo-msingi hadi `"system"`), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id`, na `timestamp`. Vifunguo nyeti (`apiKey`, `accessToken`, `refreshToken`, `password`, kitu chochote kinacholingana `*token`/`*secret`/`*apikey` n.k.) hunakiliwa kwa kujirudia hadi `"[redacted]"` kabla ya safu mlalo kuandikwa.

safu mlalo za `api_key.auth.touch` hurekodi metadata ya ufunguo wa API iliyofaulu na usomaji wa ugunduzi (GET/HEAD) ambao haufikii logi ya ombi: ni ufunguo gani, lini, na njia iliyosawazishwa, iliyounganishwa na kuwekwa kwenye safu mlalo 1,000. Vifunguo vilivyo na `noLog` na ufunguo wa mazingira vimerukwa. Anwani IP ya mpigaji simu na wakala wa mtumiaji huongezwa tu wakati bendera ya kipengele cha `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` imewashwa (imezimwa kwa chaguomsingi).

### simu za zana MCP (`mcp_tool_audit`)

Kila ombi la zana MCP huandika safu kupitia `open-sse/mcp-server/audit.ts`. Schema (kutoka `src/lib/db/migrations/002_mcp_a2a_tables.sql`):

| Safu             | Vidokezo                                        |
| ---------------- | ----------------------------------------------- |
| `id`             | ongezeko la kiotomatiki                         |
| `tool_name`      | MCP chombo kitambulisho                         |
| `input_hash`     | sha256 ya pembejeo (hakuna mzigo uliohifadhiwa) |
| `output_summary` | muhtasari mfupi, uliofupishwa                   |
| `duration_ms`    | wakati wa ukuta                                 |
| `api_key_id`     | mpigaji simu (isiyobatilika)                    |
| `success`        | `1` / `0`                                       |
| `error_code`     | msimbo wa hitilafu wa mwisho unaposhindwa       |
| `created_at`     | ISO muhuri wa wakati                            |

### Kumbukumbu za ombi / matumizi

Hizi ni telemetry zinazofanya kazi (si ukaguzi kamili wa msimamizi) lakini zinashiriki njia sawa ya uhifadhi:

- `usage_history` — kwa kila ombi la uboreshaji wa matumizi
- `call_logs` — kamili kwa kila ombi (chini ya safu-mlalo, tazama hapa chini)
- `proxy_logs` — logi ya wakala wa trafiki (kulingana na safu-mlalo)
- `request_detail_logs` — kumbukumbu ya kina ya ombi la urithi (bado imekatwa ikiwa ipo)

## Muundo wa Hifadhi

`audit_log` huundwa kwa kucheleweshwa na `ensureAuditLogSchema()` inapotumiwa kwa mara ya kwanza:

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

Indeksi huundwa kwenye `timestamp`, `action`, `actor`, `resource_type`,
`status`, na `request_id`. Safu wima zinazokosekana kwenye DB za zamani huongezwa kupitia
`ALTER TABLE` inapohitajika.

## Uhifadhi na Usafishaji

Vidhibiti vya mazingira vya uhifadhi wa kumbukumbu na mipaka ya safu ni:

| Env var                     | Chaguomsingi | Inatumika kwa                                    |
| --------------------------- | ------------ | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`          | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`          | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000`     | Upunguzaji wa kofia ya safu kwa `call_logs`      |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000`     | Upunguzaji wa kofia ya safu kwa `proxy_logs`     |

Anza na usafishaji ulioratibiwa wa historia ya utumiaji zote mbili hutumia `retention.usageHistory`, iliyopanuliwa inavyohitajika ili kufunika madirisha amilifu ya kikomo cha utumiaji. Ikiwa pasi ya kuanza haiwezi kusoma sera hiyo, itaruka ufutaji wa historia ya matumizi.

`cleanupExpiredLogs()` inaendesha pasi ya kuhifadhi. Imepangwa baada ya kuanzishwa kwa seva kutoka `src/instrumentation-node.ts` bila kungojewa, kwa hivyo uanzishaji haungojei safu kubwa ya nyuma `usage_history` iliyoisha muda wake kuviringishwa na kufutwa. Pasi huendeshwa chinichini siku moja UTC kwa kila taarifa na huzaa kati ya siku (ukusanyaji na ufutaji wa kila siku bado hutekelezwa kwa usawa kwenye SQLite), na pasi iliyoratibiwa ya kubaki inasasishwa nyuma yake badala ya kupishana. Kila kukimbia hurekodi tukio la ukaguzi wa `compliance.cleanup` na hesabu za kufuta kwa kila jedwali, na pasi ya historia ya utumiaji huandika mstari mmoja wa maendeleo kwa siku iliyofutwa. Ukataji wa logi ya wakala umeunganishwa (`BATCH_SIZE = 5000`) ili kuzuia kufuli ndefu za kuandika. Safu na safu mlalo `call_logs` zilizoisha muda wake juu ya kofia `call_logs` hufutwa 500 kwa wakati mmoja. Pasi huzaa kitanzi cha tukio baada ya kila bechi hizi, kwa hivyo maombi yanatumwa kati.

Usafishaji wa historia ya ombi ni tofauti na uhifadhi. Ukurasa wa Kumbukumbu za Ombi huita `POST /api/settings/purge-request-history`, ambayo hufuta `call_logs`, urithi `request_detail_logs`, na vizalia vya maombi vya ndani chini ya `${DATA_DIR}/call_logs/`.

Chaguo-msingi zimefafanuliwa katika `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`).

## `noLog` Opt-Out (kwa kila kitufe cha API )

API funguo zinaweza kualamishwa ili trafiki yao ya simu ya chini isiingizwe. Bendera inaishi kwenye jedwali la `api_keys` (`no_log INTEGER DEFAULT 0`) na inaakisiwa katika seti ya kumbukumbu kwa ajili ya utafutaji wa njia motomoto.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

Wasaidizi (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — kugeuza ingizo la kumbukumbu
- `isNoLog(apiKeyId)` — imeangaliwa kwenye njia ya ombi; inarudi kwa 30 s cached kusomwa kutoka `api_keys.no_log`
- `NO_LOG_API_KEY_IDS` (env, imetenganishwa kwa koma) — iliyopakiwa awali kwenye seti ya kumbukumbu kwenye buti; muhimu wakati huwezi kugeuza safu moja kwa moja

Matukio ya ukaguzi wa kiutawala (kuingia, mabadiliko ya mtoaji, simu za zana MCP, n.k.) ni** sivyo** iliyoathiriwa na `noLog` — uwekaji kumbukumbu wa trafiki kwa kila ombi pekee ndio umeondolewa.

### kwa ombi la kuchagua kutoka (`x-omniroute-no-log`)

Mteja anaweza kuchagua ombi moja la makisio kutoka kwa kuendelea kwa upakiaji bila kuunda ufunguo maalum. Tuma `x-omniroute-no-log: true` kwa ombi (`1` na `yes` pia zinakubaliwa, hazijalishi). Inatumika kwa kila njia ya gumzo-familia inayopitia kidhibiti cha gumzo: Kukamilika kwa Gumzo, Majibu, Ujumbe, Kamilisho na njia inayooana na Gemini. Safu mlalo ya rajisi ya simu bado imeandikwa kwa muhuri wa muda, modeli, mtoaji, hali, muda na hesabu za tokeni, lakini `request_body`, `response_body`, muhtasari wa ombi na vizalia vya programu vya bomba vimeachwa.

Kichwa ni ORed chenye bendera muhimu: ufunguo wa hakuna-logi hukaa bila logi bila kujali kichwa, na kichwa hakiwezi kuwezesha upya ukataji wa ufunguo wa kuto-logi. Kijajuu kinavuliwa kabla ya ombi kutumwa juu ya mkondo.

Kichwa hiki kinafanya hivyo** sivyo** Lemaza uchimbaji wa Kumbukumbu au kashe ya kisemantiki. Tuma `x-omniroute-no-memory: true` na `x-omniroute-no-cache: true` kando yake wakati ombi lazima liendelee kuwa na maudhui katika mifumo hiyo midogo.

## REST API

| Mwisho                      | Mbinu | Maelezo                                           | Auth      |
| --------------------------- | ----- | ------------------------------------------------- | --------- |
| `/api/compliance/audit-log` | `GET` | Maingizo ya ukaguzi wa msimamizi yana vichungi    | usimamizi |
| `/api/mcp/audit`            | `GET` | Maingizo ya ukaguzi wa zana MCP yaliyowekwa alama | (wazi)    |
| `/api/mcp/audit/stats`      | `GET` | Takwimu za ukaguzi wa MCP zilizojumlishwa         | (wazi)    |

Hakuna sehemu ya mwisho ya usafirishaji wa CSV inayosafirishwa leo usafirishaji wa — kutoka kwa dashibodi au uulize hifadhidata ya SQLite moja kwa moja.

### Kuuliza `/api/compliance/audit-log`

Vigezo vya hoja vinavyotumika (zote ni hiari, zote hutumia ulinganishaji wa `LIKE %value%` kwa vichujio vya maandishi):

- `action`, `actor`, `target`, `resourceType` (au `resource_type`), `status`, `requestId` (au `request_id`)
- `from` / `since`, `to` / `until` — ISO mihuri ya muda, au tarehe pekee (`YYYY-MM-DD`). Tarehe pekee huanza usiku wa manane UTC katika `from` / `since` na inajumuisha siku hiyo nzima, katika UTC, katika `to` / `until`
- `limit` ( `50` chaguomsingi, min `1`, max `500`)
- `offset` ( `0` chaguomsingi, max `10_000`)

Jibu ni safu ya JSON. Metadata ya kurasa inarejeshwa katika vichwa: `x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## Dashibodi

Dashibodi huonyesha data ya ukaguzi kwenye **`/dashboard/audit`**
(`src/app/(dashboard)/dashboard/audit/page.tsx`). Ukurasa una vichupo viwili:

- **Uzingatiaji** (`ComplianceTab.tsx`) — matukio ya ukaguzi wa msimamizi kutoka
  `/api/compliance/audit-log`. Huchuja kwa aina ya tukio, kiwango cha uzito (taarifa / onyo
  / muhimu, kinachotokana na kitendo + hali), na kipindi cha tarehe. Kiwango cha uzito
  hukokotolewa upande wa kiteja kutoka kwenye mifuatano ya kitendo/hali.
- **MCP** (`McpAuditTab.tsx`) — ukaguzi wa zana za MCP kutoka `/api/mcp/audit`, wenye
  vichujio vya jina la zana na kufanikiwa/kushindwa.

Vichupo vyote viwili hugawanya data katika kurasa zenye ukubwa wa `50` (uzingatiaji) na `25` (MCP).

## Visaidizi vya Vitambulisho vya Mtoa Huduma

`src/lib/compliance/providerAudit.ts` hutoa visaidizi vya kuunda muundo vinavyotumiwa na
njia za usimamizi wa watoa huduma zinapotoa matukio ya vitambulisho:

- `summarizeProviderConnectionForAudit(connection)` — huondoa `apiKey`,
  `accessToken`, `refreshToken`, `idToken`, na
  `providerSpecificData.consoleApiKey` kabla ya picha ya hali ya muunganisho
  kuandikwa kwenye `details`.
- `getProviderAuditTarget(connection)` — huunda mfuatano thabiti wa
  `"<provider>:<name|id>"` kwa uga wa `target`.
- `extractProviderWarnings(...payloads)` — hukagua majibu ya mtoa huduma ili kupata
  maonyo ya sera/usalama (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) na
  huonyesha hadi matokeo 5, kila moja likifupishwa hadi vibambo 400.

## Mbinu Bora

- Weka alama kwenye funguo za API zinazoshughulikia PII (kisheria, kitabibu, n.k.) kwa `noLog: true`.
- Rekebisha `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS` ili kukidhi
  sera yako ya uhifadhi. Chaguo-msingi za siku 7 ni za tahadhari.
- Hamisha jedwali la ukaguzi nje ya jukwaa (`sqlite3 dump`) kwa ratiba yoyote
  inayohitajika na mpango wako wa uzingatiaji — hakuna uhifadhi wa kumbukumbu uliojengewa ndani.
- Fuatilia idadi ya `auth.login.failed` na `auth.login.locked` ili kugundua
  mashambulizi ya kujaribu manenosiri kwa nguvu.
- Unapoongeza endpoint mpya za msimamizi, ita `logAuditEvent({ ... })` kwa mfuatano thabiti wa kitendo wa
  `domain.verb.outcome` na upitishe muktadha wa ombi kupitia
  `getAuditRequestContext(request)` ili IP na `requestId` zinakiliwe
  kiotomatiki.

## Tazama Pia

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — ufichaji wa PII, udungaji wa vidokezo
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — katalogi ya zana za MCP na mawanda
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — rejeleo kamili la vigeu vya mazingira
- Chanzo: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`

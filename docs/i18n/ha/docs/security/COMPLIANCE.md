# Compliance & Audit (Hausa)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **Tushen gaskiya:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute yana rikodin ayyukan gudanarwa, abubuwan da suka faru na tabbatarwa, canje-canjen tsarin rayuwa na mai badawa, da kiran kayan aiki MCP zuwa teburin duba bayanan SQLite. Wannan shafin yana rufe abin da ake shiga, inda yake rayuwa, tsawon lokacin da aka riƙe shi, yadda maɓallan API za su fita, da yadda ake tambayar bayanan.

Aiwatar da aiwatarwa tana rayuwa a cikin `src/lib/compliance/index.ts` (T-43 — "Sarrafa Ƙarfafawa") da `src/lib/compliance/providerAudit.ts`. Audit ya rubuta kada a jefa: akan kowace gazawar ana hadiye kiran cikin shiru don haka binciken binciken ba zai iya karya babban buƙatun buƙatun ba.

## Abin da ke Shiga

### Abubuwan da suka faru na bincike na gudanarwa (`audit_log`)

Kowane kira zuwa `logAuditEvent({ action, actor, target, details, ... })` yana samar da layi daya. Matsalolin aiki suna bin tsarin `domain.verb` (ko `domain.verb.outcome`). Nau'ukan aikin bishiyar da aka tabbatar sun haɗa da:

| Aiki                                 | Source                                                              |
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

Kowace shigarwa tana ɗaukar `action`, `actor` (tsoffin zuwa `"system"`), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id`, da `timestamp`. Maɓallai masu hankali (`apiKey`, `accessToken`, `refreshToken`, `password`, duk wani abu da ya dace da `*token`/`*secret`/`*apikey`, da sauransu) ana maimaita su akai-akai zuwa `"[redacted]"` kafin a rubuta jere.

Layukan `api_key.auth.touch` suna yin rikodin metadata na maɓalli na API mai nasara da ganowa (GET/HEAD) waɗanda ba su taɓa isa wurin rajistar buƙatun ba: wanne maɓalli, lokacin, da hanyar da aka saba, aka haɗa kuma an rufe shi a layuka 1,000. Maɓallai masu `noLog` da maɓallin muhalli an tsallake su. Ana ƙara adireshin IP na mai kira da wakilin mai amfani kawai lokacin da alamar fasalin `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` ke kunne (kashe ta tsohuwa).

### kiran kayan aikin MCP (`mcp_tool_audit`)

Kowane kiran kayan aikin MCP yana rubuta jere ta hanyar `open-sse/mcp-server/audit.ts`. Tsarin tsari (daga `src/lib/db/migrations/002_mcp_a2a_tables.sql`):

| Rukunin          | Bayanan kula                               |
| ---------------- | ------------------------------------------ |
| `id`             | autoincrement                              |
| `tool_name`      | mai gano kayan aiki MCP                    |
| `input_hash`     | sha256 na shigarwa (ba a adana kayan aiki) |
| `output_summary` | gajere, taƙaitaccen taƙaitaccen bayani     |
| `duration_ms`    | lokacin bango                              |
| `api_key_id`     | mai kira (babu)                            |
| `success`        | `1` / `0`                                  |
| `error_code`     | lambar kuskure ta ƙarshe akan gazawa       |
| `created_at`     | ISO timestamp                              |

### Buƙatun buƙatun / amfani

Waɗannan na'urorin na'urorin sadarwa ne na aiki (ba cikakken bincike na gudanarwa ba) amma suna raba bututun riƙewa iri ɗaya:

- `usage_history` — ga kowane buƙatun juzu'in amfani
- `call_logs` — cikakken log ɗin buƙatun kowane lokaci (batun jeri, duba ƙasa)
- `proxy_logs` — wakili na zirga-zirgar zirga-zirga (batun jeri)
- `request_detail_logs` — legacy cikakken rajistan buƙatun (har yanzu an datse idan akwai)

## Tsarin Ma’ajiya

Ana ƙirƙirar `audit_log` ne kawai lokacin da ake buƙata ta hanyar `ensureAuditLogSchema()` a farkon amfani:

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

Ana ƙirƙirar fihirisa a kan `timestamp`, `action`, `actor`, `resource_type`,
`status`, da `request_id`. Ana ƙara ginshiƙan da suka ɓace a tsofaffin DB ta
hanyar `ALTER TABLE` idan an buƙata.

## Riƙe & Tsaftacewa

Abubuwan sarrafa mahalli don riƙe log da iyakoki sune:

| Env var                     | Default  | Ya shafi                                         |
| --------------------------- | -------- | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`      | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`      | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000` | Gyaran hular jere don `call_logs`                |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000` | Gyaran hular jere don `proxy_logs`               |

Farawa da tsaftataccen tarihin amfani-tsaftacewa duka biyu suna amfani da `retention.usageHistory`, an tsawaita kamar yadda ake buƙata don rufe tagogi masu iyakacin amfani. Idan izinin farawa ba zai iya karanta waccan manufar ba, ta tsallake shafe tarihin amfani.

`cleanupExpiredLogs()` tana gudanar da izinin riƙewa. An tsara shi bayan farawa uwar garken daga `src/instrumentation-node.ts` ba tare da an jira shi ba, don haka farawa baya jira babban bayanan bayanan `usage_history` da ya ƙare da za a naɗe shi kuma a goge shi. Fas ɗin yana gudana a bangon rana UTC ɗaya a kowace sanarwa kuma yana haifarwa tsakanin kwanaki (juyawa da sharewa ta kowace rana har yanzu ana aiwatar da aiki tare akan SQLite), kuma tsarin riƙewar da aka tsara yana jeri a bayansa maimakon haɗuwa. Kowane gudu yana yin rajistar taron duba `compliance.cleanup` tare da ƙididdigar share kowane tebur, kuma izinin amfani da tarihin amfani yana rubuta layin ci gaba ɗaya a kowace rana da aka goge. An daidaita gyaran log ɗin wakili (`BATCH_SIZE = 5000`) don guje wa dogon makullai. Layukan `call_logs` da suka ƙare a kan iyakar `call_logs` ana share su 500 a lokaci guda. Fas ɗin yana haifar da madauki na taron bayan kowane ɗayan waɗannan batches, don haka ana ba da buƙatun tsakanin.

Tsaftace tarihin buƙatun hannu ya bambanta da riƙewa. Shafin rajistan ayyukan yana kiran `POST /api/settings/purge-request-history`, wanda ke share `call_logs`, gadon `request_detail_logs`, da kayan aikin buƙatun gida a ƙarƙashin `${DATA_DIR}/call_logs/`.

An bayyana abubuwan da suka dace a cikin `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`).

## `noLog` Fita (kowace maɓalli API )

Za a iya tuta maɓallan API don haka ba a shigar da zirga-zirgar kiran su na ƙasa ba. Tuta tana zaune akan teburin `api_keys` (`no_log INTEGER DEFAULT 0`) kuma ana misalta shi cikin saiti na cikin ƙwaƙwalwar ajiya don duban hanya mai zafi.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

Mataimaka (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — jujjuya shigarwar cikin ƙwaƙwalwar ajiya
- `isNoLog(apiKeyId)` — aka duba akan hanyar neman; ya koma karatu na 30s daga `api_keys.no_log`
- `NO_LOG_API_KEY_IDS` (env, waƙafi-rabu) — an riga an ɗora shi cikin saitin in-memory akan taya; mai amfani lokacin da ba za ku iya kunna ginshiƙi kai tsaye ba

Abubuwan dubawa na gudanarwa (shigarwa, canje-canjen mai bada, kiran kayan aikin MCP, da sauransu) sune** ba** abin da `noLog` — ya shafa kawai an daina shigar da zirga-zirga ta kowace-buƙata.

### Fitar da-buƙata (`x-omniroute-no-log`)

Abokin ciniki zai iya zaɓar buƙatun fayyace guda ɗaya daga dagewar biya ba tare da ƙirƙirar maɓalli na musamman ba. Aika `x-omniroute-no-log: true` akan buƙatun (`1` da `yes` suma an karɓi su, harka-marasa hankali). Ya shafi kowane hanyar taɗi-iyali da ke bi ta mai sarrafa taɗi: Ƙarshen Taɗi, Amsoshi, Saƙonni, Kammalawa da kuma hanyar da ta dace da Gemini. Har yanzu ana rubuta layin kiran kira tare da tambarin lokaci, samfurinsa, mai bayarwa, matsayi, tsawon lokaci da ƙididdiga, amma `request_body`, `response_body`, taƙaitaccen bayani da bututun kayan tarihi ba a cire su ba.

Kan kai shine ORed tare da maɓallin maɓalli: maɓalli na no-log ba ya tsaya ba tare da la'akari da taken ba, kuma babban kan ba zai iya sake kunna shiga don maɓallin no-log ba. Ana cire taken kafin a tura buƙatar zuwa sama.

Wannan taken yana yi** ba** musaki cirewar žwažwalwar ajiya ko ma'ajin ma'anar fassarar. Aika `x-omniroute-no-memory: true` da `x-omniroute-no-cache: true` tare da shi lokacin da buƙatun ba dole ba ne ya ci gaba da yin abun ciki a cikin waɗancan tsarin.

## REST API

| Ƙarshen Ƙarshe              | Hanya | Bayani                                                      | Gaskiya    |
| --------------------------- | ----- | ----------------------------------------------------------- | ---------- |
| `/api/compliance/audit-log` | `GET` | Abubuwan shigar da admin wanda aka buɗe tare da masu tacewa | gudanarwa  |
| `/api/mcp/audit`            | `GET` | Abubuwan shigar da kayan aikin bincike MCP                  | (bude-sse) |
| `/api/mcp/audit/stats`      | `GET` | Haɗaɗɗen ƙididdiga na duba MCP                              | (bude-sse) |

Babu ƙarshen fitarwar CSV da aka aika a yau — fitarwa daga dashboard ko bincika bayanan SQLite kai tsaye.

### Tambayar `/api/compliance/audit-log`

Matsalolin tambaya masu goyan baya (duk na zaɓi, duk suna amfani da matching `LIKE %value%` don tace rubutu):

- `action`, `actor`, `target`, `resourceType` (ko `resource_type`), `status`, `requestId` (ko `request_id`)
- `from` / `since`, `to` / `until` — ISO timestamps, ko kwanan wata kaɗai (`YYYY-MM-DD`). Kwanan wata ita kaɗai tana farawa ne da tsakar dare UTC a cikin `from` / `since` kuma ta haɗa da dukan yini, a cikin UTC, a cikin `to` / `until`
- `limit` (default `50`, min `1`, max `500`)
- `offset` (default `0`, max `10_000`)

Amsar ita ce tsararrun JSON. Ana dawo da metadata na fage a cikin masu kai: `x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## Dashboard

Dashboard yana nuna bayanan bincike a **`/dashboard/audit`**
(`src/app/(dashboard)/dashboard/audit/page.tsx`). Shafin yana da tabs biyu:

- **Bin ƙa'ida** (`ComplianceTab.tsx`) — abubuwan binciken gudanarwa daga
  `/api/compliance/audit-log`. Yana tacewa ta nau'in abu, tsanani (bayani / gargaɗi
  / mai tsanani, waɗanda aka samo daga action + status), da zangon kwanan wata. Ana
  lissafa tsanani a ɓangaren client daga rubutun action/status.
- **MCP** (`McpAuditTab.tsx`) — binciken kayan aikin MCP daga `/api/mcp/audit`, tare da
  matatu bisa sunan kayan aiki da nasara/rashin nasara.

Dukkan tabs ɗin suna rarraba shafuka da girman shafi na `50` (bin ƙa'ida) da `25` (MCP).

## Mataimakan Bayanan Shaidar Provider

`src/lib/compliance/providerAudit.ts` yana samar da mataimakan tsara bayanai da hanyoyin
gudanar da provider ke amfani da su lokacin da suke fitar da abubuwan bayanan shaida:

- `summarizeProviderConnectionForAudit(connection)` — yana cire `apiKey`,
  `accessToken`, `refreshToken`, `idToken`, da
  `providerSpecificData.consoleApiKey` kafin a rubuta hoton yanayin haɗin zuwa
  `details`.
- `getProviderAuditTarget(connection)` — yana haɗa tsayayyen
  rubutun `"<provider>:<name|id>"` don filin `target`.
- `extractProviderWarnings(...payloads)` — yana bincika amsoshin provider don
  gargaɗin manufofi/aminci (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) kuma yana
  fito da har zuwa sakamako 5, kowanne an taƙaita shi zuwa haruffa 400.

## Kyawawan Dabaru

- Yi wa API keys da ke sarrafa PII (na shari'a, na lafiya, da sauransu) alama da `noLog: true`.
- Daidaita `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS` don biyan
  manufofin riƙe bayananku. Tsoffin kwanaki 7 zaɓi ne mai taka-tsantsan.
- Fitar da teburin bincike zuwa wajen dandali (`sqlite3 dump`) bisa duk wani jadawali
  da shirin bin ƙa'idarku ke buƙata — babu tsarin adanawa na ciki.
- Bibiyi ƙididdigar `auth.login.failed` da `auth.login.locked` don gano
  hare-haren gwada kalmomin sirri da ƙarfi.
- Lokacin ƙara sabbin endpoints na gudanarwa, kira `logAuditEvent({ ... })` tare da tsayayyen
  rubutun action na `domain.verb.outcome`, sannan a tura mahallin request ta
  `getAuditRequestContext(request)` domin a kama IP da `requestId`
  ta atomatik.

## Duba Kuma

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — ɓoye PII, shigar da umarnin cutarwa
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — kundin kayan aikin MCP da iyakokin amfani
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — cikakken bayani kan env var
- Tushe: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`

# Compliance & Audit (Gaeilge)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **Foinse na fírinne:** `src/lib/compliance/`, `src/app/api/compliance/`

Déanann OmniRoute taifead ar ghníomhartha riaracháin, imeachtaí fíordheimhnithe, athruithe ar shaolré creidiúnaithe an tsoláthraí, agus agairt uirlisí MCP chuig táblaí iniúchta le tacaíocht SQLite. Clúdaíonn an leathanach seo cad a logáiltear, cá bhfuil sé ina chónaí, cé chomh fada agus a choinnítear é, conas is féidir le heochracha API rogha an diúltaithe, agus conas na sonraí a fhiosrú.

Maireann an cur i bhfeidhm i `src/lib/compliance/index.ts` (T-43 — "Rialuithe Comhlíonta") agus `src/lib/compliance/providerAudit.ts`. Ní scríobhann an t-iniúchadh ná caith riamh: má theipeann ar bith déantar an glao a shlogadh go ciúin mar sin ní féidir le logáil iniúchta an príomhshreabhadh iarratais a bhriseadh.

## Rudaí a Thagann Logáilte

### Imeachtaí iniúchta riaracháin (`audit_log`)

Táirgeann gach glao chuig `logAuditEvent({ action, actor, target, details, ... })` sraith amháin. Leanann teaghráin ghníomhaíochta patrún `domain.verb` (nó `domain.verb.outcome`). I measc na gcineálacha gníomhaíochta in-crann deimhnithe tá:

| Gníomh                               | Foinse                                                              |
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

Gabhann gach iontráil `action`, `actor` (réamhshocraithe go `"system"`), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id`, agus `timestamp`. Athraítear eochracha íogaire (`apiKey`, `accessToken`, `refreshToken`, `password`, rud ar bith a mheaitseálann `*token`/`*secret`/`*apikey`, etc.) go `"[redacted]"` go hathchúrsach sula scríobhtar an tsraith.

Taifeadann sraitheanna `api_key.auth.touch` meiteashonraí API-eochair rathúla agus léitear fionnachtana (GET/HEAD) nach sroicheann loga an iarratais riamh: cén eochair, cathain, agus an cosán normalaithe, a chomhdhlúthaigh agus a cuireadh teorainn le 1,000 sraith. Déantar eochracha le `noLog` agus an eochair timpeallachta a scipeáil. Ní chuirtear seoladh IP agus gníomhaire úsáideora an ghlaoiteora leis ach amháin nuair a bhíonn bratach na gné `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` ar siúl (mídhleathach de réir réamhshocraithe).

### glaonna uirlis MCP (`mcp_tool_audit`)

Scríobhann gach agairt uirlis MCP as a chéile trí `open-sse/mcp-server/audit.ts`. Scéimre (ó `src/lib/db/migrations/002_mcp_a2a_tables.sql`):

| Colún            | Nótaí                                      |
| ---------------- | ------------------------------------------ |
| `id`             | uath-incrimint                             |
| `tool_name`      | Aitheantóir uirlisí MCP                    |
| `input_hash`     | sha256 ionchur (níl aon pálasta stóráilte) |
| `output_summary` | achoimre ghearr, teasctha                  |
| `duration_ms`    | am balla                                   |
| `api_key_id`     | glaoiteoir (neamhnithe)                    |
| `success`        | `1` / `0`                                  |
| `error_code`     | cód earráide teirminéil ar theip           |
| `created_at`     | stampa ama ISO                             |

### Logaí iarratais / úsáide

Teiliméadracht oibriúcháin is ea iad seo (ní hiniúchadh riaracháin go docht iad) ach tá an phíblíne choinneála chéanna acu:

- `usage_history` — rolladh suas úsáide in aghaidh an iarratais
- `call_logs` — logchomhad iomlán in aghaidh an iarratais (faoi réir caipín rónna, féach thíos)
- Loga tráchta seachfhreastalaí `proxy_logs` — (faoi réir caipín rónna)
- loga iarratais mhionsonraithe oidhreacht `request_detail_logs` — (fós bearrtha má tá sé ann)

## Scéim Stórála

Cruthaíonn `ensureAuditLogSchema()` `audit_log` go leisciúil nuair a úsáidtear den chéad uair é:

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

Cruthaítear innéacsanna ar `timestamp`, `action`, `actor`, `resource_type`,
`status`, agus `request_id`. Cuirtear colúin atá in easnamh i mbunachair sonraí oidhreachta leis trí
`ALTER TABLE` de réir mar is gá.

## Coinneáil & Glanta

Is iad na rialuithe comhshaoil maidir le coinneáil logaí agus teorainneacha rónna:

| Env var                     | Réamhshocrú | Baineann le                                      |
| --------------------------- | ----------- | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`         | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`         | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000`    | Bearradh caipín ró le haghaidh `call_logs`       |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000`    | Bearradh caipín ró le haghaidh `proxy_logs`      |

Úsáideann tosaithe agus glantacháin staire úsáide sceidealta `retention.usageHistory`, a shíneadh de réir mar is gá chun fuinneoga gníomhacha teorainn úsáide a chlúdach. Murar féidir leis an bpas tosaithe an polasaí sin a léamh, ní dhéantar scriosadh stair úsáide.

ritheann `cleanupExpiredLogs()` an pas coinneála. Tá sé sceidealta tar éis tosaithe an fhreastalaí ó `src/instrumentation-node.ts` gan a bheith ag fanacht, mar sin ní fhanann am tosaithe le riaráiste mór `usage_history` atá imithe in éag a rolladh suas agus a scriosadh. Ritheann an pas sa chúlra lá amháin UTC in aghaidh an ráitis agus táirgeacht idir laethanta (rolladh gach lá agus scriosadh fós a fhorghníomhú go sioncronach ar SQLite), agus an pas coinneála sceidealta serializes taobh thiar de in ionad forluí. Logálann gach rith imeacht iniúchta `compliance.cleanup` leis na háirimh scriosta in aghaidh an tábla, agus logálann an pas stair úsáide líne dul chun cinn amháin in aghaidh an lae scriosta. Déantar bearradh loga seachfhreastalaí a bhaisceadh (`BATCH_SIZE = 5000`) chun glais fada-scríbhneoireachta a sheachaint. Scriostar sraitheanna `call_logs` atá imithe in éag agus sraitheanna thar an gcaipín `call_logs` 500 ag an am. Tagann an pas chuig lúb an imeachta tar éis gach ceann de na baisceanna seo, mar sin déantar iarratais a sheirbheáil idir an dá linn.

Tá glantachán láimhe iarratais-staire ar leith ó choinneáil. Glaonn an leathanach Logchomhaid Iarratas `POST /api/settings/purge-request-history`, a scriosann `call_logs`, oidhreacht `request_detail_logs`, agus déantáin iarratais áitiúla faoi `${DATA_DIR}/call_logs/`.

Sainmhínítear réamhshocruithe in `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`).

## `noLog` Opt-Out (in aghaidh an eochair API )

Is féidir eochracha API a chur in iúl ionas nach mbeidh a dtrácht glaonna iartheachtacha logáilte isteach. Tá an bhratach ina chónaí ar an mbord `api_keys` (`no_log INTEGER DEFAULT 0`) agus tá sé léirithe i sraith cuimhneacháin le haghaidh cuardaigh te cosáin.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

Cúntóirí (`src/lib/compliance/index.ts`) :

- `setNoLog(apiKeyId, true|false)` — scoránaigh an iontráil i gcuimhne
- `isNoLog(apiKeyId)` — sheiceáil ar chonair an iarratais; ag titim siar go dtí léamh 30 s i dtaisce ó `api_keys.no_log`
- `NO_LOG_API_KEY_IDS` (env, camóg-scartha) — réamhluchtaithe isteach sa tacar cuimhneacháin ar tosaithe; úsáideach nuair nach féidir leat an colún a scor go díreach

Tá imeachtaí iniúchta riaracháin (logáil isteach, athruithe soláthraithe, glaonna uirlisí MCP, etc.).** nach bhfuil** a bhfuil tionchar ag `noLog` — uirthi ní dhiúltaítear ach logáil tráchta in aghaidh an iarratais.

### Rogha an diúltaithe de réir iarratais (`x-omniroute-no-log`)

Is féidir le cliant iarratas tátal amháin a roghnú as marthanacht pálasta gan eochair tiomnaithe a chruthú. Seol `x-omniroute-no-log: true` ar an iarratas (glactar le `1` agus `yes` freisin, cás-neamhíogair). Baineann sé le gach bealach comhrá-teaghlaigh a ritheann tríd an láimhseálaí comhrá: Críochnú Comhrá, Freagraí, Teachtaireachtaí, Críochnaithe agus an cosán Comhoiriúnach le Gemini. Tá an tsraith glao-logála fós scríofa lena stampa ama, samhail, soláthraí, stádas, fad agus comhaireamh comharthaí, ach fágtar ar lár `request_body`, `response_body`, achoimrí iarratais agus déantáin píblíne.

Is é ORed an ceanntásc agus an bhratach eochrach: fanann eochair gan loga gan logáil beag beann ar an gceanntásc, agus ní féidir leis an gceanntásc logáil isteach d'eochair gan logáil a athchumasú. Baintear an ceanntásc sula gcuirtear an t-iarratas ar aghaidh in aghaidh an tsrutha.

Déanann an ceanntásc seo** nach bhfuil** díchumasaigh eastóscadh Cuimhne nó an taisce shéimeantach. Seol `x-omniroute-no-memory: true` agus `x-omniroute-no-cache: true` taobh leis nuair nach féidir leis an iarratas leanúint ar aghaidh le hábhar sna fochórais sin ach an oiread.

## REST API

| Críochphointe               | Modh  | Cur síos                                              | Údar          |
| --------------------------- | ----- | ----------------------------------------------------- | ------------- |
| `/api/compliance/audit-log` | `GET` | Iontrálacha iniúchta leathanach uimhrithe le scagairí | bainistíochta |
| `/api/mcp/audit`            | `GET` | Iontrálacha iniúchta uirlis MCP uimhrithe             | (oscailte)    |
| `/api/mcp/audit/stats`      | `GET` | Staitisticí iniúchta comhiomlánaithe MCP              | (oscailte)    |

Ní sheoltar críochphointe onnmhairithe CSV ar bith inniu, onnmhairítear — ón deais nó cuir ceist ar bhunachar sonraí an SQLite go díreach.

### Ag ceistiú `/api/compliance/audit-log`

Paraiméid iarratais a dtacaítear leo (roghnaigh iad go léir, úsáideann siad go léir meaitseáil `LIKE %value%` le haghaidh scagairí téacs):

- `action`, `actor`, `target`, `resourceType` (nó `resource_type`), `status`, `requestId` (nó `request_id`)
- `from` / `since`, `to` / `until` — ISO stampaí ama, nó dáta amháin (`YYYY-MM-DD`). Tosaíonn dáta amháin ag meán oíche UTC i `from` / `since` agus folaíonn sé an lá iomlán sin, i UTC, i `to` / `until`
- `limit` (réamhshocraithe `50`, min `1`, `500` max )
- `offset` ( `0` réamhshocraithe , `10_000` uasta )

Is é an freagra ná eagar JSON. Cuirtear meiteashonraí uimhriúcháin ar ais i gceannteidil: `x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## Deais

Cuireann an deais sonraí iniúchta ar fáil ag **`/dashboard/audit`**
(`src/app/(dashboard)/dashboard/audit/page.tsx`). Tá dhá chluaisín ar an leathanach:

- **Comhlíonadh** (`ComplianceTab.tsx`) — teagmhais iniúchta riaracháin ó
  `/api/compliance/audit-log`. Scagtar de réir chineál an teagmhais, déine (faisnéis / rabhadh
  / criticiúil, díorthaithe ó ghníomh + stádas), agus raon dátaí. Ríomhtar an déine
  ar thaobh an chliaint ó na teaghráin ghnímh/stádais.
- **MCP** (`McpAuditTab.tsx`) — iniúchadh uirlisí MCP ó `/api/mcp/audit`, le
  scagairí de réir ainm na huirlise agus ratha/teipe.

Úsáideann an dá chluaisín uimhriú leathanach le méideanna leathanaigh de `50` (comhlíonadh) agus `25` (MCP).

## Feidhmeanna Cúnta do Dhintiúir Soláthraithe

Soláthraíonn `src/lib/compliance/providerAudit.ts` feidhmeanna cúnta múnlaithe a úsáideann na
bealaí bainistíochta soláthraithe nuair a astaíonn siad teagmhais dintiúr:

- `summarizeProviderConnectionForAudit(connection)` — baintear `apiKey`,
  `accessToken`, `refreshToken`, `idToken`, agus
  `providerSpecificData.consoleApiKey` sula scríobhtar pictiúr reatha an naisc chuig
  `details`.
- `getProviderAuditTarget(connection)` — cumtar teaghrán cobhsaí
  `"<provider>:<name|id>"` don réimse `target`.
- `extractProviderWarnings(...payloads)` — déantar freagraí soláthraithe a scanadh le haghaidh
  rabhaidh bheartais/sábháilteachta (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) agus
  cuirtear suas le 5 thoradh ar fáil, agus gach ceann díobh teasctha go 400 carachtar.

## Dea-Chleachtais

- Marcáil eochracha API a láimhseálann PII (dlíthiúil, leighis, etc.) le `noLog: true`.
- Tiúináil `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS` chun do
  bheartas coinneála a chomhlíonadh. Tá na réamhshocruithe 7 lá coimeádach.
- Easpórtáil an tábla iniúchta den ardán (`sqlite3 dump`) de réir cibé sceidil
  a éilíonn do chlár comhlíonta — níl aon chartlannú ionsuite ann.
- Rianaigh comhairimh `auth.login.failed` agus `auth.login.locked` chun
  ionsaithe brúidiúla a bhrath.
- Agus críochphointí nua riaracháin á gcur leis, glaoigh ar `logAuditEvent({ ... })` le teaghrán gnímh cobhsaí
  `domain.verb.outcome` agus cuir comhthéacs na hiarrata ar aghaidh trí
  `getAuditRequestContext(request)` ionas go ngabhfar an seoladh IP agus `requestId`
  go huathoibríoch.

## Féach Freisin

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — folú PII, instealladh leid
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — catalóg uirlisí MCP agus scóipeanna
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — tagairt iomlán d'athróga timpeallachta
- Foinse: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`

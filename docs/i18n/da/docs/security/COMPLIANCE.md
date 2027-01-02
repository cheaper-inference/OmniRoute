# Compliance & Audit (Dansk)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **Sandhedens kilde:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute registrerer administrative handlinger, godkendelseshændelser, ændringer i livscyklus for udbyderens legitimationsoplysninger og MCP værktøjsankaldelser til SQLite-understøttede revisionstabeller. Denne side dækker, hvad der bliver logget, hvor det bor, hvor længe det opbevares, hvordan API nøgler kan fravælges, og hvordan man forespørger dataene.

Implementeringen lever i `src/lib/compliance/index.ts` (T-43 — "Compliance Controls") og `src/lib/compliance/providerAudit.ts`. Audit skriver aldrig kaste: ved enhver fejl sluges opkaldet lydløst, så revisionslogning ikke kan bryde hovedanmodningsstrømmen.

## Hvad bliver logget

### Administrative revisionsbegivenheder (`audit_log`)

Hvert opkald til `logAuditEvent({ action, actor, target, details, ... })` producerer én række. Handlingsstrenge følger et `domain.verb` (eller `domain.verb.outcome`) mønster. Bekræftede handlingstyper i træet omfatter:

| Handling                             | Kilde                                                               |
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

Hver post fanger `action`, `actor` (standard til `"system"`), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id` og `timestamp`. Følsomme taster (`apiKey`, `accessToken`, `refreshToken`, `password`, alt der matcher `*token`/`*secret`/`*apikey` osv.) redigeres rekursivt til `"[redacted]"` før rækken skrives.

`api_key.auth.touch` rækker registrerer vellykkede API-nøgle-metadata og opdagelseslæsninger (GET/HEAD), der aldrig når anmodningsloggen: hvilken nøgle, hvornår og den normaliserede sti, smeltede sammen og begrænsede til 1.000 rækker. Taster med `noLog` og miljønøglen springes over. Opkalderens IP adresse og brugeragent tilføjes kun, når `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED`-funktionsflaget er slået til (deaktiveret som standard).

### MCP-værktøjskald (`mcp_tool_audit`)

Hver MCP-værktøjsindkaldelse skriver en række gennem `open-sse/mcp-server/audit.ts`. Skema (fra `src/lib/db/migrations/002_mcp_a2a_tables.sql`):

| Kolonne          | Noter                                    |
| ---------------- | ---------------------------------------- |
| `id`             | autoincrement                            |
| `tool_name`      | MCP værktøjs-id                          |
| `input_hash`     | sha256 af input (ingen nyttelast lagret) |
| `output_summary` | kort, afkortet resumé                    |
| `duration_ms`    | væg tid                                  |
| `api_key_id`     | opkalder (kan nullstilles)               |
| `success`        | `1` / `0`                                |
| `error_code`     | terminal fejlkode ved fejl               |
| `created_at`     | ISO tidsstempel                          |

### Anmodnings-/brugslogs

Disse er operationel telemetri (ikke strengt admin revision), men deler den samme opbevaringspipeline:

- `usage_history` — per-anmodning brug roll-up
- `call_logs` — fuld log pr. anmodning (med forbehold for rækkegrænse, se nedenfor)
- `proxy_logs` — proxy trafiklog (med forbehold for rækkegrænse)
- `request_detail_logs` — legacy detaljeret anmodningslog (stadig beskåret, hvis den findes)

## Lagringsskema

`audit_log` oprettes efter behov af `ensureAuditLogSchema()` ved første brug:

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

Der oprettes indekser på `timestamp`, `action`, `actor`, `resource_type`,
`status` og `request_id`. Manglende kolonner i ældre databaser tilføjes efter
behov via `ALTER TABLE`.

## Fastholdelse og oprydning

Miljøkontrollerne for logretention og rækkegrænser er:

| Env var                     | Misligholdelse | Gælder for                                       |
| --------------------------- | -------------- | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`            | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`            | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000`       | Row-cap trim til `call_logs`                     |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000`       | Row-cap trim til `proxy_logs`                    |

Opstart og planlagt oprydning af brugshistorik bruger begge `retention.usageHistory`, udvidet efter behov for at dække aktive brugsbegrænsningsvinduer. Hvis startpasset ikke kan læse denne politik, springer det sletning af brugshistorik over.

`cleanupExpiredLogs()` kører tilbageholdelsespasset. Det er planlagt efter serverstart fra `src/instrumentation-node.ts` uden at blive afventet, så opstart venter ikke på, at en stor udløbet `usage_history` backlog bliver rullet op og slettet. Passet kører i baggrunden en UTC dag pr. erklæring og giver mellem dage (hver dags opsamling og sletning udføres stadig synkront på SQLite), og det planlagte tilbageholdelseskort serialiseres bag det i stedet for at overlappe. Hver kørsel logger en `compliance.cleanup` revisionsbegivenhed med antallet af sletninger pr. tabel, og brugshistorikpasset logger én fremskridtslinje pr. slettet dag. Trimning af proxy-log er batchet (`BATCH_SIZE = 5000`) for at undgå lange skrivelåse. Udløbne `call_logs` rækker og rækker over `call_logs` cap slettes 500 ad gangen. Passet giver efter for begivenhedsløkken efter hver af disse batches, så anmodninger serveres ind imellem.

Manuel oprydning i anmodningshistorik er adskilt fra opbevaring. Siden Request Logs kalder `POST /api/settings/purge-request-history`, som sletter `call_logs`, legacy `request_detail_logs` og lokale anmodningsartefakter under `${DATA_DIR}/call_logs/`.

Standarder er defineret i `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`).

## `noLog` Opt-Out (pr. API nøgle)

API nøgler kan markeres, så deres downstream-opkaldstrafik ikke logges. Flaget lever på `api_keys` bordet (`no_log INTEGER DEFAULT 0`) og spejles i et sæt i hukommelsen til hot-path-opslag.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

Hjælpere (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — skifter indgangen i hukommelsen
- `isNoLog(apiKeyId)` — kontrolleret på anmodningsstien; falder tilbage til en 30 s cached læsning fra `api_keys.no_log`
- `NO_LOG_API_KEY_IDS` (env, kommasepareret) — forudindlæst i hukommelsessættet ved opstart; nyttig, når du ikke kan skifte kolonnen direkte

Administrative revisionsbegivenheder (login, udbyderændringer, MCP værktøjsopkald osv.) er** ikke** påvirket af `noLog` — kun pr-anmodning trafiklogning er fravalgt.

### Fravalg pr. anmodning (`x-omniroute-no-log`)

En klient kan fravælge en enkelt inferensanmodning fra payload persistens uden at oprette en dedikeret nøgle. Send `x-omniroute-no-log: true` på anmodningen (`1` og `yes` accepteres også, der skelnes mellem store og små bogstaver). Det gælder for alle chatfamilieruter, der løber gennem chatbehandleren: Chatafslutninger, svar, meddelelser, fuldførelser og den Gemini-kompatible sti. Call-log-rækken er stadig skrevet med dens tidsstempel, model, udbyder, status, varighed og token-antal, men `request_body`, `response_body`, anmodningsresuméer og pipeline-artefakter er udeladt.

Headeren er ORed med nøgleflaget: en no-log nøgle forbliver no-log uanset headeren, og headeren kan ikke genaktivere logning for en no-log nøgle. Overskriften fjernes, før anmodningen videresendes opstrøms.

Det gør denne overskrift** ikke** deaktiver hukommelsesudtrækning eller den semantiske cache. Send `x-omniroute-no-memory: true` og `x-omniroute-no-cache: true` ved siden af, når anmodningen heller ikke må fortsætte med indhold i disse undersystemer.

## REST API

| Slutpunkt                   | Metode | Beskrivelse                                          | Auth       |
| --------------------------- | ------ | ---------------------------------------------------- | ---------- |
| `/api/compliance/audit-log` | `GET`  | Sideinddelte administratorrevisionsposter med filtre | ledelse    |
| `/api/mcp/audit`            | `GET`  | Paginerede MCP-værktøjsrevisionsposter               | (åben-sse) |
| `/api/mcp/audit/stats`      | `GET`  | Aggregerede MCP-revisionsstatistikker                | (åben-sse) |

Intet CSV eksportslutpunkt sendes i dag — eksport fra dashboardet eller forespørg SQLite databasen direkte.

### Forespørger `/api/compliance/audit-log`

Understøttede forespørgselsparametre (alle valgfri, alle bruger `LIKE %value%` matching til tekstfiltre):

- `action`, `actor`, `target`, `resourceType` (eller `resource_type`), `status`, `requestId` (eller `request_id`)
- `from` / `since`, `to` / `until` — ISO tidsstempler eller en dato alene (`YYYY-MM-DD`). En date alene starter ved midnat UTC i `from` / `since` og inkluderer hele dagen, i UTC, i `to` / `until`
- `limit` (standard `50`, min `1`, max `500`)
- `offset` (standard `0`, max `10_000`)

Svaret er et JSON array. Pagineringsmetadata returneres i overskrifter: `x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## Dashboard

Dashboardet viser revisionsdata på **`/dashboard/audit`**
(`src/app/(dashboard)/dashboard/audit/page.tsx`). Siden har to faner:

- **Overholdelse** (`ComplianceTab.tsx`) — administratorrevisionshændelser fra
  `/api/compliance/audit-log`. Filtrerer efter hændelsestype, alvorlighedsgrad (information / advarsel
  / kritisk, afledt af handling + status) og datointerval. Alvorlighedsgraden
  beregnes på klientsiden ud fra handlings-/statusstrengene.
- **MCP** (`McpAuditTab.tsx`) — MCP-værktøjsrevision fra `/api/mcp/audit` med
  filtre efter værktøjsnavn og gennemført/mislykket.

Begge faner bruger sideinddeling med sidestørrelser på henholdsvis `50` (overholdelse) og `25` (MCP).

## Hjælpefunktioner til udbyderlegitimationsoplysninger

`src/lib/compliance/providerAudit.ts` indeholder formateringshjælpefunktioner, som bruges af
ruterne til udbyderadministration, når de udsender legitimationshændelser:

- `summarizeProviderConnectionForAudit(connection)` — fjerner `apiKey`,
  `accessToken`, `refreshToken`, `idToken` og
  `providerSpecificData.consoleApiKey`, før forbindelsens snapshot
  skrives til `details`.
- `getProviderAuditTarget(connection)` — sammensætter en stabil
  `"<provider>:<name|id>"`-streng til feltet `target`.
- `extractProviderWarnings(...payloads)` — scanner udbydersvar for
  politik-/sikkerhedsadvarsler (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) og
  returnerer op til 5 fund, som hver afkortes til 400 tegn.

## Bedste praksis

- Markér API-nøgler, der håndterer personhenførbare oplysninger (juridiske, medicinske osv.), med `noLog: true`.
- Tilpas `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS`, så de opfylder jeres
  opbevaringspolitik. Standardværdierne på 7 dage er konservative.
- Eksportér revisionstabellen væk fra platformen (`sqlite3 dump`) med det interval,
  som jeres complianceprogram kræver — der findes ingen indbygget arkivering.
- Overvåg antallet af `auth.login.failed` og `auth.login.locked` for at
  opdage brute force-angreb.
- Når du tilføjer nye administratorslutpunkter, skal du kalde `logAuditEvent({ ... })` med en stabil
  `domain.verb.outcome`-handlingsstreng og videregive anmodningskonteksten via
  `getAuditRequestContext(request)`, så IP-adressen og `requestId` registreres
  automatisk.

## Se også

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — maskering af personhenførbare oplysninger, promptinjektion
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — katalog over MCP-værktøjer og adgangsomfang
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — komplet reference til miljøvariabler
- Kilde: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`

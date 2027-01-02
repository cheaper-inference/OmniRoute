# Compliance & Audit (Svenska)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **Sanningens källa:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute registrerar administrativa åtgärder, autentiseringshändelser, förändringar av leverantörsuppgifternas livscykel och MCP verktygsanrop till SQLite-stödda granskningstabeller. Den här sidan täcker vad som loggas, var den bor, hur länge den behålls, hur API nycklar kan väljas bort och hur man frågar efter data.

Implementeringen lever i `src/lib/compliance/index.ts` (T-43 — "Compliance Controls") och `src/lib/compliance/providerAudit.ts`. Granskning skriver aldrig kasta: vid något fel sväljs samtalet tyst så granskningsloggning inte kan bryta huvudförfrågningsflödet.

## Vad loggas

### Administrativa revisionshändelser (`audit_log`)

Varje anrop till `logAuditEvent({ action, actor, target, details, ... })` ger en rad. Actionsträngar följer ett `domain.verb` (eller `domain.verb.outcome`) mönster. Bekräftade åtgärdstyper i trädet inkluderar:

| Handling                             | Källa                                                               |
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

Varje post fångar `action`, `actor` (standard till `"system"`), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id` och `timestamp`. Känsliga nycklar (`apiKey`, `accessToken`, `refreshToken`, `password`, allt som matchar `*token`/`*secret`/`*apikey`, etc.) redigeras rekursivt till `"[redacted]"` innan raden skrivs.

`api_key.auth.touch` rader registrerar framgångsrika API-nyckel-metadata och upptäcktsläsningar (GET/HEAD) som aldrig når förfrågningsloggen: vilken nyckel, när och den normaliserade sökvägen, sammansmält och begränsade till 1 000 rader. Nycklar med `noLog` och miljönyckeln hoppas över. Uppringarens IP adress och användaragent läggs endast till när `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED`-funktionsflaggan är på (av som standard).

### MCP verktygsanrop (`mcp_tool_audit`)

Varje MCP-verktygsanrop skriver en rad genom `open-sse/mcp-server/audit.ts`. Schema (från `src/lib/db/migrations/002_mcp_a2a_tables.sql`):

| Kolumn           | Anteckningar                              |
| ---------------- | ----------------------------------------- |
| `id`             | autoinkrement                             |
| `tool_name`      | MCP verktygsidentifierare                 |
| `input_hash`     | sha256 av ingång (ingen nyttolast lagrad) |
| `output_summary` | kort, trunkerad sammanfattning            |
| `duration_ms`    | väggtid                                   |
| `api_key_id`     | uppringare (nullbar)                      |
| `success`        | `1` / `0`                                 |
| `error_code`     | terminalfelkod vid fel                    |
| `created_at`     | ISO tidsstämpel                           |

### Begäran/användningsloggar

Dessa är operativ telemetri (inte strikt administratörsrevision) men delar samma retention pipeline:

- `usage_history` — per-begäran användning roll-up
- `call_logs` — fullständig logg per förfrågan (med förbehåll för row-cap, se nedan)
- `proxy_logs` — proxytrafiklogg (med förbehåll för row-cap)
- `request_detail_logs` — äldre detaljerad förfrågningslogg (fortfarande beskuren om den finns)

## Lagringsschema

`audit_log` skapas vid behov av `ensureAuditLogSchema()` vid första användningen:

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

Index skapas för `timestamp`, `action`, `actor`, `resource_type`,
`status` och `request_id`. Kolumner som saknas i äldre databaser läggs till via
`ALTER TABLE` vid behov.

## Retention & Rengöring

Miljökontrollerna för logglagring och radgränser är:

| Env var                     | Standard | Gäller                                           |
| --------------------------- | -------- | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`      | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`      | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000` | Row-cap trim för `call_logs`                     |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000` | Row-cap trim för `proxy_logs`                    |

Uppstart och schemalagd rensning av användningshistorik använder båda `retention.usageHistory`, utökad efter behov för att täcka aktiva användningsgränsfönster. Om startpasset inte kan läsa den policyn hoppar det över radering av användningshistorik.

`cleanupExpiredLogs()` kör retentionspasset. Det är schemalagt efter serverstart från `src/instrumentation-node.ts` utan att inväntas, så start väntar inte på att en stor förfallen `usage_history` backlog ska rullas upp och raderas. Passet körs i bakgrunden en UTC dag per uttalande och ger mellan dagar (varje dags sammanställning och borttagning körs fortfarande synkront på SQLite), och det schemalagda retentionspasset serialiseras bakom det istället för att överlappa. Varje körning loggar en `compliance.cleanup` revisionshändelse med antalet raderingar per tabell, och användningshistorikpasset loggar en förloppsrad per raderad dag. Trimning av proxylogg är batchad (`BATCH_SIZE = 5000`) för att undvika långa skrivlås. Utgångna `call_logs` rader och rader över `call_logs` locket raderas 500 åt gången. Passet ger efter för händelseslingan efter var och en av dessa batcher, så förfrågningar serveras däremellan.

Manuell rensning av förfrågningshistorik är separat från lagring. Sidan Request Logs anropar `POST /api/settings/purge-request-history`, vilket tar bort `call_logs`, äldre `request_detail_logs` och lokala begärande artefakter under `${DATA_DIR}/call_logs/`.

Standardinställningarna definieras i `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`).

## `noLog` Opt-Out (per API nyckel)

API nycklar kan flaggas så att deras nedströms samtalstrafik inte loggas. Flaggan lever på `api_keys` bordet (`no_log INTEGER DEFAULT 0`) och speglas i en minnesuppsättning för hot-path-uppslagningar.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

Hjälpare (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — växla mellan posten i minnet
- `isNoLog(apiKeyId)` — kontrolleras på begäran sökväg; faller tillbaka till en 30 s cachad läsning från `api_keys.no_log`
- `NO_LOG_API_KEY_IDS` (env, kommaseparerad) — förladdad i minnesuppsättningen vid uppstart; användbart när du inte kan växla mellan kolumnen direkt

Administrativa revisionshändelser (inloggning, leverantörsändringar, MCP verktygsanrop, etc.) är** inte** påverkas av `noLog` — endast trafikloggning per begäran är bortvald.

### Att välja bort per begäran (`x-omniroute-no-log`)

En klient kan välja bort en enda slutledningsbegäran från beständighet i nyttolasten utan att skapa en dedikerad nyckel. Skicka `x-omniroute-no-log: true` på begäran (`1` och `yes` accepteras också, skiftlägeskänsligt). Den gäller för varje chattfamiljsrutt som går genom chatthanteraren: Chattavslut, svar, meddelanden, slutföranden och den Gemini-kompatibla sökvägen. Call-log-raden skrivs fortfarande med dess tidsstämpel, modell, leverantör, status, varaktighet och antal token, men `request_body`, `response_body`, begäranssammanfattningar och pipeline-artefakter utelämnas.

Rubriken är ORed med nyckelflaggan: en no-log-nyckel förblir no-log oavsett rubrik, och rubriken kan inte återaktivera loggning för en no-log-nyckel. Rubriken tas bort innan begäran vidarebefordras uppströms.

Det gör den här rubriken** inte** inaktivera minnesextrahering eller den semantiska cachen. Skicka `x-omniroute-no-memory: true` och `x-omniroute-no-cache: true` bredvid den när begäran inte heller får kvarstå innehåll i dessa delsystem.

## REST API

| Slutpunkt                   | Metod | Beskrivning                                           | Auth        |
| --------------------------- | ----- | ----------------------------------------------------- | ----------- |
| `/api/compliance/audit-log` | `GET` | Paginerade administratörsgranskningsposter med filter | förvaltning |
| `/api/mcp/audit`            | `GET` | Paginerade MCP-verktygsgranskningsposter              | (öppen-sse) |
| `/api/mcp/audit/stats`      | `GET` | Aggregerad MCP-revisionsstatistik                     | (öppen-sse) |

Ingen CSV export slutpunkt skickas idag — export från instrumentpanelen eller fråga SQLite databasen direkt.

### Frågar `/api/compliance/audit-log`

Frågeparametrar som stöds (alla valfria, alla använder `LIKE %value%` matchning för textfilter):

- `action`, `actor`, `target`, `resourceType` (eller `resource_type`), `status`, `requestId` (eller `request_id`)
- `from` / `since`, `to` / `until` — ISO tidsstämplar eller enbart ett datum (`YYYY-MM-DD`). Enbart ett datum börjar vid midnatt UTC i `from` / `since` och inkluderar hela dagen, i UTC, i `to` / `until`
- `limit` (standard `50`, min `1`, max `500`)
- `offset` (standard `0`, max `10_000`)

Svaret är en JSON array. Pagineringsmetadata returneras i rubriker: `x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## Instrumentpanel

Instrumentpanelen visar granskningsdata på **`/dashboard/audit`**
(`src/app/(dashboard)/dashboard/audit/page.tsx`). Sidan har två flikar:

- **Efterlevnad** (`ComplianceTab.tsx`) – administrativa granskningshändelser från
  `/api/compliance/audit-log`. Filtrerar efter händelsetyp, allvarlighetsgrad (information / varning
  / kritisk, härledd från åtgärd + status) och datumintervall. Allvarlighetsgraden
  beräknas på klientsidan utifrån åtgärds-/statussträngarna.
- **MCP** (`McpAuditTab.tsx`) – granskning av MCP-verktyg från `/api/mcp/audit`, med
  filter efter verktygsnamn och lyckat/misslyckat resultat.

Båda flikarna använder sidindelning med sidstorlekarna `50` (efterlevnad) respektive `25` (MCP).

## Hjälpfunktioner för leverantörsuppgifter

`src/lib/compliance/providerAudit.ts` tillhandahåller formateringsfunktioner som används av
rutterna för leverantörshantering när de genererar händelser för autentiseringsuppgifter:

- `summarizeProviderConnectionForAudit(connection)` – tar bort `apiKey`,
  `accessToken`, `refreshToken`, `idToken` och
  `providerSpecificData.consoleApiKey` innan anslutningsögonblicksbilden
  skrivs till `details`.
- `getProviderAuditTarget(connection)` – skapar en stabil
  `"<provider>:<name|id>"`-sträng för fältet `target`.
- `extractProviderWarnings(...payloads)` – söker igenom leverantörssvar efter
  policy-/säkerhetsvarningar (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) och
  visar upp till 5 träffar, var och en avkortad till 400 tecken.

## Bästa praxis

- Markera API-nycklar som hanterar personligt identifierbar information (juridisk, medicinsk osv.) med `noLog: true`.
- Justera `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS` så att de uppfyller er
  lagringspolicy. Standardvärdena på 7 dagar är konservativa.
- Exportera granskningstabellen från plattformen (`sqlite3 dump`) med den frekvens
  som ert efterlevnadsprogram kräver – det finns ingen inbyggd arkivering.
- Övervaka antalet `auth.login.failed` och `auth.login.locked` för att
  upptäcka råstyrkeattacker.
- När ni lägger till nya administrativa slutpunkter ska ni anropa `logAuditEvent({ ... })` med en stabil
  åtgärdssträng i formatet `domain.verb.outcome` och skicka med begärandekontexten via
  `getAuditRequestContext(request)` så att IP-adress och `requestId` registreras
  automatiskt.

## Se även

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — maskering av personuppgifter, promptinjektion
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — katalog över MCP-verktyg och behörighetsomfång
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — fullständig referens för miljövariabler
- Källkod: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`

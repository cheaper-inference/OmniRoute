# Compliance & Audit (Norsk)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **Kilde til sannhet:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute registrerer administrative handlinger, autentiseringshendelser, endringer i leverandørlegitimasjonslivssyklusen og MCP verktøyanrop til SQLite-støttede revisjonstabeller. Denne siden dekker hva som blir logget, hvor den bor, hvor lenge den oppbevares, hvordan API nøkler kan velges bort, og hvordan du kan spørre etter dataene.

Implementeringen lever i `src/lib/compliance/index.ts` (T-43 — "Compliance Controls") og `src/lib/compliance/providerAudit.ts`. Revisjon skriver aldri kaste: ved enhver feil svelges samtalen stille slik at revisjonslogging ikke kan bryte hovedforespørselsflyten.

## Hva blir loggført

### Administrative revisjonshendelser (`audit_log`)

Hvert kall til `logAuditEvent({ action, actor, target, details, ... })` produserer én rad. Handlingsstrenger følger et `domain.verb` (eller `domain.verb.outcome`) mønster. Bekreftede handlingstyper i treet inkluderer:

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

Hver oppføring fanger opp `action`, `actor` (standard er `"system"`), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id` og `timestamp`. Sensitive taster (`apiKey`, `accessToken`, `refreshToken`, `password`, alt som samsvarer med `*token`/`*secret`/`*apikey`, etc.) blir rekursivt redigert til `"[redacted]"` før raden skrives.

`api_key.auth.touch` rader registrerer vellykkede API-nøkkel-metadata og oppdagelseslesinger (GET/HEAD) som aldri når forespørselsloggen: hvilken nøkkel, når og den normaliserte banen, smeltet sammen og begrenset seg til 1000 rader. Taster med `noLog` og miljønøkkelen hoppes over. Anroperens IP adresse og brukeragent legges bare til når `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` funksjonsflagget er på (av som standard).

### MCP tool calls (`mcp_tool_audit`)

Hvert MCP verktøyoppkalling skriver en rad gjennom `open-sse/mcp-server/audit.ts`. Skjema (fra `src/lib/db/migrations/002_mcp_a2a_tables.sql`):

| Søyle            | Notater                                  |
| ---------------- | ---------------------------------------- |
| `id`             | autoinkrement                            |
| `tool_name`      | MCP verktøyidentifikator                 |
| `input_hash`     | sha256 av input (ingen nyttelast lagret) |
| `output_summary` | kort, avkortet sammendrag                |
| `duration_ms`    | veggtid                                  |
| `api_key_id`     | oppringer (nullbar)                      |
| `success`        | `1` / `0`                                |
| `error_code`     | terminal feilkode ved feil               |
| `created_at`     | ISO tidsstempel                          |

### Forespørsels-/brukslogger

Disse er operativ telemetri (ikke strengt admin revisjon), men deler samme oppbevaringspipeline:

- `usage_history` — bruk sammendrag per forespørsel
- `call_logs` — full logg per forespørsel (med forbehold om radtak, se nedenfor)
- `proxy_logs` — proxy trafikklogg (med forbehold om radtak)
- `request_detail_logs` — legacy detaljert forespørselslogg (fortsatt beskjært hvis den finnes)

## Lagringsskjema

`audit_log` opprettes ved behov av `ensureAuditLogSchema()` ved første gangs bruk:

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

Indekser opprettes for `timestamp`, `action`, `actor`, `resource_type`,
`status` og `request_id`. Manglende kolonner i eldre databaser legges til via
`ALTER TABLE` ved behov.

## Oppbevaring og opprydding

Miljøkontrollene for loggoppbevaring og radgrenser er:

| Env var                     | Misligholde | Gjelder for                                      |
| --------------------------- | ----------- | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`         | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`         | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000`    | Row-cap trim for `call_logs`                     |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000`    | Row-cap trim for `proxy_logs`                    |

Oppstart og planlagt opprydding av brukshistorikk bruker begge `retention.usageHistory`, utvidet etter behov for å dekke aktive bruksgrensevinduer. Hvis oppstartspasset ikke kan lese denne policyen, hopper det over sletting av brukshistorikk.

`cleanupExpiredLogs()` kjører oppbevaringspasset. Det er planlagt etter serveroppstart fra `src/instrumentation-node.ts` uten å bli avventet, så oppstart venter ikke på at en stor utløpt `usage_history` backlog skal rulles opp og slettes. Passet kjører i bakgrunnen én UTC dag per uttalelse og gir mellom dager (hver dags sammendrag og sletting utføres fortsatt synkront på SQLite), og det planlagte oppbevaringspasset serialiseres bak det i stedet for å overlappe. Hver kjøring logger en `compliance.cleanup`-revisjonshendelse med antall sletteteller per tabell, og brukshistorikkpasset logger én fremdriftslinje per slettet dag. Trimming av proxy-logg er batch (`BATCH_SIZE = 5000`) for å unngå lange skrivelåser. Utløpte `call_logs`-rader og rader over `call_logs` hetten slettes 500 om gangen. Passet gir etter for hendelsessløyfen etter hver av disse batchene, så forespørsler blir servert i mellom.

Manuell opprydding av forespørselshistorikk er atskilt fra oppbevaring. Siden Request Logs kaller `POST /api/settings/purge-request-history`, som sletter `call_logs`, eldre `request_detail_logs` og lokale forespørselsartefakter under `${DATA_DIR}/call_logs/`.

Standarder er definert i `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`).

## `noLog` Opt-out (per API nøkkel)

API -nøkler kan flagges slik at deres nedstrøms samtaletrafikk ikke logges. Flagget bor på `api_keys` bordet (`no_log INTEGER DEFAULT 0`) og speiles i et minnesett for hot-path-oppslag.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

Hjelpere (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — veksle mellom oppføringen i minnet
- `isNoLog(apiKeyId)` — sjekket på forespørselsbanen; faller tilbake til en 30 s bufret lesing fra `api_keys.no_log`
- `NO_LOG_API_KEY_IDS` (env, kommaseparert) — forhåndslastet inn i minnesettet ved oppstart; nyttig når du ikke kan bytte kolonne direkte

Administrative revisjonshendelser (pålogging, leverandørendringer, MCP verktøyoppkall, etc.) er** ikke** påvirket av `noLog` — kun per forespørsel trafikklogging er valgt bort.

### Fravalg per forespørsel (`x-omniroute-no-log`)

En klient kan velge en enkelt slutningsforespørsel ut av nyttelast-persistens uten å opprette en dedikert nøkkel. Send `x-omniroute-no-log: true` på forespørselen (`1` og `yes` godtas også, skiller mellom store og små bokstaver). Det gjelder for hver chat-familie-rute som går gjennom chat-behandleren: Chat-fullføringer, svar, meldinger, fullføringer og den Gemini-kompatible banen. Call-log-raden er fortsatt skrevet med tidsstempel, modell, leverandør, status, varighet og token-antall, men `request_body`, `response_body`, forespørselssammendrag og pipeline-artefakter er utelatt.

Overskriften er ORed med nøkkelflagget: en no-log key forblir no-log uavhengig av header, og headeren kan ikke reaktivere logging for en no-log key. Overskriften fjernes før forespørselen videresendes oppstrøms.

Denne overskriften gjør det** ikke** deaktiver minneutvinning eller den semantiske hurtigbufferen. Send `x-omniroute-no-memory: true` og `x-omniroute-no-cache: true` ved siden av den når forespørselen heller ikke må vedvare innhold i disse undersystemene.

## REST API

| Endepunkt                   | Metode | Beskrivelse                                     | Auth       |
| --------------------------- | ------ | ----------------------------------------------- | ---------- |
| `/api/compliance/audit-log` | `GET`  | Paginerte admin revisjonsoppføringer med filtre | ledelse    |
| `/api/mcp/audit`            | `GET`  | Paginerte MCP-verktøyrevisjonsoppføringer       | (åpen-sse) |
| `/api/mcp/audit/stats`      | `GET`  | Samlet MCP revisjonsstatistikk                  | (åpen-sse) |

Ingen CSV eksportendepunkter sendes i dag — eksport fra dashbordet eller forespør SQLite databasen direkte.

### Spørre `/api/compliance/audit-log`

Støttede spørringsparametere (alle valgfrie, alle bruker `LIKE %value%` matching for tekstfiltre):

- `action`, `actor`, `target`, `resourceType` (eller `resource_type`), `status`, `requestId` (eller `request_id`)
- `from` / `since`, `to` / `until` — ISO tidsstempler, eller en dato alene (`YYYY-MM-DD`). En date alene starter ved midnatt UTC i `from` / `since` og inkluderer hele dagen, i UTC, i `to` / `until`
- `limit` (standard `50`, min `1`, max `500`)
- `offset` (standard `0`, max `10_000`)

Responsen er en JSON matrise. Pagineringsmetadata returneres i overskrifter: `x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## Kontrollpanel

Kontrollpanelet viser revisjonsdata på **`/dashboard/audit`**
(`src/app/(dashboard)/dashboard/audit/page.tsx`). Siden har to faner:

- **Samsvar** (`ComplianceTab.tsx`) — administratorrevisjonshendelser fra
  `/api/compliance/audit-log`. Filtrerer etter hendelsestype, alvorlighetsgrad (info / advarsel
  / kritisk, utledet fra handling + status) og datointervall. Alvorlighetsgraden
  beregnes på klientsiden fra handlings-/statusstrengene.
- **MCP** (`McpAuditTab.tsx`) — revisjon av MCP-verktøy fra `/api/mcp/audit`, med
  filtre etter verktøynavn og vellykket/mislykket resultat.

Begge fanene bruker sideinndeling med sidestørrelser på `50` (samsvar) og `25` (MCP).

## Hjelpefunksjoner for leverandørlegitimasjon

`src/lib/compliance/providerAudit.ts` inneholder formateringsfunksjoner som brukes av
rutene for leverandøradministrasjon når de genererer legitimasjonshendelser:

- `summarizeProviderConnectionForAudit(connection)` — fjerner `apiKey`,
  `accessToken`, `refreshToken`, `idToken` og
  `providerSpecificData.consoleApiKey` før øyeblikksbildet av tilkoblingen
  skrives til `details`.
- `getProviderAuditTarget(connection)` — setter sammen en stabil
  `"<provider>:<name|id>"`-streng for `target`-feltet.
- `extractProviderWarnings(...payloads)` — skanner leverandørresponser etter
  policy-/sikkerhetsadvarsler (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) og
  viser opptil 5 treff, hvert avkortet til 400 tegn.

## Anbefalte fremgangsmåter

- Merk API-nøkler som håndterer personopplysninger (juridiske, medisinske osv.) med `noLog: true`.
- Juster `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS` for å oppfylle
  retningslinjene for datalagring. Standardverdiene på 7 dager er konservative.
- Eksporter revisjonstabellen fra plattformen (`sqlite3 dump`) med intervallet
  samsvarsprogrammet krever — det finnes ingen innebygd arkivering.
- Overvåk antall `auth.login.failed` og `auth.login.locked` for å oppdage
  brute-force-angrep.
- Når du legger til nye administratorendepunkter, kall `logAuditEvent({ ... })` med en stabil
  `domain.verb.outcome`-handlingsstreng, og send forespørselskonteksten via
  `getAuditRequestContext(request)` slik at IP-adresse og `requestId` registreres
  automatisk.

## Se også

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — maskering av PII, promptinjeksjon
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — katalog over MCP-verktøy og omfang
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — fullstendig referanse for miljøvariabler
- Kilde: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`

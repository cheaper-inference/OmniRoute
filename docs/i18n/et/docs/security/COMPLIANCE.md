# Compliance & Audit (Eesti)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **Tõe allikas:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute salvestab haldustoimingud, autentimissündmused, pakkuja mandaadi elutsükli muudatused ja MCP tööriistade kutsed SQLite'i toega audititabelitesse. Sellelt lehelt leiate teavet selle kohta, mida logitakse, kus see elab, kui kaua neid säilitatakse, kuidas API -klahvid saavad loobuda ja kuidas andmeid pärida.

Rakendus töötab `src/lib/compliance/index.ts` (T-43 — "Vastavuse juhtelemendid") ja `src/lib/compliance/providerAudit.ts`. Audit kirjutab mitte kunagi: iga rikke korral neelatakse kõne vaikselt alla, nii et auditi logimine ei saa peamist päringuvoogu katkestada.

## Mis logitakse

### Haldusauditi sündmused (`audit_log`)

Iga kõne `logAuditEvent({ action, actor, target, details, ... })` annab ühe rea. Toimingustringid järgivad `domain.verb` (või `domain.verb.outcome`) mustrit. Kinnitatud puusiseste toimingute tüübid on järgmised:

| Tegevus                              | Allikas                                                             |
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

Iga kirje hõivab `action`, `actor` (vaikimisi `"system"`), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id` ja `timestamp`. Tundlikud võtmed (`apiKey`, `accessToken`, `refreshToken`, `password`, kõik, mis sobib `*token`/`*secret`/`*apikey` jne) redigeeritakse enne rea kirjutamist rekursiivselt `"[redacted]"`.

`api_key.auth.touch` read salvestavad edukad API-võtme metaandmed ja avastuslugemised (GET/HEAD), mis ei jõua kunagi päringulogi: milline võti, millal ja normaliseeritud tee, liidetakse ja piiratakse 1000 reaga. Klahvid `noLog` ja keskkonnaklahviga jäetakse vahele. Helistaja IP-aadress ja kasutajaagent lisatakse ainult siis, kui funktsiooni `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` lipp on sees (vaikimisi välja lülitatud).

### MCP tööriistakutsed (`mcp_tool_audit`)

Iga MCP tööriista kutsumine kirjutab rea läbi `open-sse/mcp-server/audit.ts`. Skeem (alates `src/lib/db/migrations/002_mcp_a2a_tables.sql`):

| Veerg            | Märkmed                                              |
| ---------------- | ---------------------------------------------------- |
| `id`             | automaatne juurdekasv                                |
| `tool_name`      | MCP tööriista identifikaator                         |
| `input_hash`     | sisendi sha256 (kasulikku koormust pole salvestatud) |
| `output_summary` | lühike, kärbitud kokkuvõte                           |
| `duration_ms`    | seina aeg                                            |
| `api_key_id`     | helistaja (nullable)                                 |
| `success`        | `1` / `0`                                            |
| `error_code`     | terminali veakood rikke korral                       |
| `created_at`     | ISO ajatempel                                        |

### Taotluste/kasutuslogid

Need on operatiivne telemeetria (mitte rangelt administraatori audit), kuid jagavad sama säilituskonveieri:

- `usage_history` — päringupõhise kasutuse koondülevaade
- `call_logs` — täielik päringu logi (vastavalt reapiirile, vt allpool)
- `proxy_logs` — puhverserveri liikluslogi (vastavalt reapiirile)
- `request_detail_logs` — pärand üksikasjalik taotluste logi (kui see on endiselt kärbitud)

## Salvestusskeem

`audit_log` luuakse esmakordsel kasutamisel funktsiooni `ensureAuditLogSchema()` abil viivitusega:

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

Indeksid luuakse veergudele `timestamp`, `action`, `actor`, `resource_type`,
`status` ja `request_id`. Pärandandmebaasides puuduvad veerud lisatakse vajaduse korral
käsuga `ALTER TABLE`.

## Säilitamine ja puhastamine

Logi säilitamise ja reapiirangute keskkonnajuhtelemendid on järgmised:

| Env var                     | Vaikimisi | Kehtib                                           |
| --------------------------- | --------- | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`       | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`       | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000`  | Reakork `call_logs` jaoks                        |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000`  | Reakork `proxy_logs` jaoks                       |

Käivitamine ja ajastatud kasutusajaloo puhastamine kasutavad `retention.usageHistory`, mida vajadusel laiendatakse, et katta aktiivse kasutuspiirangu aknad. Kui käivituspääs ei suuda seda poliitikat lugeda, jätab see kasutusajaloo kustutamise vahele.

`cleanupExpiredLogs()` jookseb kinnipidamispassi. See on ajastatud pärast serveri käivitamist `src/instrumentation-node.ts` ilma ootamata, nii et käivitamine ei oota, kuni suur aegunud `usage_history` mahajäämus kogutakse kokku ja kustutatakse. Pääs jookseb taustal üks UTC päev avalduse kohta ja annab tulemusi päevade vahel (iga päeva kokkuvõte ja kustutamine käitatakse ikka SQLite sünkroonselt) ja ajastatud säilitamispääs seriaaliseerub kattumise asemel selle taga. Iga käitamine logib `compliance.cleanup` auditisündmuse tabelite kustutamiste arvuga ja kasutusajaloo pass logib iga kustutatud päeva kohta ühe edenemisrea. Puhverserveri logi kärpimine on pikkade kirjutuslukkude vältimiseks komplekteeritud (`BATCH_SIZE = 5000`). Aegunud `call_logs` ridu ja `call_logs` piiri kohal olevaid ridu kustutatakse korraga 500 kaupa. Pääs läheb sündmusetsüklile pärast igat sellist partiid, nii et taotlused esitatakse vahepeal.

Taotluste ajaloo käsitsi puhastamine on säilitamisest eraldiseisev. Taotluste logide leht kutsub esile `POST /api/settings/purge-request-history`, mis kustutab `call_logs`, pärand `request_detail_logs` ja kohaliku päringu artefaktid `${DATA_DIR}/call_logs/` alt .

Vaikeväärtused on määratletud `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`).

## `noLog` loobumine ( API -klahvi kohta)

API klahve saab märgistada, nii et nende allavoolu kõneliiklust ei logita. Lipp asub `api_keys` tabelis (`no_log INTEGER DEFAULT 0`) ja peegeldub mälus olevasse komplekti kuuma tee otsingute jaoks.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

Abilised (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — lülitab mälusisestuse sisse
- `isNoLog(apiKeyId)` — kontrollitud päringu teel; langeb tagasi 30 s vahemällu salvestatud lugemisele `api_keys.no_log` st
- `NO_LOG_API_KEY_IDS` (env, komadega eraldatud) — mis on alglaadimisel eellaaditud mälukomplekti; kasulik, kui te ei saa veergu otse vahetada

Administratiivsed auditi sündmused (sisselogimine, pakkuja muudatused, MCP tööriista kutsed jne) on** mitte** `noLog` mõjutab — ainult päringupõhine liikluslogimine on välja lülitatud.

### Taotlusepõhine loobumine (`x-omniroute-no-log`)

A client can opt a single inference request out of payload persistence without creating a dedicated key. Send `x-omniroute-no-log: true` on the request (`1` and `yes` are also accepted, case-insensitive). It applies to every chat-family route that runs through the chat handler: Chat Completions, Responses, Messages, Completions and the Gemini-compatible path. The call-log row is still written with its timestamp, model, provider, status, duration and token counts, but `request_body`, `response_body`, request summaries and pipeline artifacts are omitted.

The header is ORed with the key flag: a no-log key stays no-log regardless of the header, and the header cannot re-enable logging for a no-log key. Päis eemaldatakse enne päringu ülesvoolu edastamist.

See päis teeb seda** mitte** keelake mälu ekstraheerimine või semantiline vahemälu. Saatke `x-omniroute-no-memory: true` ja `x-omniroute-no-cache: true` koos sellega, kui päringu sisu ei tohi säilida ka nendes alamsüsteemides.

## REST API

| Lõpp-punkt                  | meetod | Kirjeldus                                                | Aut          |
| --------------------------- | ------ | -------------------------------------------------------- | ------------ |
| `/api/compliance/audit-log` | `GET`  | Leheküljega administraatori auditikirjed koos filtritega | juhtimine    |
| `/api/mcp/audit`            | `GET`  | Leheküljega MCP tööriista auditikirjed                   | (avatud-sse) |
| `/api/mcp/audit/stats`      | `GET`  | MCP auditi koondstatistika                               | (avatud-sse) |

Tänapäeval CSV ekspordi lõpp-punkti ei saadeta. — eksport armatuurlaualt või otse SQLite andmebaasi päring.

### `/api/compliance/audit-log` päring

Toetatud päringuparameetrid (kõik valikulised, kõik kasutavad tekstifiltrite jaoks `LIKE %value%` vastet):

- `action`, `actor`, `target`, `resourceType` (või `resource_type`), `status`, `requestId` (või `request_id`)
- `from` / `since`, `to` / `until` — ISO ajatemplid või ainult kuupäev (`YYYY-MM-DD`). Ainuüksi kuupäev algab keskööl UTC `from` / `since` ja hõlmab kogu päeva UTC, `to` / `until`
- `limit` (vaikeväärtus `50`, min `1`, max `500`)
- `offset` (vaikimisi `0`, max `10_000`)

Vastuseks on JSON massiiv. Lehekülje metaandmed tagastatakse päistes: `x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## Töölaud

Töölaual on auditiandmed saadaval aadressil **`/dashboard/audit`**
(`src/app/(dashboard)/dashboard/audit/page.tsx`). Lehel on kaks vahekaarti:

- **Vastavus** (`ComplianceTab.tsx`) — administraatori auditisündmused lõpp-punktist
  `/api/compliance/audit-log`. Filtreerimine sündmuse tüübi, raskusastme (teave / hoiatus
  / kriitiline, tuletatud toimingust + olekust) ja kuupäevavahemiku järgi. Raskusaste
  arvutatakse kliendi poolel toimingu- ja olekusõnede põhjal.
- **MCP** (`McpAuditTab.tsx`) — MCP tööriista audit lõpp-punktist `/api/mcp/audit`, koos
  filtritega tööriista nime ja õnnestumise/ebaõnnestumise järgi.

Mõlemad vahekaardid kasutavad lehekülgjaotust lehesuurustega `50` (vastavus) ja `25` (MCP).

## Pakkuja identimisteabe abifunktsioonid

`src/lib/compliance/providerAudit.ts` pakub vormindamise abifunktsioone, mida
pakkujate haldamise marsruudid kasutavad identimisteabe sündmuste väljastamisel:

- `summarizeProviderConnectionForAudit(connection)` — eemaldab väljad `apiKey`,
  `accessToken`, `refreshToken`, `idToken` ja
  `providerSpecificData.consoleApiKey`, enne kui ühenduse hetktõmmis kirjutatakse
  väljale `details`.
- `getProviderAuditTarget(connection)` — koostab välja `target` jaoks stabiilse
  sõne `"<provider>:<name|id>"`.
- `extractProviderWarnings(...payloads)` — otsib pakkuja vastustest
  poliitika-/ohutushoiatusi (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) ja
  tagastab kuni 5 vastet, millest igaüks kärbitakse 400 märgini.

## Parimad tavad

- Märgistage isikuandmeid töötlevad API-võtmed (õigus-, meditsiiniandmed jne) seadega `noLog: true`.
- Kohandage `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS` vastavalt oma
  säilitamispoliitikale. Vaikimisi 7-päevane periood on konservatiivne.
- Eksportige audititabel platvormiväliselt (`sqlite3 dump`) teie vastavusprogrammis
  nõutud sagedusega — sisseehitatud arhiveerimisvõimalust pole.
- Jälgige `auth.login.failed` ja `auth.login.locked` arve jõurünnete
  tuvastamiseks.
- Uute administraatori lõpp-punktide lisamisel kutsuge välja `logAuditEvent({ ... })` stabiilse
  toimingusõnega `domain.verb.outcome` ning edastage päringu kontekst funktsiooni
  `getAuditRequestContext(request)` kaudu, et IP ja `requestId` jäädvustataks
  automaatselt.

## Vaata ka

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — isikut tuvastavate andmete (PII) maskeerimine, viibasüst
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — MCP tööriistakataloog ja ulatused
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — keskkonnamuutujate täielik viide
- Lähtekood: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`

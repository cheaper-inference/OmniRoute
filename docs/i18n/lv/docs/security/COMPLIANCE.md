# Compliance & Audit (Latviešu)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **Patiesības avots:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute reģistrē administratīvās darbības, autentifikācijas notikumus, nodrošinātāja akreditācijas datu dzīves cikla izmaiņas un MCP rīku izsaukumus SQLite atbalstītās audita tabulās. Šajā lapā ir aprakstīts, kas tiek reģistrēts, kur tas dzīvo, cik ilgi tas tiek saglabāts, kā API atslēgas var atteikties un kā veikt datu vaicājumus.

Ieviešana darbojas `src/lib/compliance/index.ts` (T-43 — "Atbilstības kontroles") un `src/lib/compliance/providerAudit.ts`. Audits raksta nekad: jebkuras kļūmes gadījumā zvans tiek klusi norīts, tāpēc audita reģistrēšana nevar pārtraukt galveno pieprasījumu plūsmu.

## Kas tiek reģistrēts

### Administratīvā audita notikumi (`audit_log`)

Katrs zvans uz `logAuditEvent({ action, actor, target, details, ... })` rada vienu rindu. Darbību virknes seko `domain.verb` (vai `domain.verb.outcome`) modelim. Apstiprinātie kokā ietverto darbību veidi ietver:

| Darbība                              | Avots                                                               |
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

Katrs ieraksts tver `action`, `actor` (pēc noklusējuma `"system"`), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id` un `timestamp`. Sensitīvie taustiņi (`apiKey`, `accessToken`, `refreshToken`, `password`, viss, kas atbilst `*token`/`*secret`/`*apikey` utt.) pirms rindas rakstīšanas tiek rekursīvi rediģēts uz `"[redacted]"`.

`api_key.auth.touch` rindas ieraksta veiksmīgus API atslēgas metadatus un atklāšanas nolasījumus (GET/HEAD), kas nekad nesasniedz pieprasījumu žurnālu: kura atslēga, kad un normalizētais ceļš ir apvienots un ierobežots līdz 1000 rindām. Taustiņi ar `noLog` un vides taustiņu tiek izlaisti. Zvanītāja IP adrese un lietotāja aģents tiek pievienoti tikai tad, ja ir ieslēgts `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` līdzekļa karodziņš (pēc noklusējuma izslēgts).

### MCP rīku izsaukumi (`mcp_tool_audit`)

Katrs MCP rīka izsaukums ieraksta rindu caur `open-sse/mcp-server/audit.ts`. Shēma (no `src/lib/db/migrations/002_mcp_a2a_tables.sql`):

| Kolonna          | Piezīmes                                         |
| ---------------- | ------------------------------------------------ |
| `id`             | automātiskais pieaugums                          |
| `tool_name`      | MCP instrumenta identifikators                   |
| `input_hash`     | sha256 ievades (nav saglabāta lietderīgā slodze) |
| `output_summary` | īss, saīsināts kopsavilkums                      |
| `duration_ms`    | sienas laiks                                     |
| `api_key_id`     | zvanītājs (nulleable)                            |
| `success`        | `1` / `0`                                        |
| `error_code`     | termināļa kļūdas kods kļūmes gadījumā            |
| `created_at`     | ISO laikspiedols                                 |

### Pieprasījumu/lietošanas žurnāli

Tie ir operatīvā telemetrija (nav tikai administratīvā pārbaude), taču tiem ir viens un tas pats saglabāšanas cauruļvads:

- `usage_history` — izmantošanas apkopojums pēc pieprasījuma
- `call_logs` — pilns katra pieprasījuma žurnāls (atkarībā no rindu ierobežojuma, skatiet tālāk)
- `proxy_logs` — starpniekservera satiksmes žurnāls (atkarībā no rindu ierobežojuma)
- `request_detail_logs` — legacy detalizēts pieprasījumu žurnāls (joprojām tiek apgriezts, ja tāds ir)

## Krātuves shēma

`audit_log` tiek izveidota atlikti, pirmajā `ensureAuditLogSchema()` lietošanas reizē:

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

Indeksi tiek izveidoti laukiem `timestamp`, `action`, `actor`, `resource_type`,
`status` un `request_id`. Trūkstošās kolonnas mantotajās datubāzēs pēc
nepieciešamības tiek pievienotas, izmantojot `ALTER TABLE`.

## Saglabāšana un tīrīšana

Vides vadīklas žurnālu saglabāšanai un rindu ierobežojumiem ir:

| Env var                     | Noklusējums | Attiecas uz                                      |
| --------------------------- | ----------- | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`         | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`         | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000`    | Rindu vāciņu apdare priekš `call_logs`           |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000`    | Rindu vāciņu apdare priekš `proxy_logs`          |

Gan startēšanai, gan plānotajai lietošanas vēstures tīrīšanai tiek izmantots `retention.usageHistory`, kas pēc vajadzības tiek paplašināts, lai aptvertu aktīvo lietojuma ierobežojumu logus. Ja startēšanas caurlaide nevar nolasīt šo politiku, tā izlaiž lietojuma vēstures dzēšanu.

`cleanupExpiredLogs()` izpilda saglabāšanas piespēli. Tas ir ieplānots pēc servera palaišanas no `src/instrumentation-node.ts` bez gaidīšanas, tāpēc startēšana negaida, līdz tiks apkopots un izdzēsts liels `usage_history` uzkrājums, kuram beidzies derīguma termiņš. Ieraksts tiek izpildīts fonā vienu UTC dienu katram priekšrakstam, un tas ienes starp dienām (katras dienas apkopojums un dzēšana joprojām tiek izpildīts sinhroni vietnē SQLite), un ieplānotā saglabāšanas karte tiek serializēta aiz tās, nevis pārklājas. Katra izpilde reģistrē `compliance.cleanup` audita notikumu ar katras tabulas dzēšanas skaitu, un lietošanas vēstures caurlaide reģistrē vienu progresa rindiņu katrā izdzēstajā dienā. Starpniekservera žurnāla apgriešana tiek pakesta (`BATCH_SIZE = 5000`), lai izvairītos no ilgstošas rakstīšanas bloķēšanas. Vienā reizē tiek dzēstas 500 `call_logs` rindas, kurām beidzies derīguma termiņš, un rindas virs `call_logs` vāciņa. Pasākuma cilpa tiek nodota pēc katras no šīm grupām, tāpēc pieprasījumi tiek pasniegti starplaikā.

Manuāla pieprasījumu vēstures tīrīšana ir nošķirta no saglabāšanas. Lapā Pieprasījumu žurnāli tiek izsaukts `POST /api/settings/purge-request-history`, kas dzēš `call_logs`, mantoto `request_detail_logs` un vietējo pieprasījumu artefaktus zem `${DATA_DIR}/call_logs/`.

Noklusējumi ir definēti `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`).

## `noLog` atteikšanās (katrai API atslēgai)

API taustiņus var atzīmēt, lai to pakārtotā zvanu trafika netiktu reģistrēta. Karogs atrodas uz `api_keys` tabulas (`no_log INTEGER DEFAULT 0`) un tiek atspoguļots atmiņā esošajā komplektā karstā ceļa meklēšanai.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

Palīgi (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — pārslēgt ierakstu atmiņā
- `isNoLog(apiKeyId)` — pārbaudīts pieprasījuma ceļā; atgriežas 30 s kešatmiņā nolasītā `api_keys.no_log`
- `NO_LOG_API_KEY_IDS` (env, ar komatu atdalīts) — kas ir iepriekš ielādēts atmiņas komplektā sāknēšanas laikā; noderīga, ja nevarat tieši pārslēgt kolonnu

Administratīvā audita notikumi (pieteikšanās, pakalpojumu sniedzēja izmaiņas, MCP rīku izsaukumi utt.) ir** nē** `noLog` ietekmē — ir izslēgta tikai pēc pieprasījuma datplūsmas reģistrēšana.

### Atteikšanās pēc pieprasījuma (`x-omniroute-no-log`)

Klients var izvēlēties vienu secinājumu pieprasījumu no lietderīgās slodzes noturības, neizveidojot īpašu atslēgu. Nosūtiet `x-omniroute-no-log: true` pēc pieprasījuma (tiek pieņemti arī `1` un `yes`, nav reģistrjutīgi). Tas attiecas uz katru tērzēšanas ģimenes maršrutu, kas iet caur tērzēšanas apdarinātāju: tērzēšanas pabeigšanas, atbildes, ziņojumi, pabeigšanas un ar Gemini saderīgs ceļš. Zvanu žurnāla rinda joprojām tiek rakstīta ar laika zīmogu, modeli, nodrošinātāju, statusu, ilgumu un pilnvaru skaitu, taču tiek izlaisti `request_body`, `response_body`, pieprasījumu kopsavilkumi un konveijera artefakti.

Galvene ir ORed ar atslēgas karogu: bezreģistrācijas atslēga paliek nereģistrēta neatkarīgi no galvenes, un galvene nevar atkārtoti iespējot nereģistrēšanas atslēgas reģistrēšanu. Pirms pieprasījuma pārsūtīšanas augšup pa straumi tiek noņemta galvene.

Šī galvene dara** nē** atspējojiet atmiņas izvilkšanu vai semantisko kešatmiņu. Nosūtiet `x-omniroute-no-memory: true` un `x-omniroute-no-cache: true` kopā ar to, ja pieprasījuma saturs nedrīkst saglabāties arī šajās apakšsistēmās.

## REST API

| Gala punkts                 | Metode | Apraksts                                           | Auth       |
| --------------------------- | ------ | -------------------------------------------------- | ---------- |
| `/api/compliance/audit-log` | `GET`  | Painēti administratora audita ieraksti ar filtriem | vadība     |
| `/api/mcp/audit`            | `GET`  | MCP rīku audita ieraksti ar lappusēm               | (open-sse) |
| `/api/mcp/audit/stats`      | `GET`  | Apkopotā MCP audita statistika                     | (open-sse) |

Šodien netiek piegādāts neviens CSV eksporta galapunkts — eksports no informācijas paneļa vai tieši vaicājums SQLite datu bāzē.

### Vaicājums `/api/compliance/audit-log`

Atbalstītie vaicājumu parametri (visi neobligāti, visi izmanto `LIKE %value%` atbilstību teksta filtriem):

- `action`, `actor`, `target`, `resourceType` (vai `resource_type`), `status`, `requestId` (vai `request_id`)
- `from` / `since`, `to` / `until` — ISO laikspiedoli vai tikai datums (`YYYY-MM-DD`). Datums vien sākas pusnaktī UTC `from` / `since` un ietver visu dienu UTC, `to` / `until`
- `limit` (noklusējuma `50`, min `1`, max `500`)
- `offset` (noklusējuma `0`, maks. `10_000`)

Atbilde ir JSON masīvs. Lappuses metadati tiek atgriezti galvenēs: `x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## Informācijas panelis

Informācijas panelī audita dati ir pieejami adresē **`/dashboard/audit`**
(`src/app/(dashboard)/dashboard/audit/page.tsx`). Lapā ir divas cilnes:

- **Atbilstība** (`ComplianceTab.tsx`) — administratora audita notikumi no
  `/api/compliance/audit-log`. Filtrēšana pēc notikuma veida, nopietnības pakāpes (informatīvs / brīdinājums
  / kritisks, atvasināts no darbības un statusa) un datumu diapazona. Nopietnības pakāpe tiek
  aprēķināta klienta pusē no darbības/statusa virknēm.
- **MCP** (`McpAuditTab.tsx`) — MCP rīku audits no `/api/mcp/audit` ar
  filtrēšanu pēc rīka nosaukuma un izdošanās/neizdošanās.

Abās cilnēs tiek izmantota lapošana ar lapu izmēriem `50` (atbilstība) un `25` (MCP).

## Pakalpojumu sniedzēju akreditācijas datu palīgfunkcijas

`src/lib/compliance/providerAudit.ts` nodrošina datu strukturēšanas palīgfunkcijas, ko izmanto
pakalpojumu sniedzēju pārvaldības maršruti, kad tie ģenerē akreditācijas datu notikumus:

- `summarizeProviderConnectionForAudit(connection)` — noņem `apiKey`,
  `accessToken`, `refreshToken`, `idToken` un
  `providerSpecificData.consoleApiKey`, pirms savienojuma momentuzņēmums tiek
  ierakstīts laukā `details`.
- `getProviderAuditTarget(connection)` — izveido stabilu
  `"<provider>:<name|id>"` virkni laukam `target`.
- `extractProviderWarnings(...payloads)` — pārbauda pakalpojumu sniedzēju atbildes, meklējot
  politikas/drošības brīdinājumus (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`), un
  atgriež ne vairāk kā 5 atbilstības, katru saīsinot līdz 400 rakstzīmēm.

## Ieteicamā prakse

- API atslēgām, kas apstrādā personu identificējošu informāciju (juridisku, medicīnisku u.c.), iestatiet `noLog: true`.
- Pielāgojiet `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS`, lai nodrošinātu atbilstību savai
  datu glabāšanas politikai. Noklusējuma 7 dienu periods ir konservatīvs.
- Eksportējiet audita tabulu ārpus platformas (`sqlite3 dump`) tādā biežumā,
  kādu pieprasa jūsu atbilstības programma — iebūvēta arhivēšana nav pieejama.
- Uzraugiet `auth.login.failed` un `auth.login.locked` skaitu, lai
  noteiktu pārlases uzbrukumus.
- Pievienojot jaunus administratora galapunktus, izsauciet `logAuditEvent({ ... })` ar stabilu
  `domain.verb.outcome` darbības virkni un nododiet pieprasījuma kontekstu, izmantojot
  `getAuditRequestContext(request)`, lai IP adrese un `requestId` tiktu reģistrēti
  automātiski.

## Skatiet arī

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — PII maskēšana, uzvedņu injekcija
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — MCP rīku katalogs un tvērumi
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — pilna vides mainīgo atsauce
- Avots: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`

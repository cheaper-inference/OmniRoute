# Compliance & Audit (Română)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **Sursa adevărului:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute înregistrează acțiunile administrative, evenimentele de autentificare, modificările ciclului de viață al acreditărilor furnizorului și invocările instrumentului MCP în tabelele de audit susținute de SQLite. Această pagină acoperă ce se înregistrează, unde locuiește, cât timp este păstrată, cum pot renunța cheile API și cum se interoghează datele.

Implementarea se află în `src/lib/compliance/index.ts` (T-43 — „Controale de conformitate”) și `src/lib/compliance/providerAudit.ts`. Scrierile de audit nu se aruncă niciodată: la orice eșec, apelul este înghițit în tăcere, astfel încât jurnalul de audit nu poate întrerupe fluxul principal de solicitare.

## Ce se înregistrează

### Evenimente de audit administrativ (`audit_log`)

Fiecare apel către `logAuditEvent({ action, actor, target, details, ... })` produce un rând. Șirurile de acțiuni urmează un model `domain.verb` (sau `domain.verb.outcome`). Tipurile de acțiuni în arbore confirmate includ:

| Acţiune                              | Sursă                                                               |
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

Fiecare intrare captează `action`, `actor` (implicit la `"system"`), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id` și `timestamp`. Cheile sensibile (`apiKey`, `accessToken`, `refreshToken`, `password`, orice se potrivește `*token`/`*secret`/`*apikey`, etc.) sunt redactate recursiv în `"[redacted]"` înainte ca rândul să fie scris.

Rândurile `api_key.auth.touch` înregistrează metadatele de succes ale cheii API și citirile de descoperire (GET/HEAD) care nu ajung niciodată în jurnalul de solicitări: care cheie, când și calea normalizată, s-au unit și au limitat la 1.000 de rânduri. Cheile cu `noLog` și cheia de mediu sunt omise. Adresa IP a apelantului și user-agent sunt adăugate numai atunci când indicatorul caracteristicii `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` este activat (dezactivat în mod implicit).

### apeluri instrument MCP (`mcp_tool_audit`)

Fiecare invocare a instrumentului MCP scrie un rând prin `open-sse/mcp-server/audit.ts`. Schema (din `src/lib/db/migrations/002_mcp_a2a_tables.sql`):

| Coloană          | Note                                            |
| ---------------- | ----------------------------------------------- |
| `id`             | autoincrementare                                |
| `tool_name`      | identificatorul instrumentului MCP              |
| `input_hash`     | sha256 de intrare (nicio sarcină utilă stocată) |
| `output_summary` | rezumat scurt, trunchiat                        |
| `duration_ms`    | timp de zid                                     |
| `api_key_id`     | apelant (nullabil)                              |
| `success`        | `1` / `0`                                       |
| `error_code`     | cod de eroare terminal la eșec                  |
| `created_at`     | marca temporală ISO                             |

### Jurnalele de solicitare/utilizare

Acestea sunt telemetrie operațională (nu strict audit administrativ), dar au aceeași conductă de retenție:

- `usage_history` — cumulativ de utilizare la cerere
- `call_logs` — jurnal complet per cerere (supus limitării rândurilor, vezi mai jos)
- jurnalul de trafic proxy `proxy_logs` — (supus limitării rândurilor)
- `request_detail_logs` — moștenire jurnal de solicitare detaliat (încă tăiat dacă este prezent)

## Schema de stocare

`audit_log` este creat în mod întârziat de `ensureAuditLogSchema()` la prima utilizare:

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

Sunt creați indecși pentru `timestamp`, `action`, `actor`, `resource_type`,
`status` și `request_id`. Coloanele lipsă din bazele de date vechi sunt adăugate
la nevoie prin `ALTER TABLE`.

## Reținere și curățare

Două ferestre separate de reținere sunt onorate:

| Env var                     | Implicit | Se aplică la                                                      |
| --------------------------- | -------- | ----------------------------------------------------------------- |
| `APP_LOG_RETENTION_DAYS`    | `7`      | `audit_log`, `mcp_tool_audit`                                     |
| `CALL_LOG_RETENTION_DAYS`   | `7`      | `usage_history`, `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000` | Acoperire cu capac pentru `call_logs`                             |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000` | Acoperire cu capac pentru `proxy_logs`                            |

`cleanupExpiredLogs()` rulează trecerea de reținere. Este programat după pornirea serverului de la `src/instrumentation-node.ts` fără a fi așteptat, așa că pornirea nu așteaptă ca un stoc mare `usage_history` expirat să fie acumulat și șters. Trecerea rulează în fundal o zi UTC per instrucțiune și are randament între zile (rularea și ștergerea fiecărei zile încă se execută sincron pe SQLite), iar trecerea de reținere programată se serializează în spatele acesteia în loc să se suprapună. Fiecare rulare înregistrează un eveniment de audit `compliance.cleanup` cu numărul de ștergere per tabel, iar trecerea istoricului de utilizare înregistrează o linie de progres pe zi ștearsă. Tăierea jurnalelor proxy este în lot (`BATCH_SIZE = 5000`) pentru a evita blocările lungi de scriere. Rândurile `call_logs` expirate și rândurile peste limita `call_logs` sunt șterse câte 500 la un moment dat. Trecerea cedează buclei de evenimente după fiecare dintre aceste loturi, astfel încât cererile sunt servite între ele.

Curățarea manuală a istoricului solicitărilor este separată de păstrare. Pagina Jurnale de solicitări apelează `POST /api/settings/purge-request-history`, care șterge `call_logs`, `request_detail_logs` moștenit și artefactele cererilor locale din `${DATA_DIR}/call_logs/`.

Valorile implicite sunt definite în `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`).

## Renunțare `noLog` (pe cheie API )

Tastele API pot fi marcate astfel încât traficul lor de apeluri din aval să nu fie înregistrat. Steagul locuiește pe tabelul `api_keys` (`no_log INTEGER DEFAULT 0`) și este reflectat într-un set în memorie pentru căutări hot-path.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

Ajutoare (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — comută intrarea în memorie
- `isNoLog(apiKeyId)` — verificat pe calea cererii; cade înapoi la o citire în cache de 30 de secunde din `api_keys.no_log`
- `NO_LOG_API_KEY_IDS` (env, separat prin virgulă) — preîncărcat în setul de memorie la pornire; util atunci când nu puteți comuta direct coloana

Evenimentele de audit administrativ (autentificare, modificări ale furnizorului, apeluri la instrumentul MCP etc.) sunt** nu** afectat de `noLog` — numai înregistrarea traficului la cerere este renunțată.

### Renunțare la cerere (`x-omniroute-no-log`)

Un client poate opta pentru o singură cerere de inferență din persistența sarcinii utile fără a crea o cheie dedicată. Trimiteți `x-omniroute-no-log: true` la cerere (`1` și `yes` sunt, de asemenea, acceptate, fără distincție între majuscule și minuscule). Se aplică oricărei rute ale familiei de chat care trece prin gestionarea chatului: Terminări de chat, Răspunsuri, Mesaje, Terminări și calea compatibilă cu Gemini. Rândul de jurnal de apeluri este încă scris cu marcajul de timp, modelul, furnizorul, starea, durata și numărul de simboluri, dar `request_body`, `response_body`, rezumatele solicitărilor și artefactele pipeline sunt omise.

Antetul este ORed cu indicatorul cheie: o cheie fără jurnal rămâne fără jurnal, indiferent de antet, iar antetul nu poate reactiva înregistrarea pentru o cheie fără jurnal. Antetul este eliminat înainte ca cererea să fie transmisă în amonte.

Acest antet face** nu** dezactivați extragerea memoriei sau cache-ul semantic. Trimiteți `x-omniroute-no-memory: true` și `x-omniroute-no-cache: true` alături de el atunci când cererea nu trebuie să persiste conținut nici în acele subsisteme.

## API REST

| Endpoint                    | Metodă | Descriere                                               | Autentificare |
| --------------------------- | ------ | ------------------------------------------------------- | ------------- |
| `/api/compliance/audit-log` | `GET`  | Înregistrări paginate de audit administrativ, cu filtre | management    |
| `/api/mcp/audit`            | `GET`  | Înregistrări paginate de audit al instrumentelor MCP    | (open-sse)    |
| `/api/mcp/audit/stats`      | `GET`  | Statistici agregate de audit MCP                        | (open-sse)    |

În prezent, nu este furnizat niciun endpoint pentru export CSV — exportați din panoul de control sau interogați
direct baza de date SQLite.

### Interogarea `/api/compliance/audit-log`

Parametri de interogare acceptați (toți sunt opționali, iar filtrele de text folosesc
potrivirea `LIKE %value%`):

- `action`, `actor`, `target`, `resourceType` (sau `resource_type`),
  `status`, `requestId` (sau `request_id`)
- `from` / `since`, `to` / `until` — marcaje temporale ISO
- `limit` (implicit `50`, minim `1`, maxim `500`)
- `offset` (implicit `0`, maxim `10_000`)

Răspunsul este un tablou JSON. Metadatele de paginare sunt returnate în antete:
`x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## Panou de control

Panoul de control expune datele de audit la **`/dashboard/audit`**
(`src/app/(dashboard)/dashboard/audit/page.tsx`). Pagina are două file:

- **Conformitate** (`ComplianceTab.tsx`) — evenimente de audit administrativ de la
  `/api/compliance/audit-log`. Filtrează după tipul evenimentului, severitate (informativă / avertizare
  / critică, derivată din acțiune + stare) și interval de date. Severitatea este
  calculată în partea de client pe baza șirurilor de acțiune/stare.
- **MCP** (`McpAuditTab.tsx`) — auditul instrumentelor MCP de la `/api/mcp/audit`, cu
  filtre după numele instrumentului și succes/eșec.

Ambele file folosesc paginarea, cu dimensiuni ale paginii de `50` (conformitate) și `25` (MCP).

## Funcții auxiliare pentru acreditările furnizorilor

`src/lib/compliance/providerAudit.ts` furnizează funcții auxiliare de structurare utilizate de rutele de
gestionare a furnizorilor atunci când acestea emit evenimente privind acreditările:

- `summarizeProviderConnectionForAudit(connection)` — elimină `apiKey`,
  `accessToken`, `refreshToken`, `idToken` și
  `providerSpecificData.consoleApiKey` înainte ca instantaneul conexiunii să fie
  scris în `details`.
- `getProviderAuditTarget(connection)` — compune un șir stabil
  `"<provider>:<name|id>"` pentru câmpul `target`.
- `extractProviderWarnings(...payloads)` — scanează răspunsurile furnizorilor pentru
  avertismente privind politicile/siguranța (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) și
  returnează cel mult 5 rezultate, fiecare trunchiat la 400 de caractere.

## Bune practici

- Marcați cheile API care gestionează date cu caracter personal (juridice, medicale etc.) cu `noLog: true`.
- Ajustați `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS` pentru a respecta
  politica dvs. de păstrare. Valorile implicite de 7 zile sunt conservatoare.
- Exportați tabelul de audit în afara platformei (`sqlite3 dump`) cu frecvența
  impusă de programul dvs. de conformitate — nu există nicio funcționalitate de arhivare încorporată.
- Monitorizați numărul de evenimente `auth.login.failed` și `auth.login.locked` pentru
  detectarea atacurilor prin forță brută.
- Când adăugați endpointuri administrative noi, apelați `logAuditEvent({ ... })` cu un șir de acțiune stabil
  `domain.verb.outcome` și transmiteți contextul cererii prin
  `getAuditRequestContext(request)`, astfel încât adresa IP și `requestId` să fie capturate
  automat.

## Consultați și

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — mascarea PII, injectarea prompturilor
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — catalogul instrumentelor MCP și domeniile de aplicare
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — referința completă a variabilelor de mediu
- Sursă: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`

# Compliance & Audit (Italiano)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **Fonte della verità:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute registra le azioni amministrative, gli eventi di autenticazione, le modifiche al ciclo di vita delle credenziali del provider e le invocazioni dello strumento MCP nelle tabelle di controllo supportate da SQLite. Questa pagina illustra cosa viene registrato, dove risiede, per quanto tempo viene conservato, come le chiavi API possono disattivarsi e come eseguire query sui dati.

L'implementazione risiede in `src/lib/compliance/index.ts` (T-43 — "Controlli di conformità") e `src/lib/compliance/providerAudit.ts`. Le scritture di controllo non generano mai errori: in caso di errore la chiamata viene assorbita silenziosamente in modo che la registrazione di controllo non possa interrompere il flusso di richieste principale.

## Cosa viene registrato

### Eventi di audit amministrativo (`audit_log`)

Ogni chiamata a `logAuditEvent({ action, actor, target, details, ... })` produce una riga. Le stringhe di azioni seguono uno schema `domain.verb` (o `domain.verb.outcome`). I tipi di azioni confermate nell'albero includono:

| Azione                               | Fonte                                                               |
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

Ogni voce acquisisce `action`, `actor` (il valore predefinito è `"system"`), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id` e `timestamp`. Le chiavi sensibili (`apiKey`, `accessToken`, `refreshToken`, `password`, qualsiasi cosa corrispondente `*token`/`*secret`/`*apikey`, ecc.) vengono redatte ricorsivamente in `"[redacted]"` prima che la riga venga scritta.

Le righe `api_key.auth.touch` registrano i metadati della chiave API e le letture di rilevamento (GET/HEAD) riuscite che non raggiungono mai il registro delle richieste: quale chiave, quando e il percorso normalizzato si sono coalizzati e limitati a 1.000 righe. Le chiavi con `noLog` e la chiave di ambiente vengono ignorate. L'indirizzo IP e l'agente utente del chiamante vengono aggiunti solo quando il flag della funzione `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` è attivo (disattivato per impostazione predefinita).

### chiamate allo strumento MCP (`mcp_tool_audit`)

Ogni invocazione dello strumento MCP scrive una riga tramite `open-sse/mcp-server/audit.ts`. Schema (da `src/lib/db/migrations/002_mcp_a2a_tables.sql`):

| Colonna          | Note                                              |
| ---------------- | ------------------------------------------------- |
| `id`             | incremento automatico                             |
| `tool_name`      | identificatore dello strumento MCP                |
| `input_hash`     | sha256 di input (nessun carico utile memorizzato) |
| `output_summary` | riassunto breve e troncato                        |
| `duration_ms`    | tempo al muro                                     |
| `api_key_id`     | chiamante (nullable)                              |
| `success`        | `1` / `0`                                         |
| `error_code`     | codice di errore del terminale in caso di guasto  |
| `created_at`     | ISO timestamp                                     |

### Registri di richiesta/utilizzo

Si tratta di telemetria operativa (non strettamente di controllo amministrativo) ma condividono la stessa pipeline di conservazione:

- `usage_history` — roll-up dell'utilizzo per richiesta
- `call_logs` — registro completo per richiesta (soggetto a row-cap, vedi sotto)
- `proxy_logs` — registro del traffico proxy (soggetto a row-cap)
- `request_detail_logs` — registro dettagliato delle richieste legacy (ancora ridotto se presente)

## Schema di archiviazione

`audit_log` viene creato in modo differito da `ensureAuditLogSchema()` al primo utilizzo:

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

Vengono creati indici su `timestamp`, `action`, `actor`, `resource_type`,
`status` e `request_id`. Le colonne mancanti nei DB legacy vengono aggiunte tramite
`ALTER TABLE` quando necessario.

## Conservazione e pulizia

I controlli ambientali per la conservazione dei log e i limiti delle righe sono:

| Inv.var                     | Predefinito | Si applica a                                     |
| --------------------------- | ----------- | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`         | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`         | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000`    | Finitura a fila per `call_logs`                  |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000`    | Finitura a fila per `proxy_logs`                 |

Sia l'avvio che la pulizia pianificata della cronologia di utilizzo utilizzano `retention.usageHistory`, esteso secondo necessità per coprire le finestre di limite di utilizzo attive. Se il passaggio di avvio non è in grado di leggere tale policy, salta l'eliminazione della cronologia di utilizzo.

`cleanupExpiredLogs()` esegue il passaggio di conservazione. Viene pianificato dopo l'avvio del server da `src/instrumentation-node.ts` senza essere atteso, quindi l'avvio non attende il rollup e l'eliminazione di un grosso backlog `usage_history` scaduto. Il passaggio viene eseguito in background un giorno UTC per istruzione e produce risultati tra un giorno e l'altro (il rollup e l'eliminazione di ogni giorno vengono comunque eseguiti in modo sincrono su SQLite) e il passaggio di conservazione pianificato viene serializzato dietro di esso invece di sovrapporsi. Ogni esecuzione registra un evento di controllo `compliance.cleanup` con i conteggi di eliminazione per tabella e il passaggio della cronologia di utilizzo registra una riga di avanzamento per giorno eliminato. Il taglio del log proxy viene eseguito in batch (`BATCH_SIZE = 5000`) per evitare lunghi blocchi di scrittura. Le righe `call_logs` scadute e le righe oltre il limite `call_logs` vengono eliminate 500 alla volta. Il passaggio cede al ciclo di eventi dopo ciascuno di questi batch, quindi le richieste vengono servite nel mezzo.

La pulizia manuale della cronologia delle richieste è separata dalla conservazione. La pagina Request Logs chiama `POST /api/settings/purge-request-history`, che elimina `call_logs`, legacy `request_detail_logs` e gli artefatti delle richieste locali in `${DATA_DIR}/call_logs/`.

Le impostazioni predefinite sono definite in `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`).

## `noLog` Disattivazione (per chiave API )

Le chiavi API possono essere contrassegnate in modo che il traffico delle chiamate downstream non venga registrato. Il flag risiede sulla tabella `api_keys` (`no_log INTEGER DEFAULT 0`) e viene rispecchiato in un set in memoria per le ricerche sui percorsi attivi.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

Aiutanti (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — attiva/disattiva la voce in memoria
- `isNoLog(apiKeyId)` — controllato sul percorso della richiesta; ritorna a una lettura memorizzata nella cache di 30 s da `api_keys.no_log`
- `NO_LOG_API_KEY_IDS` (env, separato da virgole) — precaricato nel set in memoria all'avvio; utile quando non è possibile alternare direttamente la colonna

Gli eventi di controllo amministrativo (accesso, modifiche del fornitore, chiamate allo strumento MCP, ecc.) lo sono** non** interessato da `noLog` — solo la registrazione del traffico per richiesta viene disattivata.

### Disattivazione per richiesta (`x-omniroute-no-log`)

Un client può escludere una singola richiesta di inferenza dalla persistenza del payload senza creare una chiave dedicata. Invia `x-omniroute-no-log: true` sulla richiesta (sono accettati anche `1` e `yes`, senza distinzione tra maiuscole e minuscole). Si applica a ogni percorso della famiglia di chat che attraversa il gestore della chat: Completamenti chat, Risposte, Messaggi, Completamenti e percorso compatibile con Gemini. La riga del registro delle chiamate viene ancora scritta con timestamp, modello, provider, stato, durata e conteggi dei token, ma `request_body`, `response_body`, riepiloghi delle richieste e artefatti della pipeline vengono omessi.

L'intestazione è ORed con il flag di chiave: una chiave no-log rimane no-log indipendentemente dall'intestazione e l'intestazione non può riabilitare la registrazione per una chiave no-log. L'intestazione viene rimossa prima che la richiesta venga inoltrata a monte.

Questa intestazione lo fa** non** disabilitare l'estrazione della memoria o la cache semantica. Invia `x-omniroute-no-memory: true` e `x-omniroute-no-cache: true` insieme ad esso quando la richiesta non deve persistere il contenuto neanche in quei sottosistemi.

## REST API

| Punto finale                | Metodo | Descrizione                                            | Aut        |
| --------------------------- | ------ | ------------------------------------------------------ | ---------- |
| `/api/compliance/audit-log` | `GET`  | Voci di controllo amministrativo impaginate con filtri | gestione   |
| `/api/mcp/audit`            | `GET`  | Voci di controllo dello strumento MCP impaginate       | (open-sse) |
| `/api/mcp/audit/stats`      | `GET`  | Statistiche aggregate di audit MCP                     | (open-sse) |

Nessun endpoint di esportazione CSV viene spedito oggi l'esportazione — dal dashboard o interroga direttamente il database SQLite.

### Interrogando `/api/compliance/audit-log`

Parametri di query supportati (tutti facoltativi, tutti utilizzano la corrispondenza `LIKE %value%` per i filtri di testo):

- `action`, `actor`, `target`, `resourceType` (o `resource_type`), `status`, `requestId` (o `request_id`)
- `from` / `since`, `to` / `until` — ISO timestamp o solo una data (`YYYY-MM-DD`). Solo una data inizia a mezzanotte UTC in `from` / `since` e comprende l'intera giornata, in UTC, in `to` / `until`
- `limit` (predefinito `50`, min `1`, max `500`)
- `offset` (predefinito `0`, massimo `10_000`)

La risposta è un array JSON. I metadati di impaginazione vengono restituiti nelle intestazioni: `x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## Dashboard

La dashboard espone i dati di audit all'indirizzo **`/dashboard/audit`**
(`src/app/(dashboard)/dashboard/audit/page.tsx`). La pagina presenta due schede:

- **Conformità** (`ComplianceTab.tsx`) — eventi di audit amministrativi provenienti da
  `/api/compliance/audit-log`. Filtri per tipo di evento, gravità (informativa / avviso
  / critica, derivata da azione + stato) e intervallo di date. La gravità viene
  calcolata lato client a partire dalle stringhe di azione/stato.
- **MCP** (`McpAuditTab.tsx`) — audit degli strumenti MCP proveniente da `/api/mcp/audit`, con
  filtri per nome dello strumento ed esito positivo/negativo.

Entrambe le schede utilizzano la paginazione con dimensioni di pagina pari a `50` (conformità) e `25` (MCP).

## Funzioni di supporto per le credenziali dei provider

`src/lib/compliance/providerAudit.ts` fornisce funzioni di supporto per la formattazione utilizzate dalle
route di gestione dei provider quando generano eventi relativi alle credenziali:

- `summarizeProviderConnectionForAudit(connection)` — rimuove `apiKey`,
  `accessToken`, `refreshToken`, `idToken` e
  `providerSpecificData.consoleApiKey` prima che l'istantanea della connessione venga
  scritta in `details`.
- `getProviderAuditTarget(connection)` — compone una stringa stabile
  `"<provider>:<name|id>"` per il campo `target`.
- `extractProviderWarnings(...payloads)` — analizza le risposte dei provider alla ricerca di
  avvisi relativi a criteri/sicurezza (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) e
  restituisce fino a 5 corrispondenze, ciascuna troncata a 400 caratteri.

## Procedure consigliate

- Contrassegna le chiavi API che gestiscono dati personali identificabili (legali, medici ecc.) con `noLog: true`.
- Configura `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS` in base ai requisiti
  dei criteri di conservazione. I valori predefiniti di 7 giorni sono prudenziali.
- Esporta la tabella di audit al di fuori della piattaforma (`sqlite3 dump`) con la frequenza
  richiesta dal programma di conformità: non esiste alcuna funzionalità di archiviazione integrata.
- Monitora i conteggi di `auth.login.failed` e `auth.login.locked` per rilevare
  attacchi di forza bruta.
- Quando aggiungi nuovi endpoint amministrativi, chiama `logAuditEvent({ ... })` con una stringa di azione
  `domain.verb.outcome` stabile e passa il contesto della richiesta tramite
  `getAuditRequestContext(request)`, affinché l'indirizzo IP e `requestId` vengano acquisiti
  automaticamente.

## Vedi anche

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — Mascheramento dei dati personali (PII), prompt injection
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — Catalogo degli strumenti MCP e ambiti
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — Riferimento completo delle variabili di ambiente
- Codice sorgente: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`

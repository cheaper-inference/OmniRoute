# Database Schema & Operations Guide (Italiano)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/DATABASE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/DATABASE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/DATABASE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/DATABASE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/DATABASE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/DATABASE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/DATABASE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/DATABASE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/DATABASE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/DATABASE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/DATABASE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/DATABASE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/DATABASE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/DATABASE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/DATABASE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/DATABASE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/DATABASE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/DATABASE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/DATABASE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/DATABASE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/DATABASE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/DATABASE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/DATABASE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/DATABASE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/DATABASE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/DATABASE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/DATABASE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/DATABASE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/DATABASE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/DATABASE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/DATABASE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/DATABASE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/DATABASE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/DATABASE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/DATABASE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/DATABASE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/DATABASE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/DATABASE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/DATABASE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/DATABASE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/DATABASE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/DATABASE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/DATABASE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/DATABASE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/DATABASE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/DATABASE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/DATABASE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/DATABASE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/DATABASE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/DATABASE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/DATABASE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/DATABASE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/DATABASE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/DATABASE_GUIDE.md)

---

> **TL;DR** : OmniRoute utilizza**SQLite con WAL journaling** come negozio principale, con**AES-256-GCM** crittografia a riposo per i campi sensibili. Questa guida copre lo schema, le migrazioni, backup/recovery e i runbook operativi.

**Fonti:**

- `src/lib/db/core.ts` — singleton + SCHEMA_SQL (tabelle base)
- `src/lib/db/migrationRunner.ts` — migrazioni con versione
- `src/lib/db/migrations/` — file SQL con versione
- Aiutanti di crittografia `src/lib/db/encryption.ts` —
- `src/lib/db/backup.ts` — backup export/import
- `src/lib/db/healthCheck.ts` — diagnostica sanitaria

---

## Perché SQLite?

OmniRoute ha scelto SQLite anziché PostgreSQL/MySQL per diversi motivi:

| Fattore           | SQLite                                      | PostgreSQL                              |
| ----------------- | ------------------------------------------- | --------------------------------------- |
| **Distribuzione** | Integrato — nessun server separato          | Richiede la configurazione di un server |
| **Crittografia**  | A livello applicativo (AES-256-GCM)         | TDE integrata                           |
| **Prestazioni**   | Più veloce per carichi piccoli/medi         | Migliore per molte scritture simultanee |
| **Concorrenza**   | La modalità WAL consente letture simultanee | MVCC completo                           |
| **Backup**        | Copia di un singolo file                    | `pg_dump` o snapshot del file system    |
| **Caso d'uso**    | Installazione per utente, integrata         | SaaS multi-tenant                       |

Per le distribuzioni **a singolo utente e a singola istanza** (il caso d'uso principale di OmniRoute), SQLite è più semplice e veloce.

### Journaling WAL

`core.ts` apre il database in **modalità WAL (Write-Ahead Logging)**:

```ts
// src/lib/db/core.ts
db.pragma("journal_mode = WAL");
db.pragma("busy_timeout = 2000");
db.pragma("synchronous = NORMAL");
db.pragma(`cache_size = -${DEFAULT_DATABASE_SETTINGS.optimization.cacheSize}`);
```

WAL consente **letture simultanee** durante le scritture, aspetto importante per la dashboard, che esegue query mentre vengono registrate le richieste.

La dimensione predefinita della cache è **65.536 KiB (64 MiB)**. SQLite interpreta un valore negativo di
`cache_size` come limite massimo approssimativo in KiB e alloca le pagine su richiesta.
**Impostazioni > Sistema e archiviazione > Dimensione cache** accetta valori interi da **1 a
1.000.000 KiB**; il salvataggio dell'impostazione la applica alla connessione attiva del database
e OmniRoute ripristina il valore memorizzato all'avvio.

---

## Posizione del database

Il file SQLite viene archiviato in:

| Sistema operativo | Percorso                                                      |
| ----------------- | ------------------------------------------------------------- |
| Linux             | `~/.omniroute/storage.sqlite`                                 |
| macOS             | `~/.omniroute/storage.sqlite`                                 |
| Windows           | `%USERPROFILE%\.omniroute\storage.sqlite`                     |
| Docker            | `/app/data/storage.sqlite` (configurabile tramite `DATA_DIR`) |

File associati:

- `storage.sqlite-wal` — log write-ahead
- `storage.sqlite-shm` — file di memoria condivisa
- `call_logs/` — artefatti dei payload delle richieste (se abilitati)

**Per sostituire la posizione predefinita:**

```bash
DATA_DIR=/custom/path omniroute
```

---

## Architettura del modulo di dominio

Il codice del database di OmniRoute risiede nei moduli TypeScript di primo livello in `src/lib/db/`. Ogni modulo di dominio:

- Possiede una o più tabelle specifiche
- Esporta le funzioni CRUD digitate
- Non toccare mai le tabelle di un altro modulo
- Utilizza `getDbInstance()` da `core.ts` per accedere a DB

### Moduli DB di primo livello

Di seguito è riportato un esempio dei moduli principali; vedere la directory `src/lib/db/` per l'elenco completo:

| Modulo                  | Tabelle                                                        | Responsabilità                                                                                |
| ----------------------- | -------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `providers.ts`          | `provider_connections`                                         | OAuth/API registrazione e credenziali del fornitore di chiavi                                 |
| `models.ts`             | `key_value` (dati del modello)                                 | Definizioni del modello, funzionalità, prezzi                                                 |
| `combos.ts`             | `combos`                                                       | Configurazioni e ordinamenti di routing combinati                                             |
| `apiKeys.ts`            | `api_keys`                                                     | API ciclo di vita delle chiavi, ambiti, monitoraggio delle quote                              |
| `settings.ts`           | `key_value`, `api_keys`, `combos`                              | Configurazione del sistema e negozio KV condiviso                                             |
| `backup.ts`             | —                                                              | Backup delle operazioni export/import                                                         |
| `proxies.ts`            | `proxy_registry`, `proxy_assignments`, `provider_connections`  | Configurazioni proxy e regole di routing                                                      |
| `prompts.ts`            | `prompt_templates`                                             | Modelli di prompt riutilizzabili, controllo delle versioni                                    |
| `webhooks.ts`           | `webhooks`                                                     | Sottoscrizioni e log di webhook basati sugli eventi                                           |
| `detailedLogs.ts`       | `request_detail_logs`                                          | Registrazione di controllo per richiesta (opzionale, volume elevato)                          |
| `domainState.ts`        | `domain_*`                                                     | Budget di dominio, interruttori automatici, blocchi, catene di fallback, cronologia dei costi |
| `registeredKeys.ts`     | `registered_keys`, `account_key_limits`, `provider_key_limits` | Chiavi API autorizzate per MCP/A2A                                                            |
| `quotaSnapshots.ts`     | `quota_snapshots`                                              | Utilizzo storico delle quote                                                                  |
| `modelComboMappings.ts` | `model_combo_mappings`                                         | Mappare i modelli sulle impostazioni predefinite combinate                                    |
| `cliToolState.ts`       | `cli_tool_state`                                               | Stato persistente specifico della CLI                                                         |
| `encryption.ts`         | —                                                              | Aiutanti per i campi encrypting/decrypting                                                    |
| `readCache.ts`          | —                                                              | Cache in memoria per operazioni di lettura pesante                                            |
| `secrets.ts`            | `key_value` (voci crittografate)                               | Archiviazione segreta crittografata                                                           |
| `stateReset.ts`         | —                                                              | stato Wipe/reset DB per i test                                                                |
| `contextHandoffs.ts`    | `context_handoffs`                                             | Contesto della sessione per il passaggio dell'agente                                          |
| `usage*.ts`             | `usage_history`, `call_logs`, `proxy_logs`                     | Monitoraggio dell'utilizzo                                                                    |
| `compression*.ts`       | `compression_settings`, `compression_combos`                   | Configurazione di compressione                                                                |

### Confini del modulo

Una regola architettonica fondamentale:** i moduli non accedono direttamente alle tabelle degli altri** . Per lavorare con i dati di un altro modulo, importa la funzione da quel modulo.

```ts
// ❌ WRONG: direct SQL from another module
db.prepare("SELECT * FROM provider_connections").all();

// ✅ RIGHT: use the providers module function
import { listProviders } from "@/lib/db/providers";
const providers = await listProviders();
```

Questa regola viene applicata dalla revisione del codice — non esiste un controllo statico, ma le violazioni vengono contrassegnate.

---

## Schema di base

`core.ts` definisce le tabelle di base in `SCHEMA_SQL` e le crea quando apre il database, prima dell'esecuzione delle migrazioni. La migrazione `001_initial_schema.sql` viene pertanto registrata come già applicata.

### Tabelle principali

| Tavolo                     | Scopo                                          | Colonne chiave                                                          |
| -------------------------- | ---------------------------------------------- | ----------------------------------------------------------------------- |
| `provider_connections`     | Credenziali del fornitore (crittografate)      | `id`, `provider`, `auth_type`, `api_key`, `is_active`                   |
| `provider_nodes`           | Informazioni sul routing del nodo del provider | `id`, `type`, `name`, `base_url`, `created_at`                          |
| `key_value`                | Negozio generale KV                            | `namespace`, `key`, `value`                                             |
| `combos`                   | Definizioni di combinazioni di routing         | `id`, `name`, `data`, `sort_order`                                      |
| `api_keys`                 | chiavi API per il gateway                      | `id`, `name`, `key`, `machine_id`, `allowed_models`                     |
| `db_meta`                  | Metadati del database                          | `key`, `value`                                                          |
| `usage_history`            | Richiedi record di utilizzo                    | `id`, `provider`, `model`, `tokens_input`, `tokens_output`, `timestamp` |
| `call_logs`                | Richiedi payload e risposte                    | `id`, `timestamp`, `status`, `model`, `provider`, `latency_ms`          |
| `proxy_logs`               | Registri delle richieste proxy                 | `id`, `timestamp`, `proxy_type`, `status`, `provider`                   |
| `domain_fallback_chains`   | Catene da modello a fornitore                  | `model`, `chain`                                                        |
| `domain_budgets`           | Budget di spesa per dominio                    | `api_key_id`, `daily_limit_usd`, `warning_threshold`, `reset_interval`  |
| `domain_budget_reset_logs` | Cronologia di reimpostazione del budget        | `id`, `api_key_id`, `reset_interval`, `previous_spend`, `reset_at`      |
| `domain_cost_history`      | Monitoraggio dei costi per dominio             | `id`, `api_key_id`, `cost`, `timestamp`                                 |
| `domain_lockout_state`     | Stato limite di velocità del dominio           | `identifier`, `attempts`, `locked_until`                                |
| `domain_circuit_breakers`  | Stato dell'interruttore per dominio            | `name`, `state`, `failure_count`, `last_failure_time`                   |
| `semantic_cache`           | cache delle risposte LLM                       | `id`, `signature`, `model`, `prompt_hash`, `response`                   |
| `quota_snapshots`          | Istantanee storiche delle quote                | `id`, `provider`, `connection_id`, `window_key`, `remaining_percentage` |
| `key_templates`            | modelli di chiavi API                          | `id`, `name`, `revision`, `schema_version`, `policy`                    |

### Tabelle aggiuntive (aggiunte da migrazioni successive)

Le migrazioni successive aggiungono tabelle come:

- `cli_tool_state` (migrazione 011) — CLI stato dello strumento
- tabelle `mcp_*` controllo del server — MCP
- tabelle `a2a_*` — A2A stato dell'attività
- tabelle `usage_*` monitoraggio dell'utilizzo di —
- Tabelle `plugin_*` Sistema di plugin —
- `skill_executions` — cronologia di esecuzione delle abilità
- tabelle `memory_*` sistema di memoria —
- tabelle `compression_*` sistema di compressione —
- tabelle `webhook_*` registro di consegna del webhook —
- tabelle `acp_*` — Protocollo client agente
- tabelle `oneproxy_*` — 1proxy marketplace
- Collegamenti dell'ambito proxy `proxy_assignments` —
- Metadati degli artefatti del registro chiamate `detailed_call_artifacts` —
- Controllo degli avvisi di quota `quota_alert_history` —
- `command_code_auth_sessions` — Codice comando OAuth sessioni

L'elenco completo delle tabelle è in `src/lib/db/migrations/`.

---

## Migrazioni

OmniRoute utilizza** migrazioni con versione e idempotenti** in `src/lib/db/migrations/`. Ogni migrazione è un singolo file SQL. Coesistono due formati di denominazione; la versione registrata in `_omniroute_migrations` è il prefisso numerico.

### Denominazione della migrazione

| Formato                                          | Esempio                              | Usato per                                                                                                                                                                     |
| ------------------------------------------------ | ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NNN_description.sql` (esattamente 3 cifre)      | `241_seen_models.sql`                | La vecchia serie `001`–`241`. Bloccato quando è arrivato il formato timestamp (`240` e `241` sono stati uniti appena prima): nessun nuovo file ottiene un numero sequenziale. |
| `YYYYMMDDHHMMSS_description.sql` (14 cifre, UTC) | `20261113120000_add_usage_index.sql` | Ogni migrazione creata dal 13-11-2026 in poi.                                                                                                                                 |

Perché il cambiamento: con i numeri sequenziali, PRs parallelo sceglieva lo stesso numero successivo e tutti tranne uno dovevano rinumerare prima di fondersi. Un timestamp UTC fornisce a ogni PR la propria versione.

Regole per il formato timestamp (applicate da `npm run check:migration-numbering`, condivise con il generatore in `scripts/check/lib/migrationNaming.mjs`):

- Il timestamp è una data e un'ora UTC reali, non precedenti a `20261113000000` e non più di 10 minuti nel futuro.
- La descrizione è `snake_case` minuscola che inizia con una lettera (`a-z`, `0-9`, `_` singolo tra le parole), al massimo 80 caratteri.
- Due file con lo stesso timestamp sono duplicati.
- La regola del non-gap si applica solo alla vecchia serie: deve esistere ogni numero da `001` a `241`, ad eccezione dei gap noti `026`, `055` e `121`. L'eliminazione `241` (o di qualsiasi vecchio file) non supera il gate. `001` e `241` non possono mai essere aggiunti alla lista consentita `KNOWN_GAPS`. I file con timestamp non creano mai un intervallo.
- Ogni voce in `src/lib/db/migrations/` deve essere un file normale con un nome `.sql` minuscolo valido. Una directory, un collegamento simbolico, un file `.SQL` o `.sql.bak`, un file nascosto o un nome con uno spazio non supera il cancello, perché il corridore lo salterebbe silenziosamente o si bloccherebbe all'avvio.

**Applicare l'ordine.** Il corridore ordina in base al valore numerico del prefisso, non in base al testo: prima i vecchi file `001`–`241`, quindi i file con timestamp in ordine di timestamp, quindi qualsiasi directory con spazio dei nomi registrata con `OMNIROUTE_EXTRA_MIGRATIONS_DIRS` (versioni come `ee-001`). Una migrazione in sospeso è qualsiasi file la cui versione non è in `_omniroute_migrations`, quindi una migrazione da un ramo più vecchio che si unisce dopo uno più recente si applica ancora ai database esistenti.

**Il timestamp è l'ordine di creazione, non l'ordine di unione.** Se la tua migrazione dipende da una tabella o colonna creata da una migrazione con a** più recente** timestamp (ad esempio, uno da un altro PR che si è unito per primo), un nuovo database eseguirebbe prima il tuo e fallirebbe. Mentre il tuo PR è ancora aperto, rigenera il nome del file con `npm run db:new-migration` in modo che ottenga un timestamp più recente o rendilo indipendente. `npm run test:migrations:fresh` applica ogni migrazione a un database vuoto e lo rileva.

### Una migrazione unita non viene mai eliminata o rinominata

Una volta che un file di migrazione si trova su un ramo di rilascio o `main`, è già stato eseguito su database di omologhi e sviluppatori, su installazioni VPS e nella sincronizzazione aziendale. Da allora in poi:

- **Non cancellarlo mai.** Le nuove installazioni perderebbero il proprio schema mentre i database aggiornati lo manterrebbero.
- **Non rinominarlo mai.** La versione in `_omniroute_migrations` non corrisponderebbe più a un file, quindi ogni database che già lo applicava lo eseguirebbe di nuovo. SQL non idempotente duplica quindi i dati o interrompe l'avvio.
- **Hai bisogno di uno schema diverso?** Crea una nuova migrazione con `npm run db:new-migration`.

La ridenominazione è sicura solo per un file che non è stato ancora unito, come nel caso a cui fanno riferimento i suggerimenti del gate. Un tag di rilascio non cambia nulla qui: ogni push a un ramo `release/v*` pubblica l'immagine Docker `:next` e viene eseguito sull'omologo, sulle installazioni VPS e sulla sincronizzazione Enterprise, quindi una migrazione unita è stata eseguita su database reali prima che esista qualsiasi tag `vX.Y.Z`. Il cancello fallisce ogni rimozione di un file di base, taggato o meno.

- **Annullamento di una migrazione unita.** Uno `git revert` che elimina il file fallisce il gate. Conserva il file e annulla il suo schema in una nuova migrazione: `npm run db:new-migration -- <description>`, with `DROP TABLE IF EXISTS`, `DROP INDEX IF EXISTS` e così via. I database aggiornati e nuovi terminano quindi con lo stesso schema.
- **L'unica ridenominazione accettata: una voce di compatibilità e contenuto identico.** Se un file unito deve essere spostato (ad esempio, due file uniti condividono un timestamp e il corridore si ferma con una collisione di versioni), rinomina quello successivo senza toccare il suo SQL e aggiungi `{ fromVersion, fromName, toVersion, toName }` a `RENAMED_MIGRATION_COMPATIBILITY` in `src/lib/db/migrationRunner/constants.ts`. I database che applicavano la versione precedente spostano la riga `_omniroute_migrations` invece di eseguire nuovamente il file. Il gate avvisa di tale ridenominazione ed esegue sempre il controllo di commutazione su di esso, qualunque sia il nuovo timestamp: le nuove installazioni applicano il file nella sua nuova posizione, i database aggiornati no, quindi scegli un nuovo timestamp vicino a quello vecchio. Il gate non riesce a rinominare se il contenuto è cambiato (una modifica dello schema viene comunque applicata in una nuova migrazione) o se il file di destinazione della voce non è sul disco.
- **Non rinominare mai con lo stesso timestamp.** Una ridenominazione che mantiene il timestamp e modifica solo la descrizione fallisce il gate, con o senza una voce. Con una voce il cui `toVersion` è uguale al suo `fromVersion`, il corridore elimina la vecchia riga `_omniroute_migrations` e applica nuovamente il file su ogni database che già lo eseguiva. Senza una voce, il runner tiene traccia solo della versione: salta il file su quei database (il nuovo contenuto non viene mai eseguito lì) e registra un errore di rinumerazione ad ogni avvio. Utilizza un altro timestamp più una voce di compatibilità oppure mantieni il nome.
- **Il cancello controlla che il file rinominato non venga eseguito nuovamente.** Per ogni ridenominazione coperta, il gate passa il nuovo nome del file al controllo di commutazione con `--must-not-apply`. Il controllo avvia il database aggiornato con il corridore reale e se il corridore applica nuovamente quel file (ad esempio, perché la voce ha una versione o un nome errato o perché il parser di testo del cancello legge `constants.ts` in modo diverso da TypeScript), il cancello fallisce con `migration renomeada rodaria de novo` e ti chiede di controllare le versioni e i nomi vecchi e nuovi della voce.

### Ciò che il cancello confronta con la base

Nelle richieste pull e nelle esecuzioni della coda di unione, `npm run check:migration-numbering` confronta `src/lib/db/migrations/` sul disco con la stessa directory sul ramo base. La base è, in questo ordine: `--base-latest-tag`, `--base <ref>`, la variabile `MIGRATION_BASE_REF` o, quando `GITHUB_EVENT_NAME` è `pull_request`, `pull_request_target` o `merge_group`, il primo genitore del commit di unione, `merge_group.base_sha` del payload dell'evento o `git merge-base HEAD origin/$GITHUB_BASE_REF`. In una richiesta pull o in un'esecuzione di code di unione senza base risolvibile, il gate fallisce. Al di fuori CI senza `--base` stampa `comparação com a base: pulada (sem --base)` e salta queste regole.

`--base-latest-tag` viene confrontato con il tag di rilascio più recente (`vX.Y.Z` in ordine semestrale; i tag con suffisso come nightlies non contano) che è nella storia di `HEAD`, con le stesse regole di `--base`. Release-Green (`scripts/quality/validate-release-green.mjs`) esegue il gate in questo modo, poiché le esecuzioni push e pianificate non hanno una base di richieste pull e un'unione può terminare senza una nuova esecuzione CI. Senza tag di rilascio nella cronologia il gate fallisce; esegui `git fetch --tags` (in CI, `actions/checkout` con `fetch-depth: 0` porta i tag).

| Modifica sulla richiesta pull                                                                                          | Risultato                                                                                                                                                                                                                                                                                                                                                                                               |
| ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Un file esistente sulla base viene rinominato con una voce `RENAMED_MIGRATION_COMPATIBILITY`                           | **Avvertimento** se il contenuto è identico e il controllo di commutazione viene eseguito qualunque sia il nuovo timestamp; fallisce se la nuova posizione modifica lo schema finale (annulla la ridenominazione o seleziona un altro nuovo timestamp in cui commuta) o se il corridore applicherebbe nuovamente il file rinominato su un database aggiornato.** Fallisce** se il contenuto è cambiato. |
| Un file esistente sulla base viene rinominato mantenendo il suo timestamp (cambia solo la descrizione)                 | **Fallisce** , con o senza una voce: il corridore la applicherà nuovamente (con la voce) o la salterà per versione (senza una). Utilizza un altro timestamp più una voce di compatibilità oppure mantieni il nome.                                                                                                                                                                                      |
| Un file esistente sulla base viene cancellato o rinominato senza voce                                                  | **Fallisce** , indipendentemente dal fatto che il file sia o meno in un tag di rilascio. Per annullarlo, ripristina il file con `git checkout <base> -- src/lib/db/migrations/<file>`; per ripristinarne lo schema, aggiungi una nuova migrazione con `DROP ... IF EXISTS`.                                                                                                                             |
| Un file esistente sulla base ha contenuti diversi                                                                      | **Avvertimento** (un'annotazione `::warning` in GitHub Actions) e viene eseguito il controllo della commutazione. Fallisce se la modifica cambia lo schema finale, perché i database aggiornati non applicano nuovamente il file modificato: inserisci la modifica in una nuova migrazione. Una modifica innocua (un commento, `IF NOT EXISTS`) avvisa solo.                                            |
| Viene aggiunto un file con timestamp con un timestamp non più recente di quello più recente della base                 | Esegue il controllo di commutazione, descritto di seguito.                                                                                                                                                                                                                                                                                                                                              |
| Un file `NNN_` di vecchio formato viene aggiunto con un numero sotto il file di vecchio formato più recente della base | **Fallisce** , anche se `KNOWN_GAPS` viene modificato nella stessa richiesta pull: la vecchia serie è congelata, crea la migrazione con `npm run db:new-migration`. Sono accettati file di vecchio formato sopra quello più recente della base (una richiesta pull da `release/v*` a `main` ).                                                                                                          |
| Un file fuori ordine, modificato o rinominato contiene istruzioni `INSERT`, `UPDATE`, `DELETE` o `REPLACE`             | **Avvertimento** : il controllo della commutazione non confronta i dati, quindi verifica se l'ordine in cui i database aggiornati e nuovi lo applicano modifica il risultato.                                                                                                                                                                                                                           |

Un'esecuzione del controllo di commutazione copre insieme i file fuori ordine, quelli modificati e quelli rinominati.

Il controllo di commutazione (`scripts/check/migration-commutation.ts`) crea due database temporanei con il percorso di installazione reale: an** aggiornato** uno (avviare con le migrazioni di base, quindi riavviare sullo stesso file con le migrazioni della richiesta pull) e a** fresco** uno (un avvio con le migrazioni della richiesta pull). Confronta gli schemi risultanti: tabelle e colonne (ignorando l'ordine delle colonne), vincoli UNIQUE / PRIMARY KEY e FOREIGN KEY, il testo `CREATE TABLE` normalizzato di ciascuna tabella (che copre vincoli CHECK, regole di confronto, colonne generate e opzioni di tabella), indici, trigger e visualizzazioni. I dati della riga non vengono confrontati. Se corrispondono, il gate stampa che il file è fuori servizio ma commuta e passa. Se differiscono, il gate fallisce con la differenza e un suggerimento per il caso: per un file fuori ordine, rigenerare il suo nome con `npm run db:new-migration`, che è sicuro perché il file non è ancora stato unito; per un file di base modificato, ripristinare il contenuto di base e inserire la modifica in una nuova migrazione; per un file rinominato, annulla la ridenominazione o scegli un altro nuovo timestamp in cui commuta, mai lo stesso timestamp con un altro nome. Se il controllo stesso non può essere eseguito, il gate fallisce in CI e avvisa solo localmente. Per un file di base modificato, il database aggiornato viene creato con il contenuto di base di quel file e il secondo avvio lo salta perché la sua versione è già registrata. Per un file rinominato, il database aggiornato viene creato con il file con il vecchio nome e il secondo avvio sposta la riga `_omniroute_migrations` attraverso la voce di compatibilità invece di eseguirla nuovamente; il gate passa il nuovo nome con `--must-not-apply`, quindi il controllo fallisce se lo applica il secondo avvio. Se la migrazione di una richiesta pull non viene applicata al percorso aggiornato, ovvero dopo ogni migrazione di base (indipendentemente dal fatto che fallisca o meno anche in una nuova installazione), il gate segnala `migration do PR não aplica` e chiede di correggere SQL rispetto allo schema corrente della base; se il file dipende da un'altra migrazione di richiesta pull con un timestamp successivo, rigenerarne il nome con `npm run db:new-migration`.

Per eseguire lo stesso confronto localmente, passare esplicitamente la base, ad esempio `npm run check:migration-numbering -- --base origin/<base-branch>` o `npm run check:migration-numbering -- --base-latest-tag` per confrontare con l'ultima versione.

### Conversione di una migrazione `NNN` di Open PR

Una richiesta pull aperta prima dello switch può ancora contenere un file sequenziale come `242_add_widgets.sql`. I vecchi numeri sopra `241` vengono rifiutati, quindi convertili prima di unirli:

1. **Rinominare il file con il generatore, mantenendo la descrizione.** Esegui `npm run db:new-migration -- <same description>` per ottenere il nuovo nome, sposta SQL al suo interno ed elimina il vecchio file `NNN_`. La descrizione deve rimanere identica: la voce di compatibilità riportata di seguito corrisponde ad essa.
2. **Aggiungi una voce di compatibilità se un database persistente eseguiva il vecchio numero.** Se qualsiasi database conservato (omologo, VPS, installazione di un collaboratore) ha eseguito una build di PR con il file `NNN_`, aggiungi `{ fromVersion: "<NNN>", fromName: "<description>", toVersion: "<YYYYMMDDHHMMSS>", toName: "<description>" }` a `RENAMED_MIGRATION_COMPATIBILITY` in `src/lib/db/migrationRunner/constants.ts`. Questo è** richiesto per `237` a `241`** : quegli slot ora contengono i canonici `237_usage_history_calculated_cost.sql`, `238_codex_connection_fences.sql`, `239_call_logs_pending_detail_index.sql`, `240_provider_node_custom_json_config.sql` e `241_seen_models.sql`, e senza la voce tale database salta per sempre la migrazione canonica ed esegue nuovamente quella convertita. Funziona anche per uno slot che rimane vuoto, come `242`, quando la destinazione è un timestamp. In caso di dubbi, aggiungi la voce. Il punto in cui lo aggiungi nell'array non ha importanza: quando lo slot di destinazione di una voce contiene ancora una riga che un'altra voce sposta (ad esempio `237` che tiene una riga PR mentre una riga `usage_history_calculated_cost` più vecchia attende di spostarsi in `237`), il corridore lascia che la voce attenda finché lo slot non è libero. Solo un conflitto reale, come uno slot occupato da una riga in cui nessuna voce si muove, o due voci che si scambiano gli slot, interrompe l'avvio con `Cannot reconcile ...`.
3. **Mantieni la SQL idempotente** (`CREATE TABLE IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`, `INSERT OR IGNORE`), perché la migrazione convertita potrebbe incontrare un database in cui esiste già il relativo schema.
4. **Sposta i casi speciali con chiave di versione.** Se PR ha aggiunto un caso per il suo vecchio numero in `isSchemaAlreadyApplied()` (`src/lib/db/migrationRunner.ts`) o in `OPTIONAL_FTS5_MIGRATION_VERSIONS` (`src/lib/db/migrationRunner/constants.ts`), cambia la chiave con il nuovo timestamp.

`tests/unit/db/codex-fence-migration-rename.test.ts` è un esempio funzionante di test per una migrazione rinominata.

### Backport ai rami prima dello switch

Non selezionare mai o eseguire il backport di un file `YYYYMMDDHHMMSS_` su un ramo precedente allo switch (ad esempio un ramo `release/v*` precedente). Il corridore ordina i nomi dei file come testo, quindi un file con timestamp verrebbe eseguito tra `201_` e `202_` su un nuovo database e il vecchio gate non comprende i prefissi di 14 cifre. Su un ramo di questo tipo, scrivi la modifica come file `NNN_` successivo di quel ramo, idempotente, quindi non è possibile operare quando la versione con timestamp arriva in seguito.

### Come vengono eseguite le migrazioni

All'avvio, `migrationRunner.ts`:

1. Crea la tabella `_omniroute_migrations` se non esiste
2. Query per migrazioni già applicate
3. Applica tutte le nuove migrazioni in ordine, ciascuna in una transazione
4. Registra ogni migrazione applicata con timestamp

```ts
// src/lib/db/migrationRunner.ts (simplified)
export async function runMigrations(db: SqliteDatabase, migrationsDir: string) {
  const applied = getAppliedMigrations(db);
  const available = readMigrationFiles(migrationsDir);

  for (const migration of available) {
    if (applied.includes(migration.id)) continue;
    db.transaction(() => {
      db.exec(migration.sql);
      recordAppliedMigration(db, migration.id);
    })();
  }
}
```

### Idempotenza

Le migrazioni devono esserlo** idempotente** — eseguirli due volte dovrebbe essere un'operazione vietata:

```sql
-- 004_proxy_registry.sql
CREATE TABLE IF NOT EXISTS proxy_registry (
  id TEXT PRIMARY KEY,
  host TEXT NOT NULL,
  port INTEGER NOT NULL,
  ...
);
```

Utilizzare liberamente le clausole `IF NOT EXISTS`, `IF EXISTS` e `OR IGNORE` / `OR REPLACE`.

### Aggiunta di una nuova migrazione

1. **Creare il file con il generatore** : `npm run db:new-migration -- <description>` (ad esempio `npm run db:new-migration -- add combo priority`). Scrive `src/lib/db/migrations/<YYYYMMDDHHMMSS>_<description>.sql` con l'ora UTC corrente e un'intestazione di commento, avanza di un secondo se viene preso il timestamp e non sovrascrive mai un file. Non scegliere un numero a mano.
2. **Usa DDL sicuro** : `CREATE TABLE IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`, `ALTER TABLE ... ADD COLUMN`
3. **Compila i dati con attenzione** : usa `UPDATE ... WHERE ...` per gestire le righe esistenti
4. **Controlla l'ordine e la denominazione** : `npm run test:migrations:fresh` (tutte le migrazioni su un database vuoto) e `npm run check:migration-numbering`. Il husky hook pre-commit esegue `check:migration-numbering` da solo quando il commit mette in scena un file sotto `src/lib/db/migrations/`, quindi un nome selezionato manualmente o formato in modo errato (ad esempio `242_x.sql`) fallisce il commit localmente con lo stesso messaggio CI stampato. L'hook controlla solo nomi, duplicati e le serie `001`–`241` congelate; il confronto con la base PR (migrazioni rimosse, rinominate o fuori ordine) viene ancora eseguito in CI
5. **Prova su una copia** : non eseguire mai migrazioni non testate in produzione
6. **Anche una tabella creata dal codice necessita di una migrazione** : se un modulo crea anche la tabella pigramente (`CREATE TABLE IF NOT EXISTS`, mantenuta come percorso di auto-riparazione), una migrazione deve crearla con lo stesso DDL. Altrimenti un'installazione pulita e un'installazione aggiornata finiscono con schemi diversi, a seconda se il percorso del codice è stato eseguito. `tests/unit/db/lazy-table-migration-guard.test.ts` esegue la scansione `src/` e `open-sse/` e fallisce su un `CREATE` pigro senza migrazione (#20557). Esempio: `src/lib/db/migrations/20261118120853_compression_run_telemetry.sql`.

Esempio:

```sql
-- 20261113120000_add_combo_priority.sql
ALTER TABLE combos ADD COLUMN priority INTEGER DEFAULT 100;
UPDATE combos SET priority = 100 WHERE priority IS NULL;
CREATE INDEX IF NOT EXISTS idx_combos_priority ON combos(priority);
```

> **Modifiche incompatibili con le versioni precedenti** (ad esempio, eliminare le colonne) sono complicati. OmniRoute NOT supporta il downgrade — una volta applicata la migrazione, la modifica dello schema è permanente. Pianifica di conseguenza.

---

## Crittografia a riposo

I campi sensibili (chiavi API, token OAuth, stringhe di connessione) vengono crittografati a riposo utilizzando**AES-256-GCM** .

### Come funziona

```ts
// src/lib/db/encryption.ts (simplified)
const key = deriveKeyFromPassphrase(passphrase, salt);
const iv = randomBytes(12);
const cipher = createCipheriv("aes-256-gcm", key, iv);
const encrypted = Buffer.concat([cipher.update(plaintext), cipher.final()]);
const authTag = cipher.getAuthTag();
return { encrypted, iv, authTag };
```

### Dove viene utilizzato

- `provider_connections.api_key` — crittografato a livello di applicazione
- `provider_connections.access_token`, `refresh_token`, `id_token` — crittografati a livello di applicazione
- voci `key_value` con `namespace = "secrets"` — crittografate a livello di applicazione
- `proxy_registry.password` — crittografato a livello di applicazione
- `webhooks.secret` — crittografato a livello di applicazione (la chiave con cui viene creata la firma del webhook)

Le password proxy e i segreti del webhook vengono crittografati quando vengono salvati con `STORAGE_ENCRYPTION_KEY` set. Le righe salvate prima che la chiave fosse impostata non vengono riscritte all'avvio: rimangono in chiaro finché non vengono modificate e salvate nuovamente, e continuano a funzionare nel frattempo. Per crittografare una vecchia riga, apri il proxy o il webhook nella dashboard e salvala di nuovo.

### Chiave di crittografia

La chiave di crittografia deriva da a** passphrase** (impostato tramite `STORAGE_ENCRYPTION_KEY` env var) e a** sale** (memorizzato nel DB). Entrambi sono necessari per decrittografare i dati.

```bash
# Generate a secure passphrase
openssl rand -hex 32

# Set in .env
STORAGE_ENCRYPTION_KEY=<your-key>
```

> **Critico** : Perdere la chiave di crittografia significa perdere l'accesso a tutti i dati crittografati.** Eseguire il backup della chiave separatamente dal database** .

### Cos'è NOT crittografato

Per motivi di prestazioni, quanto segue viene memorizzato in testo non crittografato:

- Nomi visualizzati dei fornitori
- Definizioni del modello (già pubbliche)
- Regole di percorso
- Record di utilizzo (no PII)

---

## Considerazioni sulla crittografia (v3.8.16+)

OmniRoute utilizza **`migrateLegacyEncryptedString()`** per gestire in modo trasparente due schemi di crittografia:

- **Legacy** (precedente alla v3.5.0): "crittografia" basata su XOR (non è vera crittografia)
- **Attuale**: AES-256-GCM con IV e tag di autenticazione appropriati

L'helper di migrazione rileva il formato legacy e, alla prima lettura, esegue nuovamente la crittografia con il nuovo schema. Ciò significa che è possibile aggiornare un database precedente senza perdere le credenziali.

---

## Cache di lettura

Per i dati letti frequentemente (modelli, provider, impostazioni), `readCache.ts` fornisce una **cache in memoria**:

```ts
// Memorizzato nella cache all'avvio, invalidato in fase di scrittura
const providers = await getCachedProviders(); // Veloce, in memoria
const fresh = await listProviders(); // Lento, accede al DB
```

| Entità memorizzata nella cache | Chiave della cache | TTL                 |
| ------------------------------ | ------------------ | ------------------- |
| `models`                       | `models:v1`        | Fino alla scrittura |
| `provider_connections`         | `providers:v1`     | Fino alla scrittura |
| `settings`                     | `settings:v1`      | Fino alla scrittura |
| `combos`                       | `combos:v1`        | Fino alla scrittura |

La cache viene invalidata a ogni scrittura nella tabella corrispondente.

---

## Backup e ripristino

### Backup manuale

```bash
# Use the CLI to create a local backup
omniroute backup create --name pre-migration

# Or via the API
curl -X PUT http://localhost:20128/api/db-backups \
  -H "Authorization: Bearer $MANAGEMENT_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name": "pre-migration"}'
```

Il file di backup include:

- Tutte le tabelle DB (serializzate su JSON)
- Artefatti del registro chiamate (base64-encoded, opzionale)
- Impostazioni + segreti (crittografati)
- Configurazione del plugin

### Ripristinare

```bash
# Via CLI
omniroute restore pre-migration

# Via API
curl -X POST http://localhost:20128/api/db-backups \
  -H "Cookie: auth_token=$DASHBOARD_SESSION" \
  -H "Content-Type: application/json" \
  -d '{"backupId": "db_2026-12-31T12-00-00-000Z_manual.sqlite"}'
```

> **Avvertimento** : Il ripristino sovrascrive l'intero DB. Arresta i client e qualsiasi altro processo che utilizza questa directory di dati, comprese le istanze di standby, prima di avviare un ripristino o un'importazione di backup SQLite. Mantenere tali processi interrotti fino al completamento dell'operazione.

Il ripristino online (`POST /api/db-backups`) e l'importazione SQLite (`POST /api/db-backups/import`) restituiscono HTTP 409 se rilevano un'altra connessione utilizzando il database SQLite nativo in modalità WAL (log write-ahead). Si tratta di un controllo ottimale, non di un blocco esclusivo della sostituzione del file. Potrebbe non essere presente un processo che ha aperto il file ma non ha eseguito la sua prima istruzione SQL, oppure uno che apre il file dopo il controllo finale. Non è disponibile per file non WAL o per il driver `sql.js`. Un ripristino o un'importazione riuscita non è la prova che altri processi siano stati interrotti.

### Backup automatizzati

```bash
# Enable automated daily backups via CLI
omniroute backup auto enable --cron "0 2 * * *" --retention 7
```

La pianificazione viene eseguita lato server da un processo in background che esegue un tick ogni 30 secondi (impostazione predefinita) e valuta l'espressione cron rispetto all'ora del server locale.

| Variabile                                   | Predefinito | Descrizione                                                                                                                            |
| ------------------------------------------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `OMNIROUTE_BACKUP_SCHEDULE_JOB_INTERVAL_MS` | `30000`     | Intervallo di spunta in ms (min `5000`). Deve essere inferiore a 60 s per rientrare in modo affidabile nel cron minuto corrispondente. |

### SQLite Backup a caldo

Per il backup senza tempi di inattività di uno DB live:

```bash
sqlite3 ~/.omniroute/storage.sqlite ".backup /backups/omniroute-hot.db"
```

Questo utilizza il backup online di SQLite API — sicuro per essere eseguito mentre OmniRoute è in esecuzione.

---

## Ottimizzazione delle prestazioni

### Modalità WAL

WAL è abilitato per impostazione predefinita. Per carichi di lavoro ad alta scrittura, considera:

```sql
PRAGMA wal_autocheckpoint = 1000;  -- Checkpoint every 1000 pages
```

OmniRoute non imposta `journal_size_limit`. Un checkpoint sposta i fotogrammi WAL nel file principale, ma il file WAL mantiene la dimensione massima allocata. La guardia `OMNIROUTE_WAL_GUARD_MAX_MB` avvisa ed esegue solo `wal_checkpoint(RESTART)`, che salta mentre un controllo dello stato, `VACUUM` o un lavoratore di lettura ha il file aperto; non è un limite alle dimensioni del disco.

### Indici

Indici chiave per le prestazioni (creati automaticamente dalle migrazioni):

- `idx_models_provider` — ricerche di modelli per fornitore
- Espansione del target combinato `idx_combo_targets_combo_id` —
- analisi dell'utilizzo di `idx_usage_history_api_key_timestamp` —
- monitoraggio delle quote `idx_quota_snapshots_api_key_window` —
- `idx_call_logs_timestamp` — query sul registro delle chiamate

Per aggiungere un nuovo indice, crea una migrazione:

```sql
-- 023_add_my_index.sql
CREATE INDEX IF NOT EXISTS idx_my_table_my_column ON my_table(my_column);
```

### I/O mappato in memoria

Per database molto grandi (> 10 GB), la mappatura della memoria può essere regolata tramite SQLite pragma:

```sql
-- Set via SQLite pragma (adjust in core.ts or runtime)
PRAGMA mmap_size = 268435456;  -- 256MB
```

### Compattazione

Le istanze OmniRoute di lunga durata beneficiano di `VACUUM` occasionale:

```bash
sqlite3 ~/.omniroute/storage.sqlite "VACUUM;"
```

Esegui mensilmente durante le finestre a basso traffico. (La modalità WAL riduce la necessità, ma non la elimina.)

Il server esegue anche `VACUUM` stesso, nella pianificazione della pagina Archiviazione o dal suo pulsante (`src/lib/db/vacuumScheduler.ts`). Un `VACUUM` completo viene eseguito in un processo figlio, quindi le richieste e `/healthz` continuano a funzionare, ma SQLite mantiene il blocco di scrittura fino al termine:** le scritture falliscono nel frattempo** , inclusa la cronologia di utilizzo, i registri delle richieste e le impostazioni. Per questo motivo:

- Le credenziali aggiornate, l'utilizzo del limite dei token, la spesa del budget e il tempo di recupero o l'ultimo errore di un account vengono salvati al termine della `VACUUM`. Fino ad allora un limite non conta tale utilizzo e un account che ha rifiutato una richiesta può essere riprovato con quella successiva.
- I limiti USD per tasto leggono la cronologia di utilizzo. Le sue scritture vengono ritentate per circa 30 secondi e poi eliminate, quindi la maggior parte dell'utilizzo da uno `VACUUM` più lungo non viene mai conteggiato.
- L'ultimo utilizzo di un account o di una chiave API, il pin di affinità della sessione e il modello di combinazione utilizzata in una sessione non vengono salvati, quindi il round robin può selezionare nuovamente lo stesso account.
- Dopo uno `401` una richiesta attende fino a 30 secondi per `VACUUM` prima di provare con l'account successivo.
- Una richiesta che contiene un lease di connessione esclusivo fallisce perché il lease non può essere controllato.
- Gli aggiornamenti OAuth vengono trattenuti durante `VACUUM` perché alcuni provider accettano ciascun token di aggiornamento solo una volta e quello nuovo non può essere salvato. Un account il cui token di accesso scade nel frattempo non può essere utilizzato fino al termine dello `VACUUM`.
- Una `VACUUM` viene fermata dopo 24 ore. SQLite quindi scarta la ricostruzione parziale.
- Su un database di 128 MiB o più il programma non avvia mai uno `VACUUM` completo. Registra un avviso e lascia la richiesta in sospeso. Avvialo dalla pagina Archiviazione in una finestra silenziosa oppure eseguilo offline con il server arrestato, senza perdere scritture. La pagina chiede prima conferma.
- Un database che è già `auto_vacuum = INCREMENTAL`, senza altra modalità salvata, non necessita `VACUUM` completo; la pianificazione recupera un batch delimitato di pagine di qualsiasi dimensione.
- Il salvataggio di una modalità `auto_vacuum` diversa non ricostruisce il file. La modifica viene registrata e applicata dal successivo `VACUUM` completo; fino ad allora la pagina Archiviazione mostra la modalità ancora utilizzata dal file. Per convertire offline un database di grandi dimensioni:

  ```bash
  sqlite3 ~/.omniroute/storage.sqlite "PRAGMA auto_vacuum = INCREMENTAL; VACUUM;"
  ```

- Una nuova dimensione di pagina viene applicata al salvataggio solo al di sotto di 128 MiB.

Consentire uno spazio libero su disco pari a circa il doppio della dimensione del database, per la copia temporanea di SQLite e WAL.

---

## Controllo dello stato di salute

`src/lib/db/healthCheck.ts` fornisce** Diagnostica dell'integrità a livello di DB** :

Entrambi i verbi richiedono l'autenticazione (`401` altrimenti). solo diagnosi `GET` ; `POST` esegue lo stesso controllo con `autoRepair` abilitato.

```bash
GET  /api/db/health   # diagnose
POST /api/db/health   # diagnose + repair
```

La risposta è la `DbHealthCheckResult` prodotta da `runDbHealthCheck()` (`src/lib/db/healthCheck.ts`):

```json
{
  "isHealthy": false,
  "issues": [
    {
      "type": "broken_reference",
      "table": "domain_budgets",
      "description": "Domain budgets referenced API keys that no longer exist.",
      "count": 2
    }
  ],
  "repairedCount": 0,
  "backupCreated": false,
  "autoRepair": false,
  "checkedAt": "2026-08-18T09:00:00.000Z",
  "driver": { "name": "better-sqlite3", "degraded": false }
}
```

| Campo             | Senso                                                                                                                                                                    |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `isHealthy`       | `true` quando `issues` è vuoto. `driver` non lo influenza mai.                                                                                                           |
| `issues[].type`   | Uno tra `integrity_check_failed`, `broken_reference`, `stale_snapshot`, `invalid_state`.                                                                                 |
| `repairedCount`   | Righe riparate durante questa esecuzione; sempre `0` quando `autoRepair` è falso.                                                                                        |
| `backupCreated`   | Se è stato eseguito un backup prima della riparazione.                                                                                                                   |
| `checkedAt`       | ISO timestamp condiviso dalla corsa e da qualsiasi nota di riparazione che scrive.                                                                                       |
| `driver.name`     | SQLite driver che serve il database controllato.                                                                                                                         |
| `driver.degraded` | `true` quando le scritture non sono supportate in modo duraturo dal file di database — il fallback `sql.js` WASM (persistenza del file intero) o un database in memoria. |

Lo stesso payload viene restituito dallo strumento `omniroute_db_health_check` MCP.

Il controllo viene eseguito anche all'avvio e, per impostazione predefinita, ogni 6 ore. `OMNIROUTE_DB_HEALTHCHECK_INTERVAL_MS` cambia l'intervallo; `0` disattiva il controllo periodico. Tranne che all'avvio su un database inferiore a 128 MiB, viene eseguito in un processo figlio e viene arrestato dopo 30 minuti. I database `sql.js` fallback e in-memory non hanno processi figli: lì il controllo blocca il server e non ha limiti di tempo. Un database `sql.js` di qualsiasi dimensione viene controllato prima della prima richiesta, a meno che `DB_HEALTHCHECK_STARTUP_DEFERRED_ENABLED` non sia attivo. Il registro mostra l'inizio, la dimensione del database, la durata e qualsiasi problema riscontrato. Un ripristino del backup viene rifiutato mentre è in esecuzione un controllo o uno `VACUUM`.

Esegui `PRAGMA integrity_check` per rilevare la corruzione:

```bash
sqlite3 ~/.omniroute/storage.sqlite "PRAGMA integrity_check;"
# Should print: ok
```

Se restituisce qualcosa di diverso da `ok`,** smettere immediatamente di utilizzare il database** e ripristinare dal backup.

---

## Ripristino di emergenza

### Scenario 1: file WAL perso

Manca il file `-wal` ma `-shm` e DB principale sono intatti:

```bash
# Recovers automatically on next open
omniroute
```

Se SQLite non riesce a eseguire il ripristino automatico:

```bash
sqlite3 ~/.omniroute/storage.sqlite ".recover" > recovered.sql
sqlite3 recovered.db < recovered.sql
mv recovered.db ~/.omniroute/storage.sqlite
```

### Scenario 2: file DB principale danneggiato

Quando OmniRoute non riesce a leggere `storage.sqlite`, rinomina il file in `storage.sqlite.probe-failed-<timestamp>`, interrompe l'apertura del database e nomina il file nell'errore. Nulla viene eliminato e nessun database vuoto viene sostituito.

Se hai un backup effettuato con `omniroute backup create` o `omniroute backup auto enable`, arresta OmniRoute e ripristinalo:

```bash
omniroute restore --list
omniroute restore <backup-id>
```

Altrimenti, utilizza una delle copie automatiche che il server conserva in `db_backups/`. L'errore nomina quello più recente che si apre e contiene dati. Con OmniRoute interrotto:

```bash
cd ~/.omniroute
rm -f storage.sqlite storage.sqlite-wal storage.sqlite-shm
cp db_backups/<copy-named-in-the-error> storage.sqlite
```

Conserva il file `storage.sqlite.probe-failed-*` finché non avrai controllato i tuoi dati. Per iniziare invece con un database vuoto, sposta il file in un'altra cartella e avvia OmniRoute.

`omniroute sync pull [outPath]` scarica solo un archivio `.tar.gz` completo da un server in esecuzione (`GET /api/db-backups/exportAll`, credenziali dell'operatore richieste); non ripristina nulla.

### Scenario 3: chiave di crittografia persa

**Nessun recupero possibile** senza la chiave. I campi crittografati sono illeggibili. Aggiungi nuovamente tutti i fornitori manualmente con nuove credenziali.

> **Mitigazione** : eseguire sempre il backup della chiave di crittografia separatamente, preferibilmente in un gestore di password o KMS.

### Scenario 4: disco pieno

SQLite restituirà errori `SQLITE_FULL`. Spazio libero su disco, quindi:

```bash
# Checkpoint WAL to free up space
sqlite3 ~/.omniroute/storage.sqlite "PRAGMA wal_checkpoint(TRUNCATE);"
```

---

## Operazioni comuni

### Ispezionare una tabella

```bash
sqlite3 ~/.omniroute/storage.sqlite "SELECT * FROM api_keys LIMIT 5;"
```

### Contare le righe in tutte le tabelle

```bash
sqlite3 ~/.omniroute/storage.sqlite <<EOF
SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%';
EOF
```

### Reimposta (cancella) tutti i dati

```bash
# Stop OmniRoute first
omniroute stop

# Delete the DB file, and any unreadable one kept as storage.sqlite.probe-failed-*
rm ~/.omniroute/storage.sqlite*

# Restart (will recreate empty DB)
omniroute
```

Per un** selettivo** reset (mantieni i provider, cancella l'utilizzo):

```bash
DELETE FROM usage_history WHERE timestamp < datetime('now', '-30 day');
DELETE FROM call_logs WHERE timestamp < datetime('now', '-30 day');
DELETE FROM proxy_logs WHERE timestamp < datetime('now', '-30 day');
```

### Esporta tabella singola

```bash
sqlite3 ~/.omniroute/storage.sqlite <<EOF
.mode csv
.output api_keys.csv
SELECT * FROM api_keys;
EOF
```

---

## Risoluzione dei problemi

### "Il database è bloccato"

Un altro processo mantiene un blocco di scrittura. È possibile:

- Attendere il completamento dell'altro processo (verificare con `lsof | grep storage.sqlite`)
- Terminare l'altro processo
- Se il problema persiste, riavviare OmniRoute

### "Vincolo di chiave esterna non soddisfatto"

Un modulo di dominio sta violando l'integrità referenziale. Verificare:

- Righe orfane nelle tabelle dipendenti
- Eliminazioni a cascata che non sono state propagate
- Una migrazione recente che ha modificato una chiave esterna

Eseguire `PRAGMA foreign_key_check;` per individuare le violazioni.

### "Memoria insufficiente"

L'I/O con mapping in memoria di SQLite sta superando il limite del sistema operativo. Ridurlo tramite un pragma di SQLite:

```sql
PRAGMA mmap_size = 134217728;  -- 128MB invece di 256MB
```

Oppure disabilitarlo:

```sql
PRAGMA mmap_size = 0;
```

### "Migrazione non riuscita durante l'esecuzione"

La migrazione è stata eseguita in una transazione, quindi dovrebbe essere stato effettuato il rollback. In caso contrario:

1. **Arrestare OmniRoute** (per impedire ulteriori tentativi)
2. **Verificare lo stato del database** con `sqlite3`
3. **Correggere manualmente** la migrazione parziale
4. **Eseguire nuovamente** OmniRoute (la migrazione verrà ritentata)

Per evitare questo problema, testare sempre prima le migrazioni su una copia.

---

## Vedi anche

- tabelle di utilizzo [USAGE_QUOTA_GUIDE.md](../guides/USAGE_QUOTA_GUIDE.md) —
- [MONITORING_GUIDE.md](./MONITORING_GUIDE.md) — monitoraggio dello stato
- [RELEASE_CHECKLIST.md](./RELEASE_CHECKLIST.md) — flusso di rilascio
- Fonte: `src/lib/db/`

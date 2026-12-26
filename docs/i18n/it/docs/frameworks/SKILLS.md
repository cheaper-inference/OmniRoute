# Skills Framework (Italiano)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **Fonte della verità:** `src/lib/skills/` e `src/app/api/skills/`

OmniRoute espone un framework di competenze estensibile che consente ai modelli linguistici (e agli operatori) di comporre funzionalità riutilizzabili — da letture di file system e richieste HTTP all'esecuzione di codice in modalità sandbox e competenze di mercato curate.

Una competenza è un'unità di lavoro con versione e definita da uno schema. OmniRoute può inserire competenze come definizioni di strumenti nelle richieste in uscita, intercettare le chiamate di strumenti di ritorno dal modello, eseguire il gestore corrispondente e, su richieste non in streaming con il ciclo di strumenti di proprietà del server attivato, restituire il risultato al modello in modo che la conversazione possa continuare (vedere [Streaming e ciclo di strumenti di proprietà del server](#streaming-and-the-server-owned-tool-loop) ). Il modello non vede mai l'implementazione — ma solo l'interfaccia dello strumento.

---

## Abilità dell'agente vs Abilità Omni

OmniRoute ha due sistemi di competenze distinti ma complementari:

| Dimensione             | **Abilità Omni** (questo documento)                                                | **Competenze dell'agente**                                                                      |
| :--------------------- | :--------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------- |
| Scopo                  | LLM tool injection + esecuzione sandbox                                            | Catalogo SKILL.md che gli agenti esterni possono scoprire e consumare                           |
| Fonte della verità     | mercato `src/lib/skills/` +                                                        | `src/lib/agentSkills/` + `skills/` directory                                                    |
| Modalità di esecuzione | Inserito nelle richieste in uscita, eseguito su eventi di chiamata dello strumento | Endpoint di rilevamento + REST/MCP/A2A del catalogo di ribasso statico                          |
| Chi lo usa             | OmniRoute stesso (routing combinato, chiamate LLM in entrata)                      | Agenti esterni, client MCP, orchestratori A2A                                                   |
| Contare                | Variabile (orientato al mercato)                                                   | 45 voci di catalogo (23 API + 21 CLI + 1 config)                                                |
| Formato                | `SkillDefinition` con il gestore dello schema + dello strumento                    | `SKILL.md` frontmatter + corpo del ribasso                                                      |
| Scoperta               | `/api/skills/*` REST + `omniroute_skills_*` MCP                                    | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP strumenti + A2A `list-capabilities` |

**Abilità Omni** sono il motore di esecuzione — e definiscono cosa OmniRoute _può fare_ quando LLM invoca uno strumento.

**Agent Skills** are the documentation catalog — they explain to external agents _how to use_ OmniRoute's REST API and CLI, with structured SKILL.md files that can be fed directly into agent prompts.

Per il catalogo delle competenze dell'agente, il generatore, gli strumenti MCP e la competenza A2A, vedere [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## Concetti

### Fonti di abilità

Tre fonti di competenze coesistono nello stesso registro:

1. **Competenze integrate** (`src/lib/skills/builtins.ts`) — fornito con OmniRoute. Coprire i casi comuni:
   - `file_read`, `file_write` — area di lavoro sandbox per chiave API in `<DATA_DIR>/skills/workspaces/<hashed-key>/`
   - `http_request` — HTTP in uscita attraverso `safeOutboundFetch` con `guard: "public-only"`
   - `web_search` — provider di ricerca collegabile con memorizzazione nella cache (`executeWebSearch`)
   - `eval_code` — Esecuzione `node` o `python` in modalità sandbox Docker
   - `execute_command` — Comando shell in modalità sandbox Docker
2. **SkillsMP** (il mercato OmniRoute ) — recuperato da `https://skillsmp.com/api/v1/skills/search`. Richiede `skillsmpApiKey` in Impostazioni.
3. **SkillsSH** (catalogo della comunità `skills.sh` ) — recuperato da `https://skills.sh/api/search`. Nessuna autenticazione necessaria; contenuto SKILL.md estratto da GitHub grezzo.

Un singolo "provider attivo" controlla da quale catalogo viene installata la dashboard (`src/lib/skills/providerSettings.ts`). Passalo sotto** Impostazioni → Memoria e competenze** . Predefinito: `skillsmp`.

### Identità di abilità

Le competenze vengono digitate da `name@version` nel registro in memoria (`src/lib/skills/registry.ts`). La versione deve essere semver (`^\d+\.\d+\.\d+$`). `resolveVersion()` comprende `^`, `~`, `>`, `>=`, `<`, `<=`, `==` e i vincoli di corrispondenza esatta.

### Modalità abilità

Ogni abilità ha una modalità di runtime che controlla quando viene iniettata:

| Modalità | Comportamento                                                                                         |
| -------- | ----------------------------------------------------------------------------------------------------- |
| `on`     | Sempre inserito come definizione dello strumento                                                      |
| `off`    | Mai iniettato, mai eseguibile                                                                         |
| `auto`   | Segnato rispetto alla richiesta in arrivo; iniettato solo se punteggio ≥ `AUTO_MIN_SCORE` (default 3) |

`auto` è l'impostazione predefinita per le competenze installate sul marketplace. `enabled=true` e `mode="off"` insieme significano "registrato ma inattivo" — attivando `enabled` tramite la colonna legacy aumenta anche `mode` in modo che i percorsi di codice più vecchi rimangano coerenti (`src/app/api/skills/[id]/route.ts`).

Le competenze vengono inserite solo nelle richieste che OmniRoute esegue non in streaming, quindi una richiesta con `"stream": true` normalmente non ne ottiene nessuna, qualunque sia la modalità. Consulta [Streaming e il ciclo degli strumenti di proprietà del server](#streaming-and-the-server-owned-tool-loop).

### Stato (esecuzioni)

Le esecuzioni delle abilità vengono tracciate nella tabella `skill_executions` con i seguenti stati (`src/lib/skills/types.ts`):

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### Cache del registro

`SkillRegistry` è un singleton con una cache TTL di 60 secondi (`registry.ts:14`). `loadFromDatabase()` è idempotente e deduplica le chiamate simultanee tramite `pendingLoad`. Qualsiasi scrittura (`register`/`unregister`/`unregisterById`) invalida la cache. Cerca le versioni tramite `getSkillVersions(name)` e `resolveVersion(name, constraint)`.

### Iniezione consapevole del provider

`injectSkills()` in `src/lib/skills/injection.ts` è il punto di ingresso che trasforma le competenze registrate in definizioni di strumenti specifici del fornitore:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

Il nome dello strumento è codificato come `name@version` in modo che il gestore possa scegliere la versione corretta quando il modello la richiama.

### AUTO Punteggio

Quando `mode="auto"`, a ciascuna abilità del candidato viene assegnato un punteggio rispetto al contesto della richiesta (`scoreAutoSkill()` in `injection.ts`):

| Segnale                                                                      | Punti           |
| ---------------------------------------------------------------------------- | --------------- |
| Il nome della competenza appare letterale nel contesto                       | +6              |
| Ogni token del nome corrisponde a un token del contesto                      | +2              |
| Ogni sottostringa del tag corrisponde al contesto                            | +3              |
| Ogni token di descrizione corrisponde al contesto                            | +1              |
| Il motivo dello sfondo corrisponde a un token del nome                       | + 2 per gettone |
| Il motivo dello sfondo corrisponde a un tag                                  | + 2 per gettone |
| Il suggerimento del provider nei tag corrisponde al provider della richiesta | +2 / −2         |

Vengono iniettate le migliori abilità `AUTO_MAX_SKILLS = 5` con `score >= AUTO_MIN_SCORE = 3`. I legami di parità vengono risolti da `installCount` (desc), quindi dal nome alfabetico (`injection.ts:225-235`).

### Intercettazione delle chiamate degli strumenti

`handleToolCallExecution()` in `src/lib/skills/interception.ts` viene invocato dal gestore della chat dopo che l'upstream restituisce una risposta di chiamata allo strumento:

1. `extractToolCalls()` legge forme specifiche del provider (OpenAI `tool_calls` / Risposte `function_call`, Anthropic `tool_use`, Gemini `functionCalls`).
2. Gli alias degli strumenti integrati (ad esempio `omniroute_web_search` → `web_search`) vengono risolti per primi. I gestori incorporati vengono eseguiti in linea.
3. Qualsiasi altra cosa passa attraverso `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })`.
4. I risultati vengono reinseriti nella risposta: un array `tool_results` nei Completamenti chat, elementi `function_call_output` nelle Risposte API e blocchi di testo semplice dell'assistente nei Messaggi Anthropic, perché Anthropic accetta i blocchi `tool_result` solo nei messaggi degli utenti. L'eccezione è `omniroute_web_search`, che diventa una coppia `server_tool_use` + `web_search_tool_result`.

`customSkillExecutionEnabled` nel contesto di esecuzione può essere impostato su `false` per consentire solo l'intercettazione incorporata (utilizzata dai percorsi di richiesta che disabilitano esplicitamente i gestori definiti dall'utente).

### Streaming e il ciclo degli strumenti di proprietà del server

Le competenze e gli strumenti di memoria integrati vengono inseriti solo nelle richieste che OmniRoute esegue non in streaming (`open-sse/handlers/chatCore/memorySkillsInjection.ts`). OmniRoute intercetta le chiamate agli strumenti solo sul percorso non di streaming e un client di streaming esegue i propri strumenti da solo, quindi una richiesta con `"stream": true` non riceve strumenti inseriti e non gli viene mai consegnato uno strumento che non ha dichiarato. L'eccezione è un client API di risposte in streaming, o un client Claude instradato a Cursor, che dichiara uno strumento `web_search` OmniRoute sostituisce con il proprio fallback: OmniRoute esegue quella richiesta non in streaming e riproduce la risposta finale come SSE (`open-sse/handlers/chatCore.ts`), quindi segue le regole di non streaming riportate di seguito. Un agente di streaming che necessita di competenze o memoria può invece chiamarli tramite MCP, con gli strumenti `omniroute_skills_*` (vedi [Strumenti MCP](#mcp-tools) ) e gli strumenti `omniroute_memory_*`.

Su una richiesta non in streaming, ciò che accade dopo che il modello chiama una competenza inserita dipende dal flag della funzionalità `SERVER_OWNED_TOOL_LOOP_ENABLED` ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ), che è disattivato per impostazione predefinita:

- **Flag disattivato (impostazione predefinita).** OmniRoute esegue l'abilità e aggiunge il risultato alla risposta, come descritto in [Intercettazione chiamata strumento](#tool-call-interception), ma non chiama nuovamente il modello, quindi il modello non vede mai il risultato. Nei completamenti chat la risposta termina comunque con la chiamata allo strumento del modello (`finish_reason: "tool_calls"`) e riporta l'output in `tool_results`. Per continuare, il cliente deve inviare lui stesso il risultato.
- **Bandiera accesa.** Per i completamenti chat (`/v1/chat/completions`) e i messaggi Anthropic (`/v1/messages`), OmniRoute invia i risultati delle competenze al modello e restituisce la risposta successiva del modello (`src/lib/skills/serverOwnedToolLoop.ts`). Effettua al massimo 3 chiamate di follow-up (`MAX_FOLLOW_UPS`) entro un budget di 120 secondi (`LOOP_BUDGET_MS`). Il ciclo si interrompe presto e la risposta porta con sé i risultati delle competenze raccolti fino a quel momento, quando il modello chiama anche uno strumento dichiarato dal cliente, quando l'output dello strumento raggiunge il limite di dimensione o quando il conteggio dei follow-up o il budget temporale si esaurisce.

Il ciclo viene eseguito solo per questi due APIs. Non viene mai eseguito per richieste di streaming o per le risposte API (`/v1/responses`), qualunque sia il flag (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`). L'esecuzione su richieste di streaming viene tracciata in [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478).

---

## Sandbox Docker

I percorsi di codice non integrati (`eval_code`, `execute_command`) vengono eseguiti all'interno di Docker tramite `SandboxRunner` (`src/lib/skills/sandbox.ts`). Ogni container viene avviato con:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (quando readOnly=true)
```

Valori predefiniti (`SandboxRunner.DEFAULT_CONFIG`):

| Campo            | Valore predefinito | Note                                                        |
| ---------------- | ------------------ | ----------------------------------------------------------- |
| `cpuLimit`       | 100 (= 0.1 CPU)    | Diviso per 1000 prima di essere passato a `--cpus`          |
| `memoryLimit`    | 256 MB             | Limite rigido                                               |
| `timeout`        | 30000 ms           | Terminazione graduale tramite `SIGTERM` + `docker kill`     |
| `networkEnabled` | `false`            | Diventa `--network none`                                    |
| `readOnly`       | `true`             | FS radice di sola lettura; `/tmp` e `/workspace` sono tmpfs |

`SandboxRunner.kill(id)` e `killAll()` sono esposti per l'arresto; i container in esecuzione vengono monitorati in `runningContainers: Map<string, ChildProcess>`.

### Variabili di ambiente della sandbox

Configurate tramite `process.env` in `src/lib/skills/builtins.ts`:

| Variabile di ambiente             | Valore predefinito | Scopo                                                                                                       |
| --------------------------------- | ------------------ | ----------------------------------------------------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB)   | Limite per `file_read` e `file_write`                                                                       |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`           | Limite per il corpo della risposta di `http_request`                                                        |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`           | Limite per stdout/stderr restituiti al chiamante                                                            |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`            | Timeout predefinito per i comandi nella sandbox; limitato a 60 s                                            |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`            | Controllo principale per l'uscita. Impostare `1` o `true` per consentire l'attivazione per singola chiamata |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (vedere sotto)     | Elenco separato da virgole delle immagini Docker consentite                                                 |

Immagini consentite per impostazione predefinita: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`. Eventuali aggiunte tramite `SKILLS_ALLOWED_SANDBOX_IMAGES` vengono unite ai valori predefiniti; le immagini sconosciute vengono rifiutate da `normalizeImage()`.

> Nota: non esiste una variabile di ambiente separata `SKILLS_EXECUTION_TIMEOUT_MS`. Il timeout del gestore non sandbox è impostato direttamente a 30 s in `SkillExecutor` (`executor.ts:13`), ma può essere sovrascritto durante l'esecuzione tramite `skillExecutor.setTimeout(ms)`.

### Isolamento dello spazio di lavoro

`file_read` e `file_write` risolvono ogni percorso rispetto a uno spazio di lavoro per chiave API in `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/`. L'attraversamento dei percorsi (`..`) e i segmenti vietati (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) vengono rifiutati prima di qualsiasi operazione di I/O su disco.

### Rafforzamento della sicurezza HTTP

`http_request` (`builtins.ts:257`):

- Elenco dei metodi consentiti: `GET, HEAD, POST, PUT, PATCH, DELETE`
- Header in uscita bloccati: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- Reindirizzamenti disabilitati (`allowRedirect: false`)
- Instradato tramite `safeOutboundFetch` con `guard: "public-only"` (gli intervalli privati/loopback sono bloccati)
- Risposta troncata a `SKILLS_MAX_HTTP_RESPONSE_BYTES`; il client riceve `truncated: true`

---

## Archiviazione

Lo schema è definito in due migrazioni:

- `src/lib/db/migrations/016_create_skills.sql` — tabelle di base `skills` e `skill_executions`, con indici su `(api_key_id, name)` e `(skill_id, status, created_at)`.
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — aggiunge `mode`, `source_provider`, `tags` (JSON), `install_count` a `skills`.

`skill_executions.status` è vincolato a livello di database: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`.

---

## REST API

Tutti gli endpoint risiedono sotto `src/app/api/skills/`. Gli endpoint di gestione (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`) richiedono** autorizzazione gestione** tramite `requireManagementAuth()`. I flussi marketplace/install utilizzano il più leggero `isAuthenticated()` (chiave di sessione o API ).

| Punto finale | Metodo | Scopo |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | Elenca le competenze registrate. Supporta `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, impaginazione |
| `/api/skills/[id]` | PUT | Aggiorna `enabled` o `mode` |
| `/api/skills/[id]` | DELETE | Annulla registrazione tramite ID |
| `/api/skills/install` | POST | Installa una competenza personalizzata (codice gestore schema + ) |
| `/api/skills/marketplace` | GET | Cerca nel catalogo SkillsMP (restituisce i valori predefiniti più diffusi quando `q` è vuoto) |
| `/api/skills/marketplace/install` | POST | Installa una competenza SkillsMP (richiede il provider attivo = `skillsmp`) |
| `/api/skills/skillssh` | GET | Cerca nel catalogo skills.sh (`?q=&limit=`, limitato a 100) |
| `/api/skills/skillssh/install` | POST | Installa una competenza skills.sh (richiede il provider attivo = `skillssh`) |
| `/api/skills/executions` | GET | Cronologia delle esecuzioni impaginate (`?apiKeyId=`) |
| `/api/skills/executions` | POST | Esegui una competenza registrata ad hoc |

L'endpoint `POST /api/skills/executions` restituisce HTTP `503` con `{ error: "Skills execution is disabled..." }` quando `settings.skillsEnabled === false` (`executor.ts:42-45`). Gli operatori possono girare l'interruttore principale da** Impostazioni → AI** .

### Esempio: installa una competenza personalizzata

```bash
curl -X POST http://localhost:20128/api/skills/install \
  -H "Authorization: Bearer $OMNIROUTE_MGMT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "reverse-text",
    "version": "1.0.0",
    "description": "Reverses a string",
    "schema": {
      "input":  { "type": "object", "properties": { "text": { "type": "string" } }, "required": ["text"] },
      "output": { "type": "object", "properties": { "reversed": { "type": "string" } } }
    },
    "handlerCode": "echo-handler",
    "apiKeyId": "your-api-key-id"
  }'
```

La stringa `handlerCode` è a** ricerca del nome del gestore** — codice non eseguibile. L'esecutore lo mappa tramite `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`). Le installazioni del Marketplace memorizzano invece il testo `SKILL.md` in questo campo: quando il modello richiama tale strumento, OmniRoute restituisce quel testo come risultato dello strumento, fino a 32.000 caratteri e con un avviso quando è stato troncato. La fonte arbitraria fornita dall'utente non viene valutata e non viene eseguito alcun codice da un mercato.

---

## Strumenti MCP

Quattro strumenti MCP incapsulano l'interfaccia delle skill (`open-sse/mcp-server/tools/skillTools.ts`). Vengono registrati automaticamente all'avvio del server MCP.

| Strumento                     | Descrizione                                                       |
| ----------------------------- | ----------------------------------------------------------------- |
| `omniroute_skills_list`       | Elenca le skill; filtri opzionali: `apiKeyId`, `name`, `enabled`  |
| `omniroute_skills_enable`     | Abilita/disabilita una skill tramite `skillId`                    |
| `omniroute_skills_execute`    | Esegue una skill con un payload di input                          |
| `omniroute_skills_executions` | Cronologia delle esecuzioni recenti (predefinita 50, massimo 100) |

Consulta [MCP-SERVER.md](./MCP-SERVER.md) per la configurazione del trasporto e le assegnazioni degli ambiti.

---

## Aggiunta di una nuova abilità incorporata

1. **Definire il gestore** `src/lib/skills/builtins.ts`. Firma: `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **Percorso del codice in modalità sandbox?** Chiama `sandboxRunner.run(image, command, env, sandboxConfig({...}))`. Utilizza `normalizeImage()` contro la lista consentita.
3. **Percorso del file system?** Passare sempre dalla `resolveWorkspacePath(input, context)` prima di toccare il disco.
4. **Chiamata in rete?** Usa `safeOutboundFetch` con `guard: "public-only"`; disinfettare le intestazioni tramite `sanitizeHeaders()`.
5. **Registro** aggiungendo la voce a `builtinSkills`.
6. **Collegare gli alias degli strumenti incorporati** (facoltativo) in `BUILTIN_TOOL_ALIASES` (`interception.ts:23`) se il modello upstream emette un nome diverso.
7. **Test** in `src/lib/skills/__tests__/` (Vitest).

---

## Aggiunta di una skill personalizzata (non integrata)

1. Registra l'handler all'avvio del processo:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. Inserisci la skill tramite `POST /api/skills/install` (il campo `handlerCode` deve corrispondere al nome dell'handler registrato).
3. Imposta `mode` su `on` o `auto` tramite `PUT /api/skills/[id]`.

---

## Suggerimenti operativi

- **Interruttore principale:** `settings.skillsEnabled = false` blocca tutte le esecuzioni e restituisce HTTP `503` su `/api/skills/executions`. Il registro continua a essere caricato.
- **Blocca il traffico in uscita:** lascia `SKILLS_SANDBOX_NETWORK_ENABLED` non impostata (impostazione predefinita) per un ambiente sandbox completamente isolato dalla rete. `networkEnabled: true` per singola chiamata richiede comunque l'abilitazione dell'interruttore principale.
- **Consenti immagini specifiche:** imposta `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"` per estendere l'elenco consentito.
- **Verifica le esecuzioni:** `/dashboard/skills/executions` e `omniroute_skills_executions` interrogano entrambi `skill_executions`. Le esecuzioni riuscite includono `durationMs`; quelle non riuscite includono `errorMessage`.
- **Invalidazione della cache:** chiama `skillRegistry.invalidateCache()` dopo modifiche manuali al database; altrimenti attendi 60 s.
- **Workspace anonimo:** quando `apiKeyId` è vuoto, tutte le chiamate vengono associate tramite hash allo stesso workspace `"anonymous"` — il codice che gestisce la condivisione deve sempre fornire una chiave reale.

---

## Ciclo di vita di esecuzione (v3.8.16 +)

Lo `SkillExecutor` (`src/lib/skills/executor.ts`) è a** singleton** che gestisce ogni invocazione di abilità. Comprenderne il ciclo di vita è fondamentale per eseguire il debug di timeout, tentativi e stato di esecuzione.

### Il ciclo di vita in 5 fasi

```
   execute() called
        │
        ▼
  ┌─────────────┐
  │  PENDING    │  ← queued, not yet started (DB row created)
  └──────┬──────┘
         │ start handler
         ▼
  ┌─────────────┐
  │  RUNNING    │  ← handler invoked with timeout
  └──────┬──────┘
         │
    ┌────┴────┬──────────┬──────────┐
    │         │          │          │
    ▼         ▼          ▼          ▼
  SUCCESS   ERROR     TIMEOUT   (no other path — killed by parent)
    │         │          │
    └────┬────┴──────────┘
         │
         ▼
   DB row updated with status, output, durationMs
```

### Configurazione predefinita

| Collocamento | Predefinito        | Configurabile tramite          |
| ------------ | ------------------ | ------------------------------ |
| `timeout`    | `30000` (anni '30) | `skillExecutor.setTimeout(ms)` |

> **Importante** : L'esecutore è un singleton — che chiama `setTimeout()` e influisce su tutte le successive invocazioni a livello globale. I timeout per specialità non sono attualmente supportati; se hai bisogno di timeout diversi per abilità, invia processi separati o esegui il fork dell'esecutore.

### Valori di stato

Da `src/lib/skills/types.ts`:

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **Nota** : Lo stato `TIMEOUT` è definito nell'enumerazione ma lo è** non effettivamente scritto su DB** dall'attuale implementazione dell'esecutore i timeout — vengono visualizzati come `ERROR` con il messaggio `"Skill execution timed out"`. L'enumerazione status è riservata per uso futuro.

### Ispezione delle esecuzioni

```ts
import { skillExecutor } from "omniroute/skills/executor";

// Get a specific execution by ID
const exec = skillExecutor.getExecution("exec-uuid-123");
if (exec) {
  console.log(`${exec.skillName}: ${exec.status} in ${exec.durationMs}ms`);
}

// List recent executions for an API key
const recent = skillExecutor.listExecutions("api-key-id", 50, 0);
for (const e of recent) {
  console.log(`${e.skillName} → ${e.status} (${e.durationMs}ms)`);
}

// Count total executions
const total = skillExecutor.countExecutions("api-key-id");
```

### Riprova il comportamento

L'esecutore non riprova. Il suo metodo `execute()` effettua un singolo tentativo. `maxRetries` è ancora un campo della configurazione della skill (`SkillConfigSchema` in `src/lib/skills/schemas.ts`, default `3`), ma l'esecutore non lo legge.

Per ora, i nuovi tentativi devono essere implementati all'interno dello stesso gestore delle abilità. Le competenze integrate vengono registrate a carico dell'esecutore (es. `registerBuiltinSkills(executor)`); qualunque gestore tu registri può eseguire il wrap del proprio ciclo di tentativi:

```ts
// inside a skill handler
async function handler(input, ctx) {
  const maxRetries = 3;
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await fetchSomething(input);
    } catch (err) {
      lastError = err as Error;
      if (attempt < maxRetries) {
        await new Promise((r) => setTimeout(r, 1000 * attempt));
      }
    }
  }
  throw lastError;
}
```

---

## SkillMode in dettaglio

L'enum `SkillMode` (`src/lib/skills/types.ts`) controlla **quando e come** vengono invocate le skill:

```ts
enum SkillMode {
  AUTO = "auto", // L'LLM decide quando chiamare la skill
  MANUAL = "manual", // Invocata solo su richiesta esplicita dell'utente
  HYBRID = "hybrid", // Punteggio AUTO + override manuale
}
```

> **Nota**: il codebase definisce `SkillMode` (AUTO/MANUAL/HYBRID), mentre il campo `Skill.mode` utilizza una struttura diversa (`"on" | "off" | "auto"`). Sono correlati, ma non identici: `SkillMode` riguarda la policy dell'esecutore, mentre `Skill.mode` riguarda l'abilitazione di ciascuna skill.

### Quando utilizzare ciascuna modalità

| Modalità | Comportamento dell'LLM                                                                              | Caso d'uso                                                 |
| -------- | --------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| `AUTO`   | L'LLM può chiamare la skill quando lo ritiene necessario                                            | Skill generiche (lettura di file, richieste HTTP)          |
| `MANUAL` | L'LLM non può chiamare la skill; viene invocata solo da una chiamata API esplicita a `executeSkill` | Operazioni sensibili (scritture nel database, pagamenti)   |
| `HYBRID` | L'LLM può suggerire la skill; l'utente deve confermare                                              | Skill che hanno effetti collaterali ma non sono pericolose |

### Punteggio AUTO

Quando la modalità `AUTO` è attiva, a ogni skill candidata viene assegnato un punteggio in base al contesto della richiesta
da `scoreAutoSkill()` in `src/lib/skills/injection.ts`, tramite un sistema additivo
a punti interi (corrispondenza con il nome della skill, sovrapposizione dei token di nome/tag/descrizione,
indicazioni sul motivo in background, bonus/penalità per le indicazioni sul provider). Le prime
`AUTO_MAX_SKILLS = 5` skill con `score >= AUTO_MIN_SCORE = 3` vengono inserite come
strumenti richiamabili; le parità vengono risolte prima in base a `installCount`, poi al nome. Consulta la tabella completa dei punteggi
in [**Generazione dello schema degli strumenti → Punteggio AUTO**](#auto-scoring), riportata in precedenza in questo
documento; non esiste una soglia decimale in stile `0.6` né alcun sistema di punteggio in `registry.ts`.

---

## Catalogo delle competenze integrato

OmniRoute viene fornito con un set curato di competenze integrate (`src/lib/skills/builtins.ts`). I più comuni:

### Altre categorie integrate

| Categoria   | Competenze                                             | Modalità |
| ----------- | ------------------------------------------------------ | -------- |
| File I/O    | `file_read`, `file_write`                              | AUTO     |
| HTTP        | `http_request`                                         | AUTO     |
| Ricerca     | `web_search`                                           | AUTO     |
| Codice Esec | `eval_code` ( JavaScript/Python in modalità sandbox)   | HYBRID   |
| Sistema     | `execute_command` (esecuzione CLI in modalità sandbox) | MANUAL   |

### Aggiunta di un'abilità personalizzata

Consulta l' [integrazione del plugin SDK e delle competenze](./PLUGIN_SDK.md) per sapere come aggiungere una competenza personalizzata tramite il sistema di plugin.

---

## Vedi anche

- [MCP-SERVER.md](./MCP-SERVER.md) — registrazione degli strumenti MCP e trasporti
- [A2A-SERVER.md](./A2A-SERVER.md) — ciclo di vita delle attività A2A e instradamento delle skill
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — introduzione per gli utenti
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — pipeline delle richieste e mappa dei componenti
- Codice sorgente: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- Test: `src/lib/skills/__tests__/integration.test.ts`

# Skills Framework (Română)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **Sursa adevărului:** `src/lib/skills/` și `src/app/api/skills/`

OmniRoute expune un cadru de competențe extensibil care permite modelelor de limbaj (și operatorilor) să compună capabilități reutilizabile — de la citirile sistemului de fișiere și solicitările HTTP până la execuția codului în sandbox și abilitățile de piață curate.

O abilitate este o unitate de lucru versiunea, definită de schemă. OmniRoute poate injecta abilități ca definiții de instrumente în cererile de ieșire, intercepta apelurile de instrumente care revin de la model, poate rula handler-ul de potrivire și, în cazul cererilor care nu sunt transmise în flux, cu bucla de instrumente deținută de server activată, poate transmite rezultatul înapoi modelului, astfel încât conversația să poată continua (consultați [Streaming și bucla de instrumente deținută de server](#streaming-and-the-server-owned-tool-loop) ). Modelul nu vede niciodată implementarea — doar interfața instrumentului.

---

## Abilități de agent vs abilități omni

OmniRoute are două sisteme de abilități distincte, dar complementare:

| Dimensiune       | **Abilități Omni** (acest document)                                           | **Abilități de agent**                                                                            |
| :--------------- | :---------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------ |
| Scop             | LLM tool injection + sandboxed execution                                      | catalog SKILL.md pentru descoperirea și consumarea agenților externi                              |
| Sursa adevărului | `src/lib/skills/` +                                                           | directorul `src/lib/agentSkills/` + `skills/`                                                     |
| Modul de rulare  | Injectat în cererile de ieșire, executat pe evenimente de apelare instrumente | Catalog de reducere statică puncte finale de descoperire + REST/MCP/A2A                           |
| Cine o folosește | OmniRoute în sine (rutare combinată, apeluri LLM de intrare)                  | Agenți externi, clienți MCP, orchestratori A2A                                                    |
| Conta            | Variabilă (condusă de piață)                                                  | 45 de intrări în catalog (23 API + 21 CLI + 1 config)                                             |
| Format           | `SkillDefinition` cu schemă de instrumente + handler                          | `SKILL.md` frontmatter + markdown body                                                            |
| Descoperire      | `/api/skills/*` REST + `omniroute_skills_*` MCP instrumente                   | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP instrumente + A2A `list-capabilities` |

**Abilități Omni** sunt motorul de execuție — ei definesc ce OmniRoute _poate face_ atunci când un LLM invocă un instrument.

**Abilități de agent** sunt catalogul de documentație — pe care le explică agenților externi _cum să folosească_ OmniRouteREST API și CLI, cu fișiere SKILL.md structurate care pot fi introduse direct în solicitările agentului.

Pentru catalogul de abilități de agent, generator, instrumente MCP și abilitate A2A, consultați [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## Concepte

### Surse de competențe

Trei surse de competențe coexistă în același registru:

1. **Abilități încorporate** (`src/lib/skills/builtins.ts`) — livrat cu OmniRoute. Acoperiți cazurile comune:
   - `file_read`, `file_write` — per-API-key spațiu de lucru sandbox sub `<DATA_DIR>/skills/workspaces/<hashed-key>/`
   - `http_request` — de ieșire HTTP prin `safeOutboundFetch` cu `guard: "public-only"`
   - Furnizor de căutare conectabil `web_search` — cu stocare în cache (`executeWebSearch`)
   - `eval_code` — Execuție `node` sau `python` în sandbox Docker
   - `execute_command` — Comandă de shell Docker-sandbox
2. **SkillsMP** (Piața OmniRoute ) — preluat de la `https://skillsmp.com/api/v1/skills/search`. Necesită `skillsmpApiKey` în Setări.
3. **SkillsSH** ( catalogul comunității `skills.sh` ) — preluat de la `https://skills.sh/api/search`. Nu este nevoie de autorizare; conținut SKILL.md extras din GitHub brut.

Un singur „furnizor activ” controlează din ce catalog se instalează tabloul de bord (`src/lib/skills/providerSettings.ts`). Comutați-l sub** Setări → Memorie și abilități** . Implicit: `skillsmp`.

### Identitatea aptitudinilor

Abilitățile sunt introduse de `name@version` în registrul din memorie (`src/lib/skills/registry.ts`). Versiunea trebuie să fie semver (`^\d+\.\d+\.\d+$`). `resolveVersion()` înțelege `^`, `~`, `>`, `>=`, `<`, `<=`, `==` și constrângerile de potrivire exactă.

### Modul Skill

Fiecare abilitate are un mod de rulare care controlează când este injectată:

| Modul  | Comportament                                                                                  |
| ------ | --------------------------------------------------------------------------------------------- |
| `on`   | Întotdeauna injectat ca definiție a instrumentului                                            |
| `off`  | Niciodată injectat, niciodată executabil                                                      |
| `auto` | Punctajul față de cererea primită; injectat numai dacă scorul ≥ `AUTO_MIN_SCORE` (implicit 3) |

`auto` este implicit pentru competențele instalate pe piață. `enabled=true` și `mode="off"` împreună înseamnă „înregistrat, dar inactiv” — comutarea `enabled` prin coloana moștenită crește și `mode` astfel încât căile de cod mai vechi rămân consecvente (`src/app/api/skills/[id]/route.ts`).

Abilitățile sunt injectate numai în solicitările pe care OmniRoute rulează fără flux, așa că o solicitare cu `"stream": true` nu primește în mod normal niciuna, indiferent de modul. Consultați [Streaming și bucla de instrumente deținute de server](#streaming-and-the-server-owned-tool-loop).

### Stare (execuții)

Execuțiile abilităților sunt urmărite în tabelul `skill_executions` cu următoarele stări (`src/lib/skills/types.ts`):

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### Registry Cache

`SkillRegistry` este un singleton cu un cache TTL de 60 de secunde (`registry.ts:14`). `loadFromDatabase()` este idempotent și dedupește apelurile concurente prin `pendingLoad`. Orice scriere (`register`/`unregister`/`unregisterById`) invalidează memoria cache. Căutați versiuni prin `getSkillVersions(name)` și `resolveVersion(name, constraint)`.

### Injecție conștientă de furnizor

`injectSkills()` în `src/lib/skills/injection.ts` este punctul de intrare care transformă abilitățile înregistrate în definiții de instrumente specifice furnizorului:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

Numele instrumentului este codificat ca `name@version` astfel încât manipulatorul să poată alege versiunea potrivită atunci când modelul o solicită înapoi.

### AUTO Scoring

Când `mode="auto"`, fiecare abilitate candidată este punctată în funcție de contextul cererii (`scoreAutoSkill()` în `injection.ts`):

| Semnal                                                                     | Puncte        |
| -------------------------------------------------------------------------- | ------------- |
| Numele aptitudinii apare literal în context                                | +6            |
| Fiecare simbol de nume se potrivește cu un simbol de context               | +2            |
| Fiecare subșir de etichetă se potrivește cu contextul                      | +3            |
| Fiecare simbol de descriere se potrivește cu contextul                     | +1            |
| Motivul de fundal se potrivește cu un simbol de nume                       | + 2 per jeton |
| Motivul de fundal se potrivește cu o etichetă                              | + 2 per jeton |
| Sfatul furnizorului din etichete se potrivește cu furnizorul de solicitare | +2 / −2       |

Cele mai bune abilități `AUTO_MAX_SKILLS = 5` cu `score >= AUTO_MIN_SCORE = 3` sunt injectate. Legăturile sunt rupte de `installCount` (desc), apoi de numele alfabetic (`injection.ts:225-235`).

### Instrument de interceptare a apelurilor

`handleToolCallExecution()` în `src/lib/skills/interception.ts` este invocat de handler-ul de chat după ce în amonte returnează un răspuns de apelare a instrumentului:

1. `extractToolCalls()` citește forme specifice furnizorului (OpenAI `tool_calls` / Responses `function_call`, Anthropic `tool_use`, Gemini `functionCalls`).
2. Aliasurile de instrumente încorporate (de exemplu, `omniroute_web_search` → `web_search`) sunt rezolvate mai întâi. Manipulatoarele încorporate rulează în linie.
3. Orice altceva trece prin `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })`.
4. Rezultatele sunt îmbinate înapoi în răspuns: o matrice `tool_results` pe Finalizările de chat, elemente `function_call_output` pe Răspunsuri API și blocuri de text simple ale asistentului pe Mesaje Anthropic, deoarece Anthropic acceptă blocurile `tool_result` numai în mesajele utilizatorului. Excepția este `omniroute_web_search`, care devine o pereche `server_tool_use` + `web_search_tool_result`.

`customSkillExecutionEnabled` în contextul de execuție poate fi setat la `false` pentru a permite doar interceptarea încorporată (utilizată de căile de solicitare care dezactivează în mod explicit handlerele definite de utilizator).

### Streaming și bucla de instrumente deținute de server

Abilitățile și instrumentele de memorie încorporate sunt injectate numai în solicitările pe care OmniRoute le rulează fără flux (`open-sse/handlers/chatCore/memorySkillsInjection.ts`). OmniRoute interceptează apelurile instrumentului numai pe calea non-streaming, iar un client de streaming își execută singur instrumentele, astfel încât o solicitare cu `"stream": true` nu primește instrumente injectate și nu primește niciodată un instrument pe care nu l-a declarat. Excepția este un client API de răspunsuri în flux sau un client Claude direcționat către Cursor, care declară un instrument `web_search` pe OmniRoute îl înlocuiește cu propria sa alternativă: OmniRoute rulează cererea de non-streaming și redă răspunsul final ca SSE (`open-sse/handlers/chatCore.ts`), deci urmează regulile de non-streaming de mai jos. Un agent de streaming care are nevoie de abilități sau memorie le poate apela prin MCP, cu instrumentele `omniroute_skills_*` (consultați [Instrumentele MCP](#mcp-tools) ) și instrumentele `omniroute_memory_*`.

La o solicitare de non-streaming, ceea ce se întâmplă după ce modelul apelează o abilitate injectată depinde de indicatorul caracteristicii `SERVER_OWNED_TOOL_LOOP_ENABLED` ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ), care este dezactivat în mod implicit:

- **Semnal dezactivat (implicit).** OmniRoute rulează skill-ul și adaugă rezultatul răspunsului, așa cum este descris în [Tool Call Interception](#tool-call-interception), dar nu apelează din nou modelul, astfel încât modelul nu vede niciodată rezultatul. La Finalizările de chat răspunsul se termină în continuare cu apelul instrumentului modelului (`finish_reason: "tool_calls"`) și poartă rezultatul în `tool_results`. Pentru a continua, clientul trebuie să trimită singur rezultatul înapoi.
- **Steagul aprins.** Pentru Finalizările de chat (`/v1/chat/completions`) și Mesajele Anthropic (`/v1/messages`), OmniRoute trimite rezultatele abilității înapoi la model și returnează următorul răspuns al modelului (`src/lib/skills/serverOwnedToolLoop.ts`). Efectuează cel mult 3 apeluri ulterioare (`MAX_FOLLOW_UPS`) într-un buget de 120 de secunde (`LOOP_BUDGET_MS`). Bucla se oprește devreme, iar răspunsul poartă rezultatele abilităților adunate până acum, atunci când modelul apelează și un instrument pe care clientul a declarat-o, când rezultatul instrumentului atinge limita de dimensiune sau când numărul de urmărire sau bugetul de timp se epuizează.

Bucla rulează numai pentru cele două APIs. Nu rulează niciodată pentru solicitările de streaming sau pentru răspunsurile API (`/v1/responses`), indiferent de ce spune steag-ul (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`). Rularea acestuia pe solicitările de streaming este urmărită în [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478).

---

## Sandbox Docker

Căile de cod neîncorporate (`eval_code`, `execute_command`) rulează în Docker prin `SandboxRunner` (`src/lib/skills/sandbox.ts`). Fiecare container este lansat cu:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (când readOnly=true)
```

Valori implicite (`SandboxRunner.DEFAULT_CONFIG`):

| Câmp             | Valoare implicită | Observații                                                    |
| ---------------- | ----------------- | ------------------------------------------------------------- |
| `cpuLimit`       | 100 (= 0.1 CPU)   | Împărțit la 1000 înainte de a fi transmis către `--cpus`      |
| `memoryLimit`    | 256 MB            | Limită strictă                                                |
| `timeout`        | 30000 ms          | Oprire controlată prin `SIGTERM` + `docker kill`              |
| `networkEnabled` | `false`           | Devine `--network none`                                       |
| `readOnly`       | `true`            | FS rădăcină doar în citire; `/tmp` și `/workspace` sunt tmpfs |

`SandboxRunner.kill(id)` și `killAll()` sunt expuse pentru oprire; containerele care rulează sunt urmărite în `runningContainers: Map<string, ChildProcess>`.

### Variabile de mediu pentru sandbox

Configurate prin `process.env` în `src/lib/skills/builtins.ts`:

| Variabilă de mediu                | Valoare implicită | Scop                                                                                                               |
| --------------------------------- | ----------------- | ------------------------------------------------------------------------------------------------------------------ |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB)  | Limită pentru `file_read` și `file_write`                                                                          |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`          | Limită pentru corpul răspunsului `http_request`                                                                    |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`          | Limită pentru stdout/stderr returnate apelantului                                                                  |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`           | Timp de expirare implicit pentru comenzile din sandbox; limitat la 60 s                                            |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`           | Comutator principal pentru traficul de ieșire. Setați la `1` sau `true` pentru a permite activarea la fiecare apel |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (vedeți mai jos)  | Listă de imagini Docker permise, separate prin virgulă                                                             |

Imaginile permise în mod implicit: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`. Orice adăugări prin `SKILLS_ALLOWED_SANDBOX_IMAGES` sunt îmbinate cu valorile implicite; imaginile necunoscute sunt respinse de `normalizeImage()`.

> Notă: nu există o variabilă de mediu separată `SKILLS_EXECUTION_TIMEOUT_MS`. Timpul de expirare al handlerului din afara sandboxului este codificat fix la 30 s în `SkillExecutor` (`executor.ts:13`), dar poate fi suprascris în timpul rulării prin `skillExecutor.setTimeout(ms)`.

### Izolarea spațiului de lucru

`file_read` și `file_write` rezolvă fiecare cale relativ la un spațiu de lucru per cheie API la `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/`. Traversarea căilor (`..`) și segmentele interzise (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) sunt respinse înaintea oricărei operațiuni I/O pe disc.

### Consolidarea securității HTTP

`http_request` (`builtins.ts:257`):

- Lista metodelor permise: `GET, HEAD, POST, PUT, PATCH, DELETE`
- Anteturi de ieșire blocate: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- Redirecționări dezactivate (`allowRedirect: false`)
- Rutare prin `safeOutboundFetch` cu `guard: "public-only"` (intervalele private/loopback sunt blocate)
- Răspuns trunchiat la `SKILLS_MAX_HTTP_RESPONSE_BYTES`; clientul primește `truncated: true`

---

## Stocare

Schema se află în două migrări:

- `src/lib/db/migrations/016_create_skills.sql` — tabelele de bază `skills` și `skill_executions`, cu indecși pe `(api_key_id, name)` și `(skill_id, status, created_at)`.
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — adaugă `mode`, `source_provider`, `tags` (JSON), `install_count` în `skills`.

Valoarea `skill_executions.status` este restricționată la nivelul bazei de date: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`.

---

## REST API

Toate punctele finale trăiesc sub `src/app/api/skills/`. Punctele finale de management (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`) necesită** autentificare de management** prin `requireManagementAuth()`. Fluxurile marketplace/install folosesc `isAuthenticated()` mai ușor (sesiune sau cheie API ).

| Punct final | Metodă | Scop |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | Listați abilitățile înregistrate. Suportă `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, paginare |
| `/api/skills/[id]` | PUT | Actualizați `enabled` sau `mode` |
| `/api/skills/[id]` | DELETE | Anulați înregistrarea după id |
| `/api/skills/install` | POST | Instalați o abilitate personalizată (schema + cod de gestionar) |
| `/api/skills/marketplace` | GET | Căutați în catalogul SkillsMP (returnează valorile implicite populare când `q` este gol) |
| `/api/skills/marketplace/install` | POST | Instalați o abilitate SkillsMP (necesită furnizorul activ = `skillsmp`) |
| `/api/skills/skillssh` | GET | Căutați în catalogul skills.sh (`?q=&limit=`, limitat la 100) |
| `/api/skills/skillssh/install` | POST | Instalați o abilitate skills.sh (necesită furnizorul activ = `skillssh`) |
| `/api/skills/executions` | GET | Istoricul de execuție paginat (`?apiKeyId=`) |
| `/api/skills/executions` | POST | Executați o abilitate înregistrată ad-hoc |

Punctul final `POST /api/skills/executions` returnează HTTP `503` cu `{ error: "Skills execution is disabled..." }` când `settings.skillsEnabled === false` (`executor.ts:42-45`). Operatorii pot opri comutatorul principal de la** Setări → AI** .

### Exemplu: instalați o abilitate personalizată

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

`handlerCode` este a** căutarea numelui handlerului** — nu este un cod executabil. Executorul îl mapează prin `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`). Instalările Marketplace stochează textul `SKILL.md` în acest câmp: atunci când modelul apelează un astfel de instrument, OmniRoute returnează acel text ca rezultat al instrumentului, până la 32.000 de caractere și cu o notificare când a fost trunchiat. Sursa arbitrară furnizată de utilizator nu este evaluată și nu este executat niciun cod de la o piață.

---

## Instrumente MCP

Patru instrumente MCP încadrează suprafața de skill-uri (`open-sse/mcp-server/tools/skillTools.ts`). Acestea sunt înregistrate automat când pornește serverul MCP.

| Instrument                    | Descriere                                                             |
| ----------------------------- | --------------------------------------------------------------------- |
| `omniroute_skills_list`       | Listează skill-urile; filtre opționale: `apiKeyId`, `name`, `enabled` |
| `omniroute_skills_enable`     | Activează/dezactivează un skill prin `skillId`                        |
| `omniroute_skills_execute`    | Execută un skill cu un payload de intrare                             |
| `omniroute_skills_executions` | Istoricul execuțiilor recente (implicit 50, maximum 100)              |

Consultați [MCP-SERVER.md](./MCP-SERVER.md) pentru configurarea transportului și atribuirea domeniilor de acces.

---

## Adăugarea unei noi abilități încorporate

1. **Definiți handlerul** în `src/lib/skills/builtins.ts`. Semnătura: `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **Calea codului cu nisip?** Sună `sandboxRunner.run(image, command, env, sandboxConfig({...}))`. Utilizați `normalizeImage()` împotriva listei de permise.
3. **Calea sistemului de fișiere?** Treceți întotdeauna prin `resolveWorkspacePath(input, context)` înainte de a atinge discul.
4. **Apel de rețea?** Utilizați `safeOutboundFetch` cu `guard: "public-only"`; dezinfectează anteturile prin `sanitizeHeaders()`.
5. **Registru** prin adăugarea intrării la `builtinSkills`.
6. **Conectați aliasuri de instrumente încorporate** (opțional) în `BUILTIN_TOOL_ALIASES` (`interception.ts:23`) dacă modelul din amonte emite un alt nume.
7. **Teste** în `src/lib/skills/__tests__/` (Vitest).

---

## Adăugarea unui skill personalizat (neintegrat)

1. Înregistrați handlerul la pornirea procesului:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. Inserați skill-ul prin `POST /api/skills/install` (câmpul `handlerCode` trebuie să corespundă numelui handlerului înregistrat).
3. Comutați `mode` la `on` sau `auto` prin `PUT /api/skills/[id]`.

---

## Sfaturi operaționale

- **Comutator principal:** `settings.skillsEnabled = false` blochează toate execuțiile și returnează HTTP `503` pentru `/api/skills/executions`. Registrul continuă să se încarce.
- **Restricționați traficul de ieșire:** păstrați `SKILLS_SANDBOX_NETWORK_ENABLED` nesetat (valoarea implicită) pentru o izolare completă a sandboxului față de rețea. Setarea `networkEnabled: true` pentru fiecare apel necesită în continuare activarea comutatorului principal.
- **Permiteți anumite imagini:** setați `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"` pentru a extinde lista de permisiuni.
- **Auditați execuțiile:** atât `/dashboard/skills/executions`, cât și `omniroute_skills_executions` interoghează `skill_executions`. Rulările reușite includ `durationMs`; eșecurile includ `errorMessage`.
- **Invalidarea memoriei cache:** apelați `skillRegistry.invalidateCache()` după modificări manuale în baza de date; în caz contrar, așteptați 60 s.
- **Spațiu de lucru anonim:** când `apiKeyId` este gol, toate apelurile sunt asociate prin hash aceluiași spațiu de lucru `"anonymous"` — codul care ține cont de partajare trebuie să transmită întotdeauna o cheie reală.

---

## Ciclul de viață al execuției (v3.8.16 +)

`SkillExecutor` (`src/lib/skills/executor.ts`) este a** singleton** care gestionează fiecare invocare a aptitudinilor. Înțelegerea ciclului său de viață este esențială pentru depanare, reîncercări și stare de execuție.

### Ciclul de viață în 5 etape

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

### Configurație implicită

| Setare    | Implicit            | Configurabil prin              |
| --------- | ------------------- | ------------------------------ |
| `timeout` | `30000` (30 de ani) | `skillExecutor.setTimeout(ms)` |

> **Important** : Executorul este un singleton — care apelează `setTimeout()` afectează toate invocările ulterioare la nivel global. Timeout-urile per abilitate nu sunt acceptate în prezent; dacă aveți nevoie de timeout-uri diferite pentru fiecare abilitate, trimiteți procese separate sau trimiteți executantului.

### Valori de stare

Din `src/lib/skills/types.ts`:

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **Nota** : starea `TIMEOUT` este definită în enumerare, dar este** nu este de fapt scris la DB** de implementarea executorului curent — timeouts apare ca `ERROR` cu mesajul `"Skill execution timed out"`. Enumerarea stării este rezervată pentru utilizare ulterioară.

### Inspectarea Execuțiilor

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

### Reîncercați comportamentul

Executorul nu mai încearcă. Metoda sa `execute()` face o singură încercare. `maxRetries` este încă un câmp al skill config (`SkillConfigSchema` în `src/lib/skills/schemas.ts`, implicit `3`), dar executorul nu îl citește.

Deocamdată, reîncercările trebuie implementate în interiorul skill handler-ului însuși. Abilitățile încorporate sunt înregistrate împotriva executorului (ex. `registerBuiltinSkills(executor)`); oricare handler pe care îl înregistrați își poate încheia propria buclă de reîncercare:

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

## SkillMode în detaliu

Enumerarea `SkillMode` (`src/lib/skills/types.ts`) controlează **când și cum** sunt invocate skill-urile:

```ts
enum SkillMode {
  AUTO = "auto", // LLM-ul decide când să apeleze skill-ul
  MANUAL = "manual", // Invocat doar la cererea explicită a utilizatorului
  HYBRID = "hybrid", // Scor AUTO + suprascriere manuală
}
```

> **Notă**: Baza de cod definește `SkillMode` (AUTO/MANUAL/HYBRID), în timp ce câmpul `Skill.mode` utilizează o structură diferită (`"on" | "off" | "auto"`). Acestea sunt asociate, dar nu identice — `SkillMode` este destinat politicii executorului, iar `Skill.mode` este destinat activării individuale a fiecărui skill.

### Când să utilizați fiecare mod

| Mod      | Comportamentul LLM-ului                                                            | Caz de utilizare                                            |
| -------- | ---------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| `AUTO`   | LLM-ul poate apela skill-ul atunci când consideră că este necesar                  | Skill-uri de uz general (citirea fișierelor, cereri HTTP)   |
| `MANUAL` | LLM-ul nu poate apela skill-ul; doar un apel API explicit `executeSkill` îl invocă | Operațiuni sensibile (scrieri în baza de date, plăți)       |
| `HYBRID` | LLM-ul poate sugera skill-ul; utilizatorul trebuie să confirme                     | Skill-uri care au efecte secundare, dar nu sunt periculoase |

### Calcularea scorului AUTO

Când modul `AUTO` este activ, fiecare skill candidat primește un scor în raport cu contextul
cererii prin `scoreAutoSkill()` din `src/lib/skills/injection.ts` — un sistem aditiv
de puncte întregi (potrivirea numelui skill-ului, suprapunerea tokenurilor din nume/etichete/descriere,
indicii privind motivele de fundal, bonus/penalizare pentru indiciul furnizorului). Primele
`AUTO_MAX_SKILLS = 5` skill-uri cu `score >= AUTO_MIN_SCORE = 3` sunt injectate drept
instrumente apelabile, egalitățile fiind departajate după `installCount`, apoi după nume. Consultați tabelul complet de punctaje
din [**Generarea schemei instrumentelor → Calcularea scorului AUTO**](#auto-scoring), prezentat anterior în acest
document; nu există niciun prag în virgulă mobilă de tip `0.6` și niciun calcul al scorului în `registry.ts`.

---

## Catalog de competențe încorporat

OmniRoute este livrat cu un set organizat de abilități încorporate (`src/lib/skills/builtins.ts`). Cele mai comune:

### Alte categorii încorporate

| Categorie    | Abilități                                 | Modul  |
| ------------ | ----------------------------------------- | ------ |
| Fișierul I/O | `file_read`, `file_write`                 | AUTO   |
| HTTP         | `http_request`                            | AUTO   |
| Căutare      | `web_search`                              | AUTO   |
| Cod Exec     | `eval_code` ( JavaScript/Python cu nisip) | HYBRID |
| Sistem       | `execute_command` (execuție CLI cu nisip) | MANUAL |

### Adăugarea unei aptitudini personalizate

Consultați [Plugin SDK & Skills Integration](./PLUGIN_SDK.md) pentru a afla cum să adăugați o abilitate personalizată prin sistemul de pluginuri.

---

## Vezi și

- [MCP-SERVER.md](./MCP-SERVER.md) — înregistrarea instrumentelor MCP și transporturile
- [A2A-SERVER.md](./A2A-SERVER.md) — ciclul de viață al sarcinilor A2A și distribuirea abilităților
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — introducere pentru utilizatori
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — fluxul de procesare a cererilor și harta componentelor
- Sursă: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- Teste: `src/lib/skills/__tests__/integration.test.ts`

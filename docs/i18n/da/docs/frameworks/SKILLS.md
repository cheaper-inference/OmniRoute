# Skills Framework (Dansk)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **Sandhedens kilde:** `src/lib/skills/` og `src/app/api/skills/`

OmniRoute afslører en udvidelig Skills-ramme, der lader sprogmodeller (og operatører) komponere genanvendelige funktioner — fra filsystemlæsninger og HTTP -anmodninger til udførelse af sandbox-kode og kuraterede markedspladsfærdigheder.

En færdighed er en versioneret, skemadefineret arbejdsenhed. OmniRoute kan injicere færdigheder som værktøjsdefinitioner i udgående anmodninger, opsnappe værktøjsopkald, der kommer tilbage fra modellen, køre den matchende behandler, og på ikke-streaming-anmodninger med den server-ejede værktøjsløkke slået til, føre resultatet tilbage til modellen, så samtalen kan fortsætte (se [Streaming og server-ejet værktøjsløkke](#streaming-and-the-server-owned-tool-loop) ). Modellen ser aldrig implementeringen — kun værktøjsgrænsefladen.

---

## Agent Skills vs Omni Skills

OmniRoute har to forskellige, men komplementære færdighedssystemer:

| Dimension        | **Omni færdigheder** (denne doc)                                         | **Agent færdigheder**                                                                           |
| :--------------- | :----------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------- |
| Formål           | LLM tool injection + sandboxed udførelse                                 | SKILL.md katalog for eksterne agenter at opdage og forbruge                                     |
| Sandhedens kilde | `src/lib/skills/` + markedsplads                                         | `src/lib/agentSkills/` + `skills/` bibliotek                                                    |
| Kørselstilstand  | Injiceres i udgående anmodninger, eksekveret på værktøjsopkald hændelser | Statisk markdown-katalog + REST/MCP/A2A -opdagelsesendepunkter                                  |
| Hvem bruger det  | OmniRoute selv (kombinationsrouting, indgående LLM opkald)               | Eksterne agenter, MCP klienter, A2A -orkestre                                                   |
| Tælle            | Variabel (markedsdrevet)                                                 | 45 katalogposter (23 API + 21 CLI + 1 config)                                                   |
| Format           | `SkillDefinition` med værktøjsskema + handler                            | `SKILL.md` frontmatter + markdown krop                                                          |
| Opdagelse        | `/api/skills/*` REST + `omniroute_skills_*` MCP værktøjer                | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP værktøjer + A2A `list-capabilities` |

**Omni færdigheder** er udførelsesmotoren — definerer de, hvad OmniRoute _kan gøre_, når en LLM påkalder et værktøj.

**Agent færdigheder** er dokumentationskataloget — de forklarer eksterne agenter _hvordan man bruger_ OmniRoute's REST API og CLI, med strukturerede SKILL.md filer, der kan føres direkte ind i agentprompter.

For Agent Skills-kataloget, generator, MCP værktøjer og A2A færdigheder, se [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## Begreber

### Færdighedskilder

Tre kilder til færdigheder eksisterer side om side i det samme register:

1. **Indbyggede færdigheder** (`src/lib/skills/builtins.ts`) — leveres med OmniRoute. Dæk de almindelige tilfælde:
   - `file_read`, `file_write` — pr-API-nøgle sandkasse arbejdsområde under `<DATA_DIR>/skills/workspaces/<hashed-key>/`
   - `http_request` — udgående HTTP gennem `safeOutboundFetch` med `guard: "public-only"`
   - `web_search` — pluggbar søgeudbyder med caching (`executeWebSearch`)
   - `eval_code` — Docker-sandboxed `node` eller `python` udførelse
   - `execute_command` — Docker-sandboxed shell-kommando
2. **SkillsMP** ( OmniRoute Marketplace) — hentet fra `https://skillsmp.com/api/v1/skills/search`. Kræver `skillsmpApiKey` i Indstillinger.
3. **SkillsSH** (`skills.sh` fællesskabskatalog) — hentet fra `https://skills.sh/api/search`. Ingen godkendelse nødvendig; SKILL.md indhold hentet fra GitHub rå.

En enkelt "aktiv udbyder" kontrollerer, hvilket katalog dashboardet installeres fra (`src/lib/skills/providerSettings.ts`). Skift det under** Indstillinger → Hukommelse og færdigheder** . Standard: `skillsmp`.

### Færdighedsidentitet

Færdigheder indtastes af `name@version` i in-memory-registret (`src/lib/skills/registry.ts`). Version skal være semver (`^\d+\.\d+\.\d+$`). `resolveVersion()` forstår `^`, `~`, `>`, `>=`, `<`, `<=`, `==` og eksakt match-begrænsninger.

### Færdighedstilstand

Hver færdighed har en runtime-tilstand, der styrer, hvornår den injiceres:

| Mode   | Opførsel                                                                                         |
| ------ | ------------------------------------------------------------------------------------------------ |
| `on`   | Altid injiceret som en værktøjsdefinition                                                        |
| `off`  | Aldrig injiceret, aldrig eksekverbar                                                             |
| `auto` | Scorede mod den indkommende anmodning; injiceres kun, hvis score ≥ `AUTO_MIN_SCORE` (standard 3) |

`auto` er standard for markedsplads-installerede færdigheder. `enabled=true` og `mode="off"` betyder sammen "registreret, men inaktiv" — skifter `enabled` via den gamle kolonne bumps også `mode` så ældre kodestier forbliver konsistente (`src/app/api/skills/[id]/route.ts`).

Færdigheder injiceres kun i anmodninger, som OmniRoute kører ikke-streaming, så en anmodning med `"stream": true` får normalt ingen, uanset tilstanden. Se [Streaming og den serverejede værktøjsløkke](#streaming-and-the-server-owned-tool-loop).

### Status (henrettelser)

Færdighedsudførelser spores i `skill_executions` tabellen med følgende statusser (`src/lib/skills/types.ts`):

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

`SkillRegistry` er en singleton med en 60-sekunders TTL cache (`registry.ts:14`). `loadFromDatabase()` er idempotent og dedupper samtidige opkald via `pendingLoad`. Enhver skrivning (`register`/`unregister`/`unregisterById`) ugyldiggør cachen. Slå versioner op via `getSkillVersions(name)` og `resolveVersion(name, constraint)`.

### Leverandørbevidst injektion

`injectSkills()` i `src/lib/skills/injection.ts` er indgangspunktet, der gør registrerede færdigheder til udbyderspecifikke værktøjsdefinitioner:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

Værktøjsnavnet er kodet som `name@version`, så handleren kan vælge den rigtige version, når modellen kalder den tilbage.

### AUTO Scoring

Når `mode="auto"`, scores hver kandidatfærdighed i forhold til anmodningskonteksten (`scoreAutoSkill()` i `injection.ts`):

| Signal                                      | Points        |
| ------------------------------------------- | ------------- |
| Færdighedsnavn vises ordret i kontekst      | +6            |
| Hvert navnetoken matcher et konteksttoken   | +2            |
| Hver tag-understreng matcher konteksten     | +3            |
| Hvert beskrivelsestoken matcher konteksten  | +1            |
| Baggrundsårsagen matcher et navnetoken      | + 2 pr. token |
| Baggrundsårsagen matcher et tag             | + 2 pr. token |
| Udbydertip i tags matcher anmodningsudbyder | +2 / −2       |

Top `AUTO_MAX_SKILLS = 5` færdigheder med `score >= AUTO_MIN_SCORE = 3` er injiceret. Forbindelser brydes af `installCount` (desc), derefter alfabetisk navn (`injection.ts:225-235`).

### Værktøjsopkaldsaflytning

`handleToolCallExecution()` i `src/lib/skills/interception.ts` påkaldes af chatbehandleren, efter at upstream returnerer et værktøjskaldende svar:

1. `extractToolCalls()` læser udbyderspecifikke former (OpenAI `tool_calls` / Responses `function_call`, Anthropic `tool_use`, Gemini `functionCalls`).
2. Indbyggede værktøjsaliaser (f.eks. `omniroute_web_search` → `web_search`) løses først. Indbyggede handlere kører inline.
3. Alt andet går gennem `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })`.
4. Resultater splejses tilbage i svaret: en `tool_results` array på Chat-afslutninger, `function_call_output` elementer på Responses API og almindelige assistenttekstblokke på Anthropic -meddelelser, fordi Anthropic kun accepterer `tool_result` blokke i brugermeddelelser. Undtagelsen er `omniroute_web_search`, som bliver et `server_tool_use` + `web_search_tool_result` par.

`customSkillExecutionEnabled` i udførelseskonteksten kan indstilles til `false` for kun at tillade indbygget aflytning (bruges af anmodningsstier, der eksplicit deaktiverer brugerdefinerede handlere).

### Streaming og den serverejede værktøjsløkke

Færdigheder og de indbyggede hukommelsesværktøjer injiceres kun i anmodninger, som OmniRoute kører ikke-streaming (`open-sse/handlers/chatCore/memorySkillsInjection.ts`). OmniRoute opsnapper kun værktøjsopkald på ikke-streamingstien, og en streamingklient kører selv sine værktøjer, så en anmodning med `"stream": true` får ingen injicerede værktøjer og får aldrig udleveret et værktøj, som den ikke har erklæret. Undtagelsen er en streaming Responses API klient, eller en Claude klient, der er dirigeret til Cursor, der erklærer et `web_search` værktøj OmniRoute erstatter med sit eget fallback: OmniRoute kører den anmodning om ikke-streaming og afspiller det endelige svar som SSE (`open-sse/handlers/chatCore.ts`), så det følger ikke-streaming-reglerne nedenfor. En streamingagent, der har brug for færdigheder eller hukommelse, kan kalde dem over MCP i stedet med `omniroute_skills_*` -værktøjerne (se [MCP værktøjer](#mcp-tools) ) og `omniroute_memory_*` værktøjerne.

På en ikke-streaming-anmodning afhænger hvad der sker, efter at modellen kalder en injiceret færdighed, af `SERVER_OWNED_TOOL_LOOP_ENABLED` -funktionsflaget ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ), som er slået fra som standard:

- **Flag fra (standard).** OmniRoute kører færdigheden og tilføjer resultatet til svaret, som beskrevet i [Tool Call Interception](#tool-call-interception), men det kalder ikke modellen igen, så modellen ser aldrig resultatet. Ved Chat-afslutninger ender svaret stadig med modellens værktøjskald (`finish_reason: "tool_calls"`) og bærer output i `tool_results`. For at fortsætte skal klienten selv sende resultatet tilbage.
- **Flag på.** For chat-afslutninger (`/v1/chat/completions`) og Anthropic -meddelelser (`/v1/messages`), sender OmniRoute færdighedsresultaterne tilbage til modellen og returnerer modellens næste svar (`src/lib/skills/serverOwnedToolLoop.ts`). Den foretager højst 3 opfølgende opkald (`MAX_FOLLOW_UPS`) inden for et 120-sekunders budget (`LOOP_BUDGET_MS`). Sløjfen stopper tidligt, og svaret bærer de færdighedsresultater, der er indsamlet hidtil, når modellen også kalder et værktøj, som klienten har erklæret, når værktøjsoutputtet når sin størrelsesgrænse, eller når opfølgningsantallet eller tidsbudgettet løber ud.

Løkken kører kun for de to APIs. Den kører aldrig for streaminganmodninger eller for svarene API (`/v1/responses`), hvad end flaget siger (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`). At køre det på streaminganmodninger spores i [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478).

---

## Docker-sandbox

Ikke-indbyggede kodestier (`eval_code`, `execute_command`) kører inde i Docker via `SandboxRunner` (`src/lib/skills/sandbox.ts`). Hver container startes med:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (når readOnly=true)
```

Standardværdier (`SandboxRunner.DEFAULT_CONFIG`):

| Felt             | Standardværdi   | Bemærkninger                                                       |
| ---------------- | --------------- | ------------------------------------------------------------------ |
| `cpuLimit`       | 100 (= 0.1 CPU) | Divideres med 1000, før den sendes til `--cpus`                    |
| `memoryLimit`    | 256 MB          | Hård grænse                                                        |
| `timeout`        | 30000 ms        | Blød afslutning via `SIGTERM` + `docker kill`                      |
| `networkEnabled` | `false`         | Bliver til `--network none`                                        |
| `readOnly`       | `true`          | Rodfilsystemet er skrivebeskyttet; `/tmp` og `/workspace` er tmpfs |

`SandboxRunner.kill(id)` og `killAll()` eksponeres til nedlukning; kørende containere spores i `runningContainers: Map<string, ChildProcess>`.

### Miljøvariabler til sandboxen

Konfigureres via `process.env` i `src/lib/skills/builtins.ts`:

| Miljøvariabel                     | Standardværdi    | Formål                                                                                         |
| --------------------------------- | ---------------- | ---------------------------------------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB) | Grænse for `file_read` og `file_write`                                                         |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`         | Grænse for svarindholdet fra `http_request`                                                    |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`         | Grænse for stdout/stderr, der returneres til kalderen                                          |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`          | Standardtimeout for kommandoer i sandboxen; begrænset til 60 s                                 |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`          | Overordnet kontrol for udgående trafik. Angiv `1` eller `true` for at tillade tilvalg pr. kald |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (se nedenfor)    | Kommasepareret liste over tilladte Docker-images                                               |

Som standard er følgende images tilladt: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`. Eventuelle tilføjelser via `SKILLS_ALLOWED_SANDBOX_IMAGES` flettes sammen med standardværdierne; ukendte images afvises af `normalizeImage()`.

> Bemærk: Der findes ingen separat miljøvariabel med navnet `SKILLS_EXECUTION_TIMEOUT_MS`. Timeouten for handleren uden for sandboxen er hårdkodet til 30 s i `SkillExecutor` (`executor.ts:13`), men kan tilsidesættes under kørsel via `skillExecutor.setTimeout(ms)`.

### Isolering af arbejdsområde

`file_read` og `file_write` fortolker hver sti relativt til et arbejdsområde pr. API-nøgle på `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/`. Stigennemgang (`..`) og forbudte segmenter (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) afvises før enhver disk-I/O.

### HTTP-forstærkning

`http_request` (`builtins.ts:257`):

- Liste over tilladte metoder: `GET, HEAD, POST, PUT, PATCH, DELETE`
- Blokerede udgående headere: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- Omdirigeringer deaktiveret (`allowRedirect: false`)
- Dirigeres gennem `safeOutboundFetch` med `guard: "public-only"` (private adresser og loopback-områder blokeres)
- Svaret afkortes ved `SKILLS_MAX_HTTP_RESPONSE_BYTES`; klienten ser `truncated: true`

---

## Lagring

Skemaet findes i to migreringer:

- `src/lib/db/migrations/016_create_skills.sql` — grundlæggende `skills`- og `skill_executions`-tabeller med indekser på `(api_key_id, name)` og `(skill_id, status, created_at)`.
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — føjer `mode`, `source_provider`, `tags` (JSON) og `install_count` til `skills`.

`skill_executions.status` er begrænset på databaseniveau: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`.

---

## REST API

Alle endepunkter lever under `src/app/api/skills/`. Administrationsendepunkter (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`) kræver** ledelsesaut** via `requireManagementAuth()`. marketplace/install -strømmene bruger den lettere `isAuthenticated()` (session eller API tast).

| Slutpunkt | Metode | Formål |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | Liste registrerede færdigheder. Understøtter `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, paginering |
| `/api/skills/[id]` | PUT | Opdater `enabled` eller `mode` |
| `/api/skills/[id]` | DELETE | Afmeld med id |
| `/api/skills/install` | POST | Installer en tilpasset færdighed (handlerkode + skema) |
| `/api/skills/marketplace` | GET | Søg i SkillsMP -kataloget (returnerer populære standardindstillinger, når `q` er tom) |
| `/api/skills/marketplace/install` | POST | Installer en SkillsMP færdighed (kræver aktiv udbyder = `skillsmp`) |
| `/api/skills/skillssh` | GET | Søg i skills.sh -kataloget (`?q=&limit=`, begrænset til 100) |
| `/api/skills/skillssh/install` | POST | Installer en skills.sh færdighed (kræver aktiv udbyder = `skillssh`) |
| `/api/skills/executions` | GET | Sideinddelt eksekveringshistorik (`?apiKeyId=`) |
| `/api/skills/executions` | POST | Udfør en registreret færdighed ad hoc |

`POST /api/skills/executions` -endepunktet returnerer HTTP `503` med `{ error: "Skills execution is disabled..." }`, når `settings.skillsEnabled === false` (`executor.ts:42-45`). Operatører kan dreje hovedkontakten fra** Indstillinger → AI** .

### Eksempel: Installer en tilpasset færdighed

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

`handlerCode` -strengen er en** Opslag på handlernavn** — ikke eksekverbar kode. Eksekveren kortlægger det via `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`). Markedspladsinstallationer gemmer i stedet `SKILL.md` teksten i dette felt: når modellen kalder et sådant værktøj, returnerer OmniRoute den tekst som værktøjsresultatet, op til 32.000 tegn og med en meddelelse, når den blev afkortet. Vilkårlig brugerleveret kilde evalueres ikke, og ingen kode fra en markedsplads udføres.

---

## MCP-værktøjer

Fire MCP-værktøjer omslutter skill-grænsefladen (`open-sse/mcp-server/tools/skillTools.ts`). De registreres automatisk, når MCP-serveren starter.

| Værktøj                       | Beskrivelse                                                |
| ----------------------------- | ---------------------------------------------------------- |
| `omniroute_skills_list`       | Vis skills, valgfrie filtre: `apiKeyId`, `name`, `enabled` |
| `omniroute_skills_enable`     | Aktivér/deaktivér en skill via `skillId`                   |
| `omniroute_skills_execute`    | Kør en skill med et input-payload                          |
| `omniroute_skills_executions` | Seneste eksekveringshistorik (standard 50, maks. 100)      |

Se [MCP-SERVER.md](./MCP-SERVER.md) for opsætning af transport og tildeling af scopes.

---

## Tilføjelse af en ny indbygget færdighed

1. **Definer handleren** `src/lib/skills/builtins.ts`. Signatur: `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **Sandboxed kodesti?** Ring til `sandboxRunner.run(image, command, env, sandboxConfig({...}))`. Brug `normalizeImage()` mod tilladelseslisten.
3. **Filsystemsti?** Kør altid gennem `resolveWorkspacePath(input, context)`, før du rører ved disken.
4. **Netværksopkald?** Brug `safeOutboundFetch` med `guard: "public-only"`; rense headere via `sanitizeHeaders()`.
5. **Register** ved at tilføje posten til `builtinSkills`.
6. **Tråd indbyggede værktøjsaliaser** (valgfrit) i `BUILTIN_TOOL_ALIASES` (`interception.ts:23`), hvis opstrømsmodellen udsender et andet navn.
7. **Tests** i `src/lib/skills/__tests__/` (Vitest).

---

## Tilføjelse af en brugerdefineret (ikke-indbygget) skill

1. Registrér handleren ved processtart:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. Indsæt skillen via `POST /api/skills/install` (`handlerCode`-feltet skal matche navnet på den registrerede handler).
3. Skift `mode` til `on` eller `auto` via `PUT /api/skills/[id]`.

---

## Driftstips

- **Hovedafbryder:** `settings.skillsEnabled = false` blokerer al eksekvering og returnerer HTTP `503` på `/api/skills/executions`. Registret fortsætter med at blive indlæst.
- **Begræns udgående trafik:** Lad `SKILLS_SANDBOX_NETWORK_ENABLED` være udefineret (standard) for fuldt air-gapped sandboxing. `networkEnabled: true` pr. kald kræver stadig, at hovedadgangen er aktiveret.
- **Tillad specifikke images:** Indstil `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"` for at udvide tilladelseslisten.
- **Revidér eksekveringer:** `/dashboard/skills/executions` og `omniroute_skills_executions` forespørger begge `skill_executions`. Vellykkede kørsler inkluderer `durationMs`; fejl inkluderer `errorMessage`.
- **Cacheinvalidering:** Kald `skillRegistry.invalidateCache()` efter manuelle databaseændringer; vent ellers 60 s.
- **Anonymt workspace:** Når `apiKeyId` er tom, hashes alle kald til det samme `"anonymous"`-workspace — kode, der tager højde for deling, bør altid videregive en rigtig nøgle.

---

## Udførelseslivscyklus (v3.8.16 +)

`SkillExecutor` (`src/lib/skills/executor.ts`) er en** singleton** der styrer enhver færdighedspåkaldelse. Forståelse af dens livscyklus er afgørende for fejlfinding af timeouts, genforsøg og udførelsestilstand.

### 5-trins livscyklus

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

### Standardkonfiguration

| Indstilling | Misligholdelse    | Konfigurerbar via              |
| ----------- | ----------------- | ------------------------------ |
| `timeout`   | `30000` (30'erne) | `skillExecutor.setTimeout(ms)` |

> **Vigtig** : Eksekveren er en singleton —, der kalder `setTimeout()` påvirker alle efterfølgende påkald globalt. Timeouts pr. færdighed understøttes ikke i øjeblikket; hvis du har brug for forskellige timeouts pr. færdighed, skal du indsende separate processer eller udskifte udføreren.

### Statusværdier

Fra `src/lib/skills/types.ts`:

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **Note** : `TIMEOUT` status er defineret i enum, men er** faktisk ikke skrevet til DB** ved den aktuelle eksekveringsimplementering vises — timeouts som `ERROR` med meddelelsen `"Skill execution timed out"`. Statusoversigten er reserveret til fremtidig brug.

### Inspicering af henrettelser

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

### Prøv adfærd igen

Eksekutoren forsøger ikke igen. Dens `execute()` metode gør et enkelt forsøg. `maxRetries` er stadig et felt i færdighedskonfigurationen (`SkillConfigSchema` i `src/lib/skills/schemas.ts`, standard `3`), men udføreren læser det ikke.

Indtil videre skal genforsøg implementeres i selve færdighedshandleren. Indbyggede færdigheder registreres mod bobestyreren (f.eks. `registerBuiltinSkills(executor)`); Uanset hvilken handler, du registrerer, kan den indpakke sin egen genforsøgsløkke:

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

## SkillMode i detaljer

Enum'en `SkillMode` (`src/lib/skills/types.ts`) styrer **hvornår og hvordan** skills aktiveres:

```ts
enum SkillMode {
  AUTO = "auto", // LLM'en beslutter, hvornår skillen skal kaldes
  MANUAL = "manual", // Aktiveres kun efter en udtrykkelig brugeranmodning
  HYBRID = "hybrid", // AUTO-scoring + manuel tilsidesættelse
}
```

> **Bemærk**: Kodebasen definerer `SkillMode` (AUTO/MANUAL/HYBRID), mens feltet `Skill.mode` bruger en anden struktur (`"on" | "off" | "auto"`). De er relaterede, men ikke identiske — `SkillMode` bruges til eksekveringspolitikken, mens `Skill.mode` bruges til aktivering af den enkelte skill.

### Hvornår hver tilstand skal bruges

| Tilstand | LLM-adfærd                                                                            | Anvendelsestilfælde                                        |
| -------- | ------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| `AUTO`   | LLM'en kan kalde skillen, når den vurderer, at det er nødvendigt                      | Skills til generelle formål (fillæsning, HTTP-anmodninger) |
| `MANUAL` | LLM'en kan ikke kalde skillen; kun et eksplicit `executeSkill`-API-kald aktiverer den | Følsomme handlinger (databaseskrivninger, betalinger)      |
| `HYBRID` | LLM'en kan foreslå skillen; brugeren skal bekræfte                                    | Skills, der har bivirkninger, men ikke er farlige          |

### AUTO-scoring

Når tilstanden `AUTO` er aktiv, scores hver potentiel skill i forhold til
anmodningens kontekst af `scoreAutoSkill()` i `src/lib/skills/injection.ts` — et additivt
heltalspointsystem (match på skill-navn, overlap mellem tokens i navn/tags/beskrivelse,
hints om baggrundsårsager, bonus/straf for udbyderhints). De øverste
`AUTO_MAX_SKILLS = 5` skills med `score >= AUTO_MIN_SCORE = 3` injiceres som
værktøjer, der kan kaldes. Ved pointlighed sorteres der efter `installCount` og derefter navn. Se den fulde pointtabel
i [**Generering af værktøjsskema → AUTO-scoring**](#auto-scoring) tidligere i dette
dokument; der findes ingen tærskel med decimaltal som `0.6` og ingen scoring i `registry.ts`.

---

## Indbygget færdighedskatalog

OmniRoute afsendes med et udvalgt sæt indbyggede færdigheder (`src/lib/skills/builtins.ts`). De mest almindelige:

### Andre indbyggede kategorier

| Kategori  | Færdigheder                                  | Mode   |
| --------- | -------------------------------------------- | ------ |
| Fil I/O   | `file_read`, `file_write`                    | AUTO   |
| HTTP      | `http_request`                               | AUTO   |
| Søge      | `web_search`                                 | AUTO   |
| Code Exec | `eval_code` (sandboxed JavaScript/Python)    | HYBRID |
| System    | `execute_command` (sandboxed CLI -udførelse) | MANUAL |

### Tilføjelse af en tilpasset færdighed

Se [Plugin SDK & Skills Integration](./PLUGIN_SDK.md) for, hvordan du tilføjer en brugerdefineret færdighed via plugin-systemet.

---

## Se også

- [MCP-SERVER.md](./MCP-SERVER.md) — registrering af MCP-værktøjer og transportmekanismer
- [A2A-SERVER.md](./A2A-SERVER.md) — A2A-opgavers livscyklus og videresendelse til færdigheder
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — brugervendt introduktion
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — anmodningspipeline og komponentoversigt
- Kilde: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- Tests: `src/lib/skills/__tests__/integration.test.ts`

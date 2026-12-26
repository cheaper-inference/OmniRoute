# Skills Framework (Svenska)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **Sanningens källa:** `src/lib/skills/` och `src/app/api/skills/`

OmniRoute exponerar ett utbyggbart Skills-ramverk som låter språkmodeller (och operatörer) komponera återanvändbara funktioner — från filsystemläsningar och HTTP förfrågningar till körning av sandlådekod och kurerade marknadsplatsfärdigheter.

En färdighet är en versionerad, schemadefinierad arbetsenhet. OmniRoute kan injicera färdigheter som verktygsdefinitioner i utgående förfrågningar, avlyssna verktygsanrop som kommer tillbaka från modellen, köra matchningshanteraren och, på icke-strömmande förfrågningar med den serverägda verktygsslingan påslagen, återkoppla resultatet till modellen så att konversationen kan fortsätta (se [Streaming och serverägda verktygsloopen](#streaming-and-the-server-owned-tool-loop) ). Modellen ser aldrig implementeringen — bara verktygsgränssnittet.

---

## Agent Skills vs Omni Skills

OmniRoute har två distinkta men kompletterande färdighetssystem:

| Dimensionera     | **Omni Skills** (denna doc)                                              | **Agentfärdigheter**                                                                  |
| :--------------- | :----------------------------------------------------------------------- | :------------------------------------------------------------------------------------ |
| Ändamål          | LLM verktygsinjektion + sandlådeutförande                                | SKILL.md katalog för externa agenter att upptäcka och konsumera                       |
| Sanningens källa | `src/lib/skills/` + marknadsplats                                        | `src/lib/agentSkills/` + `skills/` katalogen                                          |
| Körtidsläge      | Injiceras i utgående förfrågningar, exekveras på verktygsanropshändelser | Statisk markdown-katalog + REST/MCP/A2A -upptäcktsändpunkter                          |
| Vem använder det | OmniRoute själv (combo routing, inkommande LLM samtal)                   | Externa agenter, MCP klienter, A2A -arrangörer                                        |
| Räkna            | Variabel (marknadsdriven)                                                | 45 katalogposter (23 API + 21 CLI + 1 config)                                         |
| Formatera        | `SkillDefinition` med verktygsschema + hanterare                         | `SKILL.md` frontmatter + markdown-kropp                                               |
| Upptäckt         | `/api/skills/*` REST + `omniroute_skills_*` MCP                          | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP + A2A `list-capabilities` |

**Omni Skills** är exekveringsmotorn — definierar de vad OmniRoute _kan göra_ när en LLM anropar ett verktyg.

**Agentfärdigheter** är dokumentationskatalogen — förklarar de för externa agenter _hur man använder_ OmniRouteREST API och CLI, med strukturerade SKILL.md filer som kan matas direkt in i agentprompter.

För Agent Skills-katalogen, generator, MCP verktyg och A2A färdigheter, se [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## Begrepp

### Färdighetskällor

Tre kompetenskällor samexisterar i samma register:

1. **Inbyggd kompetens** (`src/lib/skills/builtins.ts`) — levereras med OmniRoute. Täck de vanliga fallen:
   - `file_read`, `file_write` — per API-nyckel sandlåda arbetsyta under `<DATA_DIR>/skills/workspaces/<hashed-key>/`
   - `http_request` — utgående HTTP genom `safeOutboundFetch` med `guard: "public-only"`
   - `web_search` — pluggbar sökleverantör med caching (`executeWebSearch`)
   - `eval_code` — Docker-sandboxad `node` eller `python` exekvering
   - `execute_command` — Docker-sandboxed shell-kommando
2. **SkillsMP** ( OmniRoute Marketplace) — hämtas från `https://skillsmp.com/api/v1/skills/search`. Kräver `skillsmpApiKey` i Inställningar.
3. **SkillsSH** (`skills.sh` gemenskapskatalog) — hämtad från `https://skills.sh/api/search`. Ingen autentisering behövs; SKILL.md innehåll hämtat från GitHub raw.

En enda "aktiv leverantör" styr vilken katalog instrumentpanelen installeras från (`src/lib/skills/providerSettings.ts`). Växla den under** Inställningar → Memory & Skills** . Standard: `skillsmp`.

### Färdighetsidentitet

Färdigheter knappas in av `name@version` i minnesregistret (`src/lib/skills/registry.ts`). Version måste vara semver (`^\d+\.\d+\.\d+$`). `resolveVersion()` förstår `^`, `~`, `>`, `>=`, `<`, `<=`, `==` och exakt matchningsbegränsningar.

### Skicklighetsläge

Varje färdighet har ett körtidsläge som styr när den injiceras:

| Läge   | Beteende                                                                                           |
| ------ | -------------------------------------------------------------------------------------------------- |
| `on`   | Injiceras alltid som verktygsdefinition                                                            |
| `off`  | Aldrig injicerad, aldrig körbar                                                                    |
| `auto` | Gjorde poäng mot den inkommande begäran; injiceras endast om poäng ≥ `AUTO_MIN_SCORE` (standard 3) |

`auto` är standard för färdigheter som är installerade på marknaden. `enabled=true` och `mode="off"` betyder tillsammans "registrerad men inaktiv" — växlar `enabled` via den äldre kolumnen bumpar också `mode` så att äldre kodvägar förblir konsekventa (`src/app/api/skills/[id]/route.ts`).

Färdigheter injiceras endast i förfrågningar som OmniRoute kör icke-strömmande, så en begäran med `"stream": true` får normalt ingen, oavsett läge. Se [Streaming och den serverägda verktygsslingan](#streaming-and-the-server-owned-tool-loop).

### Status (avrättningar)

Exekveringar av färdigheter spåras i `skill_executions` tabellen med följande statusar (`src/lib/skills/types.ts`):

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### Registercache

`SkillRegistry` är en singleton med en 60-sekunders TTL cache (`registry.ts:14`). `loadFromDatabase()` är idempotent och deduparar samtidiga samtal via `pendingLoad`. Varje skrivning (`register`/`unregister`/`unregisterById`) ogiltigförklarar cachen. Slå upp versioner via `getSkillVersions(name)` och `resolveVersion(name, constraint)`.

### Leverantörsmedveten injektion

`injectSkills()` i `src/lib/skills/injection.ts` är startpunkten som förvandlar registrerade färdigheter till leverantörsspecifika verktygsdefinitioner:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

Verktygsnamnet är kodat som `name@version` så att hanteraren kan välja rätt version när modellen ringer tillbaka den.

### AUTO Poängsättning

När `mode="auto"`, poängsätts varje kandidatfärdighet mot begärankontexten (`scoreAutoSkill()` i `injection.ts`):

| Signal                                                   | Poäng         |
| -------------------------------------------------------- | ------------- |
| Färdighetsnamn visas ordagrant i sitt sammanhang         | +6            |
| Varje namntoken matchar en kontexttoken                  | +2            |
| Varje taggdelsträng matchar sammanhanget                 | +3            |
| Varje beskrivningstoken matchar sammanhanget             | +1            |
| Bakgrundsanledning matchar en namntoken                  | + 2 per token |
| Bakgrundsanledningen matchar en tagg                     | + 2 per token |
| Leverantörstips i taggar matchar leverantören av begäran | +2 / −2       |

Top `AUTO_MAX_SKILLS = 5` färdigheter med `score >= AUTO_MIN_SCORE = 3` injiceras. Banden bryts av `installCount` (desc), sedan alfabetiskt namn (`injection.ts:225-235`).

### Verktyg samtalsavlyssning

`handleToolCallExecution()` i `src/lib/skills/interception.ts` anropas av chathanteraren efter att uppströms returnerar ett verktygsanropssvar:

1. `extractToolCalls()` läser leverantörsspecifika former (OpenAI `tool_calls` / Responses `function_call`, Anthropic `tool_use`, Gemini `functionCalls`).
2. Inbyggda verktygsalias (t.ex. `omniroute_web_search` → `web_search`) löses först. Inbyggda hanterare körs inline.
3. Allt annat går genom `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })`.
4. Resultaten skarvas tillbaka till svaret: en `tool_results` matris för chattavslutningar, `function_call_output` objekt på svaren API och vanliga assistenttextblock på Anthropic -meddelanden, eftersom Anthropic endast accepterar `tool_result` block i användarmeddelanden. Undantaget är `omniroute_web_search`, som blir ett `server_tool_use` + `web_search_tool_result` -par.

`customSkillExecutionEnabled` i exekveringskontexten kan ställas in till `false` för att endast tillåta inbyggd avlyssning (används av begärande sökvägar som uttryckligen inaktiverar användardefinierade hanterare).

### Streaming och den serverägda verktygsslingan

Färdigheter och de inbyggda minnesverktygen injiceras endast i förfrågningar som OmniRoute kör icke-strömmande (`open-sse/handlers/chatCore/memorySkillsInjection.ts`). OmniRoute fångar upp verktygsanrop endast på den icke-strömmande sökvägen, och en strömmande klient kör sina verktyg själv, så en begäran med `"stream": true` får inga injicerade verktyg och får aldrig ett verktyg som den inte deklarerat. Undantaget är en strömmande Responses API -klient, eller en Claude klient dirigerad till Cursor, som förklarar att ett `web_search` verktyg OmniRoute ersätter med sin egen reserv: OmniRoute kör den begäran om icke-strömning och spelar upp det slutliga svaret som SSE (`open-sse/handlers/chatCore.ts`), så det följer reglerna för icke-strömning nedan. En streamingagent som behöver färdigheter eller minne kan kalla dem över MCP istället, med `omniroute_skills_*` verktygen (se [MCP -verktygen](#mcp-tools) ) och `omniroute_memory_*` verktygen.

På en icke-strömmande begäran, vad som händer efter att modellen anropar en injicerad färdighet beror på `SERVER_OWNED_TOOL_LOOP_ENABLED` -funktionsflaggan ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ), som är avstängd som standard:

- **Flagga av (standard).** OmniRoute kör färdigheten och lägger till resultatet till svaret, som beskrivs i [Tool Call Interception](#tool-call-interception), men den anropar inte modellen igen, så modellen ser aldrig resultatet. På Chat Completions slutar svaret fortfarande med modellens verktygsanrop (`finish_reason: "tool_calls"`) och bär utdata i `tool_results`. För att fortsätta måste klienten skicka tillbaka resultatet själv.
- **Flagga på.** För chattavslut (`/v1/chat/completions`) och Anthropic -meddelanden (`/v1/messages`), skickar OmniRoute färdighetsresultaten tillbaka till modellen och returnerar modellens nästa svar (`src/lib/skills/serverOwnedToolLoop.ts`). Den gör högst 3 uppföljningssamtal (`MAX_FOLLOW_UPS`) inom en 120-sekunders budget (`LOOP_BUDGET_MS`). Slingan stannar tidigt och svaret bär de färdighetsresultat som hittills samlats in, när modellen också anropar ett verktyg som klienten deklarerat, när verktygsutgången når sin storleksgräns eller när uppföljningsräkningen eller tidsbudgeten tar slut.

Slingan körs endast för dessa två APIs. Den körs aldrig för strömningsförfrågningar eller för svaren API (`/v1/responses`), vad än flaggan säger (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`). Att köra det på streamingförfrågningar spåras i [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478).

---

## Docker-sandbox

Icke-inbyggda kodsökvägar (`eval_code`, `execute_command`) körs i Docker via `SandboxRunner` (`src/lib/skills/sandbox.ts`). Varje container startas med:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (när readOnly=true)
```

Standardvärden (`SandboxRunner.DEFAULT_CONFIG`):

| Fält             | Standardvärde   | Anmärkningar                                                     |
| ---------------- | --------------- | ---------------------------------------------------------------- |
| `cpuLimit`       | 100 (= 0.1 CPU) | Divideras med 1000 innan det skickas till `--cpus`               |
| `memoryLimit`    | 256 MB          | Hård gräns                                                       |
| `timeout`        | 30000 ms        | Mjuk avslutning via `SIGTERM` + `docker kill`                    |
| `networkEnabled` | `false`         | Blir `--network none`                                            |
| `readOnly`       | `true`          | Rotfilsystemet är skrivskyddat; `/tmp` och `/workspace` är tmpfs |

`SandboxRunner.kill(id)` och `killAll()` exponeras för avstängning; körande containrar spåras i `runningContainers: Map<string, ChildProcess>`.

### Miljövariabler för sandlådan

Konfigureras via `process.env` i `src/lib/skills/builtins.ts`:

| Miljövariabel                     | Standardvärde    | Syfte                                                                                      |
| --------------------------------- | ---------------- | ------------------------------------------------------------------------------------------ |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB) | Gräns för `file_read` och `file_write`                                                     |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`         | Gräns för svarskroppen från `http_request`                                                 |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`         | Gräns för stdout/stderr som returneras till anroparen                                      |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`          | Standardtidsgräns för kommandon i sandlådan; begränsad till 60 s                           |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`          | Huvudspärr för utgående trafik. Ange `1` eller `true` för att tillåta aktivering per anrop |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (se nedan)       | Kommaseparerad lista över tillåtna Docker-avbilder                                         |

Tillåtna standardavbilder: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`. Eventuella tillägg via `SKILLS_ALLOWED_SANDBOX_IMAGES` slås samman med standardvärdena; okända avbilder avvisas av `normalizeImage()`.

> Observera: det finns ingen separat miljövariabel `SKILLS_EXECUTION_TIMEOUT_MS`. Tidsgränsen för hanteraren utanför sandlådan är hårdkodad till 30 s i `SkillExecutor` (`executor.ts:13`), men kan åsidosättas vid körning via `skillExecutor.setTimeout(ms)`.

### Isolering av arbetsytor

`file_read` och `file_write` löser varje sökväg relativt en arbetsyta per API-nyckel vid `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/`. Sökvägstraversering (`..`) och förbjudna segment (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) avvisas innan någon disk-I/O utförs.

### HTTP-härdning

`http_request` (`builtins.ts:257`):

- Lista över tillåtna metoder: `GET, HEAD, POST, PUT, PATCH, DELETE`
- Blockerade utgående huvuden: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- Omdirigeringar är inaktiverade (`allowRedirect: false`)
- Dirigeras genom `safeOutboundFetch` med `guard: "public-only"` (privata adresser och loopback-intervall blockeras)
- Svaret trunkeras vid `SKILLS_MAX_HTTP_RESPONSE_BYTES`; klienten ser `truncated: true`

---

## Lagring

Schemat finns i två migreringar:

- `src/lib/db/migrations/016_create_skills.sql` — grundtabellerna `skills` och `skill_executions`, med index för `(api_key_id, name)` och `(skill_id, status, created_at)`.
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — lägger till `mode`, `source_provider`, `tags` (JSON), `install_count` i `skills`.

`skill_executions.status` begränsas på databasnivå: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`.

---

## REST API

Alla slutpunkter lever under `src/app/api/skills/`. Management endpoints (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`) kräver** förvaltningsbehörighet** via `requireManagementAuth()`. marketplace/install -flödena använder den lättare `isAuthenticated()` (session eller API tangenten).

| Slutpunkt | Metod | Ändamål |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | Lista registrerade färdigheter. Stöder `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, paginering |
| `/api/skills/[id]` | PUT | Uppdatera `enabled` eller `mode` |
| `/api/skills/[id]` | DELETE | Avregistrera med id |
| `/api/skills/install` | POST | Installera en anpassad färdighet (hanterarkod + schema) |
| `/api/skills/marketplace` | GET | Sök i SkillsMP -katalogen (återställer populära standardinställningar när `q` är tom) |
| `/api/skills/marketplace/install` | POST | Installera en SkillsMP -färdighet (kräver aktiv leverantör = `skillsmp`) |
| `/api/skills/skillssh` | GET | Sök i skills.sh -katalogen (`?q=&limit=`, högst 100) |
| `/api/skills/skillssh/install` | POST | Installera en skills.sh -färdighet (kräver aktiv leverantör = `skillssh`) |
| `/api/skills/executions` | GET | Paginerad exekveringshistorik (`?apiKeyId=`) |
| `/api/skills/executions` | POST | Utför en registrerad färdighet ad-hoc |

`POST /api/skills/executions` -slutpunkten returnerar HTTP `503` med `{ error: "Skills execution is disabled..." }` när `settings.skillsEnabled === false` (`executor.ts:42-45`). Operatörer kan vända huvudströmbrytaren från** Inställningar → AI** .

### Exempel: installera en anpassad färdighet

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

`handlerCode` strängen är en** Sökning av hanterarens namn** — inte körbar kod. Exekutorn mappar det via `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`). Marketplace-installationer lagrar istället `SKILL.md` texten i det här fältet: när modellen anropar ett sådant verktyg, returnerar OmniRoute den texten som verktygsresultat, upp till 32 000 tecken och med ett meddelande när det trunkerades. Godtycklig källa som tillhandahålls av användaren evalueras inte och ingen kod från en marknadsplats exekveras.

---

## MCP-verktyg

Fyra MCP-verktyg kapslar in funktionsytan (`open-sse/mcp-server/tools/skillTools.ts`). De registreras automatiskt när MCP-servern startar.

| Verktyg                       | Beskrivning                                                     |
| ----------------------------- | --------------------------------------------------------------- |
| `omniroute_skills_list`       | Lista funktioner, valfria filter: `apiKeyId`, `name`, `enabled` |
| `omniroute_skills_enable`     | Aktivera/inaktivera en funktion via `skillId`                   |
| `omniroute_skills_execute`    | Kör en funktion med en indatapayload                            |
| `omniroute_skills_executions` | Senaste körningshistoriken (standardvärde 50, högst 100)        |

Se [MCP-SERVER.md](./MCP-SERVER.md) för konfiguration av transport och tilldelning av behörighetsområden.

---

## Lägga till en ny inbyggd färdighet

1. **Definiera hanteraren** i `src/lib/skills/builtins.ts`. Signatur: `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **Sandboxad kodsökväg?** Ring `sandboxRunner.run(image, command, env, sandboxConfig({...}))`. Använd `normalizeImage()` mot godkännandelistan.
3. **Filsystemsökväg?** Passera alltid genom `resolveWorkspacePath(input, context)` innan du rör vid skivan.
4. **Nätverkssamtal?** Använd `safeOutboundFetch` med `guard: "public-only"`; sanera rubriker via `sanitizeHeaders()`.
5. **Register** genom att lägga till posten i `builtinSkills`.
6. **Tråd inbyggda verktygsalias** (valfritt) i `BUILTIN_TOOL_ALIASES` (`interception.ts:23`) om uppströmsmodellen avger ett annat namn.
7. **Tester** i `src/lib/skills/__tests__/` (Vitest).

---

## Lägga till en anpassad (ej inbyggd) funktion

1. Registrera hanteraren när processen startar:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. Infoga funktionen via `POST /api/skills/install` (fältet `handlerCode` måste matcha namnet på den registrerade hanteraren).
3. Ändra `mode` till `on` eller `auto` via `PUT /api/skills/[id]`.

---

## Driftstips

- **Huvudströmbrytare:** `settings.skillsEnabled = false` blockerar all körning och returnerar HTTP `503` på `/api/skills/executions`. Registret fortsätter att läsas in.
- **Lås utgående trafik:** låt `SKILLS_SANDBOX_NETWORK_ENABLED` vara ej angiven (standard) för en helt nätverksisolerad sandlåda. `networkEnabled: true` för ett enskilt anrop kräver fortfarande att huvudspärren är öppen.
- **Tillåt specifika avbildningar:** ange `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"` för att utöka listan över tillåtna avbildningar.
- **Granska körningar:** `/dashboard/skills/executions` och `omniroute_skills_executions` frågar båda mot `skill_executions`. Lyckade körningar inkluderar `durationMs`; misslyckanden inkluderar `errorMessage`.
- **Cacheinvalidering:** anropa `skillRegistry.invalidateCache()` efter manuella databasändringar; vänta annars 60 s.
- **Anonym arbetsyta:** när `apiKeyId` är tomt hashas alla anrop till samma `"anonymous"`-arbetsyta — kod som hanterar delning bör alltid skicka en riktig nyckel.

---

## Exekveringslivscykel (v3.8.16 +)

`SkillExecutor` (`src/lib/skills/executor.ts`) är en** singel** som hanterar varje färdighetsanrop. Att förstå dess livscykel är avgörande för att felsöka timeouts, återförsök och körningstillstånd.

### 5-stegs livscykel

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

| Miljö     | Standard         | Konfigurerbar via              |
| --------- | ---------------- | ------------------------------ |
| `timeout` | `30000` (30-tal) | `skillExecutor.setTimeout(ms)` |

> **Viktig** : Exekutorn är en singleton — som anropar `setTimeout()` påverkar alla efterföljande anrop globalt. Timeouts per färdighet stöds för närvarande inte; om du behöver olika timeouts per färdighet, skicka in separata processer eller dela exekutorn.

### Statusvärden

Från `src/lib/skills/types.ts`:

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **Notera** : `TIMEOUT` statusen definieras i enumen men är** faktiskt inte skrivet till DB** av den aktuella exekveringsimplementeringen visas — timeouts som `ERROR` med meddelandet `"Skill execution timed out"`. Statusnumret är reserverat för framtida bruk.

### Inspektera avrättningar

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

### Försök igen Beteende

Exekutorn försöker inte igen. Dess `execute()` metod gör ett enda försök. `maxRetries` är fortfarande ett fält i färdighetskonfigurationen (`SkillConfigSchema` i `src/lib/skills/schemas.ts`, standard `3`), men executorn läser det inte.

För närvarande måste återförsök implementeras i själva färdighetshanteraren. Inbyggda färdigheter registreras mot exekutor (t.ex. `registerBuiltinSkills(executor)`); vilken hanterare du än registrerar kan slå in sin egen försöksslinga:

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

## SkillMode i detalj

Enum-typen `SkillMode` (`src/lib/skills/types.ts`) styr **när och hur** färdigheter anropas:

```ts
enum SkillMode {
  AUTO = "auto", // LLM avgör när färdigheten ska anropas
  MANUAL = "manual", // Anropas endast genom en uttrycklig användarbegäran
  HYBRID = "hybrid", // AUTO-poängsättning + manuell åsidosättning
}
```

> **Obs!**: Kodbasen definierar `SkillMode` (AUTO/MANUAL/HYBRID), medan fältet `Skill.mode` använder en annan form (`"on" | "off" | "auto"`). De är relaterade men inte identiska — `SkillMode` används för exekveringspolicy, medan `Skill.mode` används för aktivering av enskilda färdigheter.

### När respektive läge ska användas

| Läge     | LLM-beteende                                                                             | Användningsfall                                          |
| -------- | ---------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| `AUTO`   | LLM kan anropa färdigheten när den bedömer att det är nödvändigt                         | Generella färdigheter (filläsning, HTTP-begäranden)      |
| `MANUAL` | LLM kan inte anropa färdigheten; endast ett uttryckligt `executeSkill`-API-anrop gör det | Känsliga åtgärder (databasskrivningar, betalningar)      |
| `HYBRID` | LLM kan föreslå färdigheten; användaren måste bekräfta                                   | Färdigheter som har sidoeffekter men som inte är farliga |

### AUTO-poängsättning

När läget `AUTO` är aktivt poängsätts varje kandidatfärdighet mot begärans
kontext av `scoreAutoSkill()` i `src/lib/skills/injection.ts` — ett additivt
heltalspoängsystem (matchning av färdighetsnamn, tokenöverlappning för namn/tagg/beskrivning,
ledtrådar från bakgrundsorsaken samt bonus/avdrag för leverantörsledtrådar). De
`AUTO_MAX_SKILLS = 5` färdigheter som har högst poäng och `score >= AUTO_MIN_SCORE = 3` injiceras som
anropbara verktyg; vid lika resultat avgör först `installCount` och därefter namn. Se hela poängtabellen
i [**Generering av verktygsscheman → AUTO-poängsättning**](#auto-scoring) tidigare i det här
dokumentet; det finns inget tröskelvärde av typen flyttalet `0.6` och ingen poängsättning i `registry.ts`.

---

## Inbyggd kompetenskatalog

OmniRoute levereras med en utvald uppsättning inbyggda färdigheter (`src/lib/skills/builtins.ts`). De vanligaste:

### Andra inbyggda kategorier

| Kategori  | Färdigheter                                  | Läge   |
| --------- | -------------------------------------------- | ------ |
| Fil I/O   | `file_read`, `file_write`                    | AUTO   |
| HTTP      | `http_request`                               | AUTO   |
| Söka      | `web_search`                                 | AUTO   |
| Code Exec | `eval_code` (sandboxad JavaScript/Python)    | HYBRID |
| System    | `execute_command` (sandboxad CLI exekvering) | MANUAL |

### Lägga till en anpassad färdighet

Se [Plugin SDK & Skills Integration](./PLUGIN_SDK.md) för hur du lägger till en anpassad färdighet via pluginsystemet.

---

## Se även

- [MCP-SERVER.md](./MCP-SERVER.md) — registrering av MCP-verktyg och transporter
- [A2A-SERVER.md](./A2A-SERVER.md) — livscykel för A2A-uppgifter och dirigering av färdigheter
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — användarinriktad introduktion
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — pipeline för förfrågningar och komponentkarta
- Källkod: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- Tester: `src/lib/skills/__tests__/integration.test.ts`

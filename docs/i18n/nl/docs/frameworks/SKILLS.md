# Skills Framework (Nederlands)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **Bron van waarheid:** `src/lib/skills/` en `src/app/api/skills/`

OmniRoute onthult een uitbreidbaar Skills-framework waarmee taalmodellen (en operators) herbruikbare mogelijkheden — kunnen samenstellen, van bestandssysteemlezingen en HTTP -verzoeken tot code-uitvoering in een sandbox en beheerde marktplaatsvaardigheden.

Een vaardigheid is een in een schema gedefinieerde werkeenheid met versiebeheer. OmniRoute kan vaardigheden als tooldefinities in uitgaande verzoeken injecteren, toolaanroepen onderscheppen die terugkomen van het model, de bijpassende handler uitvoeren en, bij niet-streamingverzoeken met de server-owned tool-lus ingeschakeld, het resultaat terugsturen naar het model zodat het gesprek kan worden voortgezet (zie [Streaming en de server-Owned Tool Loop](#streaming-and-the-server-owned-tool-loop) ). Het model ziet bij de implementatie nooit — de toolinterface.

---

## Agentvaardigheden versus Omni-vaardigheden

OmniRoute heeft twee verschillende maar complementaire vaardigheidssystemen:

| Dimensie          | **Omni-vaardigheden** (dit document)                                         | **Vaardigheden van agenten**                                                                      |
| :---------------- | :--------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------ |
| Doel              | LLM tool-injectie + sandbox-uitvoering                                       | SKILL.md catalogus voor externe agenten om te ontdekken en te consumeren                          |
| Bron van waarheid | `src/lib/skills/` + -marktplaats                                             | `src/lib/agentSkills/` + `skills/` map                                                            |
| Runtime-modus     | Geïnjecteerd in uitgaande verzoeken, uitgevoerd bij tool-call-gebeurtenissen | Statische prijsverlagingscatalogus + REST/MCP/A2A detectie-eindpunten                             |
| Wie gebruikt het  | OmniRoute zelf (combo-routering, inkomende LLM oproepen)                     | Externe agenten, MCP clients, A2A orkestrators                                                    |
| Graaf             | Variabel (marktplaatsgestuurd)                                               | 45 catalogusitems (23 API + 21 CLI + 1 configuratie)                                              |
| Formaat           | `SkillDefinition` met gereedschapsschema + handler                           | `SKILL.md` frontmatter + markdown body                                                            |
| Ontdekking        | `/api/skills/*` REST + `omniroute_skills_*` MCP -tools                       | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP gereedschap + A2A `list-capabilities` |

**Omni-vaardigheden** zijn de uitvoeringsengine — ze definiëren wat OmniRoute _kan doen_ wanneer een LLM een tool aanroept.

**Vaardigheden van agenten** zijn de documentatiecatalogus — die ze aan externe agenten uitleggen _hoe te gebruiken_ OmniRoute's REST API en CLI, met gestructureerde SKILL.md bestanden die rechtstreeks in agentprompts kunnen worden ingevoerd.

Zie [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md) voor de Agent Skills-catalogus, generator, MCP tools en A2A vaardigheid.

---

## Concepten

### Vaardigheidsbronnen

In hetzelfde register bestaan drie bronnen van vaardigheden naast elkaar:

1. **Ingebouwde vaardigheden** (`src/lib/skills/builtins.ts`) — geleverd met OmniRoute. Behandel de veel voorkomende gevallen:
   - `file_read`, `file_write` — sandbox-werkruimte per API-sleutel onder `<DATA_DIR>/skills/workspaces/<hashed-key>/`
   - `http_request` — uitgaande HTTP tot en met `safeOutboundFetch` met `guard: "public-only"`
   - `web_search` — plug-in zoekmachine met caching (`executeWebSearch`)
   - `eval_code` — Docker-sandboxed `node` of `python` -uitvoering
   - `execute_command` — Docker-sandbox shell-opdracht
2. **SkillsMP** (de OmniRoute Marktplaats) — opgehaald van `https://skillsmp.com/api/v1/skills/search`. Vereist `skillsmpApiKey` in Instellingen.
3. **SkillsSH** (`skills.sh` community catalog) — opgehaald uit `https://skills.sh/api/search`. Geen verificatie nodig; SKILL.md inhoud opgehaald uit GitHub raw.

Eén enkele "actieve provider" bepaalt vanuit welke catalogus de dashboardinstallaties worden geïnstalleerd (`src/lib/skills/providerSettings.ts`). Schakel het onder** Instellingen → Geheugen en vaardigheden** . Standaard: `skillsmp`.

### Vaardigheidsidentiteit

Vaardigheden worden door `name@version` ingetoetst in het in-memory register (`src/lib/skills/registry.ts`). Versie moet semver (`^\d+\.\d+\.\d+$`) zijn. `resolveVersion()` begrijpt `^`, `~`, `>`, `>=`, `<`, `<=`, `==` en exacte match-beperkingen.

### Vaardigheidsmodus

Elke vaardigheid heeft een runtime-modus die bepaalt wanneer deze wordt geïnjecteerd:

| Modus  | Gedrag                                                                                                          |
| ------ | --------------------------------------------------------------------------------------------------------------- |
| `on`   | Altijd geïnjecteerd als gereedschapsdefinitie                                                                   |
| `off`  | Nooit geïnjecteerd, nooit uitvoerbaar                                                                           |
| `auto` | Gescoord op basis van het binnenkomende verzoek; alleen geïnjecteerd als score ≥ `AUTO_MIN_SCORE` (standaard 3) |

`auto` is de standaard voor op de marktplaats geïnstalleerde vaardigheden. `enabled=true` en `mode="off"` betekenen samen "geregistreerd maar inactief". — schakelen tussen `enabled` via de oude kolom stoot ook `mode` tegen zodat oudere codepaden consistent blijven (`src/app/api/skills/[id]/route.ts`).

Vaardigheden worden alleen geïnjecteerd in verzoeken die OmniRoute niet-streaming uitvoert, dus een verzoek met `"stream": true` krijgt er normaal gesproken geen, ongeacht de modus. Zie [Streaming en de toollus van de server](#streaming-and-the-server-owned-tool-loop).

### Status (executies)

Uitvoeringen van vaardigheden worden bijgehouden in de `skill_executions` tabel met de volgende statussen (`src/lib/skills/types.ts`):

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

`SkillRegistry` is een singleton met een TTL cache van 60 seconden (`registry.ts:14`). `loadFromDatabase()` is idempotent en ontdubbelt gelijktijdige oproepen via `pendingLoad`. Elke schrijfactie (`register`/`unregister`/`unregisterById`) maakt de cache ongeldig. Zoek versies op via `getSkillVersions(name)` en `resolveVersion(name, constraint)`.

### Providerbewuste injectie

`injectSkills()` in `src/lib/skills/injection.ts` is het startpunt dat geregistreerde vaardigheden omzet in providerspecifieke tooldefinities:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

De gereedschapsnaam is gecodeerd als `name@version`, zodat de handler de juiste versie kan kiezen wanneer het model deze terugroept.

### AUTO Scoren

Wanneer `mode="auto"` wordt elke kandidaatvaardigheid gescoord op basis van de verzoekcontext (`scoreAutoSkill()` in `injection.ts`):

| Signaal                                                               | Punten        |
| --------------------------------------------------------------------- | ------------- |
| De naam van de vaardigheid wordt letterlijk in de context weergegeven | +6            |
| Elk naamtoken komt overeen met een contexttoken                       | +2            |
| Elke tag-subtekenreeks komt overeen met de context                    | +3            |
| Elk beschrijvingstoken komt overeen met de context                    | +1            |
| Achtergrondreden komt overeen met een naamtoken                       | + 2 per token |
| Achtergrondreden komt overeen met een tag                             | + 2 per token |
| Providerhint in tags komt overeen met verzoekprovider                 | +2 / −2       |

Top `AUTO_MAX_SKILLS = 5` vaardigheden met `score >= AUTO_MIN_SCORE = 3` worden geïnjecteerd. De banden worden verbroken door `installCount` (desc) en vervolgens de alfabetische naam (`injection.ts:225-235`).

### Onderschepping van tooloproepen

`handleToolCallExecution()` in `src/lib/skills/interception.ts` wordt aangeroepen door de chat-handler nadat de upstream een tool-calling-antwoord retourneert:

1. `extractToolCalls()` leest providerspecifieke vormen (OpenAI `tool_calls` / Responses `function_call`, Anthropic `tool_use`, Gemini `functionCalls`).
2. Ingebouwde toolaliassen (bijv. `omniroute_web_search` → `web_search`) worden eerst opgelost. Ingebouwde handlers werken inline.
3. Al het andere loopt via `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })`.
4. De resultaten worden weer in het antwoord opgenomen: een `tool_results` array op Chat Completions, `function_call_output` items op de Responses API en gewone assistent-tekstblokken op Anthropic -berichten, omdat Anthropic alleen `tool_result` blokken accepteert in gebruikersberichten. De uitzondering is `omniroute_web_search`, dat een `server_tool_use` + `web_search_tool_result` paar wordt.

`customSkillExecutionEnabled` in de uitvoeringscontext kan worden ingesteld op `false` om alleen ingebouwde onderschepping toe te staan (gebruikt door aanvraagpaden die door de gebruiker gedefinieerde handlers expliciet uitschakelen).

### Streaming en de server-Owned Tool Loop

Vaardigheden en de ingebouwde geheugentools worden alleen geïnjecteerd in verzoeken die OmniRoute niet-streaming uitvoert (`open-sse/handlers/chatCore/memorySkillsInjection.ts`). OmniRoute onderschept toolaanroepen alleen op het niet-streamingpad, en een streamingclient voert zijn tools zelf uit, dus een verzoek met `"stream": true` krijgt geen geïnjecteerde tools en krijgt nooit een tool overhandigd die het niet heeft aangegeven. De uitzondering is een streaming Responses API client, of een Claude client die naar Cursor wordt gerouteerd, die een `web_search` tool declareert OmniRoute vervangt door zijn eigen fallback: OmniRoute voert een verzoek uit om niet-streaming en speelt het uiteindelijke antwoord af als SSE (`open-sse/handlers/chatCore.ts`), dus het volgt de onderstaande niet-streamingregels. Een streamingagent die vaardigheden of geheugen nodig heeft, kan deze in plaats daarvan via MCP aanroepen, met de `omniroute_skills_*` tools (zie [MCP Tools](#mcp-tools) ) en de `omniroute_memory_*` tools.

Wat er bij een niet-streamingverzoek gebeurt nadat het model een geïnjecteerde vaardigheid heeft aangeroepen, is afhankelijk van de `SERVER_OWNED_TOOL_LOOP_ENABLED` -functievlag ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ), die standaard is uitgeschakeld:

- **Vlag uit (standaard).** OmniRoute voert de vaardigheid uit en voegt het resultaat toe aan het antwoord, zoals beschreven in [Tool Call Interception](#tool-call-interception), maar roept het model niet opnieuw aan, zodat het model het resultaat nooit ziet. Bij het voltooien van chats eindigt het antwoord nog steeds met de toolaanroep van het model (`finish_reason: "tool_calls"`) en draagt de uitvoer over in `tool_results`. Om verder te gaan, moet de klant het resultaat zelf terugsturen.
- **Vlag aan.** Voor chatvoltooiingen (`/v1/chat/completions`) en Anthropic -berichten (`/v1/messages`), stuurt OmniRoute de vaardigheidsresultaten terug naar het model en retourneert het volgende antwoord van het model (`src/lib/skills/serverOwnedToolLoop.ts`). Er worden maximaal 3 vervolgoproepen gedaan (`MAX_FOLLOW_UPS`) binnen een budget van 120 seconden (`LOOP_BUDGET_MS`). De lus stopt vroeg, en de respons draagt de tot nu toe verzamelde vaardigheidsresultaten over, wanneer het model ook een tool aanroept die de klant heeft aangegeven, wanneer de output van de tool zijn limiet bereikt, of wanneer de vervolgtelling of het tijdsbudget opraakt.

De lus loopt alleen voor die twee APIs. Het wordt nooit uitgevoerd voor streamingverzoeken of voor de antwoorden API (`/v1/responses`), wat de vlag ook zegt (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`). Het uitvoeren van streamingverzoeken wordt bijgehouden in [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478).

---

## Docker-sandbox

Niet-ingebouwde codepaden (`eval_code`, `execute_command`) worden uitgevoerd in Docker via `SandboxRunner` (`src/lib/skills/sandbox.ts`). Elke container wordt gestart met:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (wanneer readOnly=true)
```

Standaardwaarden (`SandboxRunner.DEFAULT_CONFIG`):

| Veld             | Standaardwaarde | Opmerkingen                                                            |
| ---------------- | --------------- | ---------------------------------------------------------------------- |
| `cpuLimit`       | 100 (= 0.1 CPU) | Gedeeld door 1000 voordat deze aan `--cpus` wordt doorgegeven          |
| `memoryLimit`    | 256 MB          | Harde limiet                                                           |
| `timeout`        | 30000 ms        | Geleidelijke beëindiging via `SIGTERM` + `docker kill`                 |
| `networkEnabled` | `false`         | Wordt `--network none`                                                 |
| `readOnly`       | `true`          | Rootbestandssysteem is alleen-lezen; `/tmp` en `/workspace` zijn tmpfs |

`SandboxRunner.kill(id)` en `killAll()` zijn beschikbaar voor het afsluiten; actieve containers worden bijgehouden in `runningContainers: Map<string, ChildProcess>`.

### Sandboxomgevingsvariabelen

Geconfigureerd via `process.env` in `src/lib/skills/builtins.ts`:

| Omgevingsvariabele                | Standaardwaarde  | Doel                                                                                               |
| --------------------------------- | ---------------- | -------------------------------------------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB) | Limiet voor `file_read` en `file_write`                                                            |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`         | Limiet voor de antwoordbody van `http_request`                                                     |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`         | Limiet voor stdout/stderr die aan de aanroeper wordt geretourneerd                                 |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`          | Standaardtime-out voor opdrachten in de sandbox; begrensd op 60 s                                  |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`          | Hoofdschakelaar voor uitgaand verkeer. Stel in op `1` of `true` om opt-in per aanroep toe te staan |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (zie hieronder)  | Door komma's gescheiden acceptatielijst van Docker-images                                          |

Standaard toegestane images: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`. Toevoegingen via `SKILLS_ALLOWED_SANDBOX_IMAGES` worden samengevoegd met de standaardwaarden; onbekende images worden door `normalizeImage()` geweigerd.

> Opmerking: er is geen afzonderlijke omgevingsvariabele `SKILLS_EXECUTION_TIMEOUT_MS`. De time-out van de handler buiten de sandbox is vast ingesteld op 30 s in `SkillExecutor` (`executor.ts:13`), maar kan tijdens runtime worden overschreven via `skillExecutor.setTimeout(ms)`.

### Isolatie van werkruimten

`file_read` en `file_write` herleiden elk pad relatief aan een werkruimte per API-sleutel op `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/`. Padtraversal (`..`) en verboden segmenten (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) worden geweigerd voordat schijf-I/O plaatsvindt.

### HTTP-versterking

`http_request` (`builtins.ts:257`):

- Acceptatielijst voor methoden: `GET, HEAD, POST, PUT, PATCH, DELETE`
- Geblokkeerde uitgaande headers: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- Omleidingen uitgeschakeld (`allowRedirect: false`)
- Gerouteerd via `safeOutboundFetch` met `guard: "public-only"` (privé-/loopbackbereiken worden geblokkeerd)
- Antwoord wordt afgekapt bij `SKILLS_MAX_HTTP_RESPONSE_BYTES`; de client ziet `truncated: true`

---

## Opslag

Het schema bevindt zich in twee migraties:

- `src/lib/db/migrations/016_create_skills.sql` — basis-tabellen `skills` en `skill_executions`, met indexen op `(api_key_id, name)` en `(skill_id, status, created_at)`.
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — voegt `mode`, `source_provider`, `tags` (JSON) en `install_count` toe aan `skills`.

`skill_executions.status` wordt op databaseniveau beperkt: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`.

---

## REST API

Alle eindpunten leven onder `src/app/api/skills/`. Beheereindpunten (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`) vereisen** beheer auth** via `requireManagementAuth()`. De marketplace/install stromen gebruiken de lichtere `isAuthenticated()` (sessie- of API sleutel).

| Eindpunt | Methode | Doel |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | Lijst geregistreerde vaardigheden. Ondersteunt `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, paginering |
| `/api/skills/[id]` | PUT | Update `enabled` of `mode` |
| `/api/skills/[id]` | DELETE | Uitschrijven op id |
| `/api/skills/install` | POST | Een aangepaste vaardigheid installeren (handlercode + schema) |
| `/api/skills/marketplace` | GET | Doorzoek de SkillsMP catalogus (retourneert populaire standaardwaarden wanneer `q` leeg is) |
| `/api/skills/marketplace/install` | POST | Installeer een SkillsMP vaardigheid (vereist actieve provider = `skillsmp`) |
| `/api/skills/skillssh` | GET | Zoek in de skills.sh catalogus (`?q=&limit=`, beperkt tot 100) |
| `/api/skills/skillssh/install` | POST | Installeer een skills.sh vaardigheid (vereist actieve provider = `skillssh`) |
| `/api/skills/executions` | GET | Gepagineerde uitvoeringsgeschiedenis (`?apiKeyId=`) |
| `/api/skills/executions` | POST | Voer een geregistreerde vaardigheid ad-hoc uit |

Het `POST /api/skills/executions` eindpunt retourneert HTTP `503` met `{ error: "Skills execution is disabled..." }` wanneer `settings.skillsEnabled === false` (`executor.ts:42-45`). Operators kunnen de hoofdschakelaar omzetten** Instellingen → AI** .

### Voorbeeld: installeer een aangepaste vaardigheid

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

De `handlerCode` reeks is a** naam van de handler opzoeken** — niet uitvoerbare code. De uitvoerder wijst het toe via `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`). Marketplace-installaties slaan de `SKILL.md` tekst in plaats daarvan in dit veld op: wanneer het model zo'n tool aanroept, retourneert OmniRoute die tekst als het toolresultaat, tot 32.000 tekens en met een melding wanneer deze is afgekapt. Willekeurige, door de gebruiker aangeleverde broncode wordt niet geëvalueerd en er wordt geen code van een marktplaats uitgevoerd.

---

## MCP-tools

Vier MCP-tools omvatten het skills-oppervlak (`open-sse/mcp-server/tools/skillTools.ts`). Ze worden automatisch geregistreerd wanneer de MCP-server opstart.

| Tool                          | Beschrijving                                                           |
| ----------------------------- | ---------------------------------------------------------------------- |
| `omniroute_skills_list`       | Skills weergeven, met optionele filters: `apiKeyId`, `name`, `enabled` |
| `omniroute_skills_enable`     | Een skill in-/uitschakelen via `skillId`                               |
| `omniroute_skills_execute`    | Een skill uitvoeren met een invoerpayload                              |
| `omniroute_skills_executions` | Recente uitvoeringsgeschiedenis (standaard 50, maximaal 100)           |

Zie [MCP-SERVER.md](./MCP-SERVER.md) voor het instellen van het transport en het toewijzen van scopes.

---

## Een nieuwe ingebouwde vaardigheid toevoegen

1. **Definieer de behandelaar** in `src/lib/skills/builtins.ts`. Handtekening: `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **Codepad in een sandbox?** Bel `sandboxRunner.run(image, command, env, sandboxConfig({...}))`. Gebruik `normalizeImage()` tegen de toelatingslijst.
3. **Bestandssysteempad?** Ga altijd door `resolveWorkspacePath(input, context)` voordat u de schijf aanraakt.
4. **Netwerkoproep?** Gebruik `safeOutboundFetch` met `guard: "public-only"`; headers opschonen via `sanitizeHeaders()`.
5. **Register** door de vermelding toe te voegen aan `builtinSkills`.
6. **Bedrade ingebouwde tool-aliassen** (optioneel) in `BUILTIN_TOOL_ALIASES` (`interception.ts:23`) als het stroomopwaartse model een andere naam uitzendt.
7. **Testen** in `src/lib/skills/__tests__/` (Vitest).

---

## Een aangepaste (niet-ingebouwde) skill toevoegen

1. Registreer de handler tijdens het opstarten van het proces:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. Voeg de skill toe via `POST /api/skills/install` (het veld `handlerCode` moet overeenkomen met de naam van de geregistreerde handler).
3. Stel `mode` via `PUT /api/skills/[id]` in op `on` of `auto`.

---

## Operationele tips

- **Hoofdschakelaar:** `settings.skillsEnabled = false` blokkeert alle uitvoeringen en retourneert HTTP `503` voor `/api/skills/executions`. Het register wordt nog steeds geladen.
- **Uitgaand verkeer beperken:** laat `SKILLS_SANDBOX_NETWORK_ENABLED` oningesteld (standaard) voor volledig van het netwerk afgeschermde sandboxing. `networkEnabled: true` per aanroep vereist nog steeds dat de hoofdschakelaar is ingeschakeld.
- **Specifieke images toestaan:** stel `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"` in om de allowlist uit te breiden.
- **Uitvoeringen controleren:** `/dashboard/skills/executions` en `omniroute_skills_executions` bevragen beide `skill_executions`. Geslaagde uitvoeringen bevatten `durationMs`; mislukte uitvoeringen bevatten `errorMessage`.
- **Cache-invalidatie:** roep `skillRegistry.invalidateCache()` aan na handmatige databasebewerkingen; wacht anders 60 s.
- **Anonieme workspace:** wanneer `apiKeyId` leeg is, worden alle aanroepen naar dezelfde `"anonymous"`-workspace gehasht — code die rekening houdt met gedeeld gebruik moet altijd een echte sleutel doorgeven.

---

## Uitvoeringslevenscyclus (v3.8.16 +)

`SkillExecutor` (`src/lib/skills/executor.ts`) is a** eenling** dat elke aanroep van vaardigheden beheert. Het begrijpen van de levenscyclus ervan is van cruciaal belang voor het opsporen van fouten in time-outs, nieuwe pogingen en de uitvoeringsstatus.

### De levenscyclus van 5 fasen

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

### Standaardconfiguratie

| Instelling | Standaard     | Configureerbaar via            |
| ---------- | ------------- | ------------------------------ |
| `timeout`  | `30000` (30s) | `skillExecutor.setTimeout(ms)` |

> **Belangrijk** : De uitvoerder is een singleton — die `setTimeout()` aanroept en heeft invloed op alle volgende aanroepen wereldwijd. Time-outs per vaardigheid worden momenteel niet ondersteund; als je per vaardigheid verschillende time-outs nodig hebt, dien dan afzonderlijke processen in of gebruik de uitvoerder.

### Statuswaarden

Van `src/lib/skills/types.ts`:

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **Opmerking** : De `TIMEOUT` status wordt gedefinieerd in de enum, maar is dat wel** niet daadwerkelijk naar de DB geschreven** door de huidige uitvoerderimplementatie verschijnen — time-outs als `ERROR` met het bericht `"Skill execution timed out"`. De statusenum is gereserveerd voor toekomstig gebruik.

### Executies inspecteren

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

### Gedrag opnieuw proberen

De executeur probeert het niet opnieuw. De `execute()` methode maakt een enkele poging. `maxRetries` is nog steeds een veld van de vaardigheidsconfiguratie (`SkillConfigSchema` in `src/lib/skills/schemas.ts`, standaard `3`), maar de uitvoerder leest het niet.

Voorlopig moeten nieuwe pogingen worden geïmplementeerd in de vaardigheidshandler zelf. Ingebouwde vaardigheden worden tegen de executeur geregistreerd (bijvoorbeeld `registerBuiltinSkills(executor)`); welke handler u ook registreert, kan zijn eigen herhalingslus inpakken:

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

## SkillMode in detail

De `SkillMode`-enum (`src/lib/skills/types.ts`) bepaalt **wanneer en hoe** skills worden aangeroepen:

```ts
enum SkillMode {
  AUTO = "auto", // LLM bepaalt wanneer de skill wordt aangeroepen
  MANUAL = "manual", // Wordt alleen aangeroepen op expliciet verzoek van de gebruiker
  HYBRID = "hybrid", // AUTO-score + handmatige overschrijving
}
```

> **Opmerking**: De codebase definieert `SkillMode` (AUTO/MANUAL/HYBRID), terwijl het veld `Skill.mode` een andere vorm gebruikt (`"on" | "off" | "auto"`). Ze zijn gerelateerd, maar niet identiek — `SkillMode` is bedoeld voor uitvoeringsbeleid, `Skill.mode` voor het in- en uitschakelen van afzonderlijke skills.

### Wanneer u elke modus gebruikt

| Modus    | Gedrag van de LLM                                                                                   | Gebruikssituatie                                                  |
| -------- | --------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| `AUTO`   | De LLM kan de skill aanroepen wanneer deze dat nodig acht                                           | Skills voor algemene doeleinden (bestanden lezen, HTTP-verzoeken) |
| `MANUAL` | De LLM kan de skill niet aanroepen; alleen een expliciete `executeSkill`-API-aanroep activeert deze | Gevoelige bewerkingen (databaseschrijfacties, betalingen)         |
| `HYBRID` | De LLM kan de skill voorstellen; de gebruiker moet dit bevestigen                                   | Skills met neveneffecten die niet gevaarlijk zijn                 |

### AUTO-scores

Wanneer de modus `AUTO` actief is, wordt elke kandidaat-skill beoordeeld aan de hand van de aanvraagcontext
door `scoreAutoSkill()` in `src/lib/skills/injection.ts` — een additief
systeem met gehele punten (overeenkomst met skillnaam, tokenoverlap in naam/tag/beschrijving,
aanwijzingen voor achtergrondredenen, bonus/straf voor provideraanwijzingen). De beste
`AUTO_MAX_SKILLS = 5` skills met `score >= AUTO_MIN_SCORE = 3` worden als
aanroepbare tools geïnjecteerd, waarbij gelijke scores worden beslist op basis van `installCount` en vervolgens de naam. Bekijk de volledige puntentabel
eerder in dit document onder [**Genereren van toolschema's → AUTO-scores**](#auto-scoring);
er is geen drempelwaarde met een decimaal getal zoals `0.6` en er vindt geen scoreberekening in `registry.ts` plaats.

---

## Ingebouwde vaardighedencatalogus

OmniRoute wordt geleverd met een samengestelde reeks ingebouwde vaardigheden (`src/lib/skills/builtins.ts`). De meest voorkomende:

### Andere ingebouwde categorieën

| Categorie    | Vaardigheden                                    | Modus  |
| ------------ | ----------------------------------------------- | ------ |
| I/O          | `file_read`, `file_write`                       | AUTO   |
| HTTP         | `http_request`                                  | AUTO   |
| Zoekopdracht | `web_search`                                    | AUTO   |
| Code Exec    | `eval_code` ( JavaScript/Python in de zandbak)  | HYBRID |
| Systeem      | `execute_command` ( CLI -uitvoering in sandbox) | MANUAL |

### Een aangepaste vaardigheid toevoegen

Zie de [Plugin SDK & Skills Integratie](./PLUGIN_SDK.md) voor hoe u een aangepaste vaardigheid kunt toevoegen via het plug-insysteem.

---

## Zie ook

- [MCP-SERVER.md](./MCP-SERVER.md) — registratie en transportmechanismen van MCP-tools
- [A2A-SERVER.md](./A2A-SERVER.md) — levenscyclus van A2A-taken en routering van skills
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — gebruikersgerichte introductie
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — aanvraagpijplijn en componentenoverzicht
- Bron: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- Tests: `src/lib/skills/__tests__/integration.test.ts`

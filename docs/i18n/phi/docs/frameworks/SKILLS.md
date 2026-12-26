# Skills Framework (Filipino)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **Pinagmulan ng katotohanan:** `src/lib/skills/` at `src/app/api/skills/`

OmniRoute ay naglalantad ng isang napapalawak na balangkas ng Mga Kasanayan na nagbibigay-daan sa mga modelo ng wika (at mga operator) na bumuo ng mga magagamit muli na kakayahan — mula sa mga pagbabasa ng filesystem at mga kahilingan ng HTTP sa sandboxed code execution at na-curate na mga kasanayan sa marketplace.

Ang isang kasanayan ay isang bersyon, na tinukoy ng schema na yunit ng trabaho. OmniRoute ay maaaring mag-iniksyon ng mga kasanayan bilang mga kahulugan ng tool sa mga papalabas na kahilingan, harangin ang mga tawag sa tool na babalik mula sa modelo, patakbuhin ang tumutugmang handler, at, sa mga hindi pag-stream na kahilingan na naka-on ang loop ng tool na pagmamay-ari ng server, ibalik ang resulta sa modelo upang magpatuloy ang pag-uusap (tingnan [ang Streaming at ang Server-Owned Tool Loop](#streaming-and-the-server-owned-tool-loop) ). Ang modelo ay hindi kailanman nakikita ang pagpapatupad — lamang ang tool interface.

---

## Mga Kasanayan sa Ahente kumpara sa Mga Kasanayan sa Omni

OmniRoute ay may dalawang natatanging ngunit komplementaryong mga sistema ng kasanayan:

| Dimensyon                   | **Omni Skills** (doc na ito)                                                          | **Mga Kasanayan sa Ahente**                                                                |
| :-------------------------- | :------------------------------------------------------------------------------------ | :----------------------------------------------------------------------------------------- |
| Layunin                     | LLM tool injection + sandboxed execution                                              | SKILL.md catalog para sa mga panlabas na ahente upang matuklasan at makonsumo              |
| Pinagmumulan ng katotohanan | `src/lib/skills/` + marketplace                                                       | `src/lib/agentSkills/` + `skills/` na direktoryo                                           |
| Runtime mode                | Iniksyon sa mga papalabas na kahilingan, na isinasagawa sa mga kaganapan sa tool-call | Static markdown catalog + REST/MCP/A2A discovery endpoints                                 |
| Sino ang gumagamit nito     | OmniRoute mismo (combo routing, inbound LLM calls)                                    | Mga panlabas na ahente, mga kliyente MCP, mga orkestra A2A                                 |
| Bilangin                    | Variable (binatay sa marketplace)                                                     | 45 mga entry sa catalog (23 API + 21 CLI + 1 config)                                       |
| Format                      | `SkillDefinition` na may tool schema + handler                                        | `SKILL.md` frontmatter + markdown body                                                     |
| Pagtuklas                   | `/api/skills/*` REST + `omniroute_skills_*` MCP tool                                  | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP tool + A2A `list-capabilities` |

**Omni Skills** ay ang execution engine — sila ay tumutukoy kung ano ang OmniRoute _can do_ kapag ang isang LLM invokes isang tool.

**Mga Kasanayan sa Ahente** ay ang documentation catalog — na ipinapaliwanag nila sa mga panlabas na ahente _kung paano gamitin OmniRoute's REST API at CLI, na may mga structured SKILL.md file na maaaring direktang ibigay sa mga senyas ng ahente.

Para sa Agent Skills catalog, generator, MCP tools, at A2A skill, tingnan ang [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## Mga konsepto

### Mga Pinagmumulan ng Kasanayan

Tatlong mapagkukunan ng mga kasanayan ang magkakasamang nabubuhay sa parehong registry:

1. **Mga built-in na kasanayan** (`src/lib/skills/builtins.ts`) — na ipinadala kasama ng OmniRoute. Sakop ang mga karaniwang kaso:
   - `file_read`, `file_write` — per-API-key sandbox workspace sa ilalim ng `<DATA_DIR>/skills/workspaces/<hashed-key>/`
   - `http_request` — papalabas na HTTP hanggang `safeOutboundFetch` na may `guard: "public-only"`
   - `web_search` — pluggable search provider na may caching (`executeWebSearch`)
   - `eval_code` — Docker-sandboxed `node` o `python` execution
   - `execute_command` — Docker-sandboxed shell command
2. **SkillsMP** (ang OmniRoute Marketplace) — na kinuha mula sa `https://skillsmp.com/api/v1/skills/search`. Nangangailangan `skillsmpApiKey` sa Mga Setting.
3. **SkillsSH** (`skills.sh` community catalog) — na kinuha mula sa `https://skills.sh/api/search`. Hindi kailangan ng auth; SKILL.md content na nakuha mula sa GitHub raw.

Isang "aktibong provider" ang kumokontrol kung aling katalogo ang ini-install ng dashboard mula sa (`src/lib/skills/providerSettings.ts`). Ilipat ito sa ilalim** Mga Setting → Memory & Skills** . Default: `skillsmp`.

### Pagkakakilanlan ng Kasanayan

Ang mga kasanayan ay inilalagay ng `name@version` sa in-memory registry (`src/lib/skills/registry.ts`). Ang bersyon ay dapat na semver (`^\d+\.\d+\.\d+$`). Naiintindihan `resolveVersion()` ang mga hadlang `^`, `~`, `>`, `>=`, `<`, `<=`, `==`, at eksaktong tugma.

### Mode ng Kasanayan

Ang bawat kasanayan ay may runtime mode na kumokontrol kapag na-inject ito:

| Mode   | Pag-uugali                                                                                          |
| ------ | --------------------------------------------------------------------------------------------------- |
| `on`   | Palaging itinuturok bilang kahulugan ng tool                                                        |
| `off`  | Never injected, never executable                                                                    |
| `auto` | Nakapuntos laban sa papasok na kahilingan; na-inject lang kung score ≥ `AUTO_MIN_SCORE` (default 3) |

`auto` ay ang default para sa mga kasanayang naka-install sa marketplace. `enabled=true` at `mode="off"` na magkasama ay nangangahulugang "nakarehistro ngunit hindi aktibo" — toggling `enabled` sa pamamagitan ng legacy column ay bumubukol din `mode` kaya ang mga mas lumang codepath ay manatiling pare-pareho (`src/app/api/skills/[id]/route.ts`).

Ang mga kasanayan ay itinuturok lamang sa mga kahilingan na OmniRoute ay tumatakbo nang hindi nag-stream, kaya ang isang kahilingan na may `"stream": true` ay karaniwang wala, anuman ang mode. Tingnan [ang Streaming at ang Server-Owned Tool Loop](#streaming-and-the-server-owned-tool-loop).

### Katayuan (mga pagpapatupad)

Ang mga pagpapatupad ng kasanayan ay sinusubaybayan sa `skill_executions` table na may mga sumusunod na status (`src/lib/skills/types.ts`):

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

`SkillRegistry` ay isang singleton na may 60 segundong TTL cache (`registry.ts:14`). `loadFromDatabase()` ay idempotent at binabawasan ang mga sabay-sabay na tawag sa pamamagitan ng `pendingLoad`. Ang anumang pagsusulat (`register`/`unregister`/`unregisterById`) ay nagpapawalang-bisa sa cache. Maghanap ng mga bersyon sa pamamagitan ng `getSkillVersions(name)` at `resolveVersion(name, constraint)`.

### Provider-Aware Injection

`injectSkills()` sa `src/lib/skills/injection.ts` ay ang entry point na ginagawang mga nakarehistrong kasanayan sa mga kahulugan ng tool na tukoy sa provider:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

Ang pangalan ng tool ay naka-encode bilang `name@version` para mapili ng handler ang tamang bersyon kapag tinawag ito pabalik ng modelo.

### AUTO Pagmamarka

Kapag `mode="auto"`, ang bawat kakayahan ng kandidato ay namarkahan laban sa konteksto ng kahilingan (`scoreAutoSkill()` sa `injection.ts`):

| Signal                                                                      | Mga puntos      |
| --------------------------------------------------------------------------- | --------------- |
| Ang pangalan ng kasanayan ay lumilitaw na verbatim sa konteksto             | +6              |
| Ang bawat name token ay tumutugma sa isang context token                    | +2              |
| Ang bawat substring ng tag ay tumutugma sa konteksto                        | +3              |
| Ang bawat token ng paglalarawan ay tumutugma sa konteksto                   | +1              |
| Ang dahilan sa background ay tumutugma sa isang token ng pangalan           | + 2 bawat token |
| Ang dahilan sa background ay tumutugma sa isang tag                         | + 2 bawat token |
| Ang pahiwatig ng provider sa mga tag ay tumutugma sa kahilingan ng provider | +2 / −2         |

Ang mga nangungunang kasanayan `AUTO_MAX_SKILLS = 5` na may `score >= AUTO_MIN_SCORE = 3` ay na-inject. Ang mga ugnayan ay sinira ng `installCount` (desc), pagkatapos ay alpabetikong pangalan (`injection.ts:225-235`).

### Tool Call Interception

`handleToolCallExecution()` sa `src/lib/skills/interception.ts` ay hinihimok ng tagapangasiwa ng chat pagkatapos ibalik ng upstream ang isang tugon sa pagtawag sa tool:

1. Nagbabasa `extractToolCalls()` ng mga hugis na partikular sa provider (OpenAI `tool_calls` / Mga Tugon `function_call`, Anthropic `tool_use`, Gemini `functionCalls`).
2. Ang mga built-in na tool alias (hal. `omniroute_web_search` → `web_search`) ay unang naresolba. Ang mga built-in na handler ay tumatakbo nang inline.
3. Anumang iba pang ruta sa pamamagitan ng `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })`.
4. Ang mga resulta ay pinagsama-sama pabalik sa tugon: isang `tool_results` array sa Mga Pagkumpleto ng Chat, `function_call_output` item sa Mga Tugon API, at simpleng assistant na mga text block sa Anthropic Messages, dahil tumatanggap Anthropic ng mga `tool_result` block sa mga mensahe ng user lang. Ang exception ay `omniroute_web_search`, na nagiging `server_tool_use` + `web_search_tool_result` na pares.

`customSkillExecutionEnabled` sa konteksto ng pagpapatupad ay maaaring itakda sa `false` upang payagan lamang ang built-in na interception (ginagamit ng mga path ng kahilingan na tahasang hindi pinapagana ang mga handler na tinukoy ng user).

### Streaming at ang Server-Owned Tool Loop

Ang mga kasanayan at ang built-in na memory tool ay ini-inject lamang sa mga kahilingan na OmniRoute ay nagpapatakbo ng non-streaming (`open-sse/handlers/chatCore/memorySkillsInjection.ts`). OmniRoute intercepts tool ay tumatawag lamang sa non-streaming path, at isang streaming client ang nagpapatakbo ng mga tool nito mismo, kaya ang isang kahilingan sa `"stream": true` ay hindi nakakakuha ng mga injected na tool at hindi kailanman binibigyan ng tool na hindi nito idineklara. Ang pagbubukod ay isang streaming Responses API client, o isang Claude client na idinala sa Cursor, na nagdedeklara ng isang `web_search` tool na pinapalitan ng OmniRoute ng sarili nitong fallback: pinapatakbo OmniRoute ang humihiling na hindi nag-stream at nire-replay ang huling sagot bilang SSE (`open-sse/handlers/chatCore.ts`), kaya sinusunod nito ang mga panuntunang hindi nag-stream sa ibaba. Ang isang streaming agent na nangangailangan ng mga kasanayan o memorya ay maaaring tumawag sa kanila sa MCP sa halip, gamit ang mga `omniroute_skills_*` tool (tingnan [MCP Tools](#mcp-tools) ) at ang `omniroute_memory_*` tools.

Sa isang kahilingang hindi nag-stream, ang mangyayari pagkatapos tumawag ang modelo ng isang injected na kasanayan ay depende sa `SERVER_OWNED_TOOL_LOOP_ENABLED` feature flag ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ), na naka-off bilang default:

- **I-flag off (default).** Pinapatakbo OmniRoute ang kasanayan at idinaragdag ang resulta sa tugon, tulad ng inilarawan sa [Tool Call Interception](#tool-call-interception), ngunit hindi nito muling tinatawagan ang modelo, kaya hindi na nakikita ng modelo ang resulta. Sa Mga Pagkumpleto ng Chat ang tugon ay nagtatapos pa rin sa tool call ng modelo (`finish_reason: "tool_calls"`) at nagdadala ng output sa `tool_results`. Upang magpatuloy, kailangang ipadala ng kliyente ang resulta pabalik mismo.
- **Naka-flag.** Para sa Mga Pagkumpleto ng Chat (`/v1/chat/completions`) at Anthropic Mga Mensahe (`/v1/messages`), ipapadala OmniRoute ang mga resulta ng kasanayan pabalik sa modelo at ibinabalik ang susunod na sagot ng modelo (`src/lib/skills/serverOwnedToolLoop.ts`). Gumagawa ito ng hindi hihigit sa 3 follow-up na tawag (`MAX_FOLLOW_UPS`) sa loob ng 120 segundong badyet (`LOOP_BUDGET_MS`). Ang loop ay humihinto nang maaga, at ang tugon ay nagdadala ng mga resulta ng kasanayang nakalap sa ngayon, kapag ang modelo ay tumawag din sa isang tool na idineklara ng kliyente, kapag ang output ng tool ay umabot sa limitasyon sa laki nito, o kapag ang follow-up na bilang o ang oras na badyet ay naubos.

Ang loop ay tumatakbo lamang para sa dalawang APIs na iyon. Hindi ito tumatakbo para sa mga kahilingan sa streaming o para sa Mga Tugon API (`/v1/responses`), anuman ang sinasabi ng bandila (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`). Ang pagpapatakbo nito sa mga kahilingan sa streaming ay sinusubaybayan sa [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478).

---

## Docker Sandbox

Ang mga hindi built-in na path ng code (`eval_code`, `execute_command`) ay tumatakbo sa loob ng Docker sa pamamagitan ng `SandboxRunner` (`src/lib/skills/sandbox.ts`). Inilulunsad ang bawat container gamit ang:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (kapag readOnly=true)
```

Mga default (`SandboxRunner.DEFAULT_CONFIG`):

| Field            | Default         | Mga Tala                                                       |
| ---------------- | --------------- | -------------------------------------------------------------- |
| `cpuLimit`       | 100 (= 0.1 CPU) | Hinahati sa 1000 bago ipasa sa `--cpus`                        |
| `memoryLimit`    | 256 MB          | Mahigpit na limit                                              |
| `timeout`        | 30000 ms        | Maayos na pagpatay sa pamamagitan ng `SIGTERM` + `docker kill` |
| `networkEnabled` | `false`         | Nagiging `--network none`                                      |
| `readOnly`       | `true`          | Read-only ang root FS; tmpfs ang `/tmp` at `/workspace`        |

Inilalantad ang `SandboxRunner.kill(id)` at `killAll()` para sa pag-shutdown; sinusubaybayan ang mga tumatakbong container sa `runningContainers: Map<string, ChildProcess>`.

### Mga Env Var ng Sandbox

Kino-configure sa pamamagitan ng `process.env` sa `src/lib/skills/builtins.ts`:

| Env Var                           | Default            | Layunin                                                                                             |
| --------------------------------- | ------------------ | --------------------------------------------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB)   | Limitasyon para sa `file_read` at `file_write`                                                      |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`           | Limitasyon para sa response body ng `http_request`                                                  |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`           | Limitasyon para sa stdout/stderr na ibinabalik sa tumawag                                           |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`            | Default na timeout para sa mga naka-sandbox na command; limitado sa 60 s                            |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`            | Pangunahing gate para sa egress. Itakda sa `1` o `true` upang payagan ang pag-opt in sa bawat tawag |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (tingnan sa ibaba) | Allowlist ng mga Docker image na pinaghihiwalay ng kuwit                                            |

Mga default na pinapayagang image: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`. Ang anumang idaragdag sa pamamagitan ng `SKILLS_ALLOWED_SANDBOX_IMAGES` ay isinasama sa mga default; tinatanggihan ng `normalizeImage()` ang mga hindi kilalang image.

> Paalala: walang hiwalay na `SKILLS_EXECUTION_TIMEOUT_MS` env var. Naka-hard-code sa 30 s ang timeout ng handler na hindi naka-sandbox sa `SkillExecutor` (`executor.ts:13`), ngunit maaari itong palitan habang tumatakbo sa pamamagitan ng `skillExecutor.setTimeout(ms)`.

### Paghihiwalay ng Workspace

Nire-resolve ng `file_read` at `file_write` ang bawat path nang relatibo sa workspace para sa bawat API key sa `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/`. Tinatanggihan ang path traversal (`..`) at mga ipinagbabawal na segment (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) bago ang anumang disk I/O.

### Pagpapatibay ng HTTP

`http_request` (`builtins.ts:257`):

- Allowlist ng method: `GET, HEAD, POST, PUT, PATCH, DELETE`
- Mga naka-block na outbound header: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- Naka-disable ang mga redirect (`allowRedirect: false`)
- Dinadaan sa `safeOutboundFetch` na may `guard: "public-only"` (naka-block ang mga private/loopback range)
- Pinuputol ang response sa `SKILLS_MAX_HTTP_RESPONSE_BYTES`; nakikita ng client ang `truncated: true`

---

## Imbakan

Makikita ang schema sa dalawang migration:

- `src/lib/db/migrations/016_create_skills.sql` — mga batayang table na `skills` at `skill_executions`, na may mga index sa `(api_key_id, name)` at `(skill_id, status, created_at)`.
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — nagdaragdag ng `mode`, `source_provider`, `tags` (JSON), `install_count` sa `skills`.

Nililimitahan ang `skill_executions.status` sa antas ng database: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`.

---

## REST API

Lahat ng endpoint ay nakatira sa ilalim `src/app/api/skills/`. Kinakailangan ng mga endpoint ng pamamahala (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`).** pamamahala ng auth** sa pamamagitan ng `requireManagementAuth()`. Ang mga daloy ng marketplace/install ay gumagamit ng mas magaan na `isAuthenticated()` (session o API key).

| Endpoint | Pamamaraan | Layunin |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | Ilista ang mga nakarehistrong kasanayan. Sinusuportahan `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, pagination |
| `/api/skills/[id]` | PUT | I-update `enabled` o `mode` |
| `/api/skills/[id]` | DELETE | Alisin sa pagkakarehistro sa pamamagitan ng id |
| `/api/skills/install` | POST | Mag-install ng custom na kasanayan (handler code + schema) |
| `/api/skills/marketplace` | GET | Hanapin ang SkillsMP catalog (ibinabalik ang mga sikat na default kapag `q` ay walang laman) |
| `/api/skills/marketplace/install` | POST | Mag-install ng SkillsMP skill (nangangailangan ng aktibong provider = `skillsmp`) |
| `/api/skills/skillssh` | GET | Hanapin ang skills.sh catalog (`?q=&limit=`, nilimitahan sa 100) |
| `/api/skills/skillssh/install` | POST | Mag-install ng skills.sh skill (nangangailangan ng aktibong provider = `skillssh`) |
| `/api/skills/executions` | GET | Paginated execution history (`?apiKeyId=`) |
| `/api/skills/executions` | POST | Magsagawa ng isang nakarehistrong kasanayan ad-hoc |

Ang `POST /api/skills/executions` endpoint ay nagbabalik HTTP `503` na may `{ error: "Skills execution is disabled..." }` kapag `settings.skillsEnabled === false` (`executor.ts:42-45`). Maaaring i-flip ng mga operator ang master switch mula sa** Mga setting → AI** .

### Halimbawa: mag-install ng custom na kasanayan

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

Ang `handlerCode` string ay a** paghahanap ng pangalan ng handler** — hindi maipapatupad na code. Minamapa ito ng tagapagpatupad sa pamamagitan ng `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`). Sa halip, iniimbak ng mga pag-install ng Marketplace ang `SKILL.md` text sa field na ito: kapag tinawag ng modelo ang ganoong tool, ibinabalik OmniRoute ang text na iyon bilang resulta ng tool, hanggang 32,000 character at may abiso kung kailan ito naputol. Ang di-makatwirang pinagmulan na ibinigay ng user ay hindi sinusuri, at walang code mula sa isang marketplace ang naisasagawa.

---

## Mga MCP Tool

Apat na MCP tool ang nagbabalot sa skills surface (`open-sse/mcp-server/tools/skillTools.ts`). Awtomatiko silang nirerehistro kapag nag-boot ang MCP server.

| Tool                          | Paglalarawan                                                                       |
| ----------------------------- | ---------------------------------------------------------------------------------- |
| `omniroute_skills_list`       | Ilista ang mga skill, na may opsyonal na mga filter: `apiKeyId`, `name`, `enabled` |
| `omniroute_skills_enable`     | I-enable/i-disable ang isang skill gamit ang `skillId`                             |
| `omniroute_skills_execute`    | Isagawa ang isang skill gamit ang input payload                                    |
| `omniroute_skills_executions` | Kamakailang kasaysayan ng pagpapatupad (default na 50, maximum na 100)             |

Tingnan ang [MCP-SERVER.md](./MCP-SERVER.md) para sa pag-setup ng transport at mga pagtatalaga ng scope.

---

## Pagdaragdag ng Bagong Built-in na Kasanayan

1. **Tukuyin ang handler** sa `src/lib/skills/builtins.ts`. Lagda: `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **Sandboxed code path?** Tawagan mo `sandboxRunner.run(image, command, env, sandboxConfig({...}))`. Gamitin `normalizeImage()` laban sa allowlist.
3. **path ng filesystem?** Palaging dumaan sa `resolveWorkspacePath(input, context)` bago hawakan ang disk.
4. **Tawag sa network?** Gumamit `safeOutboundFetch` sa `guard: "public-only"`; sanitize ang mga header sa pamamagitan ng `sanitizeHeaders()`.
5. **Magrehistro** sa pamamagitan ng pagdaragdag ng entry sa `builtinSkills`.
6. **Wire built-in na tool alias** (opsyonal) sa `BUILTIN_TOOL_ALIASES` (`interception.ts:23`) kung ang upstream na modelo ay naglalabas ng ibang pangalan.
7. **Mga pagsubok** sa `src/lib/skills/__tests__/` (Vitest).

---

## Pagdaragdag ng Custom (Hindi Built-in) na Skill

1. Irehistro ang handler sa pagsisimula ng proseso:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. Ipasok ang skill sa pamamagitan ng `POST /api/skills/install` (dapat tumugma ang field na `handlerCode` sa pangalan ng nakarehistrong handler).
3. Ilipat ang `mode` sa `on` o `auto` sa pamamagitan ng `PUT /api/skills/[id]`.

---

## Mga Tip sa Operasyon

- **Pangunahing switch:** Hinaharangan ng `settings.skillsEnabled = false` ang lahat ng pagpapatupad at nagbabalik ng HTTP `503` sa `/api/skills/executions`. Patuloy na naglo-load ang registry.
- **Limitahan ang egress:** panatilihing hindi naka-set ang `SKILLS_SANDBOX_NETWORK_ENABLED` (default) para sa ganap na air-gapped na sandboxing. Nangangailangan pa rin ang bawat tawag na `networkEnabled: true` ng pahintulot mula sa pangunahing gate.
- **Payagan ang mga partikular na image:** i-set ang `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"` upang palawakin ang allowlist.
- **I-audit ang mga pagpapatupad:** parehong kini-query ng `/dashboard/skills/executions` at `omniroute_skills_executions` ang `skill_executions`. Kasama sa matagumpay na mga pagtakbo ang `durationMs`; kasama naman sa mga nabigo ang `errorMessage`.
- **Pag-invalidate ng cache:** tawagin ang `skillRegistry.invalidateCache()` pagkatapos ng mga manu-manong pag-edit sa DB; kung hindi, maghintay ng 60 s.
- **Anonymous na workspace:** kapag walang laman ang `apiKeyId`, nagha-hash ang lahat ng tawag sa iisang `"anonymous"` na workspace — dapat palaging magpasa ng tunay na key ang code na isinasaalang-alang ang pagbabahagi.

---

## Lifecycle ng Pagpapatupad (v3.8.16 +)

Ang `SkillExecutor` (`src/lib/skills/executor.ts`) ay a** singleton** na namamahala sa bawat invocation ng kasanayan. Ang pag-unawa sa lifecycle nito ay mahalaga para sa pag-debug ng mga timeout, muling pagsubok, at estado ng pagpapatupad.

### Ang 5-Stage Lifecycle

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

### Default na Configuration

| Setting   | Default       | Nako-configure sa pamamagitan ng |
| --------- | ------------- | -------------------------------- |
| `timeout` | `30000` (30s) | `skillExecutor.setTimeout(ms)`   |

> **Mahalaga** : Ang executor ay isang singleton — na tumatawag sa `setTimeout()` na nakakaapekto sa lahat ng kasunod na invocations sa buong mundo. Kasalukuyang hindi sinusuportahan ang mga timeout sa bawat kasanayan; kung kailangan mo ng iba't ibang timeout bawat kasanayan, magsumite ng hiwalay na mga proseso o i-fork ang executor.

### Mga Halaga ng Katayuan

mula sa `src/lib/skills/types.ts`:

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **Tandaan** : Ang `TIMEOUT` status ay tinukoy sa enum ngunit ay** hindi talaga nakasulat sa DB** sa pamamagitan ng kasalukuyang pagpapatupad ng executor — timeouts lumalabas bilang `ERROR` na may mensahe `"Skill execution timed out"`. Ang status enum ay nakalaan para magamit sa hinaharap.

### Pag-inspeksyon sa mga Pagbitay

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

### Subukan muli ang Gawi

Ang tagapagpatupad ay hindi muling sumubok. Ang pamamaraang `execute()` nito ay gumagawa ng isang pagsubok. `maxRetries` ay isang field pa rin ng skill config (`SkillConfigSchema` sa `src/lib/skills/schemas.ts`, default `3`), ngunit hindi ito binabasa ng executor.

Sa ngayon, dapat na ipatupad ang mga muling pagsubok sa loob mismo ng skill handler. Ang mga built-in na kasanayan ay nakarehistro laban sa tagapagpatupad (hal. `registerBuiltinSkills(executor)`); alinmang handler ang iyong irehistro ay maaaring mag-wrap ng sarili nitong retry loop:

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

## Detalyadong Paliwanag sa SkillMode

Kinokontrol ng `SkillMode` enum (`src/lib/skills/types.ts`) kung **kailan at paano** ipinapatupad ang mga skill:

```ts
enum SkillMode {
  AUTO = "auto", // LLM ang nagpapasya kung kailan tatawagin ang skill
  MANUAL = "manual", // Ipinapatupad lamang sa tahasang kahilingan ng user
  HYBRID = "hybrid", // AUTO na pagmamarka + manual na pag-override
}
```

> **Tandaan**: Tinutukoy ng codebase ang `SkillMode` (AUTO/MANUAL/HYBRID), samantalang gumagamit ang field na `Skill.mode` ng ibang anyo (`"on" | "off" | "auto"`). Magkaugnay ang mga ito ngunit hindi magkapareho — ang `SkillMode` ay para sa patakaran ng executor, habang ang `Skill.mode` ay para sa pagpapagana ng bawat skill.

### Kailan Gagamitin ang Bawat Mode

| Mode     | Gawi ng LLM                                                                                            | Gamit                                                              |
| -------- | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `AUTO`   | Maaaring tawagin ng LLM ang skill kapag itinuturing nitong kinakailangan                               | Mga pangkalahatang skill (pagbasa ng file, mga HTTP request)       |
| `MANUAL` | Hindi maaaring tawagin ng LLM ang skill; tahasang `executeSkill` API call lamang ang nagpapatupad dito | Mga sensitibong operasyon (pagsusulat sa database, mga pagbabayad) |
| `HYBRID` | Maaaring imungkahi ng LLM ang skill; kailangang kumpirmahin ito ng user                                | Mga skill na may side effect ngunit hindi mapanganib               |

### AUTO na Pagmamarka

Kapag aktibo ang `AUTO` mode, minamarkahan ang bawat kandidatong skill batay sa context ng request
ng `scoreAutoSkill()` sa `src/lib/skills/injection.ts` — isang additive na
sistema ng mga integer point (pagtutugma ng pangalan ng skill, overlap ng token sa pangalan/tag/paglalarawan,
mga pahiwatig ng dahilan sa background, bonus/penalty sa pahiwatig ng provider). Ang nangungunang
`AUTO_MAX_SKILLS = 5` skill na may `score >= AUTO_MIN_SCORE = 3` ay ini-inject bilang
mga tool na maaaring tawagin, at ang mga tabla ay pinagpapasyahan batay sa `installCount` at pagkatapos ay sa pangalan. Tingnan ang kumpletong talahanayan ng mga point
sa [**Pagbuo ng Tool Schema → AUTO na Pagmamarka**](#auto-scoring) sa naunang bahagi ng
dokumentong ito; walang float na threshold na gaya ng `0.6` at walang pagmamarka sa `registry.ts`.

---

## Built-in na Skills Catalog

OmniRoute ships na may na-curate na hanay ng mga built-in na kasanayan (`src/lib/skills/builtins.ts`). Ang pinakakaraniwan:

### Iba pang Mga Built-in na Kategorya

| Kategorya    | Mga kasanayan                                           | Mode   |
| ------------ | ------------------------------------------------------- | ------ |
| Mag-file I/O | `file_read`, `file_write`                               | AUTO   |
| HTTP         | `http_request`                                          | AUTO   |
| Maghanap     | `web_search`                                            | AUTO   |
| Code Exec    | `eval_code` (naka-sandbox na JavaScript/Python)         | HYBRID |
| Sistema      | `execute_command` (naka-sandbox na CLI na pagpapatupad) | MANUAL |

### Pagdaragdag ng Custom na Kasanayan

Tingnan ang [Plugin SDK & Skills Integration](./PLUGIN_SDK.md) para sa kung paano magdagdag ng custom na kasanayan sa pamamagitan ng plugin system.

---

## Tingnan Din

- [MCP-SERVER.md](./MCP-SERVER.md) — pagpaparehistro ng MCP tool at mga transport
- [A2A-SERVER.md](./A2A-SERVER.md) — lifecycle ng A2A task at pagpapadala sa skill
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — panimulang gabay para sa user
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — pipeline ng request at mapa ng mga component
- Source: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- Mga test: `src/lib/skills/__tests__/integration.test.ts`

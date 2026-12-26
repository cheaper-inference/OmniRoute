# Skills Framework (Kiswahili)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **Chanzo cha ukweli:** `src/lib/skills/` na `src/app/api/skills/`

OmniRoute inafichua muundo wa Ujuzi unaopanuka ambao huruhusu miundo ya lugha (na waendeshaji) kutunga uwezo unaoweza kutumika tena — kutoka kwa usomaji wa mfumo wa faili na maombi ya HTTP ya utekelezaji wa msimbo wa sanduku la mchanga na ujuzi ulioratibiwa wa soko.

Ujuzi ni kitengo cha kazi kilichotolewa, kilichoainishwa na schema. OmniRoute inaweza kuingiza ujuzi kama ufafanuzi wa zana katika maombi yanayotoka nje, kukata simu za zana zinazorudi kutoka kwa modeli, kuendesha kidhibiti kinacholingana, na, kwa maombi yasiyo ya kutiririsha huku kitanzi cha zana kinachomilikiwa na seva kimewashwa, rudisha matokeo kwenye muundo ili mazungumzo yaendelee (angalia [Utiririshaji na Kitanzi cha Zana Inayomilikiwa na Seva](#streaming-and-the-server-owned-tool-loop) ). Mfano huoni kamwe utekelezaji — tu kiolesura cha zana.

---

## Ujuzi wa Wakala dhidi ya Ujuzi wa Omni

OmniRoute ina mifumo miwili tofauti ya ujuzi lakini inayosaidiana:

| Dimension                  | **Ujuzi wa Omni** (daktari huyu)                                                | **Ujuzi wa Wakala**                                                                   |
| :------------------------- | :------------------------------------------------------------------------------ | :------------------------------------------------------------------------------------ |
| Kusudi                     | LLM chombo sindano + sandboxed utekelezaji                                      | SKILL.md katalogi kwa mawakala wa nje kugundua na kutumia                             |
| Chanzo cha ukweli          | soko la `src/lib/skills/` +                                                     | `src/lib/agentSkills/` + `skills/` saraka                                             |
| Hali ya wakati wa kukimbia | Imeingizwa katika maombi ya nje, yanayotekelezwa kwenye matukio ya simu ya zana | Katalogi isiyobadilika ya ugunduzi + REST/MCP/A2A mwisho wa ugunduzi                  |
| Nani anaitumia             | OmniRoute yenyewe (uelekezaji wa combo, simu za LLM zinazoingia)                | Mawakala wa nje, wateja MCP, waimbaji wa A2A                                          |
| Hesabu                     | Kigeugeu (kinachoendeshwa na soko)                                              | Maingizo 45 ya katalogi (23 API + 21 CLI + 1 usanidi)                                 |
| Umbizo                     | `SkillDefinition` iliyo na kidhibiti cha schema +                               | `SKILL.md` frontmatter + markdown mwili                                               |
| Ugunduzi                   | `/api/skills/*` REST + `omniroute_skills_*` MCP                                 | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP + A2A `list-capabilities` |

**Ujuzi wa Omni** ni injini ya utekelezaji — wanafafanua kile OmniRoute _inaweza kufanya_ wakati LLM inapoomba zana.

**Ujuzi wa Wakala** ni katalogi ya uhifadhi — wanayoelezea kwa mawakala wa nje _jinsi ya kutumia_ OmniRoute's REST API na CLI, na faili za SKILL.md zilizopangwa ambazo zinaweza kulishwa moja kwa moja kwenye vidokezo vya wakala.

Kwa katalogi ya Ujuzi wa Wakala, jenereta, zana za MCP na ujuzi wa A2A, angalia [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## Dhana

### Vyanzo vya Ujuzi

Vyanzo vitatu vya ujuzi viko katika sajili moja:

1. **Ujuzi uliojengwa** (`src/lib/skills/builtins.ts`) — kusafirishwa kwa OmniRoute. Jaza kesi za kawaida:
   - `file_read`, `file_write` — per-API-key sandbox nafasi ya kazi chini ya `<DATA_DIR>/skills/workspaces/<hashed-key>/`
   - `http_request` — kutoka HTTP kupitia `safeOutboundFetch` kwa `guard: "public-only"`
   - mtoa huduma wa utafutaji wa `web_search` — anayeweza kuchomeka na akiba (`executeWebSearch`)
   - `eval_code` — Docker-sandboxed `node` au `python` utekelezaji
   - `execute_command` — amri ya ganda la Docker-sandboxed
2. **SkillsMP** (Soko la OmniRoute ) — imechukuliwa kutoka `https://skillsmp.com/api/v1/skills/search`. Inahitaji `skillsmpApiKey` katika Mipangilio.
3. **SkillsSH** ( katalogi ya jamii ya `skills.sh` ) — imechukuliwa kutoka `https://skills.sh/api/search`. Hakuna uandishi unaohitajika; SKILL.md maudhui yaliyotolewa kutoka GitHub ghafi.

"Mtoa huduma amilifu" mmoja hudhibiti ambayo inaorodhesha usakinishaji wa dashibodi kutoka (`src/lib/skills/providerSettings.ts`). Ibadilishe chini** Mipangilio → Kumbukumbu & Ujuzi** . Chaguomsingi: `skillsmp`.

### Utambulisho wa Ujuzi

Ujuzi umewekwa na `name@version` katika sajili ya kumbukumbu (`src/lib/skills/registry.ts`). Toleo lazima liwe semver (`^\d+\.\d+\.\d+$`). `resolveVersion()` inaelewa `^`, `~`, `>`, `>=`, `<`, `<=`, `==`, na vikwazo halisi vya mechi.

### Hali ya Ujuzi

Kila ujuzi una modi ya wakati wa utekelezaji inayodhibiti inapodungwa:

| Hali   | Tabia                                                                                         |
| ------ | --------------------------------------------------------------------------------------------- |
| `on`   | Daima hudungwa kama ufafanuzi wa chombo                                                       |
| `off`  | Haijadungwa kamwe, haiwezi kutekelezwa                                                        |
| `auto` | Alama dhidi ya ombi linaloingia; hudungwa iwapo tu alama ≥ `AUTO_MIN_SCORE` (chaguo-msingi 3) |

`auto` ndio chaguomsingi kwa ujuzi uliosakinishwa sokoni. `enabled=true` na `mode="off"` kwa pamoja inamaanisha "imesajiliwa lakini haifanyi kazi" — kugeuza `enabled` kupitia safu wima ya urithi pia hugonga `mode` ili njia za zamani za msimbo zisalie sawa (`src/app/api/skills/[id]/route.ts`).

Ujuzi huingizwa tu katika maombi ambayo OmniRoute huendesha bila kutiririsha, kwa hivyo ombi na `"stream": true` kawaida haipati, haijalishi ni hali gani. Tazama [Utiririshaji na Kitanzi cha Zana Inayomilikiwa na Seva](#streaming-and-the-server-owned-tool-loop).

### Hali (utekelezaji)

Utekelezaji wa ujuzi unafuatiliwa katika jedwali `skill_executions` na hali zifuatazo (`src/lib/skills/types.ts`):

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### Cache ya Usajili

`SkillRegistry` ni singleton yenye kache ya TTL ya sekunde 60 (`registry.ts:14`). `loadFromDatabase()` haina uwezo na inakataza simu zinazofanana kupitia `pendingLoad`. Maandishi yoyote (`register`/`unregister`/`unregisterById`) yanabatilisha kache. Tafuta matoleo kupitia `getSkillVersions(name)` na `resolveVersion(name, constraint)`.

### Sindano ya Kufahamu Mtoa huduma

`injectSkills()` katika `src/lib/skills/injection.ts` ni sehemu ya kuingilia ambayo hubadilisha ujuzi uliosajiliwa kuwa ufafanuzi wa zana mahususi wa mtoaji:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

Jina la zana limesimbwa kama `name@version` ili kidhibiti kiweze kuchagua toleo sahihi wakati mtindo unaita tena.

### AUTO

Wakati `mode="auto"`, kila ujuzi wa mtahiniwa unapata alama dhidi ya muktadha wa ombi (`scoreAutoSkill()` in `injection.ts`):

| Mawimbi                                                            | Pointi              |
| ------------------------------------------------------------------ | ------------------- |
| Jina la ujuzi huonekana neno moja kwa moja katika muktadha         | +6                  |
| Kila ishara ya jina inalingana na tokeni ya muktadha               | +2                  |
| Kila kamba ndogo ya lebo inalingana na muktadha                    | +3                  |
| Kila ishara ya maelezo inalingana na muktadha                      | +1                  |
| Sababu ya usuli inalingana na tokeni ya jina                       | + 2 kwa kila ishara |
| Sababu ya usuli inalingana na lebo                                 | + 2 kwa kila ishara |
| Kidokezo cha mtoa huduma katika lebo kinalingana na mtoaji wa ombi | +2 / −2             |

Ujuzi wa juu `AUTO_MAX_SKILLS = 5` na `score >= AUTO_MIN_SCORE = 3` unadungwa. Mahusiano yanavunjwa na `installCount` (desc), kisha jina la alfabeti (`injection.ts:225-235`).

### Kukataza Simu ya Zana

`handleToolCallExecution()` katika `src/lib/skills/interception.ts` inaalikwa na kidhibiti cha gumzo baada ya mkondo wa juu kurudisha jibu la kupiga simu:

1. `extractToolCalls()` husoma maumbo mahususi ya mtoa huduma (OpenAI `tool_calls` / Majibu `function_call`, Anthropic `tool_use`, Gemini `functionCalls`).
2. Lakabu za zana zilizojengewa ndani (km `omniroute_web_search` → `web_search`) hutatuliwa kwanza. Vishikizi vilivyojengewa ndani vinaendeshwa kwa mstari.
3. Kitu kingine chochote hupitia `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })`.
4. Matokeo yamegawanywa katika jibu: safu ya `tool_results` kwenye Ukamilishaji wa Gumzo, vipengee vya `function_call_output` kwenye Majibu API, na vizuizi vya maandishi vya msaidizi kwenye Anthropic Messages, kwa sababu Anthropic hukubali vizuizi `tool_result` katika ujumbe wa mtumiaji pekee. Isipokuwa ni `omniroute_web_search`, ambayo inakuwa jozi ya `server_tool_use` + `web_search_tool_result`.

`customSkillExecutionEnabled` katika muktadha wa utekelezaji inaweza kuwekwa kuwa `false` ili kuruhusu uingiliaji uliojengewa ndani pekee (unaotumiwa na njia za ombi ambazo huzima vidhibiti vilivyobainishwa na mtumiaji kwa uwazi).

### Utiririshaji na Kitanzi cha Zana Inayomilikiwa na Seva

Ujuzi na zana za kumbukumbu zilizojengewa ndani huingizwa tu katika maombi ambayo OmniRoute huendesha bila kutiririsha (`open-sse/handlers/chatCore/memorySkillsInjection.ts`). OmniRoute hupiga simu kwenye njia isiyo ya kutiririsha tu, na mteja wa utiririshaji huendesha zana zake zenyewe, kwa hivyo ombi lililo na `"stream": true` halipati zana zilizodungwa na huwa haipewi zana ambayo haikutangaza. Isipokuwa ni utiririshaji wa Majibu API mteja, au mteja wa Claude kuelekezwa Cursor, ambayo inatangaza zana ya `web_search` OmniRoute kuchukua nafasi na urejeshaji wake mwenyewe: OmniRoute huendesha ombi la kutotiririsha na kurejesha jibu la mwisho kama SSE (`open-sse/handlers/chatCore.ts`), kwa hivyo inafuata sheria za kutotiririsha hapa chini. Wakala wa utiririshaji anayehitaji ujuzi au kumbukumbu anaweza kuwaita kupitia MCP badala yake, akitumia zana za `omniroute_skills_*` (ona [MCP Tools](#mcp-tools) ) na zana za `omniroute_memory_*`.

Kwa ombi lisilo la kutiririsha, kinachotokea baada ya kielelezo kuita ujuzi uliodungwa hutegemea alama ya kipengele `SERVER_OWNED_TOOL_LOOP_ENABLED` ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ), ambayo imezimwa kwa chaguomsingi:

- **Alamisha (chaguo-msingi).** OmniRoute huendesha ustadi na kuongeza matokeo kwa jibu, kama ilivyoelezewa katika [Tool Call Interception](#tool-call-interception), lakini haiiti mfano tena, kwa hivyo mfano hauoni matokeo. Kwenye Ukamilishaji wa Gumzo jibu bado linaisha kwa simu ya zana ya modeli (`finish_reason: "tool_calls"`) na kubeba matokeo katika `tool_results`. Ili kuendelea, mteja anapaswa kutuma matokeo yenyewe.
- **Bendera juu.** Kwa Ukamilishaji wa Gumzo (`/v1/chat/completions`) na Ujumbe Anthropic (`/v1/messages`), OmniRoute hutuma matokeo ya ustadi kwa modeli na kurudisha jibu linalofuata la modeli (`src/lib/skills/serverOwnedToolLoop.ts`). Hupiga simu zaidi ya 3 za ufuatiliaji (`MAX_FOLLOW_UPS`) ndani ya bajeti ya sekunde 120 (`LOOP_BUDGET_MS`). Kitanzi huacha mapema, na majibu hubeba matokeo ya ujuzi yaliyokusanywa hadi sasa, wakati mtindo pia huita chombo ambacho mteja alitangaza, wakati pato la zana linafikia kikomo cha ukubwa wake, au wakati hesabu ya ufuatiliaji au bajeti ya muda inapoisha.

Kitanzi kinaendesha APIs hizo mbili tu. Haitumiki kamwe kwa maombi ya utiririshaji au Majibu API (`/v1/responses`), chochote ambacho bendera inasema (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`). Kuiendesha kwenye maombi ya utiririshaji kunafuatiliwa katika [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478).

---

## Sandbox ya Docker

Njia za msimbo zisizo za ndani (`eval_code`, `execute_command`) huendeshwa ndani ya Docker kupitia `SandboxRunner` (`src/lib/skills/sandbox.ts`). Kila kontena huzinduliwa kwa:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (wakati readOnly=true)
```

Chaguo-msingi (`SandboxRunner.DEFAULT_CONFIG`):

| Sehemu           | Chaguo-msingi   | Maelezo                                                         |
| ---------------- | --------------- | --------------------------------------------------------------- |
| `cpuLimit`       | 100 (= 0.1 CPU) | Hugawanywa kwa 1000 kabla ya kupitishwa kwa `--cpus`            |
| `memoryLimit`    | 256 MB          | Kikomo kisichoweza kuvukwa                                      |
| `timeout`        | 30000 ms        | Kusitisha kwa upole kupitia `SIGTERM` + `docker kill`           |
| `networkEnabled` | `false`         | Huwa `--network none`                                           |
| `readOnly`       | `true`          | FS ya mzizi ni ya kusoma pekee; `/tmp` na `/workspace` ni tmpfs |

`SandboxRunner.kill(id)` na `killAll()` zinapatikana kwa ajili ya kuzima; kontena zinazoendeshwa hufuatiliwa katika `runningContainers: Map<string, ChildProcess>`.

### Vigezo vya Mazingira vya Sandbox

Husanidiwa kupitia `process.env` katika `src/lib/skills/builtins.ts`:

| Kigezo cha Mazingira              | Chaguo-msingi       | Madhumuni                                                                                   |
| --------------------------------- | ------------------- | ------------------------------------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB)    | Kikomo cha `file_read` na `file_write`                                                      |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`            | Kikomo cha sehemu kuu ya jibu la `http_request`                                             |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`            | Kikomo cha stdout/stderr kinachorudishwa kwa mwitaji                                        |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`             | Muda wa kusubiri wa chaguo-msingi kwa amri za sandbox; kikomo chake ni sekunde 60           |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`             | Lango kuu la trafiki inayotoka. Weka `1` au `true` ili kuruhusu kujijumuisha kwa kila mwito |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (tazama hapa chini) | Orodha ya picha za Docker zinazoruhusiwa, iliyotenganishwa kwa koma                         |

Picha zinazoruhusiwa kwa chaguo-msingi: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`. Nyongeza zozote kupitia `SKILLS_ALLOWED_SANDBOX_IMAGES` huunganishwa na chaguo-msingi; picha zisizotambulika hukataliwa na `normalizeImage()`.

> Kumbuka: hakuna kigezo tofauti cha mazingira cha `SKILLS_EXECUTION_TIMEOUT_MS`. Muda wa kusubiri wa kishughulikiaji kisicho cha sandbox umewekwa moja kwa moja kuwa sekunde 30 katika `SkillExecutor` (`executor.ts:13`), lakini unaweza kubadilishwa wakati wa uendeshaji kupitia `skillExecutor.setTimeout(ms)`.

### Utengaji wa Workspace

`file_read` na `file_write` hutatua kila njia kulingana na workspace maalumu kwa kila ufunguo wa API katika `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/`. Upitaji wa njia (`..`) na sehemu zilizopigwa marufuku (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) hukataliwa kabla ya I/O yoyote ya diski.

### Uimarishaji wa HTTP

`http_request` (`builtins.ts:257`):

- Orodha ya mbinu zinazoruhusiwa: `GET, HEAD, POST, PUT, PATCH, DELETE`
- Vichwa vya maombi yanayotoka vilivyozuiwa: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- Uelekezaji upya umezimwa (`allowRedirect: false`)
- Hupitishwa kupitia `safeOutboundFetch` kwa kutumia `guard: "public-only"` (masafa ya faragha/loopback yamezuiwa)
- Jibu hukatwa katika `SKILLS_MAX_HTTP_RESPONSE_BYTES`; kiteja huona `truncated: true`

---

## Hifadhi

Muundo wa hifadhidata unapatikana katika uhamishaji mbili:

- `src/lib/db/migrations/016_create_skills.sql` — majedwali ya msingi ya `skills` na `skill_executions`, yenye faharasa kwenye `(api_key_id, name)` na `(skill_id, status, created_at)`.
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — huongeza `mode`, `source_provider`, `tags` (JSON), `install_count` kwenye `skills`.

`skill_executions.status` imewekewa sharti katika kiwango cha hifadhidata: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`.

---

## REST API

Miisho yote huishi chini ya `src/app/api/skills/`. Sehemu za mwisho za usimamizi (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`) zinahitaji** hati ya usimamizi** kupitia `requireManagementAuth()`. Mitiririko marketplace/install hutumia `isAuthenticated()` nyepesi (kipindi au ufunguo wa API ).

| Mwisho | Mbinu | Kusudi |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | Orodhesha ujuzi uliosajiliwa. Inasaidia `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, pagination |
| `/api/skills/[id]` | PUT | Sasisha `enabled` au `mode` |
| `/api/skills/[id]` | DELETE | Batilisha usajili kwa kitambulisho |
| `/api/skills/install` | POST | Sakinisha ujuzi maalum (schema ya kidhibiti + ) |
| `/api/skills/marketplace` | GET | Tafuta katalogi SkillsMP (hurejesha chaguo-msingi maarufu wakati `q` ni tupu) |
| `/api/skills/marketplace/install` | POST | Sakinisha ujuzi SkillsMP (inahitaji mtoa huduma amilifu = `skillsmp`) |
| `/api/skills/skillssh` | GET | Tafuta katalogi ya skills.sh (`?q=&limit=`, iliyo na alama 100) |
| `/api/skills/skillssh/install` | POST | Sakinisha ujuzi skills.sh (inahitaji mtoa huduma amilifu = `skillssh`) |
| `/api/skills/executions` | GET | Historia ya utekelezaji iliyochorwa (`?apiKeyId=`) |
| `/api/skills/executions` | POST | Tekeleza ad-hoc ya ujuzi iliyosajiliwa |

Mwisho wa `POST /api/skills/executions` unarudisha HTTP `503` na `{ error: "Skills execution is disabled..." }` wakati `settings.skillsEnabled === false` (`executor.ts:42-45`). Waendeshaji wanaweza kugeuza swichi kuu kutoka** Mipangilio → AI** .

### Mfano: sakinisha ujuzi maalum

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

Kamba `handlerCode` ni** tafuta jina la mhudumu** — msimbo hauwezi kutekelezwa. Mtekelezaji anaiweka ramani kupitia `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`). Usakinishaji wa Marketplace huhifadhi maandishi `SKILL.md` katika sehemu hii badala yake: muundo unapoita kifaa kama hicho, OmniRoute hurejesha maandishi hayo kama matokeo ya zana, hadi herufi 32,000 na notisi ilipokatwa. Chanzo kiholela kilichotolewa na mtumiaji hakijafanyiwa tathmini, na hakuna msimbo kutoka sokoni unaotekelezwa.

---

## Zana za MCP

Zana nne za MCP hufunika kiolesura cha ujuzi (`open-sse/mcp-server/tools/skillTools.ts`). Zinasajiliwa kiotomatiki seva ya MCP inapoanza.

| Zana                          | Maelezo                                                               |
| ----------------------------- | --------------------------------------------------------------------- |
| `omniroute_skills_list`       | Orodhesha ujuzi, vichujio vya hiari: `apiKeyId`, `name`, `enabled`    |
| `omniroute_skills_enable`     | Washa/zima ujuzi kwa kutumia `skillId`                                |
| `omniroute_skills_execute`    | Tekeleza ujuzi kwa data ingizo                                        |
| `omniroute_skills_executions` | Historia ya utekelezaji wa hivi karibuni (chaguo-msingi 50, upeo 100) |

Tazama [MCP-SERVER.md](./MCP-SERVER.md) kwa usanidi wa usafirishaji na ugawaji wa mawanda.

---

## Kuongeza Ujuzi Mpya Uliojengwa ndani

1. **Bainisha kidhibiti** katika `src/lib/skills/builtins.ts`. Sahihi: `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **Njia ya msimbo yenye sanduku la mchanga?** Piga simu `sandboxRunner.run(image, command, env, sandboxConfig({...}))`. Tumia `normalizeImage()` dhidi ya orodha ya wanaoruhusiwa.
3. **Njia ya mfumo wa faili?** Daima pitia `resolveWorkspacePath(input, context)` kabla ya kugusa diski.
4. **Simu ya mtandao?** Tumia `safeOutboundFetch` na `guard: "public-only"`; safisha vichwa kupitia `sanitizeHeaders()`.
5. **Sajili** kwa kuongeza kiingilio kwa `builtinSkills`.
6. **Lakabu za zana zilizojengwa ndani ya waya** (si lazima) katika `BUILTIN_TOOL_ALIASES` (`interception.ts:23`) ikiwa muundo wa mkondo wa juu utatoa jina tofauti.
7. **Vipimo** katika `src/lib/skills/__tests__/` (Vitest).

---

## Kuongeza Ujuzi Maalum (Usiojengewa Ndani)

1. Sajili kishughulikiaji wakati wa kuanza kwa mchakato:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. Ingiza ujuzi kupitia `POST /api/skills/install` (sehemu ya `handlerCode` lazima ilingane na jina la kishughulikiaji kilichosajiliwa).
3. Badilisha `mode` kuwa `on` au `auto` kupitia `PUT /api/skills/[id]`.

---

## Vidokezo vya Uendeshaji

- **Kubadilisha bwana:** `settings.skillsEnabled = false` inazuia utekelezaji wote na inarudisha HTTP `503` kwenye `/api/skills/executions`. Usajili unaendelea kupakia.
- **Funga njia ya kutoka:** weka `SKILLS_SANDBOX_NETWORK_ENABLED` ikiwa haijawekwa (chaguo-msingi) kwa sanduku la mchanga lililo na nafasi ya hewa kabisa. Kwa kila simu `networkEnabled: true` bado inahitaji lango kuu.
- **Ruhusu picha mahususi:** weka `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"` kupanua orodha ya wanaoruhusiwa.
- **Utekelezaji wa ukaguzi:** kichupo cha Utekelezaji cha `/dashboard/omni-skills` na zana ya `omniroute_skills_executions` MCP zote uliza `skill_executions`. Uendeshaji uliofaulu ni pamoja na `durationMs`; kushindwa ni pamoja na `errorMessage`.
- **Ubatilishaji wa akiba:** piga `skillRegistry.invalidateCache()` baada ya hariri za mwongozo DB ; vinginevyo subiri 60 s.
- **Nafasi ya kazi isiyojulikana:** wakati `apiKeyId` ni tupu, simu zote hash kwa nafasi sawa ya kazi ya `"anonymous"` — unaofahamu kushiriki unapaswa kupitisha ufunguo halisi kila wakati.

---

## Mzunguko wa Maisha ya Utekelezaji (v3.8.16 +)

`SkillExecutor` (`src/lib/skills/executor.ts`) ni a** singleton** ambayo inasimamia kila ombi la ustadi. Kuelewa mzunguko wake wa maisha ni muhimu kwa utatuzi wa muda, majaribio tena na hali ya utekelezaji.

### Mzunguko wa Maisha wa Hatua 5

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

### Usanidi Chaguomsingi

| Mpangilio | Chaguomsingi  | Inaweza kusanidiwa kupitia     |
| --------- | ------------- | ------------------------------ |
| `timeout` | `30000` (30s) | `skillExecutor.setTimeout(ms)` |

> **Muhimu** : Mtekelezaji ni singleton — anayeita `setTimeout()` huathiri maombi yote yanayofuata duniani kote. Muda wa kuisha kwa kila ustadi hautumiki kwa sasa; ikiwa unahitaji kuisha kwa muda tofauti kwa kila ustadi, wasilisha michakato tofauti au uma mtekelezaji.

### Maadili ya Hali

Kutoka kwa `src/lib/skills/types.ts`:

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **Kumbuka** : Hali ya `TIMEOUT` imefafanuliwa katika enum lakini ni** haijaandikwa kwa DB** kwa utekelezaji wa sasa wa mtekelezaji — kuisha kwa muda kama `ERROR` na ujumbe `"Skill execution timed out"`. Hali enum imehifadhiwa kwa matumizi ya baadaye.

### Ukaguzi wa Utekelezaji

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

### Jaribu tena Tabia

Mtekelezaji hajaribu tena. Mbinu yake `execute()` hufanya jaribio moja. `maxRetries` bado ni sehemu ya usanidi wa ustadi (`SkillConfigSchema` in `src/lib/skills/schemas.ts`, chaguo-msingi `3`), lakini mtekelezaji haisomi.

Kwa sasa, majaribio tena lazima yatekelezwe ndani ya kidhibiti cha ustadi chenyewe. Ujuzi uliojengewa ndani husajiliwa dhidi ya mtekelezaji (km `registerBuiltinSkills(executor)`); kidhibiti chochote unachosajili kinaweza kufunga kitanzi chake cha kujaribu tena:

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

## SkillMode kwa Kina

Enum ya `SkillMode` (`src/lib/skills/types.ts`) inadhibiti **wakati na jinsi** ujuzi unavyoitishwa:

```ts
enum SkillMode {
  AUTO = "auto", // LLM huamua wakati wa kuita ujuzi
  MANUAL = "manual", // Huitishwa tu kupitia ombi la moja kwa moja la mtumiaji
  HYBRID = "hybrid", // Uwekaji alama wa AUTO + ubatilishaji wa mwenyewe
}
```

> **Kumbuka**: Msingi wa msimbo unafafanua `SkillMode` (AUTO/MANUAL/HYBRID), ilhali sehemu ya `Skill.mode` hutumia muundo tofauti (`"on" | "off" | "auto"`). Zinahusiana lakini hazifanani — `SkillMode` ni kwa ajili ya sera ya kitekelezaji, na `Skill.mode` ni kwa ajili ya kuwezesha au kulemaza kila ujuzi.

### Wakati wa Kutumia Kila Modi

| Modi     | Tabia ya LLM                                                                                 | Matumizi                                                  |
| -------- | -------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| `AUTO`   | LLM inaweza kuita ujuzi inapoona kuwa ni muhimu                                              | Ujuzi wa matumizi ya jumla (kusoma faili, maombi ya HTTP) |
| `MANUAL` | LLM haiwezi kuita ujuzi; ni wito wa moja kwa moja wa API ya `executeSkill` pekee unaoiitisha | Operesheni nyeti (kuandika kwenye hifadhidata, malipo)    |
| `HYBRID` | LLM inaweza kupendekeza ujuzi; mtumiaji lazima athibitishe                                   | Ujuzi wenye athari za pembeni lakini usio hatari          |

### Uwekaji Alama wa AUTO

Modi ya `AUTO` inapokuwa amilifu, kila ujuzi unaoweza kuchaguliwa hupewa alama dhidi ya muktadha wa ombi
na `scoreAutoSkill()` katika `src/lib/skills/injection.ts` — mfumo wa kujumlisha
pointi kamili (ulinganifu wa jina la ujuzi, mwingiliano wa tokeni za jina/lebo/maelezo,
vidokezo vya sababu za mandharinyuma, bonasi/adhabu ya kidokezo cha mtoa huduma). Ujuzi
`AUTO_MAX_SKILLS = 5` wenye alama za juu zaidi na `score >= AUTO_MIN_SCORE = 3` huingizwa kama
zana zinazoweza kuitwa, huku sare zikivunjwa kwa `installCount` kisha jina. Tazama jedwali kamili la pointi
katika [**Uundaji wa Skima ya Zana → Uwekaji Alama wa AUTO**](#auto-scoring) mapema katika hati hii;
hakuna kiwango cha chini cha desimali kama `0.6` wala uwekaji alama wa `registry.ts`.

---

## Katalogi ya Ujuzi Uliojengwa ndani

meli za OmniRoute zilizo na seti iliyoratibiwa ya ujuzi uliojengwa (`src/lib/skills/builtins.ts`). Ya kawaida zaidi:

### Kategoria Zingine Zilizojengwa

| Kategoria             | Ujuzi                                                        | Hali   |
| --------------------- | ------------------------------------------------------------ | ------ |
| Faili I/O             | `file_read`, `file_write`                                    | AUTO   |
| HTTP                  | `http_request`                                               | AUTO   |
| Tafuta                | `web_search`                                                 | AUTO   |
| Mtekelezaji wa Kanuni | `eval_code` ( JavaScript/Python ya sanduku la mchanga)       | HYBRID |
| Mfumo                 | `execute_command` (utekelezaji wa CLI wa sanduku la mchanga) | MANUAL |

### Kuongeza Ustadi Maalum

Tazama [Programu-jalizi ya SDK & Ujumuishaji wa Ujuzi](./PLUGIN_SDK.md) kwa jinsi ya kuongeza ujuzi maalum kupitia mfumo wa programu-jalizi.

---

## Tazama Pia

- [MCP-SERVER.md](./MCP-SERVER.md) — usajili wa zana za MCP na njia za usafirishaji
- [A2A-SERVER.md](./A2A-SERVER.md) — mzunguko wa maisha wa kazi za A2A na uelekezaji wa ujuzi
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — utangulizi unaolenga mtumiaji
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — mtiririko wa maombi na ramani ya vipengele
- Chanzo: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- Majaribio: `src/lib/skills/__tests__/integration.test.ts`

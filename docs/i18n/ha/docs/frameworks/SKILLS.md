# Skills Framework (Hausa)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **Tushen gaskiya:** `src/lib/skills/` a `src/app/api/skills/`

OmniRoute yana fallasa ƙwararrun ƙwararrun ƙwararrun ƙwararrun ƙirar harshe waɗanda ke ba da damar ƙirar harshe (da masu aiki) tsara damar sake amfani da — daga tsarin karantawa da buƙatun HTTP zuwa aiwatar da lambar yashi da ƙwarewar kasuwa.

Ƙwarewa siga ce, ƙayyadaddun tsari na naúrar aiki. OmniRoute na iya shigar da basira azaman ma'anar kayan aiki a cikin buƙatun waje, dakatar da kiran kayan aiki da ke dawowa daga samfurin, gudanar da mai sarrafa madaidaicin, kuma, akan buƙatun da ba na gudana ba tare da madaidaicin kayan aikin uwar garken da aka kunna, ciyar da sakamakon baya ga ƙirar don haka za a iya ci gaba da tattaunawa (duba [Yawo da Madaidaicin Kayan aiki na Sabar](#streaming-and-the-server-owned-tool-loop) ). Samfurin bai taɓa ganin aiwatar da — kawai kayan aikin kayan aiki ba.

---

## Kwarewar Agent vs Skills na Omni

OmniRoute tana da tsarin fasaha daban-daban guda biyu daban-daban:

| Girma                     | **Kwarewar Omni** (wannan doka)                                                                    | **Ƙwararrun Wakili**                                                                        |
| :------------------------ | :------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------ |
| Manufar                   | LLM kayan aiki allura + sandboxed kisa                                                             | SKILL.md catalog don wakilai na waje don ganowa da cinyewa                                  |
| Tushen gaskiya            | `src/lib/skills/` + kasuwa                                                                         | `skills/` `src/lib/agentSkills/` +                                                          |
| Yanayin aiki              | An yi allurar cikin buƙatun waje, wanda aka aiwatar akan abubuwan da suka faru na kiran kayan aiki | A tsaye catalog + REST/MCP/A2A gano ƙarshen maki                                            |
| Wanene yake amfani da shi | OmniRoute kanta (gudun haɗawa, kiran LLM mai shigowa)                                              | Wakilai na waje, abokan cinikin MCP, mawaƙan A2A                                            |
| Kidaya                    | Mai canzawa (kasuwa-kore)                                                                          | 45 katalogi shigarwar (23 API + 21 CLI + 1 config)                                          |
| Tsarin                    | `SkillDefinition` tare da tsarin kayan aiki + mai sarrafa                                          | `SKILL.md` frontmatter + markdown jiki                                                      |
| Ganowa                    | `/api/skills/*` REST + `omniroute_skills_*` MCP kayan aikin                                        | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP aikin + A2A `list-capabilities` |

**Kwarewar Omni** Injin kisa ne — suna ayyana abin da OmniRoute _iya yi_ lokacin da LLM ya kira kayan aiki.

**Ƙwararrun Wakili** sune katalogin takardun — suna bayyanawa ma'aikatan waje _yadda ake amfani da_ OmniRoute's REST API da CLI, tare da tsararrun fayilolin SKILL.md waɗanda za'a iya ciyar dasu kai tsaye cikin saƙon wakili.

Don katalojin Ƙwararrun Agent, janareta, kayan aikin MCP, da ƙwarewar A2A, duba [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## Ra'ayoyi

### Tushen fasaha

Tushen basira guda uku sun kasance tare a cikin rajista iri ɗaya:

1. **Gina-in basira** (`src/lib/skills/builtins.ts`) — aka aika da OmniRoute. Rufe al'amuran gama gari:
   - `file_read`, `file_write` — per-API-key sandbox workspace karkashin `<DATA_DIR>/skills/workspaces/<hashed-key>/`
   - `http_request` — fita HTTP ta `safeOutboundFetch` tare da `guard: "public-only"`
   - `web_search` — mai samar da bincike tare da caching (`executeWebSearch`)
   - `eval_code` — Docker-sandboxed `node` ko `python` kisa
   - `execute_command` — Docker-sandboxed harsashi umurnin
2. **SkillsMP** (Kasuwa ta OmniRoute ) — aka debo daga `https://skillsmp.com/api/v1/skills/search`. Yana buƙatar `skillsmpApiKey` a cikin Saituna.
3. **SkillsSH** ( catalog na al'umma `skills.sh` ) — aka samo daga `https://skills.sh/api/search`. Ba a buƙatar takarda; abun ciki SKILL.md da aka ja daga GitHub danye.

"Mai bada sabis" guda ɗaya ne ke sarrafa wanda ke shigar da dashboard ɗin daga (`src/lib/skills/providerSettings.ts`). Canja shi a ƙasa** Saituna → Ƙwaƙwalwar Ƙwaƙwalwa & Ƙwarewa** . Tsohuwar: `skillsmp`.

### Ƙwarewar Ƙwarewa

Ƙwarewa ana amfani da `name@version` a cikin rajistar ƙwaƙwalwar ajiya (`src/lib/skills/registry.ts`). Dole ne sigar ta zama semver (`^\d+\.\d+\.\d+$`). `resolveVersion()` yana fahimtar `^`, `~`, `>`, `>=`, `<`, `<=`, `==`, da madaidaicin takurawa.

### Yanayin fasaha

Kowace fasaha tana da yanayin runtime wanda ke sarrafa lokacin da aka yi masa allura:

| Yanayin | Hali                                                                                         |
| ------- | -------------------------------------------------------------------------------------------- |
| `on`    | Koyaushe allura azaman ma'anar kayan aiki                                                    |
| `off`   | Ba a taɓa yin allura, ba za a taɓa aiwatar da shi ba                                         |
| `auto`  | An yi nasara akan buƙatun mai shigowa; allura kawai idan maki ≥ `AUTO_MIN_SCORE` (default 3) |

`auto` shine tsoho don ƙwarewar shigar kasuwa. `enabled=true` da `mode="off"` tare suna nufin "mai rijista amma mara aiki" — mai jujjuya `enabled` ta hanyar ginshiƙi na gado kuma yana cin karo da `mode` don haka tsofaffin hanyoyin code sun kasance daidai (`src/app/api/skills/[id]/route.ts`).

Ana yin alluran fasaha ne kawai cikin buƙatun da OmniRoute ke gudanar da ba yawo, don haka buƙatu tare da `"stream": true` yawanci ba ta samun komai, komai yanayin. Dubi [Yawo da Madaidaicin Kayan aikin Mallakar Sabar](#streaming-and-the-server-owned-tool-loop).

### Matsayi (kisa)

Ana bin diddigin kisa na fasaha a cikin tebur `skill_executions` tare da matsayi masu zuwa (`src/lib/skills/types.ts`):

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

`SkillRegistry` guda ɗaya ce tare da cache TTL na daƙiƙa 60 (`registry.ts:14`). `loadFromDatabase()` yana da ƙarfi kuma yana cire kiran lokaci ɗaya ta hanyar `pendingLoad`. Duk wani rubutu (`register`/`unregister`/`unregisterById`) yana lalata cache. Nemo iri ta hanyar `getSkillVersions(name)` da `resolveVersion(name, constraint)`.

### Allurar Mai Bada Sanin Kai

`injectSkills()` a cikin `src/lib/skills/injection.ts` shine wurin shigarwa wanda ke juya ƙwarewar rijista zuwa takamaiman ma'anar kayan aiki mai bayarwa:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

An sanya sunan kayan aiki azaman `name@version` don haka mai sarrafa zai iya ɗaukar sigar da ta dace lokacin da ƙirar ta kira shi baya.

### AUTO Bugawa

Lokacin da `mode="auto"`, kowane ɗan takara yana samun maki daidai da yanayin buƙatar (`scoreAutoSkill()` a cikin `injection.ts`):

| Sigina                                                            | maki          |
| ----------------------------------------------------------------- | ------------- |
| Sunan gwaninta yana bayyana a zahiri a cikin mahallin             | +6            |
| Kowane alamar suna yayi daidai da alamar mahallin                 | +2            |
| Kowane saƙon alamar ya dace da mahallin mahallin                  | +3            |
| Kowane alamar bayanin ya dace da mahallin                         | +1            |
| Dalilin bango ya dace da alamar suna                              | + 2 per token |
| Dalilin bango ya dace da tag                                      | + 2 per token |
| Alamar mai ba da alama a cikin alamun ta dace da mai bada buƙatun | +2 / −2       |

Manyan fasahar `AUTO_MAX_SKILLS = 5` da `score >= AUTO_MIN_SCORE = 3` ana yi musu allura. An karya alaƙa ta hanyar `installCount` (desc), sannan sunan haruffa (`injection.ts:225-235`).

### Tsangwamar Kiran Kayan aiki

`handleToolCallExecution()` a cikin `src/lib/skills/interception.ts` ana kiran mai sarrafa taɗi bayan mai sama ya dawo da martanin kiran kayan aiki:

1. `extractToolCalls()` karanta takamaiman siffofi na mai bayarwa (OpenAI `tool_calls` / Amsoshi `function_call`, Anthropic `tool_use`, Gemini `functionCalls`).
2. Laƙabin kayan aikin da aka gina (misali `omniroute_web_search` → `web_search`) an fara warware su. Gina-hannun ma'aikata suna gudanar da layi.
3. Wani abu kuma yana tafiya ta hanyar `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })`.
4. Sakamako an karkasa su cikin martani: tsararrun `tool_results` akan Kammala Taɗi, abubuwan `function_call_output` akan Amsoshi API, da madaidaitan mataimakan mataimaka a saƙon Anthropic, saboda Anthropic yana karɓar tubalan `tool_result` a cikin saƙonnin mai amfani kawai. Banda shi ne `omniroute_web_search`, wanda ya zama `server_tool_use` + `web_search_tool_result` biyu.

`customSkillExecutionEnabled` a cikin mahallin aiwatarwa za a iya saita shi zuwa `false` don ba da damar tsangwama da aka gina a ciki kawai (amfani da hanyoyin buƙatun da ke kashe ma'aikatan da aka ayyana a sarari).

### Yawo da Madaidaicin Kayan aikin Mallakar Sabar

Ƙwarewa da ginannun kayan aikin ƙwaƙwalwar ajiya ana allurar su ne kawai cikin buƙatun da OmniRoute ke gudanar da ayyukan da ba sa yawo (`open-sse/handlers/chatCore/memorySkillsInjection.ts`). OmniRoute yana katse kiran kayan aiki akan hanyar da ba ta gudana ba, kuma abokin ciniki mai gudana yana gudanar da kayan aikin da kansa, don haka buƙatu tare da `"stream": true` ba ya samun kayan aikin allura kuma ba a taɓa ba shi kayan aikin da bai bayyana ba. Banda shi ne mai gudana Martanin API abokin ciniki, ko abokin ciniki Claude da aka kai ga Cursor, wanda ke bayyana kayan aikin `web_search` OmniRoute ya maye gurbinsa da nasa koma baya: OmniRoute yana gudanar da buƙatun ba yawo kuma ya sake mayar da amsa ta ƙarshe azaman SSE (`open-sse/handlers/chatCore.ts`), don haka yana bin ƙa'idodin da ba sa yawo a ƙasa. Wakilin yawo wanda ke buƙatar ƙwarewa ko ƙwaƙwalwar ajiya na iya kiran su akan MCP maimakon, tare da kayan aikin `omniroute_skills_*` (duba [kayan aikin MCP](#mcp-tools) ) da kayan aikin `omniroute_memory_*`.

A kan buƙatun da ba na yawo ba, abin da ke faruwa bayan ƙirar ƙirar ta kira fasahar allurar ya dogara da tutar fasalin `SERVER_OWNED_TOOL_LOOP_ENABLED` ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ), wanda ke kashe ta tsohuwa:

- **A kashe tuta (default).** OmniRoute yana gudanar da fasaha kuma yana ƙara sakamako ga amsawa, kamar yadda aka bayyana a cikin [Tool Call Interception](#tool-call-interception), amma ba ya sake kiran samfurin, don haka samfurin bai taba ganin sakamakon ba. Akan Kammala Taɗi har yanzu amsa tana ƙarewa tare da kiran kayan aikin samfurin (`finish_reason: "tool_calls"`) kuma yana ɗaukar fitarwa a cikin `tool_results`. Don ci gaba, abokin ciniki dole ne ya aika da sakamakon baya da kansa.
- **A kunna tuta.** Don Ƙarshen Taɗi (`/v1/chat/completions`) da saƙonnin Anthropic (`/v1/messages`), OmniRoute yana aika sakamakon fasaha baya ga ƙirar kuma ya dawo da amsar samfurin ta gaba (`src/lib/skills/serverOwnedToolLoop.ts`). Yana yin aƙalla kiran biyowa 3 (`MAX_FOLLOW_UPS`) a cikin kasafin kuɗi na daƙiƙa 120 (`LOOP_BUDGET_MS`). Madauki yana tsayawa da wuri, kuma martani yana ɗaukar sakamakon fasaha da aka tattara zuwa yanzu, lokacin da samfurin kuma ya kira kayan aiki da abokin ciniki ya bayyana, lokacin da kayan aikin ya kai iyakar girmansa, ko lokacin ƙidayar ƙidayar ko lokacin kasafin kuɗi ya ƙare.

Madauki yana gudana don waɗannan APIs biyu kawai. Ba ya taɓa gudana don buƙatun yawo ko don Amsoshin API (`/v1/responses`), duk abin da tuta ta faɗi (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`). Ana bin sawun sa akan buƙatun yawo a cikin [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478).

---

## Docker Sandbox

Hanyoyin lambar da ba na ginannen tsarin ba (`eval_code`, `execute_command`) suna gudana a cikin Docker ta hanyar `SandboxRunner` (`src/lib/skills/sandbox.ts`). Ana ƙaddamar da kowane container da:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (idan readOnly=true)
```

Tsoffin ƙimomi (`SandboxRunner.DEFAULT_CONFIG`):

| Filin            | Tsohuwar ƙima   | Bayani                                                      |
| ---------------- | --------------- | ----------------------------------------------------------- |
| `cpuLimit`       | 100 (= 0.1 CPU) | Ana raba shi da 1000 kafin a miƙa shi zuwa `--cpus`         |
| `memoryLimit`    | 256 MB          | Ƙayyadadden iyaka                                           |
| `timeout`        | 30000 ms        | Kashewa a hankali ta `SIGTERM` + `docker kill`              |
| `networkEnabled` | `false`         | Yana zama `--network none`                                  |
| `readOnly`       | `true`          | Root FS na karantawa kawai; `/tmp` da `/workspace` tmpfs ne |

An samar da `SandboxRunner.kill(id)` da `killAll()` don kashewa; ana bibiyar container masu gudana a cikin `runningContainers: Map<string, ChildProcess>`.

### Masu Sauyin Muhallin Sandbox

Ana saita su ta hanyar `process.env` a cikin `src/lib/skills/builtins.ts`:

| Mai Sauyin Muhalli                | Tsohuwar ƙima    | Manufa                                                                       |
| --------------------------------- | ---------------- | ---------------------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB) | Iyakar girman `file_read` da `file_write`                                    |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`         | Iyakar girman jikin amsar `http_request`                                     |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`         | Iyakar stdout/stderr da ake mayarwa ga mai kira                              |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`          | Tsohon lokacin ƙarewa na umarnin sandbox; iyakarsa 60 s                      |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`          | Babban ƙofar fita. Saita `1` ko `true` don ba da izinin shiga na kowane kira |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (duba ƙasa)      | Jerin hotunan Docker da aka amince da su, wanda waƙafi ya raba               |

Tsoffin hotunan da aka amince da su: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`. Duk wani ƙari ta hanyar `SKILLS_ALLOWED_SANDBOX_IMAGES` ana haɗa shi da tsoffin hotunan; `normalizeImage()` yana ƙin hotunan da ba a sani ba.

> Lura: babu wani mai sauyin muhalli na daban mai suna `SKILLS_EXECUTION_TIMEOUT_MS`. An kafa lokacin ƙarewar mai sarrafawa da ba na sandbox ba kai tsaye zuwa 30 s a cikin `SkillExecutor` (`executor.ts:13`), amma ana iya sauya shi yayin aiki ta hanyar `skillExecutor.setTimeout(ms)`.

### Keɓance Wurin Aiki

`file_read` da `file_write` suna fassara kowane hanya dangane da wurin aiki na musamman ga kowane maɓallin API a `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/`. Ana ƙin ketare hanya (`..`) da sassan da aka haramta (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) kafin kowane aikin I/O na faifai.

### Ƙarfafa Tsaron HTTP

`http_request` (`builtins.ts:257`):

- Jerin hanyoyin da aka amince da su: `GET, HEAD, POST, PUT, PATCH, DELETE`
- Kanun fita da aka toshe: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- An kashe karkatarwa (`allowRedirect: false`)
- Ana bi da shi ta hanyar `safeOutboundFetch` tare da `guard: "public-only"` (an toshe kewayon adireshin sirri/loopback)
- Ana datse amsa a `SKILLS_MAX_HTTP_RESPONSE_BYTES`; abokin ciniki yana ganin `truncated: true`

---

## Ma'ajiya

Schema ɗin yana cikin migrations guda biyu:

- `src/lib/db/migrations/016_create_skills.sql` — teburorin asali na `skills` da `skill_executions`, tare da indexes a kan `(api_key_id, name)` da `(skill_id, status, created_at)`.
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — yana ƙara `mode`, `source_provider`, `tags` (JSON), `install_count` zuwa `skills`.

An ƙayyade `skill_executions.status` a matakin database: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`.

---

## REST API

Duk wuraren ƙarewa suna rayuwa ƙarƙashin `src/app/api/skills/`. Maƙasudin ƙarshen gudanarwa (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`) na buƙata** sarrafa kansa** via `requireManagementAuth()`. Gudun marketplace/install suna amfani da `isAuthenticated()` mai sauƙi (zama ko maɓallin API ).

| Ƙarshen Ƙarshe | Hanya | Manufar |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | Lissafin basirar rajista. Yana goyan bayan `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, pagination |
| `/api/skills/[id]` | PUT | Sabunta `enabled` ko `mode` |
| `/api/skills/[id]` | DELETE | Cire rajista ta id |
| `/api/skills/install` | POST | Shigar da fasaha ta al'ada (ƙirƙirar lambar mai sarrafa + ) |
| `/api/skills/marketplace` | GET | Bincika kundin SkillsMP (yana mayar da sanannen abubuwan da ba a so ba lokacin da `q` ba shi da komai) |
| `/api/skills/marketplace/install` | POST | Shigar da fasaha SkillsMP (yana buƙatar mai bada aiki = `skillsmp`) |
| `/api/skills/skillssh` | GET | Bincika kundin kundin skills.sh (`?q=&limit=`, wanda aka caje a 100) |
| `/api/skills/skillssh/install` | POST | Shigar da fasaha skills.sh (yana buƙatar mai bada aiki = `skillssh`) |
| `/api/skills/executions` | GET | Paginated tarihin kisa (`?apiKeyId=`) |
| `/api/skills/executions` | POST | Yi aikin ad-hoc mai rijista |

Ƙarshen `POST /api/skills/executions` yana dawo da HTTP `503` tare da `{ error: "Skills execution is disabled..." }` lokacin `settings.skillsEnabled === false` (`executor.ts:42-45`). Masu aiki za su iya jujjuya babban canji daga** Saitunan → AI** .

### Misali: shigar da fasaha na al'ada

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

Zaren `handlerCode` a** duba sunan mai sarrafa** — ba za a iya aiwatar da code ba. Mai aiwatar da taswirar ta ta hanyar `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`). Kasuwar shigar da `SKILL.md` rubutu a cikin wannan filin maimakon: lokacin da samfurin ya kira irin wannan kayan aiki, OmniRoute yana mayar da wannan rubutun a matsayin sakamakon kayan aiki, har zuwa haruffa 32,000 kuma tare da sanarwa lokacin da aka yanke shi. Tushen da aka ba mai amfani na sabani ba a ɓata ba, kuma babu wata lamba daga kasuwa da aka aiwatar.

---

## Kayan Aikin MCP

Kayan aikin MCP guda huɗu suna naɗe fuskar skills (`open-sse/mcp-server/tools/skillTools.ts`). Ana yi musu rajista ta atomatik lokacin da MCP server ya fara aiki.

| Kayan aiki                    | Bayani                                                             |
| ----------------------------- | ------------------------------------------------------------------ |
| `omniroute_skills_list`       | Jera skills, tare da matata na zaɓi: `apiKeyId`, `name`, `enabled` |
| `omniroute_skills_enable`     | Kunna/kashe skill ta amfani da `skillId`                           |
| `omniroute_skills_execute`    | Gudanar da skill tare da bayanan shigarwa                          |
| `omniroute_skills_executions` | Tarihin aiwatarwa na kwanan nan (tsoho 50, mafi yawa 100)          |

Duba [MCP-SERVER.md](./MCP-SERVER.md) don saitin sufuri da rabon izini.

---

## Ƙara Sabuwar Ƙwarewar Gina

1. **Ƙayyade mai kulawa** in `src/lib/skills/builtins.ts`. Sa hannu: `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **Hanyar lambar Sandbox?** Kira `sandboxRunner.run(image, command, env, sandboxConfig({...}))`. Yi amfani da `normalizeImage()` akan lissafin izini.
3. **Hanyar tsarin fayil?** Koyaushe ku wuce ta `resolveWorkspacePath(input, context)` kafin ku taɓa faifai.
4. **Kiran hanyar sadarwa?** Yi amfani da `safeOutboundFetch` tare da `guard: "public-only"`; tsaftace masu kai ta hanyar `sanitizeHeaders()`.
5. **Yi rijista** ta hanyar shigar da `builtinSkills`.
6. **Laƙabin kayan aikin waya da aka gina a ciki** (na zaɓi) a cikin `BUILTIN_TOOL_ALIASES` (`interception.ts:23`) idan samfurin sama ya fitar da wani suna daban.
7. **Gwaji** in `src/lib/skills/__tests__/` (Vitest).

---

## Ƙara Custom Skill (Wanda Ba Built-in Ba)

1. Yi wa handler rajista lokacin fara process:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. Saka skill ta hanyar `POST /api/skills/install` (dole filin `handlerCode` ya yi daidai da sunan handler da aka yi wa rajista).
3. Sauya `mode` zuwa `on` ko `auto` ta hanyar `PUT /api/skills/[id]`.

---

## Shawarwarin Aiki

- **Babban maɓalli:** `settings.skillsEnabled = false` yana hana duk wani aiwatarwa kuma yana mayar da HTTP `503` a `/api/skills/executions`. Registry yana ci gaba da lodawa.
- **Takaita fitar hanyar sadarwa:** bar `SKILLS_SANDBOX_NETWORK_ENABLED` ba tare da saita shi ba (tsoho) don sandboxing da aka ware gaba ɗaya daga hanyar sadarwa. `networkEnabled: true` na kowane kira har yanzu yana buƙatar babbar ƙofar izini.
- **Ba da izini ga takamaiman images:** saita `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"` don faɗaɗa allowlist.
- **Binciken aiwatarwa:** `/dashboard/skills/executions` da `omniroute_skills_executions` dukansu suna yin query ga `skill_executions`. Ayyukan da suka yi nasara sun haɗa da `durationMs`; waɗanda suka gaza sun haɗa da `errorMessage`.
- **Soke ingancin cache:** kira `skillRegistry.invalidateCache()` bayan gyare-gyaren DB na hannu; in ba haka ba, jira 60 s.
- **Workspace marar suna:** idan `apiKeyId` babu komai, duk kira suna yin hash zuwa workspace ɗin `"anonymous"` iri ɗaya — lambar da ta kula da rabawa ya kamata koyaushe ta tura maɓalli na gaske.

---

## Zagayowar Rayuwa (v3.8.16 +)

`SkillExecutor` (`src/lib/skills/executor.ts`) shine a** singleton** wanda ke gudanar da duk wani kira na fasaha. Fahimtar tsarin rayuwar sa yana da mahimmanci don ɓata lokacin ƙarewa, sake gwadawa, da yanayin aiwatarwa.

### Zagayowar Rayuwa ta Mataki 5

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

### Tsohuwar Kanfigareshan

| Saita     | Tsohuwar      | Mai daidaitawa ta hanyar       |
| --------- | ------------- | ------------------------------ |
| `timeout` | `30000` (30s) | `skillExecutor.setTimeout(ms)` |

> **Muhimmanci** : Mai zartarwa shine — guda ɗaya wanda ke kiran `setTimeout()` yana shafar duk kiraye-kirayen da ke gaba a duniya. A halin yanzu ba a goyan bayan ƙarewar gwaninta; idan kuna buƙatar lokuta daban-daban akan kowane fasaha, ƙaddamar da matakai daban-daban ko cokali mai zartarwa.

### Matsayin Darajoji

Daga `src/lib/skills/types.ts`:

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **Lura** : An ayyana matsayin `TIMEOUT` a cikin lissafin amma yana** a zahiri ba a rubuta zuwa ga DB ba** ta mai aiwatarwa na yanzu aiwatar da — lokacin fita waje kamar `ERROR` tare da saƙon `"Skill execution timed out"`. An keɓance ƙididdigar matsayi don amfani na gaba.

### Binciken Kisa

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

### Sake gwada Hali

Mai zartarwa baya gwadawa. Hanyar `execute()` ta yin ƙoƙari guda ɗaya. `maxRetries` har yanzu filin fasaha ne (`SkillConfigSchema` a `src/lib/skills/schemas.ts`, tsoho `3`), amma mai zartarwa baya karanta shi.

A yanzu, dole ne a aiwatar da sakewa a cikin mai sarrafa gwanin kanta. Ƙwarewar ginannun an yi rajista akan mai zartarwa (misali `registerBuiltinSkills(executor)`); Duk mai kula da ka yi rajista zai iya naɗa madaidaicin sake gwadawa:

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

## Cikakken Bayani kan SkillMode

Enum ɗin `SkillMode` (`src/lib/skills/types.ts`) yana sarrafa **lokaci da yadda** ake kiran skills:

```ts
enum SkillMode {
  AUTO = "auto", // LLM ne ke yanke shawarar lokacin kiran skill
  MANUAL = "manual", // Ana kira ne kawai ta bayyananniyar buƙatar mai amfani
  HYBRID = "hybrid", // Tantancewar AUTO + damar sauya zaɓi da hannu
}
```

> **Lura**: Codebase ɗin yana ayyana `SkillMode` (AUTO/MANUAL/HYBRID), yayin da filin `Skill.mode` yake amfani da wani tsari na daban (`"on" | "off" | "auto"`). Suna da alaƙa amma ba abu ɗaya ba ne — `SkillMode` na manufar executor ne, `Skill.mode` kuma na kunna ko kashe kowane skill ne.

### Lokacin Amfani da Kowane Mode

| Mode     | Halayyar LLM                                                                                | Yanayin amfani                                               |
| -------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| `AUTO`   | LLM na iya kiran skill idan ya ga ya zama dole                                              | Skills na amfanin gama-gari (karanta fayiloli, buƙatun HTTP) |
| `MANUAL` | LLM ba zai iya kiran skill ba; bayyanannen kiran API na `executeSkill` ne kawai ke kiran sa | Ayyuka masu muhimmanci (rubutawa cikin database, biyan kuɗi) |
| `HYBRID` | LLM na iya ba da shawarar skill; dole mai amfani ya tabbatar                                | Skills masu illa ga tsarin amma waɗanda ba su da haɗari      |

### Tantancewar AUTO

Lokacin da mode na `AUTO` yake aiki, ana bai wa kowane skill da ake iya zaɓa maki gwargwadon yanayin buƙatar
ta hanyar `scoreAutoSkill()` a cikin `src/lib/skills/injection.ts` — tsari ne na tara
maki na lamba cikakkiya (dacewar sunan skill, kamanceceniyar token na suna/tag/bayani,
alamu daga dalilin bango, kari/ragin maki na alamar provider). Skills
`AUTO_MAX_SKILLS = 5` mafiya maki waɗanda suke da `score >= AUTO_MIN_SCORE = 3` ne ake saka su a matsayin
kayan aikin da za a iya kira, kuma idan maki sun yi kunnen doki ana warwarewa da `installCount` sannan suna. Duba cikakken jadawalin maki
a [**Ƙirƙirar Schema na Kayan Aiki → Tantancewar AUTO**](#auto-scoring) da ya gabata a wannan
takarda; babu ma'aunin float irin na `0.6`, kuma babu tantancewa a `registry.ts`.

---

## Katalogi na Ƙwarewa da aka Gina

OmniRoute jiragen ruwa tare da ƙwararrun ƙwararrun ginanniyar fasaha (`src/lib/skills/builtins.ts`). Mafi yawanci:

### Sauran Gina-in Rukunin

| Kashi     | Ƙwarewa                                   | Yanayin |
| --------- | ----------------------------------------- | ------- |
| File I/O  | `file_read`, `file_write`                 | AUTO    |
| HTTP      | `http_request`                            | AUTO    |
| Bincika   | `web_search`                              | AUTO    |
| Code Exec | `eval_code` (sandboxed JavaScript/Python) | HYBRID  |
| Tsari     | `execute_command` (kisa CLI sandboxed)    | MANUAL  |

### Ƙara Ƙwararrun Ƙwararru

Duba [Plugin SDK & Skills Haɗin kai](./PLUGIN_SDK.md) don yadda ake ƙara fasaha ta al'ada ta tsarin plugin.

---

## Duba Kuma

- [MCP-SERVER.md](./MCP-SERVER.md) — rajistar kayan aikin MCP da hanyoyin sufuri
- [A2A-SERVER.md](./A2A-SERVER.md) — zagayowar rayuwar aikin A2A da tura ƙwarewa
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — gabatarwa ga masu amfani
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — bututun sarrafa buƙata da taswirar sassa
- Tushe: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- Gwaje-gwaje: `src/lib/skills/__tests__/integration.test.ts`

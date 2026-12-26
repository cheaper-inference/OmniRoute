# Skills Framework (Malti)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **Sors tal-verità:** `src/lib/skills/` u `src/app/api/skills/`

OmniRoute jesponi qafas ta' Ħiliet estensibbli li jippermetti lill-mudelli tal-lingwa (u lill-operaturi) jikkomponu kapaċitajiet li jistgħu jerġgħu jintużaw — minn qari tas-sistema tal-fajls u talbiet HTTP għal eżekuzzjoni ta' kodiċi sandboxed u ħiliet tas-suq ikkurati.

Ħila hija unità ta' xogħol verġjonata u definita mill-iskema. OmniRoute jista' jinjetta ħiliet bħala definizzjonijiet ta' għodda f'talbiet 'il barra, jinterċetta sejħiet ta' għodda li jkunu ġejjin lura mill-mudell, iħaddem il-handler li jqabbel, u, fuq talbiet mhux streaming bil-linja tal-għodda li hija proprjetà tas-server mixgħula, tgħaddi r-riżultat lura lill-mudell sabiex il-konverżazzjoni tkun tista' tkompli (ara [Streaming u l-Loop tal-Għodda ta' Server-Owned](#streaming-and-the-server-owned-tool-loop) ). Il-mudell qatt ma jara l-implimentazzjoni — biss l-interface tal-għodda.

---

## Ħiliet tal-Aġent vs Ħiliet Omni

OmniRoute għandha żewġ sistemi ta’ ħiliet distinti iżda komplementari:

| Dimensjoni       | **Ħiliet Omni** (dan id-dokument)                                       | **Ħiliet ta' Aġent**                                                                        |
| :--------------- | :---------------------------------------------------------------------- | :------------------------------------------------------------------------------------------ |
| Għan             | LLM għodda injezzjoni + sandboxed eżekuzzjoni                           | SKILL.md katalgu biex aġenti esterni jiskopru u jikkunsmaw                                  |
| Sors tal-verità  | `src/lib/skills/` + marketplace                                         | `src/lib/agentSkills/` + `skills/` direttorju                                               |
| Modalità runtime | Injettat f'talbiet barra, esegwiti fuq avvenimenti ta 'sejħa ta' għodda | Katalgu ta' markdown statiku + REST/MCP/A2A endpoints ta' skoperta                          |
| Min jużaha       | OmniRoute innifsu (combo routing, sejħiet LLM deħlin)                   | Aġenti esterni, klijenti MCP, orkestraturi A2A                                              |
| Għadd            | Varjabbli (immexxi mis-suq)                                             | 45 entrata fil-katalgu (23 API + 21 CLI + 1 konfigurazzjoni)                                |
| Format           | `SkillDefinition` bl-għodda schema + handler                            | `SKILL.md` frontmatter + markdown body                                                      |
| Skoperta         | `/api/skills/*` REST + `omniroute_skills_*` MCP tools                   | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP tools + A2A `list-capabilities` |

**Ħiliet Omni** huma l-magna tal-eżekuzzjoni — dawn jiddefinixxu x'jista 'jagħmel_ OmniRoute meta LLM jinvoka għodda.

**Ħiliet ta' Aġent** huma l-katalgu tad-dokumentazzjoni — li jispjegaw lill-aġenti esterni _kif tuża_ OmniRouteAPI REST CLI, b'fajls SKILL.md strutturati li jistgħu jiġu mitmugħa direttament fil-prompts tal-aġent.

Għall-katalgu tal-Ħiliet tal-Aġenti, ġeneratur, għodod MCP, u ħila A2A, ara [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## Kunċetti

### Sorsi tal-Ħiliet

Tliet sorsi ta’ ħiliet jeżistu flimkien fl-istess reġistru:

1. **Ħiliet inkorporati** (`src/lib/skills/builtins.ts`) — shipped with OmniRoute. Ikopri l-każijiet komuni:
   - `file_read`, `file_write` — per-API-key sandbox workspace taħt `<DATA_DIR>/skills/workspaces/<hashed-key>/`
   - `http_request` — barra HTTP permezz `safeOutboundFetch` ma `guard: "public-only"`
   - `web_search` — pluggable search provider with caching (`executeWebSearch`)
   - `eval_code` — Docker-sandboxed `node` jew eżekuzzjoni `python`
   - `execute_command` — Docker-sandboxed shell command
2. **SkillsMP** (is-Suq OmniRoute ) — miġbur minn `https://skillsmp.com/api/v1/skills/search`. Jeħtieġ `skillsmpApiKey` -Settings.
3. **SkillsSH** (`skills.sh` community catalog ) — miġbur minn `https://skills.sh/api/search`. Ebda awtorizzazzjoni meħtieġa; SKILL.md kontenut miġbud minn GitHub mhux maħdum.

"Fornitur attiv" wieħed jikkontrolla minn liema katalogu jinstalla d-dashboard (`src/lib/skills/providerSettings.ts`). Aqlebha taħt** Settings → Memorja u Ħiliet** . Default: `skillsmp`.

### Identità tal-Ħiliet

Il-ħiliet huma mmarkati minn `name@version` fir-reġistru fil-memorja (`src/lib/skills/registry.ts`). Il-verżjoni trid tkun semver (`^\d+\.\d+\.\d+$`). `resolveVersion()` jifhem `^`, `~`, `>`, `>=`, `<`, `<=`, `==`, u restrizzjonijiet ta 'taqbila eżatta.

### Modalità Ħiliet

Kull ħila għandha modalità runtime li tikkontrolla meta tiġi injettata:

| Modalità | Imġieba                                                                               |
| -------- | ------------------------------------------------------------------------------------- |
| `on`     | Dejjem injettat bħala definizzjoni ta 'għodda                                         |
| `off`    | Qatt injettat, qatt eżekutibbli                                                       |
| `auto`   | Scored kontra t-talba deħlin; injettat biss jekk score ≥ `AUTO_MIN_SCORE` (default 3) |

`auto` huwa d-default għall-ħiliet installati fis-suq. `enabled=true` u `mode="off"` flimkien ifissru "reġistrat iżda inattiv" — toggling `enabled` permezz tal-kolonna tal-legat tgħolli wkoll `mode` sabiex codepaths anzjani jibqgħu konsistenti (`src/app/api/skills/[id]/route.ts`).

Il-ħiliet huma injettati biss f'talbiet li OmniRoute jaħdem mhux streaming, għalhekk talba `"stream": true` normalment ma tieħu xejn, tkun xi tkun il-mod. Ara [Streaming u l-Loop tal-Għodda ta' Server-Owned](#streaming-and-the-server-owned-tool-loop).

### Status (eżekuzzjonijiet)

L-eżekuzzjonijiet tal-ħiliet huma ssorveljati fit-tabella `skill_executions` bl-istatus li ġejjin (`src/lib/skills/types.ts`):

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### Cache tar-Reġistru

`SkillRegistry` huwa singleton b'cache TTL ta' 60 sekonda (`registry.ts:14`). `loadFromDatabase()` huwa idempotent u jiddeduppja sejħiet konkorrenti permezz `pendingLoad`. Kwalunkwe kitba (`register`/`unregister`/`unregisterById`) tinvalida l-cache. Fittex verżjonijiet permezz ta `getSkillVersions(name)` u `resolveVersion(name, constraint)`.

### Injezzjoni Konxja mill-Fornitur

`injectSkills()` `src/lib/skills/injection.ts` huwa l-punt tad-dħul li jibdel il-ħiliet irreġistrati f'definizzjonijiet ta' għodda speċifiċi għall-fornitur:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

L-isem tal-għodda huwa kodifikat bħala `name@version` sabiex il-handler jista 'jagħżel il-verżjoni t-tajba meta l-mudell isejjaħlu lura.

### AUTO Scoring

Meta `mode="auto"`, kull ħila kandidat tiġi skurjata kontra l-kuntest tat-talba (`scoreAutoSkill()` fi `injection.ts`):

| Sinjal                                                    | Punti          |
| --------------------------------------------------------- | -------------- |
| L-isem tal-ħiliet jidher verbatim fil-kuntest             | +6             |
| Kull token tal-isem jaqbel ma token tal-kuntest           | +2             |
| Kull substring tag jaqbel mal-kuntest                     | +3             |
| Kull token ta' deskrizzjoni jaqbel mal-kuntest            | +1             |
| Ir-raġuni ta' l-isfond taqbel ma' token ta' l-isem        | + 2 kull token |
| Ir-raġuni tal-isfond taqbel ma' tag                       | + 2 kull token |
| Ħjiel tal-fornitur fit-tags taqbel mal-fornitur tat-talba | +2 / −2        |

L-aqwa ħiliet `AUTO_MAX_SKILLS = 5` `score >= AUTO_MIN_SCORE = 3` huma injettati. Ir-rabtiet huma miksura minn `installCount` (desc), imbagħad isem alfabetiku (`injection.ts:225-235`).

### Għodda Sejħa Interċettazzjoni

`handleToolCallExecution()` `src/lib/skills/interception.ts` jiġi invokat mill-immaniġġjar taċ-chat wara li l-upstream jirritorna rispons ta' sejħa ta' għodda:

1. `extractToolCalls()` jaqra forom speċifiċi għall-fornitur (OpenAI `tool_calls` / Responses `function_call`, Anthropic `tool_use`, Gemini `functionCalls`).
2. Psewdonimi tal-għodda inkorporati (eż. `omniroute_web_search` → `web_search`) jiġu solvuti l-ewwel. Il-handlers inkorporati jimxu inline.
3. Xi ħaġa oħra rotot through `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })`.
4. Ir-riżultati jiġu mqabbda lura fir-rispons: firxa `tool_results` fuq Tlestimenti ta' Chat, oġġetti `function_call_output` fuq Rispons API, u blokki ta' test sempliċi ta' assistent fuq Messaġġi Anthropic, għaliex Anthropic jaċċetta blokki `tool_result` biss fil-messaġġi tal-utent. L-eċċezzjoni hija `omniroute_web_search`, li ssir par `server_tool_use` + `web_search_tool_result`.

`customSkillExecutionEnabled` fil-kuntest ta' eżekuzzjoni jista' jiġi ssettjat għal `false` biex jippermetti biss interċettazzjoni inkorporata (użati minn mogħdijiet ta' rikjesta li jiskonnettjaw b'mod espliċitu l-handlers definiti mill-utent).

### Streaming u l-Loop tal-Għodda ta' Server-Owned

Il-ħiliet u l-għodod tal-memorja inkorporati huma injettati biss f'talbiet li OmniRoute jaħdem mingħajr streaming (`open-sse/handlers/chatCore/memorySkillsInjection.ts`). OmniRoute jinterċetta għodda sejħiet biss fuq il-mogħdija mhux streaming, u klijent streaming imexxi l-għodod tiegħu nnifsu, għalhekk talba `"stream": true` ma tieħu l-ebda għodda injettata u qatt ma tingħata għodda li ma ddikjaratx. L-eċċezzjoni hija streaming Responses API client, jew Claude client routed to Cursor, li jiddikjara `web_search` tool OmniRoute replaces with its own fallback: OmniRoute runs that request non-streaming and replays the final answer as SSE (`open-sse/handlers/chatCore.ts`), so it follows the non-streaming rules below. Aġent tal-istrimjar li jeħtieġ ħiliet jew memorja jista 'jsejjaħhom fuq MCP minflok, bl-għodod `omniroute_skills_*` (ara [Għodda MCP](#mcp-tools) ) u l-għodod `omniroute_memory_*`.

Fuq talba mhux streaming, dak li jiġri wara li l-mudell isejjaħ ħila injettata jiddependi fuq il-bandiera tal-karatteristika `SERVER_OWNED_TOOL_LOOP_ENABLED` ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ), li hija mitfija awtomatikament:

- **Bandiera mitfija (default).** OmniRoute jmexxi l-ħila u jżid ir-riżultat mar-rispons, kif deskritt [f'Tool Call Interception](#tool-call-interception), iżda ma jerġax isejjaħ il-mudell, għalhekk il-mudell qatt ma jara r-riżultat. Fuq Chat Completions ir-rispons xorta jispiċċa bis-sejħa tal-għodda tal-mudell (`finish_reason: "tool_calls"`) u jġorr l-output `tool_results`. Biex ikompli, il-klijent irid jibgħat ir-riżultat lura huwa stess.
- **Bandiera mixgħula.** Għal Tlestija taċ-Chat (`/v1/chat/completions`) u Messaġġi Anthropic (`/v1/messages`), OmniRoute jibgħat ir-riżultati tal-ħiliet lura lill-mudell u jirritorna t-tweġiba li jmiss tal-mudell (`src/lib/skills/serverOwnedToolLoop.ts`). Jagħmel mhux aktar minn 3 sejħiet ta' segwitu (`MAX_FOLLOW_UPS`) f'baġit ta' 120 sekonda (`LOOP_BUDGET_MS`). Il-linja tieqaf kmieni, u r-rispons iġorr ir-riżultati tal-ħiliet miġbura s'issa, meta l-mudell isejjaħ ukoll għodda li l-klijent iddikjara, meta l-output tal-għodda jilħaq il-limitu tad-daqs tiegħu, jew meta l-għadd ta 'segwitu jew il-baġit tal-ħin jispiċċa.

Il-loop runs biss ghal dawk iz-zewg APIs. Hija qatt ma taħdem għal rikjesti streaming jew għar-Responses API (`/v1/responses`), tkun xi tkun il-bandiera tgħid (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`). It-tħaddim tiegħu fuq talbiet ta' streaming huwa ssorveljat [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478).

---

## Sandbox ta’ Docker

Il-mogħdijiet tal-kodiċi li mhumiex integrati (`eval_code`, `execute_command`) jitħaddmu ġewwa Docker permezz ta’ `SandboxRunner` (`src/lib/skills/sandbox.ts`). Kull container jitnieda b’dan li ġej:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (meta readOnly=true)
```

Valuri predefiniti (`SandboxRunner.DEFAULT_CONFIG`):

| Qasam            | Valur predefinit | Noti                                                          |
| ---------------- | ---------------- | ------------------------------------------------------------- |
| `cpuLimit`       | 100 (= 0.1 CPU)  | Jiġi diviż b’1000 qabel ma jgħaddi lil `--cpus`               |
| `memoryLimit`    | 256 MB           | Limitu assolut                                                |
| `timeout`        | 30000 ms         | Twaqqif gradwali permezz ta’ `SIGTERM` + `docker kill`        |
| `networkEnabled` | `false`          | Isir `--network none`                                         |
| `readOnly`       | `true`           | L-FS tal-għerq jinqara biss; `/tmp` u `/workspace` huma tmpfs |

`SandboxRunner.kill(id)` u `killAll()` huma esposti għall-għeluq; il-containers li jkunu qed jitħaddmu jiġu traċċati f’`runningContainers: Map<string, ChildProcess>`.

### Varjabbli tal-Ambjent tas-Sandbox

Ikkonfigurati permezz ta’ `process.env` f’`src/lib/skills/builtins.ts`:

| Varjabbli tal-Ambjent             | Valur Predefinit | Għan                                                                                               |
| --------------------------------- | ---------------- | -------------------------------------------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB) | Limitu għal `file_read` u `file_write`                                                             |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`         | Limitu għall-korp tar-rispons ta’ `http_request`                                                   |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`         | Limitu għal stdout/stderr mibgħut lura lil min sejjaħ                                              |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`          | Ħin massimu predefinit għal kmandi fis-sandbox; limitat għal 60 s                                  |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`          | Kontroll ewlieni għall-ħruġ. Issettja `1` jew `true` biex tippermetti attivazzjoni għal kull sejħa |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (ara hawn taħt)  | Lista separata b’virgoli ta’ immaġnijiet Docker permessi                                           |

L-immaġnijiet permessi b’mod predefinit huma: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`. Kwalunkwe żieda permezz ta’ `SKILLS_ALLOWED_SANDBOX_IMAGES` tingħaqad mal-valuri predefiniti; immaġnijiet mhux magħrufa jiġu miċħuda minn `normalizeImage()`.

> Nota: ma hemm l-ebda varjabbli tal-ambjent separata `SKILLS_EXECUTION_TIMEOUT_MS`. Il-ħin massimu tal-handler barra mis-sandbox huwa ffissat fil-kodiċi għal 30 s f’`SkillExecutor` (`executor.ts:13`), iżda jista’ jinbidel waqt l-eżekuzzjoni permezz ta’ `skillExecutor.setTimeout(ms)`.

### Iżolament tal-Workspace

`file_read` u `file_write` jirriżolvu kull mogħdija relattivament għal workspace għal kull ċavetta tal-API f’`<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/`. Il-qsim tal-mogħdija (`..`) u s-segmenti pprojbiti (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) jiġu miċħuda qabel kwalunkwe I/O fuq id-diska.

### Tisħiħ tas-Sigurtà tal-HTTP

`http_request` (`builtins.ts:257`):

- Lista ta’ metodi permessi: `GET, HEAD, POST, PUT, PATCH, DELETE`
- Headers tal-ħruġ imblukkati: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- Direzzjonijiet mill-ġdid diżattivati (`allowRedirect: false`)
- Jgħaddi minn `safeOutboundFetch` b’`guard: "public-only"` (meded privati/loopback imblukkati)
- Ir-rispons jinqata’ f’`SKILLS_MAX_HTTP_RESPONSE_BYTES`; il-klijent jara `truncated: true`

---

## Ħażna

L-iskema tinsab f’żewġ migrazzjonijiet:

- `src/lib/db/migrations/016_create_skills.sql` — it-tabelli bażiċi `skills` u `skill_executions`, b’indiċijiet fuq `(api_key_id, name)` u `(skill_id, status, created_at)`.
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — iżżid `mode`, `source_provider`, `tags` (JSON), `install_count` ma’ `skills`.

`skill_executions.status` huwa ristrett fil-livell tad-database: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`.

---

## REST API

L-endpoints kollha jgħixu taħt `src/app/api/skills/`. L-endpoints tal-ġestjoni (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`) jeħtieġu** awtorizzazzjoni tal-ġestjoni** via `requireManagementAuth()`. Il-flussi marketplace/install jużaw l-eħfef `isAuthenticated()` (sessjoni jew ċavetta API ).

| Endpoint | Metodu | Għan |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | Elenka l-ħiliet reġistrati. Jappoġġja `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, pagination |
| `/api/skills/[id]` | PUT | Aġġorna `enabled` jew `mode` |
| `/api/skills/[id]` | DELETE | Neħħi r-reġistrazzjoni bl-id |
| `/api/skills/install` | POST | Installa ħila tad-dwana (kodiċi tal-handler + schema) |
| `/api/skills/marketplace` | GET | Fittex fil-katalgu ta' SkillsMP (jirritorna l-popolari default meta `q` ikun vojt) |
| `/api/skills/marketplace/install` | POST | Installa skill SkillsMP (jeħtieġ fornitur attiv = `skillsmp`) |
| `/api/skills/skillssh` | GET | Fittex fil-katalgu skills.sh (`?q=&limit=`, capped at 100) |
| `/api/skills/skillssh/install` | POST | Installa skill skills.sh (jeħtieġ fornitur attiv = `skillssh`) |
| `/api/skills/executions` | GET | Storja ta' eżekuzzjoni paġnata (`?apiKeyId=`) |
| `/api/skills/executions` | POST | Teżegwixxi ħila rreġistrata ad-hoc |

L-endpoint `POST /api/skills/executions` jirritorna HTTP `503` ma `{ error: "Skills execution is disabled..." }` meta `settings.skillsEnabled === false` (`executor.ts:42-45`). L-operaturi jistgħu aqleb il-master switch minn** Settings → AI** .

### Eżempju: installa ħila tad-dwana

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

Is-sekwenza `handlerCode` hija a** tfittxija tal-isem tal-handler** — mhux kodiċi eżekutibbli. L-eżekutur jimmappah permezz ta `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`). L-installazzjonijiet tas-suq jaħżnu t-test `SKILL.md` f'dan il-qasam minflok: meta l-mudell isejjaħ għodda bħal din, OmniRoute jirritorna dak it-test bħala riżultat tal-għodda, sa 32,000 karattru u b'avviż meta ġie maqtugħ. Sors arbitrarju fornut mill-utent mhuwiex eval'd, u l-ebda kodiċi minn suq ma jiġi esegwit.

---

## Għodod MCP

Erba' għodod MCP jinkapsulaw l-interfaċċa tal-ħiliet (`open-sse/mcp-server/tools/skillTools.ts`). Dawn jiġu rreġistrati awtomatikament meta jibda s-server MCP.

| Għodda                        | Deskrizzjoni                                                            |
| ----------------------------- | ----------------------------------------------------------------------- |
| `omniroute_skills_list`       | Elenka l-ħiliet, b'filtri fakultattivi: `apiKeyId`, `name`, `enabled`   |
| `omniroute_skills_enable`     | Attiva/iddiżattiva ħila permezz ta' `skillId`                           |
| `omniroute_skills_execute`    | Eżegwixxi ħila b'payload tal-input                                      |
| `omniroute_skills_executions` | Storja reċenti tal-eżekuzzjonijiet (50 awtomatikament, massimu ta' 100) |

Ara [MCP-SERVER.md](./MCP-SERVER.md) għall-konfigurazzjoni tat-trasport u l-assenjazzjonijiet tal-ambiti.

---

## Żieda ta 'Ħiliet Inkorporati Ġdid

1. **Iddefinixxi l-handler** `src/lib/skills/builtins.ts`. Firma: `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **Mogħdija tal-kodiċi Sandboxed?** Ċempel `sandboxRunner.run(image, command, env, sandboxConfig({...}))`. Uża `normalizeImage()` kontra l-lista ta' permessi.
3. **Mogħdija tas-sistema tal-fajls?** Dejjem tghaddi minn `resolveWorkspacePath(input, context)` qabel tmiss id-disk.
4. **Sejħa tan-netwerk?** Uża `safeOutboundFetch` ma `guard: "public-only"`; sanitize headers permezz `sanitizeHeaders()`.
5. **Irreġistra** billi żżid l-iskrizzjoni ma `builtinSkills`.
6. **Wire built-in psewdonimi għodda** (mhux obbligatorju) fi `BUILTIN_TOOL_ALIASES` (`interception.ts:23`) jekk il-mudell upstream jarmi isem differenti.
7. **Testijiet** in `src/lib/skills/__tests__/` (Vitest).

---

## Żieda ta' Ħila Personalizzata (Mhux Inkorporata)

1. Irreġistra l-handler waqt l-istartjar tal-proċess:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. Daħħal il-ħila permezz ta' `POST /api/skills/install` (il-kamp `handlerCode` irid jaqbel mal-isem tal-handler irreġistrat).
3. Issettja `mode` għal `on` jew `auto` permezz ta' `PUT /api/skills/[id]`.

---

## Suġġerimenti Operattivi

- **Swiċċ prinċipali:** `settings.skillsEnabled = false` jimblokka kull eżekuzzjoni u jirritorna HTTP `503` fuq `/api/skills/executions`. Ir-reġistru jkompli jitgħabba.
- **Illimita l-egress:** ħalli `SKILLS_SANDBOX_NETWORK_ENABLED` mhux issettjat (l-imġiba awtomatika) għal sandboxing kompletament iżolat min-network. `networkEnabled: true` għal sejħa individwali xorta jeħtieġ il-kontroll prinċipali.
- **Ippermetti immaġnijiet speċifiċi:** issettja `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"` biex testendi l-lista ta' dawk permessi.
- **Awditja l-eżekuzzjonijiet:** kemm `/dashboard/skills/executions` kif ukoll `omniroute_skills_executions` jagħmlu query fuq `skill_executions`. Eżekuzzjonijiet li jirnexxu jinkludu `durationMs`; dawk li jfallu jinkludu `errorMessage`.
- **Invalidazzjoni tal-cache:** sejjaħ `skillRegistry.invalidateCache()` wara bidliet manwali fid-DB; inkella stenna 60 s.
- **Workspace anonimu:** meta `apiKeyId` ikun vojt, is-sejħiet kollha jiġu hashjati lejn l-istess workspace `"anonymous"` — kodiċi konxju tal-kondiviżjoni għandu dejjem jgħaddi key reali.

---

## Ċiklu tal-Ħajja tal-Eżekuzzjoni (v3.8.16 +)

`SkillExecutor` (`src/lib/skills/executor.ts`) hija a** singleton** li tmexxi kull invokazzjoni tal-ħiliet. Il-fehim taċ-ċiklu tal-ħajja tiegħu huwa kritiku għad-debugging timeouts, tentattivi mill-ġdid, u stat ta 'eżekuzzjoni.

### Iċ-ċiklu tal-Ħajja f'5 Stadji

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

### Konfigurazzjoni Default

| L-issettjar | Default       | Konfigurabbli permezz          |
| ----------- | ------------- | ------------------------------ |
| `timeout`   | `30000` (30s) | `skillExecutor.setTimeout(ms)` |

> **Importanti** : L-eżekutur huwa singleton — li jsejjaħ `setTimeout()` jaffettwa l-invokazzjonijiet sussegwenti kollha globalment. Il-timeouts għal kull ħiliet mhumiex appoġġjati bħalissa; jekk għandek bżonn timeouts differenti għal kull ħila, ibgħat proċessi separati jew fork l-eżekutur.

### Valuri ta' Status

Minn `src/lib/skills/types.ts`:

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **Nota** : L-istatus `TIMEOUT` huwa definit fl-enum iżda huwa** fil-fatt mhux miktuba liz- DB** mill-eżekutur attwali implimentazzjoni — timeouts wiċċ bħala `ERROR` bil-messaġġ `"Skill execution timed out"`. L-enum tal-istatus huwa riżervat għal użu fil-futur.

### Spezzjoni ta' Eżekuzzjonijiet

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

### Erġa' pprova l-Imġieba

L-eżekutur ma jerġax jipprova. Il-metodu `execute()` taghha jaghmel tentattiv wiehed. `maxRetries` għadu qasam tal-konfigurazzjoni tal-ħiliet (`SkillConfigSchema` `src/lib/skills/schemas.ts`, default `3`), iżda l-eżekutur ma jaqrahx.

Għalissa, tentattivi mill-ġdid iridu jiġu implimentati ġewwa l-handler tal-ħiliet innifsu. Il-ħiliet inkorporati huma reġistrati kontra l-eżekutur (eż. `registerBuiltinSkills(executor)`); liema handler tirreġistra jista' jkebbeb il-linja mill-ġdid tiegħu stess:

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

## SkillMode fid-Dettall

L-enum `SkillMode` (`src/lib/skills/types.ts`) jikkontrolla **meta u kif** jiġu invokati l-ħiliet:

```ts
enum SkillMode {
  AUTO = "auto", // L-LLM jiddeċiedi meta jsejjaħ il-ħila
  MANUAL = "manual", // Tiġi invokata biss permezz ta' talba espliċita mill-utent
  HYBRID = "hybrid", // Punteġġ AUTO + override manwali
}
```

> **Nota**: Il-codebase jiddefinixxi `SkillMode` (AUTO/MANUAL/HYBRID), filwaqt li l-field `Skill.mode` juża struttura differenti (`"on" | "off" | "auto"`). Dawn huma relatati iżda mhumiex identiċi — `SkillMode` jintuża għall-politika tal-eżekutur, filwaqt li `Skill.mode` jintuża għall-attivazzjoni ta' kull ħila individwali.

### Meta Għandek Tuża Kull Modalità

| Modalità | Imġiba tal-LLM                                                                              | Każ ta' użu                                                   |
| -------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| `AUTO`   | L-LLM jista' jsejjaħ il-ħila meta jqisha meħtieġa                                           | Ħiliet għal skop ġenerali (qari ta' files, talbiet HTTP)      |
| `MANUAL` | L-LLM ma jistax isejjaħ il-ħila; tissejjaħ biss minn sejħa API espliċita lil `executeSkill` | Operazzjonijiet sensittivi (kitbiet fid-database, pagamenti)  |
| `HYBRID` | L-LLM jista' jissuġġerixxi l-ħila; l-utent irid jikkonferma                                 | Ħiliet li għandhom effetti sekondarji iżda mhumiex perikolużi |

### Punteġġ AUTO

Meta l-modalità `AUTO` tkun attiva, kull ħila kandidata tingħata punteġġ skont il-kuntest
tat-talba minn `scoreAutoSkill()` f'`src/lib/skills/injection.ts` — sistema addittiva
ta' punti sħaħ (tqabbil tal-isem tal-ħila, koinċidenza ta' tokens fl-isem/tag/deskrizzjoni,
indikazzjonijiet mir-raġuni tal-isfond, bonus/penali għall-indikazzjoni tal-provider). L-aqwa
`AUTO_MAX_SKILLS = 5` ħiliet b'`score >= AUTO_MIN_SCORE = 3` jiġu injettati bħala
għodod li jistgħu jissejħu, u l-paritajiet jinqasmu skont `installCount` u mbagħad l-isem. Ara t-tabella sħiħa tal-punti
f'[**Ġenerazzjoni tal-Iskema tal-Għodod → Punteġġ AUTO**](#auto-scoring) aktar kmieni f'dan
id-dokument; ma hemm l-ebda limitu deċimali bħal `0.6` u l-ebda punteġġ f'`registry.ts`.

---

## Katalogu tal-Ħiliet Mibni

OmniRoute vapuri b'sett ikkurat ta' ħiliet integrati (`src/lib/skills/builtins.ts`). L-aktar komuni:

### Kategoriji Oħra Inkorporati

| Kategorija  | Ħiliet                                                   | Modalità |
| ----------- | -------------------------------------------------------- | -------- |
| File I/O    | `file_read`, `file_write`                                | AUTO     |
| HTTP        | `http_request`                                           | AUTO     |
| Fittex      | `web_search`                                             | AUTO     |
| Kodiċi Exec | `eval_code` (sandboxed JavaScript/Python)                | HYBRID   |
| Sistema     | `execute_command` (eżekuzzjoni ta CLI b'kaxxa tar-ramel) | MANUAL   |

### Żieda ta 'Ħiliet Custom

Ara l- [Plugin SDK & Skills Integration](./PLUGIN_SDK.md) għal kif iżżid ħiliet personalizzati permezz tas-sistema tal-plugin.

---

## Ara Wkoll

- [MCP-SERVER.md](./MCP-SERVER.md) — ir-reġistrazzjoni tal-għodod MCP u t-trasporti
- [A2A-SERVER.md](./A2A-SERVER.md) — iċ-ċiklu tal-ħajja tal-kompiti A2A u d-dispaċċ tal-ħiliet
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — introduzzjoni għall-utenti
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — il-pipeline tat-talbiet u l-mappa tal-komponenti
- Sors: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- Testijiet: `src/lib/skills/__tests__/integration.test.ts`

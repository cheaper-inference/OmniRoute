# Skills Framework (Lietuvių)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **Tiesos šaltinis:** `src/lib/skills/` ir `src/app/api/skills/`

OmniRoute atskleidžia išplečiamą įgūdžių sistemą, leidžiančią kalbos modeliams (ir operatoriams) sudaryti daugkartinio naudojimo galimybes — nuo failų sistemos skaitymo ir HTTP užklausų iki kodo vykdymo smėlio dėžėje ir kuruojamų rinkos įgūdžių.

Įgūdis yra versijų, schemoje apibrėžtas darbo vienetas. OmniRoute gali įterpti įgūdžius kaip įrankio apibrėžimus į išeinančias užklausas, perimti įrankio iškvietimus, grįžtančius iš modelio, paleisti atitikimo tvarkyklę ir, esant ne srautinio perdavimo užklausoms, kai įjungta serveriui priklausančio įrankio ciklas, grąžinti rezultatą į modelį, kad būtų galima tęsti pokalbį (žr. [Srautas ir serveriui priklausantis įrankių ciklas](#streaming-and-the-server-owned-tool-loop) ). Modelis niekada nemato įgyvendinimo — tik įrankio sąsajos.

---

## Agento įgūdžiai vs Omni įgūdžiai

OmniRoute turi dvi skirtingas, bet viena kitą papildančias įgūdžių sistemas:

| Matmenys          | **Omni įgūdžiai** (šis dokumentas)                                         | **Agento įgūdžiai**                                                                            |
| :---------------- | :------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------- |
| Tikslas           | LLM įrankių injekcija + smėlio dėžės vykdymas                              | SKILL.md katalogas, skirtas išoriniams agentams atrasti ir vartoti                             |
| Tiesos šaltinis   | `src/lib/skills/` + prekyvietė                                             | `src/lib/agentSkills/` + `skills/` katalogas                                                   |
| Vykdymo laikas    | Įterpiama į siunčiamas užklausas, vykdoma pagal įrankio iškvietimo įvykius | Statinis žymėjimo katalogas + REST/MCP/A2A atradimo galutiniai taškai                          |
| Kas juo naudojasi | pats OmniRoute (kombinuotas maršrutas, įeinantys LLM skambučiai)           | Išoriniai agentai, MCP klientai, A2A orkestrantai                                              |
| Suskaičiuoti      | Kintamasis (priklauso nuo rinkos)                                          | 45 katalogo įrašai (23 API + 21 CLI + 1 config)                                                |
| Formatas          | `SkillDefinition` su įrankių schema + rankena                              | `SKILL.md` frontmatter + markdown korpusas                                                     |
| Atradimas         | `/api/skills/*` REST + `omniroute_skills_*` MCP įrankiai                   | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP įrankiai + A2A `list-capabilities` |

**Omni įgūdžiai** yra vykdymo variklis — jie apibrėžia, ką OmniRoute _gali daryti_, kai LLM iškviečia įrankį.

**Agento įgūdžiai** yra dokumentacijos katalogas — kurį jie paaiškina išoriniams agentams _kaip naudoti_ OmniRouteREST API ir CLI, su struktūriniais SKILL.md failais, kuriuos galima įvesti tiesiai į agento raginimus.

Agento įgūdžių katalogą, generatorių, MCP įrankius ir A2A įgūdžius rasite [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## Sąvokos

### Įgūdžių šaltiniai

Tame pačiame registre egzistuoja trys įgūdžių šaltiniai:

1. **Integruoti įgūdžiai** (`src/lib/skills/builtins.ts`) — pristatomas kartu su OmniRoute. Apsvarstykite dažniausiai pasitaikančius atvejus:
   - `file_read`, `file_write` — API rakto smėlio dėžės darbo sritis pagal `<DATA_DIR>/skills/workspaces/<hashed-key>/`
   - `http_request` — išeinantis HTTP per `safeOutboundFetch` su `guard: "public-only"`
   - `web_search` — prijungiamas paieškos teikėjas su talpyklos kaupimu (`executeWebSearch`)
   - `eval_code` — Docker smėlio dėžės `node` arba `python` vykdymas
   - `execute_command` — Docker-sandboxed apvalkalo komanda
2. **SkillsMP** ( OmniRoute Marketplace) — paimtas iš `https://skillsmp.com/api/v1/skills/search`. Nustatymuose reikia `skillsmpApiKey`.
3. **SkillsSH** (`skills.sh` bendruomenės katalogas ) — paimtas iš `https://skills.sh/api/search`. Nereikia patvirtinimo; SKILL.md turinys ištrauktas iš GitHub raw.

Vienas „aktyvus teikėjas“ valdo, iš kurio katalogo prietaisų skydelis įdiegiamas (`src/lib/skills/providerSettings.ts`). Perjunkite jį žemiau** Nustatymai → Atmintis ir įgūdžiai** . Numatytasis: `skillsmp`.

### Įgūdžių tapatybė

Įgūdžiai įrašomi `name@version` atminties registre (`src/lib/skills/registry.ts`). Versija turi būti semver (`^\d+\.\d+\.\d+$`). `resolveVersion()` supranta `^`, `~`, `>`, `>=`, `<`, `<=`, `==` ir tikslios atitikties apribojimus.

### Įgūdžių režimas

Kiekvienas įgūdis turi vykdymo režimą, kuris valdo, kada jis įvedamas:

| Režimas | Elgesys                                                                                                           |
| ------- | ----------------------------------------------------------------------------------------------------------------- |
| `on`    | Visada įpurškiama kaip įrankio apibrėžimas                                                                        |
| `off`   | Niekada neįšvirkščiama, niekada nevykdoma                                                                         |
| `auto`  | Įvertinama pagal gaunamą užklausą; įšvirkščiama tik tuo atveju, jei rezultatas ≥ `AUTO_MIN_SCORE` (numatytasis 3) |

`auto` yra numatytasis prekyvietėje įdiegtų įgūdžių nustatymas. `enabled=true` ir `mode="off"` kartu reiškia „užregistruotas, bet neaktyvus“ — perjungiamas `enabled` per senąjį stulpelį, taip pat trikdo `mode` todėl senesni kodų keliai išlieka nuoseklūs (`src/app/api/skills/[id]/route.ts`).

Įgūdžiai įvedami tik į užklausas, kurias OmniRoute vykdo ne srautiniu būdu, todėl užklausa su `"stream": true` paprastai negauna jokių, kad ir koks būtų režimas. Žr. [Srautas ir serveriui priklausančio įrankio ciklas](#streaming-and-the-server-owned-tool-loop).

### Būsena (vykdymai)

Įgūdžių vykdymai stebimi `skill_executions` lentelėje su šiomis būsenomis (`src/lib/skills/types.ts`):

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### Registro talpykla

`SkillRegistry` yra vienetas su 60 sekundžių TTL talpykla (`registry.ts:14`). `loadFromDatabase()` yra idempotentas ir pašalina vienu metu vykstančius skambučius per `pendingLoad`. Bet koks rašymas (`register`/`unregister`/`unregisterById`) panaikina talpyklą. Ieškokite versijų per `getSkillVersions(name)` ir `resolveVersion(name, constraint)`.

### Teikėjo žinanti injekcija

`injectSkills()` `src/lib/skills/injection.ts` yra įvesties taškas, paverčiantis registruotus įgūdžius į konkretaus teikėjo įrankių apibrėžimus:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

Įrankio pavadinimas užkoduotas kaip `name@version` todėl prižiūrėtojas gali pasirinkti tinkamą versiją, kai modelis jį iškviečia.

### AUTO taškų

Kai `mode="auto"`, kiekvienas kandidato įgūdis įvertinamas pagal užklausos kontekstą (`scoreAutoSkill()` in `injection.ts`):

| Signalas                                                              | Taškai        |
| --------------------------------------------------------------------- | ------------- |
| Įgūdžio pavadinimas kontekste pateikiamas pažodžiui                   | +6            |
| Kiekvienas vardo atpažinimo ženklas atitinka konteksto prieigos raktą | +2            |
| Kiekviena žymos poeilutė atitinka kontekstą                           | +3            |
| Kiekvienas aprašymo prieigos raktas atitinka kontekstą                | +1            |
| Fono priežastis atitinka pavadinimo prieigos raktą                    | + 2 už žetoną |
| Fono priežastis atitinka žymą                                         | + 2 už žetoną |
| Teikėjo užuomina žymose atitinka užklausos teikėją                    | +2 / −2       |

Suleidžiami geriausi `AUTO_MAX_SKILLS = 5` įgūdžiai su `score >= AUTO_MIN_SCORE = 3`. Ryšiai nutraukiami `installCount` (desc), tada abėcėliniu pavadinimu (`injection.ts:225-235`).

### Įrankio skambučių perėmimas

`handleToolCallExecution()` `src/lib/skills/interception.ts` iškviečia pokalbių tvarkytojas po to, kai prieš srovę grąžina įrankio iškvietimo atsaką:

1. `extractToolCalls()` skaito konkrečias teikėjo formas (OpenAI `tool_calls` / Atsakymai `function_call`, Anthropic `tool_use`, Gemini `functionCalls`).
2. Pirmiausia išsprendžiami įtaisytųjų įrankių slapyvardžiai (pvz. `omniroute_web_search` → `web_search`). Integruoti tvarkyklės veikia vienoje eilėje.
3. Visa kita eina per `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })`.
4. Rezultatai sujungiami atgal į atsakymą: `tool_results` masyvas pokalbių užbaigime, `function_call_output` elementai atsakymuose API ir paprasti asistento teksto blokai Anthropic pranešimuose, nes Anthropic priima `tool_result` blokus tik vartotojo pranešimuose. Išimtis yra `omniroute_web_search`, kuri tampa `server_tool_use` + `web_search_tool_result` pora.

`customSkillExecutionEnabled` vykdymo kontekste gali būti nustatytas į `false`, kad būtų leidžiamas tik integruotas perėmimas (naudojamas užklausų keliuose, kurie aiškiai išjungia vartotojo apibrėžtas tvarkykles).

### Srautas ir serveriui priklausanti įrankių ciklas

Įgūdžiai ir integruotos atminties įrankiai įvedami tik į užklausas, kurias OmniRoute vykdo ne srautiniu būdu (`open-sse/handlers/chatCore/memorySkillsInjection.ts`). OmniRoute perima įrankių iškvietimus tik ne srautiniu būdu, o srautinio perdavimo klientas pats paleidžia savo įrankius, todėl užklausa su `"stream": true` negauna jokių įterptų įrankių ir niekada nėra įteikiamas įrankis, kurio jis nedeklaravo. Išimtis yra srautinio perdavimo atsakymų API klientas arba Claude klientas, nukreiptas į Cursor, kuris deklaruoja `web_search` įrankį, OmniRoute pakeičia savo atsarginiu būdu: OmniRoute paleidžia užklausą neperduoti ir atkuria galutinį atsakymą kaip SSE (`open-sse/handlers/chatCore.ts`), taigi jis vadovaujasi toliau pateiktomis ne srautinio perdavimo taisyklėmis. Srautinio perdavimo agentas, kuriam reikia įgūdžių ar atminties, gali juos iškviesti per MCP, naudodamas `omniroute_skills_*` įrankius (žr. [MCP Tools](#mcp-tools) ) ir `omniroute_memory_*` įrankius.

Ne srautinio perdavimo užklausoje tai, kas nutinka modeliui iškvietus įvestus įgūdžius, priklauso nuo `SERVER_OWNED_TOOL_LOOP_ENABLED` funkcijos vėliavėlės ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ), kuri pagal numatytuosius nustatymus yra išjungta:

- **Išjungta vėliavėlė (numatytasis).** OmniRoute paleidžia įgūdį ir prideda rezultatą prie atsakymo, kaip aprašyta [Įrankio iškvietimo perėmimas](#tool-call-interception), tačiau modelio daugiau neiškviečia, todėl modelis niekada nemato rezultato. Pokalbio užbaigimo metu atsakymas vis tiek baigiasi modelio įrankio iškvietimu (`finish_reason: "tool_calls"`) ir išvestis perduodama `tool_results`. Norėdamas tęsti, klientas turi pats atsiųsti rezultatą.
- **Vėliava įjungta.** Pokalbių užbaigimo (`/v1/chat/completions`) ir Anthropic pranešimų (`/v1/messages`) atveju OmniRoute siunčia įgūdžių rezultatus atgal modeliui ir pateikia kitą modelio atsakymą (`src/lib/skills/serverOwnedToolLoop.ts`). Jis atlieka daugiausia 3 tolesnius skambučius (`MAX_FOLLOW_UPS`) neviršydamas 120 sekundžių biudžeto (`LOOP_BUDGET_MS`). Ciklas sustoja anksti, o atsakyme pateikiami iki šiol surinkti įgūdžių rezultatai, kai modelis taip pat iškviečia įrankį, kurį deklaravo klientas, kai įrankio išvestis pasiekia dydžio ribą arba kai baigiasi tolesnių veiksmų skaičius arba laiko biudžetas.

Ciklas veikia tik tiems dviems APIs. Jis niekada nevykdomas srautinio perdavimo užklausoms arba atsakymams API (`/v1/responses`), nesvarbu, ką sako vėliavėlė (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`). Jo vykdymas srautinio perdavimo užklausose stebimas [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478).

---

## Docker smėlio dėžė

Neintegruoti kodo vykdymo keliai (`eval_code`, `execute_command`) vykdomi Docker aplinkoje naudojant `SandboxRunner` (`src/lib/skills/sandbox.ts`). Kiekvienas konteineris paleidžiamas su:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (kai readOnly=true)
```

Numatytosios reikšmės (`SandboxRunner.DEFAULT_CONFIG`):

| Laukas           | Numatytoji reikšmė | Pastabos                                                         |
| ---------------- | ------------------ | ---------------------------------------------------------------- |
| `cpuLimit`       | 100 (= 0.1 CPU)    | Prieš perduodant į `--cpus`, padalijama iš 1000                  |
| `memoryLimit`    | 256 MB             | Griežtoji riba                                                   |
| `timeout`        | 30000 ms           | Švelnusis nutraukimas naudojant `SIGTERM` + `docker kill`        |
| `networkEnabled` | `false`            | Paverčiama į `--network none`                                    |
| `readOnly`       | `true`             | Šakninė FS skirta tik skaityti; `/tmp` ir `/workspace` yra tmpfs |

`SandboxRunner.kill(id)` ir `killAll()` yra prieinami išjungimui; veikiantys konteineriai sekami naudojant `runningContainers: Map<string, ChildProcess>`.

### Smėlio dėžės aplinkos kintamieji

Konfigūruojami per `process.env` faile `src/lib/skills/builtins.ts`:

| Aplinkos kintamasis               | Numatytoji reikšmė | Paskirtis                                                                                                             |
| --------------------------------- | ------------------ | --------------------------------------------------------------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB)   | `file_read` ir `file_write` riba                                                                                      |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`           | `http_request` atsako turinio riba                                                                                    |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`           | Skambinančiajam grąžinamų stdout/stderr riba                                                                          |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`            | Numatytoji smėlio dėžėje vykdomų komandų skirtojo laiko riba; daugiausia 60 s                                         |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`            | Pagrindinis išeinančiojo ryšio jungiklis. Nustatykite `1` arba `true`, kad leistumėte įjungti atskiriems iškvietimams |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (žr. toliau)       | Kableliais atskirtas leidžiamų Docker atvaizdų sąrašas                                                                |

Pagal numatytuosius nustatymus leidžiami atvaizdai: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`. Visi per `SKILLS_ALLOWED_SANDBOX_IMAGES` pridėti elementai sujungiami su numatytaisiais; nežinomi atvaizdai atmetami funkcijos `normalizeImage()`.

> Pastaba: atskiro `SKILLS_EXECUTION_TIMEOUT_MS` aplinkos kintamojo nėra. Ne smėlio dėžės apdorojimo laiko riba yra tiesiogiai nustatyta į 30 s klasėje `SkillExecutor` (`executor.ts:13`), tačiau vykdymo metu ją galima pakeisti naudojant `skillExecutor.setTimeout(ms)`.

### Darbo srities izoliavimas

`file_read` ir `file_write` kiekvieną kelią nustato santykinai pagal kiekvienam API raktui skirtą darbo sritį, esančią `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/`. Kelio perėjimas (`..`) ir draudžiami segmentai (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) atmetami prieš atliekant bet kokias disko įvesties / išvesties operacijas.

### HTTP sustiprinimas

`http_request` (`builtins.ts:257`):

- Leidžiamų metodų sąrašas: `GET, HEAD, POST, PUT, PATCH, DELETE`
- Blokuojamos išeinančios antraštės: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- Peradresavimai išjungti (`allowRedirect: false`)
- Nukreipiama per `safeOutboundFetch` su `guard: "public-only"` (privatūs / atgalinės kilpos diapazonai blokuojami)
- Atsakas sutrumpinamas ties `SKILLS_MAX_HTTP_RESPONSE_BYTES`; klientas mato `truncated: true`

---

## Saugykla

Schema apibrėžta dviejose migracijose:

- `src/lib/db/migrations/016_create_skills.sql` — bazinės `skills` ir `skill_executions` lentelės su indeksais `(api_key_id, name)` ir `(skill_id, status, created_at)`.
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — į `skills` prideda `mode`, `source_provider`, `tags` (JSON), `install_count`.

`skill_executions.status` ribojamas duomenų bazės lygmeniu: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`.

---

## REST API

Visi galutiniai taškai veikia pagal `src/app/api/skills/`. Valdymo galiniai taškai (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`) reikalauja** valdymo pažymėjimas** per `requireManagementAuth()`. marketplace/install srautams naudojamas lengvesnis `isAuthenticated()` (seanso arba API klavišas).

| Galutinis taškas | Metodas | Tikslas |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | Išvardykite registruotus įgūdžius. Palaiko `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, puslapių puslapius |
| `/api/skills/[id]` | PUT | Atnaujinkite `enabled` arba `mode` |
| `/api/skills/[id]` | DELETE | Išregistruoti pagal id |
| `/api/skills/install` | POST | Įdiekite tinkintus įgūdžius (tvarkytojo kodo + schemą) |
| `/api/skills/marketplace` | GET | Ieškoti SkillsMP kataloge (pateikia populiarius numatytuosius nustatymus, kai `q` tuščias) |
| `/api/skills/marketplace/install` | POST | Įdiekite SkillsMP įgūdžius (reikia aktyvaus teikėjo = `skillsmp`) |
| `/api/skills/skillssh` | GET | Ieškoti skills.sh kataloge (`?q=&limit=`, 100) |
| `/api/skills/skillssh/install` | POST | Įdiekite skills.sh įgūdžius (reikia aktyvaus teikėjo = `skillssh`) |
| `/api/skills/executions` | GET | Puslapių vykdymo istorija (`?apiKeyId=`) |
| `/api/skills/executions` | POST | Vykdykite registruotą įgūdžių ad-hoc |

`POST /api/skills/executions` galutinis taškas grąžina HTTP `503` su `{ error: "Skills execution is disabled..." }`, kai `settings.skillsEnabled === false` (`executor.ts:42-45`). Operatoriai gali išjungti pagrindinį jungiklį** Nustatymai → AI** .

### Pavyzdys: įdiekite pasirinktinius įgūdžius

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

`handlerCode` eilutė yra a** tvarkytojo vardo paieška** — nevykdomas kodas. Vykdytojas susieja jį per `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`). Prekyvietės diegimai šiame lauke išsaugo `SKILL.md` tekstą: kai modelis iškviečia tokį įrankį, OmniRoute grąžina tą tekstą kaip įrankio rezultatą, iki 32 000 simbolių ir su pranešimu, kai jis buvo sutrumpintas. Savavališkas vartotojo pateiktas šaltinis nėra vertinamas ir nevykdomas joks kodas iš prekyvietės.

---

## MCP įrankiai

Keturi MCP įrankiai apgaubia įgūdžių sąsają (`open-sse/mcp-server/tools/skillTools.ts`). Jie automatiškai registruojami paleidžiant MCP serverį.

| Įrankis                       | Aprašymas                                                                   |
| ----------------------------- | --------------------------------------------------------------------------- |
| `omniroute_skills_list`       | Pateikia įgūdžių sąrašą; pasirenkami filtrai: `apiKeyId`, `name`, `enabled` |
| `omniroute_skills_enable`     | Įjungia arba išjungia įgūdį pagal `skillId`                                 |
| `omniroute_skills_execute`    | Vykdo įgūdį su įvesties duomenimis                                          |
| `omniroute_skills_executions` | Naujausių vykdymų istorija (numatyta 50, daugiausia 100)                    |

Transporto konfigūravimą ir aprėpties priskyrimus žr. [MCP-SERVER.md](./MCP-SERVER.md).

---

## Naujo integruoto įgūdžio pridėjimas

1. **Apibrėžkite prižiūrėtoją** in `src/lib/skills/builtins.ts`. Parašas: `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **Smėlio dėžės kodo kelias?** Skambink `sandboxRunner.run(image, command, env, sandboxConfig({...}))`. Naudokite `normalizeImage()` prieš leidžiamą sąrašą.
3. **Failų sistemos kelias?** Prieš liesdami diską, visada praeikite pro `resolveWorkspacePath(input, context)`.
4. **Tinklo skambutis?** Naudokite `safeOutboundFetch` su `guard: "public-only"`; išvalykite antraštes per `sanitizeHeaders()`.
5. **Registruotis** pridedant įrašą prie `builtinSkills`.
6. **Įtaisytieji įrankių slapyvardžiai** (pasirenkama) `BUILTIN_TOOL_ALIASES` (`interception.ts:23`), jei prieš srovę esantis modelis skleidžia kitą pavadinimą.
7. **Testai** `src/lib/skills/__tests__/` (Vitest).

---

## Pasirinktinio (neintegruoto) įgūdžio pridėjimas

1. Užregistruokite apdorojimo funkciją paleidžiant procesą:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. Įterpkite įgūdį per `POST /api/skills/install` (laukas `handlerCode` turi sutapti su užregistruotos apdorojimo funkcijos pavadinimu).
3. Perjunkite `mode` į `on` arba `auto` naudodami `PUT /api/skills/[id]`.

---

## Eksploatavimo patarimai

- **Pagrindinis jungiklis:** `settings.skillsEnabled = false` blokuoja visų įgūdžių vykdymą, o `/api/skills/executions` grąžina HTTP `503`. Registras ir toliau įkeliamas.
- **Apribokite išeinantį srautą:** palikite `SKILLS_SANDBOX_NETWORK_ENABLED` nenustatytą (numatytoji nuostata), kad izoliuota aplinka būtų visiškai atjungta nuo tinklo. Kiekvieno iškvietimo `networkEnabled: true` vis tiek priklauso nuo pagrindinio leidimo.
- **Leiskite konkrečius atvaizdus:** nustatykite `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"`, kad išplėstumėte leidžiamų elementų sąrašą.
- **Audituokite vykdymus:** tiek `/dashboard/skills/executions`, tiek `omniroute_skills_executions` pateikia užklausas į `skill_executions`. Sėkminguose vykdymuose pateikiamas `durationMs`, o nesėkminguose – `errorMessage`.
- **Podėlio panaikinimas:** po neautomatinių DB pakeitimų iškvieskite `skillRegistry.invalidateCache()`; kitu atveju palaukite 60 s.
- **Anoniminė darbo sritis:** kai `apiKeyId` yra tuščias, visų iškvietimų maišos reikšmės nurodo į tą pačią `"anonymous"` darbo sritį — bendrinimą palaikantis kodas visada turėtų perduoti tikrą raktą.

---

## Vykdymo gyvavimo ciklas (v3.8.16 +)

`SkillExecutor` (`src/lib/skills/executor.ts`) yra a** vienvietis** kuri valdo kiekvieną įgūdžių iškvietimą. Suprasti jo gyvavimo ciklą labai svarbu derinant skirtąjį laiką, bandant pakartotinai ir vykdymo būseną.

### 5 etapų gyvavimo ciklas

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

### Numatytoji konfigūracija

| Nustatymas | Numatytoji    | Konfigūruojama per             |
| ---------- | ------------- | ------------------------------ |
| `timeout`  | `30000` (30s) | `skillExecutor.setTimeout(ms)` |

> **Svarbu** : Vykdytojas yra vienetinis —, iškviečiantis `setTimeout()` turi įtakos visoms paskesnėms iškvietimams visame pasaulyje. Vieno įgūdžio skirtasis laikas šiuo metu nepalaikomas; Jei jums reikia skirtingų skirtumų kiekvienam įgūdžiui, pateikite atskirus procesus arba nurodykite vykdytoją.

### Būsenos reikšmės

Iš `src/lib/skills/types.ts`:

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **Pastaba** : `TIMEOUT` būsena yra apibrėžta sąraše, bet yra** iš tikrųjų neparašyta DB** pagal dabartinį vykdytojo įgyvendinimą — skirtasis laikas rodomas kaip `ERROR` su pranešimu `"Skill execution timed out"`. Būsenos sąrašas yra rezervuotas naudoti ateityje.

### Egzekucijos tikrinimas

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

### Pakartotinis elgesys

Vykdytojas nebando iš naujo. Jo `execute()` metodas atlieka vieną bandymą. `maxRetries` vis dar yra įgūdžių konfigūracijos laukas (`SkillConfigSchema` in `src/lib/skills/schemas.ts`, default `3`), bet vykdytojas jo neskaito.

Kol kas pakartotiniai bandymai turi būti įdiegti pačioje įgūdžių tvarkyklėje. Įdiegti įgūdžiai registruojami prieš vykdytoją (pvz., `registerBuiltinSkills(executor)`); bet kuris tvarkytojas, kurį registruojate, gali sudaryti savo pakartotinio bandymo kilpą:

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

## Išsamiai apie SkillMode

`SkillMode` enum (`src/lib/skills/types.ts`) nustato, **kada ir kaip** iškviečiami įgūdžiai:

```ts
enum SkillMode {
  AUTO = "auto", // LLM nusprendžia, kada iškviesti įgūdį
  MANUAL = "manual", // Iškviečiamas tik gavus aiškią naudotojo užklausą
  HYBRID = "hybrid", // AUTO vertinimas + rankinis nepaisymas
}
```

> **Pastaba**: kodo bazėje apibrėžtas `SkillMode` (AUTO/MANUAL/HYBRID), o lauke `Skill.mode` naudojama kitokia forma (`"on" | "off" | "auto"`). Jie susiję, bet nėra tapatūs — `SkillMode` skirtas vykdyklės strategijai, o `Skill.mode` – atskiro įgūdžio įjungimui valdyti.

### Kada naudoti kiekvieną režimą

| Režimas  | LLM elgsena                                                                          | Naudojimo atvejis                                                 |
| -------- | ------------------------------------------------------------------------------------ | ----------------------------------------------------------------- |
| `AUTO`   | LLM gali iškviesti įgūdį, kai mano, kad tai būtina                                   | Bendrosios paskirties įgūdžiai (failų skaitymas, HTTP užklausos)  |
| `MANUAL` | LLM negali iškviesti įgūdžio; jį iškviečia tik aiškus `executeSkill` API iškvietimas | Jautrios operacijos (rašymas į duomenų bazę, mokėjimai)           |
| `HYBRID` | LLM gali pasiūlyti įgūdį; naudotojas turi patvirtinti                                | Įgūdžiai, sukeliantys šalutinį poveikį, tačiau nesantys pavojingi |

### AUTO vertinimas

Kai aktyvus `AUTO` režimas, kiekvienas galimas įgūdis įvertinamas pagal užklausos
kontekstą naudojant `scoreAutoSkill()`, esantį `src/lib/skills/injection.ts` — tai adityvioji
sveikųjų taškų sistema (įgūdžio pavadinimo atitiktis, pavadinimo / žymų / aprašo leksemų persidengimas,
foninės priežasties užuominos, teikėjo užuominos premija / nuobauda). Pirmieji
`AUTO_MAX_SKILLS = 5` įgūdžiai, kurių `score >= AUTO_MIN_SCORE = 3`, įterpiami kaip
iškviečiami įrankiai, o lygiųjų atveju pirmenybė nustatoma pagal `installCount`, tada pagal pavadinimą. Visą taškų lentelę
žr. ankstesniame šio dokumento skyriuje [**Įrankių schemos generavimas → AUTO vertinimas**](#auto-scoring);
slankiojo kablelio `0.6` tipo slenksčio ir vertinimo faile `registry.ts` nėra.

---

## Integruotas įgūdžių katalogas

OmniRoute laivai su kuruojamu integruotų įgūdžių rinkiniu (`src/lib/skills/builtins.ts`). Labiausiai paplitę:

### Kitos įmontuotos kategorijos

| Kategorija | Įgūdžiai                                      | Režimas |
| ---------- | --------------------------------------------- | ------- |
| Failas I/O | `file_read`, `file_write`                     | AUTO    |
| HTTP       | `http_request`                                | AUTO    |
| Ieškoti    | `web_search`                                  | AUTO    |
| Code Exec  | `eval_code` (smėlio dėžė JavaScript/Python)   | HYBRID  |
| Sistema    | `execute_command` (smėlio dėžės CLI vykdymas) | MANUAL  |

### Pasirinkto įgūdžių pridėjimas

Žr. [Plugin SDK & Skills Integration](./PLUGIN_SDK.md), kaip pridėti pasirinktinį įgūdį naudojant papildinio sistemą.

---

## Taip pat žr.

- [MCP-SERVER.md](./MCP-SERVER.md) — MCP įrankių registravimas ir transportai
- [A2A-SERVER.md](./A2A-SERVER.md) — A2A užduočių gyvavimo ciklas ir įgūdžių iškvietimas
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — naudotojams skirta įžanga
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — užklausų apdorojimo seka ir komponentų schema
- Pirminis kodas: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- Testai: `src/lib/skills/__tests__/integration.test.ts`

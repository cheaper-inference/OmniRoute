# Skills Framework (Latviešu)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **Patiesības avots:** `src/lib/skills/` un `src/app/api/skills/`

OmniRoute atklāj paplašināmu prasmju ietvaru, kas ļauj valodu modeļiem (un operatoriem) izveidot atkārtoti lietojamas — iespējas no failu sistēmas nolasīšanas un HTTP pieprasījumiem līdz smilškastes koda izpildei un atlasītām tirgus iemaņām.

Prasme ir versijas, shēmā definēta darba vienība. OmniRoute var ievadīt prasmes kā rīku definīcijas izejošajos pieprasījumos, pārtvert rīku izsaukumus, kas nāk atpakaļ no modeļa, palaist atbilstības apdarinātāju un, ja ir ieslēgta serverim piederošā rīka cilpa, nestraumējot pieprasījumus, atgriezt rezultātu modelī, lai saruna varētu turpināties (skatiet [sadaļu Straumēšana un servera rīka cilpa](#streaming-and-the-server-owned-tool-loop) ). Modelis nekad neredz ieviešanu — tikai rīka saskarni.

---

## Aģenta prasmes vs Omni prasmes

OmniRoute ir divas atšķirīgas, bet savstarpēji papildinošas prasmju sistēmas:

| Izmērs             | **Omni prasmes** (šis dokuments)                                      | **Aģenta prasmes**                                                                                |
| :----------------- | :-------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------ |
| Mērķis             | LLM instruments injekcija + smilškastes izpilde                       | SKILL.md katalogs ārējiem aģentiem, ko atklāt un patērēt                                          |
| Patiesības avots   | `src/lib/skills/` + tirgus                                            | `src/lib/agentSkills/` + `skills/` direktorijs                                                    |
| Izpildlaika režīms | Ievadīts izejošajos pieprasījumos, izpildīts rīku izsaukuma notikumos | Statiskā atzīmju kataloga + REST/MCP/A2A atklāšanas galapunkti                                    |
| Kas to izmanto     | pati OmniRoute (kombinētā maršrutēšana, ienākošie LLM zvani)          | Ārējie aģenti, MCP klienti, A2A orķestranti                                                       |
| Skaitīt            | Mainīgais (atkarībā no tirgus)                                        | 45 kataloga ieraksti (23 API + 21 CLI + 1 konfigurācija)                                          |
| Formāts            | `SkillDefinition` ar instrumentu shēmas + apstrādātāju                | `SKILL.md` frontmatter + markdown korpuss                                                         |
| Atklājums          | `/api/skills/*` REST + `omniroute_skills_*` MCP instrumenti           | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP instrumenti + A2A `list-capabilities` |

**Omni prasmes** ir izpildes dzinējs — tie nosaka, ko OmniRoute _var darīt_, kad LLM izsauc rīku.

**Aģenta prasmes** ir dokumentācijas katalogs — ko viņi izskaidro ārējiem aģentiem _kā lietot_ OmniRouteREST API un CLI, ar strukturētiem SKILL.md failiem, kurus var ievadīt tieši aģentu uzvednēs.

Aģenta prasmju katalogu, ģeneratoru, MCP rīkus un A2A prasmes skatiet [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## Jēdzieni

### Prasmju avoti

Vienā reģistrā līdzās pastāv trīs prasmju avoti:

1. **Iebūvētās prasmes** (`src/lib/skills/builtins.ts`) — piegādāts kopā ar OmniRoute. Apsveriet izplatītākos gadījumus:
   - `file_read`, `file_write` — per-API atslēgas smilškastes darbvieta zem `<DATA_DIR>/skills/workspaces/<hashed-key>/`
   - `http_request` — izejošs HTTP caur `safeOutboundFetch` ar `guard: "public-only"`
   - `web_search` — pievienojams meklēšanas nodrošinātājs ar kešatmiņu (`executeWebSearch`)
   - `eval_code` — Docker-sandboxed `node` vai `python` izpilde
   - `execute_command` — Docker-sandboxed čaulas komanda
2. **SkillsMP** ( OmniRoute Marketplace) — iegūts no `https://skillsmp.com/api/v1/skills/search`. Iestatījumos ir nepieciešams `skillsmpApiKey`.
3. **SkillsSH** (`skills.sh` kopienas katalogs) — iegūts no `https://skills.sh/api/search`. Nav nepieciešama autorizācija; SKILL.md saturs izvilkts no GitHub raw.

Viens "aktīvais pakalpojumu sniedzējs" kontrolē, no kura kataloga informācijas panelis instalē (`src/lib/skills/providerSettings.ts`). Pārslēdziet to zem** Iestatījumi → Atmiņa un prasmes** . Noklusējums: `skillsmp`.

### Prasmju identitāte

Prasmes ir atslēgas `name@version` atmiņas reģistrā (`src/lib/skills/registry.ts`). Versijai ir jābūt semver (`^\d+\.\d+\.\d+$`). `resolveVersion()` saprot `^`, `~`, `>`, `>=`, `<`, `<=`, `==` un precīzās atbilstības ierobežojumus.

### Prasmju režīms

Katrai prasmei ir izpildlaika režīms, kas kontrolē, kad tā tiek ievadīta:

| Režīms | Uzvedība                                                                                                     |
| ------ | ------------------------------------------------------------------------------------------------------------ |
| `on`   | Vienmēr injicēts kā instrumenta definīcija                                                                   |
| `off`  | Nekad nav injicēts, nekad nav izpildāms                                                                      |
| `auto` | Novērtēts pret ienākošo pieprasījumu; injicēts tikai tad, ja rezultāts ir ≥ `AUTO_MIN_SCORE` (noklusējums 3) |

`auto` ir noklusējums tirgū instalētajām prasmēm. `enabled=true` un `mode="off"` kopā nozīmē "reģistrēts, bet neaktīvs" — pārslēgt `enabled` izmantojot mantoto kolonnu, arī izspiež `mode` tāpēc vecāki kodu ceļi paliek konsekventi (`src/app/api/skills/[id]/route.ts`).

Prasmes tiek ievadītas tikai pieprasījumos, kuros OmniRoute nedarbojas straumēšana, tāpēc pieprasījums ar `"stream": true` parasti nesaņem nevienu neatkarīgi no režīma. Skatiet [straumēšanu un servera rīka cilpu](#streaming-and-the-server-owned-tool-loop).

### Statuss (izpildes)

Prasmju izpildes tiek izsekotas tabulā `skill_executions` ar šādiem statusiem (`src/lib/skills/types.ts`):

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### Reģistra kešatmiņa

`SkillRegistry` ir vienreizējs ar 60 sekunžu TTL kešatmiņu (`registry.ts:14`). `loadFromDatabase()` ir idempotents un noņem vienlaicīgus zvanus, izmantojot `pendingLoad`. Jebkurš ieraksts (`register`/`unregister`/`unregisterById`) padara kešatmiņu nederīgu. Meklējiet versijas, izmantojot `getSkillVersions(name)` un `resolveVersion(name, constraint)`.

### Injekcijas pakalpojumu sniedzējs

`src/lib/skills/injection.ts` programmā `injectSkills()` ir ievades punkts, kas pārvērš reģistrētās prasmes pakalpojumu sniedzēja specifiskās rīku definīcijās:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

Rīka nosaukums ir kodēts kā `name@version`, lai apstrādātājs varētu izvēlēties pareizo versiju, kad modelis to izsauc atpakaļ.

### AUTO punktu gūšana

Ja `mode="auto"`, katra kandidāta prasme tiek novērtēta atbilstoši pieprasījuma kontekstam (`scoreAutoSkill()` in `injection.ts`):

| Signāls                                                                 | Punkti                 |
| ----------------------------------------------------------------------- | ---------------------- |
| Prasmes nosaukums kontekstā parādās burtiski                            | +6                     |
| Katrs vārda marķieris atbilst konteksta pilnvarai                       | +2                     |
| Katra taga apakšvirkne atbilst kontekstam                               | +3                     |
| Katra apraksta pilnvara atbilst kontekstam                              | +1                     |
| Fona iemesls atbilst vārda pilnvarai                                    | + 2 par vienu marķieri |
| Fona iemesls atbilst atzīmei                                            | + 2 par vienu marķieri |
| Pakalpojumu sniedzēja mājiens tagos atbilst pieprasījuma nodrošinātājam | +2 / −2                |

Top `AUTO_MAX_SKILLS = 5` prasmes ar `score >= AUTO_MIN_SCORE = 3` tiek injicētas. Saites pārtrauc `installCount` (desc), pēc tam alfabētiskais nosaukums (`injection.ts:225-235`).

### Rīka zvanu pārtveršana

`handleToolCallExecution()` `src/lib/skills/interception.ts` izsauc tērzēšanas apstrādātājs pēc tam, kad augšējais straume atgriež rīka izsaukšanas atbildi:

1. `extractToolCalls()` nolasa pakalpojumu sniedzējam raksturīgas formas (OpenAI `tool_calls` / Atbildes `function_call`, Anthropic `tool_use`, Gemini `functionCalls`).
2. Vispirms tiek atrisināti iebūvētie rīku aizstājvārdi (piemēram `omniroute_web_search` → `web_search`). Iebūvētie apstrādātāji darbojas vienā rindā.
3. Jebkas cits maršruts ir caur `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })`.
4. Rezultāti tiek apvienoti atbildē: `tool_results` masīvs tērzēšanas pabeigšanai, `function_call_output` vienumi atbildēs API un vienkārši palīga teksta bloki Anthropic ziņojumos, jo Anthropic pieņem `tool_result` blokus tikai lietotāju ziņojumos. Izņēmums ir `omniroute_web_search`, kas kļūst par `server_tool_use` + `web_search_tool_result` pāri.

`customSkillExecutionEnabled` izpildes kontekstā var iestatīt uz `false`, lai atļautu tikai iebūvēto pārtveršanu (to izmanto pieprasījuma ceļi, kas skaidri atspējo lietotāja definētus apstrādātājus).

### Straumēšana un serverim piederošā rīka cilpa

Prasmes un iebūvētie atmiņas rīki tiek ievadīti tikai pieprasījumos, kurus OmniRoute izpilda bez straumēšanas (`open-sse/handlers/chatCore/memorySkillsInjection.ts`). OmniRoute pārtver rīka izsaukumus tikai nestraumēšanas ceļā, un straumēšanas klients pats palaiž savus rīkus, tāpēc pieprasījumam ar `"stream": true` netiek ievadīti rīki un nekad netiek izsniegts rīks, kuru tas nav deklarējis. Izņēmums ir straumēšanas atbilžu API klients vai Claude klients, kas novirzīts uz Cursor, kas deklarē `web_search` rīku OmniRoute aizstāj ar savu atkāpšanos: OmniRoute palaiž pieprasījumu nestraumēt un atkārto galīgo atbildi kā SSE (`open-sse/handlers/chatCore.ts`), tāpēc tas ievēro tālāk norādītos nestraumēšanas noteikumus. Straumēšanas aģents, kuram nepieciešamas prasmes vai atmiņa, var tos izsaukt, izmantojot MCP, izmantojot `omniroute_skills_*` rīkus (skatiet [sadaļu MCP Tools](#mcp-tools) ) un `omniroute_memory_*` rīkus.

Ja pieprasījums nav straumēts, tas, kas notiek pēc tam, kad modelis izsauc ievadīto prasmi, ir atkarīgs no `SERVER_OWNED_TOOL_LOOP_ENABLED` funkcijas karoga ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ), kas pēc noklusējuma ir izslēgts:

- **Karogs izslēgts (noklusējums).** OmniRoute izpilda prasmi un pievieno rezultātu atbildei, kā aprakstīts [sadaļā Rīka izsaukuma pārtveršana](#tool-call-interception), taču tā neizsauc modeli vēlreiz, tāpēc modelis nekad neredz rezultātu. Pēc tērzēšanas pabeigšanas atbilde joprojām beidzas ar modeļa rīka izsaukumu (`finish_reason: "tool_calls"`), un izvade tiek veikta `tool_results`. Lai turpinātu, klientam pašam ir jānosūta rezultāts atpakaļ.
- **Karogs ieslēgts.** Tērzēšanas pabeigšanai (`/v1/chat/completions`) un Anthropic ziņojumiem (`/v1/messages`) OmniRoute nosūta prasmju rezultātus atpakaļ modelim un atgriež modeļa nākamo atbildi (`src/lib/skills/serverOwnedToolLoop.ts`). Tas veic ne vairāk kā 3 papildu zvanus (`MAX_FOLLOW_UPS`) 120 sekunžu budžeta (`LOOP_BUDGET_MS`) ietvaros. Cilpa tiek pārtraukta agri, un atbilde ietver līdz šim apkopotos prasmju rezultātus, kad modelis izsauc arī klienta deklarēto rīku, kad rīka izvade sasniedz lieluma ierobežojumu vai kad beidzas sekošanas skaits vai laika budžets.

Cilpa darbojas tikai tiem diviem APIs. Tas nekad nedarbojas straumēšanas pieprasījumiem vai atbildēm API (`/v1/responses`), neatkarīgi no karoga teiktā (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`). Tās palaišana straumēšanas pieprasījumos tiek izsekota [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478).

---

## Docker smilškaste

Neiebūvētie koda ceļi (`eval_code`, `execute_command`) tiek izpildīti Docker vidē, izmantojot `SandboxRunner` (`src/lib/skills/sandbox.ts`). Katrs konteiners tiek palaists ar:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (ja readOnly=true)
```

Noklusējuma vērtības (`SandboxRunner.DEFAULT_CONFIG`):

| Lauks            | Noklusējuma vērtība | Piezīmes                                                   |
| ---------------- | ------------------- | ---------------------------------------------------------- |
| `cpuLimit`       | 100 (= 0.1 CPU)     | Pirms nodošanas parametram `--cpus` tiek dalīts ar 1000    |
| `memoryLimit`    | 256 MB              | Stingrais ierobežojums                                     |
| `timeout`        | 30000 ms            | Saudzīga apturēšana, izmantojot `SIGTERM` + `docker kill`  |
| `networkEnabled` | `false`             | Tiek pārveidots par `--network none`                       |
| `readOnly`       | `true`              | Saknes FS ir tikai lasāma; `/tmp` un `/workspace` ir tmpfs |

`SandboxRunner.kill(id)` un `killAll()` ir pieejamas darbības izbeigšanai; darbojošies konteineri tiek uzskaitīti `runningContainers: Map<string, ChildProcess>`.

### Smilškastes vides mainīgie

Konfigurēti, izmantojot `process.env` failā `src/lib/skills/builtins.ts`:

| Vides mainīgais                   | Noklusējuma vērtība | Nolūks                                                                                              |
| --------------------------------- | ------------------- | --------------------------------------------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB)    | Ierobežojums funkcijām `file_read` un `file_write`                                                  |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`            | Funkcijas `http_request` atbildes pamatdaļas ierobežojums                                           |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`            | Izsaucējam atgrieztā stdout/stderr ierobežojums                                                     |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`             | Noklusējuma noildze smilškastē izpildītām komandām; ne vairāk par 60 s                              |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`             | Galvenais izejošās datplūsmas slēdzis. Iestatiet `1` vai `true`, lai atļautu izvēli katrā izsaukumā |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (skatiet tālāk)     | Ar komatiem atdalīts atļauto Docker attēlu saraksts                                                 |

Pēc noklusējuma atļautie attēli: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`. Visi papildinājumi, kas norādīti, izmantojot `SKILLS_ALLOWED_SANDBOX_IMAGES`, tiek apvienoti ar noklusējuma vērtībām; funkcija `normalizeImage()` noraida nezināmus attēlus.

> Piezīme: nav atsevišķa vides mainīgā `SKILLS_EXECUTION_TIMEOUT_MS`. Ārpus smilškastes esošā apstrādātāja noildze klasē `SkillExecutor` (`executor.ts:13`) ir stingri iestatīta uz 30 s, taču izpildlaikā to var mainīt, izmantojot `skillExecutor.setTimeout(ms)`.

### Darbvietas izolācija

`file_read` un `file_write` atrisina katru ceļu attiecībā pret katrai API atslēgai paredzētu darbvietu atrašanās vietā `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/`. Ceļu šķērsošana (`..`) un aizliegtie segmenti (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) tiek noraidīti pirms jebkādām diska ievadizvades darbībām.

### HTTP pastiprinātā aizsardzība

`http_request` (`builtins.ts:257`):

- Atļauto metožu saraksts: `GET, HEAD, POST, PUT, PATCH, DELETE`
- Bloķētās izejošās galvenes: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- Pāradresācija ir atspējota (`allowRedirect: false`)
- Tiek maršrutēts caur `safeOutboundFetch` ar `guard: "public-only"` (privātie/atgriezeniskās cilpas diapazoni ir bloķēti)
- Atbilde tiek saīsināta pie `SKILLS_MAX_HTTP_RESPONSE_BYTES`; klients redz `truncated: true`

---

## Krātuve

Shēma atrodas divās migrācijās:

- `src/lib/db/migrations/016_create_skills.sql` — pamata tabulas `skills` un `skill_executions` ar indeksiem laukiem `(api_key_id, name)` un `(skill_id, status, created_at)`.
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — tabulai `skills` pievieno `mode`, `source_provider`, `tags` (JSON), `install_count`.

`skill_executions.status` ir ierobežots datubāzes līmenī: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`.

---

## REST API

Visi galapunkti atrodas zem `src/app/api/skills/`. Nepieciešami pārvaldības galapunkti (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`).** vadības aut** izmantojot `requireManagementAuth()`. marketplace/install plūsmām tiek izmantots gaišāks `isAuthenticated()` (sesija vai API taustiņš).

| Gala punkts | Metode | Mērķis |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | Uzskaitiet reģistrētās prasmes. Atbalsta `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, lappuses |
| `/api/skills/[id]` | PUT | Atjauniniet `enabled` vai `mode` |
| `/api/skills/[id]` | DELETE | Atcelt reģistrāciju pēc id |
| `/api/skills/install` | POST | Pielāgotas prasmes instalēšana (apdarinātāja koda + shēma) |
| `/api/skills/marketplace` | GET | Meklēt SkillsMP katalogā (atgriež populāros noklusējuma iestatījumus, kad `q` ir tukšs) |
| `/api/skills/marketplace/install` | POST | Instalējiet SkillsMP prasmi (nepieciešams aktīvs pakalpojumu sniedzējs = `skillsmp`) |
| `/api/skills/skillssh` | GET | Meklēt skills.sh katalogā (`?q=&limit=`, ierobežots līdz 100) |
| `/api/skills/skillssh/install` | POST | Instalējiet skills.sh prasmi (nepieciešams aktīvs pakalpojumu sniedzējs = `skillssh`) |
| `/api/skills/executions` | GET | Izpildes vēsture ar lappusēm (`?apiKeyId=`) |
| `/api/skills/executions` | POST | Izpildīt reģistrētas prasmes ad-hoc |

`POST /api/skills/executions` beigu punkts atgriež HTTP `503` ar `{ error: "Skills execution is disabled..." }`, kad `settings.skillsEnabled === false` (`executor.ts:42-45`). Operatori var pārslēgt galveno slēdzi** Iestatījumi → AI** .

### Piemērs: instalējiet pielāgotu prasmi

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

`handlerCode` virkne ir a** apdarinātāja vārda meklēšana** — nav izpildāms kods. Izpildītājs to kartē, izmantojot `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`). Marketplace instalācijas šajā laukā saglabā `SKILL.md` tekstu: kad modelis izsauc šādu rīku, OmniRoute atgriež šo tekstu kā rīka rezultātu, līdz 32 000 rakstzīmēm un ar paziņojumu, kad tas tika saīsināts. Patvaļīgs lietotāja nodrošināts avots netiek novērtēts, un netiek izpildīts kods no tirgus.

---

## MCP rīki

Četri MCP rīki aptver prasmju saskarni (`open-sse/mcp-server/tools/skillTools.ts`). Tie tiek automātiski reģistrēti, kad tiek palaists MCP serveris.

| Rīks                          | Apraksts                                                                 |
| ----------------------------- | ------------------------------------------------------------------------ |
| `omniroute_skills_list`       | Uzskaita prasmes; neobligātie filtri: `apiKeyId`, `name`, `enabled`      |
| `omniroute_skills_enable`     | Iespējo/atspējo prasmi pēc `skillId`                                     |
| `omniroute_skills_execute`    | Izpilda prasmi ar ievades derīgo slodzi                                  |
| `omniroute_skills_executions` | Jaunākā izpildes vēsture (pēc noklusējuma 50, ne vairāk kā 100 ierakstu) |

Transporta iestatīšanu un tvērumu piešķiršanu skatiet failā [MCP-SERVER.md](./MCP-SERVER.md).

---

## Jaunas iebūvētās prasmes pievienošana

1. **Definējiet apdarinātāju** in `src/lib/skills/builtins.ts`. Paraksts: `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **Smilškastes koda ceļš?** Zvaniet uz `sandboxRunner.run(image, command, env, sandboxConfig({...}))`. Izmantojiet `normalizeImage()` pret atļaušanas sarakstu.
3. **Failu sistēmas ceļš?** Pirms pieskaršanās diskam vienmēr izejiet cauri `resolveWorkspacePath(input, context)`.
4. **Tīkla zvans?** Izmantojiet `safeOutboundFetch` ar `guard: "public-only"`; dezinficējiet galvenes, izmantojot `sanitizeHeaders()`.
5. **Reģistrēties** pievienojot ierakstu `builtinSkills`.
6. **Vadu iebūvētie rīku aizstājvārdi** (neobligāti) `BUILTIN_TOOL_ALIASES` (`interception.ts:23`), ja augšējais modelis izstaro citu nosaukumu.
7. **Pārbaudes** in `src/lib/skills/__tests__/` (Vitest).

---

## Pielāgotas (neiebūvētas) prasmes pievienošana

1. Reģistrējiet apdarinātāju procesa palaišanas laikā:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. Pievienojiet prasmi, izmantojot `POST /api/skills/install` (laukam `handlerCode` jāatbilst reģistrētā apdarinātāja nosaukumam).
3. Pārslēdziet `mode` uz `on` vai `auto`, izmantojot `PUT /api/skills/[id]`.

---

## Ekspluatācijas padomi

- **Galvenais slēdzis:** `settings.skillsEnabled = false` bloķē visu izpildi un ceļā `/api/skills/executions` atgriež HTTP `503`. Reģistrs turpina ielādi.
- **Ierobežojiet izejošo tīkla piekļuvi:** pilnībā no tīkla izolētai smilškastes izpildei atstājiet `SKILLS_SANDBOX_NETWORK_ENABLED` neiestatītu (noklusējums). Katra izsaukuma `networkEnabled: true` iestatījumam joprojām ir nepieciešams galvenās vadīklas apstiprinājums.
- **Atļaujiet konkrētus attēlus:** iestatiet `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"`, lai paplašinātu atļauto attēlu sarakstu.
- **Auditējiet izpildes:** gan `/dashboard/skills/executions`, gan `omniroute_skills_executions` veic vaicājumus tabulā `skill_executions`. Veiksmīgi izpildes gadījumi ietver `durationMs`, bet neveiksmīgi — `errorMessage`.
- **Kešatmiņas nederīguma iestatīšana:** pēc manuālām datubāzes izmaiņām izsauciet `skillRegistry.invalidateCache()`; pretējā gadījumā uzgaidiet 60 s.
- **Anonīma darbvieta:** ja `apiKeyId` ir tukšs, visi izsaukumi tiek jaukti vienā un tajā pašā `"anonymous"` darbvietā — kodam, kurā ņemta vērā koplietošana, vienmēr jānodod īsta atslēga.

---

## Izpildes dzīves cikls (v3.8.16 +)

`SkillExecutor` (`src/lib/skills/executor.ts`) ir a** singleton** kas pārvalda katru prasmju piesaukšanu. Izpratne par tā dzīves ciklu ir ļoti svarīga, lai atkļūdotu taimautus, atkārtotus mēģinājumus un izpildes stāvokli.

### 5 pakāpju dzīves cikls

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

### Noklusējuma konfigurācija

| Iestatījums | Noklusējums    | Konfigurējams, izmantojot      |
| ----------- | -------------- | ------------------------------ |
| `timeout`   | `30000` (30 s) | `skillExecutor.setTimeout(ms)` |

> **Svarīgi** : izpildītājs ir viens —, kas izsauc `setTimeout()` ietekmē visas turpmākās izsaukšanas globāli. Katras prasmes noildze pašlaik netiek atbalstīta; ja jums ir nepieciešami dažādi taimauts katrai prasmei, iesniedziet atsevišķus procesus vai norādiet izpildītāju.

### Statusa vērtības

No `src/lib/skills/types.ts`:

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **Piezīme** : `TIMEOUT` statuss ir definēts sarakstā, bet ir** faktiski nav rakstīts uz DB** Pašreizējā izpildītāja ieviešanas — taimauta virsma tiek parādīta kā `ERROR` ar ziņojumu `"Skill execution timed out"`. Statusa saraksts ir rezervēts izmantošanai nākotnē.

### Izpildes pārbaude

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

### Rīcības mēģinājums vēlreiz

Izpildītājs nemēģina vēlreiz. Tās `execute()` metode veic vienu mēģinājumu. `maxRetries` joprojām ir prasmju konfigurācijas lauks (`SkillConfigSchema` in `src/lib/skills/schemas.ts`, noklusējuma `3`), bet izpildītājs to nelasa.

Pagaidām mēģinājumi ir jāievieš pašā prasmju apstrādātājā. Iebūvētās prasmes tiek reģistrētas pret izpildītāju (piem., `registerBuiltinSkills(executor)`); Neatkarīgi no tā, kurš apstrādātājs jūs reģistrējat, tas var ietīt savu atkārtošanas cilpu:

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

## Detalizēts SkillMode apraksts

`SkillMode` uzskaitījums (`src/lib/skills/types.ts`) nosaka, **kad un kā** tiek izsauktas prasmes:

```ts
enum SkillMode {
  AUTO = "auto", // LLM izlemj, kad izsaukt prasmi
  MANUAL = "manual", // Tiek izsaukta tikai pēc skaidra lietotāja pieprasījuma
  HYBRID = "hybrid", // AUTO vērtēšana + manuāla ignorēšana
}
```

> **Piezīme**: Koda bāzē ir definēts `SkillMode` (AUTO/MANUAL/HYBRID), savukārt laukam `Skill.mode` tiek izmantota cita forma (`"on" | "off" | "auto"`). Tie ir saistīti, bet nav identiski — `SkillMode` ir paredzēts izpildītāja politikai, bet `Skill.mode` — katras prasmes iespējošanai.

### Kad izmantot katru režīmu

| Režīms   | LLM darbība                                                                  | Lietošanas gadījums                                             |
| -------- | ---------------------------------------------------------------------------- | --------------------------------------------------------------- |
| `AUTO`   | LLM var izsaukt prasmi, kad uzskata to par nepieciešamu                      | Vispārēja lietojuma prasmes (failu lasīšana, HTTP pieprasījumi) |
| `MANUAL` | LLM nevar izsaukt prasmi; to izsauc tikai tiešs `executeSkill` API izsaukums | Sensitīvas darbības (rakstīšana datubāzē, maksājumi)            |
| `HYBRID` | LLM var ieteikt prasmi; lietotājam tā ir jāapstiprina                        | Prasmes, kurām ir blakusefekti, bet kuras nav bīstamas          |

### AUTO vērtēšana

Kad ir aktīvs režīms `AUTO`, katra kandidātprasme tiek novērtēta attiecībā pret pieprasījuma
kontekstu, izmantojot `scoreAutoSkill()` failā `src/lib/skills/injection.ts` — tā ir aditīva
veselu skaitļu punktu sistēma (prasmes nosaukuma atbilstība, nosaukuma/birku/apraksta pilnvaru pārklāšanās,
fona iemesla norādes, nodrošinātāja norādes bonuss/sods). Piecas visaugstāk novērtētās
`AUTO_MAX_SKILLS = 5` prasmes ar `score >= AUTO_MIN_SCORE = 3` tiek ievadītas kā
izsaucami rīki; vienāda rezultāta gadījumā secību nosaka pēc `installCount`, pēc tam — pēc nosaukuma. Pilno punktu tabulu
skatiet iepriekš šajā dokumentā sadaļā [**Rīku shēmas ģenerēšana → AUTO vērtēšana**](#auto-scoring);
nav decimālskaitļa `0.6` veida sliekšņa, un failā `registry.ts` netiek veikta vērtēšana.

---

## Iebūvēts prasmju katalogs

OmniRoute piegādā ar izstrādātu iebūvēto prasmju kopumu (`src/lib/skills/builtins.ts`). Visizplatītākie:

### Citas iebūvētās kategorijas

| Kategorija | Prasmes                                     | Režīms |
| ---------- | ------------------------------------------- | ------ |
| Fails I/O  | `file_read`, `file_write`                   | AUTO   |
| HTTP       | `http_request`                              | AUTO   |
| Meklēt     | `web_search`                                | AUTO   |
| Code Exec  | `eval_code` (smilškastes JavaScript/Python) | HYBRID |
| Sistēma    | `execute_command` (smilškastes CLI izpilde) | MANUAL |

### Pielāgotas prasmes pievienošana

Skatiet [Plugin SDK & Skills Integration](./PLUGIN_SDK.md), lai uzzinātu, kā pievienot pielāgotas prasmes, izmantojot spraudņu sistēmu.

---

## Skatiet arī

- [MCP-SERVER.md](./MCP-SERVER.md) — MCP rīku reģistrācija un transporti
- [A2A-SERVER.md](./A2A-SERVER.md) — A2A uzdevumu dzīves cikls un prasmju maršrutēšana
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — lietotājiem paredzēts ievads
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — pieprasījumu apstrādes konveijers un komponentu karte
- Avots: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- Testi: `src/lib/skills/__tests__/integration.test.ts`

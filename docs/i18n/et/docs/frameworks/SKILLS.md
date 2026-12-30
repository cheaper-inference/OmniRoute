# Skills Framework (Eesti)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **Tõe allikas:** `src/lib/skills/` `src/app/api/skills/`

OmniRoute tutvustab laiendatavat oskuste raamistikku, mis võimaldab keelemudelitel (ja operaatoritel) koostada korduvkasutatavaid võimalusi — failisüsteemi lugemistest ja HTTP taotlustest kuni liivakasti koodi täitmise ja kureeritud turuoskusteni.

Oskus on versioonistatud, skeemi määratletud tööüksus. OmniRoute saab sisestada väljaminevatesse päringutesse tööriistade definitsioonidena oskusi, pealt kuulata mudelist tagasitulevaid tööriistakutseid, käivitada sobitustöötleja ja mittevoogedastuspäringute puhul, kui serverile kuuluv tööriistasilmus on sisse lülitatud, suunata tulemuse mudelisse tagasi, et vestlus saaks jätkuda (vt [Streaming ja Server-Owned Tool Loop](#streaming-and-the-server-owned-tool-loop) ). Mudel ei näe kunagi rakendust — ainult tööriista liidest.

---

## Agendi oskused vs kõikvõimalikud oskused

OmniRoute on kaks erinevat, kuid üksteist täiendavat oskuste süsteemi:

| Mõõtmed          | **Omni oskused** (see dokument)                                                 | **Agendi oskused**                                                                               |
| :--------------- | :------------------------------------------------------------------------------ | :----------------------------------------------------------------------------------------------- |
| Eesmärk          | LLM tööriista sissepritse + liivakasti täitmine                                 | SKILL.md kataloog välisagentidele avastamiseks ja tarbimiseks                                    |
| Tõe allikas      | `src/lib/skills/` + turg                                                        | `src/lib/agentSkills/` + `skills/` kataloog                                                      |
| Käitusrežiim     | Sisestatakse väljaminevatesse päringutesse, täidetakse tööriistakõne sündmustel | Staatilise allahindluse kataloog + REST/MCP/A2A avastamise lõpp-punktid                          |
| Kes seda kasutab | OmniRoute ise (kombineeritud marsruutimine, sissetulevad LLM -kõned)            | Välised agendid, MCP kliendid, A2A orkestraatorid                                                |
| Count            | Muutuja (turupõhine)                                                            | 45 kataloogikirjet (23 API + 21 CLI + 1 konfiguratsioon)                                         |
| Vorming          | `SkillDefinition` koos tööriistaskeemiga + käitleja                             | `SKILL.md` frontmatter + markdown korpus                                                         |
| Avastus          | `/api/skills/*` REST + `omniroute_skills_*` MCP tööriistad                      | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP tööriistad + A2A `list-capabilities` |

**Omni oskused** on täitmismootor — mis määratlevad, mida OmniRoute _saab teha_, kui LLM käivitab tööriista.

**Agendi oskused** on dokumentatsioonikataloog — mida nad selgitavad välisagentidele _kuidas kasutada_ OmniRouteREST API ja CLI koos struktureeritud SKILL.md failidega, mida saab otse agendiviipadesse sisestada.

Agendi oskuste kataloogi, generaatori, MCP tööriistade ja A2A oskuste kohta vaadake [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## Mõisted

### Oskuste allikad

Samas registris eksisteerivad koos kolm oskuste allikat:

1. **Sisseehitatud oskused** (`src/lib/skills/builtins.ts`) — tarnitakse koos OmniRoute. Kirjeldage levinud juhtumeid:
   - `file_read`, `file_write` — API-võtme liivakasti tööruum `<DATA_DIR>/skills/workspaces/<hashed-key>/` all
   - `http_request` — väljaminev HTTP läbi `safeOutboundFetch` koos `guard: "public-only"`
   - `web_search` — ühendatav otsingupakkuja koos vahemällu salvestamisega (`executeWebSearch`)
   - `eval_code` — Dockeri liivakastiga `node` või `python` täitmine
   - `execute_command` — Dockeri liivakastiga kestakäsk
2. **SkillsMP** ( OmniRoute Marketplace) — saadi `https://skillsmp.com/api/v1/skills/search`. Nõuab seadetes `skillsmpApiKey`.
3. **SkillsSH** (`skills.sh` kogukonna kataloog) — on toodud kataloogist `https://skills.sh/api/search`. Autenti pole vaja; SKILL.md sisu tõmmatud GitHub toorest.

Üks "aktiivne pakkuja" juhib, millisest kataloogist armatuurlaud installib (`src/lib/skills/providerSettings.ts`). Lülitage see alla** Seaded → Mälu ja oskused** . Vaikimisi: `skillsmp`.

### Oskuste identiteet

Oskusi sisestab `name@version` mälusiseses registris (`src/lib/skills/registry.ts`). Versioon peab olema semver (`^\d+\.\d+\.\d+$`). `resolveVersion()` saab aru `^`, `~`, `>`, `>=`, `<`, `<=`, `==` ja täpse vaste piirangutest.

### Oskuste režiim

Igal oskusel on käitusrežiim, mis juhib selle sisestamist:

| Režiim | Käitumine                                                                                                   |
| ------ | ----------------------------------------------------------------------------------------------------------- |
| `on`   | Alati süstitakse tööriista määratlusena                                                                     |
| `off`  | Pole kunagi süstitud, pole kunagi käivitatav                                                                |
| `auto` | Hindatakse sissetuleva päringu vastu; süstitakse ainult siis, kui skoor on ≥ `AUTO_MIN_SCORE` (vaikimisi 3) |

`auto` on turule installitud oskuste vaikeseade. `enabled=true` ja `mode="off"` koos tähendavad "registreeritud, kuid mitteaktiivset" — `enabled` ümberlülitamine pärandveeru kaudu tõrjub ka `mode` nii et vanemad kooditeed jäävad järjepidevaks (`src/app/api/skills/[id]/route.ts`).

Oskused sisestatakse ainult taotlustesse, mida OmniRoute ei tööta voogesituseta, nii et `"stream": true` -ga päring tavaliselt ei saada ühtegi, olenemata režiimist. Vt [Streaming ja serveri omanduses olev tööriistasilmus](#streaming-and-the-server-owned-tool-loop).

### Olek (hukkamised)

Oskuste täitmisi jälgitakse `skill_executions` tabelis järgmiste olekutega (`src/lib/skills/types.ts`):

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### Registri vahemälu

`SkillRegistry` on üksik 60-sekundilise TTL vahemäluga (`registry.ts:14`). `loadFromDatabase()` on idempotentne ja eemaldab samaaegsed kõned `pendingLoad` kaudu. Igasugune kirjutamine (`register`/`unregister`/`unregisterById`) muudab vahemälu kehtetuks. Otsige versioone `getSkillVersions(name)` ja `resolveVersion(name, constraint)` kaudu.

### Pakkuja-teadlik süstimine

`injectSkills()` `src/lib/skills/injection.ts` on sisenemispunkt, mis muudab registreeritud oskused pakkujaspetsiifilisteks tööriistade määratlusteks:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

Tööriista nimi on kodeeritud kui `name@version`, et käitleja saaks valida õige versiooni, kui mudel seda tagasi kutsub.

### AUTO punktiarvestus

Kui `mode="auto"`, hinnatakse iga kandidaadi oskust taotluse kontekstis (`scoreAutoSkill()` in `injection.ts`):

| Signaal                                         | Punktid         |
| ----------------------------------------------- | --------------- |
| Oskuse nimi kuvatakse kontekstis sõna-sõnalt    | +6              |
| Iga nimemärk vastab kontekstimärgile            | +2              |
| Iga sildi alamstring vastab kontekstile         | +3              |
| Iga kirjelduse tunnus vastab kontekstile        | +1              |
| Taustapõhjus ühtib nimemärgiga                  | + 2 märgi kohta |
| Tausta põhjus ühtib sildiga                     | + 2 märgi kohta |
| Pakkuja vihje siltides vastab päringu pakkujale | +2 / −2         |

Süstitakse `score >= AUTO_MIN_SCORE = 3` -ga parimaid `AUTO_MAX_SKILLS = 5` oskusi. Sidemeid katkestab `installCount` (desc), seejärel tähestikuline nimi (`injection.ts:225-235`).

### Tööriist kõne pealtkuulamine

`handleToolCallExecution()` `src/lib/skills/interception.ts` -s kutsub vestluse töötleja välja pärast seda, kui ülesvool tagastab tööriista kutsumise vastuse:

1. `extractToolCalls()` loeb pakkujaspetsiifilisi kujundeid (OpenAI `tool_calls` / Vastused `function_call`, Anthropic `tool_use`, Gemini `functionCalls`).
2. Esmalt lahendatakse sisseehitatud tööriistade varjunimed (nt `omniroute_web_search` → `web_search`). Sisseehitatud töötlejad töötavad reas.
3. Kõik muu läheb läbi `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })`.
4. Tulemused liidetakse vastuseks tagasi: `tool_results` massiiv vestluse lõpuleviimisel, `function_call_output` üksused vastuses API ja lihtsad abiteksti plokid Anthropic -sõnumitel, kuna Anthropic aktsepteerib `tool_result` -plokke ainult kasutajate sõnumites. Erandiks on `omniroute_web_search`, millest saab `server_tool_use` + `web_search_tool_result` paar.

`customSkillExecutionEnabled` saab täitmiskontekstis seada väärtusele `false`, et võimaldada ainult sisseehitatud pealtkuulamist (mida kasutavad päringuteed, mis keelavad selgesõnaliselt kasutaja määratud töötlejad).

### Voogesitus ja serveri omanduses olev tööriistasilmus

Oskused ja sisseehitatud mälutööriistad sisestatakse ainult päringutesse, mida OmniRoute töötab mittevoogesitusena (`open-sse/handlers/chatCore/memorySkillsInjection.ts`). OmniRoute peatab tööriistakutsed ainult mittevoogedastusteel ja voogedastusklient käitab oma tööriistu ise, nii et `"stream": true` päringule ei sisestata tööriistu ja talle ei anta kunagi tööriista, mida ta pole deklareerinud. Erandiks on voogesituse vastuste API klient või Claude klient, mis on suunatud Cursor, mis deklareerib `web_search` tööriista, mille OmniRoute asendab oma tagavaraga: OmniRoute käivitab mittevoogesituse taotluse ja esitab lõpliku vastuse uuesti SSE (`open-sse/handlers/chatCore.ts`), seega järgib see alltoodud mittevoogesituse reegleid. Oskusi või mälu vajav voogedastusagent saab neid kutsuda MCP kaudu, kasutades `omniroute_skills_*` tööriistu (vt [MCP tööriistad](#mcp-tools) ) ja `omniroute_memory_*` -tööriistu.

Mittevoogedastuspäringu puhul sõltub see, mis juhtub pärast seda, kui mudel kutsub esile sisestatud oskuse, `SERVER_OWNED_TOOL_LOOP_ENABLED` funktsiooni lipust ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ), mis on vaikimisi välja lülitatud:

- **Lipp väljas (vaikimisi).** OmniRoute käivitab oskuse ja lisab tulemuse vastusele, nagu on kirjeldatud [jaotises Tööriista kõne pealtkuulamine](#tool-call-interception), kuid see ei kutsu mudelit uuesti, seega ei näe mudel kunagi tulemust. Vestluse lõpetamisel lõpeb vastus ikkagi mudeli tööriistakutsega (`finish_reason: "tool_calls"`) ja edastab väljundi `tool_results`. Jätkamiseks peab klient tulemuse ise tagasi saatma.
- **Lipp peal.** Vestluse lõpetamise (`/v1/chat/completions`) ja Anthropic sõnumite (`/v1/messages`) puhul saadab OmniRoute oskuste tulemused mudelile tagasi ja tagastab mudeli järgmise vastuse (`src/lib/skills/serverOwnedToolLoop.ts`). See teeb kuni 3 järelkõnet (`MAX_FOLLOW_UPS`) 120-sekundilise eelarve (`LOOP_BUDGET_MS`) piires. Silmus peatub varakult ja vastus kannab seni kogutud oskuste tulemusi, kui mudel kutsub välja ka kliendi deklareeritud tööriista, kui tööriista väljund jõuab oma suuruse piirini või kui järelmeetmete arv või ajaeelarve saab otsa.

Silmus töötab ainult nende kahe APIs jaoks. See ei tööta kunagi voogesituse taotluste ega vastuste API (`/v1/responses`) jaoks, olenemata sellest, mida lipp ütleb (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`). Selle voogesituse päringutel käitamist jälgitakse [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478).

---

## Dockeri liivakast

Sisseehitamata kooditeed (`eval_code`, `execute_command`) käitatakse Dockeris `SandboxRunner`i (`src/lib/skills/sandbox.ts`) kaudu. Iga konteiner käivitatakse järgmiste parameetritega:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (kui readOnly=true)
```

Vaikeväärtused (`SandboxRunner.DEFAULT_CONFIG`):

| Väli             | Vaikeväärtus    | Märkused                                                                 |
| ---------------- | --------------- | ------------------------------------------------------------------------ |
| `cpuLimit`       | 100 (= 0.1 CPU) | Enne parameetrile `--cpus` edastamist jagatakse 1000-ga                  |
| `memoryLimit`    | 256 MB          | Jäik piirang                                                             |
| `timeout`        | 30000 ms        | Pehme lõpetamine `SIGTERM`i ja käsu `docker kill` abil                   |
| `networkEnabled` | `false`         | Teisendatakse parameetriks `--network none`                              |
| `readOnly`       | `true`          | Juurfailisüsteem on kirjutuskaitstud; `/tmp` ja `/workspace` on tmpfs-id |

`SandboxRunner.kill(id)` ja `killAll()` on sulgemiseks avaldatud; töötavaid konteinereid jälgitakse muutujas `runningContainers: Map<string, ChildProcess>`.

### Liivakasti keskkonnamuutujad

Seadistatakse `process.env`i kaudu failis `src/lib/skills/builtins.ts`:

| Keskkonnamuutuja                  | Vaikeväärtus     | Otstarve                                                                  |
| --------------------------------- | ---------------- | ------------------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB) | Funktsioonide `file_read` ja `file_write` piirang                         |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`         | Funktsiooni `http_request` vastuse keha piirang                           |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`         | Kutsujale tagastatava stdout/stderr väljundi piirang                      |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`          | Liivakastikäskude vaikimisi ajalõpp; maksimaalselt 60 s                   |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`          | Väljuva liikluse põhilüliti. Kõnepõhiseks lubamiseks määra `1` või `true` |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (vt allpool)     | Komadega eraldatud Docker-tõmmiste lubatud loend                          |

Vaikimisi lubatud tõmmised: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`. Kõik `SKILLS_ALLOWED_SANDBOX_IMAGES`i kaudu lisatud tõmmised ühendatakse vaikeväärtustega; tundmatud tõmmised lükkab `normalizeImage()` tagasi.

> Märkus: eraldi keskkonnamuutujat `SKILLS_EXECUTION_TIMEOUT_MS` pole. Liivakastivälise töötleja ajalõpp on `SkillExecutor`is (`executor.ts:13`) püsivalt määratud väärtusele 30 s, kuid seda saab käitusajal `skillExecutor.setTimeout(ms)`i kaudu muuta.

### Tööruumi isoleerimine

`file_read` ja `file_write` lahendavad iga tee API-võtmepõhise tööruumi suhtes asukohas `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/`. Teekonna läbimine (`..`) ja keelatud segmendid (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) lükatakse tagasi enne mis tahes ketta sisend-/väljundtoimingut.

### HTTP turvatugevdus

`http_request` (`builtins.ts:257`):

- Meetodite lubatud loend: `GET, HEAD, POST, PUT, PATCH, DELETE`
- Blokeeritud väljaminevad päised: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- Ümbersuunamised on keelatud (`allowRedirect: false`)
- Marsruuditakse `safeOutboundFetch`i kaudu seadistusega `guard: "public-only"` (privaat- ja loopback-vahemikud on blokeeritud)
- Vastus kärbitakse mahuni `SKILLS_MAX_HTTP_RESPONSE_BYTES`; klient näeb väärtust `truncated: true`

---

## Salvestusruum

Skeem asub kahes migratsioonis:

- `src/lib/db/migrations/016_create_skills.sql` — põhitabelid `skills` ja `skill_executions`, indeksitega väljadel `(api_key_id, name)` ja `(skill_id, status, created_at)`.
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — lisab tabelisse `skills` väljad `mode`, `source_provider`, `tags` (JSON), `install_count`.

Väljale `skill_executions.status` rakendatakse piirangut andmebaasi tasemel: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`.

---

## REST API

Kõik lõpp-punktid asuvad `src/app/api/skills/` all. Haldamise lõpp-punktid (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`) nõuavad** juhtkonna aut** `requireManagementAuth()` kaudu. marketplace/install -vood kasutavad kergemat `isAuthenticated()` (seanss- või API klahv).

| Lõpp-punkt | meetod | Eesmärk |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | Loetlege registreeritud oskused. Toetab `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, lehekülgede jagamist |
| `/api/skills/[id]` | PUT | Värskendage `enabled` või `mode` |
| `/api/skills/[id]` | DELETE | Tühista registreerimine ID järgi |
| `/api/skills/install` | POST | Installige kohandatud oskus (töötleja koodi + skeem) |
| `/api/skills/marketplace` | GET | Otsi SkillsMP kataloogist (tagastab populaarsed vaikeväärtused, kui `q` on tühi) |
| `/api/skills/marketplace/install` | POST | Installige SkillsMP oskus (nõuab aktiivset pakkujat = `skillsmp`) |
| `/api/skills/skillssh` | GET | Otsige skills.sh kataloogist (`?q=&limit=`, piirang 100) |
| `/api/skills/skillssh/install` | POST | Installige skills.sh oskus (nõuab aktiivset pakkujat = `skillssh`) |
| `/api/skills/executions` | GET | Leheküljega hukkamisajalugu (`?apiKeyId=`) |
| `/api/skills/executions` | POST | Teostage registreeritud oskuste ad-hoc |

`POST /api/skills/executions` lõpp-punkt tagastab HTTP `503` koos `{ error: "Skills execution is disabled..." }`, kui `settings.skillsEnabled === false` (`executor.ts:42-45`). Operaatorid saavad pealülitit välja lülitada** Seadistused → AI** .

### Näide: installige kohandatud oskus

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

`handlerCode` string on a** töötleja nime otsing** — ei ole käivitatav kood. Täitja kaardistab selle `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`) kaudu. Marketplace'i installid salvestavad `SKILL.md` teksti sellele väljale: kui mudel kutsub sellist tööriista, tagastab OmniRoute selle teksti tööriista tulemusena, kuni 32 000 tähemärki ja koos märguandega selle kärpimise kohta. Suvalist kasutaja pakutavat allikat ei hinnata ja turult pärit koodi ei käivitata.

---

## MCP tööriistad

Neli MCP tööriista kapseldavad oskuste liidese (`open-sse/mcp-server/tools/skillTools.ts`). Need registreeritakse automaatselt MCP serveri käivitumisel.

| Tööriist                      | Kirjeldus                                                           |
| ----------------------------- | ------------------------------------------------------------------- |
| `omniroute_skills_list`       | Loetleb oskused; valikulised filtrid: `apiKeyId`, `name`, `enabled` |
| `omniroute_skills_enable`     | Lubab või keelab oskuse `skillId` alusel                            |
| `omniroute_skills_execute`    | Käivitab oskuse sisendandmetega                                     |
| `omniroute_skills_executions` | Hiljutiste käivituste ajalugu (vaikimisi 50, maksimaalselt 100)     |

Transpordi seadistamise ja ulatuste määramise kohta vaadake faili [MCP-SERVER.md](./MCP-SERVER.md).

---

## Uue sisseehitatud oskuse lisamine

1. **Määrake käitleja** `src/lib/skills/builtins.ts`. Allkiri: `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **Liivakasti kooditee?** Helista `sandboxRunner.run(image, command, env, sandboxConfig({...}))`. Kasutage lubatud nimekirja vastu `normalizeImage()`.
3. **Failisüsteemi tee?** Enne ketta puudutamist läbige alati `resolveWorkspacePath(input, context)`.
4. **Võrgukõne?** Kasutage `safeOutboundFetch` koos `guard: "public-only"`; desinfitseerige päised `sanitizeHeaders()` kaudu.
5. **Registreeru** lisades kirje `builtinSkills`.
6. **Juhtmega sisseehitatud tööriista varjunimed** (valikuline) in `BUILTIN_TOOL_ALIASES` (`interception.ts:23`), kui ülesvoolu mudel väljastab teistsugust nime.
7. **Testid** `src/lib/skills/__tests__/` (Vitest).

---

## Uue kohandatud (mittesisseehitatud) oskuse lisamine

1. Registreerige töötleja protsessi käivitumisel:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. Lisage oskus päringuga `POST /api/skills/install` (väli `handlerCode` peab vastama registreeritud töötleja nimele).
3. Seadke `mode` väärtuseks `on` või `auto` päringuga `PUT /api/skills/[id]`.

---

## Kasutussoovitused

- **Pealüliti:** `settings.skillsEnabled = false` blokeerib kõik käivitused ja tagastab HTTP `503` päringul `/api/skills/executions`. Register jätkab laadimist.
- **Piirake väljuvat liiklust:** jätke `SKILLS_SANDBOX_NETWORK_ENABLED` määramata (vaikeväärtus), et liivakast oleks täielikult võrgust isoleeritud. Kutsepõhine `networkEnabled: true` nõuab endiselt peavärava luba.
- **Lubage konkreetsed tõmmised:** lubatud üksuste loendi laiendamiseks määrake `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"`.
- **Auditeerige käivitusi:** `/dashboard/skills/executions` ja `omniroute_skills_executions` pärivad mõlemad tabelit `skill_executions`. Edukad käivitused sisaldavad välja `durationMs`; ebaõnnestunud käivitused sisaldavad välja `errorMessage`.
- **Vahemälu kehtetuks tunnistamine:** kutsuge pärast andmebaasi käsitsi muutmist välja `skillRegistry.invalidateCache()`; vastasel juhul oodake 60 s.
- **Anonüümne tööruum:** kui `apiKeyId` on tühi, räsitakse kõik kutsed samasse `"anonymous"` tööruumi — jagamist arvestav kood peaks alati edastama tegeliku võtme.

---

## Täitmise elutsükkel (v3.8.16 +)

`SkillExecutor` (`src/lib/skills/executor.ts`) on a** üksikud** mis haldab iga oskuse väljakutsumist. Selle elutsükli mõistmine on silumise ajalõppude, korduskatsete ja täitmisoleku jaoks ülioluline.

### 5-etapiline elutsükkel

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

### Vaikekonfiguratsioon

| Seadistamine | Vaikimisi     | Konfigureeritav kaudu          |
| ------------ | ------------- | ------------------------------ |
| `timeout`    | `30000` (30s) | `skillExecutor.setTimeout(ms)` |

> **Tähtis** : täitja on üksik — mis kutsub `setTimeout()` mõjutab kõiki järgnevaid kutsumisi globaalselt. Oskuspõhiseid ajalõppe praegu ei toetata; kui vajate oskuste kohta erinevaid aegumistähtajaid, esitage eraldi protsessid või ühendage täitja.

### Olekuväärtused

`src/lib/skills/types.ts`:

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **Märkus** : `TIMEOUT` olek on loendis määratletud, kuid on** tegelikult pole DB-sse kirjutatud** Praeguse täituri rakenduse — ajalõpud kuvatakse `ERROR` na sõnumiga `"Skill execution timed out"`. Olekuenum on reserveeritud edaspidiseks kasutamiseks.

### Hukkamiste kontrollimine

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

### Proovi käitumist uuesti

Täitja ei proovi uuesti. Selle `execute()` meetod teeb ühe katse. `maxRetries` on endiselt oskuste konfiguratsiooni väli (`SkillConfigSchema` in `src/lib/skills/schemas.ts`, vaikimisi `3`), kuid täitja ei loe seda.

Praegu tuleb korduskatsed rakendada oskuste töötleja enda sees. Sisseehitatud oskused registreeritakse täitja vastu (nt `registerBuiltinSkills(executor)`); olenemata sellest, milline töötleja registreerite, saab oma kordussilmuse mähkida:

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

## SkillMode üksikasjalikult

Enum `SkillMode` (`src/lib/skills/types.ts`) määrab, **millal ja kuidas** oskusi käivitatakse:

```ts
enum SkillMode {
  AUTO = "auto", // LLM otsustab, millal oskust kutsuda
  MANUAL = "manual", // Käivitatakse ainult kasutaja selgesõnalise taotluse korral
  HYBRID = "hybrid", // AUTO hindamine + käsitsi alistamine
}
```

> **Märkus**: Koodibaas määratleb `SkillMode`-i (AUTO/MANUAL/HYBRID), samas kui väli `Skill.mode` kasutab teistsugust kuju (`"on" | "off" | "auto"`). Need on seotud, kuid mitte identsed — `SkillMode` on täituri poliitika jaoks, `Skill.mode` aga üksikute oskuste lubamiseks või keelamiseks.

### Millal iga režiimi kasutada

| Režiim   | LLM-i käitumine                                                                         | Kasutusjuht                                                |
| -------- | --------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| `AUTO`   | LLM saab oskust kutsuda, kui peab seda vajalikuks                                       | Üldotstarbelised oskused (failide lugemine, HTTP-päringud) |
| `MANUAL` | LLM ei saa oskust kutsuda; selle käivitab ainult selgesõnaline `executeSkill` API kutse | Tundlikud toimingud (andmebaasi kirjutamine, maksed)       |
| `HYBRID` | LLM saab oskust soovitada; kasutaja peab selle kinnitama                                | Oskused, millel on kõrvalmõjud, kuid mis pole ohtlikud     |

### AUTO hindamine

Kui režiim `AUTO` on aktiivne, hinnatakse iga kandidaatoskuse sobivust päringu
kontekstiga funktsiooni `scoreAutoSkill()` abil failis `src/lib/skills/injection.ts` — see kasutab liitvat
täisarvulist punktisüsteemi (oskuse nime vaste, nime/sildi/kirjelduse sõnede kattuvus,
taustapõhjuse vihjed, pakkuja vihje boonus või trahv). Parimad
`AUTO_MAX_SKILLS = 5` oskust, mille `score >= AUTO_MIN_SCORE = 3`, lisatakse
kutsutavate tööriistadena; võrdse tulemuse korral otsustatakse esmalt `installCount`-i ja seejärel nime järgi. Täielikku punktitabelit vaadake selle
dokumendi varasemast jaotisest [**Tööriistaskeemi genereerimine → AUTO hindamine**](#auto-scoring);
ujukomaarvulist `0.6`-laadset lävendit ega `registry.ts`-i hindamist ei ole.

---

## Sisseehitatud oskuste kataloog

OmniRoute tarnib kureeritud sisseehitatud oskuste komplektiga (`src/lib/skills/builtins.ts`). Kõige levinumad:

### Muud sisseehitatud kategooriad

| Kategooria | Oskused                                      | Režiim |
| ---------- | -------------------------------------------- | ------ |
| Fail I/O   | `file_read`, `file_write`                    | AUTO   |
| HTTP       | `http_request`                               | AUTO   |
| Otsi       | `web_search`                                 | AUTO   |
| Code Exec  | `eval_code` (liivakastiga JavaScript/Python) | HYBRID |
| Süsteem    | `execute_command` (liivakastis CLI täitmine) | MANUAL |

### Kohandatud oskuse lisamine

Vaadake [Plugin SDK & Skills Integration](./PLUGIN_SDK.md), kuidas lisada kohandatud oskusi pluginasüsteemi kaudu.

---

## Vaata ka

- [MCP-SERVER.md](./MCP-SERVER.md) — MCP tööriistade registreerimine ja transpordid
- [A2A-SERVER.md](./A2A-SERVER.md) — A2A ülesannete elutsükkel ja oskuste suunamine
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — kasutajatele mõeldud sissejuhatus
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — päringute töötlusahel ja komponentide kaart
- Lähtekood: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- Testid: `src/lib/skills/__tests__/integration.test.ts`

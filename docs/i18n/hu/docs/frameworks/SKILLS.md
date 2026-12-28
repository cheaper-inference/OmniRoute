# Skills Framework (Magyar)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **Az igazság forrása:** `src/lib/skills/` és `src/app/api/skills/`

OmniRoute egy bővíthető Skills keretrendszert tesz lehetővé, amely lehetővé teszi a nyelvi modellek (és az operátorok) számára, hogy újrafelhasználható — képességeket állítsanak össze a fájlrendszer olvasásaitól és HTTP kérésétől a sandbox kódvégrehajtásig és a kurált piaci készségig.

A készség egy verziózott, séma által meghatározott munkaegység. OmniRoute képességeket eszközdefinícióként illeszthet be a kimenő kérésekbe, elfoghatja a modellből visszaérkező eszközhívásokat, futtathatja a megfelelő kezelőt, és a nem streamelési kérelmek esetén a szerver tulajdonában lévő eszközhurok bekapcsolásával visszacsatolhatja az eredményt a modellbe, hogy a beszélgetés folytatódhasson (lásd: [Streaming és a szerver által birtokolt eszközhurok](#streaming-and-the-server-owned-tool-loop) ). A modell soha nem látja a megvalósítást — csak az eszköz interfészt.

---

## Agent Skills vs Omni Skills

OmniRoute két különálló, de egymást kiegészítő képességrendszerrel rendelkezik:

| Dimenzió           | **Omni készségek** (ez a doksi)                                      | **Ügynöki készségek**                                                                            |
| :----------------- | :------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------- |
| Cél                | LLM szerszámbefecskendezés + sandbox kivitelezés                     | SKILL.md katalógus külső ügynökök felfedezéséhez és fogyasztásához                               |
| Az igazság forrása | `src/lib/skills/` + piactér                                          | `src/lib/agentSkills/` + `skills/` könyvtár                                                      |
| Futási mód         | Beszúrva a kimenő kérésekbe, végrehajtva az eszközhívási eseményeken | Statikus leértékelési katalógus + REST/MCP/A2A felderítési végpontok                             |
| Ki használja       | maga OmniRoute (kombinált útválasztás, bejövő LLM hívások)           | Külső ügynökök, MCP ügyfelek, A2A hangszerelők                                                   |
| Gróf               | Változó (piac által vezérelt)                                        | 45 katalógusbejegyzés (23 API + 21 CLI + 1 konfiguráció)                                         |
| Formátum           | `SkillDefinition` szerszámséma + kezelővel                           | `SKILL.md` frontmatter + markdown body                                                           |
| Felfedezés         | `/api/skills/*` REST + `omniroute_skills_*` MCP                      | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP szerszámok + A2A `list-capabilities` |

**Omni készségek** a végrehajtó motor — ezek határozzák meg, hogy OmniRoute mit tehet_, amikor a LLM meghív egy eszközt.

**Ügynöki készségek** Ezek a — dokumentációkatalógusok, amelyeket elmagyaráznak a külső ügynököknek, _hogyan kell használni_ OmniRouteREST API és CLI fájljait, strukturált SKILL.md fájlokkal, amelyek közvetlenül betáplálhatók az ügynökpromptokhoz.

Az Agent Skills katalógusról, a generátorról, MCP eszközökről és A2A készségekről lásd [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## Fogalmak

### Képességforrások

A készségek három forrása létezik ugyanabban a nyilvántartásban:

1. **Beépített készségek** (`src/lib/skills/builtins.ts`) — OmniRoute együtt szállítva. Ismertesse a gyakori eseteket:
   - `file_read`, `file_write` — API-kulcsonkénti sandbox munkaterület a `<DATA_DIR>/skills/workspaces/<hashed-key>/` alatt
   - `http_request` — kimenő HTTP `safeOutboundFetch` keresztül `guard: "public-only"`
   - `web_search` — csatlakoztatható keresőszolgáltató gyorsítótárazással (`executeWebSearch`)
   - `eval_code` — Docker-sandboxos `node` vagy `python` végrehajtás
   - `execute_command` — Docker-sandbox héjparancs
2. **SkillsMP** (a OmniRoute piactér) — letöltve `https://skillsmp.com/api/v1/skills/search`-ből. `skillsmpApiKey` szükséges a Beállításokban.
3. **SkillsSH** (`skills.sh` közösségi katalógus) — letöltve `https://skills.sh/api/search` ből. Nincs szükség hitelesítésre; SKILL.md tartalom GitHub nyersből húzva.

Egyetlen „aktív szolgáltató” szabályozza, hogy melyik katalógusból telepítse a műszerfalat (`src/lib/skills/providerSettings.ts`). Váltsd alá** Beállítások → Memória és készségek** . Alapértelmezés: `skillsmp`.

### Skill Identity

A készségeket `name@version` kulcsolja a memórián belüli beállításjegyzékben (`src/lib/skills/registry.ts`). A verziónak semver (`^\d+\.\d+\.\d+$`) kell lennie. `resolveVersion()` megérti `^`, `~`, `>`, `>=`, `<`, `<=`, `==` és a pontos egyezés megszorításait.

### Ügyességi mód

Minden képességnek van egy futásidejű módja, amely szabályozza, hogy mikor kerül beadásra:

| Mód    | Viselkedés                                                                                       |
| ------ | ------------------------------------------------------------------------------------------------ |
| `on`   | Mindig szerszámdefinícióként befecskendezve                                                      |
| `off`  | Soha nem injektált, soha nem futtatható                                                          |
| `auto` | Pontozás a bejövő kérésre; csak akkor fecskendezik be, ha ≥ `AUTO_MIN_SCORE` (alapértelmezett 3) |

`auto` a piactéren telepített készségek alapértelmezett értéke. `enabled=true` és `mode="off"` együtt azt jelenti, hogy "regisztrált, de inaktív" — `enabled` átváltása a legacy oszlopon keresztül, `mode` is ütközik, így a régebbi kódútvonalak konzisztensek maradnak (`src/app/api/skills/[id]/route.ts`).

A készségek csak azokban a kérésekben vannak beillesztve, amelyekben OmniRoute nem adatfolyamot fut, így `"stream": true` vel rendelkező kérések általában nem kapnak semmit, bármilyen mód is legyen. Lásd [: Streaming és a szerver tulajdonában lévő eszközhurok](#streaming-and-the-server-owned-tool-loop).

### Állapot (végrehajtások)

A készségek végrehajtását a `skill_executions` táblázat követi nyomon a következő állapotokkal (`src/lib/skills/types.ts`):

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

`SkillRegistry` egy szingli 60 másodperces TTL gyorsítótárral (`registry.ts:14`). `loadFromDatabase()` idempotens, és `pendingLoad` keresztül megszünteti a párhuzamos hívásokat. Bármilyen írás (`register`/`unregister`/`unregisterById`) érvényteleníti a gyorsítótárat. Keresse meg a verziókat `getSkillVersions(name)` és `resolveVersion(name, constraint)` segítségével.

### Szolgáltató-tudatos injekció

`injectSkills()` `src/lib/skills/injection.ts` -ben az a belépési pont, amely a regisztrált készségeket szolgáltató-specifikus eszközdefiníciókká alakítja:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

A szerszám neve `name@version` kódolású, így a kezelő kiválaszthatja a megfelelő verziót, amikor a modell visszahívja.

### AUTO Pontozás

Amikor `mode="auto"`, minden jelölt készséget a kéréskörnyezethez viszonyítva pontoznak (`scoreAutoSkill()` in `injection.ts`):

| Jel                                                              | Pontok          |
| ---------------------------------------------------------------- | --------------- |
| A készség neve szó szerint megjelenik a szövegkörnyezetben       | +6              |
| Minden névjogkivonat megegyezik egy kontextusjogkivonattal       | +2              |
| Minden címke részkarakterlánc megfelel a kontextusnak            | +3              |
| Minden leírási token megfelel a kontextusnak                     | +1              |
| A háttér oka megegyezik egy névtokennel                          | + 2 tokenenként |
| A háttér oka megegyezik egy címkével                             | + 2 tokenenként |
| A szolgáltatói tipp a címkékben megegyezik a kérésszolgáltatóval | +2 / −2         |

A legjobb `AUTO_MAX_SKILLS = 5` készségeket `score >= AUTO_MIN_SCORE = 3` vel beadják. A kötelékeket `installCount` (desc), majd az alfabetikus név (`injection.ts:225-235`) szakítja meg.

### Eszközhívás elfogása

`src/lib/skills/interception.ts` ben lévő `handleToolCallExecution()` a chatkezelő hívja meg, miután az upstream eszközhívási választ ad vissza:

1. `extractToolCalls()` beolvassa a szolgáltató-specifikus alakzatokat (OpenAI `tool_calls` / Válaszok `function_call`, Anthropic `tool_use`, Gemini `functionCalls`).
2. Először a beépített eszközálnevek (pl. `omniroute_web_search` → `web_search`) kerülnek feloldásra. A beépített kezelők sorban futnak.
3. Bármi más `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })` keresztül vezet.
4. Az eredmények visszakerülnek a válaszba: egy `tool_results` tömb a csevegés befejezéseinél, `function_call_output` elemek a Válaszok API részen, és egyszerű segédszöveg blokkok Anthropic üzeneteknél, mivel Anthropic csak felhasználói üzenetekben fogadja el `tool_result` blokkokat. A kivétel a `omniroute_web_search`, amely `server_tool_use` + `web_search_tool_result` pár lesz.

`customSkillExecutionEnabled` a végrehajtási környezetben `false` -re állítható, hogy csak a beépített elfogást engedélyezze (ezt olyan kérési útvonalak használják, amelyek kifejezetten letiltják a felhasználó által definiált kezelőket).

### Streaming és a szerver tulajdonában lévő eszközhurok

A készségek és a beépített memóriaeszközök csak olyan kérésekbe kerülnek beillesztésre, amelyeket OmniRoute nem streamel (`open-sse/handlers/chatCore/memorySkillsInjection.ts`) futtat. OmniRoute csak a nem streaming útvonalon fogja el az eszközhívásokat, és a streaming kliens maga futtatja az eszközeit, így `"stream": true` vel rendelkező kérés nem kap beinjektált eszközöket, és soha nem ad át olyan eszközt, amelyet nem deklarált. A kivétel a streaming Responses API kliens, vagy a Cursor irányított Claude kliens, amely egy `web_search` eszközt deklarál, OmniRoute lecseréli a saját tartalékát: OmniRoute lefut, amely nem adatfolyamot kér, és a végső választ SSE ként (`open-sse/handlers/chatCore.ts`) játssza le, tehát követi az alábbi, nem adatfolyam-továbbítási szabályokat. A készségeket vagy memóriát igénylő streaming ügynök ehelyett MCP en keresztül hívhatja őket a `omniroute_skills_*` eszközökkel (lásd [MCP Tools](#mcp-tools) ) és a `omniroute_memory_*` eszközökkel.

Nem streamelési kérés esetén az, hogy mi történik azután, hogy a modell meghív egy beadott képességet, a `SERVER_OWNED_TOOL_LOOP_ENABLED` funkciójelzőtől ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ) függ, amely alapértelmezés szerint ki van kapcsolva:

- **Flag off (default).** OmniRoute lefuttatja a készségeket, és hozzáadja az eredményt a válaszhoz, amint azt [a Tool Call Interception című](#tool-call-interception) részben leírtuk, de nem hívja meg újra a modellt, így a modell soha nem látja az eredményt. A csevegés befejezésekor a válasz továbbra is a modell eszközhívásával (`finish_reason: "tool_calls"`) végződik, és a kimenetet `tool_results`-ben viszi tovább. A folytatáshoz az ügyfélnek magának kell visszaküldenie az eredményt.
- **Flag on.** A Chat Completions (`/v1/chat/completions`) és Anthropic Messages (`/v1/messages`) esetén OmniRoute visszaküldi a készségek eredményeit a modellnek, és visszaadja a modell következő válaszát (`src/lib/skills/serverOwnedToolLoop.ts`). Legfeljebb 3 utóhívást (`MAX_FOLLOW_UPS`) kezdeményez 120 másodperces költségvetésen belül (`LOOP_BUDGET_MS`). A hurok korán leáll, és a válasz az eddig összegyűjtött készségeredményeket hordozza, amikor a modell a kliens által deklarált eszközt is meghívja, amikor az eszköz kimenete eléri a mérethatárt, vagy ha a követési számlálás vagy az időkeret lejár.

A ciklus csak erre a két APIs fut. Soha nem fut streaming kérésekre vagy a Responses API (`/v1/responses`) esetén, bármit is mond a jelző (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`). A streaming kéréseken való futtatását [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478) követi.

---

## Docker-homokozó

A nem beépített kódútvonalak (`eval_code`, `execute_command`) Dockerben futnak a `SandboxRunner` (`src/lib/skills/sandbox.ts`) segítségével. Minden konténer a következő beállításokkal indul:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (amikor readOnly=true)
```

Alapértelmezések (`SandboxRunner.DEFAULT_CONFIG`):

| Mező             | Alapértelmezés  | Megjegyzések                                                          |
| ---------------- | --------------- | --------------------------------------------------------------------- |
| `cpuLimit`       | 100 (= 0,1 CPU) | 1000-rel osztva a `--cpus` paraméternek való átadás előtt             |
| `memoryLimit`    | 256 MB          | Szigorú korlát                                                        |
| `timeout`        | 30000 ms        | Kíméletes leállítás `SIGTERM`, majd `docker kill` segítségével        |
| `networkEnabled` | `false`         | Ebből `--network none` lesz                                           |
| `readOnly`       | `true`          | A gyökérfájlrendszer csak olvasható; a `/tmp` és a `/workspace` tmpfs |

A `SandboxRunner.kill(id)` és a `killAll()` elérhető a leállításhoz; a futó konténereket a `runningContainers: Map<string, ChildProcess>` követi nyomon.

### Homokozó környezeti változói

A `process.env` segítségével konfigurálhatók a `src/lib/skills/builtins.ts` fájlban:

| Környezeti változó                | Alapértelmezés   | Cél                                                                                            |
| --------------------------------- | ---------------- | ---------------------------------------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB) | Korlát a `file_read` és a `file_write` számára                                                 |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`         | Korlát a `http_request` válaszának törzsére                                                    |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`         | A hívónak visszaadott stdout/stderr korlátja                                                   |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`          | Homokozóban futó parancsok alapértelmezett időkorlátja; legfeljebb 60 s                        |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`          | A kimenő forgalom főkapcsolója. Állítsa `1` vagy `true` értékre a hívásonkénti engedélyezéshez |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (lásd alább)     | Docker-lemezképek vesszővel elválasztott engedélyezési listája                                 |

Alapértelmezetten engedélyezett lemezképek: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`. A `SKILLS_ALLOWED_SANDBOX_IMAGES` segítségével megadott kiegészítések egyesülnek az alapértelmezésekkel; a `normalizeImage()` elutasítja az ismeretlen lemezképeket.

> Megjegyzés: nincs külön `SKILLS_EXECUTION_TIMEOUT_MS` környezeti változó. A homokozón kívüli kezelő időkorlátja 30 s értékre van rögzítve a `SkillExecutor` osztályban (`executor.ts:13`), de futásidőben felülírható a `skillExecutor.setTimeout(ms)` segítségével.

### Munkaterület elkülönítése

A `file_read` és a `file_write` minden elérési utat egy API-kulcsonkénti munkaterülethez viszonyítva old fel a `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/` helyen. Az elérésiút-bejárást (`..`) és a tiltott szegmenseket (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) minden lemezművelet előtt elutasítja.

### HTTP-megerősítés

`http_request` (`builtins.ts:257`):

- Engedélyezett metódusok listája: `GET, HEAD, POST, PUT, PATCH, DELETE`
- Letiltott kimenő fejlécek: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- Az átirányítások le vannak tiltva (`allowRedirect: false`)
- A `safeOutboundFetch` függvényen keresztül, `guard: "public-only"` beállítással irányítva (a privát/visszacsatolási tartományok blokkolva vannak)
- A válasz a `SKILLS_MAX_HTTP_RESPONSE_BYTES` értékénél csonkolódik; a kliens a `truncated: true` értéket látja

---

## Adattárolás

A séma két migrációban található:

- `src/lib/db/migrations/016_create_skills.sql` — az alapvető `skills` és `skill_executions` táblák, `(api_key_id, name)` és `(skill_id, status, created_at)` indexekkel.
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — hozzáadja a `mode`, `source_provider`, `tags` (JSON) és `install_count` mezőket a `skills` táblához.

A `skill_executions.status` értékét adatbázisszintű megszorítás korlátozza: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`.

---

## REST API

Minden végpont `src/app/api/skills/` alatt él. A felügyeleti végpontok (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`) megkövetelik** menedzsment hitelesítés** `requireManagementAuth()` keresztül. A marketplace/install folyamok a könnyebb `isAuthenticated()` (munkamenet vagy API billentyű) használják.

| Végpont | Módszer | Cél |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | Sorolja fel a regisztrált készségeket. Támogatja `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, oldalszámozást |
| `/api/skills/[id]` | PUT | Frissítse `enabled` vagy `mode` |
| `/api/skills/[id]` | DELETE | Regisztráció törlése azonosítóval |
| `/api/skills/install` | POST | Egyéni készség telepítése (kezelőkód + séma) |
| `/api/skills/marketplace` | GET | Keresés a SkillsMP katalógusban (a népszerű alapértelmezett értékeket adja vissza, ha `q` üres) |
| `/api/skills/marketplace/install` | POST | Telepítsen egy SkillsMP képességet (aktív = `skillsmp` szolgáltató szükséges) |
| `/api/skills/skillssh` | GET | Keresés a skills.sh katalógusban (`?q=&limit=`, 100-ra korlátozva) |
| `/api/skills/skillssh/install` | POST | Telepítsen egy skills.sh képességet (aktív = `skillssh` szolgáltató szükséges) |
| `/api/skills/executions` | GET | Lapszámozott végrehajtási előzmények (`?apiKeyId=`) |
| `/api/skills/executions` | POST | Regisztrált készség ad-hoc végrehajtása |

A `POST /api/skills/executions` végpont HTTP `503` adja vissza `{ error: "Skills execution is disabled..." }` vel, amikor `settings.skillsEnabled === false` (`executor.ts:42-45`). A kezelők elfordíthatják a főkapcsolót** Beállítások → AI** .

### Példa: egyéni készség telepítése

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

A `handlerCode` karakterlánc a** kezelőnév keresése** — nem futtatható kód. A végrehajtó leképezi `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`) keresztül. A Marketplace-telepítések ehelyett a `SKILL.md` szöveget tárolják ebben a mezőben: amikor a modell egy ilyen eszközt hív meg, OmniRoute ezt a szöveget adja vissza az eszköz eredményeként, legfeljebb 32 000 karakter hosszúságban, és a csonkolásra vonatkozó megjegyzéssel. Az önkényes, felhasználó által biztosított forrás nem kerül értékelésre, és a piactérről származó kód sem kerül végrehajtásra.

---

## MCP-eszközök

Négy MCP-eszköz burkolja a képességfelületet (`open-sse/mcp-server/tools/skillTools.ts`). Az MCP-kiszolgáló indulásakor automatikusan regisztrálva lesznek.

| Eszköz                        | Leírás                                                                 |
| ----------------------------- | ---------------------------------------------------------------------- |
| `omniroute_skills_list`       | Képességek listázása, opcionális szűrők: `apiKeyId`, `name`, `enabled` |
| `omniroute_skills_enable`     | Képesség engedélyezése/letiltása `skillId` alapján                     |
| `omniroute_skills_execute`    | Képesség végrehajtása bemeneti hasznos adattal                         |
| `omniroute_skills_executions` | Legutóbbi végrehajtások előzményei (alapértelmezés: 50, maximum: 100)  |

Az átviteli beállításokat és a hatókör-hozzárendeléseket lásd az [MCP-SERVER.md](./MCP-SERVER.md) fájlban.

---

## Új beépített készség hozzáadása

1. **Határozza meg a kezelőt** `src/lib/skills/builtins.ts`. Aláírás: `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **Sandbox kódútvonal?** Hívd `sandboxRunner.run(image, command, env, sandboxConfig({...}))`. Használja `normalizeImage()` az engedélyezési lista ellen.
3. **Fájlrendszer elérési útja?** A lemez megérintése előtt mindig menjen át `resolveWorkspacePath(input, context)`.
4. **Hálózati hívás?** Használja `safeOutboundFetch` t `guard: "public-only"`; fertőtlenítse a fejléceket `sanitizeHeaders()` segítségével.
5. **Nyilvántartás** a `builtinSkills` bejegyzés hozzáadásával.
6. **Vezetékes beépített eszközálnevek** (opcionális) a `BUILTIN_TOOL_ALIASES` (`interception.ts:23`), ha az upstream modell más nevet ad ki.
7. **Tesztek** `src/lib/skills/__tests__/` (Vitest).

---

## Egyéni (nem beépített) képesség hozzáadása

1. Regisztrálja a kezelőt a folyamat indulásakor:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. Illessze be a képességet a `POST /api/skills/install` végponton keresztül (a `handlerCode` mezőnek meg kell egyeznie a regisztrált kezelő nevével).
3. Állítsa a `mode` értékét `on` vagy `auto` értékre a `PUT /api/skills/[id]` végponton keresztül.

---

## Üzemeltetési tippek

- **Főkapcsoló:** a `settings.skillsEnabled = false` minden végrehajtást blokkol, és HTTP `503` választ ad az `/api/skills/executions` végponton. A regisztrációs adatbázis továbbra is betöltődik.
- **Kimenő forgalom korlátozása:** teljesen izolált sandboxoláshoz hagyja beállítatlanul a `SKILLS_SANDBOX_NETWORK_ENABLED` változót (ez az alapértelmezés). A hívásonkénti `networkEnabled: true` beállításhoz továbbra is szükséges a főkapu engedélyezése.
- **Meghatározott rendszerképek engedélyezése:** az engedélyezési lista kibővítéséhez állítsa be a `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"` változót.
- **Végrehajtások naplózása:** a `/dashboard/skills/executions` és az `omniroute_skills_executions` egyaránt a `skill_executions` táblát kérdezi le. A sikeres futások tartalmazzák a `durationMs` mezőt, a sikertelenek pedig az `errorMessage` mezőt.
- **Gyorsítótár érvénytelenítése:** manuális adatbázis-módosítások után hívja meg a `skillRegistry.invalidateCache()` függvényt; ellenkező esetben várjon 60 másodpercet.
- **Névtelen munkaterület:** ha az `apiKeyId` üres, minden hívás ugyanahhoz az `"anonymous"` munkaterülethez lesz leképezve — a megosztást figyelembe vevő kódnak mindig valódi kulcsot kell átadnia.

---

## Végrehajtási életciklus (v3.8.16 +)

A `SkillExecutor` (`src/lib/skills/executor.ts`) a** szingli** amely minden készséghívást kezel. Életciklusának megértése kritikus fontosságú az időtúllépések, az újrapróbálkozások és a végrehajtási állapot hibakeresése szempontjából.

### Az 5 szakaszos életciklus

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

### Alapértelmezett konfiguráció

| Beállítás | Alapértelmezett | keresztül konfigurálható       |
| --------- | --------------- | ------------------------------ |
| `timeout` | `30000` (30s)   | `skillExecutor.setTimeout(ms)` |

> **Fontos** : A végrehajtó egy szimpla —, amely `setTimeout()` hívja az összes későbbi hívásra globálisan. A készségenkénti időtúllépések jelenleg nem támogatottak; ha készségenként különböző időtúllépésekre van szüksége, küldjön be külön folyamatokat, vagy forgassa el a végrehajtót.

### Állapot értékek

A `src/lib/skills/types.ts`:

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **Jegyzet** : A `TIMEOUT` állapot a felsorolásban van meghatározva, de az** valójában nincs a DB írva** az aktuális végrehajtó implementáció által — időtúllépések `ERROR` jelennek meg a `"Skill execution timed out"` üzenettel. Az állapotlistát későbbi használatra fenntartjuk.

### Kivégzések ellenőrzése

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

### Viselkedés újrapróbálkozása

A végrehajtó nem próbálkozik újra. `execute()` módszere egyetlen kísérletet tesz. `maxRetries` továbbra is a skill config mezője (`SkillConfigSchema` in `src/lib/skills/schemas.ts`, default `3`), de a végrehajtó nem olvassa be.

Az újrapróbálkozásokat egyelőre magában a készségkezelőben kell megvalósítani. A beépített készségeket a végrehajtóval szemben regisztrálják (pl. `registerBuiltinSkills(executor)`); Bármelyik kezelőt is regisztrálja, becsomagolhatja a saját újrapróbálkozási ciklusát:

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

## A SkillMode részletesen

A `SkillMode` enum (`src/lib/skills/types.ts`) szabályozza, hogy a készségek **mikor és hogyan** kerülnek meghívásra:

```ts
enum SkillMode {
  AUTO = "auto", // Az LLM dönti el, mikor hívja meg a készséget
  MANUAL = "manual", // Csak kifejezett felhasználói kérésre kerül meghívásra
  HYBRID = "hybrid", // AUTO-pontozás + manuális felülbírálás
}
```

> **Megjegyzés**: A kódbázis definiálja a `SkillMode` (AUTO/MANUAL/HYBRID) típust, míg a `Skill.mode` mező más formátumot használ (`"on" | "off" | "auto"`). Kapcsolódnak egymáshoz, de nem azonosak — a `SkillMode` a végrehajtási házirendet határozza meg, míg a `Skill.mode` az egyes készségek engedélyezését szabályozza.

### Mikor melyik módot érdemes használni

| Mód      | Az LLM viselkedése                                                                | Felhasználási eset                                   |
| -------- | --------------------------------------------------------------------------------- | ---------------------------------------------------- |
| `AUTO`   | Az LLM meghívhatja a készséget, amikor szükségesnek ítéli                         | Általános célú készségek (fájlolvasás, HTTP-kérések) |
| `MANUAL` | Az LLM nem hívhatja meg a készséget; csak explicit `executeSkill` API-hívás teszi | Érzékeny műveletek (adatbázis-írások, fizetések)     |
| `HYBRID` | Az LLM javasolhatja a készséget; a felhasználónak meg kell erősítenie             | Mellékhatásokkal járó, de nem veszélyes készségek    |

### AUTO-pontozás

Amikor az `AUTO` mód aktív, a rendszer minden szóba jöhető készséget pontoz a kérés
kontextusa alapján a `src/lib/skills/injection.ts` fájlban található
`scoreAutoSkill()` segítségével — ez egy additív, egész számú pontrendszer
(készségnév-egyezés, a név/címkék/leírás tokenjeinek átfedése, háttérindoklási
utalások, szolgáltatói utalás bónusza/büntetése). A legjobb
`AUTO_MAX_SKILLS = 5`, `score >= AUTO_MIN_SCORE = 3` feltételnek megfelelő készség
hívható eszközként kerül beillesztésre; pontegyenlőség esetén az `installCount`,
majd a név dönt. A teljes ponttáblázatot lásd a dokumentum korábbi
[**Eszközséma generálása → AUTO-pontozás**](#auto-scoring) szakaszában; nincs lebegőpontos,
`0.6` jellegű küszöbérték, és a `registry.ts` sem végez pontozást.

---

## Beépített készségkatalógus

OmniRoute beépített készségek (`src/lib/skills/builtins.ts`) válogatott készletével szállítja. A leggyakoribbak:

### Egyéb beépített kategóriák

| Kategória | Készségek                                        | Mód    |
| --------- | ------------------------------------------------ | ------ |
| Fájl I/O  | `file_read`, `file_write`                        | AUTO   |
| HTTP      | `http_request`                                   | AUTO   |
| Keresés   | `web_search`                                     | AUTO   |
| Code Exec | `eval_code` (sandboxed JavaScript/Python)        | HYBRID |
| Rendszer  | `execute_command` (homokdobozos CLI végrehajtás) | MANUAL |

### Egyéni készség hozzáadása

Tekintse meg a [Plugin SDK & Skills Integration részt](./PLUGIN_SDK.md), hogy hogyan adhat hozzá egyéni készségeket a bővítményrendszeren keresztül.

---

## Lásd még

- [MCP-SERVER.md](./MCP-SERVER.md) — MCP-eszközök regisztrációja és átviteli módjai
- [A2A-SERVER.md](./A2A-SERVER.md) — az A2A-feladatok életciklusa és a készségek továbbítása
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — felhasználóknak szóló bevezetés
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — kérésfeldolgozási folyamat és komponens­térkép
- Forrás: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- Tesztek: `src/lib/skills/__tests__/integration.test.ts`

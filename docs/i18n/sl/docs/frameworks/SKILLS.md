# Skills Framework (Slovenščina)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **Vir resnice:** `src/lib/skills/` in `src/app/api/skills/`

OmniRoute razkriva razširljivo ogrodje spretnosti, ki jezikovnim modelom (in operaterjem) omogoča sestavljanje zmožnosti za večkratno uporabo — od branja datotečnega sistema in zahtev HTTP do izvajanja kode v peskovniku in kuriranih tržnih veščin.

Veščina je delovna enota z različico, definirana s shemo. OmniRoute lahko v odhodne zahteve vnese veščine kot definicije orodij, prestreže klice orodij, ki se vračajo iz modela, zažene ujemajoči se upravljalnik in pri nepretočnih zahtevah z vklopljeno zanko orodja v lasti strežnika vrne rezultat nazaj v model, da se lahko pogovor nadaljuje (glejte [Pretakanje in zanka orodja v lasti strežnika](#streaming-and-the-server-owned-tool-loop) ). Model nikoli ne vidi implementacije — samo vmesnik orodja.

---

## Spretnosti agenta proti Omni spretnostim

OmniRoute ima dva različna, a dopolnjujoča se sistema spretnosti:

| Dimenzija        | **Omni spretnosti** (ta dokument)                              | **Spretnosti agenta**                                                                 |
| :--------------- | :------------------------------------------------------------- | :------------------------------------------------------------------------------------ |
| Namen            | LLM tool injection + izvedba v peskovniku                      | SKILL.md katalog za zunanje agente za odkrivanje in uporabo                           |
| Vir resnice      | tržnica `src/lib/skills/` +                                    | `src/lib/agentSkills/` + `skills/`                                                    |
| Način delovanja  | Vbrizgano v odhodne zahteve, izvedeno ob dogodkih klica orodja | Končne točke odkrivanja statičnega kataloga markdown + REST/MCP/A2A                   |
| Kdo ga uporablja | sama OmniRoute (kombinirano usmerjanje, vhodni klici LLM )     | Zunanji agenti, odjemalci MCP, orkestratorji A2A                                      |
| štetje           | Spremenljivka (tržno usmerjena)                                | 45 kataloških vnosov (23 API + 21 CLI + 1 konfiguracija)                              |
| Oblika           | `SkillDefinition` z obdelovalcem + orodja                      | `SKILL.md` frontmatter + markdown body                                                |
| Odkritje         | `/api/skills/*` REST + `omniroute_skills_*` MCP                | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP + A2A `list-capabilities` |

**Omni spretnosti** so izvršilni mehanizem — ki določajo, kaj OmniRoute _lahko naredi_, ko LLM prikliče orodje.

**Spretnosti agenta** so dokumentacijski katalog — ki ga razlagajo zunanjim agentom _kako uporabljati_ OmniRouteREST API in CLI s strukturiranimi datotekami SKILL.md, ki jih je mogoče vnesti neposredno v pozive agenta.

Za katalog Agent Skills, generator, orodja MCP in spretnost A2A glejte [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## Koncepti

### Viri spretnosti

V istem registru soobstajajo trije viri veščin:

1. **Vgrajene veščine** (`src/lib/skills/builtins.ts`) — dostavljen z OmniRoute. Pokrijte običajne primere:
   - `file_read`, `file_write` — delovni prostor peskovnika na ključ API pod `<DATA_DIR>/skills/workspaces/<hashed-key>/`
   - `http_request` — odhodni HTTP prek `safeOutboundFetch` z `guard: "public-only"`
   - `web_search` — vtični ponudnik iskanja s predpomnjenjem (`executeWebSearch`)
   - `eval_code` — Izvedba `node` ali `python` v peskovniku Docker
   - `execute_command` — Ukaz lupine v peskovniku Docker
2. **SkillsMP** ( OmniRoute Marketplace) — pridobljen iz `https://skillsmp.com/api/v1/skills/search`. Zahteva `skillsmpApiKey` v nastavitvah.
3. **SkillsSH** (katalog skupnosti `skills.sh` ) — pridobljeno iz `https://skills.sh/api/search`. Avtorizacija ni potrebna; vsebina SKILL.md, pridobljena iz GitHub raw.

En sam "aktivni ponudnik" nadzoruje, iz katerega kataloga se namesti nadzorna plošča (`src/lib/skills/providerSettings.ts`). Preklopite ga spodaj** Nastavitve → Spomin in spretnosti** . Privzeto: `skillsmp`.

### Identiteta spretnosti

Spretnosti vnese `name@version` v register v pomnilniku (`src/lib/skills/registry.ts`). Različica mora biti semver (`^\d+\.\d+\.\d+$`). `resolveVersion()` razume `^`, `~`, `>`, `>=`, `<`, `<=`, `==` in omejitve natančnega ujemanja.

### Način spretnosti

Vsaka veščina ima način izvajanja, ki nadzoruje, kdaj je vbrizgana:

| Način  | Vedenje                                                                                           |
| ------ | ------------------------------------------------------------------------------------------------- |
| `on`   | Vedno vbrizgan kot definicija orodja                                                              |
| `off`  | Nikoli vbrizgano, nikoli izvedljivo                                                               |
| `auto` | Ocenjeno glede na dohodno zahtevo; vbrizgano samo, če je rezultat ≥ `AUTO_MIN_SCORE` (privzeto 3) |

`auto` je privzeta za veščine, nameščene na trgu. `enabled=true` in `mode="off"` skupaj pomenita "registrirano, a neaktivno". — preklopi `enabled` prek podedovanega stolpca tudi udari `mode` tako da starejše kodne poti ostanejo dosledne (`src/app/api/skills/[id]/route.ts`).

Spretnosti se vnesejo samo v zahteve, ki jih OmniRoute izvaja nepretočno, tako da zahteva z `"stream": true` običajno ne dobi nobene, ne glede na način. Glejte [Pretakanje in zanka orodja v lasti strežnika](#streaming-and-the-server-owned-tool-loop).

### Stanje (izvršitve)

Izvedbam spretnosti se sledi v tabeli `skill_executions` z naslednjimi statusi (`src/lib/skills/types.ts`):

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### Predpomnilnik registra

`SkillRegistry` je singleton s 60-sekundnim predpomnilnikom TTL (`registry.ts:14`). `loadFromDatabase()` je idempotenten in dedupira sočasne klice prek `pendingLoad`. Vsako pisanje (`register`/`unregister`/`unregisterById`) razveljavi predpomnilnik. Poiščite različice prek `getSkillVersions(name)` in `resolveVersion(name, constraint)`.

### Injekcija, ki se zaveda ponudnika

`injectSkills()` v `src/lib/skills/injection.ts` je vstopna točka, ki spremeni registrirane veščine v definicije orodij, specifičnih za ponudnika:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

Ime orodja je kodirano kot `name@version` tako da lahko upravljavec izbere pravo različico, ko jo model prikliče nazaj.

### AUTO točkovanje

Ko je `mode="auto"`, se vsaka spretnost kandidata točkuje glede na kontekst zahteve (`scoreAutoSkill()` in `injection.ts`):

| Signal                                                  | Točke        |
| ------------------------------------------------------- | ------------ |
| Ime spretnosti se v kontekstu pojavi dobesedno          | +6           |
| Vsak imenski žeton se ujema s kontekstnim žetonom       | +2           |
| Vsak podniz oznake se ujema s kontekstom                | +3           |
| Vsak opisni žeton se ujema s kontekstom                 | +1           |
| Razlog v ozadju se ujema z žetonom imena                | + 2 na žeton |
| Razlog v ozadju se ujema z oznako                       | + 2 na žeton |
| Namig ponudnika v oznakah se ujema s ponudnikom zahteve | +2 / −2      |

Vrhunske spretnosti `AUTO_MAX_SKILLS = 5` z `score >= AUTO_MIN_SCORE = 3` so vbrizgane. Vezi prekine `installCount` (desc), nato abecedno ime (`injection.ts:225-235`).

### Orodje za prestrezanje klicev

`handleToolCallExecution()` v `src/lib/skills/interception.ts` prikliče upravljalnik klepeta, potem ko navzgor vrne odgovor klica orodja:

1. `extractToolCalls()` bere oblike, specifične za ponudnika (OpenAI `tool_calls` / odzivi `function_call`, Anthropic `tool_use`, Gemini `functionCalls`).
2. Najprej se razrešijo vzdevki vgrajenih orodij (npr. `omniroute_web_search` → `web_search`). Vgrajeni upravljalniki delujejo v vrstici.
3. Karkoli drugega poteka skozi `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })`.
4. Rezultati so združeni nazaj v odgovor: matrika `tool_results` na zaključkih klepeta, elementi `function_call_output` na odzivih API in navadni besedilni bloki pomočnika na Anthropic sporočilih, ker Anthropic sprejema bloke `tool_result` samo v uporabniških sporočilih. Izjema je `omniroute_web_search`, ki postane par `server_tool_use` + `web_search_tool_result`.

`customSkillExecutionEnabled` v izvajalnem kontekstu lahko nastavite na `false`, da omogočite samo vgrajeno prestrezanje (uporabljajo ga poti zahtev, ki izrecno onemogočijo uporabniško definirane upravljalnike).

### Pretakanje in zanka orodja v lasti strežnika

Spretnosti in vgrajena pomnilniška orodja se vbrizgajo samo v zahteve, ki jih OmniRoute izvaja nepretočno (`open-sse/handlers/chatCore/memorySkillsInjection.ts`). OmniRoute prestreže klice orodij le na nepretočni poti, pretočni odjemalec pa sam zažene svoja orodja, tako da zahteva z `"stream": true` ne dobi nobenih vstavljenih orodij in ji nikoli ni predano orodje, ki ga ni prijavilo. Izjema je odjemalec API za pretočne odzive ali odjemalec Claude, preusmerjen na Cursor, ki prijavi orodje `web_search`, ki ga OmniRoute zamenja z lastnim nadomestnim: OmniRoute zažene to zahtevo brez pretakanja in ponovno predvaja končni odgovor kot SSE (`open-sse/handlers/chatCore.ts`), tako da sledi spodnjim pravilom za nepretakanje. Agent za pretakanje, ki potrebuje veščine ali spomin, jih lahko namesto tega pokliče prek MCP z orodji `omniroute_skills_*` (glejte [Orodja MCP](#mcp-tools) ) in z orodji `omniroute_memory_*`.

Pri nepretočni zahtevi je, kaj se zgodi po tem, ko model pokliče vstavljeno spretnost, odvisno od zastavice funkcije `SERVER_OWNED_TOOL_LOOP_ENABLED` ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ), ki je privzeto izklopljena:

- **Označi izklopljeno (privzeto).** OmniRoute zažene veščino in odgovoru doda rezultat, kot je opisano v [Prestrezanje klica orodja](#tool-call-interception), vendar modela ne pokliče znova, zato model nikoli ne vidi rezultata. Pri dokončanju klepeta se odgovor še vedno konča s klicem orodja modela (`finish_reason: "tool_calls"`) in prenaša izhod v `tool_results`. Za nadaljevanje mora stranka sama poslati rezultat nazaj.
- **Označi.** Za zaključke klepeta (`/v1/chat/completions`) in sporočila Anthropic (`/v1/messages`) OmniRoute pošlje rezultate spretnosti nazaj modelu in vrne naslednji odgovor modela (`src/lib/skills/serverOwnedToolLoop.ts`). Opravi največ 3 nadaljnje klice (`MAX_FOLLOW_UPS`) v 120-sekundnem proračunu (`LOOP_BUDGET_MS`). Zanka se zgodaj ustavi in odziv nosi do sedaj zbrane rezultate spretnosti, ko model pokliče tudi orodje, ki ga je prijavil odjemalec, ko rezultat orodja doseže svojo omejitev velikosti ali ko se izteče število nadaljnjih dejanj ali časovni proračun.

Zanka teče samo za ta dva APIs. Nikoli se ne izvaja za zahteve za pretakanje ali za odzive API (`/v1/responses`), ne glede na to, kar piše zastavica (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`). Njegovo izvajanje pri zahtevah za pretakanje se spremlja v [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478).

---

## Izolirano okolje Docker

Poti kode, ki niso vgrajene (`eval_code`, `execute_command`), se izvajajo znotraj okolja Docker prek `SandboxRunner` (`src/lib/skills/sandbox.ts`). Vsak vsebnik se zažene z:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (ko je readOnly=true)
```

Privzete vrednosti (`SandboxRunner.DEFAULT_CONFIG`):

| Polje            | Privzeto        | Opombe                                                                        |
| ---------------- | --------------- | ----------------------------------------------------------------------------- |
| `cpuLimit`       | 100 (= 0,1 CPE) | Pred posredovanjem možnosti `--cpus` se deli s 1000                           |
| `memoryLimit`    | 256 MB          | Trda omejitev                                                                 |
| `timeout`        | 30000 ms        | Mehka prekinitev prek `SIGTERM` + `docker kill`                               |
| `networkEnabled` | `false`         | Pretvori se v `--network none`                                                |
| `readOnly`       | `true`          | Korenski datotečni sistem je samo za branje; `/tmp` in `/workspace` sta tmpfs |

`SandboxRunner.kill(id)` in `killAll()` sta na voljo za zaustavitev; delujoči vsebniki se spremljajo v `runningContainers: Map<string, ChildProcess>`.

### Spremenljivke okolja izoliranega okolja

Nastavljene prek `process.env` v `src/lib/skills/builtins.ts`:

| Spremenljivka okolja              | Privzeto         | Namen                                                                                               |
| --------------------------------- | ---------------- | --------------------------------------------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB) | Omejitev za `file_read` in `file_write`                                                             |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`         | Omejitev telesa odgovora `http_request`                                                             |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`         | Omejitev stdout/stderr, vrnjenih klicatelju                                                         |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`          | Privzeta časovna omejitev za ukaze v izoliranem okolju; največ 60 s                                 |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`          | Glavno stikalo za odhodni promet. Nastavite na `1` ali `true`, da omogočite vklop za posamezen klic |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (glejte spodaj)  | Z vejicami ločen seznam dovoljenih slik Docker                                                      |

Privzeto dovoljene slike: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`. Vsi dodatki prek `SKILLS_ALLOWED_SANDBOX_IMAGES` se združijo s privzetimi vrednostmi; `normalizeImage()` zavrne neznane slike.

> Opomba: ločena spremenljivka okolja `SKILLS_EXECUTION_TIMEOUT_MS` ne obstaja. Časovna omejitev obravnavalnika zunaj izoliranega okolja je v `SkillExecutor` (`executor.ts:13`) fiksno nastavljena na 30 s, vendar jo je med izvajanjem mogoče preglasiti prek `skillExecutor.setTimeout(ms)`.

### Izolacija delovnega prostora

`file_read` in `file_write` vsako pot razrešita glede na delovni prostor posameznega ključa API na `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/`. Prehajanje po poteh (`..`) in prepovedani segmenti (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) so zavrnjeni pred kakršnim koli V/I na disku.

### Utrjevanje HTTP

`http_request` (`builtins.ts:257`):

- Seznam dovoljenih metod: `GET, HEAD, POST, PUT, PATCH, DELETE`
- Blokirane odhodne glave: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- Preusmeritve so onemogočene (`allowRedirect: false`)
- Usmerjeno prek `safeOutboundFetch` z `guard: "public-only"` (zasebni/zančni obsegi so blokirani)
- Odgovor je skrajšan pri `SKILLS_MAX_HTTP_RESPONSE_BYTES`; odjemalec prejme `truncated: true`

---

## Shramba

Shema je določena v dveh migracijah:

- `src/lib/db/migrations/016_create_skills.sql` — osnovni tabeli `skills` in `skill_executions` z indeksoma za `(api_key_id, name)` in `(skill_id, status, created_at)`.
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — v tabelo `skills` doda `mode`, `source_provider`, `tags` (JSON) in `install_count`.

`skill_executions.status` je omejen na ravni podatkovne zbirke: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`.

---

## REST API

Vse končne točke živijo pod `src/app/api/skills/`. Končne točke upravljanja (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`) zahtevajo** upravljanje avt** prek `requireManagementAuth()`. Tokovi marketplace/install uporabljajo lažji `isAuthenticated()` (ključ seje ali API ).

| Končna točka | Metoda | Namen |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | Seznam registriranih veščin. Podpira `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, paginacijo |
| `/api/skills/[id]` | PUT | Posodobite `enabled` ali `mode` |
| `/api/skills/[id]` | DELETE | Odjava po id |
| `/api/skills/install` | POST | Namestite spretnost po meri (shema kode za obravnavo + ) |
| `/api/skills/marketplace` | GET | Iskanje po katalogu SkillsMP (vrne priljubljene privzete vrednosti, ko je `q` prazen) |
| `/api/skills/marketplace/install` | POST | Namestite spretnost SkillsMP (zahteva aktivnega ponudnika = `skillsmp`) |
| `/api/skills/skillssh` | GET | Iščite v katalogu skills.sh (`?q=&limit=`, omejeno na 100) |
| `/api/skills/skillssh/install` | POST | Namestite spretnost skills.sh (zahteva aktivnega ponudnika = `skillssh`) |
| `/api/skills/executions` | GET | Paginirana zgodovina izvajanj (`?apiKeyId=`) |
| `/api/skills/executions` | POST | Ad-hoc izvedite registrirano spretnost |

Končna točka `POST /api/skills/executions` vrne `503` HTTP `{ error: "Skills execution is disabled..." }`, ko `settings.skillsEnabled === false` (`executor.ts:42-45`). Operaterji lahko preklopijo glavno stikalo iz** Nastavitve → AI** .

### Primer: namestite spretnost po meri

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

Niz `handlerCode` je a** iskanje imena obdelovalca** — ni izvršljiva koda. Izvajalec ga preslika prek `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`). Namesto tega namestitve Marketplace shranijo besedilo `SKILL.md` v to polje: ko model pokliče takšno orodje, OmniRoute vrne to besedilo kot rezultat orodja, do 32.000 znakov in z obvestilom, ko je bilo odrezano. Poljubni vir, ki ga zagotovi uporabnik, se ne ovrednoti in nobena koda s trga se ne izvede.

---

## Orodja MCP

Štiri orodja MCP ovijajo vmesnik veščin (`open-sse/mcp-server/tools/skillTools.ts`). Samodejno se registrirajo ob zagonu strežnika MCP.

| Orodje                        | Opis                                                                 |
| ----------------------------- | -------------------------------------------------------------------- |
| `omniroute_skills_list`       | Prikaže seznam veščin; izbirni filtri: `apiKeyId`, `name`, `enabled` |
| `omniroute_skills_enable`     | Omogoči/onemogoči veščino glede na `skillId`                         |
| `omniroute_skills_execute`    | Izvede veščino z vhodno koristno vsebino                             |
| `omniroute_skills_executions` | Nedavna zgodovina izvajanj (privzeto 50, največ 100)                 |

Za nastavitev prenosa in dodelitve obsegov glejte [MCP-SERVER.md](./MCP-SERVER.md).

---

## Dodajanje nove vgrajene spretnosti

1. **Določite obdelovalca** v `src/lib/skills/builtins.ts`. Podpis: `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **Pot kode v peskovniku?** Pokliči `sandboxRunner.run(image, command, env, sandboxConfig({...}))`. Uporabite `normalizeImage()` proti seznamu dovoljenih.
3. **Pot datotečnega sistema?** Vedno pojdite skozi `resolveWorkspacePath(input, context)` preden se dotaknete diska.
4. **Omrežni klic?** Uporabite `safeOutboundFetch` z `guard: "public-only"`; očistite glave prek `sanitizeHeaders()`.
5. **Registrirajte se** z dodajanjem vnosa v `builtinSkills`.
6. **Vzdevki vgrajenih orodij za žice** (neobvezno) v `BUILTIN_TOOL_ALIASES` (`interception.ts:23`), če model navzgor oddaja drugo ime.
7. **Testi** v `src/lib/skills/__tests__/` (Vitest).

---

## Dodajanje veščine po meri (ki ni vgrajena)

1. Ob zagonu procesa registrirajte obravnavalnik:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. Veščino vstavite prek `POST /api/skills/install` (polje `handlerCode` se mora ujemati z imenom registriranega obravnavalnika).
3. Prek `PUT /api/skills/[id]` preklopite `mode` na `on` ali `auto`.

---

## Nasveti za delovanje

- **Glavno stikalo:** `settings.skillsEnabled = false` prepreči vsa izvajanja in za `/api/skills/executions` vrne HTTP `503`. Register se še naprej nalaga.
- **Omejite izhodni promet:** za popolnoma omrežno izolirano izvajanje v peskovniku naj `SKILLS_SANDBOX_NETWORK_ENABLED` ostane nenastavljen (privzeto). Nastavitev `networkEnabled: true` za posamezen klic še vedno zahteva glavno dovoljenje.
- **Dovolite določene slike:** nastavite `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"`, da razširite seznam dovoljenih elementov.
- **Preglejte izvajanja:** `/dashboard/skills/executions` in `omniroute_skills_executions` poizvedujeta po `skill_executions`. Uspešna izvajanja vključujejo `durationMs`, neuspešna pa `errorMessage`.
- **Razveljavitev predpomnilnika:** po ročnih spremembah zbirke podatkov pokličite `skillRegistry.invalidateCache()`; sicer počakajte 60 s.
- **Anonimni delovni prostor:** ko je `apiKeyId` prazen, se vsi klici razpršijo v isti delovni prostor `"anonymous"` — koda, ki upošteva skupno rabo, mora vedno posredovati pravi ključ.

---

## Execution Lifecycle (v3.8.16+)

`SkillExecutor` (`src/lib/skills/executor.ts`) je a** samec** that manages every skill invocation. Razumevanje njegovega življenjskega cikla je ključnega pomena za odpravljanje napak pri časovnih omejitvah, ponovnih poskusih in stanju izvajanja.

### 5-stopenjski življenjski cikel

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

### Privzeta konfiguracija

| Nastavitev | Privzeto      | Nastavljivo prek               |
| ---------- | ------------- | ------------------------------ |
| `timeout`  | `30000` (30s) | `skillExecutor.setTimeout(ms)` |

> **Pomembno** : Izvajalec je enojni — ki kliče `setTimeout()` vpliva na vse nadaljnje klice globalno. Per-skill timeouts are not currently supported; če potrebujete različne časovne omejitve na veščino, predložite ločene procese ali razcepite izvajalca.

### Statusne vrednosti

Od `src/lib/skills/types.ts`:

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **Opomba** : The `TIMEOUT` status is defined in the enum but is** not actually written to the DB** s strani trenutne izvedbe izvajalca — časovne omejitve se pojavijo kot `ERROR` s sporočilom `"Skill execution timed out"`. The status enum is reserved for future use.

### Pregledovanje izvršb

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

### Poskusi znova

The executor does not retry. Its `execute()` method makes a single attempt. `maxRetries` je še vedno polje konfiguracije spretnosti (`SkillConfigSchema` v `src/lib/skills/schemas.ts`, privzeto `3`), vendar ga izvajalec ne prebere.

Zaenkrat morajo biti ponovni poskusi implementirani znotraj samega upravljalnika spretnosti. Vgrajene veščine so registrirane proti izvajalcu (npr. `registerBuiltinSkills(executor)`); kateri koli upravljalnik, ki ga registrirate, lahko zavije lastno poskusno zanko:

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

## Podrobnosti o SkillMode

Naštevanje `SkillMode` (`src/lib/skills/types.ts`) določa, **kdaj in kako** se spretnosti prikličejo:

```ts
enum SkillMode {
  AUTO = "auto", // LLM odloči, kdaj naj pokliče spretnost
  MANUAL = "manual", // Priklic samo na izrecno zahtevo uporabnika
  HYBRID = "hybrid", // Točkovanje AUTO + ročna preglasitev
}
```

> **Opomba**: Programska osnova definira `SkillMode` (AUTO/MANUAL/HYBRID), medtem ko polje `Skill.mode` uporablja drugačno obliko (`"on" | "off" | "auto"`). Povezana sta, vendar nista enaka — `SkillMode` je namenjen pravilniku izvajalnika, `Skill.mode` pa omogočanju posamezne spretnosti.

### Kdaj uporabiti posamezen način

| Način    | Vedenje LLM                                                                         | Primer uporabe                                            |
| -------- | ----------------------------------------------------------------------------------- | --------------------------------------------------------- |
| `AUTO`   | LLM lahko pokliče spretnost, ko presodi, da je to potrebno                          | Splošnonamenske spretnosti (branje datotek, zahteve HTTP) |
| `MANUAL` | LLM ne more poklicati spretnosti; prikliče jo le izrecni klic API-ja `executeSkill` | Občutljive operacije (pisanje v zbirko podatkov, plačila) |
| `HYBRID` | LLM lahko predlaga spretnost; uporabnik jo mora potrditi                            | Spretnosti s stranskimi učinki, ki pa niso nevarne        |

### Točkovanje AUTO

Ko je aktiven način `AUTO`, se vsaka možna spretnost točkuje glede na kontekst
zahteve s funkcijo `scoreAutoSkill()` v `src/lib/skills/injection.ts` — uporablja
se seštevalni celoštevilski sistem točkovanja (ujemanje z imenom spretnosti,
prekrivanje žetonov imena/oznake/opisa, namigi razlogov v ozadju ter
bonus/kazen za namig ponudnika). Najboljših `AUTO_MAX_SKILLS = 5` spretnosti z
`score >= AUTO_MIN_SCORE = 3` se vstavi kot orodja, ki jih je mogoče priklicati;
izenačenja se razrešijo najprej po `installCount`, nato po imenu. Celotno tabelo
točk si oglejte v razdelku [**Ustvarjanje sheme orodij → Točkovanje AUTO**](#auto-scoring)
na prejšnjem mestu v tem dokumentu; prag v slogu `0.6` z decimalno vrednostjo ne
obstaja, prav tako se točkovanje ne izvaja v `registry.ts`.

---

## Vgrajen katalog spretnosti

OmniRoute je opremljen z izbranim naborom vgrajenih spretnosti (`src/lib/skills/builtins.ts`). Najpogostejši:

### Druge vgrajene kategorije

| Kategorija   | Spretnosti                                    | Način  |
| ------------ | --------------------------------------------- | ------ |
| Datoteka I/O | `file_read`, `file_write`                     | AUTO   |
| HTTP         | `http_request`                                | AUTO   |
| Iskanje      | `web_search`                                  | AUTO   |
| Code Exec    | `eval_code` ( JavaScript/Python v peskovniku) | HYBRID |
| Sistem       | `execute_command` (izvedba CLI v peskovniku)  | MANUAL |

### Dodajanje spretnosti po meri

Oglejte si [Plugin SDK & Skills Integration](./PLUGIN_SDK.md), kako dodati veščino po meri prek sistema vtičnikov.

---

## Glejte tudi

- [MCP-SERVER.md](./MCP-SERVER.md) — registracija orodij MCP in transporti
- [A2A-SERVER.md](./A2A-SERVER.md) — življenjski cikel opravil A2A in usmerjanje veščin
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — uvod za uporabnike
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — cevovod zahtev in zemljevid komponent
- Izvorna koda: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- Testi: `src/lib/skills/__tests__/integration.test.ts`

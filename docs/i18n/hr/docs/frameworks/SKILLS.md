# Skills Framework (Hrvatski)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **Izvor istine:** `src/lib/skills/` i `src/app/api/skills/`

OmniRoute izlaže proširivi okvir vještina koji omogućuje jezičnim modelima (i operatorima) da sastavljaju mogućnosti za višekratnu upotrebu — od čitanja datotečnog sustava i HTTP zahtjeva do izvršavanja koda u sandboxu i vještina odabranog tržišta.

Vještina je jedinica rada s verzijama, definirana shemom. OmniRoute može ubaciti vještine kao definicije alata u odlazne zahtjeve, presresti pozive alata koji se vraćaju iz modela, pokrenuti odgovarajući rukovatelj i, na ne-streaming zahtjevima s uključenom petljom alata u vlasništvu poslužitelja, poslati rezultat natrag u model kako bi se razgovor mogao nastaviti (pogledajte [Streaming i petlja alata u vlasništvu poslužitelja](#streaming-and-the-server-owned-tool-loop) ). Model nikada ne vidi implementaciju — samo sučelje alata.

---

## Agentske vještine protiv Omni vještina

OmniRoute ima dva različita, ali komplementarna sustava vještina:

| Dimenzija      | **Sve vještine** (ovaj dokument)                                     | **Vještine agenta**                                                                   |
| :------------- | :------------------------------------------------------------------- | :------------------------------------------------------------------------------------ |
| Svrha          | LLM ubrizgavanje alata + izvođenje u sandboxed okruženju             | SKILL.md katalog za vanjske agente za otkrivanje i konzumiranje                       |
| Izvor istine   | `src/lib/skills/` + tržnica                                          | `src/lib/agentSkills/` + `skills/` imenik                                             |
| Način rada     | Ubrizgava se u odlazne zahtjeve, izvršava na događajima poziva alata | Krajnje točke otkrivanja kataloga statičkih oznaka + REST/MCP/A2A                     |
| Tko ga koristi | sam OmniRoute (kombinirano usmjeravanje, dolazni LLM pozivi)         | Vanjski agenti, MCP klijenti, A2A orkestratori                                        |
| Računati       | Varijabilno (pokrenuto tržištem)                                     | 45 kataloških unosa (23 API + 21 CLI + 1 konfiguracija)                               |
| Format         | `SkillDefinition` sa shemom alata + rukovatelj                       | `SKILL.md` frontmatter + markdown tijelo                                              |
| Otkriće        | `/api/skills/*` REST + `omniroute_skills_*` MCP                      | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP + A2A `list-capabilities` |

**Sve vještine** su izvršni mehanizam — oni definiraju što OmniRoute _može učiniti_ kada LLM pozove alat.

**Vještine agenta** su dokumentacijski katalog — koji objašnjavaju vanjskim agentima _kako koristiti_ OmniRoute-ove REST API i CLI, sa strukturiranim SKILL.md datotekama koje se mogu unijeti izravno u upite agenta.

Za katalog Agent Skills, generator, MCP alate i A2A skill pogledajte [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## Koncepti

### Izvori vještina

Tri izvora vještina koegzistiraju u istom registru:

1. **Ugrađene vještine** (`src/lib/skills/builtins.ts`) — isporučuje se sa OmniRoute. Pokrijte uobičajene slučajeve:
   - `file_read`, `file_write` — po-API-ključu sandbox radni prostor pod `<DATA_DIR>/skills/workspaces/<hashed-key>/`
   - `http_request` — izlazni HTTP kroz `safeOutboundFetch` sa `guard: "public-only"`
   - `web_search` — pluggable search provider s predmemorijom (`executeWebSearch`)
   - `eval_code` — Izvršenje `node` ili `python` u Docker-sandboxu
   - `execute_command` — Docker-sandboxed shell naredba
2. **SkillsMP** (tržište OmniRoute ) — dohvaćeno sa `https://skillsmp.com/api/v1/skills/search`. Zahtijeva `skillsmpApiKey` u postavkama.
3. **SkillsSH** (`skills.sh` katalog zajednice) — dohvaćen sa `https://skills.sh/api/search`. Nije potrebna autorizacija; SKILL.md sadržaj preuzet iz GitHub raw.

Jedan "aktivni pružatelj" kontrolira iz kojeg se kataloga nadzorna ploča instalira (`src/lib/skills/providerSettings.ts`). Uključite ga ispod** Postavke → Memorija i vještine** . Zadano: `skillsmp`.

### Identitet vještina

Vještine upisuje `name@version` u registar u memoriji (`src/lib/skills/registry.ts`). Verzija mora biti semver (`^\d+\.\d+\.\d+$`). `resolveVersion()` razumije `^`, `~`, `>`, `>=`, `<`, `<=`, `==` i ograničenja točnog podudaranja.

### Način rada vještina

Svaka vještina ima način rada koji kontrolira kada se ubacuje:

| Način rada | Ponašanje                                                                                             |
| ---------- | ----------------------------------------------------------------------------------------------------- |
| `on`       | Uvijek se ubrizgava kao definicija alata                                                              |
| `off`      | Nikad ubrizgano, nikad izvršno                                                                        |
| `auto`     | Bodovano u odnosu na dolazni zahtjev; ubrizgava se samo ako je rezultat ≥ `AUTO_MIN_SCORE` (zadano 3) |

`auto` je zadana za vještine instalirane na tržištu. `enabled=true` i `mode="off"` zajedno znače "registrirano, ali neaktivno" — prebacivanje `enabled` preko naslijeđenog stupca također nailazi na `mode` tako da starije kodne staze ostaju dosljedne (`src/app/api/skills/[id]/route.ts`).

Vještine se ubacuju samo u zahtjeve koje OmniRoute pokreće bez strujanja, tako da zahtjev sa `"stream": true` obično ne dobiva ništa, bez obzira na način. Pogledajte [Strujanje i petlja alata u vlasništvu poslužitelja](#streaming-and-the-server-owned-tool-loop).

### Status (izvršenja)

Izvršenja vještina prate se u `skill_executions` tablici sa sljedećim statusima (`src/lib/skills/types.ts`):

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### Predmemorija registra

`SkillRegistry` je singleton sa TTL predmemorijom od 60 sekundi (`registry.ts:14`). `loadFromDatabase()` je idempotentan i dedupira istodobne pozive putem `pendingLoad`. Svako pisanje (`register`/`unregister`/`unregisterById`) poništava predmemoriju. Potražite verzije putem `getSkillVersions(name)` i `resolveVersion(name, constraint)`.

### Injekcija prema davatelju usluga

`injectSkills()` u `src/lib/skills/injection.ts` je ulazna točka koja pretvara registrirane vještine u definicije alata specifične za pružatelja usluga:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

Naziv alata je kodiran kao `name@version` tako da rukovatelj može odabrati pravu verziju kada ga model pozove natrag.

### AUTO Bodovanje

Kada je `mode="auto"`, svaka se vještina kandidata boduje prema kontekstu zahtjeva (`scoreAutoSkill()` u `injection.ts`):

| Signal                                                    | Bodovi        |
| --------------------------------------------------------- | ------------- |
| Naziv vještine pojavljuje se doslovno u kontekstu         | +6            |
| Svaki token imena odgovara tokenu konteksta               | +2            |
| Svaki podniz oznake odgovara kontekstu                    | +3            |
| Svaki token opisa odgovara kontekstu                      | +1            |
| Pozadinski razlog odgovara tokenu imena                   | + 2 po žetonu |
| Pozadinski razlog odgovara oznaci                         | + 2 po žetonu |
| Savjet pružatelja u oznakama odgovara pružatelju zahtjeva | +2 / −2       |

Vrhunske `AUTO_MAX_SKILLS = 5` vještine sa `score >= AUTO_MIN_SCORE = 3` su ubrizgane. Veze se prekidaju `installCount` (desc), zatim abecednim imenom (`injection.ts:225-235`).

### Alat za presretanje poziva

`handleToolCallExecution()` u `src/lib/skills/interception.ts` poziva rukovatelj chatom nakon što uzvodno vrati odgovor na pozivanje alata:

1. `extractToolCalls()` čita oblike specifične za pružatelja usluga (OpenAI `tool_calls` / odgovori `function_call`, Anthropic `tool_use`, Gemini `functionCalls`).
2. Prvo se rješavaju ugrađeni aliasi alata (npr. `omniroute_web_search` → `web_search`). Ugrađeni rukovatelji rade inline.
3. Bilo što drugo usmjerava kroz `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })`.
4. Rezultati se spajaju natrag u odgovor: niz `tool_results` na Dovršecima razgovora, `function_call_output` stavke na Odgovorima API i blokovi običnog pomoćnog teksta na Anthropic porukama, jer Anthropic prihvaća `tool_result` blokove samo u korisničkim porukama. Izuzetak je `omniroute_web_search`, koji postaje `server_tool_use` + `web_search_tool_result` par.

`customSkillExecutionEnabled` u kontekstu izvršavanja može se postaviti na `false` da dopusti samo ugrađeno presretanje (koristi se stazama zahtjeva koje eksplicitno onemogućuju rukovatelje definirane od strane korisnika).

### Streaming i petlja alata u vlasništvu poslužitelja

Vještine i ugrađeni memorijski alati ubacuju se samo u zahtjeve koje OmniRoute izvodi bez strujanja (`open-sse/handlers/chatCore/memorySkillsInjection.ts`). OmniRoute presreće pozive alata samo na stazi bez strujanja, a klijent za strujanje sam pokreće svoje alate, tako da zahtjev sa `"stream": true` ne dobiva umetnute alate i nikada mu se ne predaje alat koji nije deklarirao. Izuzetak je API klijent za strujanje odgovora ili Claude klijent usmjeren na Cursor, koji deklarira `web_search` alat OmniRoute zamjenjuje svojim vlastitim povratnim rješenjem: OmniRoute pokreće taj zahtjev bez strujanja i ponovno reproducira konačni odgovor kao SSE (`open-sse/handlers/chatCore.ts`), tako da slijedi pravila za nestrujanje u nastavku. Agent za strujanje kojem su potrebne vještine ili memorija može ih umjesto toga pozvati preko MCP, pomoću `omniroute_skills_*` alata (pogledajte [MCP alate](#mcp-tools) ) i `omniroute_memory_*` alata.

Na zahtjevu bez strujanja, ono što se događa nakon što model pozove ubačenu vještinu ovisi o zastavi značajke `SERVER_OWNED_TOOL_LOOP_ENABLED` ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ), koja je prema zadanim postavkama isključena:

- **Označi isključeno (zadano).** OmniRoute pokreće vještinu i dodaje rezultat odgovoru, kao što je opisano u [Presretanje poziva alata](#tool-call-interception), ali ne poziva ponovno model, tako da model nikada ne vidi rezultat. Na dovršecima razgovora odgovor i dalje završava pozivom alata modela (`finish_reason: "tool_calls"`) i nosi izlaz u `tool_results`. Za nastavak, klijent sam mora poslati rezultat natrag.
- **Zastava uključena.** Za dovršene chatove (`/v1/chat/completions`) i Anthropic poruke (`/v1/messages`), OmniRoute šalje rezultate vještina natrag modelu i vraća sljedeći odgovor modela (`src/lib/skills/serverOwnedToolLoop.ts`). Obavlja najviše 3 naknadna poziva (`MAX_FOLLOW_UPS`) unutar proračuna od 120 sekundi (`LOOP_BUDGET_MS`). Petlja se rano zaustavlja, a odgovor nosi do sada prikupljene rezultate vještina, kada model pozove i alat koji je klijent naveo, kada izlaz alata dosegne ograničenje veličine ili kada istekne brojanje naknadnih aktivnosti ili vremenski proračun.

Petlja se izvodi samo za ta dva APIs. Nikada se ne pokreće za zahtjeve za strujanje ili za odgovore API (`/v1/responses`), što god oznaka rekla (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`). Njegovo pokretanje na zahtjevima za strujanje prati se u [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478).

---

## Docker Sandbox

Putanje koda koje nisu ugrađene (`eval_code`, `execute_command`) izvršavaju se unutar Dockera putem `SandboxRunner` (`src/lib/skills/sandbox.ts`). Svaki se spremnik pokreće s:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (kada je readOnly=true)
```

Zadane vrijednosti (`SandboxRunner.DEFAULT_CONFIG`):

| Polje            | Zadana vrijednost | Napomene                                                                    |
| ---------------- | ----------------- | --------------------------------------------------------------------------- |
| `cpuLimit`       | 100 (= 0.1 CPU)   | Dijeli se s 1000 prije prosljeđivanja opciji `--cpus`                       |
| `memoryLimit`    | 256 MB            | Čvrsto ograničenje                                                          |
| `timeout`        | 30000 ms          | Blago zaustavljanje putem `SIGTERM` + `docker kill`                         |
| `networkEnabled` | `false`           | Postaje `--network none`                                                    |
| `readOnly`       | `true`            | Korijenski datotečni sustav samo za čitanje; `/tmp` i `/workspace` su tmpfs |

`SandboxRunner.kill(id)` i `killAll()` izloženi su za zaustavljanje; pokrenuti spremnici prate se u `runningContainers: Map<string, ChildProcess>`.

### Varijable okruženja sandboxa

Konfiguriraju se putem `process.env` u `src/lib/skills/builtins.ts`:

| Varijabla okruženja               | Zadana vrijednost | Svrha                                                                                                                |
| --------------------------------- | ----------------- | -------------------------------------------------------------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB)  | Ograničenje za `file_read` i `file_write`                                                                            |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`          | Ograničenje veličine tijela odgovora za `http_request`                                                               |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`          | Ograničenje za stdout/stderr vraćen pozivatelju                                                                      |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`           | Zadano vremensko ograničenje za naredbe u sandboxu; najviše 60 s                                                     |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`           | Glavna kontrola izlaznog prometa. Postavite na `1` ili `true` kako biste omogućili uključivanje za pojedinačni poziv |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (pogledajte niže) | Popis dopuštenih Docker slika odvojenih zarezima                                                                     |

Zadano dopuštene slike: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`. Svi dodaci putem `SKILLS_ALLOWED_SANDBOX_IMAGES` spajaju se sa zadanim vrijednostima; `normalizeImage()` odbija nepoznate slike.

> Napomena: ne postoji zasebna varijabla okruženja `SKILLS_EXECUTION_TIMEOUT_MS`. Vremensko ograničenje rukovatelja izvan sandboxa čvrsto je postavljeno na 30 s u `SkillExecutor` (`executor.ts:13`), ali se tijekom izvođenja može nadjačati putem `skillExecutor.setTimeout(ms)`.

### Izolacija radnog prostora

`file_read` i `file_write` razrješavaju svaku putanju u odnosu na radni prostor pojedinačnog API ključa na `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/`. Prolazak kroz putanju (`..`) i zabranjeni segmenti (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) odbijaju se prije bilo kakvog diskovnog U/I-ja.

### Sigurnosno ojačavanje HTTP-a

`http_request` (`builtins.ts:257`):

- Popis dopuštenih metoda: `GET, HEAD, POST, PUT, PATCH, DELETE`
- Blokirana odlazna zaglavlja: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- Preusmjeravanja su onemogućena (`allowRedirect: false`)
- Usmjerava se putem `safeOutboundFetch` uz `guard: "public-only"` (privatni/loopback rasponi su blokirani)
- Odgovor se skraćuje na `SKILLS_MAX_HTTP_RESPONSE_BYTES`; klijent vidi `truncated: true`

---

## Pohrana

Shema se nalazi u dvjema migracijama:

- `src/lib/db/migrations/016_create_skills.sql` — osnovne tablice `skills` i `skill_executions`, s indeksima na `(api_key_id, name)` i `(skill_id, status, created_at)`.
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — dodaje `mode`, `source_provider`, `tags` (JSON), `install_count` u `skills`.

`skill_executions.status` ograničen je na razini baze podataka: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`.

---

## REST API

Sve krajnje točke žive pod `src/app/api/skills/`. Krajnje točke upravljanja (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`) zahtijevaju** upravljanje auth** putem `requireManagementAuth()`. marketplace/install tokovi koriste lakši `isAuthenticated()` (ključ sesije ili API ).

| Krajnja točka | metoda | Svrha |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | Navedite registrirane vještine. Podržava `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, označavanje stranica |
| `/api/skills/[id]` | PUT | Ažurirajte `enabled` ili `mode` |
| `/api/skills/[id]` | DELETE | Odjava po ID-u |
| `/api/skills/install` | POST | Instalirajte prilagođenu vještinu (shema + koda rukovatelja) |
| `/api/skills/marketplace` | GET | Pretraživanje SkillsMP kataloga (vraća popularne zadane vrijednosti kada je `q` prazan) |
| `/api/skills/marketplace/install` | POST | Instalirajte SkillsMP skill (zahtijeva aktivnog pružatelja usluga = `skillsmp`) |
| `/api/skills/skillssh` | GET | Pretraži skills.sh katalog (`?q=&limit=`, ograničeno na 100) |
| `/api/skills/skillssh/install` | POST | Instalirajte skills.sh skill (zahtijeva aktivnog pružatelja usluga = `skillssh`) |
| `/api/skills/executions` | GET | Paginirana povijest izvršenja (`?apiKeyId=`) |
| `/api/skills/executions` | POST | Izvršite registriranu vještinu ad-hoc |

Krajnja točka `POST /api/skills/executions` vraća HTTP `503` sa `{ error: "Skills execution is disabled..." }` kada `settings.skillsEnabled === false` (`executor.ts:42-45`). Operateri mogu isključiti glavni prekidač s** Postavke → AI** .

### Primjer: instalirajte prilagođenu vještinu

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

`handlerCode` je a** traženje imena rukovatelja** — nije izvršni kod. Izvršitelj ga mapira preko `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`). Instalacije Marketplacea umjesto toga pohranjuju `SKILL.md` tekst u ovo polje: kada model pozove takav alat, OmniRoute vraća taj tekst kao rezultat alata, do 32 000 znakova i s obavijesti kada je skraćen. Proizvoljni izvor koji je naveo korisnik se ne ocjenjuje i ne izvršava se kôd s tržišta.

---

## MCP alati

Četiri MCP alata obuhvaćaju funkcionalnosti vještina (`open-sse/mcp-server/tools/skillTools.ts`). Automatski se registriraju pri pokretanju MCP poslužitelja.

| Alat                          | Opis                                                                 |
| ----------------------------- | -------------------------------------------------------------------- |
| `omniroute_skills_list`       | Prikazuje vještine; neobavezni filtri: `apiKeyId`, `name`, `enabled` |
| `omniroute_skills_enable`     | Omogućuje/onemogućuje vještinu prema `skillId`                       |
| `omniroute_skills_execute`    | Izvršava vještinu s ulaznim podacima                                 |
| `omniroute_skills_executions` | Nedavna povijest izvršavanja (zadano 50, najviše 100)                |

Za postavljanje prijenosa i dodjelu opsega pogledajte [MCP-SERVER.md](./MCP-SERVER.md).

---

## Dodavanje nove ugrađene vještine

1. **Definirajte rukovatelja** `src/lib/skills/builtins.ts`. Potpis: `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **Put koda u zaštićenom okruženju?** Nazovi `sandboxRunner.run(image, command, env, sandboxConfig({...}))`. Koristite `normalizeImage()` protiv popisa dopuštenih.
3. **Putanja datotečnog sustava?** Uvijek prođite kroz `resolveWorkspacePath(input, context)` prije nego što dodirnete disk.
4. **Mrežni poziv?** Koristite `safeOutboundFetch` sa `guard: "public-only"`; sanirati zaglavlja putem `sanitizeHeaders()`.
5. **Registar** dodavanjem unosa u `builtinSkills`.
6. **Ožičite ugrađene pseudonime alata** (neobavezno) u `BUILTIN_TOOL_ALIASES` (`interception.ts:23`) ako uzvodni model emitira drugačije ime.
7. **Testovi** u `src/lib/skills/__tests__/` (Vitest).

---

## Dodavanje prilagođene (neugrađene) vještine

1. Registrirajte rukovatelj pri pokretanju procesa:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. Dodajte vještinu putem `POST /api/skills/install` (polje `handlerCode` mora odgovarati nazivu registriranog rukovatelja).
3. Promijenite `mode` na `on` ili `auto` putem `PUT /api/skills/[id]`.

---

## Savjeti za rad

- **Glavni prekidač:** `settings.skillsEnabled = false` blokira sva izvršavanja i vraća HTTP `503` na `/api/skills/executions`. Registar se nastavlja učitavati.
- **Ograničite izlazni promet:** ostavite `SKILLS_SANDBOX_NETWORK_ENABLED` nepostavljenim (zadano) za potpuno mrežno izolirano izvršavanje u sigurnom okruženju. Vrijednost `networkEnabled: true` za pojedinačni poziv i dalje zahtijeva dopuštenje glavnog kontrolnog mehanizma.
- **Dopustite određene slike:** postavite `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"` kako biste proširili popis dopuštenih stavki.
- **Revidirajte izvršavanja:** `/dashboard/skills/executions` i `omniroute_skills_executions` izvršavaju upite nad `skill_executions`. Uspješna izvođenja uključuju `durationMs`; neuspješna uključuju `errorMessage`.
- **Poništavanje predmemorije:** pozovite `skillRegistry.invalidateCache()` nakon ručnih izmjena baze podataka; u suprotnom pričekajte 60 s.
- **Anonimni radni prostor:** kada je `apiKeyId` prazan, svi se pozivi sažimaju u isti radni prostor `"anonymous"` — kod koji podržava dijeljenje uvijek bi trebao proslijediti pravi ključ.

---

## Životni ciklus izvršenja (v3.8.16 +)

`SkillExecutor` (`src/lib/skills/executor.ts`) je a** samac** koji upravlja svakim prizivanjem vještine. Razumijevanje njegovog životnog ciklusa ključno je za ispravljanje grešaka u vremenskom ograničenju, ponovnim pokušajima i stanju izvršenja.

### Životni ciklus od 5 faza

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

### Zadana konfiguracija

| Postavka  | Zadano          | Može se konfigurirati putem    |
| --------- | --------------- | ------------------------------ |
| `timeout` | `30000` (30-ih) | `skillExecutor.setTimeout(ms)` |

> **Važno** : Izvršitelj je singleton — koji poziva `setTimeout()` utječe na sve naredne pozive globalno. Vremenska ograničenja po vještini trenutno nisu podržana; ako su vam potrebna različita vremena čekanja po vještini, pošaljite zasebne procese ili račvajte izvršitelja.

### Statusne vrijednosti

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

> **Bilješka** : `TIMEOUT` status je definiran u enumu, ali je** zapravo nije zapisano u DB** trenutna implementacija izvršitelja — timeouts pojavljuje se kao `ERROR` s porukom `"Skill execution timed out"`. Enum statusa je rezerviran za buduću upotrebu.

### Inspekcija ovrha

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

### Ponašanje ponovnog pokušaja

Izvršitelj ne pokušava ponovno. Njegova `execute()` metoda čini jedan pokušaj. `maxRetries` je i dalje polje konfiguracije vještine (`SkillConfigSchema` u `src/lib/skills/schemas.ts`, zadano `3`), ali izvršitelj ga ne čita.

Za sada se ponovni pokušaji moraju implementirati unutar samog rukovatelja vještinama. Ugrađene vještine registrirane su protiv izvršitelja (npr. `registerBuiltinSkills(executor)`); koji god rukovatelj registrirate može omotati vlastitu petlju ponovnog pokušaja:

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

## SkillMode detaljno

Enumeracija `SkillMode` (`src/lib/skills/types.ts`) određuje **kada i kako** se vještine pozivaju:

```ts
enum SkillMode {
  AUTO = "auto", // LLM odlučuje kada pozvati vještinu
  MANUAL = "manual", // Poziva se samo na izričit zahtjev korisnika
  HYBRID = "hybrid", // AUTO bodovanje + ručno nadjačavanje
}
```

> **Napomena**: Baza koda definira `SkillMode` (AUTO/MANUAL/HYBRID), dok polje `Skill.mode` upotrebljava drukčiji oblik (`"on" | "off" | "auto"`). Povezani su, ali nisu identični — `SkillMode` služi za pravila izvršitelja, dok `Skill.mode` služi za omogućavanje pojedinačne vještine.

### Kada upotrijebiti koji način rada

| Način rada | Ponašanje LLM-a                                                               | Slučaj upotrebe                                          |
| ---------- | ----------------------------------------------------------------------------- | -------------------------------------------------------- |
| `AUTO`     | LLM može pozvati vještinu kada to smatra potrebnim                            | Vještine opće namjene (čitanje datoteka, HTTP zahtjevi)  |
| `MANUAL`   | LLM ne može pozvati vještinu; poziva je samo izričit API poziv `executeSkill` | Osjetljive operacije (pisanje u bazu podataka, plaćanja) |
| `HYBRID`   | LLM može predložiti vještinu; korisnik je mora potvrditi                      | Vještine koje imaju nuspojave, ali nisu opasne           |

### AUTO bodovanje

Kada je način rada `AUTO` aktivan, svaka vještina kandidat boduje se u odnosu na kontekst
zahtjeva funkcijom `scoreAutoSkill()` u `src/lib/skills/injection.ts` — aditivnim
sustavom cjelobrojnih bodova (podudaranje naziva vještine, preklapanje tokena naziva/oznake/opisa,
naznake razloga u pozadini, bonus/kazna za naznaku pružatelja). Najboljih
`AUTO_MAX_SKILLS = 5` vještina s rezultatom `score >= AUTO_MIN_SCORE = 3` umeće se kao
alate koji se mogu pozivati, a izjednačenja se razrješavaju prema `installCount`, a zatim prema nazivu. Pogledajte cijelu tablicu bodova
u odjeljku [**Generiranje sheme alata → AUTO bodovanje**](#auto-scoring) ranije u ovom
dokumentu; ne postoji prag s decimalnim brojem poput `0.6` niti bodovanje u datoteci `registry.ts`.

---

## Ugrađeni katalog vještina

OmniRoute se isporučuje s odabranim skupom ugrađenih vještina (`src/lib/skills/builtins.ts`). Najčešći:

### Ostale ugrađene kategorije

| Kategorija    | Vještine                                                 | Način rada |
| ------------- | -------------------------------------------------------- | ---------- |
| Datoteka I/O  | `file_read`, `file_write`                                | AUTO       |
| HTTP          | `http_request`                                           | AUTO       |
| Pretraživanje | `web_search`                                             | AUTO       |
| Code Exec     | `eval_code` ( JavaScript/Python u zaštićenom okruženju)  | HYBRID     |
| sustav        | `execute_command` (izvršenje CLI u zaštićenom okruženju) | MANUAL     |

### Dodavanje prilagođene vještine

Pogledajte [Plugin SDK & Integracija vještina](./PLUGIN_SDK.md) kako dodati prilagođenu vještinu putem sustava dodataka.

---

## Pogledajte i

- [MCP-SERVER.md](./MCP-SERVER.md) — registracija MCP alata i transporti
- [A2A-SERVER.md](./A2A-SERVER.md) — životni ciklus A2A zadatka i usmjeravanje vještina
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — uvod za korisnike
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — tijek obrade zahtjeva i mapa komponenti
- Izvor: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- Testovi: `src/lib/skills/__tests__/integration.test.ts`

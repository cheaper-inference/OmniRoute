# Skills Framework (Bosanski)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **Izvor istine:** `src/lib/skills/` i `src/app/api/skills/`

OmniRoute izlaže proširivi okvir vještina koji omogućava modelima jezika (i operaterima) da sastave mogućnosti za višekratnu upotrebu — od čitanja sistema datoteka i HTTP zahtjeva do izvršavanja koda u zaštićenom okruženju i kuriranih tržišnih vještina.

Vještina je verzionirana, shema definirana jedinica rada. OmniRoute može ubaciti vještine kao definicije alata u izlazne zahtjeve, presresti pozive alata koji se vraćaju iz modela, pokrenuti obrađivač podudaranja i, na zahtjeve koji se ne emituju s uključenom petljom alata u vlasništvu poslužitelja, vratiti rezultat nazad modelu kako bi se razgovor mogao nastaviti (pogledajte [Streaming i petlja alata u vlasništvu servera](#streaming-and-the-server-owned-tool-loop) ). Model nikada ne vidi implementaciju — samo interfejs alata.

---

## Agent Skills vs Omni Skills

OmniRoute ima dva različita, ali komplementarna sistema vještina:

| Dimenzija     | **Omni Skills** (ovaj dokument)                                            | **Agent Skills**                                                                            |
| :------------ | :------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------ |
| Svrha         | LLM ubrizgavanje alata + izvršenje u zaštićenom okruženju                  | SKILL.md katalog za eksterne agente za otkrivanje i korištenje                              |
| Izvor istine  | `src/lib/skills/` + marketplace                                            | `src/lib/agentSkills/` + `skills/` direktorij                                               |
| Runtime mode  | Ubrizgava se u odlazne zahtjeve, izvršava se na događajima pozivanja alata | Katalog statičkog smanjenja vrijednosti + REST/MCP/A2A krajnje točke otkrivanja             |
| Ko ga koristi | sama OmniRoute (kombo usmjeravanje, dolazni LLM pozivi)                    | Eksterni agenti, MCP klijenti, A2A orkestratori                                             |
| Count         | Varijabilna (pokrenuta tržištem)                                           | 45 kataloških unosa (23 API + 21 CLI + 1 konfiguracija)                                     |
| Format        | `SkillDefinition` sa shemom alata + handler                                | `SKILL.md` frontmatter + markdown body                                                      |
| Discovery     | `/api/skills/*` REST + `omniroute_skills_*` MCP                            | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP alati + A2A `list-capabilities` |

**Omni Skills** su izvršni mehanizam — oni definiraju šta OmniRoute _može učiniti_ kada LLM pozove alat.

**Agent Skills** su katalog dokumentacije — koji objašnjavaju vanjskim agentima _kako koristiti_ OmniRoute-ove REST API i CLI, sa strukturiranim SKILL.md datotekama koje se mogu unijeti direktno u promptove agenta.

Za katalog vještina agenta, generator, MCP alate i A2A vještinu pogledajte [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## Koncepti

### Izvori vještina

Tri izvora vještina koegzistiraju u istom registru:

1. **Ugrađene vještine** (`src/lib/skills/builtins.ts`) — se isporučuje sa OmniRoute. Pokrijte uobičajene slučajeve:
   - `file_read`, `file_write` — po-API-ključu sandbox radni prostor pod `<DATA_DIR>/skills/workspaces/<hashed-key>/`
   - `http_request` — odlazni HTTP kroz `safeOutboundFetch` sa `guard: "public-only"`
   - `web_search` — pluggable search provider sa keširanjem (`executeWebSearch`)
   - `eval_code` — Izvršenje `node` ili `python` u Docker sandboxu
   - `execute_command` — Docker-sandbox naredba ljuske
2. **SkillsMP** ( OmniRoute Marketplace) — preuzet iz `https://skillsmp.com/api/v1/skills/search`. Zahtijeva `skillsmpApiKey` u Postavkama.
3. **SkillsSH** ( katalog `skills.sh` zajednice) — preuzet iz `https://skills.sh/api/search`. Nije potrebna autorizacija; SKILL.md sadržaj preuzet iz GitHub raw.

Jedan "aktivni provajder" kontroliše iz kojeg kataloga se kontrolna tabla instalira (`src/lib/skills/providerSettings.ts`). Prebacite ga ispod** Postavke → Memory & Skills** . Zadano: `skillsmp`.

### Identitet vještina

Vještine su ključne pomoću `name@version` u registru u memoriji (`src/lib/skills/registry.ts`). Verzija mora biti semver (`^\d+\.\d+\.\d+$`). `resolveVersion()` razumije `^`, `~`, `>`, `>=`, `<`, `<=`, `==`, i ograničenja preciznog podudaranja.

### Skill Mode

Svaka vještina ima način rada koji kontrolira kada se ubrizgava:

| Mode   | Ponašanje                                                                                  |
| ------ | ------------------------------------------------------------------------------------------ |
| `on`   | Uvijek se ubrizgava kao definicija alata                                                   |
| `off`  | Nikada ubrizgan, nikada izvršljiv                                                          |
| `auto` | Bodovan prema dolaznom zahtjevu; ubrizgano samo ako rezultat ≥ `AUTO_MIN_SCORE` (zadano 3) |

`auto` je zadana vrijednost za vještine instalirane na tržištu. `enabled=true` i `mode="off"` zajedno znače "registrovan, ali neaktivan" — preklapanje `enabled` preko naslijeđene kolone također narušava `mode` tako da starije kodne putanje ostaju dosljedne (`src/app/api/skills/[id]/route.ts`).

Veštine se ubrizgavaju samo u zahteve koje OmniRoute pokreće bez striminga, tako da zahtev sa `"stream": true` obično ne dobija nijedan, bez obzira na režim. Pogledajte [Streaming i petlja alata u vlasništvu servera](#streaming-and-the-server-owned-tool-loop).

### Status (pogubljenja)

Izvršavanja vještina se prate u tabeli `skill_executions` sa sljedećim statusima (`src/lib/skills/types.ts`):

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

`SkillRegistry` je singleton sa 60-sekundnom TTL keš memorijom (`registry.ts:14`). `loadFromDatabase()` je idempotentan i dedupira istovremene pozive preko `pendingLoad`. Bilo kakvo pisanje (`register`/`unregister`/`unregisterById`) poništava keš memoriju. Potražite verzije putem `getSkillVersions(name)` i `resolveVersion(name, constraint)`.

### Provider-Aware Injection

`injectSkills()` u `src/lib/skills/injection.ts` je ulazna točka koja pretvara registrirane vještine u definicije alata specifične za provajdera:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

Ime alata je kodirano kao `name@version` tako da rukovalac može odabrati pravu verziju kada je model pozove nazad.

### AUTO Scoring

Kada `mode="auto"`, svaka vještina kandidata se boduje prema kontekstu zahtjeva (`scoreAutoSkill()` u `injection.ts`):

| Signal                                                      | Poeni         |
| ----------------------------------------------------------- | ------------- |
| Naziv vještine se pojavljuje doslovno u kontekstu           | +6            |
| Svaki token imena odgovara kontekstualnom tokenu            | +2            |
| Svaki podniz oznake odgovara kontekstu                      | +3            |
| Svaki opisni token odgovara kontekstu                       | +1            |
| Razlog u pozadini odgovara tokenu imena                     | + 2 po tokenu |
| Pozadinski razlog odgovara oznaci                           | + 2 po tokenu |
| Nagoveštaj provajdera u oznakama odgovara zahtev provajderu | +2 / −2       |

Vrhunske `AUTO_MAX_SKILLS = 5` vještine sa `score >= AUTO_MIN_SCORE = 3` se ubrizgavaju. Veze se prekidaju pomoću `installCount` (desc), zatim abecednim imenom (`injection.ts:225-235`).

### Presretanje poziva alatom

`handleToolCallExecution()` u `src/lib/skills/interception.ts` je pozvan od strane rukovaoca chatom nakon što upstream vrati odgovor za pozivanje alata:

1. `extractToolCalls()` čita oblike specifične za dobavljača (OpenAI `tool_calls` / Odgovori `function_call`, Anthropic `tool_use`, Gemini `functionCalls`).
2. Ugrađeni aliasi alata (npr. `omniroute_web_search` → `web_search`) se prvo rješavaju. Ugrađeni rukovaoci rade inline.
3. Sve ostalo ide kroz `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })`.
4. Rezultati su spojeni nazad u odgovor: `tool_results` niz na Dovršenjima ćaskanja, `function_call_output` stavke na Odgovorima API i obični tekstualni blokovi pomoćnika na Anthropic porukama, jer Anthropic prihvata `tool_result` blokove samo u korisničkim porukama. Izuzetak je `omniroute_web_search`, koji postaje `server_tool_use` + `web_search_tool_result` par.

`customSkillExecutionEnabled` u kontekstu izvršavanja može se postaviti na `false` kako bi se omogućilo samo ugrađeno presretanje (koristi ga putanje zahtjeva koje eksplicitno onemogućuju korisnički definirane rukovaoce).

### Streaming i petlja alata u vlasništvu servera

Vještine i ugrađeni memorijski alati se ubacuju samo u zahtjeve koje OmniRoute pokreće bez strujanja (`open-sse/handlers/chatCore/memorySkillsInjection.ts`). OmniRoute presreće pozive alata samo na putu koji nije streaming, a klijent za striming sam pokreće svoje alate, tako da zahtjev sa `"stream": true` ne dobija ubačene alate i nikada mu se ne predaje alat koji nije deklarirao. Izuzetak je API klijent za striming Responses, ili Claude klijent koji je preusmjeren na Cursor, koji deklarira `web_search` alat OmniRoute zamjenjuje vlastitim rezervnim: OmniRoute pokreće taj zahtjev bez strujanja i reproducira konačni odgovor kao SSE (`open-sse/handlers/chatCore.ts`), tako da slijedi pravila za nestriming ispod. Agent za striming kojem su potrebne vještine ili memorija može ih umjesto toga pozvati preko MCP, pomoću `omniroute_skills_*` alata (pogledajte [MCP alate](#mcp-tools) ) i `omniroute_memory_*` alata.

Na zahtjevu koji se ne emituje, ono što se događa nakon što model pozove ubačenu vještinu ovisi o zastavici funkcije `SERVER_OWNED_TOOL_LOOP_ENABLED` ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ), koja je po defaultu isključena:

- **Zastavica isključena (podrazumevano).** OmniRoute pokreće vještinu i dodaje rezultat odgovoru, kao što je opisano u [Presretanje poziva alata](#tool-call-interception), ali ne poziva model ponovo, tako da model nikada ne vidi rezultat. Na dovršenjima ćaskanja odgovor se i dalje završava pozivom alata modela (`finish_reason: "tool_calls"`) i nosi izlaz u `tool_results`. Da bi nastavio, klijent mora sam poslati rezultat nazad.
- **Zastava uključena.** Za završetak razgovora (`/v1/chat/completions`) i Anthropic poruke (`/v1/messages`), OmniRoute šalje rezultate vještina nazad u model i vraća sljedeći odgovor modela (`src/lib/skills/serverOwnedToolLoop.ts`). Obavlja najviše 3 naknadna poziva (`MAX_FOLLOW_UPS`) u okviru budžeta od 120 sekundi (`LOOP_BUDGET_MS`). Petlja se rano zaustavlja, a odgovor prenosi dosad prikupljene rezultate vještina, kada model također pozove alat koji je klijent deklarirao, kada izlaz alata dostigne ograničenje veličine, ili kada ponestane broj praćenja ili vremenski budžet.

Petlja se izvodi samo za ta dva APIs. Nikada se ne pokreće za zahtjeve za striming ili za odgovore API (`/v1/responses`), šta god oznaka kaže (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`). Pokretanje na zahtjevima za streaming se prati u [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478).

---

## Docker Sandbox

Putanja koda koja nije ugrađena (`eval_code`, `execute_command`) se izvršava unutar Docker-a putem `SandboxRunner`-a (`src/lib/skills/sandbox.ts`). Svaki kontejner se pokreće sa:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (when readOnly=true)
```

Zadane vrijednosti (`SandboxRunner.DEFAULT_CONFIG`):

| Polje            | Zadano          | Napomene                                                |
| ---------------- | --------------- | ------------------------------------------------------- |
| `cpuLimit`       | 100 (= 0.1 CPU) | Podijeljeno sa 1000 prije prosljeđivanja u `--cpus`     |
| `memoryLimit`    | 256 MB          | Tvrdo ograničenje                                       |
| `timeout`        | 30000 ms        | "Soft" prekid putem `SIGTERM` + `docker kill`           |
| `networkEnabled` | `false`         | Postaje `--network none`                                |
| `readOnly`       | `true`          | Root FS samo za čitanje; `/tmp` i `/workspace` su tmpfs |

`SandboxRunner.kill(id)` i `killAll()` su izloženi za gašenje; pokrenuti kontejneri se prate u `runningContainers: Map<string, ChildProcess>`.

### Sandbox varijable okruženja

Konfigurisano putem `process.env` u `src/lib/skills/builtins.ts`:

| Varijabla okruženja               | Zadano           | Svrha                                                                                      |
| --------------------------------- | ---------------- | ------------------------------------------------------------------------------------------ |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB) | Ograničenje za `file_read` i `file_write`                                                  |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`         | Ograničenje za tijelo odgovora `http_request`                                              |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`         | Ograničenje za stdout/stderr vraćen pozivaocu                                              |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`          | Zadano vrijeme čekanja za komande u sandbox-u; ograničeno na 60 s                          |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`          | Glavna kapija za odlazni saobraćaj. Postavite `1` ili `true` da omogućite opt-in po pozivu |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (vidi ispod)     | Lista dozvoljenih Docker slika razdvojena zarezima                                         |

Zadane dozvoljene slike: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`. Svi dodaci putem `SKILLS_ALLOWED_SANDBOX_IMAGES` se spajaju sa zadanim vrijednostima; nepoznate slike se odbijaju od strane `normalizeImage()`.

> Napomena: ne postoji posebna `SKILLS_EXECUTION_TIMEOUT_MS` varijabla okruženja. Vrijeme čekanja za handler koji nije u sandbox-u je hardkodirano na 30 s u `SkillExecutor` (`executor.ts:13`), ali se može nadjačati tokom izvršavanja putem `skillExecutor.setTimeout(ms)`.

### Izolacija radnog prostora

`file_read` i `file_write` razrješavaju svaku putanju relativno u odnosu na radni prostor po API ključu na `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/`. Path traversal (`..`) i zabranjeni segmenti (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) se odbijaju prije bilo kakvog I/O diska.

### HTTP očvršćavanje

`http_request` (`builtins.ts:257`):

- Lista dozvoljenih metoda: `GET, HEAD, POST, PUT, PATCH, DELETE`
- Blokirana odlazna zaglavlja: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- Preusmjeravanja onemogućena (`allowRedirect: false`)
- Usmjereno kroz `safeOutboundFetch` sa `guard: "public-only"` (privatni/loopback opsezi blokirani)
- Odgovor skraćen na `SKILLS_MAX_HTTP_RESPONSE_BYTES`; klijent vidi `truncated: true`

---

## Skladištenje

Šema se nalazi u dvije migracije:

- `src/lib/db/migrations/016_create_skills.sql` — osnovne `skills` i `skill_executions` tabele, sa indeksima na `(api_key_id, name)` i `(skill_id, status, created_at)`.
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — dodaje `mode`, `source_provider`, `tags` (JSON), `install_count` u `skills`.

`skill_executions.status` je ograničen na nivou baze podataka: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`.

---

## REST API

Sve krajnje tačke žive pod `src/app/api/skills/`. Zahtjevaju krajnje točke upravljanja (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`).** menadžment aut** preko `requireManagementAuth()`. marketplace/install tokovi koriste lakši `isAuthenticated()` (ključ sesije ili API ).

| Krajnja tačka | Metoda | Svrha |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | Navedite registrirane vještine. Podržava `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, paginaciju |
| `/api/skills/[id]` | PUT | Ažurirajte `enabled` ili `mode` |
| `/api/skills/[id]` | DELETE | Poništi registraciju po ID-u |
| `/api/skills/install` | POST | Instalirajte prilagođenu vještinu ( + shema koda rukovatelja) |
| `/api/skills/marketplace` | GET | Pretražujte SkillsMP katalog (vraća popularne zadane postavke kada je `q` prazan) |
| `/api/skills/marketplace/install` | POST | Instalirajte SkillsMP skill (zahtijeva aktivan provajder = `skillsmp`) |
| `/api/skills/skillssh` | GET | Pretraži skills.sh katalog (`?q=&limit=`, ograničeno na 100) |
| `/api/skills/skillssh/install` | POST | Instalirajte skills.sh skill (zahtijeva aktivan provajder = `skillssh`) |
| `/api/skills/executions` | GET | Paginirana historija izvršenja (`?apiKeyId=`) |
| `/api/skills/executions` | POST | Izvršite ad-hoc registriranu vještinu |

Krajnja točka `POST /api/skills/executions` vraća HTTP `503` sa `{ error: "Skills execution is disabled..." }` kada `settings.skillsEnabled === false` (`executor.ts:42-45`). Operateri mogu prebaciti glavni prekidač** Postavke → AI** .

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

`handlerCode` niz je a** traženje imena rukovaoca** — nije izvršni kod. Izvršitelj ga mapira preko `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`). Instalacije na tržištu umjesto toga pohranjuju `SKILL.md` tekst u ovo polje: kada model pozove takav alat, OmniRoute vraća taj tekst kao rezultat alata, do 32.000 znakova i uz obavijest kada je skraćen. Ne procjenjuje se proizvoljni izvor koji je dostavio korisnik i ne izvršava se kod s tržišta.

---

## MCP alati

Četiri MCP alata obuhvataju površinu vještina (`open-sse/mcp-server/tools/skillTools.ts`). Oni se automatski registruju kada se MCP server pokrene.

| Alat                          | Opis                                                              |
| ----------------------------- | ----------------------------------------------------------------- |
| `omniroute_skills_list`       | Izlistaj vještine, opcioni filteri: `apiKeyId`, `name`, `enabled` |
| `omniroute_skills_enable`     | Omogući/onemogući vještinu putem `skillId`                        |
| `omniroute_skills_execute`    | Izvrši vještinu sa ulaznim podacima (payload)                     |
| `omniroute_skills_executions` | Nedavna istorija izvršenja (podrazumijevano 50, maksimalno 100)   |

Pogledajte [MCP-SERVER.md](./MCP-SERVER.md) za podešavanje transporta i dodjelu opsega.

---

## Dodavanje nove ugrađene vještine

1. **Definirajte rukovatelja** u `src/lib/skills/builtins.ts`. Potpis: `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **Putanja koda u zaštićenom okruženju?** Zovi `sandboxRunner.run(image, command, env, sandboxConfig({...}))`. Koristite `normalizeImage()` protiv liste dozvoljenih.
3. **Putanja sistema datoteka?** Uvek prođite kroz `resolveWorkspacePath(input, context)` pre nego što dodirnete disk.
4. **Mrežni poziv?** Koristite `safeOutboundFetch` sa `guard: "public-only"`; sanirati zaglavlja preko `sanitizeHeaders()`.
5. **Registrirajte se** dodavanjem unosa u `builtinSkills`.
6. **Žica ugrađeni pseudonimi alata** (opciono) u `BUILTIN_TOOL_ALIASES` (`interception.ts:23`) ako uzvodni model emituje drugačije ime.
7. **Testovi** u `src/lib/skills/__tests__/` (Vitest).

---

## Dodavanje prilagođene (ne-ugrađene) vještine

1. Registrujte rukovaoca pri pokretanju procesa:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. Umetnite vještinu putem `POST /api/skills/install` (polje `handlerCode` mora odgovarati registrovanom imenu rukovaoca).
3. Prebacite `mode` na `on` ili `auto` putem `PUT /api/skills/[id]`.

---

## Operativni savjeti

- **Glavni prekidač:** `settings.skillsEnabled = false` blokira sva izvršenja i vraća HTTP `503` na `/api/skills/executions`. Registar nastavlja sa učitavanjem.
- **Zaključavanje izlaznog saobraćaja:** ostavite `SKILLS_SANDBOX_NETWORK_ENABLED` nepostavljenim (podrazumijevano) za potpuno izolovani (air-gapped) sandbox. `networkEnabled: true` po pozivu i dalje zahtijeva glavnu kapiju.
- **Dozvolite specifične slike:** postavite `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"` da proširite listu dozvoljenih.
- **Revizija izvršenja:** `/dashboard/skills/executions` i `omniroute_skills_executions` oba upituju `skill_executions`. Uspješna pokretanja uključuju `durationMs`; neuspjesi uključuju `errorMessage`.
- **Invalidacija keša:** pozovite `skillRegistry.invalidateCache()` nakon ručnih izmjena baze podataka; u suprotnom sačekajte 60 s.
- **Anonimni radni prostor:** kada je `apiKeyId` prazan, svi pozivi se heširaju u isti `"anonymous"` radni prostor — kod koji je svjestan dijeljenja (share-aware) treba uvijek da proslijedi pravi ključ.

## Životni ciklus izvršenja (v3.8.16 +)

`SkillExecutor` (`src/lib/skills/executor.ts`) je a** singleton** koji upravlja svakim prizivanjem vještina. Razumijevanje njegovog životnog ciklusa je kritično za otklanjanje grešaka u vremenskom ograničenju, ponovnim pokušajima i stanju izvršenja.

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

| Podešavanje | Default       | Konfigurabilno preko           |
| ----------- | ------------- | ------------------------------ |
| `timeout`   | `30000` (30s) | `skillExecutor.setTimeout(ms)` |

> **Važno** : Izvršitelj je singleton — pozivajući `setTimeout()` globalno utječe na sve naredne pozive. Vremenska ograničenja po vještini trenutno nisu podržana; ako su vam potrebna različita vremenska ograničenja po vještini, pošaljite odvojene procese ili razdvojite izvršioca.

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

> **Napomena** : `TIMEOUT` status je definiran u enum-u, ali jeste** zapravo nije napisano u DB** po trenutnoj implementaciji izvršioca — timeouts pojavljuju se kao `ERROR` sa porukom `"Skill execution timed out"`. Status enum je rezerviran za buduću upotrebu.

### Inspecting Executions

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

### Ponovite ponašanje

Izvršitelj ne pokušava ponovo. Njegova `execute()` metoda čini samo jedan pokušaj. `maxRetries` je još uvijek polje konfiguracije vještine (`SkillConfigSchema` u `src/lib/skills/schemas.ts`, default `3`), ali ga izvršitelj ne čita.

Za sada, ponovni pokušaji moraju biti implementirani unutar samog rukovatelja vještinom. Ugrađene vještine se registruju kod izvršioca (npr. `registerBuiltinSkills(executor)`); koji god obrađivač koji registrirate može umotati vlastitu petlju za ponovni pokušaj:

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

Enum `SkillMode` (`src/lib/skills/types.ts`) kontroliše **kada i kako** se vještine pozivaju:

```ts
enum SkillMode {
  AUTO = "auto", // LLM odlučuje kada pozvati vještinu
  MANUAL = "manual", // Poziva se samo na eksplicitni zahtjev korisnika
  HYBRID = "hybrid", // AUTO bodovanje + ručno poništavanje
}
```

> **Napomena**: Kodna baza definiše `SkillMode` (AUTO/MANUAL/HYBRID), dok polje `Skill.mode` koristi drugačiji oblik (`"on" | "off" | "auto"`). Oni su povezani, ali nisu identični — `SkillMode` služi za politiku izvršavanja, `Skill.mode` služi za omogućavanje po vještini.

### Kada koristiti koji način rada

| Način rada | Ponašanje LLM-a                                                                    | Slučaj upotrebe                                             |
| ---------- | ---------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| `AUTO`     | LLM može pozvati vještinu kada smatra da je potrebno                               | Vještine opšte namjene (čitanje datoteka, HTTP zahtjevi)    |
| `MANUAL`   | LLM ne može pozvati vještinu; samo eksplicitni `executeSkill` API poziv je pokreće | Osjetljive operacije (upisivanje u bazu podataka, plaćanja) |
| `HYBRID`   | LLM može predložiti vještinu; korisnik mora potvrditi                              | Vještine koje imaju nuspojave, ali nisu opasne              |

### AUTO bodovanje

Kada je aktivan `AUTO` način rada, svaka kandidatska vještina se boduje u odnosu na kontekst zahtjeva pomoću `scoreAutoSkill()` u `src/lib/skills/injection.ts` — aditivni sistem bodovanja cijelim brojevima (podudaranje naziva vještine, preklapanje tokena naziva/oznake/opisa, savjeti o pozadinskom razlogu, bonus/penal za savjet provajdera). Prvih `AUTO_MAX_SKILLS = 5` vještina sa `score >= AUTO_MIN_SCORE = 3` se ubacuju kao pozivi alata, izjednačeni rezultati se rješavaju pomoću `installCount`, a zatim naziva. Pogledajte punu tabelu bodova u [**Generisanje šeme alata → AUTO bodovanje**](#auto-scoring) ranije u ovom dokumentu; ne postoji prag tipa `0.6` sa pomičnim zarezom i nema bodovanja u `registry.ts`.

---

## Ugrađeni katalog vještina

OmniRoute se isporučuje s odabranim skupom ugrađenih vještina (`src/lib/skills/builtins.ts`). Najčešći:

### Ostale ugrađene kategorije

| Kategorija | Vještine                                                 | Mode   |
| ---------- | -------------------------------------------------------- | ------ |
| File I/O   | `file_read`, `file_write`                                | AUTO   |
| HTTP       | `http_request`                                           | AUTO   |
| Traži      | `web_search`                                             | AUTO   |
| Code Exec  | `eval_code` ( JavaScript/Python u sandboxu)              | HYBRID |
| Sistem     | `execute_command` (izvršenje CLI u zaštićenom okruženju) | MANUAL |

### Dodavanje prilagođene vještine

Pogledajte [Plugin SDK & Skills Integration](./PLUGIN_SDK.md) kako biste dodali prilagođenu vještinu putem sistema dodataka.

---

## Vidi također

- [MCP-SERVER.md](./MCP-SERVER.md) — registracija MCP alata i transporti
- [A2A-SERVER.md](./A2A-SERVER.md) — životni ciklus A2A zadatka i dispečiranje vještina
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — uvod za korisnike
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — cjevovod zahtjeva i mapa komponenti
- Izvor: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- Testovi: `src/lib/skills/__tests__/integration.test.ts`

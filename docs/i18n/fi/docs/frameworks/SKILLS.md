# Skills Framework (Suomi)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **Totuuden lähde:** `src/lib/skills/` ja `src/app/api/skills/`

OmniRoute paljastaa laajennettavan Skills-kehyksen, jonka avulla kielimallit (ja operaattorit) muodostavat uudelleenkäytettäviä ominaisuuksia — tiedostojärjestelmän lukumääristä ja HTTP -pyynnöistä hiekkalaatikkokoodin suorittamiseen ja kuratoituihin markkinapaikan taitoihin.

Taito on versioitu, kaavamääritelty työyksikkö. OmniRoute voi lisätä taitoja työkalumäärityksinä lähteviin pyyntöihin, siepata mallista tulevat työkalukutsut, suorittaa täsmäytyskäsittelijän ja syöttää tuloksen takaisin malliin palvelimen omistaman työkalusilmukan ollessa päällä ei-suoratoistopyynnöissä, jotta keskustelu voi jatkua (katso [Striimaus ja palvelimen omistama työkalusilmukka](#streaming-and-the-server-owned-tool-loop) ). Malli ei koskaan näe toteutusta — vain työkalun käyttöliittymän.

---

## Agent Skills vs Omni Skills

OmniRoute on kaksi erillistä mutta toisiaan täydentävää taitojärjestelmää:

| Ulottuvuus        | **Omni taidot** (tämä dokumentti)                                   | **Agenttitaidot**                                                                              |
| :---------------- | :------------------------------------------------------------------ | :--------------------------------------------------------------------------------------------- |
| Tarkoitus         | LLM työkalu injektio + hiekkalaatikko toteutus                      | SKILL.md -luettelo ulkopuolisille toimijoille löydettäväksi ja käytettäväksi                   |
| Totuuden lähde    | `src/lib/skills/` + markkinapaikka                                  | `src/lib/agentSkills/` + `skills/` hakemisto                                                   |
| Suoritusaikatila  | Lisätään lähteviin pyyntöihin, suoritetaan työkalukutsutapahtumissa | Staattinen merkintäluettelo + REST/MCP/A2A -etsinnän päätepisteet                              |
| Kuka sitä käyttää | OmniRoute itse (yhdistelmäreititys, saapuvat LLM -puhelut)          | Ulkopuoliset edustajat, MCP asiakkaat, A2A -orkesterit                                         |
| Laskea            | Muuttuja (markkinapaikkalähtöinen)                                  | 45 luettelomerkintää (23 API + 21 CLI + 1 config)                                              |
| Muoto             | `SkillDefinition` työkalukaaviolla + käsittelijä                    | `SKILL.md` frontmatter + markdown runko                                                        |
| Löytö             | `/api/skills/*` REST + `omniroute_skills_*` MCP työkalut            | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP työkalut + A2A `list-capabilities` |

**Omni taidot** ovat suoritusmoottori — ne määrittelevät mitä OmniRoute _voi tehdä_, kun LLM kutsuu työkalun.

**Agenttitaidot** ovat dokumentaatioluettelo — jonka he selittävät ulkoisille agenteille _kuinka käytetään_ OmniRoute:n REST API ja CLI, strukturoiduilla SKILL.md tiedostoilla, jotka voidaan syöttää suoraan agenttikehotteisiin.

Katso Agent Skills -luettelo, generaattori, MCP työkalut ja A2A -taito [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## Käsitteet

### Taitojen lähteet

Samassa rekisterissä on kolme taitojen lähdettä:

1. **Sisäänrakennetut taidot** (`src/lib/skills/builtins.ts`) — toimitetaan OmniRoute kanssa. Käsittele yleisiä tapauksia:
   - `file_read`, `file_write` — API-avaimen mukainen hiekkalaatikkotyötila `<DATA_DIR>/skills/workspaces/<hashed-key>/` alla
   - `http_request` — lähtevä HTTP kautta `safeOutboundFetch` `guard: "public-only"` llä
   - `web_search` — liitettävä hakupalvelu välimuistilla (`executeWebSearch`)
   - `eval_code` — Docker-hiekkalaatikko `node` tai `python` suoritus
   - `execute_command` — Docker-hiekkalaatikkokomento
2. **SkillsMP** ( OmniRoute Marketplace) — haettu `https://skillsmp.com/api/v1/skills/search`. Vaatii `skillsmpApiKey` n asetuksissa.
3. **SkillsSH** (`skills.sh` -yhteisöluettelo) — haettu `https://skills.sh/api/search`. Todennusta ei tarvita; SKILL.md sisältö vedetty GitHub rawista.

Yksi "aktiivinen toimittaja" hallitsee, mistä luettelosta kojelauta asentaa (`src/lib/skills/providerSettings.ts`). Vaihda se alle** Asetukset → Muisti ja taidot** . Oletus: `skillsmp`.

### Taitojen identiteetti

Taidot näppäilevät `name@version` muistin sisäisessä rekisterissä (`src/lib/skills/registry.ts`). Version on oltava semver (`^\d+\.\d+\.\d+$`). `resolveVersion()` ymmärtää `^`, `~`, `>`, `>=`, `<`, `<=`, `==` ja tarkan haun rajoitukset.

### Taitotila

Jokaisella taidolla on ajonaikainen tila, joka ohjaa, milloin se lisätään:

| tila   | Käyttäytyminen                                                                                     |
| ------ | -------------------------------------------------------------------------------------------------- |
| `on`   | Aina ruiskutettu työkalun määritelmänä                                                             |
| `off`  | Ei koskaan ruiskutettu, ei koskaan suoritettavissa                                                 |
| `auto` | Saapuvaa pyyntöä vastaan pisteytetty; ruiskutetaan vain, jos pisteet ≥ `AUTO_MIN_SCORE` (oletus 3) |

`auto` on oletusarvo marketplace-asennetuille taidoille. `enabled=true` ja `mode="off"` yhdessä tarkoittavat "rekisteröityjä, mutta ei-aktiivisia" — vaihtaminen `enabled` vaihtamiseen legacy-sarakkeen kautta häiritsee myös `mode`, joten vanhemmat koodipolut pysyvät johdonmukaisina (`src/app/api/skills/[id]/route.ts`).

Taidot lisätään vain pyyntöihin, joissa OmniRoute suorittaa ei-suoratoistoa, joten `"stream": true` -pyyntö ei yleensä saa mitään tilasta riippumatta. Katso [Suoratoisto ja palvelimen omistama työkalusilmukka](#streaming-and-the-server-owned-tool-loop).

### Tila (teloitukset)

Taitojen suorituksia seurataan `skill_executions` taulukossa seuraavilla tiloilla (`src/lib/skills/types.ts`):

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### Rekisterin välimuisti

`SkillRegistry` on singleton, jossa on 60 sekunnin TTL välimuisti (`registry.ts:14`). `loadFromDatabase()` on idempotent ja poistaa samanaikaiset puhelut `pendingLoad` kautta. Mikä tahansa kirjoitus (`register`/`unregister`/`unregisterById`) mitätöi välimuistin. Hae versioita `getSkillVersions(name)` ja `resolveVersion(name, constraint)` kautta.

### Palveluntarjoajan tietoinen injektio

`injectSkills()` in `src/lib/skills/injection.ts` on aloituskohta, joka muuttaa rekisteröidyt taidot toimittajakohtaisiksi työkalumäärityksiksi:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

Työkalun nimi on koodattu muodossa `name@version`, jotta ohjaaja voi valita oikean version, kun malli kutsuu sitä takaisin.

### AUTO Pisteet

Kun `mode="auto"`, jokainen ehdokastaito pisteytetään pyyntökontekstia vasten (`scoreAutoSkill()` in `injection.ts`):

| Signaali                                            | Pisteet        |
| --------------------------------------------------- | -------------- |
| Taidon nimi esiintyy sanatarkasti kontekstissa      | +6             |
| Jokainen nimimerkki vastaa kontekstitunnusta        | +2             |
| Jokainen tunnisteen alimerkkijono vastaa kontekstia | +3             |
| Jokainen kuvaustunnus vastaa kontekstia             | +1             |
| Taustasyy vastaa nimeä                              | + 2 per merkki |
| Taustasyy vastaa tunnistetta                        | + 2 per merkki |
| Tagien tarjoajavinkki vastaa pyynnön tarjoajaa      | +2 / −2        |

Parhaat `AUTO_MAX_SKILLS = 5` -taidot `score >= AUTO_MIN_SCORE = 3` :llä ruiskutetaan. Sidot katkaistaan `installCount` :llä (desc), sitten aakkosellisella nimellä (`injection.ts:225-235`).

### Työkalu Puhelun sieppaus

Keskustelun käsittelijä kutsuu `handleToolCallExecution()` n `src/lib/skills/interception.ts` sen jälkeen, kun ylävirta palauttaa työkalukutsuvastauksen:

1. `extractToolCalls()` lukee tarjoajakohtaisia muotoja (OpenAI `tool_calls` / Vastaukset `function_call`, Anthropic `tool_use`, Gemini `functionCalls`).
2. Sisäänrakennetut työkalualiakset (esim. `omniroute_web_search` → `web_search`) ratkaistaan ensin. Sisäänrakennetut käsittelijät toimivat linjassa.
3. Kaikki muu kulkee `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })` kautta.
4. Tulokset liitetään takaisin vastaukseen: `tool_results` taulukko Chat Completions -kohdassa, `function_call_output` kohteet vastaukset-kohdassa API ja yksinkertaiset avustajatekstilohkot Anthropic -viesteissä, koska Anthropic hyväksyy `tool_result` -lohkot vain käyttäjän viesteissä. Poikkeuksena on `omniroute_web_search`, josta tulee `server_tool_use` + `web_search_tool_result` -pari.

`customSkillExecutionEnabled` suorituskontekstissa voidaan asettaa `false` ksi sallimaan vain sisäänrakennettu sieppaus (käytetään pyyntöpoluilla, jotka poistavat käyttäjän määrittämät käsittelijät).

### Suoratoisto ja palvelimen omistama työkalusilmukka

Taidot ja sisäänrakennetut muistityökalut lisätään vain pyyntöihin, joita OmniRoute suorittaa ei-suoratoistona (`open-sse/handlers/chatCore/memorySkillsInjection.ts`). OmniRoute sieppaa työkalukutsut vain ei-suoratoistopolulla, ja suoratoistoasiakas käyttää työkalujaan itse, joten `"stream": true` -pyyntö ei saa lisättyjä työkaluja eikä sille koskaan anneta työkalua, jota se ei ole ilmoittanut. Poikkeuksena on suoratoistovastausten API -asiakas tai Claude asiakas, joka on reititetty Cursor, joka ilmoittaa `web_search` työkalun, jonka OmniRoute korvaa omalla varalla: OmniRoute suorittaa pyynnön ei-suoratoistosta ja toistaa lopullisen vastauksen muodossa SSE (`open-sse/handlers/chatCore.ts`), joten se noudattaa alla olevia ei-suoratoistosääntöjä. Taitoja tai muistia tarvitseva suoratoistoagentti voi kutsua niitä MCP kautta `omniroute_skills_*` työkaluilla (katso [MCP Tools](#mcp-tools) ) ja `omniroute_memory_*` -työkaluilla.

Ei-suoratoistopyynnössä se, mitä tapahtuu sen jälkeen, kun malli kutsuu lisättyä taitoa, riippuu `SERVER_OWNED_TOOL_LOOP_ENABLED` -ominaisuuslipusta ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ), joka on oletuksena pois päältä:

- **Lippu pois päältä (oletus).** OmniRoute suorittaa taidon ja lisää tuloksen vastaukseen, kuten on kuvattu kohdassa [Tool Call Interception](#tool-call-interception), mutta se ei kutsu mallia uudelleen, joten malli ei koskaan näe tulosta. Chat Completions -viestissä vastaus päättyy silti mallin työkalukutsuun (`finish_reason: "tool_calls"`) ja välittää tulosteen muodossa `tool_results`. Jatkaakseen asiakkaan on lähetettävä tulos itse takaisin.
- **Lippu päällä.** Chat Completions (`/v1/chat/completions`) ja Anthropic Messages (`/v1/messages`) kohdalla OmniRoute lähettää taitotulokset takaisin mallille ja palauttaa mallin seuraavan vastauksen (`src/lib/skills/serverOwnedToolLoop.ts`). Se soittaa enintään 3 jatkopuhelua (`MAX_FOLLOW_UPS`) 120 sekunnin budjetin (`LOOP_BUDGET_MS`) sisällä. Silmukka pysähtyy aikaisin ja vastaus kantaa tähän mennessä kerätyt taitotulokset, kun malli myös kutsuu asiakkaan ilmoittamaa työkalua, kun työkalun tuotos saavuttaa kokorajansa tai kun seurantamäärä tai aikabudjetti loppuu.

Silmukka toimii vain näille kahdelle APIs. Se ei koskaan suorita suoratoistopyyntöjä tai vastauksia API (`/v1/responses`), mitä lippu sanoo (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`). Sen suorittamista suoratoistopyynnöissä seurataan [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478) -muodossa.

---

## Docker-hiekkalaatikko

Sisäänrakentamattomat koodipolut (`eval_code`, `execute_command`) suoritetaan Dockerissa `SandboxRunner`-luokan (`src/lib/skills/sandbox.ts`) kautta. Jokainen säilö käynnistetään seuraavilla asetuksilla:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (kun readOnly=true)
```

Oletusarvot (`SandboxRunner.DEFAULT_CONFIG`):

| Kenttä           | Oletusarvo      | Huomautukset                                                                                           |
| ---------------- | --------------- | ------------------------------------------------------------------------------------------------------ |
| `cpuLimit`       | 100 (= 0.1 CPU) | Jaetaan 1000:lla ennen välittämistä `--cpus`-valitsimelle                                              |
| `memoryLimit`    | 256 MB          | Kiinteä raja                                                                                           |
| `timeout`        | 30000 ms        | Pehmeä lopetus `SIGTERM`-signaalilla + `docker kill`                                                   |
| `networkEnabled` | `false`         | Muuttuu muotoon `--network none`                                                                       |
| `readOnly`       | `true`          | Juuritiedostojärjestelmä on vain luku -tilassa; `/tmp` ja `/workspace` ovat tmpfs-tiedostojärjestelmiä |

`SandboxRunner.kill(id)` ja `killAll()` ovat käytettävissä sammutusta varten; käynnissä olevia säilöjä seurataan `runningContainers: Map<string, ChildProcess>`-rakenteessa.

### Hiekkalaatikon ympäristömuuttujat

Määritetään `process.env`-objektin kautta tiedostossa `src/lib/skills/builtins.ts`:

| Ympäristömuuttuja                 | Oletusarvo       | Tarkoitus                                                                                                                 |
| --------------------------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB) | Enimmäiskoko toiminnoille `file_read` ja `file_write`                                                                     |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`         | `http_request`-vastauksen rungon enimmäiskoko                                                                             |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`         | Kutsujalle palautettavien stdout/stderr-tulosteiden enimmäispituus                                                        |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`          | Hiekkalaatikoitujen komentojen oletusaikakatkaisu; enintään 60 s                                                          |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`          | Pääportti ulospäin suuntautuvalle liikenteelle. Aseta arvoksi `1` tai `true`, jotta kutsukohtainen käyttöönotto sallitaan |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (katso alta)     | Pilkuilla eroteltu sallittujen Docker-levykuvien luettelo                                                                 |

Oletusarvoisesti sallitut levykuvat: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`. Kaikki muuttujan `SKILLS_ALLOWED_SANDBOX_IMAGES` kautta tehdyt lisäykset yhdistetään oletusarvoihin; `normalizeImage()` hylkää tuntemattomat levykuvat.

> Huomautus: erillistä `SKILLS_EXECUTION_TIMEOUT_MS`-ympäristömuuttujaa ei ole. Muualla kuin hiekkalaatikossa toimivan käsittelijän aikakatkaisu on kiinteästi määritetty 30 sekunniksi `SkillExecutor`-luokassa (`executor.ts:13`), mutta se voidaan ohittaa suorituksen aikana kutsumalla `skillExecutor.setTimeout(ms)`.

### Työtilan eristäminen

`file_read` ja `file_write` ratkaisevat jokaisen polun suhteessa API-avainkohtaiseen työtilaan polussa `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/`. Polun läpikulku (`..`) ja kielletyt segmentit (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) hylätään ennen levyn syöttö- tai tulostustoimintoja.

### HTTP-suojaus

`http_request` (`builtins.ts:257`):

- Sallittujen metodien luettelo: `GET, HEAD, POST, PUT, PATCH, DELETE`
- Estetyt lähtevät otsakkeet: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- Uudelleenohjaukset poistettu käytöstä (`allowRedirect: false`)
- Reititetään `safeOutboundFetch`-toiminnon kautta käyttäen asetusta `guard: "public-only"` (yksityiset ja loopback-osoitealueet estetään)
- Vastaus katkaistaan kohdassa `SKILLS_MAX_HTTP_RESPONSE_BYTES`; asiakas näkee arvon `truncated: true`

---

## Tallennus

Skeema sijaitsee kahdessa migraatiossa:

- `src/lib/db/migrations/016_create_skills.sql` — `skills`- ja `skill_executions`-perustaulut sekä indeksit sarakkeille `(api_key_id, name)` ja `(skill_id, status, created_at)`.
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — lisää `skills`-tauluun sarakkeet `mode`, `source_provider`, `tags` (JSON) ja `install_count`.

Tietokanta rajoittaa `skill_executions.status`-arvoa: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`.

---

## REST API

Kaikki päätepisteet ovat `src/app/api/skills/` alla. Hallintapäätepisteet (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`) vaativat** johdon todennus** `requireManagementAuth()` kautta. marketplace/install -virrat käyttävät kevyempää `isAuthenticated()` (istunto tai API -näppäin).

| Päätepiste | Menetelmä | Tarkoitus |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | Listaa rekisteröidyt taidot. Tukee `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, sivutusta |
| `/api/skills/[id]` | PUT | Päivitä `enabled` tai `mode` |
| `/api/skills/[id]` | DELETE | Peruuta rekisteröinti tunnuksella |
| `/api/skills/install` | POST | Asenna mukautettu taito (käsittelijäkoodin + -skeema) |
| `/api/skills/marketplace` | GET | Hae SkillsMP -luettelosta (palauttaa suositut oletusasetukset, kun `q` on tyhjä) |
| `/api/skills/marketplace/install` | POST | Asenna SkillsMP -taito (vaatii aktiivisen palveluntarjoajan = `skillsmp`) |
| `/api/skills/skillssh` | GET | Hae skills.sh -luettelosta (`?q=&limit=`, rajattu 100) |
| `/api/skills/skillssh/install` | POST | Asenna skills.sh -taito (vaatii aktiivisen palveluntarjoajan = `skillssh`) |
| `/api/skills/executions` | GET | Sivutettu teloitushistoria (`?apiKeyId=`) |
| `/api/skills/executions` | POST | Suorita rekisteröity taito ad-hoc |

`POST /api/skills/executions` -päätepiste palauttaa HTTP `503` ja `{ error: "Skills execution is disabled..." }`, kun `settings.skillsEnabled === false` (`executor.ts:42-45`). Käyttäjät voivat kääntää pääkytkimen pois päältä** Asetukset → AI** .

### Esimerkki: asenna mukautettu taito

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

`handlerCode` -merkkijono on a** Käsittelijän nimen haku** — ei ole suoritettava koodi. Suoritin kartoittaa sen `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`) kautta. Marketplace-asennukset tallentavat `SKILL.md` tekstin tähän kenttään: kun malli kutsuu tällaista työkalua, OmniRoute palauttaa kyseisen tekstin työkalutuloksena, enintään 32 000 merkkiä ja ilmoituksella, kun se katkaistiin. Mielivaltaista käyttäjän toimittamaa lähdettä ei arvioida, eikä markkinapaikan koodia suoriteta.

---

## MCP-työkalut

Neljä MCP-työkalua toimii taitorajapinnan kääreenä (`open-sse/mcp-server/tools/skillTools.ts`). Ne rekisteröidään automaattisesti MCP-palvelimen käynnistyessä.

| Työkalu                       | Kuvaus                                                                |
| ----------------------------- | --------------------------------------------------------------------- |
| `omniroute_skills_list`       | Listaa taidot; valinnaiset suodattimet: `apiKeyId`, `name`, `enabled` |
| `omniroute_skills_enable`     | Ota taito käyttöön tai poista se käytöstä `skillId`-arvon perusteella |
| `omniroute_skills_execute`    | Suorita taito syötekuormalla                                          |
| `omniroute_skills_executions` | Viimeaikainen suoritushistoria (oletus 50, enintään 100)              |

Katso siirtoyhteyden määritys ja käyttöoikeuksien kohdistukset tiedostosta [MCP-SERVER.md](./MCP-SERVER.md).

---

## Uuden sisäänrakennetun taidon lisääminen

1. **Määrittele käsittelijä** `src/lib/skills/builtins.ts`. Allekirjoitus: `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **Sandbox-koodipolku?** Soita `sandboxRunner.run(image, command, env, sandboxConfig({...}))`. Käytä `normalizeImage()` kirjainta sallittujen luettelossa.
3. **Tiedostojärjestelmän polku?** Kulje aina `resolveWorkspacePath(input, context)` läpi ennen kuin kosket levyyn.
4. **Verkkopuhelu?** Käytä `safeOutboundFetch` `guard: "public-only"` kanssa; desinfioi otsikot `sanitizeHeaders()` kautta.
5. **Rekisteröidy** lisäämällä merkinnän `builtinSkills`.
6. **Johda sisäänrakennetut työkalualiakset** (valinnainen) `BUILTIN_TOOL_ALIASES` :ssa (`interception.ts:23`), jos ylävirran malli lähettää eri nimen.
7. **Testit** in `src/lib/skills/__tests__/` (Vitest).

---

## Uuden mukautetun (ei-sisäänrakennetun) taidon lisääminen

1. Rekisteröi käsittelijä prosessin käynnistyessä:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. Lisää taito kutsumalla `POST /api/skills/install` (`handlerCode`-kentän on vastattava rekisteröidyn käsittelijän nimeä).
3. Vaihda `mode` arvoon `on` tai `auto` kutsumalla `PUT /api/skills/[id]`.

---

## Käyttövinkkejä

- **Pääkytkin:** `settings.skillsEnabled = false` estää kaikki suoritukset ja palauttaa HTTP `503` -vastauksen reitillä `/api/skills/executions`. Rekisterin lataaminen jatkuu.
- **Rajoita ulospäin suuntautuvaa liikennettä:** pidä `SKILLS_SANDBOX_NETWORK_ENABLED` määrittämättömänä (oletus), jotta hiekkalaatikko on täysin eristetty verkosta. Kutsukohtainen `networkEnabled: true` edellyttää silti pääkytkimen sallintaa.
- **Salli tietyt näköistiedostot:** laajenna sallittujen luetteloa asettamalla `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"`.
- **Tarkasta suoritukset:** sekä `/dashboard/skills/executions` että `omniroute_skills_executions` tekevät kyselyn `skill_executions`-kohteeseen. Onnistuneet suoritukset sisältävät `durationMs`-arvon, epäonnistuneet suoritukset `errorMessage`-arvon.
- **Välimuistin mitätöinti:** kutsu `skillRegistry.invalidateCache()` manuaalisten tietokantamuutosten jälkeen; muussa tapauksessa odota 60 s.
- **Anonyymi työtila:** kun `apiKeyId` on tyhjä, kaikki kutsut hajautetaan samaan `"anonymous"`-työtilaan — jakamisen huomioivan koodin tulee aina välittää oikea avain.

---

## Suorituksen elinkaari (v3.8.16 +)

`SkillExecutor` (`src/lib/skills/executor.ts`) on a** singleton** joka hallitsee jokaisen taidon kutsumisen. Sen elinkaaren ymmärtäminen on tärkeää aikakatkaisujen, uudelleenyritysten ja suoritustilan virheenkorjauksen kannalta.

### 5-vaiheinen elinkaari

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

### Oletuskokoonpano

| Asetus    | Oletus        | Konfiguroitavissa kautta       |
| --------- | ------------- | ------------------------------ |
| `timeout` | `30000` (30s) | `skillExecutor.setTimeout(ms)` |

> **Tärkeää** : Toteuttaja on yksittäinen —, joka kutsuu `setTimeout()` vaikuttaa kaikkiin myöhempiin kutsuihin maailmanlaajuisesti. Taitokohtaisia aikakatkaisuja ei tällä hetkellä tueta. Jos tarvitset erilaisia aikakatkaisuja taitoa kohden, lähetä erilliset prosessit tai haaroittele suorittaja.

### Tilan arvot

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

> **Huom** : `TIMEOUT` tila on määritelty luettelossa, mutta se on** ei varsinaisesti kirjoitettu DB:hen** nykyisen suorittimen toteutuksen — aikakatkaisut näkyvät muodossa `ERROR` viestin `"Skill execution timed out"` kanssa. Tilaluettelo on varattu tulevaa käyttöä varten.

### Teloitusten tarkastaminen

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

### Yritä uudelleen

Toimeenpanija ei yritä uudelleen. Sen `execute()` menetelmä tekee yhden yrityksen. `maxRetries` on edelleen taitomäärityksen kenttä (`SkillConfigSchema` in `src/lib/skills/schemas.ts`, oletus `3`), mutta suorittaja ei lue sitä.

Toistaiseksi uudelleenyritykset on toteutettava itse taitojen käsittelijän sisällä. Sisäänrakennetut taidot rekisteröidään toimeenpanijaa vastaan (esim. `registerBuiltinSkills(executor)`); kumpi tahansa rekisteröimäsi käsittelijä voi kääriä oman uudelleenyrityssilmukansa:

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

## SkillMode yksityiskohtaisesti

`SkillMode`-enumeraatio (`src/lib/skills/types.ts`) määrittää, **milloin ja miten** taitoja kutsutaan:

```ts
enum SkillMode {
  AUTO = "auto", // LLM päättää, milloin taitoa kutsutaan
  MANUAL = "manual", // Kutsutaan vain käyttäjän nimenomaisesta pyynnöstä
  HYBRID = "hybrid", // AUTO-pisteytys + manuaalinen ohitus
}
```

> **Huomautus**: Koodikanta määrittelee `SkillMode`-enumeraation (AUTO/MANUAL/HYBRID), kun taas `Skill.mode`-kenttä käyttää erilaista muotoa (`"on" | "off" | "auto"`). Ne liittyvät toisiinsa, mutta eivät ole identtisiä — `SkillMode` määrittää suorittajan käytännön, kun taas `Skill.mode` määrittää yksittäisen taidon käyttöönoton.

### Milloin kutakin tilaa käytetään

| Tila     | LLM:n toiminta                                                                         | Käyttötapaus                                                        |
| -------- | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| `AUTO`   | LLM voi kutsua taitoa, kun se katsoo sen tarpeelliseksi                                | Yleiskäyttöiset taidot (tiedostojen luku, HTTP-pyynnöt)             |
| `MANUAL` | LLM ei voi kutsua taitoa; vain eksplisiittinen `executeSkill`-API-kutsu käynnistää sen | Arkaluonteiset toiminnot (tietokantakirjoitukset, maksut)           |
| `HYBRID` | LLM voi ehdottaa taitoa; käyttäjän on vahvistettava se                                 | Taidot, joilla on sivuvaikutuksia mutta jotka eivät ole vaarallisia |

### AUTO-pisteytys

Kun `AUTO`-tila on aktiivinen, jokainen ehdokastaito pisteytetään pyyntökontekstia
vasten `scoreAutoSkill()`-funktiolla tiedostossa `src/lib/skills/injection.ts` — kyseessä on
additiivinen kokonaislukupistejärjestelmä (taidon nimen vastaavuus, nimen/tunnisteen/kuvauksen
tokenien päällekkäisyys, taustasyyn vihjeet sekä palveluntarjoajavihjeen bonus/rangaistus). Enintään
`AUTO_MAX_SKILLS = 5` taitoa, joiden `score >= AUTO_MIN_SCORE = 3`, injektoidaan
kutsuttaviksi työkaluiksi. Tasapisteet ratkaistaan ensin `installCount`-arvon ja sitten nimen perusteella. Katso koko pistetaulukko
tämän dokumentin aiemmasta osiosta [**Työkaluskeeman luonti → AUTO-pisteytys**](#auto-scoring);
käytössä ei ole liukulukuista `0.6`-tyyppistä kynnysarvoa eikä `registry.ts`-pisteytystä.

---

## Sisäänrakennettu taitoluettelo

OmniRoute toimittaa sisäänrakennetut taidot (`src/lib/skills/builtins.ts`). Yleisimmät:

### Muut sisäänrakennetut luokat

| Luokka       | Taidot                                            | tila   |
| ------------ | ------------------------------------------------- | ------ |
| Tiedosto I/O | `file_read`, `file_write`                         | AUTO   |
| HTTP         | `http_request`                                    | AUTO   |
| Haku         | `web_search`                                      | AUTO   |
| Code Exec    | `eval_code` (hiekkalaatikko JavaScript/Python)    | HYBRID |
| Järjestelmä  | `execute_command` (hiekkalaatikko- CLI -suoritus) | MANUAL |

### Mukautetun taidon lisääminen

Katso [Plugin SDK & Skills Integration](./PLUGIN_SDK.md), kuinka voit lisätä mukautetun taidon laajennusjärjestelmän kautta.

---

## Katso myös

- [MCP-SERVER.md](./MCP-SERVER.md) — MCP-työkalujen rekisteröinti ja siirtomekanismit
- [A2A-SERVER.md](./A2A-SERVER.md) — A2A-tehtävien elinkaari ja taitojen välitys
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — käyttäjille suunnattu johdanto
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — pyyntöjen käsittelyketju ja komponenttikartta
- Lähdekoodi: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- Testit: `src/lib/skills/__tests__/integration.test.ts`

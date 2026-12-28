# Skills Framework (Slovenčina)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **Zdroj pravdy:** `src/lib/skills/` a `src/app/api/skills/`

OmniRoute odhaľuje rozšíriteľný rámec zručností, ktorý umožňuje jazykovým modelom (a operátorom) zostavovať opätovne použiteľné schopnosti — od čítania súborového systému a požiadaviek HTTP až po vykonávanie kódu v izolovanom priestore a kurátorské zručnosti na trhu.

Zručnosť je verzovaná, schémou definovaná jednotka práce. OmniRoute môže vložiť zručnosti ako definície nástrojov do odchádzajúcich požiadaviek, zachytiť volania nástroja prichádzajúce z modelu, spustiť obslužný program zhody a pri požiadavkách bez streamovania so zapnutou slučkou nástrojov vlastnenou serverom odovzdať výsledok späť do modelu, aby konverzácia mohla pokračovať (pozri [Streamovanie a slučka nástrojov vlastnená serverom](#streaming-and-the-server-owned-tool-loop) ). Model nikdy nevidí implementáciu — iba rozhranie nástroja.

---

## Zručnosti agentov verzus Omni Skills

OmniRoute má dva odlišné, ale vzájomne sa dopĺňajúce systémy zručností:

| Rozmer         | **Omni Skills** (tento dokument)                                                   | **Schopnosti agentov**                                                                         |
| :------------- | :--------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------- |
| Účel           | LLM tool injection + sandboxed prevedenie                                          | SKILL.md katalóg pre externých agentov na objavovanie a konzumáciu                             |
| Zdroj pravdy   | trhovisko `src/lib/skills/` +                                                      | `src/lib/agentSkills/` + `skills/` adresár                                                     |
| Runtime režim  | Vložené do odchádzajúcich požiadaviek, spustené pri udalostiach vyvolania nástroja | Koncové body zisťovania statických cien + REST/MCP/A2A                                         |
| Kto to používa | samotné OmniRoute (kombinované smerovanie, prichádzajúce hovory LLM )              | Externí agenti, klienti MCP, orchestrátori A2A                                                 |
| počítať        | Premenné (riadené trhom)                                                           | 45 katalógových záznamov (23 API + 21 CLI + 1 konfigurácia)                                    |
| Formátovať     | `SkillDefinition` so schémou nástroja + handler                                    | `SKILL.md` frontmatter + markdown                                                              |
| Discovery      | `/api/skills/*` REST + `omniroute_skills_*` MCP nástroje                           | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP nástroje + A2A `list-capabilities` |

**Omni Skills** sú spúšťacím mechanizmom — ktoré definujú, čo OmniRoute _môže urobiť_, keď LLM vyvolá nástroj.

**Schopnosti agentov** sú katalógom dokumentácie — API vysvetľujú externým agentom _ako používať_ OmniRouteREST a CLI so štruktúrovanými súbormi SKILL.md, ktoré možno vložiť priamo do výziev agentov.

Katalóg zručností agenta, generátor, nástroje MCP a zručnosť A2A nájdete [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## Koncepty

### Zdroje zručností

V tom istom registri koexistujú tri zdroje zručností:

1. **Vstavané zručnosti** (`src/lib/skills/builtins.ts`) — dodávané so OmniRoute. Zvážte bežné prípady:
   - Pracovný priestor karantény `file_read`, `file_write` — per-API-key pod `<DATA_DIR>/skills/workspaces/<hashed-key>/`
   - `http_request` — odchádzajúce HTTP cez `safeOutboundFetch` s `guard: "public-only"`
   - `web_search` — pripojiteľný poskytovateľ vyhľadávania s ukladaním do vyrovnávacej pamäte (`executeWebSearch`)
   - `eval_code` — vykonanie `node` alebo `python` v karanténe Docker
   - `execute_command` — príkaz shellu v karanténe Docker
2. **SkillsMP** (trhovisko OmniRoute ) — získané z `https://skillsmp.com/api/v1/skills/search`. Vyžaduje `skillsmpApiKey` v nastaveniach.
3. **SkillsSH** ( katalóg komunity `skills.sh` ) — prevzaté z `https://skills.sh/api/search`. Nie je potrebná žiadna autorizácia; obsah SKILL.md stiahnutý zo surového GitHub.

Jediný „aktívny poskytovateľ“ riadi, z ktorého katalógu sa dashboard nainštaluje (`src/lib/skills/providerSettings.ts`). Prepnite to pod** Nastavenia → Memory & Skills** . Predvolená hodnota: `skillsmp`.

### Identita zručnosti

Zručnosti sú kľúčované pomocou `name@version` v registri v pamäti (`src/lib/skills/registry.ts`). Verzia musí byť semver (`^\d+\.\d+\.\d+$`). `resolveVersion()` rozumie obmedzeniam `^`, `~`, `>`, `>=`, `<`, `<=`, `==` a presnej zhode.

### Režim zručností

Každá zručnosť má režim runtime, ktorý riadi, kedy sa vstrekuje:

| Režim  | Správanie                                                                                                 |
| ------ | --------------------------------------------------------------------------------------------------------- |
| `on`   | Vždy sa vstrekuje ako definícia nástroja                                                                  |
| `off`  | Nikdy neinjikované, nikdy nespustiteľné                                                                   |
| `auto` | Bodované proti prichádzajúcej žiadosti; vstrekne sa iba vtedy, ak skóre ≥ `AUTO_MIN_SCORE` (predvolené 3) |

`auto` je predvolená hodnota pre zručnosti nainštalované na trhu. `enabled=true` a `mode="off"` spolu znamenajú "registrované, ale neaktívne" prepínanie — `enabled` cez starý stĺpec tiež naráža na `mode` takže staršie kódové cesty zostávajú konzistentné (`src/app/api/skills/[id]/route.ts`).

Zručnosti sa vkladajú iba do požiadaviek, ktoré OmniRoute beží bez streamovania, takže žiadosť so `"stream": true` zvyčajne nedostane žiadnu, bez ohľadu na režim. Pozrite si [časť Streamovanie a slučka nástrojov vlastnených serverom](#streaming-and-the-server-owned-tool-loop).

### Stav (vykonania)

Vykonávanie zručností sa sleduje v tabuľke `skill_executions` s nasledujúcimi stavmi (`src/lib/skills/types.ts`):

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### Cache databázy Registry

`SkillRegistry` je singleton so 60-sekundovou TTL cache (`registry.ts:14`). `loadFromDatabase()` je idempotentný a odstraňuje duplicitné hovory cez `pendingLoad`. Akýkoľvek zápis (`register`/`unregister`/`unregisterById`) zruší platnosť vyrovnávacej pamäte. Vyhľadajte verzie cez `getSkillVersions(name)` a `resolveVersion(name, constraint)`.

### Injekcia s vedomím poskytovateľa

`injectSkills()` v `src/lib/skills/injection.ts` je vstupný bod, ktorý premieňa registrované zručnosti na definície nástrojov špecifických pre poskytovateľa:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

Názov nástroja je zakódovaný ako `name@version`, takže obsluha môže vybrať správnu verziu, keď ju model zavolá späť.

### AUTO bodovanie

Keď `mode="auto"`, každá zručnosť kandidáta je ohodnotená vzhľadom na kontext požiadavky (`scoreAutoSkill()` v `injection.ts`):

| Signál                                                                 | Body         |
| ---------------------------------------------------------------------- | ------------ |
| Názov zručnosti sa objavuje doslovne v kontexte                        | +6           |
| Každý token názvu sa zhoduje s tokenom kontextu                        | +2           |
| Každý podreťazec značky zodpovedá kontextu                             | +3           |
| Každý token popisu zodpovedá kontextu                                  | +1           |
| Dôvod pozadia sa zhoduje s tokenom názvu                               | 2 + za token |
| Dôvod pozadia sa zhoduje so značkou                                    | 2 + za token |
| Nápoveda poskytovateľa v značkách sa zhoduje s poskytovateľom žiadosti | +2 / −2      |

Najlepšie zručnosti `AUTO_MAX_SKILLS = 5` so `score >= AUTO_MIN_SCORE = 3` sú vstreknuté. Ties are broken by `installCount` (desc), then alphabetical name (`injection.ts:225-235`).

### Zachytenie hovoru nástroja

`handleToolCallExecution()` in `src/lib/skills/interception.ts` is invoked by the chat handler after the upstream returns a tool-calling response:

1. `extractToolCalls()` reads provider-specific shapes (OpenAI `tool_calls` / Responses `function_call`, Anthropic `tool_use`, Gemini `functionCalls`).
2. Built-in tool aliases (eg `omniroute_web_search` → `web_search`) are resolved first. Vstavané manipulátory bežia inline.
3. Čokoľvek iné vedie cez `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })`.
4. Výsledky sú spojené späť do odpovede: pole `tool_results` na dokončeniach chatu, položky `function_call_output` na odpovediach API a jednoduché pomocné textové bloky na správach Anthropic, pretože Anthropic akceptuje bloky `tool_result` iba v správach používateľov. The exception is `omniroute_web_search`, which becomes a `server_tool_use` + `web_search_tool_result` pair.

`customSkillExecutionEnabled` v kontexte vykonávania možno nastaviť na `false`, aby sa umožnilo iba vstavané zachytenie (používané cestami požiadaviek, ktoré explicitne zakazujú používateľom definované obslužné programy).

### Streamovanie a nástrojová slučka vlastnená serverom

Zručnosti a vstavané pamäťové nástroje sa vkladajú iba do požiadaviek, ktoré OmniRoute spúšťa nestreaming (`open-sse/handlers/chatCore/memorySkillsInjection.ts`). OmniRoute zachytí volania nástrojov iba na nestreamingovej ceste a streamingový klient spúšťa svoje nástroje sám, takže požiadavka so `"stream": true` nedostane žiadne vstrekované nástroje a nikdy sa nedoručí nástroj, ktorý nedeklaroval. Výnimkou je streaming Responses API klient alebo Claude klient smerovaný na Cursor, ktorý deklaruje `web_search` nástroj, OmniRoute nahradí vlastným záložným: OmniRoute sa spustí, ktoré požaduje non-streaming a prehrá konečnú odpoveď ako SSE (`open-sse/handlers/chatCore.ts`), takže sa riadi pravidlami nestreamingu uvedenými nižšie. Streamovací agent, ktorý potrebuje zručnosti alebo pamäť, ich môže namiesto toho volať cez MCP pomocou nástrojov `omniroute_skills_*` (pozri [MCP Tools](#mcp-tools) ) a `omniroute_memory_*` tools.

Pri požiadavke bez streamovania závisí to, čo sa stane po tom, čo model zavolá injektovanú zručnosť, od príznaku funkcie `SERVER_OWNED_TOOL_LOOP_ENABLED` ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ), ktorý je predvolene vypnutý:

- **Vypnúť príznak (predvolené).** OmniRoute spustí zručnosť a pridá výsledok k odpovedi, ako je popísané v [časti Tool Call Interception](#tool-call-interception), ale už nezavolá model, takže model nikdy neuvidí výsledok. Pri dokončení chatu odpoveď stále končí volaním nástroja modelu (`finish_reason: "tool_calls"`) a nesie výstup v `tool_results`. Ak chcete pokračovať, klient musí výsledok poslať späť sám.
- **Vlajka zapnutá.** V prípade dokončenia chatu (`/v1/chat/completions`) a správ Anthropic (`/v1/messages`), OmniRoute odošle výsledky zručností späť modelu a vráti modelovu ďalšiu odpoveď (`src/lib/skills/serverOwnedToolLoop.ts`). Uskutočňuje maximálne 3 následné hovory (`MAX_FOLLOW_UPS`) v rámci 120-sekundového rozpočtu (`LOOP_BUDGET_MS`). Cyklus sa zastaví skôr a odozva nesie doteraz zhromaždené výsledky zručností, keď model zavolá aj nástroj, ktorý klient deklaroval, keď výstup nástroja dosiahne svoj limit veľkosti alebo keď sa minie počet nadväzujúcich činností alebo časový rozpočet.

Slučka beží len pre tieto dve APIs. Nikdy sa nespustí pre požiadavky na streamovanie alebo pre odpovede API (`/v1/responses`), čokoľvek hovorí príznak (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`). Spustenie pri požiadavkách na streamovanie sa sleduje v [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478).

---

## Sandbox Docker

Cesty kódu, ktoré nie sú vstavané (`eval_code`, `execute_command`), sa spúšťajú v Dockeri prostredníctvom `SandboxRunner` (`src/lib/skills/sandbox.ts`). Každý kontajner sa spúšťa s:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (keď readOnly=true)
```

Predvolené hodnoty (`SandboxRunner.DEFAULT_CONFIG`):

| Pole             | Predvolená hodnota | Poznámky                                                   |
| ---------------- | ------------------ | ---------------------------------------------------------- |
| `cpuLimit`       | 100 (= 0.1 CPU)    | Pred odovzdaním do `--cpus` sa vydelí číslom 1000          |
| `memoryLimit`    | 256 MB             | Pevný limit                                                |
| `timeout`        | 30000 ms           | Šetrné ukončenie cez `SIGTERM` + `docker kill`             |
| `networkEnabled` | `false`            | Zmení sa na `--network none`                               |
| `readOnly`       | `true`             | Koreňový FS iba na čítanie; `/tmp` a `/workspace` sú tmpfs |

Metódy `SandboxRunner.kill(id)` a `killAll()` sú sprístupnené na ukončenie; spustené kontajnery sa sledujú v `runningContainers: Map<string, ChildProcess>`.

### Premenné prostredia sandboxu

Konfigurované prostredníctvom `process.env` v `src/lib/skills/builtins.ts`:

| Premenná prostredia               | Predvolená hodnota | Účel                                                                                                                      |
| --------------------------------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB)   | Limit pre `file_read` a `file_write`                                                                                      |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`           | Limit pre telo odpovede `http_request`                                                                                    |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`           | Limit pre stdout/stderr vrátený volajúcemu                                                                                |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`            | Predvolený časový limit príkazov v sandboxe; obmedzený na 60 s                                                            |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`            | Hlavné povolenie odchádzajúcej komunikácie. Nastavte na `1` alebo `true`, aby bolo možné povolenie pre jednotlivé volania |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (pozri nižšie)     | Čiarkami oddelený zoznam povolených obrazov Dockeru                                                                       |

Predvolene povolené obrazy: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`. Všetky položky pridané prostredníctvom `SKILLS_ALLOWED_SANDBOX_IMAGES` sa zlúčia s predvolenými hodnotami; neznáme obrazy funkcia `normalizeImage()` odmietne.

> Poznámka: neexistuje samostatná premenná prostredia `SKILLS_EXECUTION_TIMEOUT_MS`. Časový limit obslužného mechanizmu mimo sandboxu je v `SkillExecutor` (`executor.ts:13`) pevne nastavený na 30 s, ale počas behu ho možno prepísať prostredníctvom `skillExecutor.setTimeout(ms)`.

### Izolácia pracovného priestoru

`file_read` a `file_write` prekladajú každú cestu relatívne k pracovnému priestoru príslušnému danému kľúču API v `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/`. Prechod mimo adresára (`..`) a zakázané segmenty (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) sa odmietnu ešte pred akoukoľvek diskovou I/O operáciou.

### Zabezpečenie HTTP

`http_request` (`builtins.ts:257`):

- Zoznam povolených metód: `GET, HEAD, POST, PUT, PATCH, DELETE`
- Blokované odchádzajúce hlavičky: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- Presmerovania sú zakázané (`allowRedirect: false`)
- Smerované prostredníctvom `safeOutboundFetch` s `guard: "public-only"` (súkromné rozsahy a rozsahy spätnej slučky sú blokované)
- Odpoveď sa skráti pri `SKILLS_MAX_HTTP_RESPONSE_BYTES`; klient uvidí `truncated: true`

---

## Úložisko

Schéma sa nachádza v dvoch migráciách:

- `src/lib/db/migrations/016_create_skills.sql` — základné tabuľky `skills` a `skill_executions` s indexmi nad `(api_key_id, name)` a `(skill_id, status, created_at)`.
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — pridáva do tabuľky `skills` stĺpce `mode`, `source_provider`, `tags` (JSON), `install_count`.

Hodnota `skill_executions.status` je obmedzená na úrovni databázy: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`.

---

## REST API

Všetky koncové body fungujú pod `src/app/api/skills/`. Koncové body správy (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`) vyžadujú** manažérske oprávnenie** cez `requireManagementAuth()`. Toky marketplace/install používajú zapaľovač `isAuthenticated()` (tlačidlo relácie alebo API ).

| Koncový bod | Metóda | Účel |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | Zoznam zaregistrovaných zručností. Podporuje `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, stránkovanie |
| `/api/skills/[id]` | PUT | Aktualizujte `enabled` alebo `mode` |
| `/api/skills/[id]` | DELETE | Zrušiť registráciu podľa ID |
| `/api/skills/install` | POST | Nainštalujte si vlastnú zručnosť (kód obslužného programu + schéma) |
| `/api/skills/marketplace` | GET | Hľadať v katalógu SkillsMP (vráti obľúbené predvolené hodnoty, keď je `q` prázdne) |
| `/api/skills/marketplace/install` | POST | Nainštalujte si SkillsMP skill (vyžaduje aktívneho poskytovateľa = `skillsmp`) |
| `/api/skills/skillssh` | GET | Hľadať v katalógu skills.sh (`?q=&limit=`, obmedzený na 100) |
| `/api/skills/skillssh/install` | POST | Nainštalujte si skills.sh skill (vyžaduje aktívneho poskytovateľa = `skillssh`) |
| `/api/skills/executions` | GET | Stránkovaná história vykonávania (`?apiKeyId=`) |
| `/api/skills/executions` | POST | Vykonajte registrovanú zručnosť ad-hoc |

Koncový bod `POST /api/skills/executions` vráti HTTP `503` s `{ error: "Skills execution is disabled..." }`, keď `settings.skillsEnabled === false` (`executor.ts:42-45`). Operátori môžu prepnúť hlavný vypínač z** Nastavenia → AI** .

### Príklad: nainštalujte si vlastnú zručnosť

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

Reťazec `handlerCode` je a** vyhľadávanie názvu handlera** — nie je spustiteľný kód. Exekútor to namapuje cez `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`). Inštalácie z Marketplace namiesto toho ukladajú text `SKILL.md` do tohto poľa: keď model zavolá takýto nástroj, OmniRoute vráti tento text ako výsledok nástroja, až do 32 000 znakov a s upozornením, že bol skrátený. Ľubovoľný zdroj dodaný používateľom sa nevyhodnocuje a nespúšťa sa žiadny kód z trhu.

---

## Nástroje MCP

Štyri nástroje MCP obaľujú rozhranie zručností (`open-sse/mcp-server/tools/skillTools.ts`). Automaticky sa registrujú pri spustení servera MCP.

| Nástroj                       | Popis                                                                     |
| ----------------------------- | ------------------------------------------------------------------------- |
| `omniroute_skills_list`       | Zobrazí zoznam zručností, voliteľné filtre: `apiKeyId`, `name`, `enabled` |
| `omniroute_skills_enable`     | Povolí/zakáže zručnosť podľa `skillId`                                    |
| `omniroute_skills_execute`    | Spustí zručnosť so vstupnými údajmi                                       |
| `omniroute_skills_executions` | História nedávnych spustení (predvolene 50, maximálne 100)                |

Informácie o nastavení prenosu a priradení rozsahov nájdete v dokumente [MCP-SERVER.md](./MCP-SERVER.md).

---

## Pridanie novej vstavanej zručnosti

1. **Definujte handler** v `src/lib/skills/builtins.ts`. Podpis: `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **Cesta kódu v karanténe?** Zavolajte `sandboxRunner.run(image, command, env, sandboxConfig({...}))`. Proti zoznamu povolených použite `normalizeImage()`.
3. **Cesta k súborovému systému?** Pred dotykom disku vždy prejdite cez `resolveWorkspacePath(input, context)`.
4. **Sieťový hovor?** Použite `safeOutboundFetch` s `guard: "public-only"`; dezinfikujte hlavičky cez `sanitizeHeaders()`.
5. **Zaregistrujte sa** pridaním záznamu do `builtinSkills`.
6. **Prepojte aliasy vstavaných nástrojov** (voliteľné) v `BUILTIN_TOOL_ALIASES` (`interception.ts:23`), ak predradený model vydáva iný názov.
7. **Testy** v `src/lib/skills/__tests__/` (Vitest).

---

## Pridanie vlastnej (nevstavanej) zručnosti

1. Pri spustení procesu zaregistrujte obslužnú funkciu:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. Vložte zručnosť prostredníctvom `POST /api/skills/install` (pole `handlerCode` sa musí zhodovať s názvom zaregistrovanej obslužnej funkcie).
3. Prepnite `mode` na `on` alebo `auto` prostredníctvom `PUT /api/skills/[id]`.

---

## Prevádzkové tipy

- **Hlavný prepínač:** `settings.skillsEnabled = false` zablokuje všetky spustenia a na `/api/skills/executions` vráti HTTP `503`. Register sa naďalej načítava.
- **Obmedzenie odchádzajúcej komunikácie:** ak chcete úplne izolovaný sandbox bez sieťového prístupu, ponechajte `SKILLS_SANDBOX_NETWORK_ENABLED` nenastavenú (predvolené správanie). Hodnota `networkEnabled: true` pre jednotlivé volania stále vyžaduje povolenie hlavným prepínačom.
- **Povolenie konkrétnych obrazov:** nastavením `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"` rozšírite zoznam povolených položiek.
- **Audit spustení:** `/dashboard/skills/executions` aj `omniroute_skills_executions` dopytujú `skill_executions`. Úspešné spustenia obsahujú `durationMs`; neúspešné obsahujú `errorMessage`.
- **Invalidácia vyrovnávacej pamäte:** po manuálnych úpravách databázy zavolajte `skillRegistry.invalidateCache()`; inak počkajte 60 s.
- **Anonymný pracovný priestor:** keď je `apiKeyId` prázdne, všetky volania sa hašujú do rovnakého pracovného priestoru `"anonymous"` — kód zohľadňujúci zdieľanie by mal vždy odovzdať skutočný kľúč.

---

## Životný cyklus vykonávania (v3.8.16 +)

`SkillExecutor` (`src/lib/skills/executor.ts`) je a** singleton** ktorý riadi každé vyvolanie zručnosti. Pochopenie jeho životného cyklu je rozhodujúce pre časové limity ladenia, opakovanie a stav vykonávania.

### 5-fázový životný cyklus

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

### Predvolená konfigurácia

| Nastavenie | Predvolené    | Konfigurovateľné cez           |
| ---------- | ------------- | ------------------------------ |
| `timeout`  | `30000` (30s) | `skillExecutor.setTimeout(ms)` |

> **Dôležité** : Vykonávateľ je jediný — ktorý volá `setTimeout()` globálne a ovplyvňuje všetky nasledujúce vyvolania. Časové limity pre jednotlivé zručnosti nie sú momentálne podporované; ak potrebujete rôzne časové limity na zručnosť, odošlite samostatné procesy alebo rozdeľte vykonávateľa.

### Hodnoty stavu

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

> **Poznámka** : Stav `TIMEOUT` je definovaný v zozname, ale je** v skutočnosti nie je zapísané do DB** aktuálnou implementáciou vykonávacieho programu sa časové limity — objavia ako `ERROR` so správou `"Skill execution timed out"`. Výpočet stavu je vyhradený pre budúce použitie.

### Kontrola vykonávania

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

### Opakovať správanie

Exekútor to už neopakuje. Jeho metóda `execute()` robí jediný pokus. `maxRetries` je stále pole konfigurácie zručností (`SkillConfigSchema` v `src/lib/skills/schemas.ts`, predvolené `3`), ale exekútor ho nečíta.

Zatiaľ musia byť opakované pokusy implementované v samotnom obslužnom nástroji zručností. Zabudované zručnosti sú registrované voči vykonávateľovi (napr. `registerBuiltinSkills(executor)`); ktorýkoľvek handler, ktorý zaregistrujete, môže zabaliť svoju vlastnú slučku opakovania:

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

## SkillMode podrobne

Enum `SkillMode` (`src/lib/skills/types.ts`) určuje, **kedy a ako** sa zručnosti vyvolávajú:

```ts
enum SkillMode {
  AUTO = "auto", // LLM rozhoduje, kedy zručnosť zavolá
  MANUAL = "manual", // Vyvolá sa iba na základe explicitnej požiadavky používateľa
  HYBRID = "hybrid", // Hodnotenie AUTO + manuálne prepísanie
}
```

> **Poznámka**: Kódová základňa definuje `SkillMode` (AUTO/MANUAL/HYBRID), zatiaľ čo pole `Skill.mode` používa odlišný formát (`"on" | "off" | "auto"`). Súvisia spolu, ale nie sú totožné — `SkillMode` slúži na zásady vykonávania, zatiaľ čo `Skill.mode` slúži na povolenie jednotlivých zručností.

### Kedy použiť jednotlivé režimy

| Režim    | Správanie LLM                                                                    | Prípad použitia                                               |
| -------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| `AUTO`   | LLM môže zavolať zručnosť, keď to považuje za potrebné                           | Všeobecné zručnosti (čítanie súborov, požiadavky HTTP)        |
| `MANUAL` | LLM nemôže zavolať zručnosť; vyvolá ju iba explicitné volanie API `executeSkill` | Citlivé operácie (zápisy do databázy, platby)                 |
| `HYBRID` | LLM môže navrhnúť zručnosť; používateľ ju musí potvrdiť                          | Zručnosti s vedľajšími účinkami, ktoré však nie sú nebezpečné |

### Hodnotenie AUTO

Keď je aktívny režim `AUTO`, každá kandidátska zručnosť sa vyhodnotí vzhľadom na kontext
požiadavky pomocou `scoreAutoSkill()` v `src/lib/skills/injection.ts` — ide o aditívny
systém celočíselných bodov (zhoda názvu zručnosti, prekrytie tokenov názvu/značky/opisu,
pomocné informácie z dôvodu na pozadí, bonus/penalizácia podľa poskytovateľa). Najlepších
`AUTO_MAX_SKILLS = 5` zručností so `score >= AUTO_MIN_SCORE = 3` sa vloží ako
volateľné nástroje, pričom zhody sa rozhodujú podľa `installCount` a následne podľa názvu. Úplnú tabuľku bodov nájdete
vyššie v tomto dokumente v časti [**Generovanie schémy nástrojov → Hodnotenie AUTO**](#auto-scoring);
neexistuje žiadna prahová hodnota s desatinným číslom v štýle `0.6` ani žiadne hodnotenie v `registry.ts`.

---

## Zabudovaný katalóg zručností

OmniRoute lode s upravenou sadou vstavaných zručností (`src/lib/skills/builtins.ts`). Tie najbežnejšie:

### Ďalšie vstavané kategórie

| Kategória | Zručnosti                                     | Režim  |
| --------- | --------------------------------------------- | ------ |
| Súbor I/O | `file_read`, `file_write`                     | AUTO   |
| HTTP      | `http_request`                                | AUTO   |
| Hľadať    | `web_search`                                  | AUTO   |
| Code Exec | `eval_code` (v karanténe JavaScript/Python)   | HYBRID |
| Systém    | `execute_command` (spustenie CLI v karanténe) | MANUAL |

### Pridanie vlastnej zručnosti

Pozrite si tému [Plugin SDK & Skills Integration](./PLUGIN_SDK.md), kde nájdete informácie o tom, ako pridať vlastnú zručnosť prostredníctvom systému doplnkov.

---

## Pozri tiež

- [MCP-SERVER.md](./MCP-SERVER.md) — registrácia nástrojov MCP a transporty
- [A2A-SERVER.md](./A2A-SERVER.md) — životný cyklus úloh A2A a smerovanie zručností
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — úvod pre používateľov
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — reťazec spracovania požiadaviek a mapa komponentov
- Zdroj: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- Testy: `src/lib/skills/__tests__/integration.test.ts`

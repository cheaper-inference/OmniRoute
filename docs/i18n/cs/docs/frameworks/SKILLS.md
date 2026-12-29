# Skills Framework (Čeština)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **Zdroj pravdy:** `src/lib/skills/` a `src/app/api/skills/`

OmniRoute odhaluje rozšiřitelný rámec dovedností, který umožňuje jazykovým modelům (a operátorům) skládat znovu použitelné schopnosti — od čtení souborového systému a požadavků HTTP po provádění kódu v izolovaném prostoru a kurátorské dovednosti na trhu.

Dovednost je verzovaná jednotka práce definovaná schématem. OmniRoute může vkládat dovednosti jako definice nástrojů do odchozích požadavků, zachycovat volání nástrojů přicházející z modelu, spouštět odpovídající obslužnou rutinu a v případě nestreamingových požadavků se zapnutou smyčkou nástrojů vlastněných serverem předávat výsledek zpět do modelu, aby konverzace mohla pokračovat (viz [Streamování a smyčka nástrojů vlastněná serverem](#streaming-and-the-server-owned-tool-loop) ). Model nikdy nevidí implementaci — pouze rozhraní nástroje.

---

## Agent Skills vs Omni Skills

OmniRoute má dva odlišné, ale vzájemně se doplňující systémy dovedností:

| Dimenze        | **Omni dovednosti** (tento dokument)                                        | **Dovednosti agentů**                                                                          |
| :------------- | :-------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------- |
| Účel           | LLM tool injection + sandboxed provádění                                    | SKILL.md katalog pro externí agenty k objevování a konzumaci                                   |
| Zdroj pravdy   | tržiště `src/lib/skills/` +                                                 | `src/lib/agentSkills/` + `skills/` adresář                                                     |
| Runtime režim  | Vkládá se do odchozích požadavků, provádí se při událostech volání nástroje | Koncové body zjišťování statického markdown katalogu + REST/MCP/A2A                            |
| Kdo to používá | samotné OmniRoute (kombinované směrování, příchozí volání LLM )             | Externí agenti, klienti MCP, orchestrátoři A2A                                                 |
| Počítat        | Proměnná (řízená tržištěm)                                                  | 45 položek katalogu (23 API + 21 CLI + 1 konfigurace)                                          |
| Formát         | `SkillDefinition` se schématem nástroje + handler                           | `SKILL.md` frontmatter + markdown tělo                                                         |
| Objev          | `/api/skills/*` REST + `omniroute_skills_*` MCP nástroje                    | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP nástroje + A2A `list-capabilities` |

**Omni dovednosti** jsou prováděcím nástrojem — které definují, co OmniRoute _může dělat_, když LLM vyvolá nástroj.

**Dovednosti agentů** jsou katalogy dokumentace — API OmniRouteREST CLI se strukturovanými soubory SKILL.md, které lze vkládat přímo do výzev agentů.

Katalog dovedností agenta, generátor, nástroje MCP a dovednost A2A naleznete [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## Koncepty

### Zdroje dovedností

Ve stejném registru existují tři zdroje dovedností:

1. **Vestavěné dovednosti** (`src/lib/skills/builtins.ts`) — dodáváno se OmniRoute. Popište běžné případy:
   - `file_read`, `file_write` — karanténa pro každý klíč API pod `<DATA_DIR>/skills/workspaces/<hashed-key>/`
   - `http_request` — odchozí HTTP přes `safeOutboundFetch` s `guard: "public-only"`
   - `web_search` — zásuvný poskytovatel vyhledávání s ukládáním do mezipaměti (`executeWebSearch`)
   - `eval_code` — provedení `node` nebo `python` v izolovaném prostoru dockeru
   - `execute_command` — příkaz prostředí Docker v izolovaném prostoru
2. **SkillsMP** (tržiště OmniRoute ) — získané z `https://skillsmp.com/api/v1/skills/search`. Vyžaduje `skillsmpApiKey` v Nastavení.
3. **SkillsSH** (`skills.sh` komunitní katalog) — načteno z `https://skills.sh/api/search`. Není potřeba žádné ověření; SKILL.md obsah vytažený z GitHub raw.

Jediný „aktivní poskytovatel“ řídí, ze kterého katalogu se dashboard instaluje (`src/lib/skills/providerSettings.ts`). Přepněte to pod** Nastavení → Memory & Skills** . Výchozí: `skillsmp`.

### Identita dovednosti

Dovednosti jsou klíčovány pomocí `name@version` v registru v paměti (`src/lib/skills/registry.ts`). Verze musí být semver (`^\d+\.\d+\.\d+$`). `resolveVersion()` rozumí omezením `^`, `~`, `>`, `>=`, `<`, `<=`, `==` a přesné shodě.

### Režim dovedností

Každá dovednost má režim běhu, který řídí, kdy je aplikována:

| Režim  | Chování                                                                                        |
| ------ | ---------------------------------------------------------------------------------------------- |
| `on`   | Vždy se vstřikuje jako definice nástroje                                                       |
| `off`  | Nikdy neinjektováno, nikdy nespustitelné                                                       |
| `auto` | Bodováno proti příchozí žádosti; injektováno, pouze pokud skóre ≥ `AUTO_MIN_SCORE` (výchozí 3) |

`auto` je výchozí pro dovednosti nainstalované na trhu. `enabled=true` a `mode="off"` dohromady znamenají "registrované, ale neaktivní" přepínání — `enabled` prostřednictvím staršího sloupce také naráží na `mode` takže starší kódové cesty zůstávají konzistentní (`src/app/api/skills/[id]/route.ts`).

Dovednosti se vkládají pouze do požadavků, které OmniRoute spouští nestreaming, takže požadavek se `"stream": true` normálně nedostane žádné, ať už je režim jakýkoli. Viz [Streamování a smyčka nástrojů vlastněných serverem](#streaming-and-the-server-owned-tool-loop).

### Stav (provedení)

Provedení dovedností se sleduje v tabulce `skill_executions` s následujícími stavy (`src/lib/skills/types.ts`):

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### Mezipaměť registru

`SkillRegistry` je singleton s 60sekundovou TTL cache (`registry.ts:14`). `loadFromDatabase()` je idempotentní a odstraňuje duplicitní volání přes `pendingLoad`. Jakýkoli zápis (`register`/`unregister`/`unregisterById`) zneplatní mezipaměť. Vyhledejte verze pomocí `getSkillVersions(name)` a `resolveVersion(name, constraint)`.

### Injekce s vědomím poskytovatele

`injectSkills()` v `src/lib/skills/injection.ts` je vstupní bod, který mění registrované dovednosti na definice nástrojů specifické pro poskytovatele:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

Název nástroje je zakódován jako `name@version`, takže obsluha může vybrat správnou verzi, když ji model zavolá zpět.

### AUTO bodování

Když `mode="auto"`, každá dovednost kandidáta je hodnocena podle kontextu požadavku (`scoreAutoSkill()` v `injection.ts`):

| Signál                                                              | Body         |
| ------------------------------------------------------------------- | ------------ |
| Název dovednosti se objevuje doslovně v kontextu                    | +6           |
| Každý token názvu odpovídá tokenu kontextu                          | +2           |
| Každý podřetězec značky odpovídá kontextu                           | +3           |
| Každý token popisu odpovídá kontextu                                | +1           |
| Důvod pozadí odpovídá tokenu názvu                                  | 2 + za token |
| Důvod pozadí odpovídá značce                                        | 2 + za token |
| Nápověda poskytovatele ve značkách odpovídá poskytovateli požadavku | +2 / −2      |

Nejlepší dovednosti `AUTO_MAX_SKILLS = 5` se `score >= AUTO_MIN_SCORE = 3` jsou aplikovány. Vazby jsou přerušeny `installCount` (desc), pak abecedním názvem (`injection.ts:225-235`).

### Odposlech volání nástroje

`handleToolCallExecution()` v `src/lib/skills/interception.ts` je vyvoláno obslužným programem chatu poté, co upstream vrátí odpověď na volání nástroje:

1. `extractToolCalls()` čte tvary specifické pro poskytovatele (OpenAI `tool_calls` / odpovědi `function_call`, Anthropic `tool_use`, Gemini `functionCalls`).
2. Nejprve jsou vyřešeny aliasy vestavěných nástrojů (např. `omniroute_web_search` → `web_search`). Vestavěné manipulátory běží inline.
3. Cokoli jiného vede přes `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })`.
4. Výsledky jsou spojeny zpět do odpovědi: pole `tool_results` v Dokončení chatu, položky `function_call_output` v odpovědích API a prosté pomocné textové bloky ve zprávách Anthropic, protože Anthropic přijímá bloky `tool_result` pouze v uživatelských zprávách. Výjimkou je `omniroute_web_search`, který se stává párem `server_tool_use` + `web_search_tool_result`.

`customSkillExecutionEnabled` v kontextu provádění lze nastavit na `false`, aby bylo povoleno pouze vestavěné zachycení (používané cestami požadavků, které explicitně zakazují uživatelem definované ovladače).

### Streamování a nástrojová smyčka vlastněná serverem

Dovednosti a vestavěné paměťové nástroje se vkládají pouze do požadavků, které OmniRoute spouští bez streamování (`open-sse/handlers/chatCore/memorySkillsInjection.ts`). OmniRoute zachycuje volání nástrojů pouze na nestreamovací cestě a streamovací klient sám spouští své nástroje, takže požadavek s `"stream": true` nedostane žádné nástroje a nikdy mu není předán nástroj, který nedeklaroval. Výjimkou je streamovací klient Responses API nebo Claude klient směrovaný do Cursor, který deklaruje `web_search` nástroj, OmniRoute nahradí svým vlastním záložním řešením: OmniRoute se spustí, které vyžaduje nestreamování a přehraje konečnou odpověď jako SSE (`open-sse/handlers/chatCore.ts`), takže se řídí níže uvedenými pravidly pro nestreamování. Streamovací agent, který potřebuje dovednosti nebo paměť, je může místo toho volat přes MCP pomocí nástrojů `omniroute_skills_*` (viz [nástroje MCP](#mcp-tools) ) a `omniroute_memory_*`.

U požadavku bez streamování to, co se stane poté, co model zavolá vloženou dovednost, závisí na příznaku funkce `SERVER_OWNED_TOOL_LOOP_ENABLED` ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ), který je ve výchozím nastavení vypnutý:

- **Vypnout příznak (výchozí).** OmniRoute spustí dovednost a přidá výsledek k odpovědi, jak je popsáno v [části Tool Call Interception](#tool-call-interception), ale již nevyvolá model znovu, takže model nikdy neuvidí výsledek. Při dokončení chatu odpověď stále končí voláním nástroje modelu (`finish_reason: "tool_calls"`) a nese výstup v `tool_results`. Aby mohl klient pokračovat, musí výsledek sám poslat zpět.
- **Vlajka zapnutá.** Pro dokončení chatu (`/v1/chat/completions`) a zprávy Anthropic (`/v1/messages`), OmniRoute odešle výsledky dovedností zpět modelu a vrátí modelovu další odpověď (`src/lib/skills/serverOwnedToolLoop.ts`). Uskuteční maximálně 3 následné hovory (`MAX_FOLLOW_UPS`) v rámci 120sekundového rozpočtu (`LOOP_BUDGET_MS`). Smyčka se zastaví brzy a odezva nese dosavadní výsledky dovedností, když model také volá nástroj, který klient deklaroval, když výstup nástroje dosáhne svého limitu velikosti nebo když se vyčerpá počet následných akcí nebo časový rozpočet.

Smyčka běží pouze pro tyto dvě APIs. Nikdy neběží pro požadavky na streamování nebo pro odpovědi API (`/v1/responses`), ať už říká příznak (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`). Spuštění na požadavky streamování je sledováno v [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478).

---

## Sandbox Dockeru

Cesty kódu, které nejsou vestavěné (`eval_code`, `execute_command`), se spouštějí uvnitř Dockeru prostřednictvím `SandboxRunner` (`src/lib/skills/sandbox.ts`). Každý kontejner se spouští s následujícími parametry:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (když readOnly=true)
```

Výchozí hodnoty (`SandboxRunner.DEFAULT_CONFIG`):

| Pole             | Výchozí hodnota | Poznámky                                                      |
| ---------------- | --------------- | ------------------------------------------------------------- |
| `cpuLimit`       | 100 (= 0.1 CPU) | Před předáním do `--cpus` se vydělí 1000                      |
| `memoryLimit`    | 256 MB          | Pevný limit                                                   |
| `timeout`        | 30000 ms        | Šetrné ukončení pomocí `SIGTERM` + `docker kill`              |
| `networkEnabled` | `false`         | Převede se na `--network none`                                |
| `readOnly`       | `true`          | Kořenový FS pouze pro čtení; `/tmp` a `/workspace` jsou tmpfs |

Pro ukončení jsou zpřístupněny metody `SandboxRunner.kill(id)` a `killAll()`; spuštěné kontejnery jsou sledovány v `runningContainers: Map<string, ChildProcess>`.

### Proměnné prostředí sandboxu

Konfigurují se prostřednictvím `process.env` v `src/lib/skills/builtins.ts`:

| Proměnná prostředí                | Výchozí hodnota  | Účel                                                                                                     |
| --------------------------------- | ---------------- | -------------------------------------------------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB) | Limit pro `file_read` a `file_write`                                                                     |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`         | Limit těla odpovědi `http_request`                                                                       |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`         | Limit stdout/stderr vrácených volajícímu                                                                 |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`          | Výchozí časový limit příkazů v sandboxu; omezen na maximálně 60 s                                        |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`          | Hlavní přepínač odchozího provozu. Nastavením na `1` nebo `true` povolíte aktivaci pro jednotlivá volání |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (viz níže)       | Čárkami oddělený seznam povolených obrazů Dockeru                                                        |

Výchozí povolené obrazy: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`. Veškeré položky přidané prostřednictvím `SKILLS_ALLOWED_SANDBOX_IMAGES` se sloučí s výchozími hodnotami; neznámé obrazy jsou funkcí `normalizeImage()` odmítnuty.

> Poznámka: neexistuje žádná samostatná proměnná prostředí `SKILLS_EXECUTION_TIMEOUT_MS`. Časový limit obslužné rutiny mimo sandbox je v `SkillExecutor` (`executor.ts:13`) pevně nastaven na 30 s, ale za běhu jej lze přepsat pomocí `skillExecutor.setTimeout(ms)`.

### Izolace pracovního prostoru

`file_read` a `file_write` překládají každou cestu relativně k pracovnímu prostoru příslušnému danému API klíči v `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/`. Průchod mimo adresář (`..`) a zakázané segmenty (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) jsou odmítnuty ještě před jakoukoli diskovou I/O operací.

### Zabezpečení HTTP

`http_request` (`builtins.ts:257`):

- Seznam povolených metod: `GET, HEAD, POST, PUT, PATCH, DELETE`
- Blokované odchozí hlavičky: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- Přesměrování jsou zakázána (`allowRedirect: false`)
- Směrování probíhá prostřednictvím `safeOutboundFetch` s `guard: "public-only"` (privátní rozsahy a rozsahy zpětné smyčky jsou blokovány)
- Odpověď je zkrácena na `SKILLS_MAX_HTTP_RESPONSE_BYTES`; klient obdrží `truncated: true`

---

## Úložiště

Schéma se nachází ve dvou migracích:

- `src/lib/db/migrations/016_create_skills.sql` — základní tabulky `skills` a `skill_executions` s indexy nad `(api_key_id, name)` a `(skill_id, status, created_at)`.
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — přidává do `skills` pole `mode`, `source_provider`, `tags` (JSON) a `install_count`.

Hodnota `skill_executions.status` je omezena na úrovni databáze: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`.

---

## REST API

Všechny koncové body fungují pod `src/app/api/skills/`. Koncové body správy (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`) vyžadují** manažerské oprávnění** přes `requireManagementAuth()`. Toky marketplace/install používají lehčí `isAuthenticated()` (klávesa session nebo API ).

| Koncový bod | Metoda | Účel |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | Seznam registrovaných dovedností. Podporuje `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, stránkování |
| `/api/skills/[id]` | PUT | Aktualizujte `enabled` nebo `mode` |
| `/api/skills/[id]` | DELETE | Zrušit registraci podle id |
| `/api/skills/install` | POST | Nainstalujte si vlastní dovednost (schéma kódu + ) |
| `/api/skills/marketplace` | GET | Hledat v katalogu SkillsMP (vrátí oblíbené výchozí hodnoty, když je `q` prázdné) |
| `/api/skills/marketplace/install` | POST | Nainstalujte dovednost SkillsMP (vyžaduje aktivního poskytovatele = `skillsmp`) |
| `/api/skills/skillssh` | GET | Prohledejte katalog skills.sh (`?q=&limit=`, omezeno na 100) |
| `/api/skills/skillssh/install` | POST | Nainstalujte dovednost skills.sh (vyžaduje aktivního poskytovatele = `skillssh`) |
| `/api/skills/executions` | GET | Stránkovaná historie provádění (`?apiKeyId=`) |
| `/api/skills/executions` | POST | Proveďte registrovanou dovednost ad-hoc |

Koncový bod `POST /api/skills/executions` vrátí HTTP `503` s `{ error: "Skills execution is disabled..." }`, když `settings.skillsEnabled === false` (`executor.ts:42-45`). Operátoři mohou přepnout hlavní vypínač** Nastavení → AI** .

### Příklad: nainstalujte si vlastní dovednost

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

Řetězec `handlerCode` je a** vyhledávání jména handlera** — není spustitelný kód. Exekutor to namapuje přes `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`). Instalace z Marketplace ukládají místo toho text `SKILL.md` do tohoto pole: když model zavolá takový nástroj, OmniRoute vrátí tento text jako výsledek nástroje, až 32 000 znaků a s upozorněním, že byl zkrácen. Libovolný uživatelsky dodaný zdroj není hodnocen a není spuštěn žádný kód z tržiště.

---

## Nástroje MCP

Čtyři nástroje MCP obalují rozhraní dovedností (`open-sse/mcp-server/tools/skillTools.ts`). Automaticky se registrují při spuštění serveru MCP.

| Nástroj                       | Popis                                                              |
| ----------------------------- | ------------------------------------------------------------------ |
| `omniroute_skills_list`       | Vypíše dovednosti; volitelné filtry: `apiKeyId`, `name`, `enabled` |
| `omniroute_skills_enable`     | Povolí/zakáže dovednost podle `skillId`                            |
| `omniroute_skills_execute`    | Spustí dovednost se vstupní datovou částí                          |
| `omniroute_skills_executions` | Historie nedávných spuštění (výchozí 50, maximálně 100)            |

Nastavení přenosu a přiřazení rozsahů oprávnění naleznete v souboru [MCP-SERVER.md](./MCP-SERVER.md).

---

## Přidání nové vestavěné dovednosti

1. **Definujte handler** v `src/lib/skills/builtins.ts`. Podpis: `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **Cesta kódu v izolovaném prostoru?** Zavolejte `sandboxRunner.run(image, command, env, sandboxConfig({...}))`. Použijte `normalizeImage()` proti seznamu povolených.
3. **Cesta k souborovému systému?** Než se dotknete disku, vždy projděte skrz `resolveWorkspacePath(input, context)`.
4. **Síťový hovor?** Použijte `safeOutboundFetch` s `guard: "public-only"`; dezinfikujte hlavičky pomocí `sanitizeHeaders()`.
5. **Rejstřík** přidáním záznamu do `builtinSkills`.
6. **Zapojte aliasy vestavěných nástrojů** (nepovinné) v `BUILTIN_TOOL_ALIASES` (`interception.ts:23`), pokud předřazený model vydává jiný název.
7. **Testy** v `src/lib/skills/__tests__/` (Vitest).

---

## Přidání vlastní (nevestavěné) dovednosti

1. Při spuštění procesu zaregistrujte obslužnou funkci:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. Vložte dovednost prostřednictvím `POST /api/skills/install` (pole `handlerCode` musí odpovídat názvu registrované obslužné funkce).
3. Přepněte `mode` na `on` nebo `auto` prostřednictvím `PUT /api/skills/[id]`.

---

## Provozní tipy

- **Hlavní přepínač:** `settings.skillsEnabled = false` zablokuje všechna spuštění a na `/api/skills/executions` vrátí HTTP `503`. Registr se nadále načítá.
- **Omezení odchozího provozu:** pro plně izolovaný sandbox ponechte `SKILLS_SANDBOX_NETWORK_ENABLED` nenastavenou (výchozí stav). Hodnota `networkEnabled: true` pro jednotlivé volání stále vyžaduje povolení hlavním přepínačem.
- **Povolení konkrétních obrazů:** nastavením `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"` rozšíříte seznam povolených obrazů.
- **Audit spuštění:** `/dashboard/skills/executions` i `omniroute_skills_executions` se dotazují na `skill_executions`. Úspěšná spuštění obsahují `durationMs`; neúspěšná obsahují `errorMessage`.
- **Invalidace mezipaměti:** po ručních úpravách databáze zavolejte `skillRegistry.invalidateCache()`; jinak počkejte 60 s.
- **Anonymní pracovní prostor:** pokud je `apiKeyId` prázdné, všechna volání se mapují do stejného pracovního prostoru `"anonymous"` — kód pracující se sdílením by měl vždy předávat skutečný klíč.

---

## Životní cyklus provádění (v3.8.16 +)

`SkillExecutor` (`src/lib/skills/executor.ts`) je a** singleton** která zvládá každé vyvolání dovednosti. Pochopení jeho životního cyklu je zásadní pro ladění časových limitů, opakování a stav provádění.

### 5-fázový životní cyklus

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

### Výchozí konfigurace

| Nastavení | Výchozí       | Konfigurovatelné přes          |
| --------- | ------------- | ------------------------------ |
| `timeout` | `30000` (30s) | `skillExecutor.setTimeout(ms)` |

> **Důležité** : Exekutor je jediný — který volá `setTimeout()` globálně na všechna následující vyvolání. Časové limity pro jednotlivé dovednosti nejsou aktuálně podporovány; pokud potřebujete různé časové limity pro každou dovednost, odešlete samostatné procesy nebo rozdělíte exekutor.

### Stavové hodnoty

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

> **Poznámka** : Stav `TIMEOUT` je definován ve výčtu, ale je** není ve skutečnosti zapsáno do DB** podle aktuální implementace exekutoru se časové limity — vynoří jako `ERROR` se zprávou `"Skill execution timed out"`. Výčet stavu je vyhrazen pro budoucí použití.

### Kontrola exekucí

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

### Opakovat chování

Exekutor to nezkouší znovu. Jeho metoda `execute()` provede jediný pokus. `maxRetries` je stále pole konfigurace dovednosti (`SkillConfigSchema` v `src/lib/skills/schemas.ts`, výchozí `3`), ale exekutor jej nečte.

Prozatím musí být opakování implementovány uvnitř samotného ovladače dovedností. Vestavěné dovednosti jsou registrovány vůči exekutorovi (např. `registerBuiltinSkills(executor)`); kterýkoliv handler, který zaregistrujete, může zabalit vlastní opakovací smyčku:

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

## SkillMode podrobně

Výčet `SkillMode` (`src/lib/skills/types.ts`) určuje, **kdy a jak** jsou dovednosti vyvolávány:

```ts
enum SkillMode {
  AUTO = "auto", // LLM rozhoduje, kdy dovednost zavolat
  MANUAL = "manual", // Vyvoláno pouze na výslovnou žádost uživatele
  HYBRID = "hybrid", // Bodování AUTO + ruční přepsání
}
```

> **Poznámka**: Kódová základna definuje `SkillMode` (AUTO/MANUAL/HYBRID), zatímco pole `Skill.mode` používá jiný formát (`"on" | "off" | "auto"`). Souvisejí spolu, ale nejsou totožné — `SkillMode` slouží pro zásady vykonavatele, zatímco `Skill.mode` slouží k povolení jednotlivých dovedností.

### Kdy použít jednotlivé režimy

| Režim    | Chování LLM                                                                        | Případ použití                                               |
| -------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| `AUTO`   | LLM může dovednost zavolat, když to považuje za nutné                              | Univerzální dovednosti (čtení souborů, HTTP požadavky)       |
| `MANUAL` | LLM nemůže dovednost zavolat; vyvolá ji pouze explicitní volání API `executeSkill` | Citlivé operace (zápisy do databáze, platby)                 |
| `HYBRID` | LLM může dovednost navrhnout; uživatel ji musí potvrdit                            | Dovednosti s vedlejšími účinky, které však nejsou nebezpečné |

### Bodování AUTO

Když je aktivní režim `AUTO`, každá kandidátní dovednost je porovnána s kontextem
požadavku a obodována funkcí `scoreAutoSkill()` v `src/lib/skills/injection.ts` — pomocí aditivního
systému celočíselných bodů (shoda názvu dovednosti, překryv tokenů názvu/značek/popisů,
nápovědy z důvodů na pozadí, bonus/postih za nápovědu poskytovatele). Nejvýše
`AUTO_MAX_SKILLS = 5` dovedností se `score >= AUTO_MIN_SCORE = 3` je vloženo jako
volatelné nástroje; shody jsou rozhodnuty nejprve podle `installCount` a poté podle názvu. Úplnou tabulku bodů
najdete výše v tomto dokumentu v části [**Generování schématu nástrojů → Bodování AUTO**](#auto-scoring);
neexistuje žádná prahová hodnota ve stylu desetinného čísla `0.6` ani žádné bodování v `registry.ts`.

---

## Vestavěný katalog dovedností

OmniRoute lodě s upravenou sadou vestavěných dovedností (`src/lib/skills/builtins.ts`). Ty nejčastější:

### Další vestavěné kategorie

| Kategorie   | Dovednosti                                              | Režim  |
| ----------- | ------------------------------------------------------- | ------ |
| Soubor I/O  | `file_read`, `file_write`                               | AUTO   |
| HTTP        | `http_request`                                          | AUTO   |
| Vyhledávání | `web_search`                                            | AUTO   |
| Code Exec   | `eval_code` (izolovaný JavaScript/Python)               | HYBRID |
| Systém      | `execute_command` (provedení CLI v izolovaném prostoru) | MANUAL |

### Přidání vlastní dovednosti

Podívejte se na [Plugin SDK & Skills Integration](./PLUGIN_SDK.md), jak přidat vlastní dovednost prostřednictvím systému pluginů.

---

## Viz také

- [MCP-SERVER.md](./MCP-SERVER.md) — registrace nástrojů MCP a transporty
- [A2A-SERVER.md](./A2A-SERVER.md) — životní cyklus úloh A2A a směrování dovedností
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — úvod pro uživatele
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — zpracování požadavků a mapa komponent
- Zdroj: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- Testy: `src/lib/skills/__tests__/integration.test.ts`

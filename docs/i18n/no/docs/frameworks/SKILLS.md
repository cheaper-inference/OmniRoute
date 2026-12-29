# Skills Framework (Norsk)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **Kilde til sannhet:** `src/lib/skills/` og `src/app/api/skills/`

OmniRoute avslører et utvidbart Skills-rammeverk som lar språkmodeller (og operatører) komponere gjenbrukbare funksjoner — fra filsystemlesing og HTTP forespørsler til sandkasseutførelse av kode og kurerte markedsplassferdigheter.

En ferdighet er en versjonert, skjemadefinert arbeidsenhet. OmniRoute kan injisere ferdigheter som verktøydefinisjoner i utgående forespørsler, avskjære verktøyanrop som kommer tilbake fra modellen, kjøre samsvarsbehandleren, og på ikke-streamingforespørsler med den servereide verktøysløyfen slått på, sende resultatet tilbake til modellen slik at samtalen kan fortsette (se [Streaming og den servereide verktøysløyfen](#streaming-and-the-server-owned-tool-loop) ). Modellen ser aldri implementeringen — bare verktøygrensesnittet.

---

## Agentferdigheter vs omniferdigheter

OmniRoute har to distinkte, men komplementære ferdighetssystemer:

| Dimensjon         | **Omni ferdigheter** (dette dokumentet)                            | **Agentferdigheter**                                                                  |
| :---------------- | :----------------------------------------------------------------- | :------------------------------------------------------------------------------------ |
| Hensikt           | LLM tool injection + sandboxed utførelse                           | SKILL.md -katalog for eksterne agenter å oppdage og konsumere                         |
| Kilde til sannhet | `src/lib/skills/` + markedsplass                                   | `src/lib/agentSkills/` + `skills/` katalogen                                          |
| Kjøretidsmodus    | Injisert i utgående forespørsler, utført på verktøyanropshendelser | Statisk markdown-katalog + REST/MCP/A2A -oppdagelsesendepunkter                       |
| Hvem bruker det   | OmniRoute selv (kombinasjonsruting, innkommende LLM -anrop)        | Eksterne agenter, MCP klienter, A2A -orkestre                                         |
| Telle             | Variabel (markedsplassdrevet)                                      | 45 katalogoppføringer (23 API + 21 CLI + 1 config)                                    |
| Format            | `SkillDefinition` med verktøyskjema + behandler                    | `SKILL.md` frontmatter + markdown body                                                |
| Oppdagelse        | `/api/skills/*` REST + `omniroute_skills_*` MCP                    | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP + A2A `list-capabilities` |

**Omni ferdigheter** er utførelsesmotoren — definerer de hva OmniRoute _kan gjøre_ når en LLM påkaller et verktøy.

**Agentferdigheter** er dokumentasjonskatalogen — forklarer de til eksterne agenter _hvordan man bruker_ OmniRoute sine REST API og CLI, med strukturerte SKILL.md filer som kan mates direkte inn i agentprompter.

For Agent Skills-katalogen, generatoren, MCP verktøyene og A2A ferdighetene, se [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## Konsepter

### Ferdighetskilder

Tre kilder til ferdigheter eksisterer side om side i samme register:

1. **Innebygde ferdigheter** (`src/lib/skills/builtins.ts`) — sendes med OmniRoute. Dekk de vanlige tilfellene:
   - `file_read`, `file_write` — per-API-nøkkel sandkassearbeidsområde under `<DATA_DIR>/skills/workspaces/<hashed-key>/`
   - `http_request` — utgående HTTP gjennom `safeOutboundFetch` med `guard: "public-only"`
   - `web_search` — pluggbar søkeleverandør med caching (`executeWebSearch`)
   - `eval_code` — Docker-sandboxed `node` eller `python` utførelse
   - `execute_command` — Docker-sandboxed shell-kommando
2. **SkillsMP** ( OmniRoute Marketplace) — hentet fra `https://skillsmp.com/api/v1/skills/search`. Krever `skillsmpApiKey` i Innstillinger.
3. **SkillsSH** (`skills.sh` fellesskapskatalog) — hentet fra `https://skills.sh/api/search`. Ingen godkjenning nødvendig; SKILL.md innhold hentet fra GitHub rå.

En enkelt "aktiv leverandør" kontrollerer hvilken katalog dashbordet installeres fra (`src/lib/skills/providerSettings.ts`). Bytt den under** Innstillinger → Minne og ferdigheter** . Standard: `skillsmp`.

### Ferdighetsidentitet

Ferdigheter tastes inn av `name@version` i minneregistret (`src/lib/skills/registry.ts`). Versjonen må være semver (`^\d+\.\d+\.\d+$`). `resolveVersion()` forstår begrensninger `^`, `~`, `>`, `>=`, `<`, `<=`, `==` og eksakt samsvar.

### Ferdighetsmodus

Hver ferdighet har en kjøretidsmodus som kontrollerer når den injiseres:

| Modus  | Oppførsel                                                                                              |
| ------ | ------------------------------------------------------------------------------------------------------ |
| `on`   | Alltid injisert som en verktøydefinisjon                                                               |
| `off`  | Aldri injisert, aldri kjørbar                                                                          |
| `auto` | Scoret mot den innkommende forespørselen; injiseres bare hvis poengsum ≥ `AUTO_MIN_SCORE` (standard 3) |

`auto` er standard for ferdigheter som er installert på markedsplassen. `enabled=true` og `mode="off"` betyr sammen "registrert, men inaktiv" — -veksling av `enabled` via den eldre kolonnen bumper også `mode` slik at eldre kodebaner forblir konsistente (`src/app/api/skills/[id]/route.ts`).

Ferdigheter injiseres kun i forespørsler som OmniRoute kjører ikke-streaming, så en forespørsel med `"stream": true` får vanligvis ingen, uansett modus. Se [Streaming og den servereide verktøysløyfen](#streaming-and-the-server-owned-tool-loop).

### Status (henrettelser)

Utførelser av ferdigheter spores i `skill_executions` tabellen med følgende statuser (`src/lib/skills/types.ts`):

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### Registerbuffer

`SkillRegistry` er en singleton med en 60-sekunders TTL cache (`registry.ts:14`). `loadFromDatabase()` er idempotent og deduperer samtidige anrop via `pendingLoad`. Enhver skriving (`register`/`unregister`/`unregisterById`) ugyldiggjør cachen. Slå opp versjoner via `getSkillVersions(name)` og `resolveVersion(name, constraint)`.

### Leverandørbevisst injeksjon

`injectSkills()` i `src/lib/skills/injection.ts` er inngangspunktet som gjør registrerte ferdigheter om til leverandørspesifikke verktøydefinisjoner:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

Verktøynavnet er kodet som `name@version` slik at behandleren kan velge riktig versjon når modellen kaller den tilbake.

### AUTO Scoring

Når `mode="auto"`, scores hver kandidatferdighet mot forespørselskonteksten (`scoreAutoSkill()` i `injection.ts`):

| Signal                                                         | Poeng         |
| -------------------------------------------------------------- | ------------- |
| Ferdighetsnavn vises ordrett i kontekst                        | +6            |
| Hvert navnetoken samsvarer med et konteksttoken                | +2            |
| Hver tag-delstreng samsvarer med konteksten                    | +3            |
| Hvert beskrivelsestoken samsvarer med konteksten               | +1            |
| Bakgrunnsårsaken samsvarer med et navnetoken                   | + 2 per token |
| Bakgrunnsårsaken samsvarer med en tag                          | + 2 per token |
| Leverandørhint i tagger samsvarer med forespørselsleverandøren | +2 / −2       |

Topp `AUTO_MAX_SKILLS = 5` ferdigheter med `score >= AUTO_MIN_SCORE = 3` injiseres. Båndene brytes av `installCount` (desc), deretter alfabetisk navn (`injection.ts:225-235`).

### Verktøy samtaleavlytting

`handleToolCallExecution()` i `src/lib/skills/interception.ts` påkalles av chatbehandleren etter at oppstrøms returnerer et verktøykallende svar:

1. `extractToolCalls()` leser leverandørspesifikke former (OpenAI `tool_calls` / Responses `function_call`, Anthropic `tool_use`, Gemini `functionCalls`).
2. Innebygde verktøyaliaser (f.eks. `omniroute_web_search` → `web_search`) løses først. Innebygde behandlere kjører inline.
3. Alt annet går gjennom `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })`.
4. Resultatene spleises tilbake til svaret: en `tool_results` matrise på Chat-fullføringer, `function_call_output` elementer på Responses API og vanlige assistenttekstblokker på Anthropic -meldinger, fordi Anthropic aksepterer `tool_result` blokker bare i brukermeldinger. Unntaket er `omniroute_web_search`, som blir et `server_tool_use` + `web_search_tool_result` par.

`customSkillExecutionEnabled` i utførelseskonteksten kan settes til `false` for kun å tillate innebygd avskjæring (brukes av forespørselsbaner som eksplisitt deaktiverer brukerdefinerte behandlere).

### Streaming og den servereide verktøyløkken

Ferdigheter og de innebygde minneverktøyene injiseres kun i forespørsler som OmniRoute kjører ikke-streaming (`open-sse/handlers/chatCore/memorySkillsInjection.ts`). OmniRoute avskjærer verktøykall bare på ikke-streaming-banen, og en streamingklient kjører verktøyene sine selv, så en forespørsel med `"stream": true` får ingen injiserte verktøy og får aldri utlevert et verktøy den ikke har erklært. Unntaket er en streaming Responses API klient, eller en Claude klient rutet til Cursor, som erklærer at et `web_search` verktøy OmniRoute erstatter med sitt eget fallback: OmniRoute kjører den forespørselen om ikke-streaming og spiller av det endelige svaret som SSE (`open-sse/handlers/chatCore.ts`), så det følger reglene for ikke-streaming nedenfor. En strømmeagent som trenger ferdigheter eller minne kan kalle dem over MCP i stedet, med `omniroute_skills_*` verktøyene (se [MCP verktøyene](#mcp-tools) ) og `omniroute_memory_*` -verktøyene.

På en ikke-streaming-forespørsel, hva som skjer etter at modellen kaller en injisert ferdighet avhenger av `SERVER_OWNED_TOOL_LOOP_ENABLED` -funksjonsflagget ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ), som er av som standard:

- **Flagg av (standard).** OmniRoute kjører ferdigheten og legger resultatet til responsen, som beskrevet i [Tool Call Interception](#tool-call-interception), men den kaller ikke modellen igjen, så modellen ser aldri resultatet. På Chat-fullføringer ender svaret fortsatt med modellens verktøykall (`finish_reason: "tool_calls"`) og bærer utdataene i `tool_results`. For å fortsette må klienten selv sende resultatet tilbake.
- **Flagg på.** For chatfullføringer (`/v1/chat/completions`) og Anthropic -meldinger (`/v1/messages`), sender OmniRoute ferdighetsresultatene tilbake til modellen og returnerer modellens neste svar (`src/lib/skills/serverOwnedToolLoop.ts`). Den foretar maksimalt 3 oppfølgingssamtaler (`MAX_FOLLOW_UPS`) innenfor et budsjett på 120 sekunder (`LOOP_BUDGET_MS`). Sløyfen stopper tidlig, og responsen bærer ferdighetsresultatene som er samlet så langt, når modellen også kaller et verktøy klienten deklarerte, når verktøyutgangen når sin størrelsesgrense, eller når oppfølgingstallene eller tidsbudsjettet går ut.

Løkken kjører bare for de to APIs. Den kjører aldri for streamingforespørsler eller for svarene API (`/v1/responses`), uansett hva flagget sier (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`). Å kjøre den på strømmeforespørsler spores i [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478).

---

## Docker-sandkasse

Ikke-innebygde kodebaner (`eval_code`, `execute_command`) kjører i Docker via `SandboxRunner` (`src/lib/skills/sandbox.ts`). Hver container startes med:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (når readOnly=true)
```

Standardverdier (`SandboxRunner.DEFAULT_CONFIG`):

| Felt             | Standardverdi   | Merknader                                                          |
| ---------------- | --------------- | ------------------------------------------------------------------ |
| `cpuLimit`       | 100 (= 0,1 CPU) | Divideres med 1000 før den sendes til `--cpus`                     |
| `memoryLimit`    | 256 MB          | Absolutt grense                                                    |
| `timeout`        | 30000 ms        | Myk avslutning via `SIGTERM` + `docker kill`                       |
| `networkEnabled` | `false`         | Blir til `--network none`                                          |
| `readOnly`       | `true`          | Rotfilsystemet er skrivebeskyttet; `/tmp` og `/workspace` er tmpfs |

`SandboxRunner.kill(id)` og `killAll()` er eksponert for avslutning; kjørende containere spores i `runningContainers: Map<string, ChildProcess>`.

### Miljøvariabler for sandkassen

Konfigureres via `process.env` i `src/lib/skills/builtins.ts`:

| Miljøvariabel                     | Standardverdi    | Formål                                                                                        |
| --------------------------------- | ---------------- | --------------------------------------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB) | Grense for `file_read` og `file_write`                                                        |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`         | Grense for responsinnholdet fra `http_request`                                                |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`         | Grense for stdout/stderr som returneres til kalleren                                          |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`          | Standard tidsavbrudd for kommandoer i sandkassen; begrenset til 60 s                          |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`          | Hovedbryter for utgående trafikk. Sett til `1` eller `true` for å tillate aktivering per kall |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (se nedenfor)    | Kommaseparert tillatelsesliste over Docker-avbildninger                                       |

Standard tillatte avbildninger: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`. Eventuelle tillegg via `SKILLS_ALLOWED_SANDBOX_IMAGES` slås sammen med standardverdiene; ukjente avbildninger avvises av `normalizeImage()`.

> Merk: Det finnes ingen separat miljøvariabel kalt `SKILLS_EXECUTION_TIMEOUT_MS`. Tidsavbruddet for behandleren utenfor sandkassen er hardkodet til 30 s i `SkillExecutor` (`executor.ts:13`), men kan overstyres under kjøring via `skillExecutor.setTimeout(ms)`.

### Isolering av arbeidsområde

`file_read` og `file_write` løser hver bane relativt til et arbeidsområde per API-nøkkel på `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/`. Banegjennomgang (`..`) og forbudte segmenter (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) avvises før disk-I/O utføres.

### HTTP-herding

`http_request` (`builtins.ts:257`):

- Tillatelsesliste for metoder: `GET, HEAD, POST, PUT, PATCH, DELETE`
- Blokkerte utgående headere: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- Omdirigeringer er deaktivert (`allowRedirect: false`)
- Rutes gjennom `safeOutboundFetch` med `guard: "public-only"` (private adresser og loopback-områder blokkeres)
- Responsen avkortes ved `SKILLS_MAX_HTTP_RESPONSE_BYTES`; klienten ser `truncated: true`

---

## Lagring

Skjemaet finnes i to migreringer:

- `src/lib/db/migrations/016_create_skills.sql` — grunnleggende `skills`- og `skill_executions`-tabeller, med indekser på `(api_key_id, name)` og `(skill_id, status, created_at)`.
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — legger til `mode`, `source_provider`, `tags` (JSON), `install_count` i `skills`.

`skill_executions.status` er begrenset på databasenivå: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`.

---

## REST API

Alle endepunkter lever under `src/app/api/skills/`. Administrasjonsendepunkter (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`) krever** ledelsesaut** via `requireManagementAuth()`. marketplace/install -strømmene bruker den lettere `isAuthenticated()` (økt eller API tast).

| Endepunkt | Metode | Hensikt |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | Liste registrerte ferdigheter. Støtter `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, paginering |
| `/api/skills/[id]` | PUT | Oppdater `enabled` eller `mode` |
| `/api/skills/[id]` | DELETE | Avregistrer deg med id |
| `/api/skills/install` | POST | Installer en tilpasset ferdighet (behandlerkode + skjema) |
| `/api/skills/marketplace` | GET | Søk i SkillsMP -katalogen (returnerer populære standardinnstillinger når `q` er tom) |
| `/api/skills/marketplace/install` | POST | Installer en SkillsMP -ferdighet (krever aktiv leverandør = `skillsmp`) |
| `/api/skills/skillssh` | GET | Søk i skills.sh -katalogen (`?q=&limit=`, begrenset til 100) |
| `/api/skills/skillssh/install` | POST | Installer en skills.sh -ferdighet (krever aktiv leverandør = `skillssh`) |
| `/api/skills/executions` | GET | Paginert utførelseshistorikk (`?apiKeyId=`) |
| `/api/skills/executions` | POST | Utfør en registrert ferdighet ad hoc |

`POST /api/skills/executions` -endepunktet returnerer HTTP `503` med `{ error: "Skills execution is disabled..." }` når `settings.skillsEnabled === false` (`executor.ts:42-45`). Operatører kan snu hovedbryteren fra** Innstillinger → AI** .

### Eksempel: installer en tilpasset ferdighet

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

`handlerCode` -strengen er en** oppslag av behandlernavn** — ikke kjørbar kode. Eksekveren tilordner det via `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`). Marketplace-installasjoner lagrer `SKILL.md` teksten i dette feltet i stedet: når modellen kaller et slikt verktøy, returnerer OmniRoute den teksten som verktøyresultatet, opptil 32 000 tegn og med et varsel når den ble avkortet. Vilkårlig brukerlevert kilde blir ikke evaluert, og ingen kode fra en markedsplass kjøres.

---

## MCP-verktøy

Fire MCP-verktøy omslutter ferdighetsgrensesnittet (`open-sse/mcp-server/tools/skillTools.ts`). De registreres automatisk når MCP-serveren starter.

| Verktøy                       | Beskrivelse                                                     |
| ----------------------------- | --------------------------------------------------------------- |
| `omniroute_skills_list`       | Vis ferdigheter, valgfrie filtre: `apiKeyId`, `name`, `enabled` |
| `omniroute_skills_enable`     | Aktiver/deaktiver en ferdighet etter `skillId`                  |
| `omniroute_skills_execute`    | Kjør en ferdighet med en inndatapayload                         |
| `omniroute_skills_executions` | Nylig kjøringshistorikk (standard 50, maksimalt 100)            |

Se [MCP-SERVER.md](./MCP-SERVER.md) for transportoppsett og omfangstildelinger.

---

## Legge til en ny innebygd ferdighet

1. **Definer behandleren** `src/lib/skills/builtins.ts`. Signatur: `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **Sandboxed kodebane?** Ring `sandboxRunner.run(image, command, env, sandboxConfig({...}))`. Bruk `normalizeImage()` mot godkjenningslisten.
3. **Filsystembane?** Pass alltid gjennom `resolveWorkspacePath(input, context)` før du berører disken.
4. **Nettverksanrop?** Bruk `safeOutboundFetch` med `guard: "public-only"`; rense overskrifter via `sanitizeHeaders()`.
5. **Register** ved å legge til oppføringen i `builtinSkills`.
6. **Kable innebygde verktøyaliaser** (valgfritt) i `BUILTIN_TOOL_ALIASES` (`interception.ts:23`) hvis oppstrømsmodellen avgir et annet navn.
7. **Tester** i `src/lib/skills/__tests__/` (Vitest).

---

## Legge til en egendefinert (ikke-innebygd) ferdighet

1. Registrer håndtereren ved prosessoppstart:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. Sett inn ferdigheten via `POST /api/skills/install` (`handlerCode`-feltet må samsvare med navnet på den registrerte håndtereren).
3. Sett `mode` til `on` eller `auto` via `PUT /api/skills/[id]`.

---

## Driftstips

- **Hovedbryter:** `settings.skillsEnabled = false` blokkerer all kjøring og returnerer HTTP `503` på `/api/skills/executions`. Registeret fortsetter å lastes inn.
- **Lås utgående trafikk:** la `SKILLS_SANDBOX_NETWORK_ENABLED` være usatt (standard) for fullstendig isolert sandkassekjøring. `networkEnabled: true` per kall krever fortsatt hovedporten.
- **Tillat bestemte images:** angi `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"` for å utvide tillatelseslisten.
- **Revider kjøringer:** `/dashboard/skills/executions` og `omniroute_skills_executions` spør begge mot `skill_executions`. Vellykkede kjøringer inkluderer `durationMs`; feil inkluderer `errorMessage`.
- **Cache-invalidering:** kall `skillRegistry.invalidateCache()` etter manuelle databaseendringer; ellers må du vente i 60 s.
- **Anonymt arbeidsområde:** når `apiKeyId` er tom, hashes alle kall til det samme `"anonymous"`-arbeidsområdet — kode som tar hensyn til deling, bør alltid sende en reell nøkkel.

---

## Utførelseslivssyklus (v3.8.16 +)

`SkillExecutor` (`src/lib/skills/executor.ts`) er en** singleton** som håndterer hver ferdighetspåkallelse. Å forstå livssyklusen er avgjørende for feilsøking av tidsavbrudd, gjenforsøk og utførelsestilstand.

### 5-trinns livssyklus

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

### Standardkonfigurasjon

| Innstilling | Misligholde   | Konfigurerbar via              |
| ----------- | ------------- | ------------------------------ |
| `timeout`   | `30000` (30s) | `skillExecutor.setTimeout(ms)` |

> **Viktig** : Eksekveren er en singleton — som kaller `setTimeout()` påvirker alle påfølgende påkallinger globalt. Tidsavbrudd per ferdighet støttes for øyeblikket ikke; hvis du trenger forskjellige tidsavbrudd per ferdighet, send inn separate prosesser eller fordel eksekveren.

### Statusverdier

Fra `src/lib/skills/types.ts`:

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **Note** : `TIMEOUT` statusen er definert i enum, men er** faktisk ikke skrevet til DB** av gjeldende eksekveringsimplementering, vises — tidsavbrudd som `ERROR` med meldingen `"Skill execution timed out"`. Statusenum er reservert for fremtidig bruk.

### Inspeksjon av henrettelser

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

### Prøv oppførsel på nytt

Eksekutøren prøver ikke på nytt. Dens `execute()` metode gjør et enkelt forsøk. `maxRetries` er fortsatt et felt i ferdighetskonfigurasjonen (`SkillConfigSchema` i `src/lib/skills/schemas.ts`, standard `3`), men utføreren leser det ikke.

Foreløpig må gjenforsøk implementeres inne i selve ferdighetsbehandleren. Innebygde ferdigheter registreres mot eksekutør (f.eks. `registerBuiltinSkills(executor)`); hvilken som helst behandler du registrerer kan pakke inn sin egen prøvesløyfe:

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

## SkillMode i detalj

Enumen `SkillMode` (`src/lib/skills/types.ts`) styrer **når og hvordan** ferdigheter aktiveres:

```ts
enum SkillMode {
  AUTO = "auto", // LLM-en avgjør når ferdigheten skal kalles
  MANUAL = "manual", // Aktiveres bare ved en uttrykkelig brukerforespørsel
  HYBRID = "hybrid", // AUTO-poengberegning + manuell overstyring
}
```

> **Merk**: Kodebasen definerer `SkillMode` (AUTO/MANUAL/HYBRID), mens feltet `Skill.mode` bruker en annen form (`"on" | "off" | "auto"`). De er beslektede, men ikke identiske — `SkillMode` gjelder kjøringspolicyen, mens `Skill.mode` gjelder aktivering av den enkelte ferdigheten.

### Når hver modus bør brukes

| Modus    | LLM-atferd                                                                                   | Bruksområde                                               |
| -------- | -------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| `AUTO`   | LLM-en kan kalle ferdigheten når den anser det som nødvendig                                 | Generelle ferdigheter (fillesing, HTTP-forespørsler)      |
| `MANUAL` | LLM-en kan ikke kalle ferdigheten; bare et uttrykkelig `executeSkill`-API-kall aktiverer den | Sensitive operasjoner (databaseskriving, betalinger)      |
| `HYBRID` | LLM-en kan foreslå ferdigheten; brukeren må bekrefte                                         | Ferdigheter som har bivirkninger, men som ikke er farlige |

### AUTO-poengberegning

Når `AUTO`-modus er aktiv, gis hver kandidatferdighet en poengsum opp mot forespørselskonteksten
av `scoreAutoSkill()` i `src/lib/skills/injection.ts` — et additivt
heltallsbasert poengsystem (samsvar med ferdighetsnavn, tokenoverlapp i navn/etikett/beskrivelse,
bakgrunnsbegrunnelser og bonus/trekk for leverandørhint). De
`AUTO_MAX_SKILLS = 5` beste ferdighetene med `score >= AUTO_MIN_SCORE = 3` injiseres som
kallbare verktøy, og ved poenglikhet avgjøres rekkefølgen først av `installCount` og deretter av navn. Se hele poengtabellen
i [**Generering av verktøyskjema → AUTO-poengberegning**](#auto-scoring) tidligere i dette
dokumentet. Det finnes ingen flyttallsterskel av typen `0.6` og ingen poengberegning i `registry.ts`.

---

## Innebygd ferdighetskatalog

OmniRoute leveres med et utvalgt sett med innebygde ferdigheter (`src/lib/skills/builtins.ts`). De vanligste:

### Andre innebygde kategorier

| Kategori  | Ferdigheter                                   | Modus  |
| --------- | --------------------------------------------- | ------ |
| Fil I/O   | `file_read`, `file_write`                     | AUTO   |
| HTTP      | `http_request`                                | AUTO   |
| Søk       | `web_search`                                  | AUTO   |
| Code Exec | `eval_code` (sandboxed JavaScript/Python)     | HYBRID |
| System    | `execute_command` (sandbox-utførelse av CLI ) | MANUAL |

### Legge til en egendefinert ferdighet

Se [Plugin SDK & Skills Integration](./PLUGIN_SDK.md) for hvordan du legger til en tilpasset ferdighet via plugin-systemet.

---

## Se også

- [MCP-SERVER.md](./MCP-SERVER.md) — registrering av MCP-verktøy og transporter
- [A2A-SERVER.md](./A2A-SERVER.md) — livssyklus for A2A-oppgaver og videresending til ferdigheter
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — brukervendt introduksjon
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — forespørselsflyt og komponentkart
- Kilde: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- Tester: `src/lib/skills/__tests__/integration.test.ts`

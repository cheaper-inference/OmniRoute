# Skills Framework (Polski)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **Źródło prawdy:** `src/lib/skills/` i `src/app/api/skills/`

OmniRoute udostępnia rozszerzalną platformę Skills, która pozwala modelom językowym (i operatorom) tworzyć możliwości wielokrotnego użytku — począwszy od odczytów systemu plików i żądań HTTP, po wykonanie kodu w piaskownicy i wybrane umiejętności rynkowe.

Umiejętność to wersjonowana jednostka pracy zdefiniowana w schemacie. OmniRoute może wstrzykiwać umiejętności jako definicje narzędzi do żądań wychodzących, przechwytywać wywołania narzędzi wracające z modelu, uruchamiać pasującą procedurę obsługi i, w przypadku żądań nie przesyłanych strumieniowo z włączoną pętlą narzędzi należącą do serwera, przekazywać wynik z powrotem do modelu, aby konwersacja mogła być kontynuowana (patrz [Przesyłanie strumieniowe i pętla narzędzi należąca do serwera](#streaming-and-the-server-owned-tool-loop) ). W modelu nigdy nie widać implementacji — jedynie interfejs narzędzia.

---

## Umiejętności agenta kontra umiejętności Omni

OmniRoute ma dwa różne, ale uzupełniające się systemy umiejętności:

| Wymiar          | **Umiejętności Omni** (ten dokument)                                             | **Umiejętności agenta**                                                                         |
| :-------------- | :------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------- |
| Zamiar          | Wstrzyknięcie narzędzia LLM Wykonanie w trybie piaskownicy +                     | katalog SKILL.md dla agentów zewnętrznych do odkrywania i korzystania                           |
| Źródło prawdy   | `src/lib/skills/` + rynek                                                        | `src/lib/agentSkills/` + `skills/` katalog                                                      |
| Tryb wykonawczy | Wstrzykiwane do żądań wychodzących, wykonywane w zdarzeniach wywołania narzędzia | Statyczny katalog przecen + REST/MCP/A2A punktów końcowych wykrywania                           |
| Kto tego używa  | samo OmniRoute (trasowanie combo, przychodzące połączenia LLM )                  | Agenci zewnętrzni, klienci MCP, orkiestratorzy A2A                                              |
| Liczyć          | Zmienna (oparta na rynku)                                                        | 45 wpisów w katalogu (23 API + 21 CLI + 1 config)                                               |
| Format          | `SkillDefinition` ze schematem narzędzia + handler                               | `SKILL.md` frontmatter + przecena body                                                          |
| Odkrycie        | `/api/skills/*` REST + `omniroute_skills_*` MCP narzędzia                        | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP narzędzia + A2A `list-capabilities` |

**Umiejętności Omni** są silnikiem wykonawczym — definiują, co OmniRoute _może zrobić_, gdy LLM wywołuje narzędzie.

**Umiejętności agenta** to katalog dokumentacji — wyjaśniają agentom zewnętrznym, jak używać_ OmniRouteREST i API CLI, ze strukturalizowanymi plikami SKILL.md, które można wprowadzić bezpośrednio do poleceń agenta.

Aby zapoznać się z katalogiem umiejętności agenta, generatorem, narzędziami MCP i umiejętnościami A2A, zobacz [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## Koncepcje

### Źródła umiejętności

W tym samym rejestrze współistnieją trzy źródła umiejętności:

1. **Wbudowane umiejętności** (`src/lib/skills/builtins.ts`) — dostarczany z OmniRoute. Omów typowe przypadki:
   - `file_read`, `file_write` — obszar roboczy piaskownicy dla klucza API w obszarze `<DATA_DIR>/skills/workspaces/<hashed-key>/`
   - `http_request` — wychodzące HTTP przez `safeOutboundFetch` z `guard: "public-only"`
   - `web_search` — podłączany dostawca wyszukiwania z buforowaniem (`executeWebSearch`)
   - `eval_code` — Wykonanie `node` lub `python` w piaskownicy Docker
   - `execute_command` — Polecenie powłoki w trybie piaskownicy Docker
2. **SkillsMP** (rynek OmniRoute ) — pobrane z `https://skillsmp.com/api/v1/skills/search`. Wymaga `skillsmpApiKey` w Ustawieniach.
3. **SkillsSH** (katalog społeczności `skills.sh` ) — pobrane z `https://skills.sh/api/search`. Nie jest potrzebne żadne uwierzytelnienie; zawartość SKILL.md pobrana z surowego GitHub.

Pojedynczy „aktywny dostawca” kontroluje, z którego katalogu instaluje się panel kontrolny (`src/lib/skills/providerSettings.ts`). Przełącz pod** Ustawienia → Pamięć i umiejętności** . Wartość domyślna: `skillsmp`.

### Tożsamość umiejętności

Umiejętności są wprowadzane przez `name@version` w rejestrze w pamięci (`src/lib/skills/registry.ts`). Wersja musi być semver (`^\d+\.\d+\.\d+$`). `resolveVersion()` rozumie ograniczenia `^`, `~`, `>`, `>=`, `<`, `<=`, `==` i dopasowania dokładnego.

### Tryb umiejętności

Każda umiejętność ma tryb wykonawczy, który kontroluje moment jej wstrzyknięcia:

| Tryb   | Zachowanie                                                                                                            |
| ------ | --------------------------------------------------------------------------------------------------------------------- |
| `on`   | Zawsze wstrzykiwany jako definicja narzędzia                                                                          |
| `off`  | Nigdy nie wstrzykiwany, nigdy nie wykonywalny                                                                         |
| `auto` | Punktowane w stosunku do przychodzącego żądania; wstrzykiwany tylko wtedy, gdy wynik ≥ `AUTO_MIN_SCORE` (domyślnie 3) |

`auto` jest ustawieniem domyślnym dla umiejętności zainstalowanych w witrynie Marketplace. `enabled=true` i `mode="off"` razem oznaczają „zarejestrowany, ale nieaktywny” — przełączanie `enabled` za pośrednictwem starszej kolumny również uderza w `mode` więc starsze ścieżki kodowe pozostają spójne (`src/app/api/skills/[id]/route.ts`).

Umiejętności są wstrzykiwane tylko do żądań, które OmniRoute uruchamia bez przesyłania strumieniowego, więc żądanie z `"stream": true` zwykle nie otrzymuje żadnego, niezależnie od trybu. Zobacz [Przesyłanie strumieniowe i pętlę narzędzi należącą do serwera](#streaming-and-the-server-owned-tool-loop).

### Status (wykonania)

Wykonania umiejętności są śledzone w tabeli `skill_executions` z następującymi statusami (`src/lib/skills/types.ts`):

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### Pamięć podręczna rejestru

`SkillRegistry` to singleton z 60-sekundową pamięcią podręczną TTL (`registry.ts:14`). `loadFromDatabase()` jest idempotentny i deduplikuje równoczesne wywołania poprzez `pendingLoad`. Każdy zapis (`register`/`unregister`/`unregisterById`) unieważnia pamięć podręczną. Wyszukaj wersje za pośrednictwem `getSkillVersions(name)` i `resolveVersion(name, constraint)`.

### Wstrzykiwanie zależne od dostawcy

`injectSkills()` w `src/lib/skills/injection.ts` to punkt wejścia, który przekształca zarejestrowane umiejętności w definicje narzędzi specyficzne dla dostawcy:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

Nazwa narzędzia jest zakodowana jako `name@version`, więc osoba obsługująca może wybrać właściwą wersję, gdy model ją oddzwoni.

### AUTO Punktacja

Kiedy `mode="auto"`, każda umiejętność kandydata jest oceniana w kontekście żądania (`scoreAutoSkill()` w `injection.ts`):

| Sygnał                                                           | Zwrotnica    |
| ---------------------------------------------------------------- | ------------ |
| Nazwa umiejętności pojawia się dosłownie w kontekście            | +6           |
| Każdy token nazwy odpowiada tokenowi kontekstu                   | +2           |
| Każdy podciąg tagu pasuje do kontekstu                           | +3           |
| Każdy token opisu pasuje do kontekstu                            | +1           |
| Powód tła pasuje do tokenu nazwy                                 | + 2 za żeton |
| Powód tła pasuje do tagu                                         | + 2 za żeton |
| Wskazówka dotycząca dostawcy w tagach odpowiada dostawcy żądania | +2 / −2      |

Najlepsze umiejętności `AUTO_MAX_SKILLS = 5` są wstrzykiwane za pomocą `score >= AUTO_MIN_SCORE = 3`. Remisy są łamane przez `installCount` (desc), a następnie nazwę alfabetyczną (`injection.ts:225-235`).

### Przechwytywanie wywołań narzędzi

`handleToolCallExecution()` w `src/lib/skills/interception.ts` jest wywoływane przez moduł obsługi czatu po zwróceniu odpowiedzi na wywołanie narzędzia:

1. `extractToolCalls()` odczytuje kształty specyficzne dla dostawcy (OpenAI `tool_calls` / Odpowiedzi `function_call`, Anthropic `tool_use`, Gemini `functionCalls`).
2. Wbudowane aliasy narzędzi (np. `omniroute_web_search` → `web_search`) są rozwiązywane w pierwszej kolejności. Wbudowane procedury obsługi działają w trybie inline.
3. Wszystko inne przechodzi przez `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })`.
4. Wyniki są łączone z powrotem w odpowiedź: tablica `tool_results` w przypadku uzupełnień czatu, elementy `function_call_output` w odpowiedziach API i zwykłe bloki tekstu asystenta w wiadomościach Anthropic, ponieważ Anthropic akceptuje bloki `tool_result` tylko w wiadomościach użytkownika. Wyjątkiem jest `omniroute_web_search`, który staje się parą `server_tool_use` + `web_search_tool_result`.

`customSkillExecutionEnabled` w kontekście wykonania można ustawić na `false`, aby zezwalać tylko na wbudowane przechwytywanie (używane przez ścieżki żądań, które jawnie wyłączają procedury obsługi zdefiniowane przez użytkownika).

### Przesyłanie strumieniowe i pętla narzędzi należąca do serwera

Umiejętności i narzędzia pamięci wbudowanej są wstrzykiwane tylko do żądań, które OmniRoute uruchamia bez przesyłania strumieniowego (`open-sse/handlers/chatCore/memorySkillsInjection.ts`). OmniRoute przechwytuje wywołania narzędzi tylko na ścieżce niestrumieniowej, a klient strumieniowy sam uruchamia swoje narzędzia, więc żądanie z `"stream": true` nie otrzymuje żadnych wstrzykniętych narzędzi i nigdy nie otrzymuje narzędzia, którego nie zadeklarowało. Wyjątkiem jest klient API odpowiedzi strumieniowych lub klient Claude kierowany do Cursor, który deklaruje, że narzędzie `web_search` zastępuje OmniRoute własnym rozwiązaniem: OmniRoute uruchamia to żądanie bez przesyłania strumieniowego i odtwarza ostateczną odpowiedź jako SSE (`open-sse/handlers/chatCore.ts`), więc przestrzega poniższych zasad nie przesyłania strumieniowego. Agent przesyłania strumieniowego, który potrzebuje umiejętności lub pamięci, może zamiast tego wywołać je przez MCP za pomocą narzędzi `omniroute_skills_*` (zobacz [Narzędzia MCP](#mcp-tools) ) i narzędzi `omniroute_memory_*`.

W przypadku żądania innego niż przesyłanie strumieniowe to, co stanie się po wywołaniu przez model wstrzykniętej umiejętności, zależy od flagi funkcji `SERVER_OWNED_TOOL_LOOP_ENABLED` ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ), która jest domyślnie wyłączona:

- **Flaga wyłączona (domyślnie).** OmniRoute uruchamia umiejętność i dodaje wynik do odpowiedzi, jak opisano w [Przechwytywanie wywołań narzędzia](#tool-call-interception), ale nie wywołuje ponownie modelu, więc model nigdy nie widzi wyniku. W przypadku zakończenia czatu odpowiedź nadal kończy się wywołaniem narzędzia modelu (`finish_reason: "tool_calls"`) i przenosi dane wyjściowe w `tool_results`. Aby kontynuować, klient musi sam odesłać wynik.
- **Flaga włączona.** W przypadku uzupełnień czatu (`/v1/chat/completions`) i wiadomości Anthropic (`/v1/messages`), OmniRoute wysyła wyniki umiejętności z powrotem do modelu i zwraca następną odpowiedź modelu (`src/lib/skills/serverOwnedToolLoop.ts`). Wykonuje maksymalnie 3 połączenia uzupełniające (`MAX_FOLLOW_UPS`) w ramach 120-sekundowego budżetu (`LOOP_BUDGET_MS`). Pętla zatrzymuje się wcześniej, a odpowiedź przenosi zebrane dotychczas wyniki umiejętności, gdy model wywołuje również narzędzie zadeklarowane przez klienta, gdy dane wyjściowe narzędzia osiągną limit rozmiaru lub gdy skończy się liczba kolejnych powtórzeń lub budżet czasu.

Pętla działa tylko dla tych dwóch APIs. Nigdy nie działa w przypadku żądań przesyłania strumieniowego ani odpowiedzi API (`/v1/responses`), niezależnie od flagi (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`). Uruchamianie go na żądanie przesyłania strumieniowego jest śledzone w [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478).

---

## Docker Sandbox

Ścieżki kodu spoza builtins (`eval_code`, `execute_command`) działają w Dockerze przez `SandboxRunner` (`src/lib/skills/sandbox.ts`). Każdy kontener jest uruchamiany z:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (when readOnly=true)
```

Domyślne wartości (`SandboxRunner.DEFAULT_CONFIG`):

| Field            | Default         | Notes                                                    |
| ---------------- | --------------- | -------------------------------------------------------- |
| `cpuLimit`       | 100 (= 0.1 CPU) | Dzielone przez 1000 przed przekazaniem do `--cpus`       |
| `memoryLimit`    | 256 MB          | Twardy limit                                             |
| `timeout`        | 30000 ms        | Soft kill przez `SIGTERM` + `docker kill`                |
| `networkEnabled` | `false`         | Staje się `--network none`                               |
| `readOnly`       | `true`          | Root FS tylko do odczytu; `/tmp` i `/workspace` to tmpfs |

`SandboxRunner.kill(id)` oraz `killAll()` są wystawione na shutdown; działające kontenery są śledzone w `runningContainers: Map<string, ChildProcess>`.

### Sandbox Env Vars

Konfigurowane przez `process.env` w `src/lib/skills/builtins.ts`:

| Env Var                           | Default          | Purpose                                                                          |
| --------------------------------- | ---------------- | -------------------------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB) | Limit dla `file_read` i `file_write`                                             |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`         | Limit body odpowiedzi `http_request`                                             |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`         | Limit stdout/stderr zwracanego do wywołującego                                   |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`          | Domyślny timeout poleceń w sandboxie; hard cap 60 s                              |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`          | Główna bramka egress. Ustaw `1` lub `true`, aby zezwolić na opt-in per wywołanie |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (patrz poniżej)  | Lista dozwolonych obrazów Dockera oddzielona przecinkami                         |

Domyślnie dozwolone obrazy: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`. Dodatki przez `SKILLS_ALLOWED_SANDBOX_IMAGES` są scalane z domyślnymi; nieznane obrazy są odrzucane przez `normalizeImage()`.

> Note: nie ma osobnej zmiennej env `SKILLS_EXECUTION_TIMEOUT_MS`. Timeout handlera spoza sandboxa jest hard-coded na 30 s w `SkillExecutor` (`executor.ts:13`), ale można go nadpisać w runtime przez `skillExecutor.setTimeout(ms)`.

### Workspace Isolation

`file_read` i `file_write` rozwiązują każdą ścieżkę względem workspace per klucz API w `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/`. Path traversal (`..`) oraz zabronione segmenty (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) są odrzucane przed jakimkolwiek I/O dyskowym.

### HTTP Hardening

`http_request` (`builtins.ts:257`):

- Allowlista metod: `GET, HEAD, POST, PUT, PATCH, DELETE`
- Blokowane nagłówki wychodzące: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- Redirecty wyłączone (`allowRedirect: false`)
- Trasowane przez `safeOutboundFetch` z `guard: "public-only"` (zakresy private/loopback zablokowane)
- Odpowiedź obcinana przy `SKILLS_MAX_HTTP_RESPONSE_BYTES`; klient widzi `truncated: true`

---

## Storage

Schemat jest w dwóch migracjach:

- `src/lib/db/migrations/016_create_skills.sql` — bazowe tabele `skills` i `skill_executions`, z indeksami na `(api_key_id, name)` oraz `(skill_id, status, created_at)`.
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — dodaje `mode`, `source_provider`, `tags` (JSON), `install_count` do `skills`.

`skill_executions.status` jest ograniczony na poziomie bazy: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`.

---

## REST API

Wszystkie punkty końcowe znajdują się pod `src/app/api/skills/`. Wymagają punkty końcowe zarządzania (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`).** autoryzacja kierownictwa** przez `requireManagementAuth()`. Przepływy marketplace/install korzystają z lżejszego `isAuthenticated()` (klucz sesji lub API ).

| Punkt końcowy | Metoda | Zamiar |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | Lista zarejestrowanych umiejętności. Obsługuje `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, paginację |
| `/api/skills/[id]` | PUT | Zaktualizuj `enabled` lub `mode` |
| `/api/skills/[id]` | DELETE | Wyrejestruj się według identyfikatora |
| `/api/skills/install` | POST | Zainstaluj niestandardową umiejętność (schemat + kodu obsługi) |
| `/api/skills/marketplace` | GET | Przeszukaj katalog SkillsMP (zwraca popularne wartości domyślne, gdy `q` jest pusty) |
| `/api/skills/marketplace/install` | POST | Zainstaluj umiejętność SkillsMP (wymaga aktywnego dostawcy = `skillsmp`) |
| `/api/skills/skillssh` | GET | Przeszukaj katalog skills.sh (`?q=&limit=`, z ograniczeniem do 100) |
| `/api/skills/skillssh/install` | POST | Zainstaluj umiejętność skills.sh (wymaga aktywnego dostawcy = `skillssh`) |
| `/api/skills/executions` | GET | Paginowana historia wykonania (`?apiKeyId=`) |
| `/api/skills/executions` | POST | Wykonaj zarejestrowaną umiejętność ad hoc |

Punkt końcowy `POST /api/skills/executions` zwraca HTTP `503` z `{ error: "Skills execution is disabled..." }`, gdy `settings.skillsEnabled === false` (`executor.ts:42-45`). Operatorzy mogą przełączyć główny wyłącznik** Ustawienia → AI** .

### Przykład: zainstaluj niestandardową umiejętność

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

Ciąg `handlerCode` to a** wyszukiwanie nazwy handlera** — nie jest kodem wykonywalnym. Executor mapuje to poprzez `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`). Instalacje z Marketplace przechowują zamiast tego tekst `SKILL.md` w tym polu: kiedy model wywołuje takie narzędzie, OmniRoute zwraca ten tekst jako wynik narzędzia, o długości do 32 000 znaków i powiadomieniu, kiedy został obcięty. Dowolne źródło dostarczone przez użytkownika nie jest sprawdzane i nie jest wykonywany żaden kod z rynku.

---

## MCP Tools

Cztery narzędzia MCP owijają powierzchnię skilli (`open-sse/mcp-server/tools/skillTools.ts`). Są auto-rejestrowane przy starcie serwera MCP.

| Tool                          | Description                                                  |
| ----------------------------- | ------------------------------------------------------------ |
| `omniroute_skills_list`       | List skills, optional filters: `apiKeyId`, `name`, `enabled` |
| `omniroute_skills_enable`     | Enable/disable a skill by `skillId`                          |
| `omniroute_skills_execute`    | Execute a skill with an input payload                        |
| `omniroute_skills_executions` | Recent execution history (default 50, max 100)               |

Transport i przypisania scope: [MCP-SERVER.md](./MCP-SERVER.md).

---

## Dodanie nowej wbudowanej umiejętności

1. **Zdefiniuj handler** w `src/lib/skills/builtins.ts`. Podpis: `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **Ścieżka kodu w piaskownicy?** Zadzwoń do `sandboxRunner.run(image, command, env, sandboxConfig({...}))`. Użyj `normalizeImage()` przeciwko liście dozwolonych.
3. **Ścieżka systemu plików?** Zawsze przechodź przez `resolveWorkspacePath(input, context)` przed dotknięciem dysku.
4. **Połączenie sieciowe?** Użyj `safeOutboundFetch` z `guard: "public-only"`; oczyść nagłówki za pomocą `sanitizeHeaders()`.
5. **Rejestr** dodając wpis do `builtinSkills`.
6. **Wbudowane aliasy narzędzi Wire** (opcjonalnie) w `BUILTIN_TOOL_ALIASES` (`interception.ts:23`), jeśli model nadrzędny emituje inną nazwę.
7. **Testy** w `src/lib/skills/__tests__/` (Vitest).

---

## Dodanie niestandardowej (nie wbudowanej) umiejętności

1. Zarejestruj procedurę obsługi podczas uruchamiania procesu:

   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```

2. Wstaw umiejętność poprzez `POST /api/skills/install` (pole `handlerCode` musi odpowiadać zarejestrowanej nazwie handlera).
3. Przełącz `mode` na `on` lub `auto` poprzez `PUT /api/skills/[id]`.

---

## Wskazówki operacyjne

- **Przełącznik główny:** `settings.skillsEnabled = false` blokuje wszystkie wykonania i zwraca HTTP `503` na `/api/skills/executions`. Rejestr jest nadal ładowany.
- **Zablokuj wyjście:** utrzymuj `SKILLS_SANDBOX_NETWORK_ENABLED` nieustawione (domyślnie), aby zapewnić całkowicie szczelną piaskownicę. `networkEnabled: true` na każde połączenie nadal wymaga bramy głównej.
- **Zezwalaj na określone obrazy:** ustaw `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"`, aby rozszerzyć listę dozwolonych.
- **Realizacje audytów:** zakładka Wykonania w `/dashboard/omni-skills` i narzędzie `omniroute_skills_executions` MCP wysyłają zapytanie `skill_executions`. Pomyślne przebiegi obejmują `durationMs`; awarie obejmują `errorMessage`.
- **Unieważnienie pamięci podręcznej:** wywołaj `skillRegistry.invalidateCache()` po ręcznych edycjach DB ; w przeciwnym razie poczekaj 60 s.
- **Anonimowy obszar roboczy:** gdy `apiKeyId` jest pusta, wszystkie wywołania skrótu do tego samego kodu obsługującego obszar roboczy `"anonymous"` — powinny zawsze przekazywać prawdziwy klucz.

---

## Cykl życia wykonania (wersja 3.8.16 +)

`SkillExecutor` (`src/lib/skills/executor.ts`) to a** singel** który zarządza każdym wywołaniem umiejętności. Zrozumienie jego cyklu życia ma kluczowe znaczenie dla debugowania przekroczeń limitu czasu, ponownych prób i stanu wykonania.

### 5-etapowy cykl życia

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

### Konfiguracja domyślna

| Ustawienie | Domyślny      | Możliwość konfiguracji poprzez |
| ---------- | ------------- | ------------------------------ |
| `timeout`  | `30000` (30s) | `skillExecutor.setTimeout(ms)` |

> **Ważny** : Executor jest singletonem — wywołującym `setTimeout()` który wpływa na wszystkie kolejne wywołania globalnie. Limity czasu dla umiejętności nie są obecnie obsługiwane; jeśli potrzebujesz różnych limitów czasu dla każdej umiejętności, prześlij osobne procesy lub forkuj executor.

### Wartości stanu

Z `src/lib/skills/types.ts`:

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **Notatka** : Status `TIMEOUT` jest zdefiniowany w wyliczeniu, ale jest** w rzeczywistości nie został zapisany w DB** przez bieżącą implementację modułu wykonawczego — limity czasu pojawiają się jako `ERROR` z komunikatem `"Skill execution timed out"`. Wyliczenie statusu jest zarezerwowane do wykorzystania w przyszłości.

### Kontrola egzekucji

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

### Ponów próbę

Wykonawca nie podejmuje ponownej próby. Jego metoda `execute()` wykonuje jedną próbę. `maxRetries` jest nadal polem konfiguracji umiejętności (`SkillConfigSchema` w `src/lib/skills/schemas.ts`, domyślnie `3`), ale executor go nie czyta.

Na razie ponowne próby muszą być realizowane wewnątrz samego modułu obsługi umiejętności. Wbudowane umiejętności są rejestrowane w stosunku do executora (np. `registerBuiltinSkills(executor)`); niezależnie od tego, który program obsługi zarejestrujesz, możesz owinąć własną pętlę ponawiania prób:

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

## SkillMode in Detail

Enum `SkillMode` (`src/lib/skills/types.ts`) kontroluje **kiedy i jak** skille są wywoływane:

```ts
enum SkillMode {
  AUTO = "auto", // LLM decides when to call the skill
  MANUAL = "manual", // Only invoked by explicit user request
  HYBRID = "hybrid", // AUTO scoring + manual override
}
```

> **Note**: Codebase definiuje `SkillMode` (AUTO/MANUAL/HYBRID), podczas gdy pole `Skill.mode` używa innego kształtu (`"on" | "off" | "auto"`). Są powiązane, ale nie identyczne — `SkillMode` dotyczy polityki executora, `Skill.mode` dotyczy enablement per skill.

### When to Use Each Mode

| Mode     | LLM behavior                                                                    | Use case                                        |
| -------- | ------------------------------------------------------------------------------- | ----------------------------------------------- |
| `AUTO`   | LLM może wywołać skill, gdy uzna to za potrzebne                                | Skille ogólnego użytku (odczyty plików, HTTP)   |
| `MANUAL` | LLM nie może wywołać skilla; tylko jawne wywołanie API `executeSkill` go odpala | Operacje wrażliwe (zapisy do bazy, płatności)   |
| `HYBRID` | LLM może zasugerować skill; użytkownik musi potwierdzić                         | Skille ze side effectami, ale nie niebezpieczne |

### AUTO Scoring

Gdy aktywny jest tryb `AUTO`, każdy kandydacki skill jest punktowany względem kontekstu
żądania przez `scoreAutoSkill()` w `src/lib/skills/injection.ts` — addytywny,
całkowitoliczbowy system punktów (dopasowanie nazwy skilla, overlap tokenów name/tag/description,
hinty background-reason, bonus/kara provider-hint). Top
`AUTO_MAX_SKILLS = 5` skilli z `score >= AUTO_MIN_SCORE = 3` jest wstrzykiwanych jako
wywoływalne narzędzia; remisy rozstrzyga `installCount`, potem nazwa. Pełna tabela punktów
jest w [**Tool Schema Generation → AUTO Scoring**](#auto-scoring) wcześniej w tym
dokumencie; nie ma progu float w stylu `0.6` ani scoringu w `registry.ts`.

---

## Wbudowany katalog umiejętności

statki OmniRoute z wybranym zestawem wbudowanych umiejętności (`src/lib/skills/builtins.ts`). Najczęstsze:

### Inne wbudowane kategorie

| Kategoria      | Umiejętności                                           | Tryb   |
| -------------- | ------------------------------------------------------ | ------ |
| Plik I/O       | `file_read`, `file_write`                              | AUTO   |
| HTTP           | `http_request`                                         | AUTO   |
| Szukaj         | `web_search`                                           | AUTO   |
| Wykonanie kodu | `eval_code` ( JavaScript/Python w trybie piaskownicy)  | HYBRID |
| System         | `execute_command` (wykonanie CLI w trybie piaskownicy) | MANUAL |

### Dodanie umiejętności niestandardowej

Zobacz [Integracja wtyczki SDK i umiejętności](./PLUGIN_SDK.md), aby dowiedzieć się, jak dodać niestandardową umiejętność za pośrednictwem systemu wtyczek.

---

## See Also

- [MCP-SERVER.md](./MCP-SERVER.md) — rejestracja narzędzi MCP i transporty
- [A2A-SERVER.md](./A2A-SERVER.md) — lifecycle tasków A2A i dispatch skilli
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — wprowadzenie dla użytkownika
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — pipeline żądań i mapa komponentów
- Source: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- Tests: `src/lib/skills/__tests__/integration.test.ts`

# Skills Framework (Deutsch)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **Quelle der Wahrheit:** `src/lib/skills/` und `src/app/api/skills/`

OmniRoute stellt ein erweiterbares Skills-Framework bereit, das es Sprachmodellen (und Operatoren) ermöglicht, wiederverwendbare Fähigkeiten — aus Dateisystem-Lesevorgängen und HTTP -Anfragen bis hin zur Sandbox-Codeausführung und kuratierten Marktplatz-Fähigkeiten zusammenzustellen.

Ein Skill ist eine versionierte, schemadefinierte Arbeitseinheit. OmniRoute kann Fertigkeiten als Tool-Definitionen in ausgehende Anforderungen einfügen, vom Modell zurückkommende Tool-Aufrufe abfangen, den passenden Handler ausführen und bei Nicht-Streaming-Anfragen mit aktivierter servereigener Tool-Schleife das Ergebnis an das Modell zurückgeben, damit die Konversation fortgesetzt werden kann (siehe [Streaming und die servereigene Tool-Schleife](#streaming-and-the-server-owned-tool-loop) ). Das Modell sieht nie die Implementierung — sondern nur die Tool-Schnittstelle.

---

## Agentenfähigkeiten vs. Omnifähigkeiten

OmniRoute verfügt über zwei unterschiedliche, aber komplementäre Kompetenzsysteme:

| Dimension           | **Omni-Fähigkeiten** (dieses Dokument)                                          | **Agentenfähigkeiten**                                                                          |
| :------------------ | :------------------------------------------------------------------------------ | :---------------------------------------------------------------------------------------------- |
| Zweck               | LLM Tool-Injektion, + Sandbox-Ausführung                                        | SKILL.md -Katalog für externe Agenten zum Entdecken und Nutzen                                  |
| Quelle der Wahrheit | `src/lib/skills/` + Marktplatz                                                  | `src/lib/agentSkills/` + `skills/` Verzeichnis                                                  |
| Laufzeitmodus       | Wird in ausgehende Anfragen eingefügt und bei Tool-Aufrufereignissen ausgeführt | Statischer Markdown-Katalog + REST/MCP/A2A Discovery-Endpunkte                                  |
| Wer nutzt es?       | OmniRoute selbst (Combo-Routing, eingehende LLM Anrufe)                         | Externe Agenten, MCP Clients, A2A Orchestratoren                                                |
| Zählen              | Variabel (marktplatzgesteuert)                                                  | 45 Katalogeinträge (23 API + 21 CLI + 1 config)                                                 |
| Format              | `SkillDefinition` mit Tool-Schema + -Handler                                    | `SKILL.md` frontmatter + markdown body                                                          |
| Entdeckung          | `/api/skills/*` REST + `omniroute_skills_*` MCP Tools                           | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP Werkzeuge + A2A `list-capabilities` |

**Omni-Fähigkeiten** Sind die Ausführungs-Engine — sie definieren, was OmniRoute tun kann, wenn ein LLM ein Tool aufruft.

**Agentenfähigkeiten** sind der Dokumentationskatalog — in dem sie externen Agenten erklären, wie sie OmniRoute, REST und CLI von API verwenden, mit strukturierten SKILL.md Dateien, die direkt in Agenten-Eingabeaufforderungen eingespeist werden können.

Informationen zum Agent Skills-Katalog, Generator, MCP Tools und A2A Skill finden Sie unter [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## Konzepte

### Kompetenzquellen

Im selben Register existieren drei Kompetenzquellen nebeneinander:

1. **Integrierte Fähigkeiten** (`src/lib/skills/builtins.ts`) — wird mit OmniRoute geliefert. Behandeln Sie die häufigsten Fälle:
   - `file_read`, `file_write` — Sandbox-Arbeitsbereich pro API-Schlüssel unter `<DATA_DIR>/skills/workspaces/<hashed-key>/`
   - `http_request` — ausgehender HTTP über `safeOutboundFetch` mit `guard: "public-only"`
   - `web_search` — steckbarer Suchanbieter mit Caching (`executeWebSearch`)
   - `eval_code` — Docker-sandboxed `node` oder `python` Ausführung
   - `execute_command` — Docker-Sandbox-Shell-Befehl
2. **SkillsMP** (der OmniRoute Marktplatz) — wurde von `https://skillsmp.com/api/v1/skills/search` abgerufen. Erfordert `skillsmpApiKey` in den Einstellungen.
3. **SkillsSH** (`skills.sh` Community-Katalog) — von `https://skills.sh/api/search` abgerufen. Keine Authentifizierung erforderlich; SKILL.md Inhalt aus GitHub raw.

Ein einzelner „aktiver Anbieter“ steuert, von welchem Katalog die Dashboard-Installationen erfolgen (`src/lib/skills/providerSettings.ts`). Schalten Sie es unter** Einstellungen → Gedächtnis & Fähigkeiten** . Standard: `skillsmp`.

### Fähigkeitsidentität

Fertigkeiten werden von `name@version` in der In-Memory-Registrierung (`src/lib/skills/registry.ts`) verschlüsselt. Die Version muss semver (`^\d+\.\d+\.\d+$`) sein. `resolveVersion()` versteht die Einschränkungen `^`, `~`, `>`, `>=`, `<`, `<=`, `==` und exakte Übereinstimmung.

### Skill-Modus

Jeder Skill verfügt über einen Laufzeitmodus, der steuert, wann er injiziert wird:

| Modus  | Verhalten                                                                                                 |
| ------ | --------------------------------------------------------------------------------------------------------- |
| `on`   | Immer als Werkzeugdefinition eingespritzt                                                                 |
| `off`  | Nie injiziert, nie ausführbar                                                                             |
| `auto` | Gegenüber der eingehenden Anfrage bewertet; Nur injiziert, wenn Punktzahl ≥ `AUTO_MIN_SCORE` (Standard 3) |

`auto` is the default for marketplace-installed skills. `enabled=true` and `mode="off"` together mean "registered but inactive" — toggling `enabled` via the legacy column also bumps `mode` so older codepaths stay consistent (`src/app/api/skills/[id]/route.ts`).

Fertigkeiten werden nur in Anfragen eingefügt, die OmniRoute ohne Streaming ausführt, sodass eine Anfrage mit `"stream": true` normalerweise keine erhält, unabhängig vom Modus. Siehe [Streaming und die servereigene Tool-Schleife](#streaming-and-the-server-owned-tool-loop).

### Status (Ausführungen)

Fertigkeitsausführungen werden in der `skill_executions` Tabelle mit den folgenden Status (`src/lib/skills/types.ts`) verfolgt:

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### Registry-Cache

`SkillRegistry` ist ein Singleton mit einem 60-Sekunden TTL Cache (`registry.ts:14`). `loadFromDatabase()` ist idempotent und dedupliziert gleichzeitige Aufrufe über `pendingLoad`. Jeder Schreibvorgang (`register`/`unregister`/`unregisterById`) macht den Cache ungültig. Suchen Sie nach Versionen über `getSkillVersions(name)` und `resolveVersion(name, constraint)`.

### Anbieterbewusste Injektion

`injectSkills()` in `src/lib/skills/injection.ts` ist der Einstiegspunkt, der registrierte Fähigkeiten in anbieterspezifische Tooldefinitionen umwandelt:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

Der Werkzeugname ist als `name@version` codiert, sodass der Handler die richtige Version auswählen kann, wenn das Modell sie zurückruft.

### AUTO Wertung

Bei `mode="auto"` wird jede Kandidatenfähigkeit anhand des Anforderungskontexts (`scoreAutoSkill()` in `injection.ts`) bewertet:

| Signal                                                                      | Punkte        |
| --------------------------------------------------------------------------- | ------------- |
| Der Fertigkeitsname erscheint wörtlich im Kontext                           | +6            |
| Jedes Namenstoken entspricht einem Kontexttoken                             | +2            |
| Jeder Tag-Teilstring entspricht dem Kontext                                 | +3            |
| Jedes Beschreibungstoken entspricht dem Kontext                             | +1            |
| Der Hintergrundgrund stimmt mit einem Namenstoken überein                   | + 2 pro Token |
| Der Hintergrundgrund stimmt mit einem Tag überein                           | + 2 pro Token |
| Der Anbieterhinweis in den Tags stimmt mit dem Anforderungsanbieter überein | +2 / −2       |

Top- `AUTO_MAX_SKILLS = 5` Fähigkeiten mit `score >= AUTO_MIN_SCORE = 3` werden eingespritzt. Bindungen werden durch `installCount` (desc) und dann durch den alphabetischen Namen (`injection.ts:225-235`) unterbrochen.

### Abfangen von Tool-Anrufen

`handleToolCallExecution()` in `src/lib/skills/interception.ts` wird vom Chat-Handler aufgerufen, nachdem der Upstream eine Tool-Aufruf-Antwort zurückgibt:

1. `extractToolCalls()` liest anbieterspezifische Formen (OpenAI `tool_calls` / Antworten `function_call`, Anthropic `tool_use`, Gemini `functionCalls`).
2. Integrierte Tool-Aliase (z. B. `omniroute_web_search` → `web_search`) werden zuerst aufgelöst. Integrierte Handler werden inline ausgeführt.
3. Alles andere wird über `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })` geleitet.
4. Die Ergebnisse werden wieder in die Antwort eingefügt: ein `tool_results` Array für Chat-Abschlüsse, `function_call_output` Elemente für die Antworten API und einfache Assistententextblöcke für Anthropic Nachrichten, da Anthropic `tool_result` Blöcke nur in Benutzernachrichten akzeptiert. Die Ausnahme ist `omniroute_web_search`, das zu einem `server_tool_use` + `web_search_tool_result` Paar wird.

`customSkillExecutionEnabled` im Ausführungskontext kann auf `false` gesetzt werden, um nur integriertes Abfangen zu ermöglichen (wird von Anforderungspfaden verwendet, die benutzerdefinierte Handler explizit deaktivieren).

### Streaming und die servereigene Tool-Schleife

Fähigkeiten und die integrierten Speichertools werden nur in Anfragen eingefügt, die OmniRoute ohne Streaming ausführt (`open-sse/handlers/chatCore/memorySkillsInjection.ts`). OmniRoute fängt Tool-Aufrufe nur auf dem Nicht-Streaming-Pfad ab und ein Streaming-Client führt seine Tools selbst aus, sodass eine Anfrage mit `"stream": true` keine injizierten Tools erhält und niemals ein Tool übergeben wird, das er nicht deklariert hat. Die Ausnahme ist ein Streaming-Response API Client oder ein an Cursor weitergeleiteter Claude Client, der ein `web_search` Tool deklariert, OmniRoute durch seinen eigenen Fallback ersetzt: OmniRoute führt diese Anfrage ohne Streaming aus und gibt die endgültige Antwort als SSE (`open-sse/handlers/chatCore.ts`) wieder, sodass die unten aufgeführten Nicht-Streaming-Regeln befolgt werden. Ein Streaming-Agent, der Fähigkeiten oder Speicher benötigt, kann sie stattdessen über MCP mit den `omniroute_skills_*` Tools (siehe [MCP Tools](#mcp-tools) ) und den `omniroute_memory_*` Tools aufrufen.

Was bei einer Nicht-Streaming-Anfrage passiert, nachdem das Modell einen injizierten Skill aufruft, hängt vom `SERVER_OWNED_TOOL_LOOP_ENABLED` -Feature-Flag ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ) ab, das standardmäßig deaktiviert ist:

- **Flag aus (Standard).** OmniRoute führt den Skill aus und fügt das Ergebnis der Antwort hinzu, wie unter [Tool Call Interception](#tool-call-interception) beschrieben, ruft das Modell jedoch nicht erneut auf, sodass das Modell das Ergebnis nie sieht. Bei Chat-Abschlüssen endet die Antwort immer noch mit dem Toolaufruf des Modells (`finish_reason: "tool_calls"`) und enthält die Ausgabe in `tool_results`. Um fortzufahren, muss der Kunde das Ergebnis selbst zurücksenden.
- **Flagge an.** Bei Chat-Abschlüssen (`/v1/chat/completions`) und Anthropic -Nachrichten (`/v1/messages`) sendet OmniRoute die Skill-Ergebnisse zurück an das Modell und gibt die nächste Antwort des Modells (`src/lib/skills/serverOwnedToolLoop.ts`) zurück. Innerhalb eines 120-Sekunden-Budgets (`LOOP_BUDGET_MS`) werden höchstens 3 Folgeanrufe (`MAX_FOLLOW_UPS`) durchgeführt. Die Schleife stoppt vorzeitig und die Antwort enthält die bisher gesammelten Fertigkeitsergebnisse, wenn das Modell auch ein vom Client deklariertes Werkzeug aufruft, wenn die Werkzeugausgabe ihre Größenbeschränkung erreicht oder wenn die Folgeanzahl oder das Zeitbudget abgelaufen ist.

Die Schleife läuft nur für diese beiden APIs. Es wird niemals für Streaming-Anfragen oder für die Antworten API (`/v1/responses`) ausgeführt, unabhängig davon, was das Flag sagt (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`). Die Ausführung bei Streaming-Anfragen wird in [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478) verfolgt.

---

## Docker-Sandbox

Nicht integrierte Codepfade (`eval_code`, `execute_command`) werden über `SandboxRunner` (`src/lib/skills/sandbox.ts`) innerhalb von Docker ausgeführt. Jeder Container wird mit folgenden Optionen gestartet:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (wenn readOnly=true)
```

Standardwerte (`SandboxRunner.DEFAULT_CONFIG`):

| Feld             | Standardwert    | Hinweise                                                              |
| ---------------- | --------------- | --------------------------------------------------------------------- |
| `cpuLimit`       | 100 (= 0.1 CPU) | Wird vor der Übergabe an `--cpus` durch 1000 geteilt                  |
| `memoryLimit`    | 256 MB          | Festes Limit                                                          |
| `timeout`        | 30000 ms        | Kontrolliertes Beenden über `SIGTERM` + `docker kill`                 |
| `networkEnabled` | `false`         | Wird zu `--network none`                                              |
| `readOnly`       | `true`          | Root-Dateisystem schreibgeschützt; `/tmp` und `/workspace` sind tmpfs |

`SandboxRunner.kill(id)` und `killAll()` stehen zum Herunterfahren zur Verfügung; laufende Container werden in `runningContainers: Map<string, ChildProcess>` nachverfolgt.

### Sandbox-Umgebungsvariablen

Konfiguriert über `process.env` in `src/lib/skills/builtins.ts`:

| Umgebungsvariable                 | Standardwert     | Zweck                                                                                                            |
| --------------------------------- | ---------------- | ---------------------------------------------------------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB) | Obergrenze für `file_read` und `file_write`                                                                      |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`         | Obergrenze für den Antworttext von `http_request`                                                                |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`         | Obergrenze für an den Aufrufer zurückgegebenes stdout/stderr                                                     |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`          | Standard-Timeout für Sandbox-Befehle; auf 60 s begrenzt                                                          |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`          | Hauptschalter für ausgehenden Datenverkehr. Auf `1` oder `true` setzen, um die Aktivierung pro Aufruf zuzulassen |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (siehe unten)    | Kommagetrennte Positivliste von Docker-Images                                                                    |

Standardmäßig zulässige Images: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`. Ergänzungen über `SKILLS_ALLOWED_SANDBOX_IMAGES` werden mit den Standardwerten zusammengeführt; unbekannte Images werden von `normalizeImage()` abgelehnt.

> Hinweis: Es gibt keine separate Umgebungsvariable `SKILLS_EXECUTION_TIMEOUT_MS`. Der Timeout des Nicht-Sandbox-Handlers ist in `SkillExecutor` (`executor.ts:13`) fest auf 30 s eingestellt, kann aber zur Laufzeit über `skillExecutor.setTimeout(ms)` überschrieben werden.

### Workspace-Isolierung

`file_read` und `file_write` lösen jeden Pfad relativ zu einem API-Schlüssel-spezifischen Workspace unter `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/` auf. Pfadtraversierung (`..`) und unzulässige Segmente (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) werden vor jeglichem Festplattenzugriff abgelehnt.

### HTTP-Härtung

`http_request` (`builtins.ts:257`):

- Positivliste für Methoden: `GET, HEAD, POST, PUT, PATCH, DELETE`
- Blockierte ausgehende Header: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- Weiterleitungen deaktiviert (`allowRedirect: false`)
- Weiterleitung über `safeOutboundFetch` mit `guard: "public-only"` (private/Loopback-Adressbereiche werden blockiert)
- Antwort wird bei `SKILLS_MAX_HTTP_RESPONSE_BYTES` abgeschnitten; der Client erhält `truncated: true`

---

## Speicherung

Das Schema befindet sich in zwei Migrationen:

- `src/lib/db/migrations/016_create_skills.sql` — grundlegende Tabellen `skills` und `skill_executions` mit Indizes auf `(api_key_id, name)` und `(skill_id, status, created_at)`.
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — fügt `mode`, `source_provider`, `tags` (JSON) und `install_count` zu `skills` hinzu.

`skill_executions.status` wird auf Datenbankebene eingeschränkt: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`.

---

## REST API

Alle Endpunkte laufen unter `src/app/api/skills/`. Verwaltungsendpunkte (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`) erfordern** Verwaltungsautor** über `requireManagementAuth()`. Die marketplace/install Flows verwenden den leichteren `isAuthenticated()` (Sitzungs- oder API Schlüssel).

| Endpunkt | Verfahren | Zweck |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | Listen Sie registrierte Fähigkeiten auf. Unterstützt `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local` und Paginierung |
| `/api/skills/[id]` | PUT | Aktualisieren Sie `enabled` oder `mode` |
| `/api/skills/[id]` | DELETE | Abmelden per ID |
| `/api/skills/install` | POST | Installieren Sie einen benutzerdefinierten Skill (Handlercode + Schema) |
| `/api/skills/marketplace` | GET | Durchsuchen Sie den SkillsMP Katalog (gibt beliebte Standardeinstellungen zurück, wenn `q` leer ist) |
| `/api/skills/marketplace/install` | POST | Installieren Sie einen SkillsMP Skill (erfordert aktiven Anbieter = `skillsmp`). |
| `/api/skills/skillssh` | GET | Durchsuchen Sie den skills.sh Katalog (`?q=&limit=`, begrenzt auf 100) |
| `/api/skills/skillssh/install` | POST | Installieren Sie einen skills.sh Skill (erfordert aktiven Anbieter = `skillssh`). |
| `/api/skills/executions` | GET | Paginierter Ausführungsverlauf (`?apiKeyId=`) |
| `/api/skills/executions` | POST | Führen Sie einen registrierten Skill ad hoc aus |

Der `POST /api/skills/executions` -Endpunkt gibt HTTP `503` mit `{ error: "Skills execution is disabled..." }` zurück, wenn `settings.skillsEnabled === false` (`executor.ts:42-45`). Bediener können den Hauptschalter umlegen** Einstellungen → AI** .

### Beispiel: Installieren Sie einen benutzerdefinierten Skill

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

Die `handlerCode` Zeichenfolge ist a** Suche nach Handlernamen** — ist kein ausführbarer Code. Der Executor ordnet es über `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`) zu. Marketplace-Installationen speichern stattdessen den `SKILL.md` Text in diesem Feld: Wenn das Modell ein solches Tool aufruft, gibt OmniRoute diesen Text als Tool-Ergebnis zurück, bis zu 32.000 Zeichen und mit einem Hinweis, wenn er abgeschnitten wurde. Eine vom Benutzer bereitgestellte beliebige Quelle wird nicht ausgewertet und es wird kein Code von einem Marktplatz ausgeführt.

---

## MCP-Tools

Vier MCP-Tools kapseln die Skill-Oberfläche (`open-sse/mcp-server/tools/skillTools.ts`). Sie werden beim Start des MCP-Servers automatisch registriert.

| Tool                          | Beschreibung                                                      |
| ----------------------------- | ----------------------------------------------------------------- |
| `omniroute_skills_list`       | Skills auflisten, optionale Filter: `apiKeyId`, `name`, `enabled` |
| `omniroute_skills_enable`     | Einen Skill über `skillId` aktivieren/deaktivieren                |
| `omniroute_skills_execute`    | Einen Skill mit einer Eingabenutzlast ausführen                   |
| `omniroute_skills_executions` | Letzte Ausführungshistorie (Standard: 50, Maximum: 100)           |

Informationen zur Transporteinrichtung und zu Bereichszuweisungen finden Sie unter [MCP-SERVER.md](./MCP-SERVER.md).

---

## Hinzufügen einer neuen integrierten Fähigkeit

1. **Definieren Sie den Handler** in `src/lib/skills/builtins.ts`. Signatur: `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **Sandbox-Codepfad?** Rufen Sie `sandboxRunner.run(image, command, env, sandboxConfig({...}))`. Verwenden Sie `normalizeImage()` für die Zulassungsliste.
3. **Dateisystempfad?** Gehen Sie immer durch `resolveWorkspacePath(input, context)` bevor Sie die Scheibe berühren.
4. **Netzwerkanruf?** Verwenden Sie `safeOutboundFetch` mit `guard: "public-only"`; Header über `sanitizeHeaders()` bereinigen.
5. **Registrieren** indem Sie den Eintrag zu `builtinSkills` hinzufügen.
6. **Integrierte Tool-Aliase verknüpfen** (optional) in `BUILTIN_TOOL_ALIASES` (`interception.ts:23`), wenn das Upstream-Modell einen anderen Namen ausgibt.
7. **Tests** in `src/lib/skills/__tests__/` (Vitest).

---

## Hinzufügen eines benutzerdefinierten (nicht integrierten) Skills

1. Registrieren Sie den Handler beim Prozessstart:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. Fügen Sie den Skill über `POST /api/skills/install` ein (das Feld `handlerCode` muss dem Namen des registrierten Handlers entsprechen).
3. Setzen Sie `mode` über `PUT /api/skills/[id]` auf `on` oder `auto`.

---

## Betriebstipps

- **Hauptschalter:** `settings.skillsEnabled = false` blockiert die gesamte Ausführung und gibt HTTP `503` auf `/api/skills/executions` zurück. Die Registrierung wird weiterhin geladen.
- **Ausgehenden Datenverkehr sperren:** Lassen Sie `SKILLS_SANDBOX_NETWORK_ENABLED` deaktiviert (Standardeinstellung), um Sandboxing mit vollständiger Luftspalte zu ermöglichen. Für `networkEnabled: true` pro Anruf ist weiterhin das Master-Gate erforderlich.
- **Bestimmte Bilder zulassen:** Legen Sie `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"` fest, um die Zulassungsliste zu erweitern.
- **Prüfungsdurchführungen:** Die Registerkarte „Ausführungen“ von `/dashboard/omni-skills` und das `omniroute_skills_executions` MCP Tool fragen beide `skill_executions` ab. Erfolgreiche Ausführungen umfassen `durationMs`; Zu den Fehlern gehört `errorMessage`.
- **Cache-Ungültigmachung:** Rufen Sie `skillRegistry.invalidateCache()` nach manuellen DB -Änderungen auf. andernfalls 60 s warten.
- **Anonymer Arbeitsbereich:** Wenn `apiKeyId` leer ist, sollten alle Aufrufe einen Hash an denselben `"anonymous"` Arbeitsbereich senden. — -Share-Aware-Code sollte immer einen echten Schlüssel übergeben.

---

## Ausführungslebenszyklus (v3.8.16 +)

Das `SkillExecutor` (`src/lib/skills/executor.ts`) ist ein** Singleton** das jeden Skill-Aufruf verwaltet. Das Verständnis seines Lebenszyklus ist für das Debuggen von Zeitüberschreitungen, Wiederholungsversuchen und dem Ausführungsstatus von entscheidender Bedeutung.

### Der 5-stufige Lebenszyklus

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

### Standardkonfiguration

| Einstellung | Standard       | Konfigurierbar über            |
| ----------- | -------------- | ------------------------------ |
| `timeout`   | `30000` (30er) | `skillExecutor.setTimeout(ms)` |

> **Wichtig** : Der Executor ist ein Singleton- — `setTimeout()` aufruft und sich global auf alle nachfolgenden Aufrufe auswirkt. Zeitüberschreitungen pro Fertigkeit werden derzeit nicht unterstützt. Wenn Sie unterschiedliche Timeouts pro Skill benötigen, übermitteln Sie separate Prozesse oder forken Sie den Executor.

### Statuswerte

Von `src/lib/skills/types.ts`:

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **Notiz** : Der `TIMEOUT` Status ist in der Aufzählung definiert, ist es aber** nicht wirklich in die DB geschrieben** Durch die aktuelle Executor-Implementierung werden — Timeouts als `ERROR` mit der Meldung `"Skill execution timed out"` angezeigt. Die Statusaufzählung ist für die zukünftige Verwendung reserviert.

### Inspektion von Ausführungen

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

### Wiederholungsverhalten

Der Ausführende versucht es nicht erneut. Seine `execute()` -Methode macht einen einzigen Versuch. `maxRetries` ist immer noch ein Feld der Skill-Konfiguration (`SkillConfigSchema` in `src/lib/skills/schemas.ts`, Standard `3`), aber der Executor liest es nicht.

Derzeit müssen Wiederholungsversuche im Skill-Handler selbst implementiert werden. Integrierte Fähigkeiten werden gegenüber dem Testamentsvollstrecker registriert (z. B. `registerBuiltinSkills(executor)`); Der von Ihnen registrierte Handler kann seine eigene Wiederholungsschleife umschließen:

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

## SkillMode im Detail

Das `SkillMode`-Enum (`src/lib/skills/types.ts`) steuert, **wann und wie** Skills aufgerufen werden:

```ts
enum SkillMode {
  AUTO = "auto", // Das LLM entscheidet, wann der Skill aufgerufen wird
  MANUAL = "manual", // Wird nur durch eine ausdrückliche Benutzeranfrage aufgerufen
  HYBRID = "hybrid", // AUTO-Bewertung + manuelle Übersteuerung
}
```

> **Hinweis**: Die Codebasis definiert `SkillMode` (AUTO/MANUAL/HYBRID), während das Feld `Skill.mode` eine andere Form verwendet (`"on" | "off" | "auto"`). Sie stehen miteinander in Beziehung, sind aber nicht identisch — `SkillMode` ist für die Ausführungsrichtlinie vorgesehen, `Skill.mode` für die Aktivierung einzelner Skills.

### Wann welcher Modus verwendet werden sollte

| Modus    | LLM-Verhalten                                                                                     | Anwendungsfall                                              |
| -------- | ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| `AUTO`   | Das LLM kann den Skill aufrufen, wenn es dies für erforderlich hält                               | Allgemeine Skills (Dateien lesen, HTTP-Anfragen)            |
| `MANUAL` | Das LLM kann den Skill nicht aufrufen; nur ein expliziter `executeSkill`-API-Aufruf führt ihn aus | Vertrauliche Vorgänge (Datenbankschreibvorgänge, Zahlungen) |
| `HYBRID` | Das LLM kann den Skill vorschlagen; der Benutzer muss ihn bestätigen                              | Skills mit Nebenwirkungen, die jedoch nicht gefährlich sind |

### AUTO-Bewertung

Wenn der Modus `AUTO` aktiv ist, wird jeder infrage kommende Skill anhand des
Anfragekontexts durch `scoreAutoSkill()` in `src/lib/skills/injection.ts` bewertet — mittels eines additiven
Ganzzahl-Punktesystems (Übereinstimmung mit dem Skill-Namen, Token-Überschneidungen bei Name/Tag/Beschreibung,
Hinweise aus Hintergrundgründen, Bonus/Abzug für Anbieterhinweise). Die besten
`AUTO_MAX_SKILLS = 5` Skills mit `score >= AUTO_MIN_SCORE = 3` werden als
aufrufbare Tools eingebunden; Gleichstände werden zunächst nach `installCount` und anschließend nach Name aufgelöst. Die vollständige Punktetabelle finden Sie
weiter oben in diesem Dokument unter [**Tool-Schema-Generierung → AUTO-Bewertung**](#auto-scoring);
es gibt weder einen Fließkomma-Schwellenwert im Stil von `0.6` noch eine Bewertung in `registry.ts`.

---

## Integrierter Kompetenzkatalog

OmniRoute wird mit einem kuratierten Satz integrierter Fähigkeiten (`src/lib/skills/builtins.ts`) ausgeliefert. Die häufigsten:

### Andere integrierte Kategorien

| Kategorie | Fähigkeiten                                   | Modus  |
| --------- | --------------------------------------------- | ------ |
| Datei I/O | `file_read`, `file_write`                     | AUTO   |
| HTTP      | `http_request`                                | AUTO   |
| Suchen    | `web_search`                                  | AUTO   |
| Code Exec | `eval_code` (sandboxed JavaScript/Python)     | HYBRID |
| System    | `execute_command` (sandboxed CLI -Ausführung) | MANUAL |

### Hinzufügen einer benutzerdefinierten Fähigkeit

Informationen zum Hinzufügen eines benutzerdefinierten Skills über das Plugin-System finden Sie im [Plugin SDK & Skills Integration](./PLUGIN_SDK.md).

---

## Siehe auch

- [MCP-SERVER.md](./MCP-SERVER.md) — Registrierung von MCP-Tools und Transporte
- [A2A-SERVER.md](./A2A-SERVER.md) — A2A-Aufgabenlebenszyklus und Skill-Weiterleitung
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — Einführung für Benutzer
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — Anfrageverarbeitung und Komponentenübersicht
- Quellcode: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- Tests: `src/lib/skills/__tests__/integration.test.ts`

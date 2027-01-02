# OmniRoute A2A Server Documentation (Deutsch)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/A2A-SERVER.md) · 🇪🇹 [am](../../../am/docs/frameworks/A2A-SERVER.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/A2A-SERVER.md) · 🇦🇿 [az](../../../az/docs/frameworks/A2A-SERVER.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/A2A-SERVER.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/A2A-SERVER.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/A2A-SERVER.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/A2A-SERVER.md) · 🇩🇰 [da](../../../da/docs/frameworks/A2A-SERVER.md) · 🇬🇷 [el](../../../el/docs/frameworks/A2A-SERVER.md) · 🇪🇸 [es](../../../es/docs/frameworks/A2A-SERVER.md) · 🇪🇪 [et](../../../et/docs/frameworks/A2A-SERVER.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/A2A-SERVER.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/A2A-SERVER.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/A2A-SERVER.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/A2A-SERVER.md) · 🇮🇱 [he](../../../he/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/A2A-SERVER.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/A2A-SERVER.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/A2A-SERVER.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/A2A-SERVER.md) · 🇮🇩 [id](../../../id/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/A2A-SERVER.md) · 🇮🇹 [it](../../../it/docs/frameworks/A2A-SERVER.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/A2A-SERVER.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/A2A-SERVER.md) · 🇰🇭 [km](../../../km/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/A2A-SERVER.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/A2A-SERVER.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/A2A-SERVER.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/A2A-SERVER.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/A2A-SERVER.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/A2A-SERVER.md) · 🇲🇲 [my](../../../my/docs/frameworks/A2A-SERVER.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/A2A-SERVER.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/A2A-SERVER.md) · 🇳🇴 [no](../../../no/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [or](../../../or/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/A2A-SERVER.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/A2A-SERVER.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/A2A-SERVER.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/A2A-SERVER.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/A2A-SERVER.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/A2A-SERVER.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/A2A-SERVER.md) · 🇱🇰 [si](../../../si/docs/frameworks/A2A-SERVER.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/A2A-SERVER.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/A2A-SERVER.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/A2A-SERVER.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/A2A-SERVER.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [te](../../../te/docs/frameworks/A2A-SERVER.md) · 🇹🇭 [th](../../../th/docs/frameworks/A2A-SERVER.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/A2A-SERVER.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/A2A-SERVER.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/A2A-SERVER.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/A2A-SERVER.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/A2A-SERVER.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/A2A-SERVER.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/A2A-SERVER.md)

---

> Agent-to-Agent-Protokoll v0.3 — OmniRoute als intelligenter Routing-Agent

Die A2A-Schnittstelle hat zwei Ausprägungen:

- **JSON-RPC 2.0** unter `POST /a2a` (kanonischer Einstiegspunkt, definiert in `src/app/a2a/route.ts`).
- **REST** unter `/api/a2a/*` für Dashboards und Werkzeuge (Status, Aufgabenliste, Abbruch).

Aufgaben werden vom `A2ATaskManager` verwaltet (`src/lib/a2a/taskManager.ts`, standardmäßig 5 Minuten TTL). Skills werden über `A2A_SKILL_HANDLERS` in `src/lib/a2a/taskExecution.ts` weitergeleitet.

## Agentenerkennung

```bash
curl http://localhost:20128/.well-known/agent.json
```

Gibt die Agent Card zurück, die die Fähigkeiten, Skills und Authentifizierungsanforderungen von OmniRoute beschreibt.

Das Feld `version` der Agent Card wird aus `process.env.npm_package_version` bezogen (siehe `src/app/.well-known/agent.json/route.ts:13`), sodass es bei jeder Veröffentlichung automatisch mit `package.json` synchronisiert bleibt.

---

## Authentifizierung

Alle Anfragen an `/a2a` erfordern einen API-Schlüssel im Header `Authorization`:

```
Authorization: Bearer YOUR_OMNIROUTE_API_KEY
```

Wenn auf dem Server kein API-Schlüssel konfiguriert ist, wird die Authentifizierung umgangen.

## Aktivierung

A2A wird über den Schalter **Endpoints → A2A** gesteuert und ist standardmäßig deaktiviert. Wenn es deaktiviert ist,
meldet `GET /api/a2a/status` den Wert `status: "disabled"` und `online: false`; JSON-RPC-Aufrufe an
`POST /a2a` geben HTTP 503 mit dem JSON-RPC-Fehlercode `-32000` zurück.

---

## JSON-RPC 2.0-Methoden

### `message/send` — Synchrone Ausführung

Sendet eine Nachricht an einen Skill und wartet auf die vollständige Antwort.

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{
    "jsonrpc": "2.0",
    "id": "1",
    "method": "message/send",
    "params": {
      "skill": "smart-routing",
      "messages": [{"role": "user", "content": "Write a hello world in Python"}],
      "metadata": {"model": "auto", "combo": "fast-coding"}
    }
  }'
```

Für `smart-routing` ist `metadata.combo` eine explizite Überschreibung von `metadata.model` für die Gateway-Anfrage; Es wird als echtes `model` gesendet, nicht als ignoriertes `x-combo` JSON Feld. Der normale API-Schlüssel und die Autorisierung pro Ziel des Gateways gelten weiterhin. Eine ungültige oder leere Combo wird abgelehnt.

Das Ergebnis legt `requested_combo` (Anruferabsicht), `dispatched_model` (die eigentliche Gateway-Anfrage), `response_model` (Gateway-Antwort) und `confirmed_combo` offen. Das letzte Feld ist `null` es sei denn, das Gateway identifiziert explizit eine Kombination. A2A Entscheidungsprotokolle schreiben die Ausführung nur einer bestätigten Kombination zu und behalten eine unbestätigte Anfrage als `requestedCombo` bei.

**Antwort:**

```json
{
  "jsonrpc": "2.0",
  "id": "1",
  "result": {
    "task": { "id": "uuid", "state": "completed" },
    "artifacts": [{ "type": "text", "content": "..." }],
    "metadata": {
      "routing_explanation": "Selected claude-sonnet via provider \"anthropic\" (latency: 1200ms, cost: $0.003)",
      "requested_combo": "fast-coding",
      "confirmed_combo": null,
      "dispatched_model": "fast-coding",
      "response_model": "claude-sonnet",
      "cost_envelope": { "estimated": 0.005, "actual": 0.003, "currency": "USD" },
      "resilience_trace": [
        { "event": "primary_selected", "provider": "anthropic", "timestamp": "..." }
      ],
      "policy_verdict": { "allowed": true, "reason": "within budget and quota limits" }
    }
  }
}
```

#### Nicht blockierender Modus — `configuration.returnImmediately`

`message/send` wartet standardmäßig auf den Skill. Bei `configuration.returnImmediately: true` (A2A 1.0 `SendMessageConfiguration`; der Proto-Name `return_immediately` wird ebenfalls akzeptiert) kommt die Antwort zurück, sobald die Aufgabe erstellt wird, während der Skill weiter läuft. Verfolgen Sie die Aufgabe mit `tasks/get` bis ihr Status `completed` (die Artefakte befinden sich auf der Aufgabe), `failed` (eine fehlgeschlagene Fertigkeit hinterlässt ein `error` Artefakt, das die Nachricht trägt; eine Aufgabe, die ihr TTL überlebt, ein leeres `artifacts` Array hat und ihr letzter `events` Eintrag die Nachricht trägt, `Task expired` oder `TTL expired`) oder `cancelled`. Das Ergebnis des Skills `metadata` (für `smart-routing`: Routing-Erklärung, Kostenrahmen, Richtlinienurteil) wird nicht in der Aufgabe gespeichert: `tasks/get` gibt die Artefakte zurück und nur die blockierende Antwort oder der Stream trägt diese Metadaten.

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{
    "jsonrpc": "2.0",
    "id": "1",
    "method": "message/send",
    "params": {
      "skill": "smart-routing",
      "messages": [{"role": "user", "content": "Write a long report"}],
      "configuration": {"returnImmediately": true}
    }
  }'
```

**Antwort:**

```json
{
  "jsonrpc": "2.0",
  "id": "1",
  "result": { "task": { "id": "uuid", "state": "working" } }
}
```

Die gleiche Anfrage wird als `SendMessage` bezeichnet und antwortet `{ "task": { "id": "uuid", "status": { "state": "TASK_STATE_WORKING" } } }`. Ein A2A 1.0-Client folgt der Aufgabe dann mit `GetTask` und stoppt sie mit `CancelTask`.

Eine Aufgabe hat eine Laufzeit von 5 Minuten: Eine Aufgabe, die noch ausgeführt wird, wenn ihre TTL abläuft, ist mit `failed` gekennzeichnet. Der `smart-routing` Skill begrenzt auch seinen Upstream-Aufruf, standardmäßig 30 s; Setzen Sie `OMNIROUTE_A2A_SMART_ROUTING_TIMEOUT_MS` für längere Anfragen.

### `message/stream` — SSE Streaming

Identisch mit `message/send`, gibt jedoch vom Server gesendete Ereignisse für Echtzeit-Streaming zurück.

```bash
curl -N -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{
    "jsonrpc": "2.0",
    "id": "1",
    "method": "message/stream",
    "params": {
      "skill": "smart-routing",
      "messages": [{"role": "user", "content": "Explain quantum computing"}]
    }
  }'
```

**SSE Veranstaltungen:**

```
data: {"jsonrpc":"2.0","method":"message/stream","params":{"task":{"id":"...","state":"working"},"chunk":{"type":"text","content":"..."}}}

: heartbeat 2026-03-03T17:00:00Z

data: {"jsonrpc":"2.0","method":"message/stream","params":{"task":{"id":"...","state":"completed"},"metadata":{...}}}
```

### `tasks/get` — Abfrageaufgabenstatus

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{"jsonrpc":"2.0","id":"2","method":"tasks/get","params":{"taskId":"TASK_UUID"}}'
```

Der Name A2A 1.0 ist `GetTask`, mit der Aufgabe in `params.id`. Das Ergebnis ist die Aufgabe selbst, ohne einen `task` Wrapper: Der Status befindet sich in `status.state` (`"TASK_STATE_COMPLETED"`), der Text einer abgeschlossenen Aufgabe befindet sich in `artifacts` und in `status.message` und bei einer fehlgeschlagenen Aufgabe wird der Grund in `status.message` angegeben.

### `tasks/cancel` — Eine Aufgabe abbrechen

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{"jsonrpc":"2.0","id":"3","method":"tasks/cancel","params":{"taskId":"TASK_UUID"}}'
```

Der Name A2A 1.0 ist `CancelTask`. Es gibt die Aufgabe wie `GetTask` zurück, mit dem Status `"TASK_STATE_CANCELED"`.

---

## Verfügbare Fähigkeiten

OmniRoute stellt 6 A2A Fähigkeiten offen, die in `src/lib/a2a/taskExecution.ts::A2A_SKILL_HANDLERS` verankert sind. Jedes Fertigkeitsmodul befindet sich in `src/lib/a2a/skills/`.

| Fähigkeit             | ID                   | Beschreibung                                                                                                                                                                     | Schlagworte                      | Beispiele                                                      |
| :-------------------- | :------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------- | :------------------------------------------------------------- |
| Intelligentes Routing | `smart-routing`      | Leitet eine Eingabeaufforderung mithilfe der +-Bewertung der Combo-Engine von OmniRoute durch den optimalen provider/combo                                                       | Routing, Anbieter                | „Diese Eingabeaufforderung über das beste Modell weiterleiten“ |
| Quotenverwaltung      | `quota-management`   | Meldet den Kontingentstatus pro Anbieter und hilft Anrufern bei der Entscheidung, wann throttle/switch durchgeführt werden soll                                                  | Quote, Anbieter                  | „Kontingent für anthropisch prüfen“                            |
| Anbietererkennung     | `provider-discovery` | Listet installierte Anbieter mit Funktionen, Free-Tier-Flags und OAuth-Status auf                                                                                                | Anbieter, Entdeckung             | „Welche Anbieter gibt es?“                                     |
| Kostenanalyse         | `cost-analysis`      | Schätzt die Kosten eines request/conversation unter Berücksichtigung der aktuellen Nutzung des Katalog- +                                                                        | Kosten, Nutzung                  | „Schätzen Sie die Kosten für dieses Gespräch“                  |
| Gesundheitsbericht    | `health-report`      | Fasst Leistungsschalter, Abklingzeit und Sperrstatus pro Anbieter zusammen                                                                                                       | Gesundheit, Belastbarkeit        | „Gesundheitsstatus aller Anbieter anzeigen“                    |
| Funktionen auflisten  | `list-capabilities`  | Gibt den vollständigen Agentenkompetenzkatalog mit 45 Einträgen (Konfiguration 23 API + 21 CLI + 1) als Markdown-Tabelle mit rohem SKILL.md URLs für die Kontextinjektion zurück | Katalog, Entdeckung, Fähigkeiten | „Alle OmniRoute-Funktionen auflisten“                          |

> Die Agentenkarte sollte mit dem Live-Katalog der 590-Anbieter übereinstimmen. Anbieteranzahlen und free/no-auth Metadaten stammen aus der Laufzeitregistrierung.

### `list-capabilities`-Fertigkeitsdetails

Der `list-capabilities` Skill ist besonders nützlich für externe Agenten, die herausfinden müssen, was OmniRoute offenlegt, bevor sie API-Aufrufe senden. Es gibt ein strukturiertes Markdown-Tabellenartefakt zurück:

```
| ID | Name | Category | Area | Endpoints/Commands | Raw URL |
| --- | --- | --- | --- | --- | --- |
| omni-auth | Auth & Sessions | api | auth | POST /api/auth/login, ... | https://raw.githubusercontent.com/... |
...
```

Jede Zeile enthält die `rawUrl` Spalte, sodass Agenten sofort den vollständigen SKILL.md abrufen können. Das `metadata.totalSkills` Feld spiegelt die Kataloggröße wider (heute 45). Implementierung: `src/lib/a2a/skills/listCapabilities.ts`. Siehe auch [AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## REST API (Hilfsmittel)

Der JSON-RPC-Endpunkt `/a2a` ist der kanonische A2A Einstiegspunkt. Die folgenden REST Endpunkte bieten zusätzlichen Zugriff für Dashboards und externe Tools:

| Endpunkt                     | Verfahren | Beschreibung                                                         | Auth                                                                                                                    |
| :--------------------------- | :-------- | :------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------- |
| `/api/a2a/status`            | GET       | Serverstatus, registrierte Fähigkeiten                               | (öffentlich)                                                                                                            |
| `/api/a2a/tasks`             | GET       | Listen Sie Aufgaben mit Filtern auf                                  | Management- oder API -Schlüssel (siehe unten)                                                                           |
| `/api/a2a/tasks/[id]`        | GET       | Holen Sie sich die Aufgabe von ID                                    | Management- oder API -Schlüssel (siehe unten)                                                                           |
| `/api/a2a/tasks/[id]/cancel` | POST      | Laufende Aufgabe abbrechen                                           | Management- oder API -Schlüssel (siehe unten)                                                                           |
| `/.well-known/agent.json`    | GET       | Agentenkarte (A2A Discovery)                                         | (öffentlich, zwischengespeicherte 3600er)                                                                               |
| `/api/a2a/tasks`             | POST      | Eingehende Delegation an die OmniConductor Flotte (Dirigent PRD RF5) | das Gleiche wie `GET`, plus `OMNIROUTE_API_KEY` wenn gesetzt, während `REQUIRE_API_KEY` ausgeschaltet ist; `a2aEnabled` |

Wer zu den `/api/a2a/tasks*` Routen durchkommt, hängt von den Login- und API-Key-Einstellungen ab:

- `requireLogin=true` (Standard): Die Middleware lässt nur Verwaltungsanmeldeinformationen (Dashboard-Sitzung, `manage` -scope API Schlüssel, `oma_` -Zugriffstoken) und `OMNIROUTE_API_KEY` zu. Ein einfacher Inferenzschlüssel erhält `403`. Im `Authorization` Header akzeptiert die Middleware nur `OMNIROUTE_API_KEY` als `Bearer <key>`; eine bloße Taste oder ein Tabulator, nachdem `Bearer` `401` erhält.
- `requireLogin=false` oder das Loopback-Fenster vor dem Onboarding: Mit `REQUIRE_API_KEY=true` wird jeder gültige OmniRoute API Schlüssel oder alle Verwaltungsanmeldeinformationen akzeptiert und anonyme Anrufer erhalten `401`; Wenn `REQUIRE_API_KEY` ausgeschaltet ist, sind die Routen geöffnet.
- `POST /api/a2a/tasks` erfordert zusätzlich `OMNIROUTE_API_KEY` im `Authorization` Header, wenn diese Variable gesetzt ist und `REQUIRE_API_KEY` ausgeschaltet ist. Andere Header wie `x-api-key` zählen dort nicht. Bei deaktivierter Anmeldung oder vor dem Onboarding wird der Schlüssel mit oder ohne `Bearer` -Präfix weitergegeben. Bei aktivierter Anmeldung kommt nur `Bearer <key>` an der Middleware vorbei.

Wenn ein Berechtigungsnachweis erforderlich ist, funktioniert ein `read` -scope `oma_` Token nur für `GET`.

**Eingehende Leiterdelegation (`POST /api/a2a/tasks`):** Externe A2A Agenten delegieren Codierungsarbeiten über OmniRoute an die OmniConductor Flotte. Hauptteil: nur `{ skill: "conductor" | "conductor-cli-<profile>", messages: [{role, content}], metadata: { conductor: { repo: { url, base_ref? }, mode?, cli?, model? } } }` — Die Fertigkeiten der Dirigentenflotte (die auf der Agentenkarte angekündigten) sind delegierbar; `metadata.conductor.repo.url` ist erforderlich (die Flotte funktioniert auf Git-Repos). Die Route wird unter Verwendung des serverseitigen `CONDUCTOR_ORCHESTRATOR_TOKEN` (Fallback `CONDUCTOR_HUB_TOKEN`) in den `POST /v1/tasks` des Hubs übersetzt und gibt `201 { conductor_task_id, state: "submitted" }` zurück; Aufgabenzustände fließen durch den SSE→A2A Spiegel (RF1) zurück und sind über `GET /api/a2a/tasks?skill=conductor` sichtbar.

---

## Hinzufügen einer neuen Fähigkeit

1. **Fertigkeitsdatei erstellen:** `src/lib/a2a/skills/<your-skill>.ts`

   Exportieren Sie eine asynchrone Funktion `(task: A2ATask, caller?: A2ACallerContext) => Promise<{ artifacts, metadata }>`. Folgen Sie der Form vorhandener Fähigkeiten wie `smartRouting.ts`. Wenn der Skill über OmniRoute in HTTP zurückruft, erstellen Sie die Header mit `buildSelfLoopHeaders(caller)` aus `src/lib/a2a/selfLoopAuth.ts`, sodass der Anruf mit dem Schlüssel des A2A Aufrufers und nicht `OMNIROUTE_API_KEY` ausgeführt wird, und übergeben Sie `redirect: "error"` an `fetch`, damit eine Umleitung niemals den Schlüssel erhält. Der Helfer erstellt nur Header; Jeder Skill legt die Weiterleitungsrichtlinie selbst fest. Es löst `UnsafeSelfLoopTargetError` aus, anstatt einen Schlüssel anzuhängen, wenn das aufgelöste Basis URL reines HTTP außerhalb des privaten Netzwerks ist (Loopback, ein Container- oder Dienstname und private Adressen sind in Ordnung) oder Anmeldeinformationen enthält, sodass ein Skill, der abgelehnte Aufrufe verschluckt, diesen Fehler erneut auslösen muss.

2. **Registerhandler:** Fügen Sie in `src/lib/a2a/taskExecution.ts` einen Eintrag zu `A2A_SKILL_HANDLERS` hinzu:

   ```typescript
   export const A2A_SKILL_HANDLERS = {
     // ...existing skills
     "your-skill": async (task, caller) => {
       const skillModule = await import("./skills/yourSkill");
       return skillModule.executeYourSkill(task, caller);
     },
   };
   ```

3. **Auf der Agentenkarte offenlegen:** in `src/lib/a2a/agentCardMetadata.ts` (von `/.well-known/agent.json` und `/.well-known/agent-card.json` gemeinsam genutzt) an das `skills` Array anhängen:

   ```json
   {
     "id": "your-skill",
     "name": "Your Skill",
     "description": "Brief, intent-focused description",
     "tags": ["routing", "quota"],
     "examples": ["Sample natural-language invocation"]
   }
   ```

4. **Tests schreiben:** `tests/unit/a2a-<your-skill>.test.ts`. Cover Happy Path + Fehlerpfad.

5. **Dokumentieren** der neue Skill in der `Available Skills` Tabelle dieser Datei.

---

## Aufgaben-TTL

Aufgaben laufen nach `ttlMinutes` ab (standardmäßig 5 Minuten) — konfiguriert im Konstruktor von `A2ATaskManager` unter `src/lib/a2a/taskManager.ts:82`. Zur Anpassung können Sie die Instanziierung von `A2ATaskManager` forken und einen anderen Wert übergeben (z. B. `new A2ATaskManager(15)` für eine TTL von 15 Minuten). Ein Hintergrundintervall bereinigt abgelaufene Aufgaben alle 60 Sekunden.

---

## Aufgabenlebenszyklus

```
submitted → working → completed
                    → failed
                    → cancelled
```

- Aufgaben laufen standardmäßig nach 5 Minuten ab (siehe [Aufgaben-TTL](#task-ttl))
- Endzustände: `completed`, `failed`, `cancelled`
- Das Ereignisprotokoll erfasst jeden Zustandsübergang

---

## Fehlercodes

| Code   | Bedeutung                             |
| :----- | :------------------------------------ |
| -32700 | Parsing-Fehler (ungültiges JSON)      |
| -32600 | Ungültige Anfrage / Nicht autorisiert |
| -32601 | Methode oder Skill nicht gefunden     |
| -32602 | Ungültige Parameter                   |
| -32603 | Interner Fehler                       |
| -32000 | A2A-Endpunkt ist deaktiviert          |

---

## Integrationsbeispiele

### Python (Anfragen)

```python
import requests

resp = requests.post("http://localhost:20128/a2a", json={
    "jsonrpc": "2.0", "id": "1",
    "method": "message/send",
    "params": {
        "skill": "smart-routing",
        "messages": [{"role": "user", "content": "Hello"}]
    }
}, headers={"Authorization": "Bearer YOUR_KEY"})

result = resp.json()["result"]
print(result["artifacts"][0]["content"])
print(result["metadata"]["routing_explanation"])
```

### TypeScript (holen)

```typescript
const resp = await fetch("http://localhost:20128/a2a", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: "Bearer YOUR_KEY",
  },
  body: JSON.stringify({
    jsonrpc: "2.0",
    id: "1",
    method: "message/send",
    params: {
      skill: "smart-routing",
      messages: [{ role: "user", content: "Hello" }],
    },
  }),
});
const { result } = await resp.json();
console.log(result.metadata.routing_explanation);
```

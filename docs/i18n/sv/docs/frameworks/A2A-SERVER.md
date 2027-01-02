# OmniRoute A2A Server Documentation (Svenska)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/A2A-SERVER.md) · 🇪🇹 [am](../../../am/docs/frameworks/A2A-SERVER.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/A2A-SERVER.md) · 🇦🇿 [az](../../../az/docs/frameworks/A2A-SERVER.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/A2A-SERVER.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/A2A-SERVER.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/A2A-SERVER.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/A2A-SERVER.md) · 🇩🇰 [da](../../../da/docs/frameworks/A2A-SERVER.md) · 🇩🇪 [de](../../../de/docs/frameworks/A2A-SERVER.md) · 🇬🇷 [el](../../../el/docs/frameworks/A2A-SERVER.md) · 🇪🇸 [es](../../../es/docs/frameworks/A2A-SERVER.md) · 🇪🇪 [et](../../../et/docs/frameworks/A2A-SERVER.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/A2A-SERVER.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/A2A-SERVER.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/A2A-SERVER.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/A2A-SERVER.md) · 🇮🇱 [he](../../../he/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/A2A-SERVER.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/A2A-SERVER.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/A2A-SERVER.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/A2A-SERVER.md) · 🇮🇩 [id](../../../id/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/A2A-SERVER.md) · 🇮🇹 [it](../../../it/docs/frameworks/A2A-SERVER.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/A2A-SERVER.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/A2A-SERVER.md) · 🇰🇭 [km](../../../km/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/A2A-SERVER.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/A2A-SERVER.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/A2A-SERVER.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/A2A-SERVER.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/A2A-SERVER.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/A2A-SERVER.md) · 🇲🇲 [my](../../../my/docs/frameworks/A2A-SERVER.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/A2A-SERVER.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/A2A-SERVER.md) · 🇳🇴 [no](../../../no/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [or](../../../or/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/A2A-SERVER.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/A2A-SERVER.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/A2A-SERVER.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/A2A-SERVER.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/A2A-SERVER.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/A2A-SERVER.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/A2A-SERVER.md) · 🇱🇰 [si](../../../si/docs/frameworks/A2A-SERVER.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/A2A-SERVER.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/A2A-SERVER.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/A2A-SERVER.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [te](../../../te/docs/frameworks/A2A-SERVER.md) · 🇹🇭 [th](../../../th/docs/frameworks/A2A-SERVER.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/A2A-SERVER.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/A2A-SERVER.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/A2A-SERVER.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/A2A-SERVER.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/A2A-SERVER.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/A2A-SERVER.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/A2A-SERVER.md)

---

> Agent-till-agent-protokoll v0.3 — OmniRoute som en intelligent routningsagent

A2A-gränssnittet har två sidor:

- **JSON-RPC 2.0** på `POST /a2a` (kanonisk startpunkt, definierad i `src/app/a2a/route.ts`).
- **REST** under `/api/a2a/*` för instrumentpaneler och verktyg (status, uppgiftslista, avbrytande).

Uppgifter spåras av `A2ATaskManager` (`src/lib/a2a/taskManager.ts`, förvald TTL på 5 minuter). Färdigheter dirigeras via `A2A_SKILL_HANDLERS` i `src/lib/a2a/taskExecution.ts`.

## Agentidentifiering

```bash
curl http://localhost:20128/.well-known/agent.json
```

Returnerar agentkortet som beskriver OmniRoutes funktioner, färdigheter och autentiseringskrav.

Agentkortets `version`-fält hämtas från `process.env.npm_package_version` (se `src/app/.well-known/agent.json/route.ts:13`), så det hålls automatiskt synkroniserat med `package.json` vid varje utgåva.

---

## Autentisering

Alla förfrågningar till `/a2a` kräver en API-nyckel via `Authorization`-headern:

```
Authorization: Bearer YOUR_OMNIROUTE_API_KEY
```

Om ingen API-nyckel är konfigurerad på servern kringgås autentiseringen.

## Aktivering

A2A styrs med växlingsknappen **Endpoints → A2A** och är inaktiverat som standard. När det är inaktiverat
rapporterar `GET /api/a2a/status` `status: "disabled"` och `online: false`; JSON-RPC-anrop till
`POST /a2a` returnerar HTTP 503 med JSON-RPC-felkoden `-32000`.

---

## JSON-RPC 2.0-metoder

### `message/send` — Synkron exekvering

Skickar ett meddelande till en färdighet och väntar på det fullständiga svaret.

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

För `smart-routing` är `metadata.combo` en explicit åsidosättning av `metadata.model` för gatewaybegäran; det skickas som den verkliga `model`, inte som ett ignorerat `x-combo` JSON-fält. Gatewayens normala API-nyckel och per-mål-auktorisering gäller fortfarande. En ogiltig eller tom kombination avvisas.

Resultatet avslöjar `requested_combo` (uppringarens avsikt), `dispatched_model` (den faktiska gateway-begäran), `response_model` (gateway-svar) och `confirmed_combo`. Det sista fältet är `null` om inte gatewayen uttryckligen identifierar en kombination. A2A-beslutsloggar tillskriver exekvering endast till en bekräftad kombination, och behåller en obekräftad begäran som `requestedCombo`.

**Svar:**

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

#### Icke-blockerande läge — `configuration.returnImmediately`

`message/send` väntar på färdigheten som standard. Med `configuration.returnImmediately: true` (A2A 1.0 `SendMessageConfiguration`; protonamnet `return_immediately` accepteras också), kommer svaret tillbaka så snart uppgiften skapas, medan färdigheten fortsätter att köras. Följ uppgiften med `tasks/get` tills dess tillstånd är `completed` (artefakterna är på uppgiften), `failed` (en färdighet som misslyckas lämnar en `error` artefakt som bär meddelandet; en uppgift som överlever sin TTL har en tom `artifacts` array och dess sista `events` post bär meddelandet, `Task expired` eller `TTL expired`) eller `cancelled`. Färdighetens resultat `metadata` (för `smart-routing`: routingförklaring, kostnadskuvert, policybeslut) lagras inte i uppgiften: `tasks/get` returnerar artefakterna, och endast blockeringssvaret eller strömmen bär den metadatan.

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

**Svar:**

```json
{
  "jsonrpc": "2.0",
  "id": "1",
  "result": { "task": { "id": "uuid", "state": "working" } }
}
```

Kallas som `SendMessage`, samma begäran svarar `{ "task": { "id": "uuid", "status": { "state": "TASK_STATE_WORKING" } } }`. En A2A 1.0-klient följer sedan uppgiften med `GetTask` och stoppar den med `CancelTask`.

En uppgift lever i 5 minuter: en som fortfarande körs när dess TTL löper ut är märkt `failed`. `smart-routing` färdigheten begränsar också sitt uppströmsanrop, 30 s som standard; ställ in `OMNIROUTE_A2A_SMART_ROUTING_TIMEOUT_MS` för längre förfrågningar.

### `message/stream` — SSE Streaming

Samma som `message/send` men returnerar Server-Sent Events för streaming i realtid.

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

**SSE evenemang:**

```
data: {"jsonrpc":"2.0","method":"message/stream","params":{"task":{"id":"...","state":"working"},"chunk":{"type":"text","content":"..."}}}

: heartbeat 2026-03-03T17:00:00Z

data: {"jsonrpc":"2.0","method":"message/stream","params":{"task":{"id":"...","state":"completed"},"metadata":{...}}}
```

### `tasks/get` — Fråga Task Status

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{"jsonrpc":"2.0","id":"2","method":"tasks/get","params":{"taskId":"TASK_UUID"}}'
```

Namnet A2A 1.0 är `GetTask`, med uppgiften i `params.id`. Resultatet är själva uppgiften, utan ett `task` omslag: tillståndet är i `status.state` (`"TASK_STATE_COMPLETED"`), texten för en slutförd uppgift är i `artifacts` och i `status.message`, och en misslyckad uppgift säger varför i `status.message`.

### `tasks/cancel` — Avbryt en uppgift

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{"jsonrpc":"2.0","id":"3","method":"tasks/cancel","params":{"taskId":"TASK_UUID"}}'
```

A2A 1.0-namnet är `CancelTask`. Den returnerar uppgiften som `GetTask` gör, med tillståndet `"TASK_STATE_CANCELED"`.

---

## Tillgängliga färdigheter

OmniRoute avslöjar 6 A2A färdigheter kopplade i `src/lib/a2a/taskExecution.ts::A2A_SKILL_HANDLERS`. Varje färdighetsmodul finns i `src/lib/a2a/skills/`.

| Skicklighet        | ID                   | Beskrivning                                                                                                                                          | Taggar                         | Exempel                                          |
| :----------------- | :------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------- | :----------------------------- | :----------------------------------------------- |
| Smart routing      | `smart-routing`      | Leder en prompt genom den optimala provider/combo med hjälp av OmniRoute kombinationsmotor + poäng                                                   | routing, leverantörer          | "Dirigera denna prompt via den bästa modellen"   |
| Kvothantering      | `quota-management`   | Rapporterar kvotstatus per leverantör, hjälper uppringare att bestämma när de ska throttle/switch                                                    | kvot, leverantörer             | "Kontrollera kvoten för antropisk"               |
| Provider Discovery | `provider-discovery` | Listar installerade leverantörer med funktioner, fria flaggor, OAuth status                                                                          | leverantörer, upptäckt         | "Vilka leverantörer är tillgängliga?"            |
| Kostnadsanalys     | `cost-analysis`      | Uppskattar kostnaden för en request/conversation givet katalogen + senaste användning                                                                | kostnad, användning            | "Uppskatta kostnaden för den här konversationen" |
| Hälsorapport       | `health-report`      | Aggregerat strömbrytare, nedkylning, låsningstillstånd per leverantör                                                                                | hälsa, motståndskraft          | "Visa hälsostatus för alla leverantörer"         |
| Lista funktioner   | `list-capabilities`  | Returnerar hela Agent Skills-katalogen med 45 poster (23 API + 21 CLI + 1 config) som en nedräkningstabell med rå SKILL.md URLs för kontextinjektion | katalog, upptäckt, färdigheter | "Lista alla OmniRoute-funktioner"                |

> Agentkortet ska hållas i linje med den levande 590-leverantörskatalogen; leverantörsantal och free/no-auth metadata hämtas från runtime-registret.

### `list-capabilities` Skicklighetsdetalj

`list-capabilities` färdigheten är särskilt användbar för externa agenter som behöver upptäcka vad OmniRoute avslöjar innan de skickar API-anrop. Det returnerar en strukturerad markdown-tabellartefakt:

```
| ID | Name | Category | Area | Endpoints/Commands | Raw URL |
| --- | --- | --- | --- | --- | --- |
| omni-auth | Auth & Sessions | api | auth | POST /api/auth/login, ... | https://raw.githubusercontent.com/... |
...
```

Varje rad inkluderar `rawUrl` kolumnen så att agenter omedelbart kan hämta hela SKILL.md. `metadata.totalSkills`-fältet speglar katalogstorleken (45 idag). Implementering: `src/lib/a2a/skills/listCapabilities.ts`. Se även [AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## REST API (hjälp)

JSON-RPC-ändpunkten `/a2a` är den kanoniska A2A ingångspunkten. REST -ändpunkterna nedan ger extra åtkomst för instrumentpaneler och externa verktyg:

| Slutpunkt                    | Metod | Beskrivning                                                          | Auth                                                                                                |
| :--------------------------- | :---- | :------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------- |
| `/api/a2a/status`            | GET   | Serverstatus, registrerade färdigheter                               | (offentlig)                                                                                         |
| `/api/a2a/tasks`             | GET   | Lista uppgifter med filter                                           | management eller API -nyckel (se nedan)                                                             |
| `/api/a2a/tasks/[id]`        | GET   | Få uppgift av ID                                                     | management eller API -nyckel (se nedan)                                                             |
| `/api/a2a/tasks/[id]/cancel` | POST  | Avbryt pågående uppgift                                              | management eller API -nyckel (se nedan)                                                             |
| `/.well-known/agent.json`    | GET   | Agentkort (A2A discovery)                                            | (offentlig, cachad 3600-tal)                                                                        |
| `/api/a2a/tasks`             | POST  | Inkommande delegering till OmniConductor flottan (Conductor PRD RF5) | samma som `GET`, plus `OMNIROUTE_API_KEY` om satt medan `REQUIRE_API_KEY` är avstängt; `a2aEnabled` |

Vem som kommer igenom till `/api/a2a/tasks*` rutterna beror på inställningarna för inloggning och API-nyckel:

- `requireLogin=true` (standard): mellanprogramvaran tillåter endast hanteringsuppgifter (dashboardsession, `manage` -scope API nyckel, `oma_` -åtkomsttoken) och `OMNIROUTE_API_KEY`. En vanlig slutledningsnyckel får `403`. I `Authorization` huvudet tar mellanvaran bara `OMNIROUTE_API_KEY` som `Bearer <key>`; en bar nyckel eller en tabb efter `Bearer` får `401`.
- `requireLogin=false`, eller loopback-fönstret innan ombordstigning: med `REQUIRE_API_KEY=true` accepteras alla giltiga OmniRoute API nyckel eller hanteringsuppgifter och anonyma uppringare får `401`; med `REQUIRE_API_KEY` utanför är rutterna öppna.
- `POST /api/a2a/tasks` kräver dessutom `OMNIROUTE_API_KEY` i `Authorization` -huvudet när den variabeln är inställd och `REQUIRE_API_KEY` är avstängd. Andra rubriker, som `x-api-key`, räknas inte där. Med inloggning av eller före onboarding passerar nyckeln med eller utan ett `Bearer` -prefix; med inloggning på, bara `Bearer <key>` kommer förbi mellanvaran.

Där en legitimation krävs fungerar en `read` -scope `oma_` token bara för `GET`.

**Inkommande ledare delegering (`POST /api/a2a/tasks`):** externa A2A agenter delegerar kodningsarbete till OmniConductor flottan genom OmniRoute. Kropp: endast `{ skill: "conductor" | "conductor-cli-<profile>", messages: [{role, content}], metadata: { conductor: { repo: { url, base_ref? }, mode?, cli?, model? } } }` — färdigheter i konduktörflottan (de som anges på agentkortet) är delegerbara; `metadata.conductor.repo.url` krävs (flottan fungerar på git-repos). Rutten översätts till navets `POST /v1/tasks` med hjälp av serversidan `CONDUCTOR_ORCHESTRATOR_TOKEN` (fallback `CONDUCTOR_HUB_TOKEN`) och returnerar `201 { conductor_task_id, state: "submitted" }`; uppgiftstillstånd flödar tillbaka genom SSE→A2A spegeln (RF1) och är synliga via `GET /api/a2a/tasks?skill=conductor`.

---

## Lägga till en ny färdighet

1. **Skapa färdighetsfil:** `src/lib/a2a/skills/<your-skill>.ts`

   Exportera en asynkronfunktion `(task: A2ATask, caller?: A2ACallerContext) => Promise<{ artifacts, metadata }>`. Följ formen av befintliga färdigheter som `smartRouting.ts`. Om färdigheten anropar tillbaka till OmniRoute över HTTP, bygg rubrikerna med `buildSelfLoopHeaders(caller)` från `src/lib/a2a/selfLoopAuth.ts` så att samtalet körs med A2A -anroparens nyckel, inte `OMNIROUTE_API_KEY`, och skicka `redirect: "error"` till `fetch` så att en omdirigering aldrig får nyckeln. Hjälparen bygger bara rubriker; varje färdighet anger själva omdirigeringspolicyn. Den kastar `UnsafeSelfLoopTargetError` snarare än att bifoga en nyckel när den lösta basen URL är vanlig http utanför det privata nätverket (loopback, ett container- eller tjänstnamn och privata adresser är bra) eller har referenser, så en färdighet som sväljer avvisade samtal måste kasta tillbaka det felet.

2. **Registerhanterare:** i `src/lib/a2a/taskExecution.ts`, lägg till en post i `A2A_SKILL_HANDLERS`:

   ```typescript
   export const A2A_SKILL_HANDLERS = {
     // ...existing skills
     "your-skill": async (task, caller) => {
       const skillModule = await import("./skills/yourSkill");
       return skillModule.executeYourSkill(task, caller);
     },
   };
   ```

3. **Exponera i agentkort:** i `src/lib/a2a/agentCardMetadata.ts` (delas av `/.well-known/agent.json` och `/.well-known/agent-card.json`), lägg till `skills` matrisen:

   ```json
   {
     "id": "your-skill",
     "name": "Your Skill",
     "description": "Brief, intent-focused description",
     "tags": ["routing", "quota"],
     "examples": ["Sample natural-language invocation"]
   }
   ```

4. **Skriv tester:** `tests/unit/a2a-<your-skill>.test.ts`. Cover happy path + felsökväg.

5. **Dokumentera** den nya färdigheten i filens `Available Skills` tabell.

---

## TTL för uppgifter

Uppgifter upphör att gälla efter `ttlMinutes` (standardvärde 5 min) – konfigureras i konstruktorn för `A2ATaskManager` i `src/lib/a2a/taskManager.ts:82`. För att anpassa detta kan du förgrena instansieringen av `A2ATaskManager` och ange ett annat värde (t.ex. `new A2ATaskManager(15)` för 15 minuters TTL). Ett bakgrundsintervall rensar utgångna uppgifter var 60:e sekund.

---

## Uppgiftens livscykel

```
inskickad → pågående → slutförd
                    → misslyckad
                    → avbruten
```

- Uppgifter upphör som standard att gälla efter 5 minuter (se [TTL för uppgifter](#task-ttl))
- Sluttillstånd: `completed`, `failed`, `cancelled`
- Händelseloggen registrerar varje tillståndsövergång

---

## Felkoder

| Kod    | Betydelse                               |
| :----- | :-------------------------------------- |
| -32700 | Tolkningsfel (ogiltig JSON)             |
| -32600 | Ogiltig begäran/obehörig                |
| -32601 | Metoden eller färdigheten hittades inte |
| -32602 | Ogiltiga parametrar                     |
| -32603 | Internt fel                             |
| -32000 | A2A-slutpunkten är inaktiverad          |

---

## Integrationsexempel

### Python (förfrågningar)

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

### TypeScript (hämta)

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

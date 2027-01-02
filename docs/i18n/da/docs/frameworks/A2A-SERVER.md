# OmniRoute A2A Server Documentation (Dansk)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/A2A-SERVER.md) · 🇪🇹 [am](../../../am/docs/frameworks/A2A-SERVER.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/A2A-SERVER.md) · 🇦🇿 [az](../../../az/docs/frameworks/A2A-SERVER.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/A2A-SERVER.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/A2A-SERVER.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/A2A-SERVER.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/A2A-SERVER.md) · 🇩🇪 [de](../../../de/docs/frameworks/A2A-SERVER.md) · 🇬🇷 [el](../../../el/docs/frameworks/A2A-SERVER.md) · 🇪🇸 [es](../../../es/docs/frameworks/A2A-SERVER.md) · 🇪🇪 [et](../../../et/docs/frameworks/A2A-SERVER.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/A2A-SERVER.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/A2A-SERVER.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/A2A-SERVER.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/A2A-SERVER.md) · 🇮🇱 [he](../../../he/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/A2A-SERVER.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/A2A-SERVER.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/A2A-SERVER.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/A2A-SERVER.md) · 🇮🇩 [id](../../../id/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/A2A-SERVER.md) · 🇮🇹 [it](../../../it/docs/frameworks/A2A-SERVER.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/A2A-SERVER.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/A2A-SERVER.md) · 🇰🇭 [km](../../../km/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/A2A-SERVER.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/A2A-SERVER.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/A2A-SERVER.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/A2A-SERVER.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/A2A-SERVER.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/A2A-SERVER.md) · 🇲🇲 [my](../../../my/docs/frameworks/A2A-SERVER.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/A2A-SERVER.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/A2A-SERVER.md) · 🇳🇴 [no](../../../no/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [or](../../../or/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/A2A-SERVER.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/A2A-SERVER.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/A2A-SERVER.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/A2A-SERVER.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/A2A-SERVER.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/A2A-SERVER.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/A2A-SERVER.md) · 🇱🇰 [si](../../../si/docs/frameworks/A2A-SERVER.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/A2A-SERVER.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/A2A-SERVER.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/A2A-SERVER.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/A2A-SERVER.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [te](../../../te/docs/frameworks/A2A-SERVER.md) · 🇹🇭 [th](../../../th/docs/frameworks/A2A-SERVER.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/A2A-SERVER.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/A2A-SERVER.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/A2A-SERVER.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/A2A-SERVER.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/A2A-SERVER.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/A2A-SERVER.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/A2A-SERVER.md)

---

> Agent-til-agent-protokol v0.3 — OmniRoute som en intelligent routingagent

A2A-grænsefladen har to sider:

- **JSON-RPC 2.0** på `POST /a2a` (kanonisk indgangspunkt, defineret i `src/app/a2a/route.ts`).
- **REST** under `/api/a2a/*` til dashboards og værktøjer (status, opgaveliste, annullering).

Opgaver spores af `A2ATaskManager` (`src/lib/a2a/taskManager.ts`, som standard 5 minutters TTL). Færdigheder videresendes via `A2A_SKILL_HANDLERS` i `src/lib/a2a/taskExecution.ts`.

## Agentregistrering

```bash
curl http://localhost:20128/.well-known/agent.json
```

Returnerer agentkortet, der beskriver OmniRoutes funktioner, færdigheder og godkendelseskrav.

Agentkortets `version`-felt hentes fra `process.env.npm_package_version` (se `src/app/.well-known/agent.json/route.ts:13`), så det automatisk holdes synkroniseret med `package.json` ved hver udgivelse.

---

## Godkendelse

Alle anmodninger til `/a2a` kræver en API-nøgle via `Authorization`-headeren:

```
Authorization: Bearer YOUR_OMNIROUTE_API_KEY
```

Hvis der ikke er konfigureret en API-nøgle på serveren, omgås godkendelsen.

## Aktivering

A2A styres af indstillingen **Endpoints → A2A** og er som standard deaktiveret. Når den er deaktiveret,
rapporterer `GET /api/a2a/status` `status: "disabled"` og `online: false`; JSON-RPC-kald til
`POST /a2a` returnerer HTTP 503 med JSON-RPC-fejlkoden `-32000`.

---

## JSON-RPC 2.0 metoder

### `message/send` — Synkron udførelse

Sender en besked til en færdighed og venter på det komplette svar.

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

For `smart-routing` er `metadata.combo` en eksplicit tilsidesættelse af `metadata.model` for gateway-anmodningen; det sendes som den rigtige `model`, ikke som et ignoreret `x-combo` JSON felt. Gatewayens normale API-nøgle og per-mål-autorisation gælder stadig. En ugyldig eller tom kombination afvises.

Resultatet afslører `requested_combo` (opkaldshensigt), `dispatched_model` (den faktiske gateway-anmodning), `response_model` (gateway-svar) og `confirmed_combo`. Det sidste felt er `null` medmindre gatewayen eksplicit identificerer en kombination. A2A beslutningslogfiler tilskriver kun eksekvering til en bekræftet kombination og beholder en ubekræftet anmodning som `requestedCombo`.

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

#### Ikke-blokerende tilstand — `configuration.returnImmediately`

`message/send` venter på færdigheden som standard. Med `configuration.returnImmediately: true` (A2A 1.0 `SendMessageConfiguration`; protonavnet `return_immediately` accepteres også), kommer svaret tilbage, så snart opgaven er oprettet, mens færdigheden bliver ved med at køre. Følg opgaven med `tasks/get` indtil dens tilstand er `completed` (artefakterne er på opgaven), `failed` (en færdighed, der fejler, efterlader én `error` artefakt, der bærer meddelelsen; en opgave, der overlever sin TTL har en tom `artifacts` array, og dens sidste `events` indgang bærer meddelelsen, `Task expired` eller `TTL expired`) eller `cancelled`. Færdighedens resultat `metadata` (for `smart-routing`: routingforklaring, omkostningsramme, politikudtalelse) gemmes ikke på opgaven: `tasks/get` returnerer artefakterne, og kun blokeringssvaret eller streamen bærer disse metadata.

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

Kaldet som `SendMessage`, den samme anmodning besvarer `{ "task": { "id": "uuid", "status": { "state": "TASK_STATE_WORKING" } } }`. En A2A 1.0-klient følger derefter opgaven med `GetTask` og stopper den med `CancelTask`.

En opgave varer 5 minutter: en, der stadig kører, når dens TTL udløber, er markeret `failed`. `smart-routing`-færdigheden afgrænser også dets upstream-kald, 30 s som standard; sæt `OMNIROUTE_A2A_SMART_ROUTING_TIMEOUT_MS` til længere anmodninger.

### `message/stream` — SSE streaming

Samme som `message/send`, men returnerer Server-Sent Events til realtidsstreaming.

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

**SSE begivenheder:**

```
data: {"jsonrpc":"2.0","method":"message/stream","params":{"task":{"id":"...","state":"working"},"chunk":{"type":"text","content":"..."}}}

: heartbeat 2026-03-03T17:00:00Z

data: {"jsonrpc":"2.0","method":"message/stream","params":{"task":{"id":"...","state":"completed"},"metadata":{...}}}
```

### `tasks/get` — Forespørgselsopgavestatus

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{"jsonrpc":"2.0","id":"2","method":"tasks/get","params":{"taskId":"TASK_UUID"}}'
```

A2A 1.0-navnet er `GetTask`, med opgaven i `params.id`. Dens resultat er selve opgaven uden en `task` indpakning: tilstanden er i `status.state` (`"TASK_STATE_COMPLETED"`), teksten for en fuldført opgave er i `artifacts` og i `status.message`, og en mislykket opgave siger hvorfor i `status.message`.

### `tasks/cancel` — Annuller en opgave

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{"jsonrpc":"2.0","id":"3","method":"tasks/cancel","params":{"taskId":"TASK_UUID"}}'
```

A2A 1.0-navnet er `CancelTask`. Det returnerer opgaven som `GetTask` gør, med tilstanden `"TASK_STATE_CANCELED"`.

---

## Tilgængelige færdigheder

OmniRoute afslører 6 A2A-færdigheder kablet i `src/lib/a2a/taskExecution.ts::A2A_SKILL_HANDLERS`. Hvert færdighedsmodul lever i `src/lib/a2a/skills/`.

| Dygtighed          | ID                   | Beskrivelse                                                                                                                                        | Tags                            | Eksempler                               |
| :----------------- | :------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------ | :-------------------------------------- |
| Smart Routing      | `smart-routing`      | Leder en prompt gennem den optimale provider/combo ved hjælp af OmniRoute combo engine + scoring                                                   | routing, udbydere               | "Rut denne prompt via den bedste model" |
| Kvotestyring       | `quota-management`   | Rapporterer kvotetilstand pr. udbyder, hjælper opkaldere med at beslutte, hvornår de skal throttle/switch                                          | kvote, udbydere                 | "Tjek kvote for antropisk"              |
| Udbyder opdagelse  | `provider-discovery` | Viser installerede udbydere med kapaciteter, free-tier flag, OAuth-status                                                                          | udbydere, opdagelse             | "Hvilke udbydere er tilgængelige?"      |
| Omkostningsanalyse | `cost-analysis`      | Anslår prisen på en request/conversation givet kataloget + seneste brug                                                                            | omkostninger, brug              | "Estimer pris for denne samtale"        |
| Sundhedsrapport    | `health-report`      | Aggregerer strømafbryder, nedkøling, lockout-tilstand pr. udbyder                                                                                  | sundhed, robusthed              | "Vis sundhedsstatus for alle udbydere"  |
| Liste muligheder   | `list-capabilities`  | Returnerer hele 45-indgange Agent Skills-katalog (23 API + 21 CLI + 1 config) som en nedskrivningstabel med rå SKILL.md URLs til kontekstinjektion | katalog, opdagelse, færdigheder | "List alle OmniRoute funktioner"        |

> Agentkortet skal holdes på linje med det levende 590-udbyderkatalog; udbydertal og free/no-auth metadata hentes fra runtime-registret.

### `list-capabilities` Færdighedsdetaljer

`list-capabilities` færdigheden er især nyttig for eksterne agenter, der skal opdage, hvad OmniRoute afslører, før de sender API-opkald. Det returnerer en struktureret markdown-tabelartefakt:

```
| ID | Name | Category | Area | Endpoints/Commands | Raw URL |
| --- | --- | --- | --- | --- | --- |
| omni-auth | Auth & Sessions | api | auth | POST /api/auth/login, ... | https://raw.githubusercontent.com/... |
...
```

Hver række inkluderer `rawUrl` kolonnen, så agenter straks kan hente den fulde SKILL.md. `metadata.totalSkills` feltet afspejler katalogstørrelsen (45 i dag). Implementering: `src/lib/a2a/skills/listCapabilities.ts`. Se også [AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## REST API (hjælpe)

JSON-RPC-endepunktet `/a2a` er det kanoniske A2A indgangspunkt. REST -endepunkterne nedenfor giver ekstra adgang til dashboards og eksternt værktøj:

| Slutpunkt                    | Metode | Beskrivelse                                                       | Auth                                                                                                      |
| :--------------------------- | :----- | :---------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------- |
| `/api/a2a/status`            | GET    | Serverstatus, registrerede færdigheder                            | (offentlig)                                                                                               |
| `/api/a2a/tasks`             | GET    | Liste opgaver med filtre                                          | management eller API -nøgle (se nedenfor)                                                                 |
| `/api/a2a/tasks/[id]`        | GET    | Få opgave af ID                                                   | management eller API -nøgle (se nedenfor)                                                                 |
| `/api/a2a/tasks/[id]/cancel` | POST   | Annuller kørende opgave                                           | management eller API -nøgle (se nedenfor)                                                                 |
| `/.well-known/agent.json`    | GET    | Agentkort (A2A discovery)                                         | (offentlig, cachelagret 3600s)                                                                            |
| `/api/a2a/tasks`             | POST   | Indgående delegation til OmniConductor flåden (Conductor PRD RF5) | samme som `GET`, plus `OMNIROUTE_API_KEY` hvis indstillet mens `REQUIRE_API_KEY` er slukket; `a2aEnabled` |

Hvem der kommer igennem til `/api/a2a/tasks*` ruterne afhænger af login- og API-nøgleindstillingerne:

- `requireLogin=true` (standard): middlewaren tillader kun ledelseslegitimationsoplysninger (dashboardsession, `manage` -scope API nøgle, `oma_` -adgangstoken) og `OMNIROUTE_API_KEY`. En almindelig slutningsnøgle får `403`. I `Authorization` headeren tager middlewaren kun `OMNIROUTE_API_KEY` som `Bearer <key>`; en bare nøgle eller en tabulator efter `Bearer` får `401`.
- `requireLogin=false`, eller loopback-vinduet før onboarding: med `REQUIRE_API_KEY=true` accepteres enhver gyldig OmniRoute API nøgle eller ledelseslegitimationsoplysninger, og anonyme opkaldere får `401`; med `REQUIRE_API_KEY` off er ruterne åbne.
- `POST /api/a2a/tasks` kræver desuden `OMNIROUTE_API_KEY` i `Authorization` headeren, når denne variabel er indstillet, og `REQUIRE_API_KEY` er slået fra. Andre overskrifter, såsom `x-api-key`, tæller ikke med der. Med login fra eller før onboarding passerer nøglen med eller uden et `Bearer` -præfiks; med login på er det kun `Bearer <key>`, der kommer forbi middlewaren.

Hvor der kræves legitimationsoplysninger, virker et `read` -scope `oma_` token kun for `GET`.

**Indgående dirigent delegation (`POST /api/a2a/tasks`):** eksterne A2A agenter uddelegerer kodningsarbejde til OmniConductor flåden gennem OmniRoute. Brødtekst: kun `{ skill: "conductor" | "conductor-cli-<profile>", messages: [{role, content}], metadata: { conductor: { repo: { url, base_ref? }, mode?, cli?, model? } } }` — Konduktørflådefærdigheder (dem, der er annonceret på agentkortet) kan delegeres; `metadata.conductor.repo.url` er påkrævet (flåden arbejder på git repos). Ruten oversættes til hub'ens `POST /v1/tasks` ved hjælp af server-side `CONDUCTOR_ORCHESTRATOR_TOKEN` (fallback `CONDUCTOR_HUB_TOKEN`) og returnerer `201 { conductor_task_id, state: "submitted" }`; opgavetilstande flyder tilbage gennem SSE→A2A spejlet (RF1) og er synlige via `GET /api/a2a/tasks?skill=conductor`.

---

## Tilføjelse af en ny færdighed

1. **Opret færdighedsfil:** `src/lib/a2a/skills/<your-skill>.ts`

   Eksporter en asynkron funktion `(task: A2ATask, caller?: A2ACallerContext) => Promise<{ artifacts, metadata }>`. Følg formen af eksisterende færdigheder såsom `smartRouting.ts`. Hvis færdigheden kalder tilbage til OmniRoute over HTTP, skal du bygge overskrifterne med `buildSelfLoopHeaders(caller)` fra `src/lib/a2a/selfLoopAuth.ts`, så opkaldet kører med A2A -kalderens nøgle, ikke `OMNIROUTE_API_KEY`, og videregive `redirect: "error"` til `fetch` så en omdirigering aldrig får nøglen. Hjælperen bygger kun overskrifter; hver færdighed angiver selve omdirigeringspolitikken. Det kaster `UnsafeSelfLoopTargetError` i stedet for at vedhæfte en nøgle, når den løste base URL er almindelig http uden for det private netværk (loopback, et container- eller tjenestenavn og private adresser er i orden) eller har legitimationsoplysninger, så en færdighed, der sluger afviste opkald, skal genindlæse den fejl.

2. **Registerbehandler:** i `src/lib/a2a/taskExecution.ts`, tilføj en post til `A2A_SKILL_HANDLERS`:

   ```typescript
   export const A2A_SKILL_HANDLERS = {
     // ...existing skills
     "your-skill": async (task, caller) => {
       const skillModule = await import("./skills/yourSkill");
       return skillModule.executeYourSkill(task, caller);
     },
   };
   ```

3. **Eksponering i agentkort:** i `src/lib/a2a/agentCardMetadata.ts` (delt af `/.well-known/agent.json` og `/.well-known/agent-card.json`), føj til `skills` arrayet:

   ```json
   {
     "id": "your-skill",
     "name": "Your Skill",
     "description": "Brief, intent-focused description",
     "tags": ["routing", "quota"],
     "examples": ["Sample natural-language invocation"]
   }
   ```

4. **Skriv test:** `tests/unit/a2a-<your-skill>.test.ts`. Cover happy path + fejlsti.

5. **Dokument** den nye færdighed i denne fils `Available Skills` tabel.

---

## Opgavens TTL

Opgaver udløber efter `ttlMinutes` (standard er 5 min.) — konfigureret i `A2ATaskManager`-konstruktøren i `src/lib/a2a/taskManager.ts:82`. For at tilpasse dette skal du forgrene instantieringen af `A2ATaskManager` og angive en anden værdi (f.eks. `new A2ATaskManager(15)` for en TTL på 15 minutter). Et baggrundsinterval rydder udløbne opgaver hvert 60. sekund.

---

## Opgavens livscyklus

```
indsendt → under behandling → fuldført
                            → mislykket
                            → annulleret
```

- Opgaver udløber som standard efter 5 minutter (se [Opgavens TTL](#task-ttl))
- Sluttilstande: `completed`, `failed`, `cancelled`
- Hændelsesloggen registrerer hver tilstandsovergang

---

## Fejlkoder

| Kode   | Betydning                          |
| :----- | :--------------------------------- |
| -32700 | Fortolkningsfejl (ugyldig JSON)    |
| -32600 | Ugyldig anmodning/ikke godkendt    |
| -32601 | Metode eller færdighed ikke fundet |
| -32602 | Ugyldige parametre                 |
| -32603 | Intern fejl                        |
| -32000 | A2A-slutpunktet er deaktiveret     |

---

## Integrationseksempler

### Python (anmodninger)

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

### TypeScript (hent)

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

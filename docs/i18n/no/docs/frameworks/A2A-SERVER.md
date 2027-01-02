# OmniRoute A2A Server Documentation (Norsk)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/A2A-SERVER.md) · 🇪🇹 [am](../../../am/docs/frameworks/A2A-SERVER.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/A2A-SERVER.md) · 🇦🇿 [az](../../../az/docs/frameworks/A2A-SERVER.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/A2A-SERVER.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/A2A-SERVER.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/A2A-SERVER.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/A2A-SERVER.md) · 🇩🇰 [da](../../../da/docs/frameworks/A2A-SERVER.md) · 🇩🇪 [de](../../../de/docs/frameworks/A2A-SERVER.md) · 🇬🇷 [el](../../../el/docs/frameworks/A2A-SERVER.md) · 🇪🇸 [es](../../../es/docs/frameworks/A2A-SERVER.md) · 🇪🇪 [et](../../../et/docs/frameworks/A2A-SERVER.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/A2A-SERVER.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/A2A-SERVER.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/A2A-SERVER.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/A2A-SERVER.md) · 🇮🇱 [he](../../../he/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/A2A-SERVER.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/A2A-SERVER.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/A2A-SERVER.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/A2A-SERVER.md) · 🇮🇩 [id](../../../id/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/A2A-SERVER.md) · 🇮🇹 [it](../../../it/docs/frameworks/A2A-SERVER.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/A2A-SERVER.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/A2A-SERVER.md) · 🇰🇭 [km](../../../km/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/A2A-SERVER.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/A2A-SERVER.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/A2A-SERVER.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/A2A-SERVER.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/A2A-SERVER.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/A2A-SERVER.md) · 🇲🇲 [my](../../../my/docs/frameworks/A2A-SERVER.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/A2A-SERVER.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [or](../../../or/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/A2A-SERVER.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/A2A-SERVER.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/A2A-SERVER.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/A2A-SERVER.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/A2A-SERVER.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/A2A-SERVER.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/A2A-SERVER.md) · 🇱🇰 [si](../../../si/docs/frameworks/A2A-SERVER.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/A2A-SERVER.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/A2A-SERVER.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/A2A-SERVER.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/A2A-SERVER.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [te](../../../te/docs/frameworks/A2A-SERVER.md) · 🇹🇭 [th](../../../th/docs/frameworks/A2A-SERVER.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/A2A-SERVER.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/A2A-SERVER.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/A2A-SERVER.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/A2A-SERVER.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/A2A-SERVER.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/A2A-SERVER.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/A2A-SERVER.md)

---

> Agent-til-agent-protokoll v0.3 — OmniRoute som en intelligent rutingsagent

A2A-grensesnittet har to sider:

- **JSON-RPC 2.0** på `POST /a2a` (kanonisk inngangspunkt, definert i `src/app/a2a/route.ts`).
- **REST** under `/api/a2a/*` for kontrollpaneler og verktøy (status, oppgaveliste, avbrytelse).

Oppgaver spores av `A2ATaskManager` (`src/lib/a2a/taskManager.ts`, standard TTL på 5 minutter). Ferdigheter videresendes via `A2A_SKILL_HANDLERS` i `src/lib/a2a/taskExecution.ts`.

## Agentoppdagelse

```bash
curl http://localhost:20128/.well-known/agent.json
```

Returnerer agentkortet som beskriver OmniRoutes funksjoner, ferdigheter og autentiseringskrav.

Agentkortets `version`-felt hentes fra `process.env.npm_package_version` (se `src/app/.well-known/agent.json/route.ts:13`), slik at det automatisk holdes synkronisert med `package.json` ved hver utgivelse.

---

## Autentisering

Alle forespørsler til `/a2a` krever en API-nøkkel via `Authorization`-headeren:

```
Authorization: Bearer YOUR_OMNIROUTE_API_KEY
```

Hvis ingen API-nøkkel er konfigurert på serveren, omgås autentiseringen.

## Aktivering

A2A styres av bryteren **Endepunkter → A2A** og er deaktivert som standard. Når funksjonen er deaktivert,
rapporterer `GET /api/a2a/status` `status: "disabled"` og `online: false`; JSON-RPC-kall til
`POST /a2a` returnerer HTTP 503 med JSON-RPC-feilkoden `-32000`.

---

## JSON-RPC 2.0-metoder

### `message/send` — Synkron utførelse

Sender en melding til en ferdighet og venter på hele svaret.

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

For `smart-routing` er `metadata.combo` en eksplisitt overstyring av `metadata.model` for gatewayforespørselen; det sendes som den virkelige `model`, ikke som et ignorert `x-combo` JSON felt. Gatewayens normale API-nøkkel og per-mål-autorisasjon gjelder fortsatt. En ugyldig eller tom kombinasjon avvises.

Resultatet avslører `requested_combo` (oppringers hensikt), `dispatched_model` (den faktiske gatewayforespørselen), `response_model` (gatewayrespons) og `confirmed_combo`. Det siste feltet er `null` med mindre gatewayen eksplisitt identifiserer en kombinasjon. A2A beslutningslogger tilskriver kjøring bare til en bekreftet kombinasjon, og beholder en ubekreftet forespørsel som `requestedCombo`.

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

#### Ikke-blokkerende modus — `configuration.returnImmediately`

`message/send` venter på ferdigheten som standard. Med `configuration.returnImmediately: true` (A2A 1.0 `SendMessageConfiguration`; protonavnet `return_immediately` godtas også), kommer svaret tilbake så snart oppgaven er opprettet, mens ferdigheten fortsetter. Følg oppgaven med `tasks/get` til dens tilstand er `completed` (artefaktene er på oppgaven), `failed` (en ferdighet som mislykkes etterlater en `error` artefakt som bærer meldingen; en oppgave som overlever sin TTL har en tom `artifacts` matrise og den siste `events` oppføringen bærer meldingen, `Task expired` eller `TTL expired`) eller `cancelled`. Ferdighetens resultat `metadata` (for `smart-routing`: rutingforklaring, kostnadskonvolutt, policybeslutning) lagres ikke på oppgaven: `tasks/get` returnerer artefaktene, og bare blokkeringssvaret eller strømmen bærer de metadataene.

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

Kalt som `SendMessage`, svarer den samme forespørselen `{ "task": { "id": "uuid", "status": { "state": "TASK_STATE_WORKING" } } }`. En A2A 1.0-klient følger deretter oppgaven med `GetTask` og stopper den med `CancelTask`.

En oppgave varer i 5 minutter: en som fortsatt kjører når TTL utløper er merket `failed`. `smart-routing` ferdigheten begrenser også oppstrømsoppkallet, 30 s som standard; angi `OMNIROUTE_A2A_SMART_ROUTING_TIMEOUT_MS` for lengre forespørsler.

### `message/stream` — SSE Streaming

Samme som `message/send`, men returnerer serversendte hendelser for sanntidsstrømming.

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

**SSE-hendelser:**

```
data: {"jsonrpc":"2.0","method":"message/stream","params":{"task":{"id":"...","state":"working"},"chunk":{"type":"text","content":"..."}}}

: heartbeat 2026-03-03T17:00:00Z

data: {"jsonrpc":"2.0","method":"message/stream","params":{"task":{"id":"...","state":"completed"},"metadata":{...}}}
```

### `tasks/get` — Spørringsoppgavestatus

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{"jsonrpc":"2.0","id":"2","method":"tasks/get","params":{"taskId":"TASK_UUID"}}'
```

A2A 1.0-navnet er `GetTask`, med oppgaven i `params.id`. Resultatet er selve oppgaven, uten en `task` innpakning: tilstanden er i `status.state` (`"TASK_STATE_COMPLETED"`), teksten til en fullført oppgave er i `artifacts` og i `status.message`, og en mislykket oppgave sier hvorfor i `status.message`.

### `tasks/cancel` — Avbryt en oppgave

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{"jsonrpc":"2.0","id":"3","method":"tasks/cancel","params":{"taskId":"TASK_UUID"}}'
```

A2A 1.0-navnet er `CancelTask`. Den returnerer oppgaven slik `GetTask` gjør, med tilstanden `"TASK_STATE_CANCELED"`.

---

## Tilgjengelige ferdigheter

OmniRoute avslører 6 A2A ferdigheter kablet i `src/lib/a2a/taskExecution.ts::A2A_SKILL_HANDLERS`. Hver ferdighetsmodul lever i `src/lib/a2a/skills/`.

| Ferdighet          | ID                   | Beskrivelse                                                                                                                                             | Tagger                           | Eksempler                                        |
| :----------------- | :------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------ | :------------------------------- | :----------------------------------------------- |
| Smart ruting       | `smart-routing`      | Ruter en ledetekst gjennom den optimale provider/combo ved hjelp av OmniRoute kombinasjonsmotor + scoring                                               | ruting, tilbydere                | "Rut denne forespørselen via den beste modellen" |
| Kvotestyring       | `quota-management`   | Rapporterer kvotestatus per leverandør, hjelper innringere å bestemme når de skal throttle/switch                                                       | kvote, tilbydere                 | "Sjekk kvote for antropisk"                      |
| Provider Discovery | `provider-discovery` | Viser installerte tilbydere med muligheter, frittstående flagg, OAuth status                                                                            | tilbydere, oppdagelse            | "Hvilke leverandører er tilgjengelige?"          |
| Kostnadsanalyse    | `cost-analysis`      | Anslår kostnaden for en request/conversation gitt katalogen + nylig bruk                                                                                | kostnad, bruk                    | "Estimer kostnadene for denne samtalen"          |
| Helserapport       | `health-report`      | Aggregerer effektbryter, nedkjøling, låsetilstand per leverandør                                                                                        | helse, motstandskraft            | "Vis helsestatus for alle leverandører"          |
| Liste evner        | `list-capabilities`  | Returnerer hele 45-oppførings Agent Skills-katalogen (23 API + 21 CLI + 1 config) som en nedjusteringstabell med rå SKILL.md URLs for kontekstinjeksjon | katalog, oppdagelse, ferdigheter | "List opp alle OmniRoute-funksjoner"             |

> Agentkortet skal holdes på linje med den aktive 590-leverandørkatalogen; leverandørtellinger og free/no-auth metadata hentes fra kjøretidsregistret.

### `list-capabilities` Ferdighetsdetalj

`list-capabilities` ferdigheten er spesielt nyttig for eksterne agenter som trenger å oppdage hva OmniRoute avslører før de sender API-anrop. Den returnerer en strukturert markdown-tabellartefakt:

```
| ID | Name | Category | Area | Endpoints/Commands | Raw URL |
| --- | --- | --- | --- | --- | --- |
| omni-auth | Auth & Sessions | api | auth | POST /api/auth/login, ... | https://raw.githubusercontent.com/... |
...
```

Hver rad inkluderer `rawUrl` kolonnen slik at agenter umiddelbart kan hente hele SKILL.md. `metadata.totalSkills` feltet gjenspeiler katalogstørrelsen (45 i dag). Implementering: `src/lib/a2a/skills/listCapabilities.ts`. Se også [AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## REST API (hjelpemiddel)

JSON-RPC-endepunktet `/a2a` er det kanoniske A2A inngangspunktet. REST -endepunktene nedenfor gir ekstra tilgang for dashbord og eksternt verktøy:

| Endepunkt                    | Metode | Beskrivelse                                                       | Auth                                                                                            |
| :--------------------------- | :----- | :---------------------------------------------------------------- | :---------------------------------------------------------------------------------------------- |
| `/api/a2a/status`            | GET    | Serverstatus, registrerte ferdigheter                             | (offentlig)                                                                                     |
| `/api/a2a/tasks`             | GET    | List opp oppgaver med filtre                                      | ledelse eller API nøkkel (se nedenfor)                                                          |
| `/api/a2a/tasks/[id]`        | GET    | Få oppgave av ID                                                  | ledelse eller API nøkkel (se nedenfor)                                                          |
| `/api/a2a/tasks/[id]/cancel` | POST   | Avbryt kjørende oppgave                                           | ledelse eller API nøkkel (se nedenfor)                                                          |
| `/.well-known/agent.json`    | GET    | Agentkort (A2A discovery)                                         | (offentlig, bufret 3600-tallet)                                                                 |
| `/api/a2a/tasks`             | POST   | Inngående delegering til OmniConductor flåten (Conductor PRD RF5) | samme som `GET`, pluss `OMNIROUTE_API_KEY` hvis satt mens `REQUIRE_API_KEY` er av; `a2aEnabled` |

Hvem som kommer gjennom til `/api/a2a/tasks*` rutene avhenger av påloggings- og API-nøkkelinnstillingene:

- `requireLogin=true` (standard): mellomvaren tillater kun administrasjonslegitimasjon (dashbordøkt, `manage` -scope API nøkkel, `oma_` -tilgangstoken) og `OMNIROUTE_API_KEY`. En vanlig inferensnøkkel får `403`. I `Authorization` overskriften tar mellomvaren kun `OMNIROUTE_API_KEY` som `Bearer <key>`; en bare nøkkel eller en tabulator etter `Bearer` får `401`.
- `requireLogin=false`, eller loopback-vinduet før ombordstigning: med `REQUIRE_API_KEY=true` aksepteres enhver gyldig OmniRoute API nøkkel eller administrasjonslegitimasjon og anonyme oppringere får `401`; med `REQUIRE_API_KEY` utenfor er rutene åpne.
- `POST /api/a2a/tasks` krever i tillegg `OMNIROUTE_API_KEY` i `Authorization` overskriften når den variabelen er satt og `REQUIRE_API_KEY` er av. Andre overskrifter, som `x-api-key`, teller ikke der. Med pålogging av eller før ombordstigning passerer nøkkelen med eller uten `Bearer` -prefiks; med pålogging er det bare `Bearer <key>` som kommer forbi mellomvaren.

Der det kreves legitimasjon, fungerer et `read` -scope `oma_` token bare for `GET`.

**Inbound Conductor delegation (`POST /api/a2a/tasks`):** eksterne A2A agenter delegerer kodearbeid til OmniConductor flåten gjennom OmniRoute. Brødtekst: kun `{ skill: "conductor" | "conductor-cli-<profile>", messages: [{role, content}], metadata: { conductor: { repo: { url, base_ref? }, mode?, cli?, model? } } }` — Konduktørflåteferdigheter (de som er annonsert på agentkortet) er delegerbare; `metadata.conductor.repo.url` er påkrevd (flåten fungerer på git-repos). Ruten oversettes til hubens `POST /v1/tasks` ved å bruke `CONDUCTOR_ORCHESTRATOR_TOKEN` på serversiden (fallback `CONDUCTOR_HUB_TOKEN`) og returnerer `201 { conductor_task_id, state: "submitted" }`; oppgavetilstander flyter tilbake gjennom SSE→A2A speilet (RF1) og er synlige via `GET /api/a2a/tasks?skill=conductor`.

---

## Legge til en ny ferdighet

1. **Lag ferdighetsfil:** `src/lib/a2a/skills/<your-skill>.ts`

   Eksporter en asynkronfunksjon `(task: A2ATask, caller?: A2ACallerContext) => Promise<{ artifacts, metadata }>`. Følg formen til eksisterende ferdigheter som `smartRouting.ts`. Hvis ferdigheten kaller tilbake til OmniRoute over HTTP, bygg overskriftene med `buildSelfLoopHeaders(caller)` fra `src/lib/a2a/selfLoopAuth.ts` slik at samtalen kjører med A2A anroperens nøkkel, ikke `OMNIROUTE_API_KEY`, og send `redirect: "error"` til `fetch` slik at en omdirigering aldri får nøkkelen. Hjelperen bygger kun overskrifter; hver ferdighet setter selve omdirigeringspolicyen. Den kaster `UnsafeSelfLoopTargetError` i stedet for å legge ved en nøkkel når den løste basen URL er vanlig http utenfor det private nettverket (loopback, en beholder eller tjenestenavn, og private adresser er fine) eller har legitimasjon, så en ferdighet som svelger avviste anrop må kaste den feilen på nytt.

2. **Registerbehandler:** i `src/lib/a2a/taskExecution.ts`, legg til en oppføring i `A2A_SKILL_HANDLERS`:

   ```typescript
   export const A2A_SKILL_HANDLERS = {
     // ...existing skills
     "your-skill": async (task, caller) => {
       const skillModule = await import("./skills/yourSkill");
       return skillModule.executeYourSkill(task, caller);
     },
   };
   ```

3. **Vis i agentkort:** i `src/lib/a2a/agentCardMetadata.ts` (delt av `/.well-known/agent.json` og `/.well-known/agent-card.json`), legg til `skills` matrisen:

   ```json
   {
     "id": "your-skill",
     "name": "Your Skill",
     "description": "Brief, intent-focused description",
     "tags": ["routing", "quota"],
     "examples": ["Sample natural-language invocation"]
   }
   ```

4. **Skriv tester:** `tests/unit/a2a-<your-skill>.test.ts`. Dekk happy path + feilbane.

5. **Dokument** den nye ferdigheten i denne filens `Available Skills` tabell.

---

## TTL for oppgaver

Oppgaver utløper etter `ttlMinutes` (standardverdi 5 min) – konfigurert i `A2ATaskManager`-konstruktøren i `src/lib/a2a/taskManager.ts:82`. For å tilpasse dette kan du forke instansieringen av `A2ATaskManager` og sende inn en annen verdi (f.eks. `new A2ATaskManager(15)` for 15 minutters TTL). Et bakgrunnsintervall fjerner utløpte oppgaver hvert 60. sekund.

---

## Oppgavens livssyklus

```
innsendt → pågår → fullført
                 → mislyktes
                 → avbrutt
```

- Oppgaver utløper som standard etter 5 minutter (se [TTL for oppgaver](#task-ttl))
- Sluttilstander: `completed`, `failed`, `cancelled`
- Hendelsesloggen registrerer hver tilstandsovergang

---

## Feilkoder

| Kode   | Betydning                             |
| :----- | :------------------------------------ |
| -32700 | Tolkningsfeil (ugyldig JSON)          |
| -32600 | Ugyldig forespørsel / Ikke autorisert |
| -32601 | Metode eller ferdighet ikke funnet    |
| -32602 | Ugyldige parametere                   |
| -32603 | Intern feil                           |
| -32000 | A2A-endepunktet er deaktivert         |

---

## Eksempler på integrering

### Python (forespørsler)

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

### TypeScript (hente)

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

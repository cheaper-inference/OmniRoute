# OmniRoute A2A Server Documentation (Italiano)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/A2A-SERVER.md) · 🇪🇹 [am](../../../am/docs/frameworks/A2A-SERVER.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/A2A-SERVER.md) · 🇦🇿 [az](../../../az/docs/frameworks/A2A-SERVER.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/A2A-SERVER.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/A2A-SERVER.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/A2A-SERVER.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/A2A-SERVER.md) · 🇩🇰 [da](../../../da/docs/frameworks/A2A-SERVER.md) · 🇩🇪 [de](../../../de/docs/frameworks/A2A-SERVER.md) · 🇬🇷 [el](../../../el/docs/frameworks/A2A-SERVER.md) · 🇪🇸 [es](../../../es/docs/frameworks/A2A-SERVER.md) · 🇪🇪 [et](../../../et/docs/frameworks/A2A-SERVER.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/A2A-SERVER.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/A2A-SERVER.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/A2A-SERVER.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/A2A-SERVER.md) · 🇮🇱 [he](../../../he/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/A2A-SERVER.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/A2A-SERVER.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/A2A-SERVER.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/A2A-SERVER.md) · 🇮🇩 [id](../../../id/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/A2A-SERVER.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/A2A-SERVER.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/A2A-SERVER.md) · 🇰🇭 [km](../../../km/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/A2A-SERVER.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/A2A-SERVER.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/A2A-SERVER.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/A2A-SERVER.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/A2A-SERVER.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/A2A-SERVER.md) · 🇲🇲 [my](../../../my/docs/frameworks/A2A-SERVER.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/A2A-SERVER.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/A2A-SERVER.md) · 🇳🇴 [no](../../../no/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [or](../../../or/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/A2A-SERVER.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/A2A-SERVER.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/A2A-SERVER.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/A2A-SERVER.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/A2A-SERVER.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/A2A-SERVER.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/A2A-SERVER.md) · 🇱🇰 [si](../../../si/docs/frameworks/A2A-SERVER.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/A2A-SERVER.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/A2A-SERVER.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/A2A-SERVER.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/A2A-SERVER.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [te](../../../te/docs/frameworks/A2A-SERVER.md) · 🇹🇭 [th](../../../th/docs/frameworks/A2A-SERVER.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/A2A-SERVER.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/A2A-SERVER.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/A2A-SERVER.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/A2A-SERVER.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/A2A-SERVER.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/A2A-SERVER.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/A2A-SERVER.md)

---

> Protocollo Agent-to-Agent v0.3 — OmniRoute come agente di routing intelligente

L'interfaccia A2A presenta due modalità:

- **JSON-RPC 2.0** su `POST /a2a` (punto di ingresso canonico, definito in `src/app/a2a/route.ts`).
- **REST** sotto `/api/a2a/*` per dashboard e strumenti (stato, elenco delle attività, annullamento).

Le attività sono monitorate da `A2ATaskManager` (`src/lib/a2a/taskManager.ts`, TTL predefinito di 5 minuti). Le skill vengono inoltrate tramite `A2A_SKILL_HANDLERS` in `src/lib/a2a/taskExecution.ts`.

## Individuazione dell'agente

```bash
curl http://localhost:20128/.well-known/agent.json
```

Restituisce la Agent Card che descrive le funzionalità, le skill e i requisiti di autenticazione di OmniRoute.

Il campo `version` della Agent Card viene ricavato da `process.env.npm_package_version` (vedere `src/app/.well-known/agent.json/route.ts:13`), quindi rimane sincronizzato automaticamente con `package.json` a ogni release.

---

## Autenticazione

Tutte le richieste a `/a2a` richiedono una chiave API tramite l'header `Authorization`:

```
Authorization: Bearer YOUR_OMNIROUTE_API_KEY
```

Se sul server non è configurata alcuna chiave API, l'autenticazione viene ignorata.

## Abilitazione

A2A è controllato dall'interruttore **Endpoint → A2A** ed è disabilitato per impostazione predefinita. Quando è disabilitato,
`GET /api/a2a/status` restituisce `status: "disabled"` e `online: false`; le chiamate JSON-RPC a
`POST /a2a` restituiscono HTTP 503 con il codice di errore JSON-RPC `-32000`.

---

## Metodi JSON-RPC 2.0

### `message/send` — Esecuzione sincrona

Invia un messaggio a una competenza e attende la risposta completa.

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

Per `smart-routing`, `metadata.combo` è un override esplicito di `metadata.model` per la richiesta del gateway; viene inviato come il `model` reale, non come un campo `x-combo` JSON ignorato. Si applicano ancora la normale chiave API del gateway e l'autorizzazione per destinazione. Una combinazione non valida o vuota viene rifiutata.

Il risultato espone `requested_combo` (intento del chiamante), `dispatched_model` (la richiesta effettiva del gateway), `response_model` (risposta del gateway) e `confirmed_combo`. L'ultimo campo è `null` a meno che il gateway non identifichi esplicitamente una combo. I log delle decisioni A2A attribuiscono l'esecuzione solo a una combinazione confermata, mantenendo una richiesta non confermata come `requestedCombo`.

**Risposta:**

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

#### Modalità non bloccante — `configuration.returnImmediately`

`message/send` attende l'abilità per impostazione predefinita. Con `configuration.returnImmediately: true` (A2A 1.0 `SendMessageConfiguration`; è accettato anche il nome proto `return_immediately` ), la risposta arriva non appena l'attività viene creata, mentre la competenza continua a essere eseguita. Seguire l'attività con `tasks/get` fino a quando il suo stato è `completed` (gli artefatti sono sull'attività), `failed` (un'abilità che fallisce lascia un artefatto `error` che trasporta il messaggio; un'attività che sopravvive al suo TTL ha un array `artifacts` vuoto e la sua ultima voce `events` trasporta il messaggio, `Task expired` o `TTL expired`) o `cancelled`. Il risultato della competenza `metadata` (per `smart-routing`: spiegazione del routing, busta di costo, verdetto politico) non viene memorizzato nell'attività: `tasks/get` restituisce gli artefatti e solo la risposta di blocco o il flusso trasporta tali metadati.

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

**Risposta:**

```json
{
  "jsonrpc": "2.0",
  "id": "1",
  "result": { "task": { "id": "uuid", "state": "working" } }
}
```

Chiamato `SendMessage`, la stessa richiesta risponde `{ "task": { "id": "uuid", "status": { "state": "TASK_STATE_WORKING" } } }`. Un client A2A 1.0 segue quindi l'attività con `GetTask` e la interrompe con `CancelTask`.

Un'attività dura 5 minuti: quella ancora in esecuzione quando scade la sua TTL è contrassegnata `failed`. La skill `smart-routing` limita anche la sua chiamata upstream, 30 s per impostazione predefinita; imposta `OMNIROUTE_A2A_SMART_ROUTING_TIMEOUT_MS` per richieste più lunghe.

### `message/stream` — SSE Streaming

Uguale `message/send` ma restituisce eventi inviati dal server per lo streaming in tempo reale.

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

**Eventi SSE :**

```
data: {"jsonrpc":"2.0","method":"message/stream","params":{"task":{"id":"...","state":"working"},"chunk":{"type":"text","content":"..."}}}

: heartbeat 2026-03-03T17:00:00Z

data: {"jsonrpc":"2.0","method":"message/stream","params":{"task":{"id":"...","state":"completed"},"metadata":{...}}}
```

### `tasks/get` — Interrogare lo stato dell'attività

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{"jsonrpc":"2.0","id":"2","method":"tasks/get","params":{"taskId":"TASK_UUID"}}'
```

Il nome A2A 1.0 è `GetTask`, con l'attività in `params.id`. Il risultato è l'attività stessa, senza wrapper `task` : lo stato è in `status.state` (`"TASK_STATE_COMPLETED"`), il testo di un'attività completata è in `artifacts` e in `status.message` e un'attività fallita indica il motivo in `status.message`.

### `tasks/cancel` — Annulla un'attività

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{"jsonrpc":"2.0","id":"3","method":"tasks/cancel","params":{"taskId":"TASK_UUID"}}'
```

Il nome A2A 1.0 è `CancelTask`. Restituisce l'attività come fa `GetTask`, con lo stato `"TASK_STATE_CANCELED"`.

---

## Competenze disponibili

OmniRoute espone 6 abilità A2A cablate in `src/lib/a2a/taskExecution.ts::A2A_SKILL_HANDLERS`. Ogni modulo di abilità risiede in `src/lib/a2a/skills/`.

| Abilità                 | ID                   | Descrizione                                                                                                                                                                                         | Tag                            | Esempi                                                   |
| :---------------------- | :------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :----------------------------- | :------------------------------------------------------- |
| Itinerario intelligente | `smart-routing`      | Instrada un prompt attraverso lo provider/combo ottimale utilizzando il punteggio + del motore combinato di OmniRoute                                                                               | instradamento, fornitori       | "Indirizza questa richiesta tramite il modello migliore" |
| Gestione delle quote    | `quota-management`   | Riporta lo stato della quota per fornitore e aiuta i chiamanti a decidere quando throttle/switch                                                                                                    | quota, fornitori               | "Verifica quota antropica"                               |
| Scoperta del fornitore  | `provider-discovery` | Elenca i provider installati con funzionalità, flag di livello gratuito e stato OAuth                                                                                                               | fornitori, scoperta            | "Quali fornitori sono disponibili?"                      |
| Analisi dei costi       | `cost-analysis`      | Stima del costo di uno request/conversation dato l'utilizzo recente del catalogo +                                                                                                                  | costo, utilizzo                | "Costo stimato per questa conversazione"                 |
| Rapporto sulla salute   | `health-report`      | Aggrega interruttore automatico, raffreddamento e stato di blocco per fornitore                                                                                                                     | salute, resilienza             | "Mostra lo stato di salute di tutti i fornitori"         |
| Elenco funzionalità     | `list-capabilities`  | Restituisce il catalogo completo delle competenze dell'agente a 45 voci (23 API + 21 CLI + 1 configurazione) come tabella di ribasso con SKILL.md URLs non elaborato per l'inserimento del contesto | catalogo, scoperta, competenze | "Elenca tutte le funzionalità OmniRoute "                |

> La Carta Agente deve essere mantenuta allineata al catalogo live del fornitore 590; i conteggi dei provider e i metadati free/no-auth provengono dal registro di runtime.

### `list-capabilities` Dettaglio abilità

La skill `list-capabilities` è particolarmente utile per gli agenti esterni che hanno bisogno di scoprire cosa espone OmniRoute prima di inviare chiamate API. Restituisce un artefatto della tabella di markdown strutturata:

```
| ID | Name | Category | Area | Endpoints/Commands | Raw URL |
| --- | --- | --- | --- | --- | --- |
| omni-auth | Auth & Sessions | api | auth | POST /api/auth/login, ... | https://raw.githubusercontent.com/... |
...
```

Ogni riga include la colonna `rawUrl` in modo che gli agenti possano recuperare immediatamente l'intero SKILL.md. Il campo `metadata.totalSkills` rispecchia la dimensione del catalogo (45 oggi). Attuazione: `src/lib/a2a/skills/listCapabilities.ts`. Vedi anche [AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## REST API (ausiliario)

L'endpoint JSON-RPC `/a2a` è il punto di ingresso A2A canonico. Gli endpoint REST seguenti forniscono accesso ausiliario per dashboard e strumenti esterni:

| Punto finale                 | Metodo | Descrizione                                                      | Aut                                                                                                   |
| :--------------------------- | :----- | :--------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------- |
| `/api/a2a/status`            | GET    | Stato del server, competenze registrate                          | (pubblico)                                                                                            |
| `/api/a2a/tasks`             | GET    | Elenca le attività con i filtri                                  | gestione o chiave API (vedi sotto)                                                                    |
| `/api/a2a/tasks/[id]`        | GET    | Ottieni l'attività da ID                                         | gestione o chiave API (vedi sotto)                                                                    |
| `/api/a2a/tasks/[id]/cancel` | POST   | Annulla l'attività in esecuzione                                 | gestione o chiave API (vedi sotto)                                                                    |
| `/.well-known/agent.json`    | GET    | Carta Agente (scoperta A2A )                                     | (3600 pubblici, memorizzati nella cache)                                                              |
| `/api/a2a/tasks`             | POST   | Delega in entrata alla flotta OmniConductor (Conduttore PRD RF5) | come `GET`, più `OMNIROUTE_API_KEY` se impostato mentre `REQUIRE_API_KEY` è disattivato; `a2aEnabled` |

Chi accede ai percorsi `/api/a2a/tasks*` dipende dalle impostazioni di accesso e della chiave API:

- `requireLogin=true` (default): il middleware ammette solo credenziali di gestione (sessione dashboard, `manage` -scope API key, `oma_` access token) e `OMNIROUTE_API_KEY`. Una chiave di inferenza semplice ottiene `403`. Nell'intestazione `Authorization` il middleware accetta solo `OMNIROUTE_API_KEY` come `Bearer <key>`; una chiave nuda o una scheda dopo che `Bearer` ottiene `401`.
- `requireLogin=false` o la finestra di loopback prima dell'onboarding: con `REQUIRE_API_KEY=true` viene accettata qualsiasi chiave OmniRoute API o credenziale di gestione valida e i chiamanti anonimi ottengono `401`; con `REQUIRE_API_KEY` disattivato le tratte sono aperte.
- `POST /api/a2a/tasks` richiede inoltre `OMNIROUTE_API_KEY` nell'intestazione `Authorization` quando la variabile è impostata e `REQUIRE_API_KEY` è disattivato. Altre intestazioni, come `x-api-key`, non contano qui. Con il login disattivato o prima dell'onboarding la chiave passa con o senza prefisso `Bearer` ; con l'accesso attivo, solo `Bearer <key>` supera il middleware.

Laddove è richiesta una credenziale, un token `read` -scope `oma_` funziona solo per `GET`.

**Delega del conduttore in entrata (`POST /api/a2a/tasks`):** gli agenti A2A esterni delegano il lavoro di codifica alla flotta OmniConductor tramite OmniRoute. Corpo: `{ skill: "conductor" | "conductor-cli-<profile>", messages: [{role, content}], metadata: { conductor: { repo: { url, base_ref? }, mode?, cli?, model? } } }` — sono delegabili solo le competenze della flotta del Conduttore (quelle annunciate sulla Carta Agente); è richiesto `metadata.conductor.repo.url` (la flotta funziona su repository git). Il percorso si traduce nello `POST /v1/tasks` dell'hub utilizzando `CONDUCTOR_ORCHESTRATOR_TOKEN` lato server (fallback `CONDUCTOR_HUB_TOKEN`) e restituisce `201 { conductor_task_id, state: "submitted" }`; gli stati dei task rifluiscono attraverso lo specchio SSE→A2A (RF1) e sono visibili tramite `GET /api/a2a/tasks?skill=conductor`.

---

## Aggiunta di una nuova abilità

1. **Crea file di abilità:** `src/lib/a2a/skills/<your-skill>.ts`

   Esporta una funzione asincrona `(task: A2ATask, caller?: A2ACallerContext) => Promise<{ artifacts, metadata }>`. Segui la forma delle competenze esistenti come `smartRouting.ts`. Se la competenza richiama OmniRoute su HTTP, crea le intestazioni con `buildSelfLoopHeaders(caller)` da `src/lib/a2a/selfLoopAuth.ts` in modo che la chiamata venga eseguita con la chiave A2A del chiamante, non `OMNIROUTE_API_KEY`, e passa `redirect: "error"` a `fetch` in modo che un reindirizzamento non ottenga mai la chiave. L'helper crea solo intestazioni; ciascuna abilità imposta la politica di reindirizzamento stessa. Genera `UnsafeSelfLoopTargetError` anziché allegare una chiave quando URL di base risolto è un semplice http all'esterno della rete privata (loopback, un nome di contenitore o servizio e indirizzi privati vanno bene) o contiene credenziali, quindi un'abilità che ingoia le chiamate rifiutate deve rilanciare quell'errore.

2. **Gestore del registro:** in `src/lib/a2a/taskExecution.ts`, aggiungi una voce a `A2A_SKILL_HANDLERS`:

   ```typescript
   export const A2A_SKILL_HANDLERS = {
     // ...existing skills
     "your-skill": async (task, caller) => {
       const skillModule = await import("./skills/yourSkill");
       return skillModule.executeYourSkill(task, caller);
     },
   };
   ```

3. **Esporre nella scheda agente:** in `src/lib/a2a/agentCardMetadata.ts` (condiviso da `/.well-known/agent.json` e `/.well-known/agent-card.json`), aggiungi all'array `skills` :

   ```json
   {
     "id": "your-skill",
     "name": "Your Skill",
     "description": "Brief, intent-focused description",
     "tags": ["routing", "quota"],
     "examples": ["Sample natural-language invocation"]
   }
   ```

4. **Scrivi i test:** `tests/unit/a2a-<your-skill>.test.ts`. Coprire il percorso felice del percorso di errore +.

5. **Documento** la nuova abilità nella tabella `Available Skills` di questo file.

---

## TTL delle attività

Le attività scadono dopo `ttlMinutes` (valore predefinito: 5 min), configurato nel costruttore di `A2ATaskManager` in `src/lib/a2a/taskManager.ts:82`. Per personalizzarlo, crea un fork dell'istanza di `A2ATaskManager` e passa un valore diverso (ad esempio, `new A2ATaskManager(15)` per un TTL di 15 minuti). Un intervallo in background rimuove le attività scadute ogni 60 secondi.

---

## Ciclo di vita delle attività

```
submitted → working → completed
                    → failed
                    → cancelled
```

- Per impostazione predefinita, le attività scadono dopo 5 minuti (vedi [TTL delle attività](#task-ttl))
- Stati terminali: `completed`, `failed`, `cancelled`
- Il registro degli eventi tiene traccia di ogni transizione di stato

---

## Codici di errore

| Codice | Significato                            |
| :----- | :------------------------------------- |
| -32700 | Errore di analisi (JSON non valido)    |
| -32600 | Richiesta non valida / Non autorizzato |
| -32601 | Metodo o skill non trovato             |
| -32602 | Parametri non validi                   |
| -32603 | Errore interno                         |
| -32000 | L'endpoint A2A è disabilitato          |

---

## Esempi di integrazione

### Python (richieste)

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

### TypeScript (recuperare)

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

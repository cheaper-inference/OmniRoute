# OmniRoute A2A Server Documentation (Español)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/A2A-SERVER.md) · 🇪🇹 [am](../../../am/docs/frameworks/A2A-SERVER.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/A2A-SERVER.md) · 🇦🇿 [az](../../../az/docs/frameworks/A2A-SERVER.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/A2A-SERVER.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/A2A-SERVER.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/A2A-SERVER.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/A2A-SERVER.md) · 🇩🇰 [da](../../../da/docs/frameworks/A2A-SERVER.md) · 🇩🇪 [de](../../../de/docs/frameworks/A2A-SERVER.md) · 🇬🇷 [el](../../../el/docs/frameworks/A2A-SERVER.md) · 🇪🇪 [et](../../../et/docs/frameworks/A2A-SERVER.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/A2A-SERVER.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/A2A-SERVER.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/A2A-SERVER.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/A2A-SERVER.md) · 🇮🇱 [he](../../../he/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/A2A-SERVER.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/A2A-SERVER.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/A2A-SERVER.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/A2A-SERVER.md) · 🇮🇩 [id](../../../id/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/A2A-SERVER.md) · 🇮🇹 [it](../../../it/docs/frameworks/A2A-SERVER.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/A2A-SERVER.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/A2A-SERVER.md) · 🇰🇭 [km](../../../km/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/A2A-SERVER.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/A2A-SERVER.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/A2A-SERVER.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/A2A-SERVER.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/A2A-SERVER.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/A2A-SERVER.md) · 🇲🇲 [my](../../../my/docs/frameworks/A2A-SERVER.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/A2A-SERVER.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/A2A-SERVER.md) · 🇳🇴 [no](../../../no/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [or](../../../or/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/A2A-SERVER.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/A2A-SERVER.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/A2A-SERVER.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/A2A-SERVER.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/A2A-SERVER.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/A2A-SERVER.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/A2A-SERVER.md) · 🇱🇰 [si](../../../si/docs/frameworks/A2A-SERVER.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/A2A-SERVER.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/A2A-SERVER.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/A2A-SERVER.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/A2A-SERVER.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/A2A-SERVER.md) · 🇮🇳 [te](../../../te/docs/frameworks/A2A-SERVER.md) · 🇹🇭 [th](../../../th/docs/frameworks/A2A-SERVER.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/A2A-SERVER.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/A2A-SERVER.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/A2A-SERVER.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/A2A-SERVER.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/A2A-SERVER.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/A2A-SERVER.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/A2A-SERVER.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/A2A-SERVER.md)

---

> Agent-to-Agent Protocol v0.3 — OmniRoute como agente de enrutamiento inteligente

La superficie A2A tiene dos interfaces:

- **JSON-RPC 2.0** en `POST /a2a` (punto de entrada canónico, definido en `src/app/a2a/route.ts`).
- **REST** bajo `/api/a2a/*` para paneles y herramientas (estado, lista de tareas, cancelación).

Las tareas son gestionadas por `A2ATaskManager` (`src/lib/a2a/taskManager.ts`, TTL predeterminado de 5 minutos). Las habilidades se despachan mediante `A2A_SKILL_HANDLERS` en `src/lib/a2a/taskExecution.ts`.

## Descubrimiento del agente

```bash
curl http://localhost:20128/.well-known/agent.json
```

Devuelve la tarjeta del agente que describe las capacidades, habilidades y requisitos de autenticación de OmniRoute.

El campo `version` de la tarjeta del agente se obtiene de `process.env.npm_package_version` (consulte `src/app/.well-known/agent.json/route.ts:13`), por lo que se mantiene sincronizado automáticamente con `package.json` en cada versión.

---

## Autenticación

Todas las solicitudes a `/a2a` requieren una clave de API mediante el encabezado `Authorization`:

```
Authorization: Bearer YOUR_OMNIROUTE_API_KEY
```

Si no hay ninguna clave de API configurada en el servidor, se omite la autenticación.

## Habilitación

A2A se controla mediante el interruptor **Endpoints → A2A** y está deshabilitado de forma predeterminada. Cuando está deshabilitado,
`GET /api/a2a/status` informa de `status: "disabled"` y `online: false`; las llamadas JSON-RPC a
`POST /a2a` devuelven HTTP 503 con el código de error JSON-RPC `-32000`.

---

## Métodos JSON-RPC 2.0

### Ejecución sincrónica de `message/send` —

Envía un mensaje a una habilidad y espera la respuesta completa.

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

Para `smart-routing`, `metadata.combo` es una anulación explícita de `metadata.model` para la solicitud de puerta de enlace; se envía como el `model` real, no como un campo `x-combo` JSON ignorado. La clave API normal de la puerta de enlace y la autorización por objetivo aún se aplican. Se rechaza un combo no válido o vacío.

El resultado expone `requested_combo` (intención de la persona que llama), `dispatched_model` (la solicitud de puerta de enlace real), `response_model` (respuesta de puerta de enlace) y `confirmed_combo`. El último campo es `null` a menos que la puerta de enlace identifique explícitamente un combo. La decisión A2A registra la ejecución de atributos solo en un combo confirmado y conserva una solicitud no confirmada como `requestedCombo`.

**Respuesta:**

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

#### Modo sin bloqueo — `configuration.returnImmediately`

`message/send` espera la habilidad de forma predeterminada. Con `configuration.returnImmediately: true` (A2A 1.0 `SendMessageConfiguration`; el nombre del proto `return_immediately` también se acepta), la respuesta regresa tan pronto como se crea la tarea, mientras la habilidad continúa ejecutándose. Siga la tarea con `tasks/get` hasta que su estado sea `completed` (los artefactos están en la tarea), `failed` (una habilidad que falla deja un artefacto `error` llevando el mensaje; una tarea que sobrevive a su TTL tiene una matriz `artifacts` vacía y su última entrada `events` lleva el mensaje, `Task expired` o `TTL expired`) o `cancelled`. El resultado de la habilidad `metadata` (para `smart-routing`: explicación de enrutamiento, sobre de costos, veredicto de política) no se almacena en la tarea: `tasks/get` devuelve los artefactos y solo la respuesta de bloqueo o la secuencia transporta esos metadatos.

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

**Respuesta:**

```json
{
  "jsonrpc": "2.0",
  "id": "1",
  "result": { "task": { "id": "uuid", "state": "working" } }
}
```

Llamada `SendMessage`, la misma solicitud responde `{ "task": { "id": "uuid", "status": { "state": "TASK_STATE_WORKING" } } }`. Luego, un cliente A2A 1.0 sigue la tarea con `GetTask` y la detiene con `CancelTask`.

Una tarea dura 5 minutos: una que aún se está ejecutando cuando su TTL expira está marcada como `failed`. La habilidad `smart-routing` también limita su llamada ascendente, 30 s de forma predeterminada; configure `OMNIROUTE_A2A_SMART_ROUTING_TIMEOUT_MS` para solicitudes más largas.

### `message/stream` — SSE Streaming

Igual que `message/send` pero devuelve eventos enviados por el servidor para transmisión en tiempo real.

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

**Eventos SSE :**

```
data: {"jsonrpc":"2.0","method":"message/stream","params":{"task":{"id":"...","state":"working"},"chunk":{"type":"text","content":"..."}}}

: heartbeat 2026-03-03T17:00:00Z

data: {"jsonrpc":"2.0","method":"message/stream","params":{"task":{"id":"...","state":"completed"},"metadata":{...}}}
```

### `tasks/get` — Consultar estado de tarea

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{"jsonrpc":"2.0","id":"2","method":"tasks/get","params":{"taskId":"TASK_UUID"}}'
```

El nombre A2A 1.0 es `GetTask`, con la tarea en `params.id`. Su resultado es la tarea en sí, sin un contenedor `task` : el estado está en `status.state` (`"TASK_STATE_COMPLETED"`), el texto de una tarea completada está en `artifacts` y en `status.message`, y una tarea fallida dice por qué en `status.message`.

### `tasks/cancel` — Cancelar una tarea

```bash
curl -X POST http://localhost:20128/a2a \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{"jsonrpc":"2.0","id":"3","method":"tasks/cancel","params":{"taskId":"TASK_UUID"}}'
```

El nombre A2A 1.0 es `CancelTask`. Devuelve la tarea como lo hace `GetTask`, con el estado `"TASK_STATE_CANCELED"`.

---

## Habilidades disponibles

OmniRoute expone 6 habilidades A2A conectadas en `src/lib/a2a/taskExecution.ts::A2A_SKILL_HANDLERS`. Cada módulo de habilidad reside en `src/lib/a2a/skills/`.

| Habilidad                     | ID                   | Descripción                                                                                                                                                                             | Etiquetas                             | Ejemplos                                           |
| :---------------------------- | :------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------ | :------------------------------------------------- |
| Enrutamiento inteligente      | `smart-routing`      | Enruta un mensaje a través del provider/combo óptimo utilizando la puntuación + del motor combinado de OmniRoute                                                                        | enrutamiento, proveedores             | "Enrutar este mensaje a través del mejor modelo"   |
| Gestión de cuotas             | `quota-management`   | Informa el estado de la cuota por proveedor y ayuda a las personas que llaman a decidir cuándo hacer throttle/switch                                                                    | cuota, proveedores                    | "Consultar cuota para antrópicos"                  |
| Descubrimiento de proveedores | `provider-discovery` | Enumera los proveedores instalados con capacidades, indicadores de nivel gratuito y estado OAuth                                                                                        | proveedores, descubrimiento           | "¿Qué proveedores están disponibles?"              |
| Análisis de costos            | `cost-analysis`      | Estima el costo de un request/conversation dado el uso reciente del catálogo +                                                                                                          | costo, uso                            | "Estimar el costo de esta conversación"            |
| Informe de salud              | `health-report`      | Agrega disyuntor, enfriamiento y estado de bloqueo por proveedor                                                                                                                        | salud, resiliencia                    | "Mostrar estado de salud de todos los proveedores" |
| Capacidades de lista          | `list-capabilities`  | Devuelve el catálogo completo de habilidades del agente de 45 entradas (23 API + 21 CLI + 1 config) como una tabla de rebajas con SKILL.md URLs sin formato para inyección de contexto. | catálogo, descubrimiento, habilidades | "Enumere todas las capacidades OmniRoute "         |

> La Tarjeta de Agente debe mantenerse alineada con el catálogo de proveedores 590 en vivo; Los recuentos de proveedores y los metadatos free/no-auth se obtienen del registro de tiempo de ejecución.

### Detalle de habilidad `list-capabilities`

La habilidad `list-capabilities` es particularmente útil para agentes externos que necesitan descubrir qué expone OmniRoute antes de enviar llamadas API. Devuelve un artefacto de tabla de rebajas estructurada:

```
| ID | Name | Category | Area | Endpoints/Commands | Raw URL |
| --- | --- | --- | --- | --- | --- |
| omni-auth | Auth & Sessions | api | auth | POST /api/auth/login, ... | https://raw.githubusercontent.com/... |
...
```

Cada fila incluye la columna `rawUrl` para que los agentes puedan recuperar inmediatamente el SKILL.md completo. El campo `metadata.totalSkills` refleja el tamaño del catálogo (45 en la actualidad). Implementación: `src/lib/a2a/skills/listCapabilities.ts`. Véase también [AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## REST API (auxiliar)

El punto final JSON-RPC `/a2a` es el punto de entrada canónico A2A. Los puntos finales REST a continuación brindan acceso auxiliar para paneles y herramientas externas:

| Punto final                  | Método | Descripción                                                        | autenticación                                                                                                      |
| :--------------------------- | :----- | :----------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------- |
| `/api/a2a/status`            | GET    | Estado del servidor, habilidades registradas                       | (público)                                                                                                          |
| `/api/a2a/tasks`             | GET    | Listar tareas con filtros                                          | clave de gestión o API (ver más abajo)                                                                             |
| `/api/a2a/tasks/[id]`        | GET    | Obtener tarea por ID                                               | clave de gestión o API (ver más abajo)                                                                             |
| `/api/a2a/tasks/[id]/cancel` | POST   | Cancelar tarea en ejecución                                        | clave de gestión o API (ver más abajo)                                                                             |
| `/.well-known/agent.json`    | GET    | Tarjeta de agente (A2A descubrimiento)                             | (público, en caché 3600)                                                                                           |
| `/api/a2a/tasks`             | POST   | Delegación de entrada a la flota OmniConductor (Conductor PRD RF5) | igual que `GET`, más `OMNIROUTE_API_KEY` si se establece mientras `REQUIRE_API_KEY` está desactivado; `a2aEnabled` |

Quién accede a las rutas `/api/a2a/tasks*` depende de la configuración de inicio de sesión y clave API:

- `requireLogin=true` (predeterminado): el middleware solo admite credenciales de administración (sesión de panel, clave `manage` -scope API, token de acceso `oma_` ) y `OMNIROUTE_API_KEY`. Una clave de inferencia simple obtiene `403`. En el encabezado `Authorization` el middleware solo toma `OMNIROUTE_API_KEY` como `Bearer <key>`; una clave simple o una pestaña después de que `Bearer` obtenga `401`.
- `requireLogin=false`, o la ventana de bucle invertido antes de la incorporación: con `REQUIRE_API_KEY=true` se acepta cualquier clave OmniRoute API o credencial de administración válida y las personas que llaman anónimas obtienen `401`; con `REQUIRE_API_KEY` apagado las rutas están abiertas.
- `POST /api/a2a/tasks` además requiere `OMNIROUTE_API_KEY` en el encabezado `Authorization` cuando esa variable está configurada y `REQUIRE_API_KEY` está desactivado. Otros encabezados, como `x-api-key`, no cuentan allí. Con el inicio de sesión desactivado o antes de la incorporación, la clave pasa con o sin prefijo `Bearer` ; Al iniciar sesión, solo `Bearer <key>` supera el middleware.

Cuando se requiere una credencial, un token `read` -scope `oma_` solo funciona para `GET`.

**Delegación de Conductor Entrante (`POST /api/a2a/tasks`):** Los agentes externos A2A delegan el trabajo de codificación a la flota OmniConductor a través de OmniRoute. Cuerpo: `{ skill: "conductor" | "conductor-cli-<profile>", messages: [{role, content}], metadata: { conductor: { repo: { url, base_ref? }, mode?, cli?, model? } } }` — only Las habilidades de la flota de conductores (las anunciadas en la Tarjeta de Agente) son delegables; Se requiere `metadata.conductor.repo.url` (la flota funciona en repositorios de git). La ruta se traduce al `POST /v1/tasks` del concentrador utilizando el `CONDUCTOR_ORCHESTRATOR_TOKEN` del lado del servidor ( `CONDUCTOR_HUB_TOKEN` alternativo) y devuelve `201 { conductor_task_id, state: "submitted" }`; Los estados de las tareas fluyen de regreso a través del espejo SSE→A2A (RF1) y son visibles a través de `GET /api/a2a/tasks?skill=conductor`.

---

## Agregar una nueva habilidad

1. **Crear archivo de habilidad:** `src/lib/a2a/skills/<your-skill>.ts`

   Exportar una función asíncrona `(task: A2ATask, caller?: A2ACallerContext) => Promise<{ artifacts, metadata }>`. Siga la forma de habilidades existentes como `smartRouting.ts`. Si la habilidad vuelve a llamar a OmniRoute sobre HTTP, cree los encabezados con `buildSelfLoopHeaders(caller)` desde `src/lib/a2a/selfLoopAuth.ts` para que la llamada se ejecute con la clave de la persona que llama A2A, no con `OMNIROUTE_API_KEY`, y pase `redirect: "error"` a `fetch` para que una redirección nunca obtenga la clave. El ayudante sólo crea encabezados; cada habilidad establece la política de redireccionamiento por sí misma. Lanza `UnsafeSelfLoopTargetError` en lugar de adjuntar una clave cuando el URL base resuelto es http simple fuera de la red privada (loopback, un nombre de contenedor o servicio y direcciones privadas están bien) o contiene credenciales, por lo que una habilidad que traga llamadas rechazadas debe volver a generar ese error.

2. **Controlador de registro:** en `src/lib/a2a/taskExecution.ts`, agregue una entrada a `A2A_SKILL_HANDLERS`:

   ```typescript
   export const A2A_SKILL_HANDLERS = {
     // ...existing skills
     "your-skill": async (task, caller) => {
       const skillModule = await import("./skills/yourSkill");
       return skillModule.executeYourSkill(task, caller);
     },
   };
   ```

3. **Exponer en Tarjeta de Agente:** en `src/lib/a2a/agentCardMetadata.ts` (compartido por `/.well-known/agent.json` y `/.well-known/agent-card.json`), agregue a la matriz `skills` :

   ```json
   {
     "id": "your-skill",
     "name": "Your Skill",
     "description": "Brief, intent-focused description",
     "tags": ["routing", "quota"],
     "examples": ["Sample natural-language invocation"]
   }
   ```

4. **Escribir pruebas:** `tests/unit/a2a-<your-skill>.test.ts`. Cubra la ruta de error + del camino feliz.

5. **Documento** la nueva habilidad en la tabla `Available Skills` de este archivo.

---

## TTL de las tareas

Las tareas caducan después de `ttlMinutes` (5 min de forma predeterminada), configurado en el constructor de `A2ATaskManager` en `src/lib/a2a/taskManager.ts:82`. Para personalizarlo, bifurque la instanciación de `A2ATaskManager` y pase un valor diferente (p. ej., `new A2ATaskManager(15)` para un TTL de 15 minutos). Un intervalo en segundo plano elimina las tareas caducadas cada 60 segundos.

---

## Ciclo de vida de las tareas

```
submitted → working → completed
                    → failed
                    → cancelled
```

- Las tareas caducan después de 5 minutos de forma predeterminada (consulte [TTL de las tareas](#task-ttl))
- Estados terminales: `completed`, `failed`, `cancelled`
- El registro de eventos realiza un seguimiento de cada transición de estado

---

## Códigos de error

| Código | Significado                         |
| :----- | :---------------------------------- |
| -32700 | Error de análisis (JSON no válido)  |
| -32600 | Solicitud no válida / No autorizado |
| -32601 | Método o skill no encontrado        |
| -32602 | Parámetros no válidos               |
| -32603 | Error interno                       |
| -32000 | El endpoint A2A está deshabilitado  |

---

## Ejemplos de integración

### Python (solicitudes)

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

### TypeScript (buscar)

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

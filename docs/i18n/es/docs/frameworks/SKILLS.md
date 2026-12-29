# Skills Framework (Español)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **Fuente de la verdad:** `src/lib/skills/` y `src/app/api/skills/`

OmniRoute expone un marco de habilidades extensible que permite a los modelos de lenguaje (y operadores) componer capacidades reutilizables — desde lecturas del sistema de archivos y solicitudes HTTP hasta ejecución de código en espacio aislado y habilidades de mercado seleccionadas.

Una habilidad es una unidad de trabajo versionada y definida por un esquema. OmniRoute puede inyectar habilidades como definiciones de herramientas en solicitudes salientes, interceptar llamadas a herramientas que regresan del modelo, ejecutar el controlador coincidente y, en solicitudes que no son de transmisión con el bucle de herramientas propiedad del servidor activado, enviar el resultado al modelo para que la conversación pueda continuar (consulte [Transmisión y bucle de herramientas propiedad del servidor](#streaming-and-the-server-owned-tool-loop) ). El modelo nunca ve la implementación — solo la interfaz de la herramienta.

---

## Habilidades de agente frente a habilidades omnidireccionales

OmniRoute tiene dos sistemas de habilidades distintos pero complementarios:

| Dimensión         | **Habilidades omnidireccionales** (este documento)                                  | **Habilidades del agente**                                                                         |
| :---------------- | :---------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------- |
| Objetivo          | Inyección de herramienta LLM Ejecución en espacio aislado de +                      | Catálogo SKILL.md para que agentes externos lo descubran y consuman                                |
| fuente de verdad  | mercado `src/lib/skills/` +                                                         | directorio `src/lib/agentSkills/` + `skills/`                                                      |
| Modo de ejecución | Inyectado en solicitudes salientes, ejecutado en eventos de llamada de herramientas | Puntos finales de descubrimiento + REST/MCP/A2A del catálogo de rebajas estáticas                  |
| quien lo usa      | OmniRoute en sí (enrutamiento combinado, llamadas LLM entrantes)                    | Agentes externos, clientes MCP, orquestadores A2A                                                  |
| Contar            | Variable (impulsada por el mercado)                                                 | 45 entradas de catálogo (23 API + 21 CLI + 1 config)                                               |
| Formato           | `SkillDefinition` con esquema de herramienta controlador +                          | `SKILL.md` frontmatter + cuerpo de rebajas                                                         |
| Descubrimiento    | `/api/skills/*` REST + `omniroute_skills_*` MCP herramientas                        | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP herramientas + A2A `list-capabilities` |

**Habilidades omnidireccionales** son el motor de ejecución — y definen qué _puede hacer_ OmniRoute cuando un LLM invoca una herramienta.

**Habilidades del agente** son el catálogo de documentación — que explican a los agentes externos _cómo usar_ OmniRouteREST y CLI de API, con archivos SKILL.md estructurados que se pueden introducir directamente en las indicaciones del agente.

Para consultar el catálogo de habilidades del agente, el generador, las herramientas MCP y la habilidad A2A, consulte [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## Conceptos

### Fuentes de habilidades

En un mismo registro conviven tres fuentes de competencias:

1. **Habilidades incorporadas** (`src/lib/skills/builtins.ts`) — enviado con OmniRoute. Cubre los casos comunes:
   - `file_read`, `file_write` — espacio de trabajo sandbox por clave API en `<DATA_DIR>/skills/workspaces/<hashed-key>/`
   - `http_request` — salida HTTP pasando por `safeOutboundFetch` con `guard: "public-only"`
   - `web_search` — proveedor de búsqueda conectable con almacenamiento en caché (`executeWebSearch`)
   - `eval_code` — Ejecución `node` o `python` en el espacio aislado de Docker
   - `execute_command` — Comando de shell en el espacio aislado de Docker
2. **SkillsMP** (el mercado OmniRoute ) — obtenido de `https://skillsmp.com/api/v1/skills/search`. Requiere `skillsmpApiKey` en Configuración.
3. **SkillsSH** (catálogo de la comunidad `skills.sh` ) — obtenido de `https://skills.sh/api/search`. No se necesita autenticación; Contenido SKILL.md extraído de GitHub raw.

Un único "proveedor activo" controla desde qué catálogo se instala el panel (`src/lib/skills/providerSettings.ts`). Cambiarlo debajo** Configuración → Memoria y habilidades** . Valor predeterminado: `skillsmp`.

### Identidad de habilidades

Las habilidades se ingresan mediante `name@version` en el registro en memoria (`src/lib/skills/registry.ts`). La versión debe ser semver (`^\d+\.\d+\.\d+$`). `resolveVersion()` comprende `^`, `~`, `>`, `>=`, `<`, `<=`, `==` y restricciones de coincidencia exacta.

### Modo de habilidad

Cada habilidad tiene un modo de ejecución que controla cuándo se inyecta:

| Modo   | Comportamiento                                                                                           |
| ------ | -------------------------------------------------------------------------------------------------------- |
| `on`   | Siempre inyectado como definición de herramienta.                                                        |
| `off`  | Nunca inyectado, nunca ejecutable.                                                                       |
| `auto` | Anotado contra la solicitud entrante; inyectado solo si puntuación ≥ `AUTO_MIN_SCORE` (predeterminado 3) |

`auto` es el valor predeterminado para las habilidades instaladas en el mercado. `enabled=true` y `mode="off"` juntos significan "registrado pero inactivo" — al alternar `enabled` a través de la columna heredada también afecta `mode` por lo que las rutas de código más antiguas se mantienen consistentes (`src/app/api/skills/[id]/route.ts`).

Las habilidades se inyectan solo en solicitudes que OmniRoute ejecuta sin transmisión, por lo que una solicitud con `"stream": true` normalmente no recibe ninguna, sea cual sea el modo. Consulte [Streaming y el bucle de herramientas propiedad del servidor](#streaming-and-the-server-owned-tool-loop).

### Estado (ejecuciones)

Las ejecuciones de habilidades se rastrean en la tabla `skill_executions` con los siguientes estados (`src/lib/skills/types.ts`):

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### Caché de registro

`SkillRegistry` es un singleton con un caché TTL de 60 segundos (`registry.ts:14`). `loadFromDatabase()` es idempotente y deduplica llamadas simultáneas a través de `pendingLoad`. Cualquier escritura (`register`/`unregister`/`unregisterById`) invalida el caché. Busque versiones a través de `getSkillVersions(name)` y `resolveVersion(name, constraint)`.

### Inyección consciente del proveedor

`injectSkills()` en `src/lib/skills/injection.ts` es el punto de entrada que convierte las habilidades registradas en definiciones de herramientas específicas del proveedor:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

El nombre de la herramienta está codificado como `name@version` para que el controlador pueda elegir la versión correcta cuando el modelo la devuelva.

### AUTO

Cuando `mode="auto"`, cada habilidad candidata se califica según el contexto de la solicitud (`scoreAutoSkill()` en `injection.ts`):

| Señal                                                                                  | Agujas        |
| -------------------------------------------------------------------------------------- | ------------- |
| El nombre de la habilidad aparece textualmente en contexto                             | +6            |
| Cada token de nombre coincide con un token de contexto                                 | +2            |
| Cada subcadena de etiqueta coincide con el contexto                                    | +3            |
| Cada token de descripción coincide con el contexto.                                    | +1            |
| El motivo de fondo coincide con un token de nombre                                     | + 2 por ficha |
| El motivo de fondo coincide con una etiqueta                                           | + 2 por ficha |
| La sugerencia del proveedor en las etiquetas coincide con el proveedor de la solicitud | +2 / −2       |

Se inyectan las mejores habilidades `AUTO_MAX_SKILLS = 5` con `score >= AUTO_MIN_SCORE = 3`. Los empates se rompen con `installCount` (desc) y luego con el nombre alfabético (`injection.ts:225-235`).

### Intercepción de llamadas de herramientas

El controlador de chat invoca `handleToolCallExecution()` en `src/lib/skills/interception.ts` después de que el flujo ascendente devuelve una respuesta de llamada a la herramienta:

1. `extractToolCalls()` lee formas específicas del proveedor (OpenAI `tool_calls` / Responses `function_call`, Anthropic `tool_use`, Gemini `functionCalls`).
2. Los alias de herramientas integradas (por ejemplo `omniroute_web_search` → `web_search`) se resuelven primero. Los controladores integrados se ejecutan en línea.
3. Cualquier otra cosa pasa por `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })`.
4. Los resultados se vuelven a unir en la respuesta: una matriz `tool_results` en Finalizaciones de chat, elementos `function_call_output` en Respuestas API y bloques de texto auxiliar sin formato en Mensajes Anthropic, porque Anthropic acepta bloques `tool_result` solo en mensajes de usuario. La excepción es `omniroute_web_search`, que se convierte en un par `server_tool_use` + `web_search_tool_result`.

`customSkillExecutionEnabled` en el contexto de ejecución se puede configurar en `false` para permitir solo la interceptación integrada (utilizada por rutas de solicitud que deshabilitan explícitamente los controladores definidos por el usuario).

### Streaming y el bucle de herramientas propiedad del servidor

Las habilidades y las herramientas de memoria integradas se inyectan solo en las solicitudes que OmniRoute ejecuta sin transmisión (`open-sse/handlers/chatCore/memorySkillsInjection.ts`). OmniRoute intercepta llamadas a herramientas solo en la ruta que no es de transmisión, y un cliente de transmisión ejecuta sus herramientas por sí mismo, por lo que una solicitud con `"stream": true` no recibe herramientas inyectadas y nunca recibe una herramienta que no declaró. La excepción es un cliente API de Respuestas de transmisión, o un cliente Claude enrutado a Cursor, que declara una herramienta `web_search` OmniRoute reemplaza con su propio respaldo: OmniRoute ejecuta esa solicitud sin transmisión y reproduce la respuesta final como SSE (`open-sse/handlers/chatCore.ts`), por lo que sigue las reglas de no transmisión a continuación. Un agente de streaming que necesite habilidades o memoria puede llamarlos a través de MCP, con las herramientas `omniroute_skills_*` (consulte [Herramientas MCP](#mcp-tools) ) y las herramientas `omniroute_memory_*`.

En una solicitud que no es de transmisión, lo que sucede después de que el modelo llama a una habilidad inyectada depende del indicador de función `SERVER_OWNED_TOOL_LOOP_ENABLED` ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ), que está desactivado de forma predeterminada:

- **Marcar desactivado (predeterminado).** OmniRoute ejecuta la habilidad y agrega el resultado a la respuesta, como se describe en [Intercepción de llamadas a herramientas](#tool-call-interception), pero no vuelve a llamar al modelo, por lo que el modelo nunca ve el resultado. En las finalizaciones de chat, la respuesta aún termina con la llamada a la herramienta del modelo (`finish_reason: "tool_calls"`) y lleva la salida en `tool_results`. Para continuar, el cliente debe enviar el resultado por sí mismo.
- **Bandera encendida.** Para finalizaciones de chat (`/v1/chat/completions`) y mensajes Anthropic (`/v1/messages`), OmniRoute envía los resultados de la habilidad al modelo y devuelve la siguiente respuesta del modelo (`src/lib/skills/serverOwnedToolLoop.ts`). Realiza como máximo 3 llamadas de seguimiento (`MAX_FOLLOW_UPS`) dentro de un presupuesto de 120 segundos (`LOOP_BUDGET_MS`). El ciclo se detiene temprano y la respuesta lleva los resultados de habilidades recopilados hasta el momento, cuando el modelo también llama a una herramienta que el cliente declaró, cuando la salida de la herramienta alcanza su límite de tamaño o cuando se agota el recuento de seguimiento o el presupuesto de tiempo.

El bucle se ejecuta sólo para esos dos APIs. Nunca se ejecuta para solicitudes de transmisión o para Respuestas API (`/v1/responses`), independientemente de lo que diga la bandera (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`). Su ejecución en solicitudes de transmisión se rastrea en [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478).

---

## Entorno aislado de Docker

Las rutas de código no integradas (`eval_code`, `execute_command`) se ejecutan dentro de Docker mediante `SandboxRunner` (`src/lib/skills/sandbox.ts`). Cada contenedor se inicia con:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (cuando readOnly=true)
```

Valores predeterminados (`SandboxRunner.DEFAULT_CONFIG`):

| Campo            | Valor predeterminado | Notas                                                    |
| ---------------- | -------------------- | -------------------------------------------------------- |
| `cpuLimit`       | 100 (= 0.1 CPU)      | Se divide por 1000 antes de pasarlo a `--cpus`           |
| `memoryLimit`    | 256 MB               | Límite estricto                                          |
| `timeout`        | 30000 ms             | Terminación suave mediante `SIGTERM` + `docker kill`     |
| `networkEnabled` | `false`              | Se convierte en `--network none`                         |
| `readOnly`       | `true`               | FS raíz de solo lectura; `/tmp` y `/workspace` son tmpfs |

`SandboxRunner.kill(id)` y `killAll()` están disponibles para el apagado; los contenedores en ejecución se registran en `runningContainers: Map<string, ChildProcess>`.

### Variables de entorno del entorno aislado

Configuradas mediante `process.env` en `src/lib/skills/builtins.ts`:

| Variable de entorno               | Valor predeterminado | Propósito                                                                                       |
| --------------------------------- | -------------------- | ----------------------------------------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB)     | Límite para `file_read` y `file_write`                                                          |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`             | Límite para el cuerpo de la respuesta de `http_request`                                         |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`             | Límite para stdout/stderr devueltos al invocador                                                |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`              | Tiempo de espera predeterminado para comandos aislados; limitado a 60 s                         |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`              | Control maestro para la salida. Establezca `1` o `true` para permitir la activación por llamada |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (véase abajo)        | Lista separada por comas de imágenes de Docker permitidas                                       |

Imágenes permitidas de forma predeterminada: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`. Cualquier adición mediante `SKILLS_ALLOWED_SANDBOX_IMAGES` se combina con los valores predeterminados; `normalizeImage()` rechaza las imágenes desconocidas.

> Nota: no existe una variable de entorno `SKILLS_EXECUTION_TIMEOUT_MS` independiente. El tiempo de espera del controlador no aislado está fijado en 30 s en `SkillExecutor` (`executor.ts:13`), pero puede sobrescribirse en tiempo de ejecución mediante `skillExecutor.setTimeout(ms)`.

### Aislamiento del espacio de trabajo

`file_read` y `file_write` resuelven cada ruta con respecto a un espacio de trabajo por clave de API ubicado en `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/`. El recorrido de rutas (`..`) y los segmentos prohibidos (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) se rechazan antes de cualquier operación de E/S en disco.

### Refuerzo de HTTP

`http_request` (`builtins.ts:257`):

- Lista de métodos permitidos: `GET, HEAD, POST, PUT, PATCH, DELETE`
- Encabezados salientes bloqueados: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- Redirecciones deshabilitadas (`allowRedirect: false`)
- Enrutado mediante `safeOutboundFetch` con `guard: "public-only"` (se bloquean los rangos privados/de bucle invertido)
- La respuesta se trunca en `SKILLS_MAX_HTTP_RESPONSE_BYTES`; el cliente ve `truncated: true`

---

## Almacenamiento

El esquema se encuentra en dos migraciones:

- `src/lib/db/migrations/016_create_skills.sql`: tablas base `skills` y `skill_executions`, con índices en `(api_key_id, name)` y `(skill_id, status, created_at)`.
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql`: agrega `mode`, `source_provider`, `tags` (JSON) e `install_count` a `skills`.

`skill_executions.status` está restringido en el nivel de la base de datos: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`.

---

## REST API

Todos los puntos finales viven bajo `src/app/api/skills/`. Los puntos finales de administración (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`) requieren** autenticación de gestión** vía `requireManagementAuth()`. Los flujos marketplace/install utilizan el `isAuthenticated()` más ligero (clave de sesión o API ).

| Punto final | Método | Objetivo |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | Listar las habilidades registradas. Soporta `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, paginación |
| `/api/skills/[id]` | PUT | Actualizar `enabled` o `mode` |
| `/api/skills/[id]` | DELETE | Darse de baja por id |
| `/api/skills/install` | POST | Instalar una habilidad personalizada (código de controlador esquema + ) |
| `/api/skills/marketplace` | GET | Busque en el catálogo SkillsMP (devuelve valores predeterminados populares cuando `q` está vacío) |
| `/api/skills/marketplace/install` | POST | Instale una habilidad SkillsMP (requiere el proveedor activo = `skillsmp`) |
| `/api/skills/skillssh` | GET | Busque en el catálogo skills.sh (`?q=&limit=`, con un límite de 100) |
| `/api/skills/skillssh/install` | POST | Instale una habilidad skills.sh (requiere el proveedor activo = `skillssh`) |
| `/api/skills/executions` | GET | Historial de ejecución paginado (`?apiKeyId=`) |
| `/api/skills/executions` | POST | Ejecutar una habilidad registrada ad-hoc |

El punto final `POST /api/skills/executions` devuelve HTTP `503` con `{ error: "Skills execution is disabled..." }` cuando `settings.skillsEnabled === false` (`executor.ts:42-45`). Los operadores pueden accionar el interruptor maestro desde** Configuración → AI** .

### Ejemplo: instalar una habilidad personalizada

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

La cuerda `handlerCode` es una** búsqueda de nombre del controlador** — no es código ejecutable. El ejecutor lo asigna a través de `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`). Las instalaciones de Marketplace almacenan el texto `SKILL.md` en este campo: cuando el modelo llama a dicha herramienta, OmniRoute devuelve ese texto como resultado de la herramienta, hasta 32.000 caracteres y con un aviso cuando se trunca. Las fuentes arbitrarias proporcionadas por el usuario no se evalúan y no se ejecuta ningún código de un mercado.

---

## Herramientas MCP

Cuatro herramientas MCP encapsulan la interfaz de skills (`open-sse/mcp-server/tools/skillTools.ts`). Se registran automáticamente cuando se inicia el servidor MCP.

| Herramienta                   | Descripción                                                                 |
| ----------------------------- | --------------------------------------------------------------------------- |
| `omniroute_skills_list`       | Enumera skills; filtros opcionales: `apiKeyId`, `name`, `enabled`           |
| `omniroute_skills_enable`     | Habilita o deshabilita una skill mediante `skillId`                         |
| `omniroute_skills_execute`    | Ejecuta una skill con una carga útil de entrada                             |
| `omniroute_skills_executions` | Historial de ejecuciones recientes (50 de forma predeterminada, máximo 100) |

Consulta [MCP-SERVER.md](./MCP-SERVER.md) para obtener información sobre la configuración del transporte y las asignaciones de alcance.

---

## Agregar una nueva habilidad incorporada

1. **Definir el controlador** en `src/lib/skills/builtins.ts`. Firma: `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **¿Ruta de código de espacio aislado?** Llame `sandboxRunner.run(image, command, env, sandboxConfig({...}))`. Utilice `normalizeImage()` contra la lista de permitidos.
3. **¿Ruta del sistema de archivos?** Pase siempre por `resolveWorkspacePath(input, context)` antes de tocar el disco.
4. **¿Llamada de red?** Utilice `safeOutboundFetch` con `guard: "public-only"`; desinfectar encabezados a través de `sanitizeHeaders()`.
5. **Registro** agregando la entrada a `builtinSkills`.
6. **Alias de herramientas integradas de cable** (opcional) en `BUILTIN_TOOL_ALIASES` (`interception.ts:23`) si el modelo ascendente emite un nombre diferente.
7. **Pruebas** en `src/lib/skills/__tests__/` (Vitest).

---

## Añadir una skill personalizada (no integrada)

1. Registra el manejador al iniciar el proceso:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. Inserta la skill mediante `POST /api/skills/install` (el campo `handlerCode` debe coincidir con el nombre del manejador registrado).
3. Cambia `mode` a `on` o `auto` mediante `PUT /api/skills/[id]`.

---

## Consejos operativos

- **Interruptor maestro:** `settings.skillsEnabled = false` bloquea todas las ejecuciones y devuelve HTTP `503` en `/api/skills/executions`. El registro continúa cargándose.
- **Restringe el tráfico saliente:** mantén `SKILLS_SANDBOX_NETWORK_ENABLED` sin definir (valor predeterminado) para que el entorno aislado no tenga ningún acceso a la red. El valor `networkEnabled: true` por llamada sigue requiriendo la habilitación del control maestro.
- **Permite imágenes específicas:** establece `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"` para ampliar la lista de permitidos.
- **Audita las ejecuciones:** tanto `/dashboard/skills/executions` como `omniroute_skills_executions` consultan `skill_executions`. Las ejecuciones correctas incluyen `durationMs`; los errores incluyen `errorMessage`.
- **Invalidación de caché:** llama a `skillRegistry.invalidateCache()` después de editar manualmente la base de datos; de lo contrario, espera 60 s.
- **Espacio de trabajo anónimo:** cuando `apiKeyId` está vacío, todas las llamadas generan un hash que apunta al mismo espacio de trabajo `"anonymous"`; el código que gestione recursos compartidos siempre debe proporcionar una clave real.

---

## Ciclo de vida de ejecución (v3.8.16 +)

La `SkillExecutor` (`src/lib/skills/executor.ts`) es una** semifallo** que gestiona cada invocación de habilidad. Comprender su ciclo de vida es fundamental para depurar tiempos de espera, reintentos y estado de ejecución.

### El ciclo de vida de cinco etapas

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

### Configuración predeterminada

| Configuración | Por defecto       | Configurable mediante          |
| ------------- | ----------------- | ------------------------------ |
| `timeout`     | `30000` (30 años) | `skillExecutor.setTimeout(ms)` |

> **Importante** : El ejecutor es un singleton — que llama a `setTimeout()` y afecta a todas las invocaciones posteriores de forma global. Actualmente no se admiten tiempos de espera por habilidad; Si necesita diferentes tiempos de espera por habilidad, envíe procesos separados o bifurque al ejecutor.

### Valores de estado

De `src/lib/skills/types.ts`:

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **Nota** : El estado `TIMEOUT` está definido en la enumeración pero es** en realidad no está escrito en el DB** según la implementación actual del ejecutor, los tiempos de espera — aparecen como `ERROR` con el mensaje `"Skill execution timed out"`. La enumeración de estado está reservada para uso futuro.

### Inspeccionar ejecuciones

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

### Comportamiento de reintento

El ejecutor no vuelve a intentarlo. Su método `execute()` realiza un único intento. `maxRetries` sigue siendo un campo de la configuración de habilidad (`SkillConfigSchema` en `src/lib/skills/schemas.ts`, `3` predeterminado), pero el ejecutor no lo lee.

Por ahora, los reintentos deben implementarse dentro del propio controlador de habilidades. Las habilidades integradas se registran en el ejecutor (por ejemplo, `registerBuiltinSkills(executor)`); cualquier controlador que registre puede ajustar su propio ciclo de reintento:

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

## SkillMode en detalle

La enumeración `SkillMode` (`src/lib/skills/types.ts`) controla **cuándo y cómo** se invocan las habilidades:

```ts
enum SkillMode {
  AUTO = "auto", // El LLM decide cuándo llamar a la habilidad
  MANUAL = "manual", // Solo se invoca mediante una solicitud explícita del usuario
  HYBRID = "hybrid", // Puntuación AUTO + anulación manual
}
```

> **Nota**: El código base define `SkillMode` (AUTO/MANUAL/HYBRID), mientras que el campo `Skill.mode` utiliza una forma diferente (`"on" | "off" | "auto"`). Están relacionados, pero no son idénticos: `SkillMode` corresponde a la política del ejecutor, mientras que `Skill.mode` controla la habilitación de cada habilidad.

### Cuándo usar cada modo

| Modo     | Comportamiento del LLM                                                                              | Caso de uso                                                              |
| -------- | --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| `AUTO`   | El LLM puede llamar a la habilidad cuando lo considere necesario                                    | Habilidades de propósito general (lectura de archivos, solicitudes HTTP) |
| `MANUAL` | El LLM no puede llamar a la habilidad; solo la invoca una llamada explícita a la API `executeSkill` | Operaciones sensibles (escrituras en bases de datos, pagos)              |
| `HYBRID` | El LLM puede sugerir la habilidad; el usuario debe confirmarlo                                      | Habilidades que tienen efectos secundarios, pero no son peligrosas       |

### Puntuación AUTO

Cuando el modo `AUTO` está activo, cada habilidad candidata se puntúa en función del contexto
de la solicitud mediante `scoreAutoSkill()` en `src/lib/skills/injection.ts`: un sistema aditivo
de puntos enteros (coincidencia con el nombre de la habilidad, solapamiento de tokens de nombre/etiqueta/descripción,
indicios del motivo en segundo plano, bonificación/penalización por indicios del proveedor). Las
`AUTO_MAX_SKILLS = 5` habilidades principales con `score >= AUTO_MIN_SCORE = 3` se inyectan como
herramientas invocables; los empates se resuelven primero por `installCount` y luego por nombre. Consulte la tabla
completa de puntos en [**Generación del esquema de herramientas → Puntuación AUTO**](#auto-scoring), anteriormente en este
documento; no existe ningún umbral decimal al estilo de `0.6` ni puntuación en `registry.ts`.

---

## Catálogo de habilidades integrado

OmniRoute viene con un conjunto seleccionado de habilidades integradas (`src/lib/skills/builtins.ts`). Los más comunes:

### Otras categorías integradas

| Categoría           | Habilidades                                          | Modo   |
| ------------------- | ---------------------------------------------------- | ------ |
| Archivo I/O         | `file_read`, `file_write`                            | AUTO   |
| HTTP                | `http_request`                                       | AUTO   |
| Buscar              | `web_search`                                         | AUTO   |
| Ejecutivo de código | `eval_code` ( JavaScript/Python en espacio aislado)  | HYBRID |
| Sistema             | `execute_command` (ejecución CLI en espacio aislado) | MANUAL |

### Agregar una habilidad personalizada

Consulte el [complemento SDK y la integración de habilidades](./PLUGIN_SDK.md) para saber cómo agregar una habilidad personalizada a través del sistema de complementos.

---

## Véase también

- [MCP-SERVER.md](./MCP-SERVER.md) — registro de herramientas MCP y transportes
- [A2A-SERVER.md](./A2A-SERVER.md) — ciclo de vida de tareas A2A y despacho de habilidades
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — introducción para usuarios
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — canalización de solicitudes y mapa de componentes
- Código fuente: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- Pruebas: `src/lib/skills/__tests__/integration.test.ts`

# Providers — Claude Web (Español)

🌐 **Languages:** 🇺🇸 [English](../../../../providers/CLAUDE_WEB.md) · 🇪🇹 [am](../../../am/docs/providers/CLAUDE_WEB.md) · 🇸🇦 [ar](../../../ar/docs/providers/CLAUDE_WEB.md) · 🇦🇿 [az](../../../az/docs/providers/CLAUDE_WEB.md) · 🇧🇬 [bg](../../../bg/docs/providers/CLAUDE_WEB.md) · 🇧🇩 [bn](../../../bn/docs/providers/CLAUDE_WEB.md) · 🇧🇦 [bs](../../../bs/docs/providers/CLAUDE_WEB.md) · 🇨🇿 [cs](../../../cs/docs/providers/CLAUDE_WEB.md) · 🇩🇰 [da](../../../da/docs/providers/CLAUDE_WEB.md) · 🇩🇪 [de](../../../de/docs/providers/CLAUDE_WEB.md) · 🇬🇷 [el](../../../el/docs/providers/CLAUDE_WEB.md) · 🇪🇪 [et](../../../et/docs/providers/CLAUDE_WEB.md) · 🇮🇷 [fa](../../../fa/docs/providers/CLAUDE_WEB.md) · 🇫🇮 [fi](../../../fi/docs/providers/CLAUDE_WEB.md) · 🇫🇷 [fr](../../../fr/docs/providers/CLAUDE_WEB.md) · 🇮🇪 [ga](../../../ga/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [gu](../../../gu/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ha](../../../ha/docs/providers/CLAUDE_WEB.md) · 🇮🇱 [he](../../../he/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [hi](../../../hi/docs/providers/CLAUDE_WEB.md) · 🇭🇷 [hr](../../../hr/docs/providers/CLAUDE_WEB.md) · 🇭🇺 [hu](../../../hu/docs/providers/CLAUDE_WEB.md) · 🇦🇲 [hy](../../../hy/docs/providers/CLAUDE_WEB.md) · 🇮🇩 [id](../../../id/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ig](../../../ig/docs/providers/CLAUDE_WEB.md) · 🇮🇹 [it](../../../it/docs/providers/CLAUDE_WEB.md) · 🇯🇵 [ja](../../../ja/docs/providers/CLAUDE_WEB.md) · 🇬🇪 [ka](../../../ka/docs/providers/CLAUDE_WEB.md) · 🇰🇭 [km](../../../km/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [kn](../../../kn/docs/providers/CLAUDE_WEB.md) · 🇰🇷 [ko](../../../ko/docs/providers/CLAUDE_WEB.md) · 🇱🇹 [lt](../../../lt/docs/providers/CLAUDE_WEB.md) · 🇱🇻 [lv](../../../lv/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ml](../../../ml/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [mr](../../../mr/docs/providers/CLAUDE_WEB.md) · 🇲🇾 [ms](../../../ms/docs/providers/CLAUDE_WEB.md) · 🇲🇹 [mt](../../../mt/docs/providers/CLAUDE_WEB.md) · 🇲🇲 [my](../../../my/docs/providers/CLAUDE_WEB.md) · 🇳🇵 [ne](../../../ne/docs/providers/CLAUDE_WEB.md) · 🇳🇱 [nl](../../../nl/docs/providers/CLAUDE_WEB.md) · 🇳🇴 [no](../../../no/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [or](../../../or/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [pa](../../../pa/docs/providers/CLAUDE_WEB.md) · 🇵🇭 [phi](../../../phi/docs/providers/CLAUDE_WEB.md) · 🇵🇱 [pl](../../../pl/docs/providers/CLAUDE_WEB.md) · 🇵🇹 [pt](../../../pt/docs/providers/CLAUDE_WEB.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/providers/CLAUDE_WEB.md) · 🇷🇴 [ro](../../../ro/docs/providers/CLAUDE_WEB.md) · 🇷🇺 [ru](../../../ru/docs/providers/CLAUDE_WEB.md) · 🇱🇰 [si](../../../si/docs/providers/CLAUDE_WEB.md) · 🇸🇰 [sk](../../../sk/docs/providers/CLAUDE_WEB.md) · 🇸🇮 [sl](../../../sl/docs/providers/CLAUDE_WEB.md) · 🇷🇸 [sr](../../../sr/docs/providers/CLAUDE_WEB.md) · 🇸🇪 [sv](../../../sv/docs/providers/CLAUDE_WEB.md) · 🇰🇪 [sw](../../../sw/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ta](../../../ta/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [te](../../../te/docs/providers/CLAUDE_WEB.md) · 🇹🇭 [th](../../../th/docs/providers/CLAUDE_WEB.md) · 🇹🇷 [tr](../../../tr/docs/providers/CLAUDE_WEB.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/providers/CLAUDE_WEB.md) · 🇵🇰 [ur](../../../ur/docs/providers/CLAUDE_WEB.md) · 🇺🇿 [uz](../../../uz/docs/providers/CLAUDE_WEB.md) · 🇻🇳 [vi](../../../vi/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [yo](../../../yo/docs/providers/CLAUDE_WEB.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/providers/CLAUDE_WEB.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/providers/CLAUDE_WEB.md)

---

## `claude-web`

`claude-web` envía solicitudes de chat en formato OpenAI a través de una sesión de navegador `claude.ai` autenticada. El ejecutor normaliza la cookie proporcionada, resuelve una organización autenticada, prepara el estado de la conversación, selecciona un transporte directo o del navegador y traduce estrictamente la respuesta SSE ascendente. La orquestación está en `open-sse/executors/claude-web.ts:320`.

> **¿Es nuevo en los proveedores de cookies web?**
>
> Leer**`docs/getting-started/WEB-COOKIE-GUIDE.md`** Para conocer el proceso de configuración general, orientación de autenticación, limitaciones y solución de problemas antes de seguir esta guía específica del proveedor.

### Catálogo de modelos

El registro de proveedores expone exactamente estos cuatro modelos estáticos IDs (`open-sse/config/providers/registry/claude/web/index.ts:17`):

| Modelo ID                | Nombre para mostrar     |
| ------------------------ | ----------------------- |
| `claude-sonnet-5-5`      | Claude Soneto 5.5 (web) |
| `claude-haiku-5-5`       | Claude Haiku 5.5 (web)  |
| `claude-sonnet-5`        | Claude Soneto 5 (web)   |
| `claude-3-opus-20240229` | Claude Opus 3 (web)     |

Cualquier otro modelo ID se rechaza con un 400 antes de enviar cualquier cosa a `claude.ai`.

> **Modelo retirado:** `claude-sonnet-4-6` ya no se ofrece en el selector gratuito claude.ai (apareció como retirado en la captura del 7 de diciembre de 2026 y se eliminó el 15 de diciembre de 2026), por lo que no está en el registro. Las solicitudes ancladas a `cw/claude-sonnet-4-6` ahora devuelven 400; utilice un modelo listado en su lugar (`claude-haiku-5-5` es el predeterminado).

El descubrimiento de modelos dinámicos no está implementado para este proveedor. La lista anterior es el catálogo de tiempo de ejecución.

> [!WARNING]
> **Claude Web es una forma para que los usuarios gratuitos de claude.ai lleguen a Claude, no una forma para que los usuarios pagos.** Es muy probable que una cuenta paga que lo utilice sea prohibida permanentemente por violar los Términos de servicio. Por esa razón, la lista de modelos de este proveedor incluye solo los modelos que puede usar una cuenta gratuita, además de Opus 3, que Claude Code no ofrece.** Se recomienda encarecidamente a los usuarios pagos que utilicen el código Claude o Anthropic API en su lugar.** , a menos que necesiten Opus 3.

### Credenciales y resolución de organización.

Proporcione el encabezado completo de la cookie `claude.ai` o un valor de sesión simple. Los valores desnudos están normalizados a `sessionKey`; otras cookies se conservan si se suministran. El ejecutor acepta la cookie a través de `cookie` o `apiKey` y lee los valores opcionales `deviceId` y `orgId` de los datos de conexión (`open-sse/executors/claude-web.ts:72`).

Si `orgId` está ausente, el ejecutor llama `GET https://claude.ai/api/organizations` y utiliza la primera organización devuelta por la sesión web autenticada Claude (`open-sse/executors/claude-web.ts:141`). No se cierra cuando no se devuelve ninguna organización válida, informa la autorización de sesión rechazada como 401 y distingue un desafío Cloudflare de un error de autenticación.

### Operaciones de conversación

El objeto `claude_web` opcional de nivel superior es estricto. Los campos desconocidos se rechazan. Sus campos aceptados están definidos en `open-sse/executors/claude-web/session.ts:50`:

| Campo                 | Significado                                                                 |
| --------------------- | --------------------------------------------------------------------------- |
| `operation`           | `completion` por defecto; use `retry` para volver a intentar el turno       |
| `conversation_id`     | UUID explícito para una conversación existente                              |
| `parent_message_uuid` | UUID explícito para el mensaje del asistente de padres.                     |
| `timezone`            | Nombre de zona horaria IANA válido                                          |
| `locale`              | Localidad estructuralmente válida                                           |
| `tool_states`         | Matriz de estado de herramienta de cuenta opcional, limitada a 128 entradas |

Las solicitudes preparadas utilizan uno de los dos puntos finales ascendentes (`open-sse/executors/claude-web.ts:203`):

- Un turno nuevo o de seguimiento publica en `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/completion`.
- Un reintento de publicaciones en `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/retry_completion`.

Un nuevo giro incluye `create_conversation_params`. Un seguimiento almacenado en caché o vinculado explícitamente incluye `parent_message_uuid` y omite `create_conversation_params`. El reintento requiere tanto el estado de conversación como el de mensaje principal y no envía ningún mensaje (`open-sse/executors/claude-web/session.ts:254`). Nuevas conversaciones abren el UI autenticado en `/new`; los seguimientos almacenados en caché o vinculados explícitamente abren la página de conversación exacta (`open-sse/executors/claude-web/session.ts:324`).

El estado de la conversación es un caché en memoria codificado por el alcance de una cuenta SHA-256 y la transcripción canónica de la persona que llama. Las entradas caducan después de 30 minutos y el caché tiene un límite de 5000 entradas (`open-sse/executors/claude-web/session.ts:12`). El estado se confirma solo después de que el analizador de flujo estricto observe `message_stop`; el proceso se reinicia, deséchelo. En caso de error de caché, una solicitud de varios mensajes se serializa en un mensaje de recuperación en lugar de descartar silenciosamente los mensajes anteriores.

La configuración regional y la zona horaria utilizan esta prioridad: solicite el valor `claude_web`, el valor de conexión, el valor de tiempo de ejecución y luego `en-US` para la configuración regional o `UTC` para la zona horaria (`open-sse/executors/claude-web/session.ts:218`).

### Herramientas y cargas útiles de solicitud

Las solicitudes directas transforman solo las herramientas de función OpenAI estructuralmente válidas proporcionadas por la persona que llama. No existe una lista de herramientas predeterminada estática fabricada (`open-sse/executors/claude-web/payload.ts:102`).

En cambio, las solicitudes del navegador capturan la solicitud UI autenticada y conservan las herramientas de su cuenta, los estados de las herramientas y los estilos personalizados. Los campos UUID de conversación, modelo, razonamiento, mensaje y mensaje preparados aún anulan la solicitud capturada (`open-sse/executors/claude-web/browserTransport.ts:175`). Las plantillas del navegador tienen como alcance un hash de cuenta, organización, cookie, configuración regional y zona horaria y caducan después de 30 minutos (`open-sse/executors/claude-web/browserTransport.ts:11`, `open-sse/executors/claude-web/browserTransport.ts:158`). Cuando una solicitud directa no tiene herramientas de llamada, puede reutilizar esa plantilla de ámbito; las herramientas de llamada explícitas tienen prioridad (`open-sse/executors/claude-web/browserTransport.ts:214`).

### Selección de transporte

La ruta predeterminada es `sendClaudeWebDirect()`, que llama a `tlsFetchClaude()` con el perfil Chrome 146 configurado y la cookie proporcionada (`open-sse/services/claudeTlsClient.ts:23`). No inicia un solucionador ni fabrica una cookie de reemplazo.

Establezca `WEB_COOKIE_USE_BROWSER` en `1`, `true` o `on` para que el adaptador de navegador con ámbito de cuenta sea el transporte principal. Establezca `OMNIROUTE_BROWSER_POOL` en uno de los mismos valores para permitir que un desafío Cloudflare 403 reconocido retroceda del transporte directo al adaptador del navegador (`open-sse/executors/claude-web.ts:195`). Otras fallas HTTP no desencadenan ese retroceso.

El adaptador del navegador mantiene las cookies dentro del mismo contexto Playwright agrupado, utiliza la clave hash de alcance descrita anteriormente y envía la finalización desde ese contexto (`open-sse/executors/claude-web/browserTransport.ts:444`). Nunca exporta una cookie resuelta por el navegador al cliente TLS directo. Los reintentos del navegador requieren una plantilla UI no vencida vinculada al mismo contexto Playwright real (`open-sse/executors/claude-web/browserTransport.ts:467`). Las lecturas de respuesta del navegador se ejecutan de forma incremental en la página autenticada, respetan la cancelación de la solicitud y cancelan el cuerpo ascendente tan pronto como supere los 16 MiB (`open-sse/executors/claude-web/browserTransport.ts:259`).

El ejecutor devuelve una proyección de auditoría redactada al registrador de solicitudes compartido: se excluyen la organización, la conversación y el mensaje UUIDs, el texto del mensaje, las definiciones de herramientas, las cookies y los identificadores de dispositivos (`open-sse/executors/claude-web.ts:237`, `open-sse/executors/claude-web.ts:252`). Las excepciones de transporte también devuelven un error de conexión genérico en lugar del mensaje generado.

### comportamiento SSE

`createClaudeWebResponse()` maneja marcos LF o CRLF y campos `data:` multilínea. Asigna deltas de texto a `content`, deltas de pensamiento a `reasoning_content` y eventos de metadatos conocidos a la extensión de respuesta `claude_web`. Cada evento de metadatos se proyecta a través de su propia lista de campos permitidos (`open-sse/executors/claude-web/stream.ts:37`). Los metadatos de conversación, mensaje principal, mensaje del asistente y operación también se devuelven en encabezados `X-OmniRoute-Claude-Web-*` (`open-sse/executors/claude-web/stream.ts:364`).

El analizador falla al cerrarse en JSON con formato incorrecto, eventos `error` ascendentes, tipos de eventos desconocidos, pedidos no válidos, discrepancias de bloques de contenido o EOF antes de `message_stop`. La salida de streaming emite un fragmento final y un `[DONE]`; la salida almacenada en búfer utiliza el mismo analizador. El analizador trata `message_stop` como terminal inmediatamente, cancela los datos ascendentes finales y propaga la cancelación descendente al lector ascendente (`open-sse/executors/claude-web/stream.ts:461`, `open-sse/executors/claude-web/stream.ts:563`). Las líneas SSE no terminadas y los eventos acumulados tienen un límite de 1 MiB (`open-sse/executors/claude-web/stream.ts:17`, `open-sse/executors/claude-web/stream.ts:62`).

### Archivos

| Archivo                                                  | Objetivo                                    |
| -------------------------------------------------------- | ------------------------------------------- |
| `open-sse/config/providers/registry/claude/web/index.ts` | Registro de modelo de proveedor estático    |
| `open-sse/executors/claude-web.ts`                       | Orquestación del ejecutor                   |
| `open-sse/executors/claude-web/payload.ts`               | Transformación de carga útil y herramientas |
| `open-sse/executors/claude-web/session.ts`               | Activar caché de estado y transcripción     |
| `open-sse/executors/claude-web/transport.ts`             | Adaptador de transporte directo             |
| `open-sse/executors/claude-web/browserTransport.ts`      | Adaptador de navegador con ámbito de cuenta |
| `open-sse/executors/claude-web/stream.ts`                | Traducción estricta SSE                     |
| `open-sse/services/claudeTlsClient.ts`                   | Transporte nativo TLS                       |
| `open-sse/services/browserPool.ts`                       | Contextos Playwright agrupados              |

### Pruebas

Ejecute la suite web determinista Claude sin credenciales reales:

```powershell
node --import tsx/esm --test tests/unit/claude-web-auto-refresh.test.ts tests/unit/claude-web-browser-transport.test.ts tests/unit/claude-web-executor-split.test.ts tests/unit/claude-web-live-alignment.test.ts tests/unit/claude-web-payload-runtime.test.ts tests/unit/claude-web-session.test.ts tests/unit/claude-web-sonnet5-registry-6209.test.ts tests/unit/claude-web-stream.test.ts tests/unit/claude-web-transport.test.ts tests/unit/claude-web.test.ts tests/unit/issue-6662-repro.test.ts
```

Los casos dependientes del dramaturgo en `tests/unit/claude-web-auto-refresh.test.ts` se omiten explícitamente. Este repositorio actualmente no define un script de prueba en vivo web Claude acreditado, por lo que esos casos omitidos no son a prueba de tiempo de ejecución.

### Configuración

1. Inicie OmniRoute con `npm run dev` o una instalación integrada.
2. Abra el Panel de control → Proveedores → Agregar proveedor.
3. Seleccione la categoría Cookie web y Claude Web.
4. Pegue el encabezado completo de la cookie copiado de una solicitud `claude.ai` autenticada.

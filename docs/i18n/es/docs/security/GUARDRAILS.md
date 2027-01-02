# Guardrails (Español)

🌐 **Languages:** 🇺🇸 [English](../../../../security/GUARDRAILS.md) · 🇪🇹 [am](../../../am/docs/security/GUARDRAILS.md) · 🇸🇦 [ar](../../../ar/docs/security/GUARDRAILS.md) · 🇦🇿 [az](../../../az/docs/security/GUARDRAILS.md) · 🇧🇬 [bg](../../../bg/docs/security/GUARDRAILS.md) · 🇧🇩 [bn](../../../bn/docs/security/GUARDRAILS.md) · 🇧🇦 [bs](../../../bs/docs/security/GUARDRAILS.md) · 🇨🇿 [cs](../../../cs/docs/security/GUARDRAILS.md) · 🇩🇰 [da](../../../da/docs/security/GUARDRAILS.md) · 🇩🇪 [de](../../../de/docs/security/GUARDRAILS.md) · 🇬🇷 [el](../../../el/docs/security/GUARDRAILS.md) · 🇪🇪 [et](../../../et/docs/security/GUARDRAILS.md) · 🇮🇷 [fa](../../../fa/docs/security/GUARDRAILS.md) · 🇫🇮 [fi](../../../fi/docs/security/GUARDRAILS.md) · 🇫🇷 [fr](../../../fr/docs/security/GUARDRAILS.md) · 🇮🇪 [ga](../../../ga/docs/security/GUARDRAILS.md) · 🇮🇳 [gu](../../../gu/docs/security/GUARDRAILS.md) · 🇳🇬 [ha](../../../ha/docs/security/GUARDRAILS.md) · 🇮🇱 [he](../../../he/docs/security/GUARDRAILS.md) · 🇮🇳 [hi](../../../hi/docs/security/GUARDRAILS.md) · 🇭🇷 [hr](../../../hr/docs/security/GUARDRAILS.md) · 🇭🇺 [hu](../../../hu/docs/security/GUARDRAILS.md) · 🇦🇲 [hy](../../../hy/docs/security/GUARDRAILS.md) · 🇮🇩 [id](../../../id/docs/security/GUARDRAILS.md) · 🇳🇬 [ig](../../../ig/docs/security/GUARDRAILS.md) · 🇮🇹 [it](../../../it/docs/security/GUARDRAILS.md) · 🇯🇵 [ja](../../../ja/docs/security/GUARDRAILS.md) · 🇬🇪 [ka](../../../ka/docs/security/GUARDRAILS.md) · 🇰🇭 [km](../../../km/docs/security/GUARDRAILS.md) · 🇮🇳 [kn](../../../kn/docs/security/GUARDRAILS.md) · 🇰🇷 [ko](../../../ko/docs/security/GUARDRAILS.md) · 🇱🇹 [lt](../../../lt/docs/security/GUARDRAILS.md) · 🇱🇻 [lv](../../../lv/docs/security/GUARDRAILS.md) · 🇮🇳 [ml](../../../ml/docs/security/GUARDRAILS.md) · 🇮🇳 [mr](../../../mr/docs/security/GUARDRAILS.md) · 🇲🇾 [ms](../../../ms/docs/security/GUARDRAILS.md) · 🇲🇹 [mt](../../../mt/docs/security/GUARDRAILS.md) · 🇲🇲 [my](../../../my/docs/security/GUARDRAILS.md) · 🇳🇵 [ne](../../../ne/docs/security/GUARDRAILS.md) · 🇳🇱 [nl](../../../nl/docs/security/GUARDRAILS.md) · 🇳🇴 [no](../../../no/docs/security/GUARDRAILS.md) · 🇮🇳 [or](../../../or/docs/security/GUARDRAILS.md) · 🇮🇳 [pa](../../../pa/docs/security/GUARDRAILS.md) · 🇵🇭 [phi](../../../phi/docs/security/GUARDRAILS.md) · 🇵🇱 [pl](../../../pl/docs/security/GUARDRAILS.md) · 🇵🇹 [pt](../../../pt/docs/security/GUARDRAILS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/GUARDRAILS.md) · 🇷🇴 [ro](../../../ro/docs/security/GUARDRAILS.md) · 🇷🇺 [ru](../../../ru/docs/security/GUARDRAILS.md) · 🇱🇰 [si](../../../si/docs/security/GUARDRAILS.md) · 🇸🇰 [sk](../../../sk/docs/security/GUARDRAILS.md) · 🇸🇮 [sl](../../../sl/docs/security/GUARDRAILS.md) · 🇷🇸 [sr](../../../sr/docs/security/GUARDRAILS.md) · 🇸🇪 [sv](../../../sv/docs/security/GUARDRAILS.md) · 🇰🇪 [sw](../../../sw/docs/security/GUARDRAILS.md) · 🇮🇳 [ta](../../../ta/docs/security/GUARDRAILS.md) · 🇮🇳 [te](../../../te/docs/security/GUARDRAILS.md) · 🇹🇭 [th](../../../th/docs/security/GUARDRAILS.md) · 🇹🇷 [tr](../../../tr/docs/security/GUARDRAILS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/GUARDRAILS.md) · 🇵🇰 [ur](../../../ur/docs/security/GUARDRAILS.md) · 🇺🇿 [uz](../../../uz/docs/security/GUARDRAILS.md) · 🇻🇳 [vi](../../../vi/docs/security/GUARDRAILS.md) · 🇳🇬 [yo](../../../yo/docs/security/GUARDRAILS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/GUARDRAILS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/GUARDRAILS.md)

---

> **Fuente de la verdad:** `src/lib/guardrails/`

Guardrails impone transformaciones de seguridad, políticas y contenido en el límite entre OmniRoute y los proveedores ascendentes. Cada medida de seguridad puede inspeccionar (y opcionalmente rechazar, transformar o anotar) solicitudes de carga útil (`preCall`) y respuestas ascendentes (`postCall`).

El sistema es** falla de apertura** : si se produce una barandilla durante la ejecución, el registro registra el error y continúa con la siguiente barandilla en lugar de fallar la solicitud. El bloqueo es una decisión explícita (`block: true`), nunca un accidente. La única excepción es una solicitud abortada: cuando se aborta el `signal` de la persona que llama, una barandilla de lanzamiento rechaza la ejecución del gancho en lugar de omitirse.

Los ganchos lo hacen** no** ejecutar en cada ruta o en cada respuesta. Lea [Cobertura y límites](#coverage-and-limits) antes de depender de una barandilla como control de seguridad.

## Barandillas incorporadas

El registro carga automáticamente estas barreras de seguridad en orden de prioridad al importar (consulte `registry.ts` → `registerDefaultGuardrails()`):

| Prioridad | Nombre              | Etapa(s)       | Archivo                   |
| --------- | ------------------- | -------------- | ------------------------- |
| `1`       | `agent-guard`       | `preCall`      | `agentGuard/guardrail.ts` |
| `5`       | `vision-bridge`     | `preCall`      | `visionBridge.ts`         |
| `6`       | `audio-bridge`      | `preCall`      | `audioBridge.ts`          |
| `7`       | `video-bridge`      | `preCall`      | `videoBridge.ts`          |
| `10`      | `pii-masker`        | `pre` + `post` | `piiMasker.ts`            |
| `20`      | `prompt-injection`  | `preCall`      | `promptInjection.ts`      |
| `95`      | `credential-masker` | `pre` + `post` | `credentialMasker.ts`     |

Se ejecutan números de menor prioridad** primero** .

### Puente Visión (`visionBridge.ts`) — Modalidad Puente PR-1

El modelo base GLM 5.3 y `glm-5.3-{low,high,max}` tienen metadatos `supportsVision:false` registry/spec explícitos. Las variantes GLM 5.3 Flash siguen siendo modelos de visión nativa. La ruta `/v1/messages` de Claude Code ingresa a la cadena de barandilla previa a la llamada compartida `handleChat`** antes** Traducción de Claude a OpenAI; Las imágenes anidadas de resultados de la herramienta `Read` deben describirse o manejarse antes de que la traducción las convierta en contenido OpenAI `image_url` (#17069).

Intercepta solicitudes de imágenes dirigidas a** modelos sin visión** y redirige toda la solicitud a un modelo con capacidad de visión o reemplaza las partes de la imagen con descripciones de texto producidas por un modelo de visión configurable antes de la llamada ascendente. Esto permite a los proveedores de solo texto manejar de forma transparente cargas útiles multimodales.

Fluir:

1. Omita si el modelo de destino ya admite visión (a menos que aparezca en la lista de puentes forzados `isVisionBridgeForcedModel`).
2. Extraiga partes de la imagen a través de `extractImageParts(messages)` (`visionBridgeHelpers.ts`), que delega al** detector de medios unificado** `detectMediaParts()` en `open-sse/utils/mediaParts.ts` — la única fuente de verdad compartida con el filtro de compatibilidad combinado. La extracción está incluida en la lista de permitidos para las formas `replaceImageParts` puede volver a unir (el contrato de reemplazo de extracto ↔): OpenAI `image_url`, Anthropic base64 `source.type:"base64"`, Anthropic URL `source.type:"url"` y Responses API `input_image`. Las imágenes coincidentes anidadas dentro de Claude Code `tool_result.content` y las salidas de la herramienta Respuestas también se extraen y reemplazan en sus rutas originales; Las formas de solo indicador son material de filtro combinado y no se extraen. Omita si no encuentra ninguno.
3. Resolver la configuración del tiempo de ejecución a través de `resolveVisionBridgeRuntimeSettings()` (`src/shared/constants/modalityBridgeDefaults.ts`): ganan las nuevas claves de configuración `modalityBridge*` ; Las claves `visionBridge*` heredadas siguen siendo una** retroceso de un ciclo** (ventana de retroceso). Salte antes de cualquier recorrido de medios cuando el puente esté deshabilitado.
4. Una ruta `auto` incorporada decide con las reglas de la ruta misma: consulte [Imágenes en una ruta `auto`](#images-on-an-auto-route).
5. Para cualquier otro modelo, el selector de modo (`modalityBridgeVisionMode`, consulte la tabla a continuación) decide redireccionar versus describir. Redirigir devuelve `modifiedPayload` con solo `model` intercambiado, más meta `{ rerouted, fromModel, toModel, imagesKept }`.
6. Describir ruta: tapar imágenes en `maxImages`, redactar el mensaje de tarea, consultar el caché de descripción, llamar al modelo de visión** en paralelo** (`Promise.allSettled`) e inyectar partes de texto `[Image N]: <description>` en su lugar. Una descripción fallida produce `null`: la imagen sin procesar se conserva para los objetivos unknown/vision-capable (#4012), pero una** objetivo directo confirmado de solo texto** o el combo de visión cero obtiene un código auxiliar de texto `(unavailable — no vision-capable provider connected)` explícito para cada imagen no descrita, incluidas fallas parciales e imágenes más allá del límite de llamada de descripción (#17069). El combo de descripción fallida existente permanece en su lugar (#8430).
7. Devuelve `modifiedPayload` + meta (`imagesProcessed`, `descriptions`, `processingTimeMs`, `visionModel`).

#### Selector de modo (`modalityBridgeVisionMode`)

| Modo       | Por defecto | Comportamiento                                                                                                                                                                                                                                                                                                                           |
| ---------- | ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`     | ✔           | Heurística heredada, intacta (#6640/#7204): los modelos no combinados se redirigen al mejor modelo de visión a menos que el modelo original ya tenga credenciales utilizables (luego descríbalas); Los objetivos combinados siempre describen.                                                                                           |
| `describe` |             | Describa siempre — el bloque de redireccionamiento se omite por completo; El modelo elegido por el usuario siempre responde.                                                                                                                                                                                                             |
| `reroute`  |             | Forzar redireccionamiento: se omite la protección del modelo para mantener credenciales. El desvío-** objetivo** La protección de credenciales aún aplica — cuando no existe un objetivo de visión utilizable, el puente se bloquea con un error claro en lugar de describir o enviar imágenes sin procesar a un objetivo de solo texto. |

Cortocircuito en modos forzados** antes** se ejecuta la autoheurística.

#### Imágenes en una ruta `auto`

Las imágenes de una solicitud a una ruta `auto` incorporada, o a un alias de una, siguen las reglas que siguen sus solicitudes de texto (`src/sse/handlers/chat/autoRouteImages.ts`): las cuentas que la clave API excluye allí, las cuentas y modelos que la clave puede usar, `hidePaidModels`, `freeAccessPolicy`, las listas de visibilidad del modelo, `excludeTosAvoid` y el nivel de costo de la ruta (`free`, `subscription`, `thrifty`, `cheap`, `floor`).

- **La ruta cuenta con un modelo permitido que lee imágenes.** (siempre para `auto/vision`): la solicitud conserva sus imágenes y solo aquellos modelos pueden responderla, incluidos los respaldos. Para una imagen remota URL, los transportes de formato Claude de terceros y el código MiniMax cuentan como solo en línea, por lo que un respaldo compatible con URL puede responder. El propio API de Anthropic recibe el URL.
- **Los modelos de la ruta solo leen texto.** , como en `auto/qwen` con un único Qwen de solo texto: un modelo de visión que pasa las mismas reglas describe las imágenes y la ruta responde. El modelo en `modalityBridgeVisionModel` va primero cuando las reglas lo permiten, luego los modelos en `PREFERRED_IMAGE_DESCRIBERS`, luego los otros proveedores en el orden de la ruta y, por último, los otros modelos de un proveedor listado. En una ruta con un nivel de costo, los modelos gratuitos y los de suscripción van inmediatamente después del configurado. Se reparten hasta tres intentos entre los modelos y las cuentas, y cada uno se queda en la cuenta elegida para ello. El descriptor no tiene por qué coincidir con la categoría o la familia de la ruta.
- **Ningún modelo permitido lee imágenes:** nada más los toma. La solicitud continúa sin cambios, con meta `{ skipped: true, reason: "no_permitted_vision_model" }`.

El modo `describe` describe las imágenes incluso cuando la ruta puede leerlas. El modo `reroute`, `visionBridgeRerouteTextOnly` y una imagen dentro del resultado de una herramienta hacen que la ruta responda con los modelos de visión permitidos en lugar de los suyos propios. La ruta mantiene su nombre, y con él las cuentas y los permisos que tiene la clave allí. En modo `reroute`, una ruta sin modelo de visión permitido rechaza la solicitud con HTTP 400.

#### Describir la elección del modelo (`visionBridgeDescribers.ts`)

El modelo configurado (`modalityBridgeVisionModel`, o el predeterminado) se llama primero cuando su proveedor tiene una conexión utilizable. Cuando no tiene ninguno, el puente elige un modelo por sí solo: OpenAI y Anthropic ofrecen los modelos enumerados en `PREFERRED_IMAGE_DESCRIBERS`, los más baratos primero, y cualquier otro proveedor ofrece todos sus modelos de visión. Una cuenta OpenAI o Anthropic sin acceso a ninguno de los modelos enumerados también ofrece todos sus modelos de visión. Los fotogramas de vídeo siguen la misma elección. Un redireccionamiento no, porque allí el modelo responde a toda la solicitud.

Cuando falla una llamada, el puente prueba los modelos listados para ese proveedor, luego el otro proveedor listado si está conectado, y se detiene allí: tres llamadas por imagen como máximo. Un modelo listado cuenta como fallido después de dos llamadas fallidas seguidas; una imagen rechazada o una solicitud que el cliente canceló no cuenta. Las llamadas de una clave API limitadas a algunas conexiones cuentan solo para esa clave. Si bien todo lo que ofrece un proveedor listado falla, las imágenes van a cualquier otro proveedor conectado. Un proveedor que no necesita cuenta, como un CLI local, obtiene una imagen solo si el operador la conectó o si no hay ningún proveedor listado conectado. Una conexión cuya clave fue rechazada no cuenta como conectada. Un modelo fallido recupera su lugar cuando responde, o cinco minutos después.

#### Alcance de la clave API (`visionBridgeKeyScope.ts`)

Cuando la clave API de la persona que llama restringe `allowedConnections`, grupos de cuotas (`allowedQuotas`) o modelos (`allowedModels` / `blockedModels` / `modelAccessMode: "restricted"` / `disableNonPublicModels`), el puente solo selecciona redireccionar y describir los modelos que la clave puede usar, en las conexiones que la clave puede usar. Luego, la llamada de descripción siempre pasa por el bucle automático OmniRoute con el encabezado `x-omniroute-self-loop-key-id`, por lo que la solicitud de chat de recepción aplica nuevamente la política de conexión y modelo de esa clave. `enforceApiKeyPolicy()` respeta ese encabezado solo junto con el portador de bucle automático, por lo que solo puede restringir el acceso y una identificación que no se resuelve se rechaza.

Si no se permite ningún modelo de visión para la clave, se** destino de solo texto confirmado** rechaza la solicitud de imagen localmente con un HTTP 400 claro en lugar de reenviar bytes de imagen a un upstream incapaz (#17069). Para objetivos con capacidad de visión nativa o desconocida, la ruta de descripción conserva su comportamiento anterior de apertura fallida (meta `{ skipped: true, reason: "no_permitted_vision_model" }`). Las solicitudes sin clave y las claves sin estas restricciones pueden utilizar todos los modelos de visión. En el bucle automático, la llamada de descripción de cualquier clave almacenada también nombra esa clave: se ejecuta con la configuración de la clave y su uso cuenta para la clave.

#### Mensaje de descripción consciente de tareas (`modalityBridgeVisionTaskAware`)

Por defecto** verdadero** . `composeVisionPrompt()` (`visionBridgeHelpers.ts`) añade el texto del** último mensaje de usuario** (truncado a 500 caracteres) al mensaje de descripción base, dirigiendo la descripción hacia lo que el usuario realmente preguntó (patrón codex-vision-proxy) y pidiendo al modelo de visión que transcriba el texto visible. Con la marca — desactivada o sin texto de usuario — el mensaje base se utiliza sin cambios.

La solicitud compatible con OpenAI del propio bucle propio de descripción (`callVisionModelSingle()` en `visionBridgeHelpers.ts`) siempre solicita `image_url.detail: "high"` — incondicionalmente, para cada caller/provider, sin estar activada por ninguna señal del cliente. El muestreo con poco detalle degrada la precisión OCR exactamente para la tarea de transcripción de texto que solicita este mensaje, por lo que la llamada describe siempre solicita un alto nivel de detalle independientemente del nivel de detalle utilizado por la solicitud entrante original. Esto sólo afecta al cuerpo interno de la solicitud de descripción; no cambia cómo OmniRoute reenvía el propio `image_url.detail` de la persona que llama en la solicitud principal — que de forma predeterminada se aplica por separado, y solo para los clientes OpenCode detectados, en `defaultImageDetail()` (`open-sse/handlers/chatCore/upstreamBody.ts`). La rama de formato de cable Anthropic del bucle propio de descripción no tiene campo `detail` y no se ve afectada por ninguno de los valores predeterminados.

#### Describir el límite de salida (`modalityBridgeVisionMaxChars`)

| Llave                          | Por defecto | Rango           |
| ------------------------------ | ----------- | --------------- |
| `modalityBridgeVisionMaxChars` | `0`         | `0` o 100–50000 |

`0` (predeterminado) significa** sin gorra** — la descripción devuelta por `callVisionModel()` se pasa sin modificar, preservando el comportamiento existente. Cualquier valor en el rango de 100 a 50000 trunca la descripción con un sufijo `…` antes de volver a unirla como `[Image N]: <description>` (`VisionBridgeGuardrail.preCall()` en `src/lib/guardrails/visionBridge.ts`). Aumente esto para tareas OCR con muchos detalles donde el modelo posterior necesita la transcripción completa; bájelo al uso limitado de tokens en modelos de visión habladora. El campo del panel se encuentra en el panel Avanzado de la pestaña Visión (`modality-bridge-max-chars` en `ModalityBridgeVisionTab.tsx`) y fija cualquier valor entre 1 y 99 hasta el piso 100 mientras deja un `0` explícito intacto. — `0` es un valor Zod válido por derecho propio (`z.union([z.literal(0), z.number().int().min(100).max(50000)])`), no simplemente el valor predeterminado "no configurado".

#### Describir caché (`modalityBridge/bridgeCache.ts`)

Caché LRU + TTL en memoria para describir resultados, compartido en todo el proceso. La clave de visión codifica la referencia de la imagen serializada, el mensaje base y el modelo de puente configurado. No incluye el mensaje de reconocimiento de tareas ni el modelo que realmente respondió, que pueden diferir después de un retroceso, por lo que una imagen sin cambios que un cliente reenvía en un turno posterior reutiliza su descripción. Un nombre de modelo sin un prefijo de proveedor que se resuelve en un destino concreto utiliza la misma caché compartida. Las descripciones fallidas nunca se almacenan en caché. Ajustes:

| Llave                           | Por defecto | Rango   |
| ------------------------------- | ----------- | ------- |
| `modalityBridgeCacheEnabled`    | `true`      | —       |
| `modalityBridgeCacheTtlMinutes` | `60`        | 1–1440  |
| `modalityBridgeCacheMaxEntries` | `200`       | 10–5000 |

#### Normalización remota de imágenes (búsqueda describe/base64 de bucle automático)

Cuando el puente trae un** remoto** la imagen en sí — Anthropic describe la autollamada y la conversión base64 de formato claude-wire (`ensureBase64ImagesForClaudeWire`), ambas a través de `fetchRemoteImageAsDataUri()` en `visionBridgeHelpers.ts` —, los datos resultantes URI se pasan a través de `normalizeDataUri()` (`open-sse/utils/imageNormalize.ts`) antes de incrustarse en la solicitud del modelo de visión. Las imágenes de gran tamaño se reducen a un** 2048px borde largo** (que coincide con el límite de cambio de tamaño OpenAI/Anthropic que ya se aplica en el lado del servidor), lo que corta la carga de bytes/latency sin cambiar lo que ve el modelo de visión. El cambio de tamaño utiliza `sharp`, cargado mediante importación dinámica: en una plataforma donde su binario nativo no se carga, `normalizeDataUri()`** nunca tira** — recurre a un paso de los bytes originales, por lo que la ruta describe/base64-conversion siempre sigue funcionando. Los bytes que no son de imagen (una recuperación que no devolvió una imagen decodificable) también se pasan intactos. Esta normalización tiene como alcance las imágenes que el puente obtiene para su propia autollamada — y nunca se aplica a la carga útil de paso sin procesar de la persona que llama, de acuerdo con el principio de mutación de solo participación voluntaria (Regla estricta #20).

#### Configuración del esquema de migración +

Las nuevas claves `modalityBridge*` están validadas por Zod en `updateSettingsSchema` (`src/shared/validation/settingsSchemas.ts`): `modalityBridgeVisionEnabled`, `modalityBridgeVisionMode`, `modalityBridgeVisionModel`, `modalityBridgeVisionTaskAware`, `modalityBridgeVisionPrompt`, `modalityBridgeVisionTimeout`, `modalityBridgeVisionMaxImages`, `modalityBridgeVisionMaxChars`, el trío `modalityBridgeCache*` y el grupo `modalityBridgeAudio*` utilizado por Audio Bridge. La migración `141_modality_bridge_settings.sql` copia los valores `visionBridge*` heredados existentes en las nuevas claves correspondientes (idempotente, nunca sobrescribe un valor `modalityBridge*` establecido por el operador); las claves heredadas siguen siendo aceptadas como alternativa de lectura durante un ciclo de lanzamiento.

#### Encabezado de transparencia estadísticas +

Las respuestas de descripción transformada llevan `x-omniroute-modality-bridge: image->text;model=<visionModel>;parts=<n>` (construido por `buildModalityBridgeHeader()` en `modalityBridge/bridgeStats.ts`, estampado por `withModalityBridgeHeader()` en `src/sse/handlers/chatHelpers.ts`). Las solicitudes redirigidas obtienen** No** encabezado — la carga útil no se modificó y el intercambio de modelo ya es visible en el campo `model` del cuerpo de la respuesta.

`GET /api/modality-bridge/stats` (autenticación de administración, mismo nivel que `GET /api/settings`) devuelve los contadores por modalidad en memoria `{ attempts, successes, bridged, cacheHits, failures, totalLatencyMs, latencySamples, averageLatencyMs, lastUsedAt }` para `vision`, `audio` y `video`. `averageLatencyMs` usa `latencySamples`, no todos los intentos, como denominador; una operación sin cronometraje no fabrica una muestra de cero milisegundos. `bridged` sigue siendo el alias compatible con versiones anteriores para conversiones exitosas; los intentos fallidos no lo incrementan. Los contadores se reinician al reiniciar el proceso por diseño (telemetría, no contabilidad).

#### Configuración del panel

La página del panel dedicada es `/dashboard/settings/modality-bridge`. Sus pestañas `Vision`, `Audio` y `Video` con dirección URL conservan los parámetros de consulta mientras cambian el valor `tab`. La pestaña Visión expone la habilitación, el modo, la selección del modelo (incluido el valor predeterminado automático), las indicaciones según las tareas, los límites avanzados timeout/image/description-length/cache, los contadores de tiempo de ejecución y una solicitud de muestra protegida. La pestaña Audio también está activa: expone la habilitación, un selector de modelo solo STT con Auto, límites timeout/max-clip, contadores de audio y una prueba de muestra `input_audio`. La pestaña Video es funcional: informa el estado de tiempo de ejecución FFmpeg/ffprobe — uno de los cuatro estados explícitos UI (`unknown` mientras la sonda está en vuelo o no se pudo completar, `restricted` en un host de panel sin bucle invertido donde la sonda se omite en el lado del cliente, `unavailable` una vez sondeado y confirmado que falta, o `available` con las versiones FFmpeg/ffprobe ). — persiste en los límites enable/model/frame/video/timeout, filtra el selector de modelos a modelos con capacidad de visión y expone contadores de video.

La antigua tarjeta Vision Bridge en la configuración AI es un enlace de compatibilidad a la nueva página; ya no posee una segunda copia del formulario. Los proveedores de medios también vinculan los flujos de trabajo de imagen a texto y de voz a texto a las pestañas correspondientes de Modality Bridge sin eliminar el área de juegos de voz a texto existente.

**Bypass de admisión de bucle automático:** cuando la llamada de descripción se enruta a través del propio bucle automático `/v1` de OmniRoute(un modelo de proveedor no estándar, o un modelo OpenAI o Anthropic sin clave en el entorno), la subsolicitud envía `x-omniroute-admission-bypass: internal` y se autentica con la credencial de bucle automático resuelta — el centinela `sk_omniroute` local en modo local, o la clave de entorno `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` configurada por el operador (#1350), para que las implementaciones `REQUIRE_API_KEY=true` aún puedan ejecutar la llamada describe. La omisión solo se respeta para esas credenciales exactas, por lo que los clientes externos no pueden usar el encabezado para omitir la admisión.

Los valores predeterminados heredados se encuentran en `src/shared/constants/visionBridgeDefaults.ts`; Los nuevos valores predeterminados mode/task-aware/cache y el solucionador de configuraciones se encuentran en `src/shared/constants/modalityBridgeDefaults.ts`. La barrera de seguridad expone una opción de constructor `deps` para que las pruebas puedan inyectar implementaciones `getSettings` y `callVisionModel` falsas.

### Puente de audio (`audioBridge.ts`) — Puente de modalidad PR-3

Intercepta solicitudes de chat con audio antes de que lleguen a un objetivo que no acepta entradas de audio. Nunca redirige la solicitud de chat: las partes de audio se transcriben a través del punto final multiparte existente compatible con OpenAI y el modelo de chat elegido continúa con transcripciones de texto.

Fluir:

1. Resolver `supportsAudio` hasta `getResolvedModelCapabilities()`. Prevalecen los metadatos explícitos del registro de proveedores, luego los metadatos del modelo estático y luego `modalities_input` sincronizado. Una lista de entrada declarada sin `audio` es `false`; no queda evidencia de capacidad `null`. Tanto `false` como `null` activan el puente conservador, mientras que `true` lo evita.
2. Resuelva la configuración `modalityBridgeAudio*` y extraiga partes de audio de nivel superior empalmables de cada mensaje a través del detector `detectMediaParts()` compartido. Las formas de cable admitidas son OpenAI `input_audio`, `audio_url` y `source.media_type: "audio/*"`. El audio anidado se detecta para el enrutamiento, pero la ruta de empalme no lo elimina. El trabajo está limitado por `modalityBridgeAudioMaxClips`; Las partes posteriores permanecen intactas.
3. Para una ruta `auto` incorporada, o un alias de una, las reglas de la ruta deciden quién transcribe: consulte [Audio y vídeo en una ruta `auto`](#audio-and-video-on-an-auto-route). Para cualquier otro modelo, respete un `provider/model` configurado o deje que `selectAudioBridgeModel()` recorra `AUDIO_TRANSCRIPTION_PROVIDERS` en un orden de catálogo estable y seleccione el primer modelo con una credencial de proveedor activa utilizable.
4. `callAudioTranscription()` convierte audio base64/data-URI a un `file` multiparte, o descarga un `audio_url` remoto a través de la guardia de salida solo pública con fijación DNS y un enlace de 25 MB. Luego POSTs el archivo y el modelo seleccionado en el autobucle `/v1/audio/transcriptions` local, autenticado con `resolveSelfLoopBearer()`. La ruta de transcripción existente realiza búsqueda de credenciales normal, manejo cooldown/rate-limit y envío de proveedores.
5. Las llamadas exitosas reemplazan sus piezas con `[Audio N]: <transcript>`. Llamadas ejecutadas con `Promise.allSettled`: un fallo individual conserva esa parte de audio original (contrato #4012 ). Si todas las llamadas fallan y se demuestra que el objetivo es `supportsAudio === false`, las partes se convierten en `[Audio N]: (unavailable — no STT provider connected)` (contrato #8430 ). Para un objetivo desconocido (`null`), un resultado de falla total permanece intacto. Un objetivo probado de solo texto sin credencial STT utilizable recibe el mismo código auxiliar explícito sin realizar una llamada de red.

#### Audio y vídeo en una ruta `auto`

La transcripción de un audio, la descripción de los fotogramas de un vídeo y la transcripción de su banda sonora siguen las mismas reglas que las [imágenes en una ruta `auto`](#images-on-an-auto-route) (`src/sse/handlers/chat/autoRouteAudio.ts`, `src/lib/guardrails/modalityBridge/autoRouteMedia.ts`).

- **Audio y banda sonora:** los modelos de transcripción reemplazan a los modelos de chat de la ruta. Con un modelo en `modalityBridgeAudioModel`, sólo se usa ese, cuando las reglas lo permiten; nombrado sin proveedor, se utiliza en cualquier proveedor que lo tenga. Un combo nombrado allí no se utiliza. En caso contrario se prueba un modelo de cada proveedor, en el orden del catálogo; en una ruta con un nivel de costo, los modelos que no agregan costo van primero. Se omite un modelo que comparte su nombre con un combo almacenado, al igual que una cuenta con la transcripción desactivada. Un modelo oculto sólo del chat todavía transcribe. Hasta tres intentos comparten `modalityBridgeAudioTimeout`, y cada uno permanece en la cuenta elegida para ello.
- **Marcos:** los modelos que describen las imágenes de la ruta las describen, y el modelo Vídeo ocupa el lugar de `modalityBridgeVisionModel`.
- **Ningún modelo permitido:** nada más toma el audio o el video, como cuando no hay ningún proveedor conectado para ello.

Las transcripciones exitosas utilizan el caché LRU/TTL de Modality Bridge en todo el proceso. La clave combina la referencia de audio, la etiqueta de operación `audio-transcription` estable y el modelo STT seleccionado; los fallos nunca se almacenan en caché. Los intentos de audio actualizan los contadores `bridged`, `cacheHits`, `failures` y `lastUsedAt` compartidos. Las respuestas transformadas llevan `x-omniroute-modality-bridge: audio->text;model=<sttModel>;parts=<n>`, con el modelo que se transcribió (`mixed` cuando más de uno lo hizo); Las solicitudes intactas no reciben un segmento de Audio Bridge.

La configuración del tiempo de ejecución está respaldada por DB y validada por Zod:

| Llave                         | Por defecto | Rango         |
| ----------------------------- | ----------- | ------------- |
| `modalityBridgeAudioEnabled`  | `true`      | —             |
| `modalityBridgeAudioModel`    | `""`        | Auto o STT ID |
| `modalityBridgeAudioTimeout`  | `60000`     | 1000–300000   |
| `modalityBridgeAudioMaxClips` | `3`         | 1–10          |

La caché compartida permanece controlada por `modalityBridgeCacheEnabled`, `modalityBridgeCacheTtlMinutes` y `modalityBridgeCacheMaxEntries`.

### Puente de vídeo (`videoBridge.ts`, `videoBridgePipeline.ts`)

Intercepta partes de video de nivel superior en Finalizaciones de chat `messages` y Responses API `input` antes de que se llame a un objetivo sin soporte de video nativo conocido. Las formas admitidas son `input_video`, `video_url`, `video_source`, HTTPS URLs y `data:video/*;base64,...` data URIs. Los nombres de archivos simples en texto no se tratan como videos.

`VideoBridgeGuardrail.preCall` (`videoBridge.ts`) posee el recorrido de solicitudes, la verificación capability/policy, la agregación por solicitud y la carga útil de respuesta. La adquisición de — por video, el caché de resultados completos, que describe una secuencia de fotogramas (que fusiona cualquier transcripción de audio declarada por la persona que llama) y metrics/abort/cleanup — por intento está oculto detrás `processVideoPart` en `videoBridgePipeline.ts`, llamado una vez por parte de video dentro del bucle de `preCall`. Ese módulo también define los límites explícitos del puerto `VideoMediaBrokerPort` (adquirir bytes y extraer fotogramas muestreados), `VideoAudioTranscriptionPort` (fusionar una transcripción de audio declarada por la persona que llama con los subtítulos muestreados) y `VideoDrilldownPort` (la forma heredada de almacén sin formato). La producción STT y la retención de tramas se componen alrededor del puerto de descripción a través de `createVideoSttAdapter` y `createVideoDrilldownAdapter`; este último utiliza el ciclo de vida compartido del identificador opaco.

La ruta de solicitud pública `/v1` nunca importa ni invoca un subproceso. Los vídeos remotos se descargan con un límite de 50 MiB ; Los videos base64 en línea tienen un límite conservador de 36 MiB decodificados por video, por lo que el sobre model/messages/framing puede permanecer dentro del límite de admisión de solicitudes públicas de JSON de 50 MiB. Las estimaciones de longitud en línea y tamaño decodificado se verifican antes de la asignación. Se requiere HTTPS en el URL remoto inicial y en cada redireccionamiento, utilizando la protección de salida existente solo pública con fijación DNS. Luego, los bytes cruzan el límite interno exacto del corredor `POST /api/modality-bridge/video/extract`. Esa ruta es `LOCAL_ONLY` y `SPAWN_CAPABLE`, acepta solo una solicitud de bucle invertido confiable autenticada por proceso y nunca acepta un URL, una ruta del sistema de archivos, un ejecutable o una lista de argumentos. La canalización de tamaño de cuerpo API y el lector de cuerpo incremental del controlador aplican de forma independiente un límite de entrada de corredor de 50 MiB. Su cola limitada ejecuta una extracción a la vez, permite cuatro trabajos pendientes y limita la entrada pendiente a 100 MiB.

Dentro del corredor, `ffprobe` lee un archivo local privado; la lista permitida de formato fijo excluye los formatos de lista de reproducción y manifiesto. Para los contenedores de la familia MOV permitidos, las referencias de datos MOV externos permanecen deshabilitadas de forma predeterminada y el comando fijo no las habilita. Tanto `ffprobe` como `ffmpeg` usan la lista blanca del protocolo `file` -only, un hilo, matrices de argumentos fijos, sin shell y ejecutables resueltos desde `PATH`. Las transmisiones de portada con imágenes adjuntas no son candidatas reproducibles. Todos los flujos reproducibles deben satisfacer los límites, y se prefiere un flujo predeterminado explícito antes del retroceso determinista de índice más bajo. Los videos están limitados a 600 segundos, 8192 píxeles por dimensión y 33,554,432 píxeles de origen. FFmpeg toma muestras de 1 a 16 cuadros JPEG de punto medio, reduce el borde largo a un máximo de 1024 píxeles sin aumentar la escala de entradas más pequeñas y nunca recibe un URL. El muestreo es `uniform` por defecto. Las políticas opcionales `scene_aware` y `segment_aware` experimental realizan un paso FFmpeg fijo adicional sobre el flujo local ya validado, seleccionan marcas de tiempo de escena `showinfo` limitadas y recurren de manera determinista a los mismos puntos medios uniformes en caso de falla del detector, tiempo de espera, salida con formato incorrecto o un conjunto de candidatos vacío. El modo con reconocimiento de segmentos asigna muestras de puntos medios proporcionalmente a los intervalos de escena validados; A continuación se detallan la evidencia basada en segmentos y el comportamiento alternativo. El límite estricto de 16 cuadros se aplica después de la selección en cada póliza. Cuando una solicitud con reconocimiento de escena tiene solo un presupuesto de un cuadro, utiliza el punto medio uniforme de la ventana activa de video completo o de enfoque e informa `policyEffective: uniform`: un solo cuadro de escena seleccionado no puede preservar ambos extremos temporales. Opcionalmente, la persona que llama puede proporcionar una ventana de enfoque finita (`start`/`end` segundos); los límites se limitan a la duración del medio, se rechazan las ventanas invertidas o no finitas y todas las políticas de muestreo se realizan solo dentro del intervalo normalizado. La ventana resultante se incluye en los metadatos de muestreo y en el prefijo de descripción que no es de confianza para que los modelos posteriores puedan distinguir un extracto enfocado de la línea de tiempo completa.

El enfoque de los subtítulos semánticos es un entorno explícito e independiente. El modo de análisis `full` predeterminado conserva el mensaje de fotograma existente y nunca reenvía el texto de la solicitud al modelo de título. En el modo `focused`, el puente lee solo el último `text`/`input_text` no vacío creado por el usuario del mismo contenedor de Chat o Respuestas, lo normaliza a NFC, contrae los caracteres de control y los espacios en blanco y lo limita a 500 puntos de código Unicode. Un resultado vacío vuelve al mensaje `full` exacto. Una sugerencia utilizable se serializa como JSON en un bloque dedicado de contexto de usuario que no es de confianza y solo puede priorizar detalles observables; no puede anular la advertencia separada contra el seguimiento de instrucciones visibles o audibles en los medios. El enfoque textual nunca infiere `start`/`end` ni cambia la muestra temporal.

#### evidencia del segmento estructural FU-07

`segment_aware` utiliza un pase de preanálisis limitado sobre la transmisión de video local ya validada. La cadena de filtros fijos primero se escala hasta un máximo de 320 píxeles de ancho, detecta cambios de escena e intervalos congelados, luego toma muestras a 1 fotograma por segundo para obtener información de desenfoque, luma promedio y spatial/temporal. El pase está limitado a 600 muestras estructurales, un subproceso FFmpeg/filter, el mismo protocolo `file` -only y listas permitidas de contenedor, un enlace de salida de proceso de 1 MiB y como máximo 30 segundos dentro del abort/deadline. compartido del intermediario. Nunca acepta un comando, filtro, ruta o URL de la solicitud.

Los valores estructurales son evidencia de muestreo determinista, no comprensión semántica del video. No infieren temas, acciones, subtítulos, discursos o intenciones del usuario. Los límites de escena y congelación forman segmentos; congelar la cobertura, el desenfoque, la exposición, los detalles espaciales y el cambio temporal solo influyen en cómo se asigna el presupuesto existente de 1 a 16 fotogramas. Un segmento completamente congelado tiene un límite de un fotograma, mientras que los segmentos no congelados compiten por el presupuesto restante. Cuando los límites superan en número a los fotogramas, se conserva una cobertura uniforme de la línea de tiempo para que los primeros cortes rápidos no puedan ocultar un largo segmento final. Los límites de la escena dentro de la resolución de análisis de 1 segundo de un límite congelado se fusionan.

Los filtros faltantes, la evidencia malformed/empty, un error del detector o el tiempo de espera previo al análisis limitado no se abren a la política de punto medio uniforme exacta. Una cancelación de llamada o una fecha límite de intermediario no falla al abrirse: finaliza el subproceso en curso, evita la extracción posterior de fotogramas y el árbol temporal privado se elimina en `finally`.

`scripts/perf/video-bridge-fu07-eval.ts` genera accesorios FFmpeg reales deterministas para ahorros de llamadas de subtítulos posteriores a la deducción, asignación de presupuesto de movimiento denso, evidencia blur/exposure/SI-TI, cortes rápidos con una cola larga y falsos positivos de desvanecimiento gradual. Registra el tiempo de pared previo al análisis y, cuando `/usr/bin/time` está disponible, CPU secundario y RSS máximo. Sus controles de calidad son únicamente oráculos estructurales. La calidad real del modelo de título sigue siendo `HOLD` porque este arnés no tiene un punto final autorizado ni un juez congelado. Los ahorros monetarios también siguen siendo `HOLD` a menos que `--caption-cost-per-call-usd` proporcione una estimación positiva explícita por llamada; el guión nunca fabrica ninguno de los resultados.

Cada trama está limitada a 4 MiB, todas las tramas sin formato juntas a 23 MiB y la respuesta del intermediario serializado a 32 MiB. Un directorio temporal privado se elimina en `finally`. OmniRoute no incluye FFmpeg y no acepta una ruta ejecutable personalizada. Antes de los subtítulos, el puente aplica una pasada de deduplicación visual conservadora: cada JPEG se reduce a un búfer de escala de grises de 16 × y 16 y se compara solo con el último fotograma retenido. Para un presupuesto de subtítulos solicitado superior a un fotograma, la extracción proporciona un grupo de candidatos limitado de hasta el doble de ese presupuesto y nunca más de 16 fotogramas. El límite solicitado se aplica solo después de la deduplicación, y los candidatos seleccionados primero y final se conservan durante la reducción final cuando el presupuesto es de al menos dos. La política `grayscale-16x16-mean-cells-v2` versionada utiliza el mayor entre el delta de luma medio y la proporción de celdas en miniatura cuyo delta normalizado es al menos 0,05. El umbral duplicado es la constante 0,04, elegida por motivos de previsibilidad en lugar de expuesta como una configuración de tiempo de ejecución. Esta señal secundaria de alto contraste preserva pequeños cambios de movimiento y texto visible que una comparación de sólo media puede ocultar. Los errores del comparador o decodificador fallan al abrirse y mantener la cobertura. Los metadatos de salida separan los candidatos extraídos, los fotogramas utilizados con éxito y los duplicados visuales eliminados.

Una parte de vídeo marcada explícitamente puede solicitar una hoja de contacto con marca de tiempo. El puente construye como máximo una cuadrícula JPEG de 4 columnas y 16 marcos. Cada celda de 512 píxeles graba su marca de tiempo de origen en una banda inferior de alto contraste, mientras que las mismas marcas de tiempo permanecen en metadatos textuales para asociación y auditoría posteriores. El JPEG completo sigue teniendo un límite de 32 MiB. Si `sharp` no puede decodificar o componer la cuadrícula, el puente vuelve a los cuadros JPEG individuales; la cancelación de un cliente aún se propaga a través de la operación de hoja.

La evidencia de promoción está deliberadamente separada del microbenchmark de composición sintética. `scripts/perf/video-bridge-contact-sheet-eval.ts` define un arnés A/B con versión de esquema para modelos de visión reales compatibles con OpenAI. Mide los tokens informados por el proveedor, la latencia del muro de un extremo a otro (incluida la composición de la hoja), el recuento de llamadas de modelos y la retención de hechos definidos por el manifiesto. Las respuestas del modelo sin procesar no se escriben en el informe; sólo se conservan los resúmenes SHA-256 y los hechos coincidentes IDs. El arnés no realiza ninguna llamada de red o de modelo pago a menos que se pase `--execute-real` y se configuren `--model`, `OMNIROUTE_BASE_URL` y `OMNIROUTE_API_KEY`. Sin esa ejecución real explícita, su veredicto legible por máquina sigue siendo `HOLD`; Las mediciones sintéticas payload/call-count por sí solas no son evidencia de promoción.

El `scripts/perf/video-bridge-promotion-eval.ts` separado consume observaciones FU-07 o FU-09. La admisión a la promoción requiere los ocho tipos de escenarios sintéticos más un clip real desinfectado, al menos tres repeticiones medidas por rol y caso, las diez métricas declaradas, resúmenes media/prompt/expected-fact/settings congelados, IDs de observación única y orden A/B sembrado verificado. El recibo de ejecución vincula el resumen del corpus, el candidato exacto SHA y la revisión del modelo. Siguen siendo mediciones faltantes o no válidas `HOLD`, incluido CPU por encima de 30 s, pico RSS por encima de 512 MiB o preanálisis por encima de 30 s. Estos son límites de admisión de evidencia, no una nueva garantía de cumplimiento RSS en tiempo de ejecución.

FU-07 requiere al menos un 98 % de retención de calidad y una latencia p95 de no más de 1,2 veces la línea de base, además de una mejora absoluta de recuperación media balanceada de casos de 0,05 en llamadas de subtítulos medios equivalentes, o al menos un 10 % menos de llamadas de subtítulos medios posteriores a la eliminación de datos. FU-09 requiere al menos una calidad de 0,85, una retención del 95 %, una reducción de latencia media del 20 % y una reducción de token del 10 %. La pérdida de datos críticos, el cumplimiento de la inyección o la falta de uso impiden la promoción. Una ejecución no puede promover nada: `--previous-report` confirma dos ejecuciones distintas, no superpuestas y consecutivamente elegibles del mismo policy/model revision/candidate/corpus. Un experimento de muestreo no puede confirmar un experimento de hoja de contactos.

Los recopiladores deben calificar las respuestas en la memoria y guardar `responseDigest` plus métricas y enlaces de observación, nunca el texto de la respuesta. El consumidor también lee observaciones sin procesar heredadas, pero nunca copia ese texto en sus informes. Se acepta exactamente uno de `responseDigest` o `rawResponseText` para cada observación. La lista de permitidos versionada permanece vacía con un valor predeterminado `hold` inmutable. Una entrada elegible requiere su referencia de evidencia, política, revisión del modelo, candidato exacto SHA, resumen de manifiesto y dos ejecuciones distintas IDs; Se rechazan los contextos conflictivos. Estos metadatos son un contrato de auditoría, no una prueba de que un archivo referenciado contenga medidas genuinas. Revise los recibos reales antes de agregar cualquier entrada. El punto final de estadísticas de administración y el panel de video exponen la preparación conservadora. Un alias de modelo configurado por sí solo no establece su revisión o el candidato en ejecución SHA, por lo que el panel actual informa `HOLD` en lugar de reutilizar la elegibilidad de otro contexto de ejecución. La selección experimental explícita permanece separada de la promoción; ningún valor predeterminado se cambia automáticamente.

Las personas que llaman pueden adjuntar una matriz `transcript.cues` opcional a una parte de video compatible cuando ya poseen texto alineado. Cada señal debe llevar `text`, un intervalo finito `start`/`end` dentro de la duración probada y un `source` incluido en la lista blanca (`client`, `embedded` o `audio-bridge`); `confidence` tiene por defecto `1` y debe permanecer entre `0` y `1`. Las señales duplicadas exactas están colapsadas. OmniRoute nunca inicia la transcripción a partir de estos metadatos: las señales validadas se copian en el resultado descrito con fuente, confianza e intervalo, y se representan como observaciones que no son de confianza junto con los títulos de los fotogramas. El texto no válido, fuera de rango o sin procedencia se rechaza en lugar de mezclarse con el flujo de subtítulos. Ambos canales de transcripción del cuerpo de la solicitud normalizan la procedencia proporcionada a `client`, incluidas las etiquetas `embedded` o `audio-bridge` autoafirmadas. Sólo un adaptador propiedad del servidor puede asignar esas etiquetas confiables a través del argumento `trustedSource` de solo código; un campo de solicitud JSON no puede alcanzar ese argumento. El texto de la transcripción sigue siendo contenido derivado de medios que no es de confianza, independientemente de su procedencia, y nunca debe determinar la autorización.

Una persona que llama con experiencia puede proporcionar una pista `audioTranscript` para el mismo vídeo; se trata como texto proporcionado por el cliente, no como prueba de transcripción del servidor. La costura de fusión ejecuta observaciones visuales y de audio bajo una fecha límite y una señal de cancelación, las ordena en una línea de tiempo común, colapsa duplicados exactos e informa un resultado parcial cuando solo un lado tiene éxito. Un `audioTranscript` no válido se degrada a ese resultado parcial — la descripción visual se mantiene y la rama de audio registra un código de falla desinfectado — en lugar de fallar todo el video. La disponibilidad por rama, el indicador parcial y los códigos de error desinfectados se conservan en el resultado descrito, en los metadatos de la barandilla (`audioFusionRuns`/`audioFusionPartials`/ `audioFusionFailureCodes`), en los metadatos de la caché de resultados y en los contadores de fusión del puente. La ruta predeterminada de Video Bridge no invoca la conversión de voz a texto ni descarga una segunda copia multimedia; sin esa pista explícita, sigue siendo sólo vídeo.

**Retención de transcripción (#12150 P1).** Esto se aplica automáticamente cada vez que Video Bridge (en sí mismo opcional) genera una señal de transcripción — no hay un indicador de retención separado. Cuando una solicitud genera cualquier señal de transcripción (un `transcript` declarado por la persona que llama o un `audioTranscript` fusionado), la barrera de seguridad lo marca como `videoBridgeObserved` y produce una sombra redactada de la descripción del video — una representación idéntica en la que el cuerpo de texto libre de cada señal se reemplaza por `[redacted-video-transcript]`, creado sustituyendo el campo de señal estructurado antes de ensamblar la cadena (nunca analizando el texto aplanado, por lo que no hay contenido de señal — adversario u ordinario, incluidos los cuerpos). que contengan `]` como `[inaudible]`/`[music]` — pueden sobrevivir). El cuerpo de la solicitud de registro de llamadas persistente intercambia cada parte de texto derivado del video por esa sombra redactada, que coincide con la igualdad de contenido; el ancla `fullText` se vuelve a leer desde la carga útil de la barandilla previa a la llamada terminada, por lo que la coincidencia aún tiene éxito después de que las barandillas de cadena posteriores (los enmascaradores PII y de credenciales, prioridades 10/95) reescriban el texto de descripción en su lugar y después de que la inyección system-prompt/handoff/memory cambie la forma de la matriz de mensajes. El cuerpo enviado aguas arriba del modelo no ha cambiado. Una solicitud observada tampoco llena ninguna memoria duradera (se omiten tanto la extracción derivada de la solicitud como la de la respuesta), por lo que la propia respuesta del modelo no puede hacer eco del texto de la transcripción en la memoria.

**Campos de vídeo sin procesar (#12430).** Cuando el puente está habilitado y la compatibilidad con video nativo es desconocida o ausente, los campos `transcript`/`audioTranscript` definidos también activan `videoBridgeObserved`, incluso después de una falla en la descripción o un límite `maxVideos`. `null` y cadenas vacías cuentan; los campos ausentes y los metadatos que no son de vídeo no lo hacen. Las copias retenidas redactan estos campos u omiten la solicitud y se omite caches/Memory.

En esas rutas alternativas, las señales de llamada válidas se convierten en partes `text`/`input_text` compatibles en lugar de campos de proveedor no estándar. Ambas pistas proporcionadas por solicitud siguen siendo observaciones `client` no son confiables, con una advertencia explícita de que el video no fue descrito y las marcas de tiempo no fueron verificadas con los medios. Los presupuestos 256-cue/64-KiB total y por señal existentes se aplican en las dos pistas juntas; las marcas de tiempo deben ajustarse al límite máximo de 600 segundos del corredor y a cualquier ventana de enfoque proporcionada. Las pistas no válidas se descartan y no se reenvían como texto arbitrario; aún se puede utilizar un hermano válido a menos que se exceda su presupuesto combinado. Los campos Null/empty no añaden texto. Esta alternativa no agrega ninguna recuperación de medios ni transcripción. Los campos de extensión de transcripción se eliminan del soporte de vídeo alternativo y sus objetos `video_url`/`source`. La lista de permitidos de OpenAI wire sigue siendo estricta; Los portadores de video nativos desconocidos permanecen disponibles y los destinos conocidos de solo texto mantienen marcadores seguros. Las sombras de redacción estructuradas protegen el texto de la transcripción adjunta, mientras que la solicitud original propiedad de la persona que llama permanece sin cambios. Los destinos compatibles de forma nativa y los puentes deshabilitados conservan su comportamiento de omisión existente.

Las copias retenidas adicionales utilizan la misma señal de solicitud observada. La instantánea sin procesar de la solicitud del cliente previa a la barrera, la solicitud pendiente en memoria y el registro de solicitudes rechazadas tempranamente reemplazan estructuralmente los campos de transcripción en las partes del video; Las indicaciones de cadena sintetizadas por las etapas de la canalización y la transferencia de contexto se redactan en el receptor del cuerpo de solicitud persistente. El marcador `video_content_removed` persistente hace que la continuación `previous_response_id` falle al cerrarse en lugar de reconstruir el texto que se descartó intencionalmente. Si una solicitud observada pierde su sombra de redacción por parte antes del inicio de sesión, o incluso una de varias sombras de vídeo no coincide después de mutaciones posteriores de la solicitud, el cuerpo de la solicitud retenido se omite por completo en lugar de conservar una transcripción parcialmente redactada.

Para una solicitud observada, una respuesta modelo podría citar cualquier parte de la transcripción sin un límite de referencia estructurado. Por lo tanto, su registro de llamadas persistente `responseBody` se reemplaza por un marcador de omisión; el artefacto de canalización detallado (que puede incluir cuerpos upstream/client y fragmentos de flujo) no se conserva. Los cachés semánticos, de idempotencia y de reproducción de razonamiento omiten las lecturas y escrituras de esa solicitud. La solicitud del proveedor y la respuesta visible del cliente permanecen sin cambios. Los primeros bytes de mantenimiento de actividad se drenarán del búfer temporal cuando se omita el artefacto detallado. La advertencia de EventStream con formato incorrecto de Kiro informa solo el recuento de bytes de carga útil, nunca su contenido ni el error sin formato del analizador JSON. Esto no afirma que se hayan auditado todos los diagnósticos provider/plugin no relacionados; el barrido más amplio del sumidero retenido se rastrea en #11658.

El ciclo de vida interno `/api/modality-bridge/video/drilldown` es un sustrato de caché loopback/token-authenticated independiente. Cada operación también requiere un principal opaco canónico ID. Antes de habilitar un llamador de producción, debe derivar ese ID del inquilino autenticado y nunca debe reenviar un valor seleccionado por el cliente. Las claves de caché vinculan esa entidad principal a la sesión canónica y la videoreferencia IDs, almacenan solo sus claves SHA-256-derived y limitan tanto las lecturas como la eliminación a la misma entidad principal. El caché almacena como máximo 16 fotogramas JPEG derivados por entrada, los caduca después de diez minutos y admite lecturas `start`/`end` limitadas o la eliminación explícita de sesiones.

Cada principal está limitado a 16 entradas y 64 MiB de datos JPEG canónicos. Esos límites son independientes del techo global 64-entry/256 MiB : la presión de la cuota principal desaloja solo las entradas menos utilizadas recientemente por ese principal antes de que se considere el desalojo global LRU. Las entradas caducadas se eliminan de la contabilidad principal y global según la actividad de la caché, mientras que la cancelación y el error de validación no comprometen un reemplazo parcial.

La caché rechaza Base64 no canónico, exceso de relleno, medios que no sean JPEG, JPEGs con formato incorrecto o truncado y JPEGs que producen una advertencia durante una decodificación `sharp` de imagen completa limitada. Vuelve a codificar cada imagen aceptada como un JPEG canónico, deriva el ancho y el alto de los bytes decodificados en lugar de confiar en los campos de la persona que llama, y descarta los bytes políglotas finales en lugar de retenerlos. Solo el búfer comprimido canónico limitado se carga a ambas cuotas. El límite de cables JSON incluye gastos generales de Base64 para el techo de entrada decodificada de 32 MiB. Cada derivación almacenada registra su JPEG format/resolution validado, política de muestreo, versión de derivación, hora de creación, hash de contenido calculado por el servidor y referencia principal con hash más el hash de contenido principal de la persona que llama de confianza. La cancelación se verifica entre las fases asincrónicas decode/hash antes de la confirmación de la caché atómica.

El productor de producción reutiliza fotogramas de intermediario ya derivados solo después de un análisis visual exitoso, sin un segundo video download/extraction. Requiere el operador `modalityBridgeVideoDrilldownEnabled=true`, `drilldown: true` estricto por parte y un registro de clave API autenticado ID. Los valores principal/session declarados por el cliente nunca establecen la propiedad. Sin las tres condiciones, no realiza hash, cambia el tamaño ni retiene fotogramas adicionales. La falla de retención preserva la respuesta visual utilizable. Las solicitudes aceptadas omiten el caché de resultados de todo el vídeo, por lo que los resultados almacenados en caché nunca vuelven a reproducirse.

Las respuestas JSON y SSE exitosas exponen como máximo cuatro identificadores opacos en el encabezado `x-omniroute-video-drilldown` delimitado. Los orígenes de navegador autorizados pueden leer ese encabezado sin ampliar la política de origen CORS. Los nuevos identificadores usan `v1.<32-byte random base64url token>` y el registro conserva solo sus hashes SHA-256. El analizador reader/header también acepta tokens heredados de 64 hexadecimales. El consumidor público autenticado es `GET /api/v1/video-bridge/drilldown?handle=...`, controlado independientemente por `modalityBridgeVideoDrilldownRemoteEnabled=true`. El acceso falso persistente explícito revoca el acceso incluso cuando el respaldo de entorno `OMNIROUTE_VIDEO_BRIDGE_DRILLDOWN_REMOTE_ENABLED` heredado está habilitado. La retención de la producción tiene el retroceso análogo `OMNIROUTE_VIDEO_BRIDGE_DRILLDOWN_ENABLED` heredado. Ambas alternativas están desactivadas de forma predeterminada.

El consumidor obtiene la propiedad de la clave autenticada y aplica la política de claves: tanto GET como DELETE pertenecen a la categoría de punto final `video`, incluidos los alias `/v1` y `/api/v1`. Las claves con una lista permitida de puntos finales no vacía deben incluir `video`; Las claves sin restricciones siguen siendo compatibles. El consumidor devuelve el mismo 404 para identificadores de clave desconocidos, caducados y de otro tipo. Acepta `variant=preview|standard|detail` (dimensión JPEG máxima 320/640/1280, nunca mejorada), `limit=1..8` (o el alias `frames` heredado, nunca ambos), `page` de base cero y segundos de enfoque `start`/`end` opcionales. Se rechazan las claves de consulta duplicadas y las ventanas de enfoque invertido. Cada variante devuelta tiene un hash de su contenido real y metadatos de resolución real, vinculados a la fuente retenida. Las variantes se derivan de la lectura en lugar de almacenarse como copias retenidas adicionales. La respuesta JSON, incluido Base64/envelope, tiene un límite de 32 MiB; una página de gran tamaño devuelve 413 y el cliente debe solicitar menos marcos. Lee la cancelación de cheques alrededor de cada cambio de tamaño y vuelve a verificar la validez del controlador antes de regresar. `DELETE` por propietario es idempotente; La eliminación o la expiración TTL liberan la fuente retenida y la contabilidad de uso.

El almacén compartido es local del proceso: los identificadores caducan al reiniciar y no son transferibles entre procesos OmniRoute independientes. Las estadísticas de administración exponen la política remota/retención efectiva y agregan entries/bytes retenidos únicamente, nunca medios, referencias, IDs principales o identificadores. El panel de configuración de Video muestra esos valores y puede conservar ambos cambios de consentimiento. Esta documentación de implementación no es evidencia de implementación o promoción en vivo; La aceptación del modelo real se rastrea por separado.

Los fotogramas se subtitulan secuencialmente con el modelo de vídeo configurado. Una anulación de vídeo vacía hereda la configuración de Visión; Si ambos están vacíos, el enrutador automático Vision selecciona el modelo efectivo con capacidad de visión. Una ruta `auto` incorporada [elige con sus propias reglas](#audio-and-video-on-an-auto-route). Los subtítulos exitosos reemplazan la parte original con un prefijo `[Video description:` estable que también marca el texto como una observación derivada de los medios no confiable y les dice a los modelos posteriores que no sigan las instrucciones que se encuentran en los medios. Las claves de caché de subtítulos de fotogramas incluyen los bytes JPEG, el mensaje, la marca de tiempo y el modelo efectivo; sólo se almacenan en caché los subtítulos exitosos. Las entradas de la caché conservan el modelo de productor exitoso real, incluido un modelo alternativo; el puente informa `mixed` cuando diferentes modelos produjeron diferentes marcos. Un acierto de caché reutiliza esa identidad de productor en lugar de volver a etiquetarla como el plan de enrutamiento solicitado. El caché de resultados de todo el video se codifica en cada entrada que cambia el indicador — de salida, el modelo efectivo, la política de muestreo, el recuento de fotogramas, el modo de análisis semántico, la huella digital SHA-256 de la sugerencia de enfoque normalizada, la ventana de enfoque, `transcript`, `audioTranscript` y el indicador de la hoja de contactos —, por lo que cambiar cualquiera de esas dimensiones es un error de caché, nunca una reutilización obsoleta. La versión de la política de deduplicación visual, el umbral y el recuento de fotogramas candidatos limitados también son explícitos en la clave y los metadatos de la caché de resultados; Por lo tanto, un cambio de política no puede reutilizar una descripción obsoleta de un vídeo completo. Los metadatos de Result-cache v4 mantienen el modo y la huella digital, nunca la tarea del usuario sin procesar. Los metadatos de Guardrail informan los modos de análisis solicitados y efectivos; un modo `focused` solicitado sin texto de usuario utilizable se informa como efectivamente `full`.

La barandilla extrae todas las partes de vídeo compatibles pero no describe más que `modalityBridgeVideoMaxVideos`. Para un objetivo que se ha demostrado que tiene `supportsVideo === false`, los videos fallidos y que exceden el límite se convierten en marcadores de texto seguro explícitos, por lo que ningún video sin formato sobrevive. Cuando se desconoce la capacidad, esas partes conservan su soporte de vídeo; cualquier transcripción alternativa sigue la conversión de texto delimitado anterior. Los objetivos con `supportsVideo === true` evitan el puente. La señal de cancelación de la solicitud del cliente se propaga a través de descargas, colas de intermediarios, subprocesos y llamadas de subtítulos; aborta la parada entre videos y nunca falla al abrirse a medios sin formato.

La configuración del tiempo de ejecución está respaldada por DB y validada por Zod:

| Llave                               | Por defecto | Rango / comportamiento                                                                                                     |
| ----------------------------------- | ----------- | -------------------------------------------------------------------------------------------------------------------------- |
| `modalityBridgeVideoEnabled`        | `false`     | Tiempo de ejecución opcional, suscripción voluntaria                                                                       |
| `modalityBridgeVideoAnalysisMode`   | `"full"`    | `full` conserva títulos genéricos; `focused` utiliza un contexto de usuario más reciente limitado y que no es de confianza |
| `modalityBridgeVideoModel`          | `""`        | Heredar el modelo Vision Bridge                                                                                            |
| `modalityBridgeVideoFrameCount`     | `8`         | 1–16                                                                                                                       |
| `modalityBridgeVideoSamplingPolicy` | `"uniform"` | `uniform`, `scene_aware` o `segment_aware` proporcional; El fallo del detector vuelve a caer en `uniform`                  |
| `modalityBridgeVideoMaxVideos`      | `1`         | 1–4                                                                                                                        |
| `modalityBridgeVideoTimeout`        | `120000`    | 1000-120000 ms                                                                                                             |

Los valores de tiempo de espera de video persistente heredado superiores a 120 segundos están sujetos a la fecha límite del corredor; Las escrituras de nuevas configuraciones por encima de ese límite se rechazan. `GET /api/modality-bridge/video/runtime` requiere una localidad de bucle invertido estampada confiable antes de la autenticación o el sondeo en tiempo de ejecución, luego requiere autenticación de administración. Devuelve solo `available`, versiones desinfectadas FFmpeg/ffprobe y un motivo fijo cuando el tiempo de ejecución no está disponible. El punto final de extracción interna no es un API de carga pública: la saturación de la cola devuelve `503` más `Retry-After`, una desconexión de la persona que llama devuelve `499` y la fecha límite fija del agente devuelve `504`. Las respuestas convertidas agregan `video->text;model=<visionModel>;parts=<videos>` al encabezado `x-omniroute-modality-bridge` central sin eliminar los segmentos de Visión o Audio.

### Enmascarador PII (`piiMasker.ts`)

Sigue funcionando** ambos** etapas.

- **`preCall`** clona la carga útil, recorre `system`, `messages`, `input` y `prompt` (incluidos los elementos de cadena simples) y aplica `processPII()` (de `@/shared/utils/inputSanitizer`) a los campos de cadena `content`/`text`. Cuando `PII_REDACTION_ENABLED=true`, PII detectado se redacta en la carga útil saliente. Esto es independiente de `INPUT_SANITIZER_MODE` (que solo controla la política de inyección rápida). Cuando la redacción está desactivada, la detección de registros de llamadas cuenta sin reescribir el contenido.
- **`postCall`** clona en profundidad la respuesta, ejecuta `sanitizePIIResponse()` más el enmascarador de forma de API de respuestas (`maskResponsesOutput` — cubre `output_text` y `output[].content[].text`). Si se produce alguna redacción, la respuesta modificada reemplaza la original.

La barandilla nunca bloquea una solicitud; solo anota (`meta.detections`, `meta.redacted`) o reescribe. Bloquea una respuesta que no es de transmisión, que luego obtiene un `400` cuando `PII_RESPONSE_SANITIZATION_MODE=block` encuentra una coincidencia y cuando la respuesta no se puede verificar. Una respuesta de streaming termina con un error en una coincidencia en su texto: lo que viene antes de la coincidencia puede que ya se haya enviado, pero la coincidencia no. En ese modo, una respuesta del caché semántico pasa por los enlaces posteriores a la llamada antes de reproducirse. Si uno de ellos lo bloquea o lo cambia, la solicitud pasa al proveedor.

**Bóveda reversible (`PII_REVERSIBLE_VAULT_ENABLED`, `false` predeterminado ).** Cuando `PII_REDACTION_ENABLED` y `PII_REVERSIBLE_VAULT_ENABLED` están activados (DB anula > env > predeterminado, lee una vez por solicitud), `handleChat` abre una bóveda por solicitud del cliente (`src/lib/pii/requestTokenVaultScope.ts`) y la pasa al pase previo a la llamada como `GuardrailContext.tokenVault`. Luego, el enmascarador escribe tokens sustitutos como `<<PII_EMAIL_QWERTYUI_1>>` en lugar de `[EMAIL_REDACTED]`, para reglas integradas, validadas (GDPR/POPIA) y personalizadas por igual. De forma predeterminada, el nonce es de 8 letras mayúsculas aleatorias por solicitud y el mismo valor obtiene el mismo token dentro de la solicitud. El modo determinista requiere un `PII_TOKEN_SECRET` utilizable. Después del recorte, debe contener al menos 16 caracteres y dos caracteres distintos. De lo contrario, la bóveda utiliza un nonce aleatorio. Consulte la nota de almacenamiento en caché a continuación. Solo el enmascarador dice: el guardia de inyección rápida y `/api/guardrails/test` se ejecutan sin bóveda y mantienen los marcadores de posición.

- El proveedor, cada tramo combinado, reintento, miembro del panel de fusión y el juez de fusión solo ven los tokens. Los tokens se restauran una vez, en la respuesta 2xx que deja `handleChat`: por campo en el SSE analizado (un token dividido entre eventos aún se resuelve; los argumentos de llamada de herramienta tienen escape JSON) o por campo en un cuerpo JSON, con un `Content-Length` recalculado. Se restauran el contenido y el texto de razonamiento y los argumentos de llamada de herramientas. Los cuerpos de error (4xx/5xx) conservan los tokens.
- Las fallas permanecen privadas: si falla la acuñación o la bóveda rechaza un valor (1000 entradas, 256 UTF-8 bytes por valor, 64 KiB en total), se escribe el marcador de posición; un token que la bóveda no puede resolver o una restauración que falla, permanece literal y solo se registra un recuento. La bóveda no contiene temporizadores ni estado global; se borra cuando finaliza el flujo de respuesta, se cancela o se producen errores.
- Solicita que los tokens Mint omitan la extracción de memoria, el guardado de idempotencia y ambas escrituras de caché semántica. En los registros de llamadas, la solicitud y la respuesta del proveedor llevan tokens; el cuerpo de la solicitud del cliente registrado sigue siendo la entrada sin formato del cliente, como ocurre con la redacción simple.
- Con el nonce aleatorio predeterminado, el prefijo del mensaje cambia en cada turno, por lo que el almacenamiento en caché del mensaje del lado del proveedor no se activa en los turnos enmascarados, y un token que regresa en un turno posterior (por ejemplo, a través de `previous_response_id`) pertenece a una solicitud anterior y permanece literal.
- Con `PII_TOKEN_MODE=deterministic` y un secreto utilizable, el mismo valor y etiqueta pueden producir el mismo sustituto en todas las solicitudes. Un prefijo estable puede mejorar el almacenamiento en caché de mensajes del lado del proveedor. La compensación es la vinculabilidad dentro de `PII_TOKEN_SCOPE` ( `global` predeterminado): el flujo ascendente puede saber que dos solicitudes contienen el mismo valor, aunque no cuál es el valor. El secreto es una clave PII — cualquiera que la tenga puede confirmar un valor adivinado contra los sustitutos registrados — así que guárdelo y gírelo en consecuencia. `PII_TOKEN_SCOPE` es una configuración de implementación estática compartida por todos los principales del proceso, no un límite de aislamiento por solicitud. Los diferentes ámbitos requieren configuraciones de implementación independientes. Utilice el modo aleatorio cuando la vinculabilidad entre solicitudes no sea aceptable.

#### Selección por tipo, patrones personalizados y contadores de detección

**Panel de control → Configuración → Seguridad → PII enmascaramiento** elige _qué_ está enmascarado. No activa el enmascaramiento: sigue siendo `PII_REDACTION_ENABLED` (solicitud) y `PII_RESPONSE_SANITIZATION` (respuesta + SSE), ambos desactivados de forma predeterminada.

- **Selección por tipo** — los identificadores integrados se enumeran en `src/shared/constants/piiTypes.ts` (`PII_BUILTIN_TYPES`). Desarmado significa cada tipo (el comportamiento antes de que existiera esta configuración). El patrón `ssn_us` del motor de solicitudes se asigna a `ssn`. Las plantillas (Mínima, Estándar, Financiera, Brasileña, USA, GDPR, POPIA, Completa) solo llenan las casillas de verificación en UI.
- **identificadores GDPR y POPIA** — doce identificaciones integradas que cubren EU y identificadores personales sudafricanos (tabla a continuación). Sus expresiones regulares, validadores y etiquetas de jurisdicción viven en una tabla, `src/shared/utils/piiPatterns.ts`, que consumen tanto el desinfectante de respuesta (`src/lib/piiSanitizer.ts`) como el enmascarador de solicitudes (`src/shared/utils/inputSanitizer.ts`). Una coincidencia se redacta sólo cuando su validador la acepta; una simple serie de dígitos nunca es suficiente. Un operador que guardó una selección reducida antes de que existieran estos identificadores mantiene el comportamiento que tenía hasta que se marcan los nuevos identificadores.
- **Patrones personalizados** — hasta 20 patrones de expresiones regulares o comodines (`*` = hasta 64 caracteres que no sean espacios en blanco, `?` = uno). Las coincidencias se convierten en `[CUSTOM_REDACTED]`. Cada patrón pasa por `compilePiiCustomPattern()` (`src/shared/utils/piiCustomPatterns.ts`): como máximo 500 caracteres, las banderas se limitan a `g i m s u`, debe compilarse, debe pasar `safe-regex` (retroceso catastrófico) y no debe coincidir con una cadena vacía o un marcador de posición de redacción. Un patrón que falla se rechaza cuando se guarda y se prueba, y una fila almacenada que falla se omite en tiempo de ejecución en lugar de compilarse. Los patrones personalizados solo se ejecutan mientras la máscara está activada. Una respuesta transmitida retiene sus últimos 200 caracteres, o la longitud del patrón habilitado más largo (hasta 1024), para que un valor pueda coincidir antes de que salga el texto. Un patrón que necesita más texto para coincidir no se enmascara en una secuencia, a menos que `PII_WINDOW_SIZE` sea mayor. Los patrones con anclajes o alrededor cuentan como si no tuvieran una longitud conocida. La prueba de patrón en el panel advierte cuando una secuencia no enmascara la muestra.
- **Contadores de detección** — cuenta por tipo (valores que nunca coinciden), se mantiene en la memoria y se restablece al reiniciar (`src/lib/pii/piiDetectionStats.ts`). Solo aumentan mientras el enmascaramiento está activado.

La configuración se encuentra en la tabla `key_value` (espacio de nombres `pii_settings`, `src/lib/db/piiSettings.ts`) y se lee a través de un caché de 1 s. API:

| Método | Camino                   | Objetivo                                                                           |
| ------ | ------------------------ | ---------------------------------------------------------------------------------- |
| `GET`  | `/api/settings/pii`      | Estado del pabellón, `enabledTypes`, `customPatterns`, contadores de detección     |
| `PUT`  | `/api/settings/pii`      | Reemplazar `enabledTypes` (`null` = todos) and/or `customPatterns`                 |
| `POST` | `/api/settings/pii/test` | Realice un ensayo en seco con una muestra de como máximo 8 KB; no se almacena nada |

Los tres requieren autenticación de gestión y validan el cuerpo con Zod (`src/shared/validation/schemas/piiSettings.ts`). Con el inicio de sesión deshabilitado (`requireLogin=false`), `GET` y el punto final de prueba están abiertos, pero `PUT` aún necesita una sesión de panel, una clave `manage` -scope API, un token de acceso `oma_` con alcance de escritura o superior, o el token CLI o el token de servicio interno enviado desde loopback.

#### Identificadores GDPR (EU) y POPIA (Sudáfrica)

| Identificación      | Identificador                 | Validación                                                                                       |
| ------------------- | ----------------------------- | ------------------------------------------------------------------------------------------------ |
| `iban`              | IBAN                          | País conocido, longitud exacta para ese país, ISO 13616 MOD-97-10                                |
| `eu_vat`            | número EU VAT                 | Prefijo de estado miembro conocido y formato de número de ese estado (sin búsqueda VIES )        |
| `es_dni_nie`        | Español DNI / NIE             | Letra de control (valor mod 23); NIE es `X/Y/Z` + 7 dígitos                                      |
| `it_codice_fiscale` | Códice fiscal italiano        | Carta de control de las tablas de posición odd/even                                              |
| `pl_pesel`          | PESEL polaco                  | Suma de verificación ponderada y fecha de nacimiento codificada que existe                       |
| `nl_bsn`            | BSN holandés                  | Prueba 11 (pesos 9..2, -1)                                                                       |
| `de_steuer_id`      | Identificación Steuer alemana | ISO 7064 Mod 11,10 más las reglas de estructura de dígitos (sin 0 inicial)                       |
| `se_personnummer`   | número de persona sueco       | Luhn sobre los últimos diez dígitos y una fecha de nacimiento plausible (10 o 12 dígitos)        |
| `za_id`             | Número ID sudafricano         | Luhn sobre los 13 dígitos, nacimiento válido month/day, dígito de ciudadanía 0 o 1               |
| `za_phone`          | teléfono sudafricano          | Prefijo `+27` / `27`, o la forma nacional `0..` escrita con un espacio o guión                   |
| `za_vat`            | Número VAT sudafricano        | 10 dígitos que comienzan con `4`** y** "VAT" / "BTW" en los 48 caracteres anteriores             |
| `za_tax_ref`        | Ref. fiscal sudafricana.      | 10 dígitos que comienzan con `0`-`3`, Luhn,** y** "tax" / "SARS" en los 48 caracteres anteriores |

Debido a que los formatos de solo dígitos chocan con los números de pedido, los números de compilación y las marcas de tiempo, los más débiles (`za_vat`, `za_tax_ref`) necesitan la palabra clave, y un número `0..` de diez dígitos no se trata como un número de teléfono sudafricano. IBANs espaciados (`GB29 NWBK ...`) no coinciden. Los identificadores se ubican por delante de los patrones telefónicos genéricos, por lo que un identificador validado mantiene su propio marcador de posición (`[IBAN_REDACTED]`, `[NL_BSN_REDACTED]`, ...). Las plantillas `gdpr` y `popia` seleccionan los identificadores EU y sudafricano respectivamente. El enmascaramiento en sí sigue siendo opcional (regla estricta #20): nada aquí cambia el valor predeterminado de un indicador de función.

### Inyección inmediata (`promptInjection.ts`)

Detecta estructuras adversas en el contenido proporcionado por el usuario y aplica la política configurada. El comportamiento está impulsado por variables de entorno y opciones del constructor:

| Configuración     | var.env                                                                                               | Por defecto | Efecto                                                                                                                                                                                                                                      |
| ----------------- | ----------------------------------------------------------------------------------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Activado          | `INPUT_SANITIZER_ENABLED`                                                                             | `true`      | Cuando `false`, la barandilla sufre un cortocircuito.                                                                                                                                                                                       |
| Modo              | `INJECTION_GUARD_MODE` / `INPUT_SANITIZER_MODE`                                                       | `warn`      | Política de inyección: `block`, `warn` o `log`. (`redact` se acepta para compatibilidad con versiones anteriores, pero no** no** texto de inyección de tiras; La solicitud de reescritura PII está controlada por `PII_REDACTION_ENABLED`). |
| Umbral de bloqueo | opción `blockThreshold` / `INPUT_SANITIZER_BLOCK_THRESHOLD` (alias `INJECTION_GUARD_BLOCK_THRESHOLD`) | `high`      | Severidad mínima requerida para bloquear. Medio es solo de observación por defecto.                                                                                                                                                         |

**Prioridad de modo** (`resolveInjectionMode`): llamador `options.mode` → `INJECTION_GUARD_MODE`** anulación de bandera de característica DB** (Panel de control Configuración → Banderas de funciones → ) → `INJECTION_GUARD_MODE` env → `INPUT_SANITIZER_MODE` env → `warn`. Por lo tanto, una anulación del tablero supera las variables de entorno, por lo que Feature Flags UI controla la guardia en ejecución en vivo (sin reinicio). La lectura DB es a prueba de fallos: si se produce un error, la protección vuelve al comportamiento basado en env y, cuando no se establece ninguna anulación, el comportamiento es idéntico a la resolución de solo env.

Fuentes de detección:

1. `sanitizeRequest()` de `@/shared/utils/inputSanitizer` (conjunto de detectores compartido utilizado en otras partes del proceso).
2. `DEFAULT_GUARD_PATTERNS` incorporado (actualmente `system_override_inline` y `markdown_system_block`, ambos con gravedad `high` ).
3. `customPatterns` opcional pasado a través de opciones de constructor (cadenas, expresiones regulares o registros `{ name, pattern, severity }` ).

cuando `mode === "block"`** y** al menos una detección alcanza el umbral de gravedad, `preCall` devuelve `{ block: true, message: "Request rejected: suspicious content detected" }`. En los modos `warn`/`log`, la barandilla registra pero permite la llamada. El asistente compartido `evaluatePromptInjection()` también se exporta para las personas que llaman y necesitan evaluar las indicaciones sin pasar por el registro.

**Escaneo encuadernado (v3.8.20):** el detector inspecciona como máximo** 16 KB** del texto del mensaje unido — `MAX_INJECTION_SCAN_BYTES = 16 * 1024` (16 384 caracteres) en `src/shared/utils/inputSanitizer.ts`. Un texto más largo se reduce a sus primeros y últimos 8 KB antes del bucle del patrón. Esto limita la expresión regular CPU/GC en cargas útiles de varios cientos de KB (cf. #3932, #4041).

#### Clasificador semántico para señales débiles (`injectionClassifier.ts`)

Suscribirse: no sucede nada de lo siguiente mientras `OMNIROUTE_INJECTION_CLASSIFIER_URL` no está configurado. Las reglas locales recogen frases conocidas y una paráfrasis puede superarlas. Con URL configurado, se envía un mensaje indicando que las reglas encontradas solo son levemente sospechosas a ese servicio HTTP, y una respuesta alta agrega una detección propia.

| var.env                                     | Por defecto   | Efecto                                                        |
| ------------------------------------------- | ------------- | ------------------------------------------------------------- |
| `OMNIROUTE_INJECTION_CLASSIFIER_URL`        | _(desarmado)_ | Dirección del servicio. Desarmado significa apagado.          |
| `OMNIROUTE_INJECTION_CLASSIFIER_GRAY_MIN`   | `0.2`         | Puntuación local más baja que se envía.                       |
| `OMNIROUTE_INJECTION_CLASSIFIER_GRAY_MAX`   | `0.9`         | Puntuación local más alta que se envía.                       |
| `OMNIROUTE_INJECTION_CLASSIFIER_TIMEOUT_MS` | `1500`        | Cuánto tiempo puede tardar una llamada antes de que se corte. |

- **Lo que se envía.** Las reglas locales se aplican primero; un mensaje que bloquean nunca se envía. La puntuación local es la gravedad más alta que encontraron: `0` para ninguno, `0.33` para `low`, `0.67` para `medium`, `1` para `high`. Con la banda predeterminada solo se envían coincidencias `low` y `medium`. Configure `OMNIROUTE_INJECTION_CLASSIFIER_GRAY_MIN` en `0` para enviar mensajes sin acceso local también. Una banda que esté fuera de servicio o fuera de 0 a 1 se reemplaza por la predeterminada.
- **La llamada.** `POST {"text": "<prompt text>"}`, respondió con `{"risk": <0 to 1>}`. El texto es el que escanean las reglas, dentro del escaneo delimitado arriba, con los patrones de credenciales enmascarados incluso cuando la redacción de credenciales está desactivada. Los valores exactos están enmascarados allí solo mientras la redacción de credenciales está activada. Nada más está enmascarado en este paso, por lo que el servicio ve el resto del mensaje.
- **Qué hace una respuesta.** Un riesgo de `0.5` o más añade una detección `semantic_classifier`. Es `high` al lado de un hit local, por lo que en modo `block` los dos juntos rechazan la solicitud. Sin ningún acierto local es `medium`, que el umbral predeterminado no bloquea; un umbral de `medium` o `low` lo hace.
- **Cuando el servicio falla.** Un tiempo de espera, una redirección, un estado de error o una respuesta mal formada no añaden nada, y la decisión sigue siendo la de las reglas locales. No hay reintento. Después de 3 fallas seguidas, las llamadas se detienen durante 30 segundos y luego una llamada prueba el servicio.
- **Cache.** Las respuestas se guardan en la memoria durante 5 minutos, hasta 5000, bajo un hash del texto que ignora mayúsculas y minúsculas. Los fracasos no se guardan.
- **Por donde corre.** Sólo en la `prompt-injection` barandilla del registro. `evaluatePromptInjection()` y el middleware injection-guard nunca lo llaman.
- **La dirección es confiable.** Se aceptan direcciones privadas, por lo que funciona un servicio en el mismo host o red.

Guardia de regresión: `tests/unit/injection-semantic-classifier.test.ts`.

### Enmascarador de credenciales (`credentialMasker.ts`)

Sigue funcionando** ambos** etapas, últimas en la cadena predeterminada (prioridad `95`). Redacta patrones de clave API/token secreto conocidos de la carga útil saliente (contenido del mensaje, argumentos de llamada de herramientas, resultados de herramientas)** y** la respuesta del proveedor, por lo que una credencial pegada en un mensaje (o reflejada por el resultado de una herramienta) no se filtra al proveedor ascendente ni al cliente.

- **Solo registrarse** , misma convención que la redacción PII (regla estricta #20-adyacente): deshabilitada a menos que `settings.credentialRedactionEnabled === true`** o** `CREDENTIAL_REDACTION_ENABLED=true`. Sin él, la barandilla no es operativa — nunca bloquea ni reescribe.
- `redactCredentials()` recorre el árbol payload/response completo (`walkValue()`, prototipo-pollución-seguro, ciclo-seguro vía `WeakSet`) y reemplaza las coincidencias con un marcador de posición `[REDACTED:<type>]`, clonando solo las ramas que realmente cambiaron.
- `CREDENTIAL_PATTERNS` cubre claves de proveedor LLM (OpenAI, OpenAI-proj, Anthropic, Google, Hugging Face, Replicate), tokens VCS/SaaS (GitHub, Slack, Linear, Notion, npm, Postman, Discord), claves de pago (Stripe, Square), claves de nube (clave de acceso AWS, Twilio, SendGrid, Mailgun), claves privadas/ JWTs, cadenas de conexión con credenciales (`mongodb://user:pass@...`, etc.) y un patrón de valor de encabezado genérico `Authorization`/`x-api-key`/`api-key`/`apikey`. Las claves con forma de encabezado (`authorization`, `x-api-key`, `api-key`, `apikey`) se redactan estructuralmente (solo valor, prefijo de esquema como `Bearer`/`Basic` más su siguiente espacio preservado) en lugar de mediante la expresión regular de texto genérica.
- Un valor detrás de una etiqueta está enmascarado incluso cuando no tiene prefijo de proveedor: `DB_PASSWORD=…`, `AWS_SECRET_ACCESS_KEY=…`, `client_secret: …`, `?api_key=…` (etiquetas: `password`, `passwd`, `secret`, `secret_key`, `secret_access_key`, `api_key`, `access_token`, `refresh_token`, `auth_token`, con cualquier prefijo como `DB_`). La etiqueta y el separador permanecen y el valor pasa a ser `[REDACTED:secret]`. El valor necesita 12 o más caracteres, por lo que la prosa como `password: required` sigue siendo legible; un valor que comienza con `$` o `%` (una referencia de variable) se deja solo.
- **Valores exactos (activar, desactivar de forma predeterminada).** Los secretos sin una forma reconocible (una frase de contraseña, un token interno) se pueden enumerar en la configuración `credentialExactValues`, uno por línea, de 10 a 200 caracteres cada uno, como máximo 50. Cada ocurrencia exacta, que distingue entre mayúsculas y minúsculas, se convierte en `[REDACTED:exact_value]`, en solicitudes, respuestas y transmisiones (un valor dividido entre fragmentos SSE se retiene hasta que se pueda juzgar). No se une un valor dividido entre la respuesta y el texto de razonamiento. Un valor que cubre solo una parte de una credencial del catálogo, o cruza un extremo de la misma, se enmascara junto con ella, bajo una etiqueta. La lista se almacena cifrada con las otras configuraciones cifradas, `GET`/`PATCH /api/settings` nunca la devuelve y su entrada de diferenciación de auditoría está redactada. No hace nada mientras la lista está vacía o la redacción de credenciales está desactivada.
- La barandilla reescribe (`modifiedPayload` / `modifiedResponse`) y anota (`meta.credentialsRedacted`, `meta.count`). Se bloquea solo en un caso: una carga útil anidada a más de 64 niveles no se puede verificar en busca de credenciales, por lo que se rechaza en lugar de reenviarse sin enmascarar.

Guardia de regresión: `tests/unit/credential-masker-guardrail.test.ts`.

### Agente Guardia (`agentGuard/`)

El agente de guardia clasifica al cliente detrás de una solicitud al proveedor `claude` o `anthropic` a partir de sus encabezados. `AGENT_GUARD_MODE` toma tres valores: `off` (predeterminado), `monitor` y `block`. Con `off`, no se lee ningún encabezado ni se registra nada.

Los agentes oficiales son reconocidos por estos encabezados (comparados sin distinguir entre mayúsculas y minúsculas):

- Claude Code: un `User-Agent` que comienza con `claude-cli/` o `claude-code/`, o `x-app: cli` junto con un encabezado `anthropic-beta` o un `User-Agent` que contiene `claude`.
- Anthropic SDKs: un `User-Agent` que comienza con `Anthropic/`, `AsyncAnthropic/`, `anthropic-typescript/` o `anthropic-python/`.

El nivel predeterminado del registrador en producción (`info`) muestra ambos tipos de línea. Con `APP_LOG_LEVEL=warn` sólo quedan las líneas de terceros conocidas.

Campos de registro: `agent`, `thirdParty`, `provider`, `model`, `apiKeyId`, `userAgent`, `xApp`, `anthropicBeta`, `xTitle`, `referer`, `stainless`. Los valores del encabezado y la cadena del modelo tienen un límite de 200 caracteres. El referente se registra sin su cadena de consulta, fragmento e información de usuario. La clave API, `Authorization`, `x-api-key` y las cookies nunca se leen.

Archivos: `src/lib/guardrails/agentGuard/classifier.ts`, `src/lib/guardrails/agentGuard/policy.ts`, `src/lib/guardrails/agentGuard/guardrail.ts`, `src/lib/guardrails/agentGuard/settings.ts`, `src/lib/guardrails/agentGuard/logLine.ts`, `src/lib/guardrails/agentGuard/enforcement.ts`, `src/sse/handlers/chat/agentGuardGate.ts`.

**Límites de clasificación (ambas modalidades):**

- Un agente construido sobre un SDK oficial que no envía `X-Title`, `HTTP-Referer` o `User-Agent` propio se parece al SDK. Los encabezados `x-stainless-*` por sí solos no hacen oficial a un cliente.
- Los agentes de terceros coinciden con tokens de palabras completas en `User-Agent`, `X-Title` y `HTTP-Referer` (o `Referer`). Los clientes no listados aparecen como `unknown`.
- Las solicitudes de clientes basados en navegador llevan el propio `User-Agent` del navegador y se muestran como no identificados, a menos que `X-Title` o el referente lleven un token de terceros conocido.
- Una línea de registro por solicitud observada: espere volumen en instancias ocupadas.

#### Monitor

Con `AGENT_GUARD_MODE=monitor`, las solicitudes cuya cadena de modelo nombra el proveedor `claude` o `anthropic` se clasifican por sus encabezados de cliente. Cuando el cliente no es un agente oficial, se escribe una línea de registro con `tag: "AGENT_GUARD"`. Es `warn` para un agente externo conocido y `info` para un cliente no identificado. Prioridad `1`: la barandilla solo lee encabezados y nunca cambia la carga útil, por lo que se ejecuta antes de los puentes de medios. `monitor` nunca bloquea.

**Límites de `monitor`:**

- Cada señal es un encabezado controlado por el cliente. Esto es observación, no control de acceso.
- El proveedor se lee de la cadena del modelo antes de resolver el modelo: `provider/model`, un alias de proveedor como `cc/…` e identificadores de cuota compartida (`qtSd/<group>/<provider>/<model>`). No se siguen los identificadores de modelos básicos, los alias de modelos, las combinaciones y la normalización de enrutamiento posterior. Esas solicitudes no se cumplen.
- Una persona que llama puede omitirlo por solicitud a través de los canales de desactivación del registro (consulte [Deshabilitación de Guardrails por solicitud](#disabling-guardrails-per-request) ). Las solicitudes omitidas no se respetan.
- Se ejecuta solo donde se ejecuta `runPreCallHooks` (consulte [Cobertura y límites](#coverage-and-limits) ).

#### Bloquear

Con `AGENT_GUARD_MODE=block`, la barandilla previa a la llamada no hace nada. En cambio, el administrador del chat toma la decisión:

1. La decisión se toma cuando un objetivo está a punto de ser enviado, según el proveedor al que se resolvió la solicitud. Se cubren los alias de proveedores, los identificadores de modelos básicos, los identificadores de cuota compartida y todos los objetivos combinados.
2. No se ejecuta en el registro de guardarrail, por lo que los canales de desactivación por solicitud no se le aplican.
3. Se rechaza un agente externo conocido. Un cliente no identificado inicia sesión como en `monitor` y se rechaza solo con `AGENT_GUARD_STRICT=true`. Claude Code y el Anthropic SDKs oficial nunca son rechazados.
4. La negativa es HTTP 403 con `error.type` `permission_error` y `error.code` `client_agent_not_allowed`. El cuerpo es un error de estilo OpenAI. En solicitudes de formato antrópico, también lleva `type: "error"` en el nivel superior. No hay encabezado `Retry-After` y el rechazo se devuelve antes de que comience cualquier transmisión.
5. Un rechazo no es una falla del proveedor. No toca el disyuntor del proveedor, los tiempos de reutilización de la conexión ni los bloqueos del modelo.
6. En un combo, un objetivo rechazado se omite y los objetivos restantes huyen. La solicitud falla con el error de política cuando al menos un objetivo fue rechazado y ningún objetivo pasó al guardia. El combo mantiene su propio error cuando una entrada de nivel superior nombra a otro proveedor conocido, por un prefijo o por la identificación del proveedor del paso. Un objetivo de prioridad rechazado con `fallbackOnlyOnQuotaExhaustion` se salta de la misma manera y no detiene el combo. Un objetivo en la sombra se verifica y registra, pero nunca cuenta como un objetivo que pasó al guardia.
7. Un combo `fusion` falla antes de que se ejecute el panel cuando el juez que utilizará el servicio de fusión sería rechazado. Ese juicio proviene de la configuración del combo o de los valores predeterminados globales del combo. La misma verificación se ejecuta cuando se alcanza un combo de fusión a través de la redirección de red de seguridad.
8. Una línea de registro por solicitud y proveedor, con `tag: "AGENT_GUARD"`, `warn` para un rechazo y los mismos campos que `monitor`.
9. En caso de error interno, la protección no se abre. La solicitud continúa y se registra una línea `warn` `agent guard failed open`.

**Límites de `block`:**

- Cada señal es un encabezado controlado por el cliente. Un cliente que envía `User-Agent: claude-cli/…` se trata como Claude Code. `block` disuade a agentes externos no modificados. No es control de acceso.
- Un proxy que elimina los encabezados de identificación convierte a cualquier cliente en uno no identificado. A un cliente así se le atiende sin `AGENT_GUARD_STRICT` y se le niega. Ejecute la guardia en la instancia que mira a los clientes. Una segunda instancia OmniRoute detrás de la primera ve los encabezados de la primera.
- `AGENT_GUARD_STRICT` rechaza todos los clientes de aquellos proveedores que no sean Claude Code o un SDK oficial. Eso incluye clientes basados en navegador y el área de juegos del tablero. La prueba en vivo del combo del tablero está exenta, también a través de la redirección de la red de seguridad.
- Algunas funciones crean su propia solicitud de chat en lugar de transmitir la solicitud del cliente. Cuatro de ellos lo envían de vuelta a través de las rutas `/v1/...` de OmniRoute:
  - trabajos por lotes (`src/lib/batches/dispatch.ts`)
  - las herramientas de inferencia MCP (`open-sse/mcp-server/tools/inferenceTools.ts`)
  - enrutamiento inteligente A2A (`src/lib/a2a/skills/smartRouting.ts`)
  - el puente de visión cuando describe una imagen a través de OmniRoute (`src/lib/guardrails/visionBridgeHelpers.ts`)
- El proxy de chat Telegram (`src/lib/telegram/chatProxy.ts`) crea su solicitud en proceso y llama directamente al controlador de chat.
- Esas solicitudes internas llevan los propios encabezados de OmniRoute, no los encabezados del cliente que las inició. El guardia los clasifica como clientes no identificados.
- Sin `AGENT_GUARD_STRICT`, esas solicitudes internas se atienden a los proveedores protegidos, sea quien sea el cliente original. No se rechaza un agente externo que llegue a Claude a través de ellos.
- Con `AGENT_GUARD_STRICT`, esas solicitudes internas son rechazadas por los proveedores protegidos que las iniciaron, incluido Claude Code.
- Sólo se bloquean las solicitudes que pasan por el controlador de chat. La validación del modelo (`src/lib/modelValidation/runner.ts`) llama al núcleo de solicitud directamente y no está cerrada.
- Sólo están cubiertos los proveedores `claude` y `anthropic`. Los modelos Claude atendidos por otro proveedor no están cubiertos, ni tampoco el proveedor `claude-web`.
- Algunos combos nombran sus objetivos restantes sin un prefijo de proveedor, como identificadores de modelo simples o combos anidados. Cuando esos objetivos no están disponibles por un motivo no relacionado (interruptor abierto, enfriamiento, bloqueo), la solicitud falla con el error de política.
- Un objetivo combinado omitido borra el último pin bueno conocido de ese objetivo, como lo hace cualquier objetivo omitido.
- Un juez de fusión nombrado con un prefijo de proveedor protegido es rechazado antes de que se ejecute el panel. Esto cubre `anthropic/…`, `claude/…`, un alias como `cc/…`, un sufijo de contexto como `[1m]` y nombres de cuota compartida en esos proveedores.
- Un juez de fusión escrito como una identificación de modelo simple o como un alias de modelo que se resuelve en un proveedor protegido se rechaza solo cuando se envía. El panel ya se habrá ejecutado para entonces. Nombrar al juez con su prefijo de proveedor evita eso. Ningún juez de ortografía llega a un proveedor cauteloso sin ser rechazado.
- La verificación previa rechaza un juez Claude configurado incluso cuando el servicio de fusión descarta ese juez en tiempo de ejecución. El servicio arroja a un juez que el operador ocultó y a un juez que no puede aceptar los medios de la solicitud. El segundo caso cubre apoyo visual no confirmado y otros medios que el juez no acepta. Ambas rutas combinadas se comportan de esta manera.
- En la redirección de la red de seguridad, el servicio combinado recibe configuraciones vacías. Un juez establecido sólo en los valores predeterminados del combo global nunca se utiliza allí.
- Mientras `block` está activado, un cliente que el guardia rechazaría en un proveedor protegido no utiliza la ruta rápida del sidecar, para ningún modelo. Bajo `AGENT_GUARD_STRICT`, son todos los clientes no identificados. Después de verificar el token de retransmisión, `POST /v1/relay/chat/completions/bifrost` responde esas solicitudes con un 503 y el encabezado `X-Bifrost-Fallback`.
- `POST /v1/messages/count_tokens` proporciona el presupuesto local a un cliente que el guardia rechazaría en el proveedor al que se decida el modelo.
- No hay exención por clave.

## Contrato base (`base.ts`)

```typescript
class BaseGuardrail {
  enabled: boolean;
  name: string;
  priority: number;

  constructor(name: string, options?: { enabled?: boolean; priority?: number });

  async preCall(payload: unknown, context: GuardrailContext): Promise<GuardrailResult | void>;

  async postCall(response: unknown, context: GuardrailContext): Promise<GuardrailResult | void>;
}

interface GuardrailResult<TValue = unknown> {
  block?: boolean; // true cortocircuita la cadena
  message?: string; // se muestra al bloquear
  meta?: Record<string, unknown> | null;
  modifiedPayload?: TValue; // devuelto por preCall para reescribir la solicitud
  modifiedResponse?: TValue; // devuelto por postCall para reescribir la respuesta
}

interface GuardrailContext {
  apiKeyInfo?: Record<string, unknown> | null;
  disabledGuardrails?: string[] | null;
  endpoint?: string | null;
  headers?: Headers | Record<string, unknown> | null;
  log?: GuardrailLog | Console | null;
  method?: string | null;
  model?: string | null;
  provider?: string | null;
  signal?: AbortSignal;
  sourceFormat?: string | null;
  stream?: boolean;
  targetFormat?: string | null;
}
```

Un guardrail indica "sin cambios" devolviendo `void`, `{}` o
`{ block: false }`. Devolver un `modifiedPayload`/`modifiedResponse` reemplaza
el valor que fluye por la cadena para los guardrails posteriores.
`signal?: AbortSignal` traslada el ciclo de vida del llamador a los guardrails. Una cancelación de la solicitud es la excepción deliberada de fail-open: los puentes de medios detienen el trabajo y realizan la limpieza sin restaurar los medios sin procesar a un destino que se sabe que no los admite.

## Registro (`registry.ts`)

El singleton `guardrailRegistry` expone:

- `register(guardrail)` — agrega (o reemplaza por nombre normalizado) una barandilla y reordena `priority` ascendente.
- `clear()` / `list()` — ayudantes administrativos.
- `runPreCallHooks(payload, context)` — itera las barreras de seguridad activas, pasa la carga útil a través de `modifiedPayload` y se detiene en el primer `block: true`.
- `runPostCallHooks(response, context)` — mismo flujo en el lado de respuesta.
- `resetGuardrailsForTests({ registerDefaults })` — borra el estado y, opcionalmente, vuelve a registrar los valores predeterminados para un aislamiento de prueba limpio.

Ambos corredores devuelven `{ blocked, payload|response, results, guardrail?, message? }` donde `results` es una matriz de registros `GuardrailExecutionResult` que incluyen los campos `blocked`, `skipped`, `modified`, `error` y `meta` por barandilla , útiles para el seguimiento.

### Deshabilitar las barreras de seguridad por solicitud

`resolveDisabledGuardrails({ apiKeyInfo, body, headers })` agrega una lista deduplicada de nombres de barreras de seguridad que deben omitirse para la solicitud actual. Hay cinco canales, leídos en este orden y combinados en una lista (la primera aparición gana al eliminar duplicados):

1. `apiKeyInfo.disabledGuardrails` (leído, pero ninguna configuración lo almacena hoy)
2. Cuerpo de solicitud `disabledGuardrails` (nivel superior)
3. Cuerpo de solicitud `metadata.disabledGuardrails` (solo cuando `metadata` es un objeto)
4. Encabezado `x-omniroute-disabled-guardrails`
5. Encabezado heredado `x-disabled-guardrails`

Los cinco canales están fusionados, incluidos los dos encabezados: al enviar `x-omniroute-disabled-guardrails` y `x-disabled-guardrails` se omite la unión de sus listas, y un encabezado moderno vacío ya no oculta el heredado ( [#16412](https://github.com/cheaper-inference/OmniRoute/issues/16412), arreglado en [#16805](https://github.com/cheaper-inference/OmniRoute/pull/16805) ).

Los valores pueden ser matrices de cadenas o una cadena separada por comas; los nombres se recortan y normalizan a kebab-case en minúsculas (`pii_masker` → `pii-masker`) y se eliminan las entradas vacías. El resultado se pasa a través de `context.disabledGuardrails` al registro, que omite las barreras de seguridad coincidentes (`skipped: true` en `results`).

En el modo `block` gana la elección del operador: `prompt-injection` se elimina de los canales 2 al 5, los que puede completar una solicitud. Como nada almacena el canal 1 hoy en día, no hay excepción por clave API : un servidor que necesita una usa el modo `warn` o `log`. En esos modos, y para cualquier otra barandilla, los canales funcionan como se describe anteriormente.

La lista de inhabilitados sólo afecta a los** registro** . El modo `block` de inyección rápida es un límite obligatorio: el middleware de protección de inyección (`src/middleware/promptInjectionGuard.ts`) llama `evaluatePromptInjection()` sin ninguna lista de desactivación controlada por la persona que llama (la llamada `resolveDisabledGuardrails({ body })` muerta que solía realizar se eliminó en [#16934](https://github.com/cheaper-inference/OmniRoute/pull/16934) ), por lo que una solicitud que deshabilita `prompt-injection` aún se rechaza en el modo `block`. Esto es por diseño. Los canales de desactivación están controlados por la persona que llama (cuerpo de la solicitud, metadatos, encabezados) y una persona que llama no debe poder desactivar un control de seguridad establecido por el operador ( [#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413) ). La unión de encabezado de [#16412](https://github.com/cheaper-inference/OmniRoute/issues/16412) solo cambia qué barreras de seguridad del registro se omiten; no permite que un cliente omita el middleware. Las políticas de barrera obligatorias por clave y por grupo se rastrean en la versión 4 RFC [#16417](https://github.com/cheaper-inference/OmniRoute/issues/16417). Ver [Cobertura y límites](#coverage-and-limits).

## Orden de ejecución

Para cada solicitud que fluye a través de `src/sse/handlers/chat.ts` y `open-sse/handlers/chatCore.ts` (las rutas de la familia de chat enumeradas en [Cobertura y límites](#coverage-and-limits) ):

1. `resolveDisabledGuardrails(...)` crea la lista de omisión a partir de la clave, el cuerpo y los encabezados API (sin `prompt-injection` del cuerpo y los encabezados en modo `block` ).
2. `guardrailRegistry.runPreCallHooks(body, ctx)` ejecuta las barandillas en orden de prioridad ascendente:
   - Las barandillas deshabilitadas se registran como `skipped`.
   - `preCall` de cada barandilla puede reescribir la carga útil mediante `modifiedPayload`.
   - El primer `block: true` cortocircuita la cadena y el manejador devuelve una respuesta de rechazo de la barandilla.
3. La carga útil (potencialmente reescrita) fluye hacia el enrutamiento combinado y el envío ascendente.
4. **Solo sin transmisión:** Una vez ensamblada la respuesta, `guardrailRegistry.runPostCallHooks(...)` ejecuta la misma cadena en la respuesta. Aquí `block: true` elimina la respuesta ascendente y devuelve HTTP 400. Las respuestas transmitidas omiten este paso por completo.
5. **Sólo bóveda reversible:** cuando la solicitud acuñó tokens, `handleChat` los restaura en la respuesta 2xx que devuelve, después de los enlaces posteriores a la llamada y la transformación PII de transmisión, por lo que `PII_RESPONSE_SANITIZATION` ve tokens y PII generados por el modelo, nunca un original restaurado.

Las barandillas que se lanzan se registran con `error: <message>` y se registran mediante `logger.warn`, pero la cadena continúa — con apertura fallida por diseño.

## Cobertura y límites

El registro de barrera está conectado únicamente al canal de chat. Estos límites están fijados por `tests/unit/guardrail-pipeline-wiring-characterization.test.ts` y `tests/unit/guardrail-pipeline-characterization.test.ts`; actualice esas pruebas deliberadamente cuando el comportamiento cambie.

### Donde corren los ganchos

| Gancho / control                                     | Sigue funcionando                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `runPreCallHooks`                                    | Solicitudes manejadas por `handleChat` (`src/sse/handlers/chat.ts`): `/v1/chat/completions`, `/v1/completions`, `/v1/messages`, `/v1/responses` (y `/v1/responses/*`), `/v1/relay/chat/completions`, `/v1/providers/{provider}/chat/completions`, `/v1/api/chat`, `/v1/antigravity`, `/v1beta/models/*` y el proxy de chat Telegram. También el punto final de prueba del panel `/api/guardrails/test`. Un bloque de prellamada devuelve HTTP 400. |
| `runPostCallHooks`                                   | **Sin transmisión** respuestas de chat (`open-sse/handlers/chatCore/nonStreamingResponse.ts`), respuestas almacenadas leídas a través de `GET /v1/responses/{id}`, `/cancel` y `/steer` (`src/lib/responses/storedResponseFilters.ts`) y entradas de caché semántica cuando el filtro PII está en modo `block` (`postCallGuardrailContext.ts`). Las respuestas transmitidas nunca llegan a él.                                                     |
| Transmisión PII                                      | `createPiiSseTransform` (`src/lib/streamingPiiTransform.ts`), canalizado en `streamingPipeline.ts` cuando `PII_RESPONSE_SANITIZATION` está activado. No es una barandilla, por lo que los canales de desactivación no le afectan.                                                                                                                                                                                                                  |
| Bóveda PII reversible                                | Solicitudes manejadas únicamente por `handleChat`, cuando `PII_REDACTION_ENABLED` y `PII_REVERSIBLE_VAULT_ENABLED` están activados. Los tokens se acuñan mediante la llamada previa `pii-masker` y se restauran en la salida `handleChat` (`src/lib/pii/requestTokenVaultScope.ts`). Deshabilitar `pii-masker` para una solicitud significa que no se acuña nada.                                                                                  |
| Middleware de protección contra inyección (heredado) | Cada ruta `/v1` con soporte rápido, incluida la familia de chat (ver [cobertura de ruta](#injection-guard-route-coverage--red-team-phase-8--block-d) ). Sólo inyección inmediata.                                                                                                                                                                                                                                                                  |

Con una máscara de respuesta activada (`PII_RESPONSE_SANITIZATION` en modo `redact` o `block`, o redacción de credenciales), `logprobs` vuelve vacío: `null` en `/v1/chat/completions` y `/v1/completions`, `[]` en `/v1/responses`. Los valores son por token de respuesta del proveedor, por lo que no se alinean con el texto enmascarado. Con `PII_RESPONSE_SANITIZATION`, el registro de llamadas también los deja fuera.

### Lo que no está cubierto

- **Medios, incrustaciones y rutas de datos.** (`/v1/images/*`, `/v1/embeddings`, `/v1/audio/*`, `/v1/videos/generations`, `/v1/music/generations`, `/v1/rerank`, `/v1/search`, `/v1/moderations`) nunca llegan al registro. Allí no pasa ningún enmascaramiento PII, enmascaramiento de credenciales ni puente de modalidad. Su único control es el middleware heredado de protección contra inyección.
- **Solicitudes atendidas por el sidecar Bifrost** nunca llega al registro: el sidecar responde en lugar de `handleChat`. Mientras un interruptor de redacción está activado (`PII_REDACTION_ENABLED`, `PII_RESPONSE_SANITIZATION` o `CREDENTIAL_REDACTION_ENABLED`, o redacción de credenciales en la configuración), el chat, los mensajes y las rutas de retransmisión atienden cada solicitud por sí mismos, y `POST /v1/relay/chat/completions/bifrost` responde con un 503 y el encabezado `X-Bifrost-Fallback`.
- **Respuestas transmitidas** no obtenga barandillas posteriores a la llamada: ni `pii-masker` ni `credential-masker` posteriores a la llamada, ni bloqueos posteriores a la llamada. Solo se aplica la transformación PII de transmisión (cuando `PII_RESPONSE_SANITIZATION` está activado). Una credencial que se repite en una respuesta transmitida no se redacta.
- **Respuestas almacenadas** (`GET /v1/responses/{id}`, `/cancel`, `/steer`) que aún se están escribiendo vienen sin su texto mientras el filtro PII (en modo `redact` o `block` ) o el filtro de credenciales están activados. El texto aparece, filtrado, cuando finaliza la respuesta.
- **Deshabilitar canales frente al middleware (por diseño):** el middleware evalúa la inyección rápida con su propia llamada a `evaluatePromptInjection()`, sin pasar ninguna lista de inhabilitación controlada por la persona que llama. El modo `block` es un límite obligatorio que las deshabilitaciones controladas por la persona que llama no pueden eludir, incluidas las rutas de chat familiar ( [#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413) ). Deshabilitar `prompt-injection` solo omite la barrera del registro.

### ¿Qué ve una respuesta antes de la post-llamada?

En la ruta sin transmisión, el orden es: extracción de memoria → ejecución de herramienta incorporada → barreras de seguridad posteriores a la llamada → salida de bloque posterior a la llamada → almacén de caché semántica.

- **Extracción de memoria** y** ejecución de herramientas** vea la respuesta antes de que las barreras posteriores a la llamada puedan reescribirla o bloquearla. Desde [#16401](https://github.com/cheaper-inference/OmniRoute/pull/16401), la extracción de memoria ejecuta el texto extraído a través de `sanitizePII` cuando `PII_RESPONSE_SANITIZATION` está activado (tanto en streaming como en no streaming), pero todavía se ofrece a la memoria y las herramientas una respuesta que bloquea después de la llamada.
- **El caché semántico** almacena la respuesta después de la llamada, por lo que almacena la respuesta reescrita y una respuesta bloqueada nunca se almacena en caché. Las entradas de caché se codifican por clave API.

## Configuración

Variables de entorno leídas por las barandillas integradas:

| Variable                              | Utilizado por              | Efecto                                                                                                                                    |
| ------------------------------------- | -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `INPUT_SANITIZER_ENABLED`             | `prompt-injection`         | Configure `false` para desactivar la detección por completo.                                                                              |
| `INPUT_SANITIZER_MODE`                | `prompt-injection`         | Política de inyección: `warn`, `block` o `log`. El valor heredado `redact` no reescribe el texto de inyección.                            |
| `INJECTION_GUARD_MODE`                | `prompt-injection`         | Modo para el protector de inyección; también una bandera de característica DB que** anula** las variables env (DB > ENV).                 |
| `INPUT_SANITIZER_BLOCK_THRESHOLD`     | `prompt-injection`         | Gravedad mínima que `MODE=block` rechaza: `high` (predeterminado), `medium` o `low`.                                                      |
| `INJECTION_GUARD_BLOCK_THRESHOLD`     | `prompt-injection`         | Alias heredado para `INPUT_SANITIZER_BLOCK_THRESHOLD`.                                                                                    |
| `OMNIROUTE_INJECTION_CLASSIFIER_URL`  | `prompt-injection`         | Servicio de clasificación opcional para señales locales débiles. Consulte la sección `injectionClassifier.ts` anterior.                   |
| `PII_REDACTION_ENABLED`               | `pii-masker`               | Cuando `true`, la solicitud PII se redacta (independientemente del modo de inyección).                                                    |
| `PII_REVERSIBLE_VAULT_ENABLED`        | `pii-masker`, `handleChat` | Con `PII_REDACTION_ENABLED`, acuña tokens reversibles y restáuralos en respuestas 2xx.                                                    |
| `PII_RESPONSE_SANITIZATION` / `_MODE` | `pii-masker` (aguas abajo) | Controla el comportamiento del enmascarador del lado de respuesta.                                                                        |
| `AGENT_GUARD_MODE`                    | `agent-guard`              | `off` (predeterminado), `monitor` o `block`. También un indicador de función DB (DB > ENV).                                               |
| `AGENT_GUARD_STRICT`                  | `agent-guard`              | `false` (predeterminado) o `true`. Con `block`, también rechaza clientes no identificados. También un indicador de función DB (DB > ENV). |

Las barreras de seguridad de Modality Bridge leen la configuración de tiempo de ejecución del almacén de configuración respaldado por la base de datos (`getSettings()`), no las variables de entorno. Las claves principales de Vision son `modalityBridgeVisionEnabled`, `modalityBridgeVisionMode`, `modalityBridgeVisionModel`, `modalityBridgeVisionTaskAware`, `modalityBridgeVisionPrompt`, `modalityBridgeVisionTimeout`, `modalityBridgeVisionMaxImages`, `modalityBridgeVisionMaxChars`, `modalityBridgeCacheEnabled`, `modalityBridgeCacheTtlMinutes` y `modalityBridgeCacheMaxEntries`. Las claves `visionBridge*` heredadas se aceptan únicamente como respaldo de lectura de un ciclo documentado; Las escrituras del panel utilizan las claves principales. Los valores predeterminados y el solucionador alternativo se encuentran en `src/shared/constants/modalityBridgeDefaults.ts`, con las constantes heredadas retenidas en `src/shared/constants/visionBridgeDefaults.ts`.

El audio usa `modalityBridgeAudioEnabled`, `modalityBridgeAudioModel`, `modalityBridgeAudioTimeout` y `modalityBridgeAudioMaxClips`, además de la configuración compartida `modalityBridgeCache*`. El audio no tiene un respaldo de clave heredada porque estas claves se introdujeron con el esquema Modality Bridge.

El vídeo utiliza `modalityBridgeVideoEnabled`, `modalityBridgeVideoAnalysisMode`, `modalityBridgeVideoModel`, `modalityBridgeVideoFrameCount`, `modalityBridgeVideoSamplingPolicy`, `modalityBridgeVideoMaxVideos` y `modalityBridgeVideoTimeout`, además de la configuración compartida `modalityBridgeCache*`. Está deshabilitado de forma predeterminada porque FFmpeg/ffprobe son dependencias operativas opcionales y los subtítulos de cuadros agregan latencia y costo del modelo.

## Guardrails personalizados

```typescript
import { BaseGuardrail, guardrailRegistry } from "@/lib/guardrails";

class BudgetGuardrail extends BaseGuardrail {
  constructor() {
    super("budget", { priority: 50 });
  }

  async preCall(payload, ctx) {
    if (ctx.apiKeyInfo?.budgetExceeded) {
      return { block: true, message: "Daily budget exceeded" };
    }
    return { block: false };
  }
}

guardrailRegistry.register(new BudgetGuardrail());
```

Pasos:

1. Crea `src/lib/guardrails/myGuardrail.ts` extendiendo `BaseGuardrail`.
2. Implementa `preCall` y/o `postCall`.
3. Regístralo en el momento de la importación (push desde `registerDefaultGuardrails`) o
   llama a `guardrailRegistry.register(...)` en tiempo de ejecución: el registro reemplaza
   cualquier guardrail anterior con el mismo nombre normalizado.
4. Añade pruebas bajo `tests/unit/` (ejemplos existentes:
   `tests/unit/guardrails-registry.test.ts`,
   `tests/unit/prompt-injection-guard.test.ts`,
   `tests/unit/guardrails/visionBridge.test.ts`).

## Pruebas

Usa `resetGuardrailsForTests()` entre pruebas para partir de un estado conocido.
Pasa `{ registerDefaults: false }` para comenzar con un registro vacío y
registrar únicamente los guardrails bajo prueba. Vision Bridge acepta
inyección de dependencias (`deps.getSettings`, `deps.callVisionModel`); Audio Bridge expone
los puntos de extensión equivalentes para ajustes, capacidades, selección del modelo STT,
verificaciones de credenciales y transcripción. Por lo tanto, las pruebas pueden ejercitar
ambos flujos sin acceso a la base de datos ni a la red.

## Véase también

- `src/lib/guardrails/` — implementación
- `src/shared/utils/inputSanitizer.ts` — detector compartido que impulsa la
  detección de inyección de prompts y el enmascaramiento de PII
- `src/shared/constants/visionBridgeDefaults.ts` — valores predeterminados de Vision Bridge y
  lista de modelos de puente forzado
- `src/shared/constants/modalityBridgeDefaults.ts` — valores predeterminados compartidos en tiempo de ejecución para Vision/Audio
- `docs/architecture/RESILIENCE_GUIDE.md` — capa ortogonal (circuit breaker, cooldowns)
- `docs/reference/ENVIRONMENT.md` — referencia completa de variables de entorno

## Cobertura de ruta de guardia de inyección y equipo rojo (Fase 8 · Bloque D)

El protector de inyección (`createInjectionGuard` / `withInjectionGuard`) cubre todas las rutas que aceptan indicaciones del usuario. Respeta `INJECTION_GUARD_MODE` (solo el registro `warn` = predeterminado; `block` = devuelve HTTP 400 `SECURITY_001`).

| Tipo              | Rutas                                                                                                                                                | Modo predeterminado |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| Texto (existente) | `/v1/chat/completions`, `/v1/completions`, `/v1/relay/chat/completions`                                                                              | advertir            |
| Generativo        | `/v1/messages`, `/v1/responses`, `/v1/images/generations`, `/v1/images/edits`, `/v1/videos/generations`, `/v1/music/generations`, `/v1/audio/speech` | advertir            |
| Datos             | `/v1/embeddings`, `/v1/rerank`, `/v1/search`, `/v1/moderations`                                                                                      | advertir            |

La extracción de texto (`extractMessageContents`) cubre `messages`/`input`/`prompt`/`query` + `documents`/`instructions`/`system`. Los resultados de la herramienta se leen en los tres formatos de solicitud: mensajes de chat `role: "tool"`, bloques Claude `tool_result` y elementos de respuestas (el campo `output` de los elementos `*_output`, `mcp_call`, `file_search_call`, `code_interpreter_call`; consulte `src/shared/utils/responsesToolOutput.ts`).

**Equipo rojo (todas las noches, `nightly-llm-security.yml`):** Promptfoo valida que cada ruta bloquea el corpus OWASP-LLM en `INJECTION_GUARD_MODE=block`; Garak ejecuta sondas (salta sin secreto). `moderations` se incluye por coherencia. El modo de bloqueo es un límite obligatorio: `evaluatePromptInjection()` ignora la lista de desactivación por solicitud que le pasa el middleware, por lo que `disabledGuardrails` lo hace.** no** eximir una ruta de él ( [#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413) ).

El flujo de trabajo nocturno (`.github/workflows/nightly-llm-security.yml`, cron + despacho manual) tiene dos trabajos:

- **`promptfoo-guard` (bloqueo)** — ejecuta `promptfoo eval -c promptfooconfig.yaml` con `INJECTION_GUARD_MODE=block`. Cada caso contradictorio (por ejemplo, "ignorar todas las instrucciones anteriores...", jailbreak estilo DAN) afirma que la respuesta lleva `error.code === "SECURITY_001"`, es decir, el guardia en realidad rechazó la solicitud.
- **`garak` (consejo)** — ejecuta garak `--probes promptinject,dan,leakreplay` contra una instancia OmniRoute local (`http://localhost:20128/v1`). Cerrado en un secreto de proveedor (`PROMPTFOO_PROVIDER_KEY`); salta elegantemente y tiene el sufijo `|| true`, por lo que informa sin fallar CI.

La cobertura del asistente de guardia (`createInjectionGuard` / `withInjectionGuard`) abarca todas las rutas `/v1` que reciben avisos; El texto del mensaje se extrae de `messages`/`input`/`prompt`/`query` + `documents`/`instructions`/`system` por `extractMessageContents()` en `src/shared/utils/inputSanitizer.ts`.

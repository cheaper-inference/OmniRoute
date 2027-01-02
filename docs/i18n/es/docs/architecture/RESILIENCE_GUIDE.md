# Resilience Guide (Español)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute tiene tres mecanismos de resiliencia distintos pero relacionados. Cada uno tiene un alcance y propósito diferente. Manténgalos separados al depurar el comportamiento de enrutamiento.

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> Fuente: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

<!-- -->

> **Prioridad de entorno frente a panel para cambios de resiliencia.** Los conmutadores de resistencia de inclusión seleccionados desde el entorno — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — solo proporcionan el _default_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`). Un booleano persistió en `resilienceSettings` (Dashboard →** Configuración de resiliencia →** / `PATCH /api/resilience`, almacenado en `key_value`) gana sobre el valor env: la normalización (`toBoolean`, `src/lib/resilience/settings/normalize.ts`) mantiene el booleano almacenado siempre que exista. Establecer dicha var de entorno en `true` en una implementación donde el panel ya guardó `false` por lo tanto, no cambia nada — activa la palanca** Configuración de resiliencia →** (o borre el campo almacenado) en su lugar.

## 1. Disyuntor del proveedor

**Alcance:** proveedor completo (p. ej., `glm`, `openai`, `anthropic`).

**Objetivo:** dejar de enviar tráfico a un proveedor que falla repetidamente a nivel upstream/service.

**Implementación:**

- Clase principal: `src/shared/utils/circuitBreaker.ts`
- Cableado: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Estado API: `GET /api/monitoring/health`
- Restablecer API: `POST /api/resilience/reset`
- Envoltorios: `open-sse/services/accountFallback.ts`
- tabla DB : `domain_circuit_breakers`

**Estados:**

- `CLOSED` — tráfico normal permitido
- El tráfico `DEGRADED` — aún se permite, pero se están rastreando fallas elevadas del proveedor; regresa a `CLOSED` con suficientes éxitos, en una prueba de conexión válida o después de la retención `OPEN` más larga para el último tipo de falla (su valor `cooldownByKind`, de lo contrario `resetTimeout`, × `maxBackoffMultiplier`, al menos un tiempo de reutilización) sin una nueva falla
- proveedor `OPEN` — bloqueado temporalmente; el enrutamiento combinado lo omite
- tiempo de espera de reinicio de `HALF_OPEN` — transcurrido; solicitud de sonda permitida

**Valores predeterminados configurables (`open-sse/config/constants.ts`, expuestos en Dashboard → Settings → Resilience):**

| Clase     | Degradado en | Abre en     | Restablecer el tiempo de espera |
| --------- | ------------ | ----------- | ------------------------------- |
| OAuth     | 5 fracasos   | 8 fracasos  | años 60                         |
| clave API | 7 fracasos   | 12 fracasos | 30 años                         |

`degradationThreshold` controla cuándo un proveedor ingresa `DEGRADED`; `failureThreshold` controla cuándo se abre y se omite. `PROVIDER_PROFILES.local` (2 fallos/15 s) está definido en `open-sse/config/constants.ts` pero** aún no conectado** : `getProviderCategory()` devuelve solo `oauth` o `apikey`, por lo que los proveedores locales utilizan el perfil OAuth o de clave API.

**Códigos de viaje:** solo estados a nivel de proveedor `[408, 500, 502, 503, 504]`. Realice NOT trip para errores a nivel de cuenta (la mayoría 401/403/429 — pertenecen al tiempo de reutilización o bloqueo).

**Recuperación perezosa:** cuando `OPEN` expira, `getStatus()`, `canExecute()`, `getRetryAfterMs()` actualizan el estado a `HALF_OPEN`. Las mismas lecturas (y el siguiente error) degradan un `DEGRADED` obsoleto a `CLOSED`. No se necesita temporizador de fondo.

---

### Optar por el tiempo de espera global del proveedor (puerta de ventana)

Un cuarto,** optar por** capa (`PROVIDER_COOLDOWN_ENABLED`, predeterminado** apagado** ) mantiene una memoria de solicitudes cruzadas de proveedores fallidos en `open-sse/services/providerCooldownTracker.ts`, consultada por la resolución de destino combinado para que las solicitudes combinadas consecutivas dejen de volver a recorrer un proveedor que acaba de fallar. Las entradas a nivel de proveedor respetan la puerta de ventana `PROVIDER_PROFILES` :

| Perfil    | viajes después (`providerFailureThreshold`) | dentro (`providerFailureWindowMs`) | se enfría por (`providerCooldownMs`) |
| --------- | ------------------------------------------: | ---------------------------------: | -----------------------------------: |
| OAuth     |                                        `10` |                            `15min` |                               `5min` |
| llave API |                                        `15` |                            `30min` |                              `10min` |

Por debajo del umbral el proveedor está** no** considerado enfriamiento; un éxito limpia la ventana. Las entradas a nivel de conexión (`provider:connectionId`) mantienen el retroceso exponencial `minRetryCooldownMs → maxRetryCooldownMs`. Anulaciones: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. Guardia de regresión: `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. Enfriamiento de la conexión

**Alcance:** proveedor único connection/account/key.

**Objetivo:** omita una clave incorrecta mientras otras conexiones del mismo proveedor siguen funcionando.

**Implementación:**

- Marca no disponible: `src/sse/services/auth.ts::markAccountUnavailable()`
- Selección: `getProviderCredentials*` en el mismo archivo
- Cálculo de tiempo de reutilización: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Configuración: `src/lib/resilience/settings.ts`

**Campos por conexión:**

- Marca de tiempo `rateLimitedUntil` — hasta que expire el tiempo de reutilización
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- contador de retroceso exponencial `backoffLevel` —

**Tiempos de reutilización predeterminados:**

- base OAuth : 5s
- Base de clave API: 3s
- Clave API 429: prefiere el texto de restablecimiento `Retry-After` /reset headers/parseable ascendente
- Retroceso: `baseCooldownMs * 2 ** failureIndex`

**Retraso de reintento por proveedor.** La página de detalles del proveedor tiene una** Retraso de reintento** seleccionar (Auto, 15s hasta 1h). Guarda `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1–21600, hasta `PATCH /api/resilience`). Cuando un error de límite de velocidad no incluye ninguna sugerencia de reintento ascendente, ese valor reemplaza el retroceso escalado para el proveedor y restablece `backoffLevel` a 0 (`open-sse/services/rotationConfig.ts::overrideFor`). Prioridad para un error de velocidad limitada, el más alto primero: sugerencia de reintento ascendente, luego `providerSpecificData.rotationOverrides.rateLimitResetSeconds` por conexión, luego el retraso de reintento por proveedor, luego env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS` y luego el retroceso escalado. Auto elimina el campo. Sólo afecta al motivo límite de tarifa, nunca a estados terminales.

**Techo interno `Retry-After` por proveedor.** Un `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` opcional (entero, 1–2592000, `PATCH /api/resilience`, vacío de forma predeterminada) limita una espera interna NEW que proviene del encabezado `Retry-After` ascendente: el tiempo de reutilización connection/model en `checkFallbackError()`, la espera interna leída por las rutas de error de transmisión y no transmisión (`internalRetryAfterMs`), la pausa de estado de clave y el tiempo de reutilización de rotación Codex. Se resuelve en el perfil efectivo como `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`). Normas:

- Solo se limitan las esperas creadas después de guardar la configuración; Los tiempos de reutilización ya almacenados caducan en su momento original.
- Con el límite máximo fijado, `Retry-After` se lee estrictamente: segundos enteros positivos o una fecha futura HTTP. `60junk`, `-1`, `0`, `1.5` y las fechas de vencimiento se descartan, y un `X-RateLimit-Reset` válido aún se aplica con su duración original (nunca tiene un límite).
- Los tiempos de reutilización de reglas explícitas, las rutas de cuota diaria (TPD), semanal y de sesión, las sugerencias de cuerpo/`RetryInfo` y la reformulación de la puerta de enlace sintética mantienen sus propios plazos.
- El `Retry-After` enviado de vuelta a los clientes no está limitado por esta configuración, con o sin un valor, tanto en errores de transmisión como en errores de no transmisión: permanece como lo envió el usuario, sujeto solo a `CLIENT_RETRY_AFTER_MAX_SECONDS`.
- Un proveedor sin valor mantiene exactamente el comportamiento anterior. No hay ninguna bandera de característica.

**Guardia anti-truenos:** evita que fallas simultáneas extiendan demasiado el tiempo de reutilización o incrementen doblemente `backoffLevel`.

**Los 429 con límite de concurrencia no suben en la escalera de retroceso.** Un `429` cuyo cuerpo informa un límite de concurrencia ("demasiadas solicitudes simultáneas", "límite de concurrencia", "límite de solicitudes paralelas", GLM `并发数过高`) significa que la cuenta está en buen estado pero ocupada. `checkFallbackError()` devuelve el motivo `concurrency_limited`: conmutación por error a la siguiente conexión ahora, enfríe esta para un `CONCURRENCY_LIMIT_COOLDOWN_MS` fijo (1s) o la sugerencia de reintento ascendente, mantenga `backoffLevel` sin cambios y configure `skipProviderBreaker`. Un organismo de cuota explícito sigue ganando, por lo que un organismo que también coincide con un patrón de cuota sigue siendo un veredicto de cuota. Detección: `looksLikeConcurrencyLimit()` en `src/shared/utils/classify429.ts`; veredicto: `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` (el `FailureKind` del interruptor) no ha cambiado y todavía lee `rate_limit` para estos cuerpos.

**Los bloqueos de contenido en streaming no enfrían la cuenta.** Cuando el controlador de bloqueo de contenido (`open-sse/utils/streamHandler.ts`) abandona una transmisión que no envió ningún resultado del modelo a tiempo, `markAccountUnavailable()` registra el error en la conexión pero no establece ningún tiempo de reutilización: el bloqueo pertenece a esa solicitud, generalmente un largo turno de razonamiento sin resultados todavía. Los operadores pueden volver a participar con `resilienceSettings.streamStallCooldown.enabled` ( `false` predeterminado).

**Señal de latencia voluntaria para la selección de cuenta `p2c`.** Cada intento enviado registra su tiempo hasta el primer byte y el resultado por conexión (y por modelo + de conexión) en una ventana móvil en memoria: las últimas 20 muestras en 15 minutos (`open-sse/services/connectionLatencyTracker.ts`, registrado desde `safeLogEvents()` en `src/sse/handlers/chatHelpers.ts`). Cuando `resilienceSettings.p2cLatency.weight` está por encima de `0` (rango 0-20, `0` = predeterminado desactivado), `compareP2CConnections()` en `src/sse/services/auth.ts` suma puntos `weight` para cada candidato del par. La mitad de eso proviene de la latencia como proporción del candidato más rápido (el doble de lento requiere la mitad completa) y la otra mitad de la tasa de error continuo. El término se aplica sólo cuando ambos candidatos tienen al menos 3 muestras, por lo que las cuentas nuevas no son penalizadas y su límite se mantiene por debajo de las penalizaciones por cuotas bloqueadas y cuotas agotadas. Esa regla significa que una cuenta lenta sigue ganando empates contra una que nunca ha sido probada, por lo que la que no ha sido probada nunca obtiene sus primeras muestras. `p2cLatency.oneSidedFloorMs` (rango 0-600000, `0` = predeterminado desactivado) opta por una comparación unilateral: cuando solo un candidato tiene 3 muestras, recibe la penalización de latencia si su TTFB promedio está por encima del piso, medido contra el piso (el doble del piso toma la mitad completa), más su mitad de tasa de error. El candidato no probado nunca es penalizado. No agrega ningún circuito propio: las cuentas fallidas todavía son manejadas por las capas de enfriamiento, bloqueo y disyuntor. Configúrelo con `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }` o `{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }` para agregar el piso de un lado.

**Los marcos de razonamiento reinician el presupuesto de estancamiento de contenido.** Un modelo de razonamiento puede pensar durante minutos antes de su primer token visible: Claude transmite fotogramas `thinking_delta` cuyo texto de pensamiento puede estar vacío, y Responses API transmite un elemento de razonamiento tras otro. `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) reconoce estos fotogramas y el perro guardián reinicia su presupuesto en cada uno de ellos en lugar de cancelar el turno. Todavía no son resultados del modelo, por lo que un turno que termina solo con razonamiento todavía se informa como vacío, y un turno que deja de razonar y solo envía latidos aún activa el perro guardián.

Los marcos binarios `reasoningContentEvent` de Kiro con una firma no vacía conservan esta actividad de razonamiento a través del ejecutor como un delta `reasoning_content` vacío. La firma no se envía. Los metadatos, los marcos incompletos y las firmas vacías no reinician el presupuesto de contenidos; el tiempo de espera de flujo activo independiente y la cancelación del cliente aún se aplican (`open-sse/executors/kiro/reasoning.ts`).

**Estados terminales (enfriamientos NOT ):**

- `banned` — establecido por detección de palabra clave prohibida/prohibición de cuenta (ver [BAN_DETECTION](../security/BAN_DETECTION.md) ). Los rechazos por solicitud ascendentes (`request_rejected`, por ejemplo Anthropic OAuth 403 "Solicitud no permitida") nunca lo configuran: se cuentan por conexión y modelo y sacan ese modelo de la rotación con un tiempo de reutilización creciente limitado a `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 h), o enfrían la conexión cuando no se conoce ningún modelo — `open-sse/services/requestRejectedStreak.ts`
- `expired` (transiciones a la terminal después de reintentos limitados — `EXPIRED_RETRY_MAX = 3` con retroceso exponencial — para que los errores transitorios OAuth puedan autocurarse antes de que la cuenta se desactive permanentemente)
- `credits_exhausted`

Estos persisten hasta que las credenciales cambian o un operador las restablece. No sobrescriba los estados de los terminales con estados de enfriamiento transitorios.

**Recuperación perezosa:** cuando pasa `rateLimitedUntil`, la conexión vuelve a ser elegible. Si se utiliza correctamente, `clearAccountError()` borra todos los campos de error.

### Exclusión voluntaria de refrigeración por conexión (`disableCooling`, #2997)

`providerSpecificData.disableCooling === true` mantiene una conexión enrutable a través de cada falla transitoria. El error aún se registra (`lastError`, `errorCode`), pero:

- el enfriamiento persistente nunca se mantiene: `buildMergedConnectionUpdate()` en `src/lib/db/providers.ts` elimina un `rateLimitedUntil` futuro, un `testStatus` transitorio (`unavailable` / `rate_limited`) y `backoffLevel` hasta `stripTransientCoolingForOptOut()` (`src/lib/db/providers/coolingOptOut.ts`), cualquiera que sea el escritor que los haya producido; `setConnectionRateLimitUntil()` es una operación no operativa;
- habilitar la bandera borra lo que ya persistía y `clearCoolingForOptedOutConnections()` barre esas filas al inicio;
- los bloqueos de modelo (`lockModel`, `lockExactModel`, `recordModelLockoutFailure`, `isModelLocked`), los tiempos de reutilización Codex child (codex/spark), el disyuntor con alcance de conexión, el rastreador de tiempo de reutilización combinado por conexión, el bloque de semáforo de cuenta y las pausas ascendentes del administrador de límite de velocidad, todos leen `isConnectionCoolingDisabled()` (`src/lib/db/providers/rateLimit.ts`, caché de 2 s).

Los estados de terminal (`banned`, `expired`, `credits_exhausted`, `deactivated`) aún desconectan la conexión, al igual que la protección de gasto de "bloqueo de uso adicional" Claude (`lastErrorSource: "extra_usage"`), que es una política del operador en lugar de enfriamiento. Los mecanismos de todo el proveedor (disyuntor del proveedor, ventana de enfriamiento del proveedor) no se ven afectados.

### Muro de uso Claude OAuth : restablecimiento del límite de sesión + del carril de menor prioridad

**Alcance:** Una conexión de suscripción Claude (OAuth). Ambas características son** suscripción por conexión** (Edite la conexión → Claude sección → `lowPriorityMode` / `autoLimitReset` en `providerSpecificData`, ambos predeterminados desactivados) y refleje los comandos Claude Code y `/low-priority` `/limit-reset` (contrato de cable capturado de Claude Code 2.1.263).

**Implementación:**

- Clasificación de respuesta + de la máquina de estado: `open-sse/services/claudeLowPriority.ts`
- Restablecer cliente status/claim : `open-sse/services/claudeLimitReset.ts`
- Gancho de ejecutor (inyección de encabezado + reintento en la misma cuenta): `open-sse/executors/base.ts::execute()`
- Persistencia de suscripción: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**Desencadenar:** el muro de uso de 5 horas — a `429` cuyos encabezados llevan `anthropic-ratelimit-unified-status: rejected` y, cuando la cuenta es elegible, `anthropic-ratelimit-unified-slow-offer: treatment`. No se envía nada ante ese primer muro 429; una ráfaga 429 sin encabezados unificados pasa por el camino de enfriamiento normal.

**Carril de menor prioridad** (`lowPriorityMode`):

- En el muro 429, el ejecutor acepta la oferta e inmediatamente vuelve a intentar la** mismo** cuenta con `anthropic-usage-limit: slow`; el carril permanece activo hasta el `anthropic-ratelimit-unified-reset` anunciado (+ 60s Grace) y cada solicitud en esa ventana lleva el encabezado. El 429 interceptado nunca llega a `handleChatCore`, por lo que la conexión es** no** se pone en tiempo de reutilización y no se gira.
- `anthropic-ratelimit-unified-slow-status` en respuestas posteriores: `active` / `not_needed` mantienen el carril; `slot_busy` (429) o un `529` esperan el `anthropic-ratelimit-unified-slow-retry-after` del servidor (predeterminado 20 s, abrazadera 5-600 s, ± 30 % de fluctuación) y vuelven a intentarlo, limitado por `anthropic-ratelimit-unified-slow-max-wait` (predeterminado 20 min, abrazadera 1 min-6 h) — después de que termina el carril y un enfriamiento de 10 minutos bloquea la re-aceptación. La espera también está limitada por lo que queda del tiempo de espera de inicio ascendente de la solicitud (`resolveFetchStartTimeout`, 10 min de forma predeterminada) menos un margen de 5 s: sin ese límite, la espera máxima predeterminada de 20 minutos sobreviviría a la solicitud y la suspensión se cancelaría a mitad de la espera, apareciendo un `TimeoutError` en lugar del elegante `max_wait` end + cool-off.
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`, un rollover de ventana de 5h, o `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (que finaliza como `extra_usage` en cualquier estado, ya que el excedente pagado ahora cubre la pared) finaliza el carril; la respuesta luego fluye hacia la ruta de enfriamiento normal. `budget_exhausted` se recuerda hasta el reinicio del presupuesto anunciado (≤ 8 días).
- La verificación del muro se ejecuta después de los 400 reintentos intraintentos impulsados por el propio ejecutor (edición de contexto, abrazaderas thinking/effort, aprendizaje automático de parámetros), por lo que un muro 429 que solo emerge en uno de esos reintentos aún se intercepta en lugar de alcanzar la ruta de enfriamiento.
- El estado está en memoria por conexión (un reinicio cuesta un muro adicional 429 para volver a aceptarlo).

**Restablecimiento del límite de sesión** (`autoLimitReset`, probado antes del carril cuando ambos están activados):

- bloque `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` ; cuando `arm: "reset"` y `available: true`, `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` con `{ "program": "juniper_tide" }` (organización UUID de `providerSpecificData.organizationUUID`, reserva de arranque).
- `result: reset|not_limited` → la solicitud se reintenta a máxima velocidad (sin encabezado lento). `already_used` / `not_offered` memoise `next_available_at` (predeterminado una semana); cualquier fallo retrocede 15 minutos. El reinicio es una vez por semana y aún cuenta para el límite semanal.

Guardias de regresión: `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`.

### Aplicar automáticamente restablecimientos bancarios

**Alcance:** Conexiones de suscripción Codex y Claude (OAuth).** Inscribirse** : la configuración `bankedResetAutoApply` está desactivada y en modo `dry-run` de forma predeterminada (Configuración → AI → Auto-aplicar restablecimientos bancarios).

**Objetivo:** gastar los reinicios bancarios por su cuenta cuando una cuenta llega a un límite de uso, en lugar de esperar a que un operador presione "Canjear" en la página de Límites del proveedor.

| Tipo de crédito (`creditTypes`) | lo que se redime                                              | donde corre                                                                    |
| ------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| `codexCredits`                  | Codex restablecer créditos                                    | trabajo en segundo plano, cada 60 s                                            |
| `claudeCredits`                 | subvenciones bancarias Claude (créditos `GRANT` )             | trabajo en segundo plano, cada 60 s                                            |
| `claudeSessionReset`            | Restablecimiento del límite de sesión semanal Claude (arriba) | ruta de solicitud, a través de la misma política que la alternancia por cuenta |

**Implementación:**

- Decisión pura (una regla establecida para ambos caminos): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- Trabajo en segundo plano: `src/lib/services/bankedResetAutoApply.ts` (iniciado en `src/instrumentation-node.ts`)
- Puerta de ruta de solicitud Claude : `src/lib/usage/claudeSessionResetPolicy.ts`, registrada a través de `setClaudeLimitResetPolicy()` en `open-sse/services/claudeLimitReset.ts`
- Historia, mayúsculas y webhook: `src/lib/usage/bankedResetAudit.ts`
- Historial API: `GET /api/settings/banked-reset-auto/history?limit=50` (autenticación de gestión)

**Orden de decisión** (la primera regla fallida es el motivo registrado):

1. Función desactivada, tipo de crédito desactivado o cuenta fuera de alcance (`accountScope` `all` / `selected` más el mapa `connections` por cuenta).
2. Fuera del horario opcional UTC (`startHourUtc` > `endHourUtc` cruza la medianoche).
3. Límites en las últimas 24 h: `maxPerAccountPerDay` (1), `maxPerDay` (3) y `minSpacingMinutes` (30) entre dos reembolsos cualesquiera.
4. Activador: una ventana `session` o `weekly` amurallada (leída de `getQuotaWindowStatus().reachedThreshold`, no `isAccountQuotaExhausted()`, que solo informa una cuenta con cada ventana gastada), o un crédito que vence dentro de `expiringCreditHours` (24) en una cuenta que ha utilizado al menos `expiringCreditMinUsedPercent` (50).
5. Guardia de reinicio natural: omita cuando la ventana amurallada de 5 horas se restablezca dentro de `sessionResetGuardMinutes` (90), o la ventana semanal amurallada dentro de `weeklyResetGuardHours` (12).
6. Piso semanal: omita un reinicio de 5 horas cuando el resto semanal esté por debajo de `weeklyFloorPercent` (10).
7. Modo `last-resort` : omita mientras a otra cuenta dentro del alcance del mismo proveedor le queden al menos `poolHeadroomPercent` (10) en ambas ventanas. Los desencadenantes del crédito vencido evitan esto.
8. `dry-run` registra una fila y no canjea nada; canjear `last-resort` y `eager`.

La falta de datos de cuota nunca desbloquea un canje: un tiempo de reinicio desconocido o saltos de uso semanal.

**Restablecimiento de sesión Claude :** Con la función desactivada o `claudeSessionReset` desactivado, el interruptor `autoLimitReset` por cuenta decide exactamente como antes. Con ambos activados, la función reemplaza las alternancias por cuenta: una cuenta dentro del alcance puede reclamar solo cuando la política lo permite, y en el modo `dry-run` no se realiza ningún reclamo.

**Seguridad:** el trabajo canjea como máximo un crédito por tick, decide antes de enumerar los créditos (una cuenta omitida nunca aparece en la lista), utiliza claves de idempotencia `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>` y respalda una cuenta durante 1 hora después de una inclusión o canje fallido. Cada decisión de canje, fracaso y ejecución en seco se escribe en `audit_log` (`action: "bankedReset.redeem"`, sin tokens ni identificadores de crédito); los límites se cuentan a partir de esas filas, por lo que sobreviven a los reinicios. Los canjes exitosos también activan el webhook `provider.reset_redeemed`.

Guardias de regresión: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`.

### Afinidad de sesión (#7274)

**Alcance:** una sesión de cliente (encabezado `X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` ) anclada a una conexión, para** cualquier** proveedor.

**Objetivo:** mantenga un agente de múltiples turnos (Claude Code, Aider, agentes personalizados) en la misma cuenta en todas las solicitudes, lo que reduce la pérdida de contexto entre cuentas y los repetidos arranques en frío 429 en proveedores con estado de sesión por cuenta.

**Implementación:**

- resolución TTL : `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- Pin selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- Nuevos pines: `fill-first`, `priority` y `cost-optimized` fijan una nueva sesión en la primera cuenta elegible en orden de prioridad (omitiendo las cuentas en su límite de simultaneidad), de modo que las prioridades más bajas permanezcan solo en conmutación por error. `expiry-first` con `expiryFirstOrder: "deadline"` lo fija a la cuenta cuya cuota se restablece primero. Las otras estrategias de cuenta, y `expiry-first` en su orden `rate` predeterminado, lo fijan a la cuenta utilizada menos recientemente (`startsNewSessionsOnLru()`).
- Extracción de encabezado (genérico, cualquier proveedor): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- Tabla de pines persistentes: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- Configuración: `sessionAffinityTtlMs` ( TTL global en ms, `0` deshabilitado) — `src/lib/db/settings.ts`. Se cambió el nombre del `codexSessionAffinityTtlMs` exclusivo del Codex por la migración `124_generic_session_affinity_ttl.sql`, que transfiere cualquier Codex TTL configurado previamente como nuevo valor predeterminado.

Antes de #7274, `resolveSessionAffinityTtlMs()` se vinculaba a `0` para todos los proveedores excepto `codex`, por lo que la configuración TTL (y los encabezados de sesión) no tenía ningún efecto en ningún otro lugar a pesar de que el mecanismo de fijación y la extracción de encabezados ya eran independientes del proveedor. La solución eliminó ese retorno anticipado; TTL ahora se aplica uniformemente a todos los proveedores una vez configurados globalmente por encima de `0`.

Los tres encabezados de afinidad de sesión nunca se reenvían ascendentes. Los ejecutores — crean sus propios encabezados ascendentes desde cero en lugar de pasar los encabezados del cliente, por lo que esto sigue siendo solo una identificación de correlación interna.

### Conmutación por error después de una credencial revocada (`revokedCredentialFailover`)

**Alcance:** una solicitud de cliente (cada objetivo de una solicitud combinada la comparte). Optar por participar; ausente o `any-account` mantiene la conmutación por error predeterminada.

**Objetivo:** cuando una cuenta responde con una clase de revocación 401 (`token_invalidated`, `token_revoked`, un token de actualización rechazado, una cuenta desactivada), el enrutador predeterminado reproduce la solicitud en la siguiente cuenta. Para los puestos OAuth que comparten un espacio de trabajo ascendente (por ejemplo, varios puestos ChatGPT Business/Team ), se reproduce una conversación que comenzó en el puesto revocado en un puesto hermano del mismo espacio de trabajo. Los operadores que prefieran mostrar el 401 pueden limitar o desactivar esa conmutación por error.

- Configuración: `revokedCredentialFailover: { mode, providers }` — `mode` es `any-account` (predeterminado), `other-workspace` (omitir cuentas con el mismo `providerSpecificData.workspaceId`, el valor Codex envía como `chatgpt-account-id`) o `none` (ninguna otra cuenta del proveedor; el cliente obtiene el 401). `providers` anula `mode` por identificación de proveedor. Esquema: `src/shared/validation/settingsSchemas.ts`; resolución: `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`.
- Aplicación: `src/sse/handlers/chat/revokedCredentialFailover.ts` (clasificador y guardia con alcance de solicitud), conectado a `handleSingleModelChat` en `src/sse/handlers/chat.ts`. Un objetivo combinado que el guardia bloquea se responde localmente con `revoked_credential_failover_blocked`, un código con alcance de solicitud, por lo que la cuenta que nunca marcó no se enfría.
- Solo cambia la conmutación por error bajo solicitud. La cuenta revocada todavía está marcada con `markAccountUnavailable` y la ruta de actualización como antes, y una solicitud posterior se enruta normalmente. Las cuentas sin una identificación de espacio de trabajo nunca se consideran compartidas; use `none` cuando sea demasiado permisivo.

Guardia de regresión: `tests/unit/revoked-credential-failover.test.ts`.

### Arrendamientos exclusivos de conexión de sesión administrada

**Alcance:** Un HTTP client/session administrado activo posee una conexión OmniRoute elegible.

**Objetivo:** Proporcionar propiedad de conexión exclusiva y duradera para clientes que necesitan un límite de enrutamiento rígido entre solicitudes. Esto difiere de la afinidad de sesión, que es una preferencia de continuidad suave: un arrendamiento exclusivo persiste en el estado del ciclo de vida en SQLite, impone la unicidad global de propietario activo y conexión activa y rechaza una generación obsoleta antes del envío del proveedor.

La función es de suscripción voluntaria por clave API. Una clave administrada debe tener el alcance `lease:exclusive` y una lista `allowedConnections` explícita y no vacía. Cualquier cliente HTTP puede utilizar el punto final del ciclo de vida; no se requiere ningún nombre de cliente, agente de usuario, proveedor, método OAuth o modelo. El arrendamiento posee una conexión, no un modelo, por lo que un cambio de modelo conserva la vinculación mientras la conexión sigue siendo normalmente elegible. Las reglas normales de modelo, cuota, estado, tiempo de reutilización y lista de permitidos siguen teniendo autoridad y pueden hacer la transición de la misma generación a otra conexión elegible gratuita.

El ciclo de vida es `POST /api/v1/session-leases` con acciones JSON `acquire`, `renew` y `release`. Las solicitudes de inferencia administradas presentan el valor `X-OmniRoute-Lease-Owner` opaco y `X-OmniRoute-Lease-Generation` exacto. El propietario utiliza `vlo_` seguido de 43 caracteres base64url; sólo se almacena su hash SHA-256. Cada valla de despacho final también vincula la clave API autenticada ID y la conexión activa ID. Los encabezados de control de arrendamiento se eliminan de los registros, las instantáneas de solicitudes retenidas y los encabezados de los ejecutores ascendentes.

Si el enrutamiento ordinario tiene candidatos administrados elegibles pero cada candidato libre está ocupado por un arrendamiento activo externo, OmniRoute devuelve HTTP `429`, un código de capacidad de arrendamiento no disponible, un estado de espera de capacidad y un `Retry-After` acotado derivado del vencimiento relevante más temprano. La elegibilidad vacía ordinaria no es una disputa de arrendamiento y mantiene su semántica de error de enrutamiento existente.

Los mecanismos relacionados permanecen separados:

- La ocupación de la sesión OAuth es una distribución flexible local del proceso para las cuentas OAuth.
- Los semáforos de cuentas otorgan permisos de concurrencia de solicitudes y finalizan cuando se completa una solicitud.
- Los arrendamientos exclusivos de sesiones administradas son propiedad de ciclo de vida duradero con un límite de generación.

---

## 3. Bloqueo de modelos

**Alcance:** combinación de proveedor + conexión + modelo.

**Alcance según el estado:** el estado que provoca el fallo determina la clave en la que se escribe el bloqueo
(`resolveLockoutScope()` en `open-sse/services/accountFallback/exactModelLock.ts`):

- `429` / `403` / `402` — una señal de cuota o autorización — bloquea la **familia de cuota**:
  para codex, todo el alcance `codex` / `spark` (cada modelo `gpt-5*` de
  la conexión); para otros proveedores, `getQuotaScopedModelForProvider()`.
- `404` bloquea el modelo sin modificaciones (`getModelLockKey()` restringe `not_found`).
- Cualquier otro estado — fallos de transporte/servidor `5xx` y el `502` sintetizado por OmniRoute
  a partir de la validación de calidad — bloquea únicamente la tupla **exacta**
  de proveedor/conexión/modelo. Un flujo defectuoso en un modelo no demuestra nada sobre la cuota de la cuenta;
  antes de esta regla, una respuesta vacía en
  `codex/gpt-5.6-luna` eliminaba todos los modelos `gpt-5*` de esa conexión del
  enrutamiento durante 2–30 min (con escalado), mientras su cuota permanecía intacta.
- La opción `scope` explícita del llamador siempre prevalece (Antigravity pasa `"exact"`).

**Propósito:** evitar deshabilitar una conexión completa cuando solo un modelo no está disponible o tiene una cuota limitada.

**Ejemplos:**

- Proveedores con cuotas por modelo que devuelven 429
- Proveedores locales que devuelven 404 para un modelo inexistente
- Fallos de permisos específicos del proveedor para modos/modelos (por ejemplo, modos de Grok)

**Implementación:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### Panel de control de tiempos de espera de modelos (v3.8.0)

UI: Configuración → Tiempos de espera de modelos (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

Muestra los bloqueos activos con: proveedor, conexión, modelo, motivo y expiresAt. Los operadores pueden volver a habilitar manualmente un modelo desde la tarjeta.

**API REST:**

- `GET /api/resilience/model-cooldowns` — lista los bloqueos activos
- `DELETE /api/resilience/model-cooldowns` — vuelve a habilitar manualmente. Cuerpo: `{provider, connection, model}`. Autenticación: management.

### Gestor de tiempos de espera

UI: Supervisión → Gestor de tiempos de espera (`src/app/(dashboard)/dashboard/resilience/cooldowns/`).

Una página para cada conexión que está fuera del enrutamiento por un motivo transitorio, en lugar de
abrir la página de cada proveedor. Muestra los tiempos de espera de las conexiones, los bloqueos de modelos y los estados terminales,
los elimina por conexión, para una selección o para todas las conexiones de un proveedor,
y edita las reglas de tiempo de espera más ajustadas: `streamStallCooldown.enabled` y el
tiempo de espera base `connectionCooldown` de OAuth / clave de API, así como el número máximo de pasos de retroceso (guardados mediante
`PATCH /api/resilience`). Los estados terminales (`banned`, `expired`, `credits_exhausted`) se
muestran, pero nunca se eliminan aquí.

La tarjeta **Reglas de tiempo de espera de errores** de la misma página edita las reglas de errores del operador
(`settings.providerErrorRules`) y los valores predeterminados generales por proveedor
(`settings.providerErrorDefaults`) mediante `PATCH /api/settings`; consulta "Reglas declaradas por el operador"
en §7 para saber cómo coinciden. Las duraciones son Predeterminada (sin tiempo de espera explícito), 30 min,
1 h, 5 h, 24 h o un valor personalizado de 1 a 43.200 minutos (30 días).

**API REST** (`src/lib/resilience/cooldownManager.ts`, autenticación: management):

- `GET /api/resilience/cooldowns[?provider=]` — conexiones con estado, tiempo de espera restante,
  nivel de retroceso, último tipo de error y bloqueos de modelos (sin credenciales)
- `POST /api/resilience/cooldowns` — cuerpo `{connectionIds: string[]}` o
  `{all: true, provider?}`; devuelve `{cleared, unchanged, skippedTerminal, lockoutsCleared}`

### UI de configuración de bloqueos + recuperación por reducción tras éxitos (v3.8.23)

El bloqueo de modelos pasó de ser un comportamiento codificado siempre activo a una función
totalmente configurable y opcional, con su propia tarjeta de configuración y una ruta de recuperación autorreparable.

**Tarjeta de configuración:** Configuración → Bloqueo de modelos
(`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`).
Esto es **distinto** de `ModelCooldownsCard`, de solo lectura, mencionado arriba (que solo
_hace una lista_ de los bloqueos activos); la nueva tarjeta _configura los parámetros_. Los valores predeterminados
se encuentran en `DEFAULT_MODEL_LOCKOUT_SETTINGS`
(`src/lib/resilience/modelLockoutSettings.ts`):

| Configuración           | Valor predeterminado             | Significado                                                                              |
| ----------------------- | -------------------------------- | ---------------------------------------------------------------------------------------- |
| `enabled`               | `false`                          | Interruptor maestro: el bloqueo de modelos está **desactivado de forma predeterminada**. |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | Estados ascendentes que cuentan como un fallo con alcance de modelo.                     |
| `baseCooldownMs`        | `120_000` (120 s)                | Duración inicial del bloqueo para el primer fallo.                                       |
| `maxCooldownMs`         | `1_800_000` (30 min)             | Límite del tiempo de espera escalado.                                                    |
| `maxBackoffSteps`       | `10`                             | Número máximo de pasos de escalado del retroceso exponencial.                            |
| `useExponentialBackoff` | `true`                           | Indica si los fallos repetidos aumentan exponencialmente el tiempo de espera.            |

La configuración se conserva mediante el almacén de configuración normal y se valida mediante el
esquema de configuración de resiliencia; la tarjeta limita `baseCooldownMs`/`maxCooldownMs`
(con `maxCooldownMs ≥ baseCooldownMs`) y `maxBackoffSteps`.

**Recuperación por reducción tras éxitos:** la recuperación **no** depende únicamente de que expire el temporizador. Una
respuesta correcta reduce el recuento de fallos del modelo, de modo que un modelo que se recuperó
a mitad de la ventana deja de escalar (y se desbloquea) antes de que expire su temporizador. En un destino de combinación correcto,
`open-sse/services/combo.ts` llama a `decayModelFailureCount()`
(`open-sse/services/accountFallback.ts`), que **divide por dos** el
`failureCount` almacenado (`Math.floor(failureCount / 2)`); cuando llega a `0`, la entrada de bloqueo se elimina por completo. Su
contraparte, `recordModelLockoutFailure()`, incrementa el recuento (y escala el tiempo de espera) en los fallos que ocurren dentro de la ventana de escalado. Esta reducción tras éxitos se suma a la simple expiración del temporizador:
cualquiera de las dos rutas puede volver a habilitar un modelo.

### Enfriamiento del modelo de clave cruzada (activado, desactivado de forma predeterminada)

**Alcance:** modelo + del proveedor, en cada connection/key de ese proveedor.

**Objetivo:** evitar que una única interrupción transitoria de aguas arriba se multiplique por el tamaño del grupo de claves. Cuando varias claves distintas de un proveedor responden al mismo modelo con un error transitorio del servidor, rotar las claves restantes simplemente quema cada intento por el mismo error. Una vez que el guardia se activa, enfría el modelo en las teclas ALL durante un breve período para que el enrutamiento avance a un modelo hermano o al objetivo inmediatamente; otros modelos del mismo proveedor siguen siendo elegibles.

**Implementación:** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config), grabado de `markAccountUnavailable()` en `src/sse/services/auth.ts`, consultado por `isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()` en `open-sse/services/accountFallback.ts` y borrado por `clearModelLock()`, `decayModelFailureCount()` (respuesta saludable) y `clearAllModelLockouts()`. `scanTransientModelLock()` y el asistente de enfriamiento del combo clasifican el motivo `cross_key_model_cooldown` como transitorio para esperas breves de reintento del combo.

**Invariantes:**

- Desactivado a menos que `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` ( `false` predeterminado).
- Dispara solo después de >= `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` ( `2` predeterminado)** distinto** `connectionId` s fallan en el mismo `(provider, model)` con un estado de calificación dentro de `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` ( `120000` predeterminado).
- Una tecla que falla repetidamente nunca la activa; la ventana de falla se reinicia cuando se dispara el tiempo de reutilización.
- `429` nunca se cuenta, incluso si figura en la lista; solo se aceptan códigos 5xx transitorios ( `502,503,504` predeterminado).
- La duración del tiempo de recuperación es `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` ( `45000` predeterminado); La caducidad es diferida y failures/entries obsoletos se eliminan en lectura y escritura, con un mapa limitado para que el estado no pueda perder memoria.
- Filtro de proveedor opcional: `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` (identificadores canónicos separados por comas, = sin configurar todos los proveedores).

Guardia de regresión: `tests/unit/cross-key-model-cooldown.test.ts`.

**Estado:** los bloqueos se mantienen **en memoria** (mediante `Map`s por proceso de
`ModelLockoutEntry`, con claves `provider:connectionId:model`; los bloqueos de ámbito exacto usan
`provider:connectionId:exact:model`), y no se persisten en
la base de datos — se pierden al reiniciar. Los _ajustes_ se persisten; el _estado_ activo de los
bloqueos es efímero.

---

## 4. Control de concurrencia de cuotas compartidas (v3.8.36)

Las cuentas de suscripción (GLM, MiniMax, etc.) a menudo aceptan solo ~ 1 a 3 solicitudes simultáneas; exceder eso activa 429 y tiempos de reutilización. Esto es agudo bajo** cuota compartida** (`qtSd/…`), donde varias claves API comparten una cuenta ascendente. Tres capas evitan que una cuenta compartida se inunde.

### Límite de simultaneidad por conexión (`max_concurrent`)

Cada conexión de proveedor puede declarar un límite máximo `max_concurrent` (`provider_connections.max_concurrent`, establecido en la conexión modal / API / DB). Déjalo vacío sin límite. Esta es la única perilla que controla la capa de serialización debajo de — y la establece en la simultaneidad real de la cuenta (por ejemplo, GLM ~ 1, MiniMax ~ 2).

En un combo con una estrategia ordenada, un objetivo cuyas conexiones están al límite se pasa por alto mientras que otro objetivo puede atender la solicitud. Cuando un paso no nombra ninguna conexión, la estrategia de cuenta del proveedor elige entre las conexiones que todavía tienen un espacio. Cuando ninguno puede, o cuando el combo tiene un solo objetivo, un paso que no nombra ninguna conexión espera un espacio. Un paso que nombra su conexión, o que la estrategia se expande a un objetivo por conexión, no espera a menos que su proveedor tenga su propia cola de cuentas: cuando se omite cada paso de esta manera, la respuesta es `429 concurrency_limited`. Con `queueDepth` encima de `0` en el combo, ambos tipos de pasos esperan hasta `queueTimeoutMs` para obtener un espacio antes de que el combo continúe.

### Límites de simultaneidad por modelo (`modelConcurrency`)

Una conexión también puede declarar límites de concurrencia exactos por modelo dentro de su mapa `rateLimitOverrides` :

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

Configúrelo en el modal de conexión (** El límite de tasa anula los límites de simultaneidad por modelo →** , un `model=cap` por línea) o mediante `PATCH /api/providers/[id]` con la misma forma JSON. Semántica clave:

- **Para toda la conexión frente a un modelo específico:** `maxConcurrent` sigue siendo el límite máximo compartido para toda la conexión. Cuando se aplican ambas, ambas puertas se adquieren atómicamente en la misma puerta compuesta (`global → provider → account → model`); el comportamiento efectivo es el límite aplicable más estricto.
- **Coincidencia exacta de modelo-clave:** la clave es la cadena del modelo pasada al ejecutor después de la resolución de enrutamiento — normalmente la identificación del modelo ascendente (`glm-5`), no un alias `provider/model` del lado del cliente (`zai/glm-5` no coincide con `glm-5`). Los valores son límites máximos de solicitudes simultáneas de números enteros positivos.
- **Cola local, sin descubrimiento:** las solicitudes excedentes se ponen en cola localmente con la semántica queue/timeout existente (errores de admisión `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` escritos). OmniRoute no descubre ni infiere la política ascendente, — aplica los límites exactos que configuró el operador. Una puerta de modelo saturada nunca desactiva al proveedor y nunca crea un bloqueo de modelo permanente; El comportamiento 429/cooldown/fallback ascendente sigue siendo el mecanismo de protección contra errores.
- **Alcance por conexión y por proceso:** los límites son por conexión de base de datos y se mantienen en la memoria, por lo que dos conexiones que reutilizan la misma clave API ascendente no se coordinan entre sí.
- **Sin configurar significa sin cambios:** omitir el mapa (o dejar el campo del tablero en blanco) no agrega ninguna puerta de modelo. Configuración de ejemplo sin afirmar ningún límite de proveedor universal:

```text
glm-5=1
glm-4.7=3
```

<a id="per-connection-daily-request-cap-rpd"></a>

### Límite de solicitudes diarias por conexión (`rpd`)

`rateLimitOverrides.rpd` limita la cantidad de solicitudes de chat que envía una conexión por día. Configúrelo en el modal de conexión (** El límite de velocidad anula → RPD** ) o a través de la API; `0` o un campo en blanco significa que no hay límite:

```json
{ "rateLimitOverrides": { "rpd": 200, "rpdResetMode": "fixed", "rpdResetTime": "08:30" } }
```

- **Reiniciar:** `rolling` (predeterminado) cuenta las últimas 24 horas; `fixed` comienza un nuevo día en `rpdResetTime` (UTC, `00:00` predeterminado).
- **Ventana:** `rpdWindowHours` (1–24, predeterminado 24) acorta el período que cubre el límite. Rolling cuenta tantas horas atrás. Se corrigió el conteo de ventanas de esa longitud desde `rpdResetTime` y comienza desde allí todos los días: `5` desde `00:00` se reinicia a las 05, 10, 15, 20 y 00 h.
- **Lo que cuenta:** cada intento de chat entregado al proveedor, los fallidos y las pruebas del modelo de panel incluidas. Una solicitud que la cola local rechaza le devuelve su espacio.
- **En la gorra:** la conexión obtiene `rate_limited_until` = su siguiente reinicio y la solicitud se dirige a otra cuenta o destino combinado. Al no quedar nada, el cliente recibe un error de límite de tasa. Se trata de un rechazo local: ni fallo del interruptor, ni bloqueo del modelo.
- **cambiando la tapa** levanta la pausa que escribió el viejo y lleva la cuenta. Un tiempo de reutilización más largo establecido por el proveedor nunca se acorta ni se elimina.
- **Reanudar:** Los recuentos se mantienen en `key_value` (espacio de nombres `rpdCounters`), se escriben en 15 segundos y al apagar.

### Serialización de solicitudes de cuota compartida

Cuando un envío de cuota compartida apunta a una conexión que declara un `max_concurrent` positivo, las solicitudes simultáneas a esa** cuenta** se serializan a través de un semáforo por conexión (clave `qsconn:<connectionId>`): solicitudes excesivas** espera en la cola** en lugar de inundar la cuenta. Es** falla de apertura** — una cola saturada o un tiempo de espera continúa sin un espacio en lugar de rechazar una solicitud despachable. Alternar** Configuración → Resiliencia → Simultaneidad por conexión de cuota compartida** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, activado por defecto). Sin un límite `max_concurrent` el comportamiento no cambia.

> La puerta de enrutamiento de cuota compartida (`selectQuotaShareTarget`, DRR + P2C) en sí misma se abre a prueba de fallos y solo _desprioriza_ una conexión con límite máximo — con un grupo de conexiones únicas que no puede limitar, por lo que este semáforo es lo que realmente contiene la inundación.

### Reintento combinado con tiempo de reutilización

Para cada estrategia de combo, excepto round robin, fusión y canalización (cuando están habilitadas), una solicitud que cristalizaría un 429 para un tiempo de reutilización transitorio SHORT espera y se vuelve a enviar en lugar de devolver el 429 — Esto cubre ventanas TPM/RPM de clase Gemini (~ 60s reintento después) en combos de múltiples modelos, por ejemplo, ambos objetivos de un combo de 2 modelos que alcanzan un límite de velocidad por modelo. Delimitado por `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) en** Configuración → Resiliencia** ; `COMBO_COOLDOWN_WAIT_*` env vars establece los valores predeterminados hasta que se guarda un valor allí. Nunca espera por motivos `quota_exhausted` (bloqueado hasta medianoche) o auth/not-found. Con `comboTimeoutMs` configurado, una espera que no puede terminar antes de esa fecha límite no comienza (#18998): el combo responde de inmediato con su respuesta terminal en lugar de un `COMBO_TIMEOUT` 504.

Un objetivo cuyo bloqueo se agotó mientras un objetivo más lento todavía se negaba ya está libre, por lo que el combo comienza una ronda adicional a la vez en lugar de esperar al más lento. La ronda extra no cuenta para `maxAttempts`, pero sus llamadas cuentan para `maxGlobalAttempts`. Si falla, la siguiente espera es para los objetivos que todavía estaban bloqueados cuando comenzó, y esa espera cuenta. No hay ronda extra cuando no se permite esperar o cuando `comboTimeoutMs` deja menos tiempo que el que tomó la última ronda.

Round-robin todavía usa esta espera para un turno de Codex nativo anclado a una conexión.

Un combo puede optar por no participar con `config.comboCooldownWaitEnabled: false`. Solo `false` literal deshabilita estas esperas combinadas compartidas (esperas de enfriamiento posteriores al envío y esperas circuit-open/model-lock previas al envío) y su extensión de tiempo de espera de presupuesto de espera. Missing o `true` preserva la política global; `true` no puede habilitar la espera deshabilitada globalmente. Un `targetTimeoutMs` explícito todavía gana. Esta exclusión voluntaria no cambia la espera previa al envío separada del Codex nativo.

La misma puerta cubre el caso previo al envío (#16319): cuando cada objetivo de un combo se omite antes de realizar cualquier intento porque su modelo se encuentra en un bloqueo transitorio corto, la ruta de intento cero espera el bloqueo bajo los mismos techos y vuelve a enviar, en lugar de responder a un `503 ALL_TARGETS_SKIPPED` sin pistas. Cuando no se permite ninguna espera (techo, intento o presupuesto agotado, o la función está desactivada), la respuesta del terminal se actualiza a `429 rate_limit_error` llevando `retry_after` / `reset_at` desde la primera expiración del bloqueo transitorio; Los bloqueos de cuota, autenticación y no encontrado mantienen el 503 sin pistas.

```text
#16319 · comboCooldownWait · pre-dispatch (attempts = 0)
all targets skipped + transient model lockout:
  enabled ∧ 0 < waitMs ≤ maxWaitMs ∧ attempt < maxAttempts ∧ budgetLeftMs ≥ waitMs
    → wait → re-dispatch
  wait = false → HTTP 429 rate_limit_error
  retry_after / reset_at ← earliest transient lock expiry
quota_exhausted / auth_error / not_found / not_found_local:
  no transient hint → HTTP 503 ALL_TARGETS_SKIPPED
```

---

## 5. Control de admisión de la cola de solicitudes (v3.8.49 · issue #6593)

**Alcance**: la cola local de limitación de tasa por proveedor+conexión (`open-sse/services/rateLimitManager.ts`, respaldada por Bottleneck), una capa por debajo de los tres mecanismos anteriores.

**`maxWaitMs` limita la espera en cola; `executionMaxWaitMs` limita la ejecución.**
Ambos están deliberadamente separados y ninguno alimenta al otro.

`resilienceSettings.requestQueue.maxWaitMs` es el **presupuesto de espera en cola**: cubre la espera por una ranura de proveedor y después la permanencia en estado QUEUED, y su temporizador se cancela en el momento en que el trabajo sale de QUEUED y comienza a ejecutarse (`rateLimitManager.ts`, `wrappedFn`). Una solicitud que lo excede nunca llega al upstream. Valor predeterminado: 30000 ms, proporcionado por `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS` en `src/lib/resilience/settings.ts` y fijado por `tests/unit/ratelimit-admission-control-6593.test.ts`, de modo que un cambio en él pone esa prueba en rojo en lugar de dejar este párrafo silenciosamente desactualizado.

`resilienceSettings.requestQueue.executionMaxWaitMs` es lo que Bottleneck recibe como `expiration` del trabajo, cuyo temporizador solo se inicia después del despacho. Es una salvaguarda para ejecutores que no tienen un tiempo de espera de upstream propio, y se eleva hasta el tiempo de espera de inicio del fetch del propio ejecutor cuando este es mayor, de modo que no puede cortar una respuesta en curso saludable. Valor predeterminado: 600000 ms (10 min).

Alimentar el presupuesto de la cola en `expiration` es lo que antes mataba a los gateways no incrementales a mitad de vuelo —legítimamente funcionan durante minutos antes de los primeros bytes— y es la razón por la que una expiración se expone como `code: "RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504), mientras que el presupuesto de la cola lleva el código de tiempo de espera de cola. Se puede sobrescribir cualquiera de los dos mediante `RATE_LIMIT_MAX_WAIT_MS` / `RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (entorno) o el panel (**Configuración → Resiliencia**). Ambos se acotan a 1 ms–24 h al normalizarse.

**Precedencia, para ambos:** la variable de entorno solo proporciona el _valor predeterminado_. Un valor persistido en `resilienceSettings.requestQueue` (panel / parche de API, almacenado en `key_value`) tiene prioridad sobre él, y un `rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` por conexión tiene prioridad sobre ese. Por lo tanto, establecer la variable de entorno en un despliegue que ya tiene un valor persistido no cambia nada: borre o actualice la configuración persistida en su lugar.

La permanencia en cola está limitada por `maxWaitMs`; `maxQueueDepth`, más abajo, limita cuántos llamadores pueden estar en cola a la vez.

**Reintentos declarados en el cuerpo: espaciado frente a bloqueo.** Un cuerpo 429 puede indicar su propia espera (Gemini `RetryInfo.retryDelay`, texto "retry after Ns"), que `updateFromResponseBody` lee. Una espera que cabe en el `maxWaitMs` de la conexión es espaciado: el limitador vacía su reserva durante ese tiempo y las llamadas en cola se despachan cuando esta se rellena. Una espera más larga que `maxWaitMs` no es algo que la cola pueda aguantar: Gemini responde a una cuota diaria agotada con `retryDelay: "86399s"`. El `Retry-After` retransmitido en el 429 reconstruido (#16528) ya hace que el motor de fallback bloquee el modelo durante esa ventana, pero pausar también el limitador por ello seguiría bloqueando cualquier llamada que llegue a la clave antes de tiempo (después de un reinicio de resiliencia, por ejemplo) durante todo el `maxWaitMs`. Cuando tal espera proviene de un detalle `RetryInfo` tipado de Google (la procedencia `google_rpc_retry_info`) y el limitador de la clave ya tiene como ámbito el modelo (véase `getLimiterKey`), el 429 se convierte en su lugar en un bloqueo del modelo en esa conexión (`lockModelForLongBodyRetry` en `open-sse/services/rateLimitManager/bodyRetryPause.ts`, con un tope de 24 h), y el limitador queda sin pausar. La selección de cuenta se salta esa clave por ese bloqueo mediante `isModelLocked()`, y lo mismo hace la compuerta de pre-despacho del combo para los destinos fijados a la conexión. En antigravity, cuyo limitador es por familia de cuotas, el bloqueo recae sobre el modelo exacto, como sus otros bloqueos de cuota. El nombre que el cliente pidió también se bloquea cuando un alias lo resolvió a ese modelo, porque esas comprobaciones usan el nombre solicitado; se bloquea de forma exacta (`lockExactModel`), de modo que un alias que cruza una familia de cuotas de antigravity o un ámbito de codex nunca bloquea el suyo propio. Una pista en prosa, un `retryDelay` sin tipo o un limitador compartido por toda la conexión mantiene la pausa. Cuando el limitador que la ruta 429 acaba de reconstruir sí se pausa, un llamador cuyo tiempo restante en cola termina antes que la pausa es rechazado de inmediato con el código de tiempo de espera de cola (`checkLimiterPause`), en lugar de esperar a que ese tiempo expire; el fin registrado se ancla antes de que se construya el limitador, donde Bottleneck inicia su reloj de refresco, y cualquier cambio posterior en la reserva lo olvida. Cubierto por `tests/unit/rate-limit-long-body-retry-lockout.test.ts` y `tests/unit/rate-limit-body-retry-pause.test.ts`.

**`maxQueueDepth` — límite de admisión opcional (nuevo).** `resilienceSettings.requestQueue.maxQueueDepth` limita cuántas solicitudes pueden estar en cola (aún no despachadas) para un proveedor+conexión a la vez. Cuando la cola ya contiene `maxQueueDepth` solicitudes, una nueva solicitud se rechaza rápidamente con un error tipado `code: "RATE_LIMIT_QUEUE_FULL"` **antes** de que llegue siquiera a `limiter.schedule()`, de modo que el rechazo es barato y ocurre antes de cualquier trabajo posterior de compresión de prompts / traducción para esa solicitud. Valor predeterminado `0` = desactivado, lo que preserva el comportamiento existente de cola ilimitada; acotado a 0–100000. Se sobrescribe mediante `RATE_LIMIT_MAX_QUEUE_DEPTH` (entorno) o `resilienceSettings.requestQueue.maxQueueDepth` (panel/parche de API).

La comprobación de admisión en sí es una función pura (`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`), por lo que se puede probar de forma unitaria sin un limitador Bottleneck real.

> El RFC que abrió #6593 también propuso un flag `bypassCompressionOnRateLimit`.
> El pipeline `open-sse/services/compression/` de este repositorio es
> compresión de prompt/contexto en la solicitud saliente al LLM (`chatCore.ts`,
> alrededor del bloque `resolveCompressionSettings`/`selectCompressionStrategy`),
> no compresión de respuestas HTTP sobre cuerpos 429 sintetizados — no existe
> una ruta de código correspondiente para un flag de bypass literal. Ese paso
> de compresión de prompt también se ejecuta actualmente _antes_ de
> `withRateLimit()` en el pipeline de solicitudes, por lo que reordenarlo para
> omitirlo ante un rechazo por cola llena es un cambio separado y mayor que el
> alcance de este issue; intencionalmente **no** se implementó aquí y se deja
> como trabajo posterior si la ganancia de ahorro de CPU justifica el riesgo
> de reordenar.

### Red de seguridad de activación automática de límite de tasa y protección de conexiones (`rateLimitProtection`)

**Red de seguridad de activación automática** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, predeterminado `true`):
De forma predeterminada, OmniRoute habilita automáticamente la protección de cola de límite de tasa para todas las conexiones activas de proveedores con clave API (`getProviderCategory(provider) === "apikey"`). Esto garantiza que las solicitudes entrantes hacia claves API ascendentes sensibles a límites de tasa se encolen y se regulen a través de Bottleneck en lugar de irrumpir en ráfagas que provocan errores 429 ascendentes. La red de seguridad puede anularse mediante la variable de entorno `RATE_LIMIT_AUTO_ENABLE` (`false`/`0`/`off` la desactiva, `true`/`1`/`on` la fuerza a activarse), que tiene prioridad sobre la configuración persistida del panel (**Configuración → Resiliencia** / `PATCH /api/resilience`).

**Semántica de `rateLimitProtection` por conexión:**
La protección de límite de tasa por conexión se registra mediante el campo booleano `rateLimitProtection` en las conexiones de proveedores (persistido como `rate_limit_protection` en SQLite):

- **Activada explícitamente (`rateLimitProtection === true`)**: La protección de límite de tasa está explícitamente habilitada para esta conexión, independientemente de la categoría del proveedor o de si la red de seguridad de activación automática está activada.
- **Desactivada explícitamente (`rateLimitProtection === false`)**: Desactiva la protección explícita, pero **no** excluye a una conexión activa de clave API de la red de seguridad global de activación automática. En `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`), `false` y `undefined` son equivalentes: solo `rateLimitProtection === true` se trata como una anulación explícita. Si `rateLimitProtection` es `false` (o no está definido), una conexión activa de clave API aún cumple la condición de activación automática y permanece protegida por el límite de tasa.
- **Sin exclusión por conexión**: Un operador no puede expresar actualmente "esta única conexión activa de clave API debe ejecutarse sin protección de cola de límite de tasa" mientras mantiene la activación automática activa para las demás. Para ejecutar conexiones de clave API completamente sin colas de límite de tasa, la red de seguridad debe desactivarse globalmente (`RATE_LIMIT_AUTO_ENABLE=false` o `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`).

**Rutas de escritura admitidas:**

- **`POST /api/rate-limits`**: La ruta de escritura de gestión admitida para alternar `rateLimitProtection` de una conexión (`{ connectionId: string, enabled: boolean }`). Llamarla con `enabled: true` activa la protección explícita; llamarla con `enabled: false` elimina la protección explícita (aunque las conexiones activas de clave API permanecen cubiertas por la red de seguridad global si la activación automática está activada).
- **`PUT /api/providers/[id]`**: Deliberadamente **no** acepta ni modifica `rateLimitProtection` (#11278). Actualizar los metadatos de la conexión del proveedor mediante `PUT /api/providers/[id]` nunca cambiará el estado persistido de la protección de límite de tasa.

---

## 6. Vigilancia del rendimiento de flujo lento (#9709)

El `resilienceSettings.streamRecovery.throughputWatchdog` guard opcional detecta un flujo ascendente que todavía envía fragmentos pero produce una salida del asistente por debajo de la tasa de salida útil configurada. Es deliberadamente distinto del tiempo de espera de inactividad: los latidos y los metadatos no reinician el temporizador y no cuentan como progreso. También se diferencia de la fecha límite de intento duro (#9153), que sigue siendo un límite de seguridad absoluto independientemente de la calidad del resultado.

El mecanismo de vigilancia requiere un período de calentamiento seguido de una ventana móvil completa antes de poder abortar. Cuenta los deltas de texto de los eventos de salida API respuestas y finalizaciones de chat (un proxy de bytes UTF-8 conservador), ignora los eventos vacíos y de solo uso, y suspende el juicio mientras los eventos de razonamiento o llamadas a herramientas están en curso. Está deshabilitado de forma predeterminada y se puede habilitar con `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` (ese valor env solo genera el — predeterminado, un `resilienceSettings.streamRecovery.throughputWatchdog.enabled` booleano guardado gana; consulte la nota de precedencia env-vs-dashboard en la parte superior de esta guía); la ventana, el calentamiento, la tasa mínima y la salida mínima mensurable están delimitadas por la capa de normalización de configuración de resiliencia normal.

Cuando está habilitado, se aplica una cancelación de vigilancia solo al intento ascendente activo. Antes de cualquier byte visible para el cliente, la ruta de recuperación temprana existente de la misma cuenta puede reabrir el intento. Después de la confirmación, la transmisión nunca se reproduce a ciegas; solo el contrato de continuación seguro a mitad de camino existente puede unir un sufijo. La finalización sigue siendo de una sola vez, por lo que la contabilidad de uso y la liberación del semáforo no se duplican.

---

## 7. Restablecimiento del estado upstream (errores de cuota indicados incorrectamente)

**Ámbito:** una puerta de enlace upstream que informa del agotamiento temporal de la cuota con un estado HTTP incorrecto.

**Propósito:** corregir un estado engañoso ANTES de la clasificación, para que los consumidores posteriores (el motor de fallback, la agregación de combos y la respuesta destinada al cliente) vean la verdadera naturaleza reintentable del fallo.

Algunas puertas de enlace indican el agotamiento TEMPORAL de la cuota con un estado HTTP que no permite reintentos. `agentrouter.org` devuelve `403` (a veces `400`) con un cuerpo en chino (`用户额度不足` / `额度不足`) en lugar del `429` estándar. Los clientes como Claude
Code consideran `403` permanente y abortan la sesión y, sin esta corrección,
el motor de fallback lo clasificaría como `AUTH_ERROR` en lugar de como un
evento de cuota.

**Implementación:**

- Registro + matcher: `open-sse/config/upstreamStatusRestatement.ts` — una lista de reglas por proveedor (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`), coincidentes a través de `applyStatusRestatement()`.
- Punto de llamada: el bloque `providerFailure:` en `open-sse/handlers/chatCore.ts`
  (alrededor de la línea 3654), justo después de que `parseUpstreamError()`
  analiza una respuesta upstream con un estado HTTP de error
  (`!providerResponse.ok`) y antes de que se ejecute cualquier clasificación,
  para que todos los consumidores posteriores vean el estado corregido. Los
  errores incluidos en un flujo SSE `200` siguen una ruta posterior e
  independiente de análisis del flujo y **no** están cubiertos actualmente por
  este hook — es una limitación conocida, que todavía no es necesaria para el
  error de estado de agentrouter (que se presenta como un estado HTTP de error).
- Elegibilidad para reintentos: `429` está incluido en
  `RETRY_AFTER_ELIGIBLE_STATUSES`
  (`open-sse/services/combo/unavailableRetryGate.ts`), por lo que un error cuyo
  estado se ha restablecido lleva una ventana de reintento real en lugar de
  presentarse como un `403` inactivo.
- El `defaultRetryAfterMs` sintético de `60s` (`upstreamStatusRestatement.ts`)
  solo es lo que la respuesta con el estado restablecido comunica al
  **cliente**; no es la duración interna de enfriamiento/bloqueo de la
  conexión — esta se rige por separado mediante el mecanismo que realmente
  gestione el error cuyo estado se ha restablecido (el backoff escalonado de
  Connection Cooldown, §2, con una base de `3s` para proveedores con claves de
  API; o Model Lockout, §3, para proveedores con cuota por modelo como
  agentrouter). El router puede estar listo para reintentar internamente antes
  de que transcurra la ventana de 60s que anuncia al cliente — es margen
  intencionado, no un error.

Los errores permanentes (el `无权访问模型` de agentrouter — no se tiene acceso a
este modelo) NUNCA se restablecen: `excludeMarkers` anula la regla incluso
cuando `textMarkers` coinciden, por lo que el error conserva su estado original
y nada lo reintenta indefinidamente. La regla de clasificación del proveedor
correspondiente (`agentrouter-model-access-denied` en `open-sse/config/providerErrorRules.ts`:
`reason: "auth_error"`, `scope: "model"`, un cooldown base declarado de `6h`)
se consulta mediante `checkFallbackError`
(`open-sse/services/accountFallback.ts`) _antes_ del retorno anticipado
genérico `FORBIDDEN` de la categoría apikey, condicionado por
`honorsRuleLockScope(provider)` (#10334 — actualmente exclusivo de agentrouter
mediante la allowlist `HONORS_RULE_LOCK_SCOPE_PROVIDERS` en
`providerErrorRules.ts`). El cooldown declarado de 6h de la regla se transmite
como `fallbackResult.baseCooldownMs`, pero aun así alimenta la ruta de bloqueo
por modelo preexistente (`lockModelIfPerModelQuota()` /
`recordModelLockoutFailure()`, sin cambios por #10334 salvo por el origen del
cooldown): se limita al valor `mlSettings.maxCooldownMs` del operador
(predeterminado: `1_800_000ms` / 30min), como cualquier otro bloqueo de modelo,
y el _motivo del bloqueo persistido_ sigue siendo el valor preexistente
codificado de forma fija `"forbidden"`, no el `"auth_error"` de la regla —
solo se respeta de extremo a extremo la duración del cooldown, no la cadena del
motivo. La conexión permanece activa; los modelos hermanos de la misma
conexión no se ven afectados.

Los errores de cuota cuyo estado se ha restablecido (`额度不足`) llegan a una
regla de proveedor en producción
(`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope:
"connection"`, sin cooldown declarado propio — se aplica el backoff
predeterminado escalado de la capa de persistencia). Desde #10334, `scope` en
`ProviderErrorRuleMatch` SE consume de extremo a extremo, pero **solo** para
los proveedores incluidos en la allowlist
`HONORS_RULE_LOCK_SCOPE_PROVIDERS` (`providerErrorRules.ts` — actualmente solo
`"agentrouter"`, condicionado mediante `honorsRuleLockScope()`). Para cualquier
otro proveedor, `scope` sigue siendo informativo, exactamente como antes de
#10334. `checkFallbackError` expone el ámbito de la regla coincidente como
`fallbackResult.ruleScope`; `isAgentrouterConnectionQuotaScope()`
(`src/sse/services/auth.ts`) es la protección compartida que confirma que un
`ruleScope` es realmente seguro de respetar como señal autorrecuperable para
toda la conexión (ámbito `"connection"`, motivo `quota_exhausted`, nunca
`permanent`, nunca `creditsExhausted` — una defensa contra una futura
combinación de la regla que empareje el ámbito `"connection"` con un estado de
cuenta permanente). Dos consumidores la invocan:

- **Persistencia** (`markAccountUnavailable()`, `src/sse/services/auth.ts`): en lugar de caer en el proveedor de transferencia** por modelo** rama de bloqueo (agentrouter es `passthroughModels: true` → `hasPerModelQuota()` devuelve `true`), aplica un** enfriamiento de conexión temporal** — `testStatus: "unavailable"` + `rateLimitedUntil`, nunca un estado de terminal (`credits_exhausted`/`banned`/`expired`) — por lo que la conexión se recupera automáticamente una vez que transcurre el tiempo de reutilización en lugar de requerir un restablecimiento manual de credenciales. Omitido para conexiones con `disableCooling: true` (#2997): esa opción de exclusión también omite el bloqueo por modelo, por lo que la conexión permanece enrutable (consulte "Opción de exclusión de refrigeración por conexión" a continuación).
- **Enrutamiento combinado de la misma solicitud** (`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`): la misma guardia marca la conexión en el conjunto `exhaustedConnections` en memoria, con clave `${provider}:${connectionId}`. Esto solo omite un objetivo SAME-REQUEST restante que _en sí mismo ya lleva ese `connectionId` exacto _ en su propio objeto de destino (`getExhaustedTargetSkipReason()`, `open-sse/services/combo/comboPredicates.ts`, `if (provider && connectionId)` antes de la búsqueda `exhaustedConnections` ) — un combo simple de lista de modelos, donde los objetivos hermanos no llevan ningún `connectionId` propio fijado y uno solo se resuelve por envío desde el encabezado `X-OmniRoute-Selected-Connection-Id` de la respuesta, nunca alcanza esa coincidencia clave. Para ese caso común, la protección real contra una pierna restante que reutiliza la cuenta recién agotada es NOT, este conjunto — es la capa de persistencia superior (el `rateLimitedUntil` de la conexión ahora está en el futuro) combinada con esta misma protección que suprime `transientRateLimitedProviders` para la falla (consulte "Diseño de dos etapas" y el comentario de código sobre la rama `isAgentrouterConnectionQuotaScope` en `targetExhaustion.ts`): con ese conjunto sin marcar, `combo.ts`'s `allowRateLimitedConnection` force-allow (`open-sse/services/combo.ts:1005-1013`, `:2734-2738`) NOT se activa para los tramos restantes del proveedor, por lo que el filtro `rateLimitedUntil` de selección de credenciales (`src/sse/services/auth.ts:1238`) se respeta normalmente y un tramo restante elige una conexión de agente enrutador diferente y aún elegible o falla sin credenciales disponibles — no fuerza su camino de regreso a la conexión que esta rama acaba de enfriar.

### Diseño en dos etapas: reformulación del estado y, después, clasificación

La reformulación del estado (`upstreamStatusRestatement.ts`) y las reglas de
clasificación de proveedores (`open-sse/config/providerErrorRules.ts`,
`providerRuleRegistry`) son registros independientes que utilizan como claves
el id del proveedor y marcadores de texto, pero se ejecutan en lugares distintos
y tienen finalidades diferentes: la reformulación reescribe pronto el estado HTTP
en `chatCore.ts`; las reglas de clasificación seleccionan el `reason` de reserva
y bloquean el `scope` (`model` / `provider` / `connection`) dentro de
`checkFallbackError()` (`open-sse/services/accountFallback.ts`).

Las reglas de clasificación solo ven el **texto** completo del error (necesario
para encontrar marcadores en el cuerpo como `额度不足`) para los proveedores
incluidos en la lista de permitidos `FULL_TEXT_RULE_PROVIDERS` de
`providerErrorRules.ts` — actualmente solo `"agentrouter"`. Para cualquier otro
proveedor del **catálogo integrado**, `checkFallbackError` solo proporciona a
`getProviderErrorRuleMatch` el error estructurado (`{code, type}`), suficiente
para las reglas basadas en encabezados/estado/código, pero ciego a los marcadores
de texto del cuerpo. El ayudante `resolveRuleMatchBody()` realiza esta selección:
el texto completo del error para los proveedores de la lista de permitidos y el
error estructurado en los demás casos. Añadir un proveedor **integrado** a
`FULL_TEXT_RULE_PROVIDERS` es una habilitación explícita por proveedor: existe
para que la ruta predeterminada de todos los proveedores que no están en la
lista permanezca sin cambios, byte por byte.

El `scope` de una regla (`model` / `provider` / `connection`) es una habilitación
independiente de `FULL_TEXT_RULE_PROVIDERS`: `checkFallbackError` solo lo expone
como `fallbackResult.ruleScope`, y los consumidores posteriores solo lo respetan
como algo distinto de una etiqueta informativa para los proveedores incluidos en
la lista de permitidos `HONORS_RULE_LOCK_SCOPE_PROVIDERS` del mismo archivo
(controlado mediante `honorsRuleLockScope()`; actualmente solo `"agentrouter"`).
Consulta «Errores de cuota reformulados» más arriba para saber qué hace realmente
una coincidencia `scope: "connection"` cuando un proveedor está incluido en esa
lista de permitidos.

**#11104 — las reglas declaradas por el operador omiten ambas listas de
permitidos.** Un operador puede declarar una regla por proveedor en tiempo de
ejecución mediante `settings.providerErrorRules`
(`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`) sin
editar este archivo. Someter una regla del operador a
`FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` — listas de
permitidos destinadas a proteger el comportamiento **predeterminado** de las
reglas del catálogo integrado — haría que el mecanismo de configuración no
tuviera efecto para ningún proveedor salvo los que ya aparecen en ellas, puesto
que declarar la regla ya constituye la habilitación explícita del operador.
`resolveRuleMatchBody()` y `honorsRuleLockScope()` comprueban primero
`hasOperatorRuleForProvider()`: un proveedor con una regla del operador obtiene
el texto sin procesar del error y respeta su `scope` declarado,
independientemente de que también aparezca en cualquiera de las listas de
permitidos.

**Reglas declaradas por el operador** (`OperatorProviderErrorRule`): cada regla
tiene un `status` opcional y un `match` opcional (una subcadena simple, sin
distinguir mayúsculas de minúsculas, del texto del error; nunca una RegExp, por
lo que no puede causar ReDoS), y debe establecer al menos uno de los dos.
Cuando ambos están establecidos, se combinan mediante AND; un campo omitido
coincide con cualquier valor, por lo que `{match: "insufficient_quota"}` coincide
con cualquier estado que incluya ese código. Gana la primera regla coincidente.
`cooldownMs` acepta hasta 30 días; como máximo se permiten 50 reglas en total.

**Valores predeterminados generales** (`settings.providerErrorDefaults`, opcional, configurado mediante
`setOperatorProviderErrorDefaults`): `{[provider]: {cooldownMs, scope?, reason?}}`
con `cooldownMs` de 1 minuto a 30 días. Un valor predeterminado solo se aplica cuando no
coincide ninguna regla del operador ni ninguna regla del catálogo integrado, y solo para los errores
402, 403, 408, 429 y 5xx. Los errores de forma de la solicitud (400, 404, 409, 413, 422) y los
401 sin información adicional conservan su propio tratamiento. Si no se especifica `reason`, el
motivo se obtiene del estado, de la misma manera que lo hace `classifyError`. Declarar un valor
predeterminado cuenta como una regla del operador para `hasOperatorRuleForProvider()`, por lo que
se respeta su `scope` (predeterminado `"connection"`). El tiempo de espera efectivo de un valor
predeterminado es el mayor entre su `cooldownMs` y la indicación de reintento propia del proveedor
(`Retry-After`, `x-ratelimit-reset` o una indicación de restablecimiento en el cuerpo, la misma
indicación que el motor respeta cuando está activada la opción de configuración de
connection-cooldown "usar indicaciones de reintento del upstream"), de modo que un valor
predeterminado puede ampliar una indicación upstream breve, pero nunca acortar un restablecimiento
real. Una regla explícita del operador conserva su `cooldownMs` exacto. Ni una regla ni un valor
predeterminado omiten las protecciones de connection-cooldown en `markAccountUnavailable`: un
tiempo de espera activo más largo nunca se acorta y un estado terminal nunca se sobrescribe. Los
detectores de texto integrados que se ejecutan antes en `checkFallbackError` (créditos agotados,
cuota diaria, cuenta desactivada) siguen teniendo prioridad para sus propias frases.

**Brecha conocida — `providerRuleRegistry` nunca se consulta para HTTP 400.**
La rama `BAD_REQUEST` de `checkFallbackError` clasifica el estado 400 por completo mediante sus
propios arrays de patrones (`MODEL_ACCESS_DENIED_PATTERNS`,
`CONTEXT_OVERFLOW_PATTERNS`, etc. en `accountFallback.ts`) y retorna antes de que se alcance la
rama `configuredRule`/`getProviderErrorRuleMatch` situada arriba. Una regla del catálogo integrado
(o una regla del operador) con `status: 400` es sintácticamente válida, pero nunca se activará.
Actualmente ninguna regla existente apunta a 400, por lo que nada se ve afectado en producción;
sin embargo, una futura regla para 400 requerirá modificar primero esta rama, lo que supone un
cambio mayor que añadir una regla (reclasifica 400 para cada proveedor que ya dependa del
comportamiento de los arrays de patrones) y queda fuera del alcance de añadir una regla para un
solo proveedor.

### Añadir una nueva pasarela que indique incorrectamente la cuota

1. Registra un array de reglas en `statusRestatementRegistry`
   (`open-sse/config/upstreamStatusRestatement.ts`). Mantén `textMarkers`
   específicos del proveedor; nunca reutilices frases genéricas en inglés que entren en conflicto
   con `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`).
2. Opcionalmente, registra reglas de clasificación en
   `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`) para elegir el ámbito de bloqueo
   adecuado (`connection` para cuotas de toda la cuenta, `model` para errores por modelo). Este
   paso solo tiene efecto en producción para los proveedores cuyas reglas necesiten el texto
   completo del error (marcadores del cuerpo): añade el identificador del proveedor a
   `FULL_TEXT_RULE_PROVIDERS` en el mismo archivo; de lo contrario, `checkFallbackError` solo
   entrega a la regla el error estructurado `{code, type}` y una regla basada en el texto del cuerpo
   nunca coincidirá con el tráfico real.
   Las reglas que coinciden únicamente por `status`/`headers` (como las de Opencode o Minimax) no
   necesitan esta habilitación. Por separado, si la regla declara `scope: "connection"` y la
   intención es aplicar un tiempo de espera real para toda la conexión además de omitir la
   combinación en la misma solicitud (no solo mostrar una etiqueta informativa), añade el
   identificador del proveedor a `HONORS_RULE_LOCK_SCOPE_PROVIDERS` en el mismo archivo; esto es lo
   que controla el consumo de tipo `isAgentrouterConnectionQuotaScope()` en
   `markAccountUnavailable()` (`src/sse/services/auth.ts`) y
   `applyComboTargetExhaustion()`
   (`open-sse/services/combo/targetExhaustion.ts`); sin ello, `scope`
   sigue fluyendo mediante `fallbackResult.ruleScope`, pero nada actúa sobre él.
3. Añade pruebas unitarias que reproduzcan las de
   `tests/unit/upstream-status-restatement.test.ts`
   y `tests/unit/agentrouter-error-rules.test.ts` (incluidas las protecciones
   not-permanent / not-creditsExhausted y —si el proveedor necesita la lista de permitidos— una
   prueba que verifique que `resolveRuleMatchBody()` devuelve el texto completo solo para ese
   proveedor).

No se necesitan cambios en `chatCore.ts`, `classifyError` ni combo.

#### Cerradura de salida (#10880)

Providers in `EGRESS_BUCKETED_LOCK_PROVIDERS` (opencode family) are treated as IP-bucketed upstream (the opencode free tier is IP-bucketed, not account-bucketed — see #9611): a status-429 classified `quota_exhausted` **or** `rate_limit_exceeded` cools down every allowlisted-family connection whose last known egress IP matches the failing connection's, before the rotation can try them — avoiding N-1 guaranteed-failed upstream calls (same shape as #10460/#10525). `rate_limit_exceeded` se incluye deliberadamente: en la ruta `markAccountUnavailable` las reglas específicas de código abierto nunca coinciden (no se entrega headers/body a `checkFallbackError`, el código abierto no está en `FULL_TEXT_RULE_PROVIDERS`), por lo que un 429 cuyo cuerpo lleva el texto de la cuota de suscripción ("límite de uso mensual alcanzado") se clasifica como `quota_exhausted` mediante el respaldo de texto de cuota (`buildSubscriptionQuotaFallback`, `accountFallback.ts`; 1h de enfriamiento) antes de que se alcance la regla `status_429` — mientras que un 429 sin texto de cuota (limitación de velocidad simple) clasifica mediante la regla `status_429` como `rate_limit_exceeded` y aún enfría la familia IP. Para un proveedor incluido en la lista permitida, un límite de velocidad de IP agrupada es la misma señal que una cuota agotada. Límites honestos:

- **Mejor esfuerzo** : el bloqueo resuelve el último `egress_ip` conocido de la conexión desde `proxy_logs` (ventana de 24 horas, sincrónico, sin caché). Caché frío (salida IP nunca sondeada) o sin fila → la conexión defectuosa todavía está enfriada por la rama (registrada como hoy), solo que ningún hermano está bloqueado.
- **Nunca terminal** : el tiempo de reutilización es una ventana de cuota de renovación (`testStatus: "unavailable"`); un estado permanente nunca se deriva de una señal de nivel IP. Las conexiones `disableCooling` omiten la rama por completo.
- **Bloquear cambios de granularidad para la familia incluida en la lista permitida** : este es un cambio de alcance, no solo una optimización entre hermanos. opencode es un proveedor `passthroughModels`, por lo que antes de esta rama un 429 producía un bloqueo por MODELO; ahora produce un tiempo de reutilización de la conexión — incluso para un operador que ejecuta una única conexión sin ningún hermano. Esa es la granularidad que la tabla de reglas de código abierto ya declara correcta (`scope: "connection"`, `providerErrorRules.ts`), nunca respetada hasta ahora porque el código abierto no está en `HONORS_RULE_LOCK_SCOPE_PROVIDERS`. La rama escribe el tiempo de reutilización de la conexión defectuosa + `backoffLevel`, reflejando la rama del agente enrutador con alcance de conexión, y devuelve — el bloque por modelo y la ruta genérica a continuación nunca se alcanzan.
- **Combo incluido** : al igual que la rama agentrouter, el alcance ignora deliberadamente la degradación de `persistUnavailableState`/`isCombo` que un llamador combinado aplica a un 429. Un bloqueo por modelo no es una forma más débil de este alcance, es la unidad equivocada: no dice nada sobre el IP agotado, por lo que la rotación combinada seguiría quemando una llamada fallida garantizada por hermano.
- **Seguridad entre hermanos** : un hermano que ya es terminal (banned/credits_exhausted) o que ya está en un tiempo de reutilización más largo nunca se sobrescribe.
- **Lista de permitidos exclusiva** : la ampliación `EGRESS_BUCKETED_LOCK_PROVIDERS` es una decisión explícita del propietario; sin cableado genérico (patrón #10334/#10419). La consulta entre hermanos vincula esa misma lista permitida en lugar de repetirla como un literal SQL, por lo que ampliarla sigue siendo un cambio de una línea.
- **Salida IP rotación, ambas direcciones** : la ventana de búsqueda (24 h) es mucho más amplia que el TTL de caché de IP de salida (5 min), por lo que el "último IP conocido" es el historial, no el estado actual. Si el proxy de una conexión gira dentro de la ventana, el bloqueo puede** extrañar** un IP genuinamente compartido (el IP registrado es el nuevo, no agotado) — y simétricamente puede** enfriar a un hermano que desde entonces se ha alejado** del exhausto IP. El segundo caso le cuesta a ese hermano una ventana de recuperación; ambos son límites de mejor esfuerzo aceptados en una búsqueda basada en el historial.
- **Costo** : dos escaneos acotados de `proxy_logs` (filtrados por ventana a través de `idx_pl_timestamp`), solo con una frecuencia de 429. No hay índice nuevo (migración 134 YAGNI). Medido en una copia DB de tráfico real de tamaño moderado; una instancia de alto rendimiento contiene proporcionalmente más filas en la misma ventana.

---

## Otras características de resiliencia

- **22 estrategias de enrutamiento** (prioridad, ponderado, round-robin, retransmisión de contexto, llenado primero, p2c, aleatorio, menos usado, de costo optimizado, con reconocimiento de reinicio, ventana de reinicio, vencimiento primero, espacio libre, ponderado por cuota, aleatorio estricto, automático, lkgp, optimizado por contexto, optimizado por caché, fusión, canalización, jev) — ver [AUTO-COMBO.md](../routing/AUTO-COMBO.md).
- **Enrutamiento con reconocimiento de reinicio** (v3.8.0) — prioriza las conexiones según el tiempo de restablecimiento de la cuota.
- **Degradación del modo de fondo** — una solicitud Responses API que pasa por Finalizaciones de chat pierde `background: true` y se completa sincrónicamente, con una advertencia en el registro. Los proveedores que utilizan Responses API directamente aún no lo admiten: consulte [Solución de problemas](../guides/TROUBLESHOOTING.md#responses-api-background-true-fails-or-is-ignored).
- **Detección dinámica de límite de herramienta** — da marcha atrás a los proveedores cuando se alcanzan los límites del recuento de herramientas.
- **Respaldo de emergencia** — controlado por `OMNIROUTE_EMERGENCY_FALLBACK`; los operadores pueden anularlo desde la página Indicadores de funciones sin reiniciar. Los objetivos combinados y las sondas automatizadas (la prueba de la cuenta del panel, la prueba combinada en vivo, las evaluaciones) nunca lo realizan, por lo que una prueba informa el error de la cuenta probada.

---

## Cuando el propio OmniRoute es inalcanzable

El disyuntor del proveedor, el tiempo de reutilización de la conexión y el bloqueo del modelo se ejecutan dentro de la puerta de enlace. Si el cliente no puede llegar a la puerta de enlace, recibe un error de conexión. OmniRoute no puede interceptar ese fallo. El cliente decide si vuelve a intentarlo y qué mensaje mostrar.

OmniRoute falla rápidamente y no incluye ningún respaldo automático del lado del cliente. Enviar solicitudes directamente a un proveedor mientras la puerta de enlace está inactiva omitiría presupuestos, políticas clave, barreras de seguridad y registros de solicitudes, y facturaría a la cuenta del proveedor del usuario sin previo aviso. Para usar un cliente sin OmniRoute, cámbielo explícitamente:

- `omniroute config disconnect claude` (o `codex`) dirige al cliente a su propio proveedor. Funciona con la puerta de enlace parada: edita solo el archivo de configuración del cliente y reutiliza las copias de seguridad en `<DATA_DIR>/backups/<tool>/`.
- `omniroute config reconnect claude` (o `codex`) dirige al cliente de regreso a OmniRoute con la configuración guardada mientras estaba conectado.

- `GET /api/health` comprueba la vida sin autenticación.
- `GET /api/health/ping` comprueba la preparación, incluso si la base de datos responde.
- `GET /api/monitoring/health` brinda a las personas que llaman autenticadas una descripción general más profunda de su salud.
- `omniroute launch <tool>` prueba `/api/monitoring/health` antes de iniciar el cliente. Puede iniciar una puerta de enlace local automáticamente. Con `--no-start`, una puerta de enlace inalcanzable da como resultado `GatewayUnreachable` y el código de salida `69`.

Para desconectar un cliente de OmniRoute, siga [Revertir configuración del cliente](../guides/UNINSTALL.md#revert-client-configuration).

---

## Depuración

- El combo weighted responde `503 all_targets_cooling_down` (`Retry-After` establecido, `diagnostics.excluded` enumera cada objetivo con `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable`) → el pool está configurado y conectado, simplemente cada objetivo está excluido por un temporizador de resiliencia; la advertencia `[COMBO] Weighted selection: every target excluded before dispatch — …` indica los motivos y los segundos restantes. Un `404 no_executable_targets` del mismo combo significa que no intervino ningún temporizador de resiliencia (no hay nada que ejecutar, o todas las cuentas fallaron la sonda de disponibilidad). Implementado en `open-sse/services/combo/pinRecovery.ts` a partir de las exclusiones recopiladas en `targetResolution.ts`.
- Todas las claves de un proveedor omitidas → revisa tanto el estado del circuit breaker COMO el `rateLimitedUntil`/`testStatus` de cada conexión.
- Proveedor excluido permanentemente tras la ventana de reinicio → código que lee el `state` sin procesar en lugar de `getStatus()`/`canExecute()`.
- Una clave falla, las demás deberían funcionar → prefiere el cooldown de conexión en lugar del circuit breaker.
- Solo falla un modelo → prefiere el bloqueo de modelo (model lockout) en lugar del cooldown de conexión.
- El estado debería autorrecuperarse pero no lo hace → comprueba si hay una marca de tiempo futura y una ruta de lectura que actualice el estado expirado. Los estados permanentes requieren cambios manuales.

---

## Indisponibilidad del modelo confirmada

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` está desactivado de forma predeterminada y se puede habilitar sin reiniciar. Se aplica a conexiones OpenAI persistentes de una sola clave y conexiones compatibles con un punto final de respuesta o finalización de chat ascendente verificable. Un HTTP 404 explícito debe identificar el modelo exacto enviado al flujo ascendente. Dos solicitudes independientes dentro de las 24 horas confirman la ausencia de esa conexión, revisión, punto final y modelo. La confirmación vence 30 días después de la segunda observación. Una respuesta exitosa aceptada para el mismo ámbito lo borra y los cambios de credenciales o puntos finales le dan a la conexión actualizada una nueva revisión. Las sondas aún pueden verificar el modelo y sus fallas no contribuyen a la confirmación.

El enrutamiento omite los objetivos confirmados y aún puede seleccionar otra conexión u objetivo combinado. Si ningún objetivo sigue siendo elegible debido a una ausencia confirmada, el chat directo devuelve `404 model_not_found`. La caducidad nunca proporciona un `Retry-After` orientado al cliente. La visibilidad del catálogo y los tiempos de reutilización ordinarios se gestionan por separado.

<a id="runtime-state--agent-quick-reference"></a>

## Referencia rápida del agente — del estado del tiempo de ejecución

> Se movió textualmente de `AGENTS.md` → "Estado de tiempo de ejecución de resiliencia" (PR #12743) para que la guía del agente se mantenga por debajo del presupuesto de contexto de 40k. Es la vista condensada orientada al agente de las secciones anteriores; las secciones numeradas siguen siendo la referencia completa.

OmniRoute tiene tres mecanismos de falla temporal relacionados pero distintos. Mantenga su alcance separado al depurar el comportamiento de enrutamiento. Consulte el [diagrama de resiliencia de 3 capas](../diagrams/exported/resilience-3layers.svg) (fuente: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ) para obtener un mapa de un vistazo.

### Disyuntor del proveedor

**Alcance** : proveedor completo, por ejemplo, `glm`, `openai`, `anthropic`.

**Objetivo** : deja de enviar tráfico a un proveedor que falla repetidamente en el nivel upstream/service, para que un proveedor en mal estado no ralentice todas las solicitudes.

**Implementación** :

- Clase principal: `src/shared/utils/circuitBreaker.ts`
- Cableado de chat gate/execution : `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Estado de tiempo de ejecución API: `src/app/api/monitoring/health/route.ts`
- Envoltorios compartidos: `open-sse/services/accountFallback.ts`
- Tabla de estado persistente: `domain_circuit_breakers`

**Estados** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: se permite el tráfico normal.
- `DEGRADED`: las fallas — de la banda de alerta temprana cruzaron el umbral de degradación pero aún no el umbral del disyuntor; El tráfico sigue fluyendo, los paneles muestran la advertencia. Una prueba de conexión válida o una ventana silenciosa sin nuevos fallos la devuelve a `CLOSED` (`docs/architecture/RESILIENCE_GUIDE.md` tiene la ventana).
- `OPEN`: el proveedor está bloqueado temporalmente; las personas que llaman obtienen una respuesta de circuito abierto del proveedor o un enrutamiento combinado salta a otro objetivo.
- `HALF_OPEN`: ha transcurrido el tiempo de espera de reinicio; permitir una solicitud de sondeo. El éxito cierra el interruptor, el fracaso lo abre de nuevo.

**Valores predeterminados** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, consumido vía `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` en `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` en `src/sse/handlers/chatHelpers.ts`). El disyuntor de proveedor completo se ejecuta en `circuitBreakerThreshold` / `circuitBreakerReset`:

| Perfil    | se degrada en | abre en (`circuitBreakerThreshold`) | restablecer (`circuitBreakerReset`) |
| --------- | ------------: | ----------------------------------: | ----------------------------------: |
| OAuth     |           `5` |                                 `8` |                               `60s` |
| llave API |           `7` |                                `12` |                               `30s` |

También existe un perfil `local` (`2` Failures/ `15s`) en `PROVIDER_PROFILES`, pero no está conectado al disyuntor: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) solo acepta `oauth` o `apikey`, y `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) devuelve uno de esos dos (los proveedores no registrados obtienen `apikey`).

`PROVIDER_PROFILES` también define `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 min) y `providerCooldownMs` (5/10/1 min) — OAuth/API key/local, donde los valores locales son inertes por la misma razón que antes: estos alimentan el** puerta de ventana del tiempo de reutilización del proveedor global de suscripción voluntaria** (`PROVIDER_COOLDOWN_ENABLED`, predeterminado desactivado) — una entrada de nivel de proveedor en `open-sse/services/providerCooldownTracker.ts` solo cuenta como enfriamiento después de fallas `providerFailureThreshold` dentro de `providerFailureWindowMs` y luego se enfría para `providerCooldownMs`. Son NOT los umbrales del interruptor en vivo — no los sintonizan esperando el comportamiento del interruptor. Cada valor predeterminado se puede anular mediante `OMNIROUTE_PROVIDER_BREAKER_*` y `OMNIROUTE_CIRCUIT_BREAKER_*` env vars; la tabla de referencia con precisión en tiempo de ejecución se encuentra en `docs/architecture/RESILIENCE_GUIDE.md`.

Solo los estados de falla a nivel de proveedor deberían activar el disyuntor del proveedor:

```ts
(408, 500, 502, 503, 504);
```

No active el disyuntor de todo el proveedor para errores account/key/model normales, como en la mayoría de los casos `401`, `403` o `429`. Por lo general, pertenecen al tiempo de reutilización de la conexión o al bloqueo del modelo. Un proveedor de claves API genérico `403` debería ser recuperable a menos que se clasifique como un error terminal provider/account.

El interruptor utiliza recuperación diferida, no un temporizador en segundo plano. Cuando `OPEN` caduca, lecturas como `getStatus()`, `canExecute()` y `getRetryAfterMs()` actualizan el estado a `HALF_OPEN`, de modo que los paneles y los creadores de candidatos combinados no sigan excluyendo a un proveedor caducado para siempre.

### Enfriamiento de conexión

**Alcance** : un proveedor connection/account/key.

**Objetivo** : omite temporalmente un key/account incorrecto mientras permite que otras conexiones del mismo proveedor continúen atendiendo solicitudes.

**Implementación** :

- ruta Write/update : `src/sse/services/auth.ts::markAccountUnavailable()`
- Cuenta selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- Cálculo de tiempo de reutilización: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Configuración: `src/lib/resilience/settings.ts`

Campos importantes sobre conexiones de proveedores:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

Durante la selección de cuenta, se omite una conexión mientras:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

Los tiempos de reutilización también son lentos: cuando `rateLimitedUntil` está en el pasado, la conexión vuelve a ser elegible. Si se utiliza correctamente, `clearAccountError()` borra `testStatus`, `rateLimitedUntil`, los campos de error y `backoffLevel`.

Comportamiento predeterminado de enfriamiento de la conexión:

- Enfriamiento de la base de OAuth : `5s`.
- Enfriamiento base de clave API: `3s`.
- La clave API `429` debería preferir sugerencias de reintento ascendentes (`Retry-After`, encabezados de reinicio o texto de reinicio analizable) cuando estén disponibles.
- Los fallos recuperables repetidos utilizan un retroceso exponencial:

```ts
baseCooldownMs * 2 ** failureIndex;
```

La protección anti-truenos evita que fallas simultáneas en la misma conexión extiendan repetidamente el tiempo de reutilización o incrementen doblemente `backoffLevel`.

Los estados terminales no son tiempos de reutilización. `banned`, `expired` (que se convierte en terminal solo después de N reintentos limitados a través de `EXPIRED_RETRY_MAX`) y `credits_exhausted` están destinados a permanecer no disponibles hasta que credentials/settings cambie o un operador los restablezca. No sobrescriba los estados de los terminales con estados de enfriamiento transitorios.

### Bloqueo del modelo

**Alcance** : proveedor + conexión modelo +.

**Objetivo** : evite deshabilitar una conexión completa cuando solo un modelo no esté disponible o tenga una cuota limitada para esa conexión.

Ejemplos:

- Proveedores de cuotas por modelo que devuelven `429`.
- Proveedores locales que devuelven `404` por un modelo faltante.
- Fallos de permisos mode/model específicos del proveedor, como modos Grok seleccionados.

El bloqueo del modelo reside en `open-sse/services/accountFallback.ts` y permite que la misma conexión continúe sirviendo a otros modelos.

### Guía de depuración

- Si se omiten todas las claves de un proveedor, inspeccione tanto el estado del disyuntor del proveedor como `rateLimitedUntil`/`testStatus` de cada conexión.
- Si un proveedor aparece excluido permanentemente después de la ventana de reinicio, verifique si el código lee `state` sin formato en lugar de usar `getStatus()`/`canExecute()`.
- Si una clave de proveedor falla pero otras deberían funcionar, prefiera el enfriamiento de la conexión al interruptor del proveedor.
- Si solo falla un modelo, prefiera el bloqueo del modelo al tiempo de reutilización de la conexión.
- Si un estado se recupera automáticamente, debe tener un tiempo de espera timestamp/reset futuro y una ruta de lectura que actualice el estado caducado. Los estados permanentes requieren cambios manuales de credenciales o configuración.

---

## Fingerprinting TLS y sigilo

El sigilo específico del proveedor (JA3/JA4, CCH, ofuscación) está documentado por separado — consulta `docs/security/STEALTH_GUIDE.md` (git; no compilado en `/docs`).

---

## Pruebas de resiliencia (Fase 8 · Bloque C)

Más allá de las pruebas unitarias de la lógica de resiliencia, tres pruebas ejercitan el runtime bajo condiciones reales de estrés/fallo (todas de integración/nocturnas — ninguna bloquea los PRs):

| Prueba      | Qué                                                                                                                                                                                    | Ejecutar                                 |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| Chaos       | El nodo fake-upstream inyecta latencia/reset/timeout/503 reales; valida que el circuit breaker se abre/recupera y que `checkFallbackError` clasifica el 503 como fallback recuperable. | `RUN_CHAOS_INT=1 npm run test:chaos`     |
| Heap-growth | ~500 streams por `createSSEStream` bajo `--expose-gc`; falla si el heap crece más allá del límite (protección OOM #3069).                                                              | `npm run test:heap`                      |
| k6 soak     | Carga sostenida contra `/api/monitoring/health`; umbrales de p95/errores.                                                                                                              | `k6 run tests/load/k6-soak.js` (nightly) |

Orquestado por `.github/workflows/nightly-resilience.yml` (cron + dispatch). En el `test:integration` por defecto, chaos y heap se omiten automáticamente (sin `RUN_CHAOS_INT`/`--expose-gc`).

---

## Véase también

- [Guía de arquitectura](./ARCHITECTURE.md) — Arquitectura del sistema e internos
- [Guía de usuario](../guides/USER_GUIDE.md) — Proveedores, combos, integración con la CLI
- [Motor Auto-Combo](../routing/AUTO-COMBO.md) — Puntuación de 16 factores, paquetes de modos

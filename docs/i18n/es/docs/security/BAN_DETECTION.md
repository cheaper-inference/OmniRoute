# Account-Ban / Banned-Keyword Detection (Español)

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇸🇦 [ar](../../../ar/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇨🇿 [cs](../../../cs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇫🇷 [fr](../../../fr/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇳🇬 [ha](../../../ha/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇦🇲 [hy](../../../hy/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇭 [phi](../../../phi/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

OmniRoute escanea las respuestas de error ascendentes en busca de señales que indiquen un proveedor** la cuenta está permanentemente muerta** (suspendido / desactivado / ToS-prohibido) y, cuando coincide, mueve esa conexión a un** estado terminal `banned`** por lo que ya no se selecciona para solicitudes. Esto es lo que el** Configuración → Resiliencia → Palabras clave prohibidas** configuración de la tarjeta ("Palabras clave adicionales que activan la detección de prohibición permanente de la cuenta. Siempre se aplican las palabras clave integradas").

Esta página documenta la lista integrada, el flujo de detección, su alcance, cómo agregar palabras clave personalizadas de forma segura y cómo recuperar una conexión marcada. El estado terminal en sí es parte del modelo de resiliencia — ver [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) ("Estados terminales").

**Fuente de la verdad:** `open-sse/services/accountFallback.ts` (`ACCOUNT_DEACTIVATED_SIGNALS`, `getMergedBannedSignals()`, `isAccountDeactivated()`), más `open-sse/services/errorClassifier.ts` para la clase de verificación no terminal (`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) y para la rama 403 que la consume.

## Palabras clave integradas

Estas 7 subcadenas siempre se aplican (no distinguen entre mayúsculas y minúsculas), independientemente de cualquier lista personalizada:

```
account_deactivated
account has been deactivated
account has been disabled
your account has been suspended
this account is deactivated
this service has been disabled in this account for violation    (Antigravity)
this service has been disabled in this account                  (Antigravity)
```

> Esta lista evoluciona a medida que los proveedores cambian la redacción de sus prohibiciones. La copia autorizada es `ACCOUNT_DEACTIVATED_SIGNALS` en `open-sse/services/accountFallback.ts`; Trate el bloque de arriba como una instantánea.

### No es una prohibición: mensajes de verificación procesables por el operador

`verify your account to continue`** solía ser** en la lista anterior. No es una señal de prohibición y ahora reside en `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS`, que se clasifica como `PROJECT_ROUTE_ERROR` recuperable en lugar de terminalizar la conexión.

Google Cloud Code/ Antigravity lo devuelve como `403 VALIDATION_REQUIRED`. Es** transitorio y se activa en cuentas sanas y con cotizaciones completas** — medido en una implementación en vivo (2026-09-25, `proxy_logs`): una conexión Antigravity devolvió 33 de estos 403 en 10 minutos y permaneció `active`, mientras que una conexión hermana que tenía el 100 % de su cuota en las 17 ventanas fue prohibida permanentemente por un** soltero** uno. La única diferencia era qué intento se cumplió.

La distinción es importante porque una coincidencia de terminal es `permanent: true` (tiempo de reutilización de 1 año, nunca se recupera automáticamente), mientras que el operador borra un mensaje de verificación en un navegador. Mantener la frase en la lista de prohibiciones también hizo que la rama recuperable del código de nube 403 en `classifyProviderError` fuera inalcanzable para esta redacción, porque `accountDeactivated` se evalúa primero — por lo que la recuperación de ruta del proyecto agregada para Gemini Code Assist en [#868](https://github.com/cheaper-inference/OmniRoute/pull/868) y [#6452](https://github.com/cheaper-inference/OmniRoute/pull/6452) nunca podría ejecutarse.

Tres adyacentes,** separado** Las tablas de señales _no_ son parte de la detección de palabras clave prohibidas:

- `CREDITS_EXHAUSTED_SIGNALS` — billing/quota agotado (`insufficient_quota`, `credit_balance_too_low`, `payment required`,…) → terminal `credits_exhausted`.
- `OAUTH_INVALID_TOKEN_SIGNALS` —** no terminal** ; una actualización de token se puede recuperar.
- `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` —** no terminal** ; el operador tiene que volver a verificar la cuenta en sentido ascendente. Vive en `open-sse/services/errorClassifier.ts` (los otros dos viven en `accountFallback.ts`). Consulte la sección anterior.

Nota: frases transitorias comunes como**`rate limit`** / `429` son manejados por la ruta de límite de velocidad/enfriamiento de conexión y son** no** señales de prohibición.

## Flujo de detección

```
upstream error response
  → body stringified + lowercased
  → isAccountDeactivated(body):
      a custom keyword anywhere in the body   [substring match]
      or a built-in keyword outside quotes, in a body that is not an HTML page
  → match?
      → connection testStatus = "banned"      (permanent — 1-year cooldown, never auto-recovers)
      → if setting `autoDisableBannedAccounts` is on and `autoDisableBannedScope`
        includes this connection (`all`, or `subscription` for OAuth/cookie/session)
        → also isActive = false. Prepaid API keys stay active when scope is
        `subscription`.
      → connection is skipped during account selection (combo QUOTA_BLOCKING statuses)
```

- El partido es un** subcadena que no distingue entre mayúsculas y minúsculas** buscar en la respuesta** cuerpo** (`isAccountDeactivated`, `accountFallback.ts`).
- A** incorporado** La palabra clave cuenta sólo en las propias palabras del proveedor. Una página HTML proviene de un proxy o un CDN delante del proveedor, por lo que no es un veredicto. Una palabra clave cuyo error solo se repite entre comillas (`Unknown value: '...'`) tampoco lo es.** Costumbre** Las palabras clave no tienen excepción.
- La terminal `banned` permanente se activa en un cuerpo de señal prohibida en cualquier estado HTTP** excepto 408, 429 y 5xx** (un estado transitorio que solo cita una frase de prohibición no es una prohibición), a través de `markAccountUnavailable` → `checkFallbackError`. el más estrecho**`deactivated`** la etiqueta está escrita por la ruta `chatCore.ts` en línea en**HTTP 401 / 403** (clasificado a través de `classifyProviderError` → `ACCOUNT_DEACTIVATED`) cuando la conexión no tiene claves API de repuesto y la configuración anterior la desactiva. Con la configuración desactivada, o fuera de su alcance, esa ruta escribe `banned` y deja `isActive` como está. Tenga en cuenta que la ruta `markAccountUnavailable()` escribe un estado de terminal _diferente_ —**`expired`** — para la misma señal `ACCOUNT_DEACTIVATED` (a través de `resolveTerminalConnectionStatus`), por lo que la misma prohibición puede aparecer como `deactivated` o `expired` dependiendo de qué ruta manejó la respuesta. (El comentario del código anterior dice "cuando un cuerpo 401 contiene estas cadenas" — lo que subestima el comportamiento actual).
- Una conexión `banned` se excluye de la selección en todos los lugares donde se filtran los estados del terminal (`isTerminalConnectionStatus`, combo `QUOTA_BLOCKING_CONNECTION_STATUSES`).

## Alcance — qué proveedores se escanean

**Todos los proveedores.** La verificación se ejecuta en la canalización genérica de manejo de errores para que cada solicitud ascendente fallida fluya a través de —** no** Cerrado a raspadores OAuth/subscription. El estado terminal resultante es por** conexión** , no por proveedor.

Dicho esto, las _cadenas_ integradas están orientadas a proveedores subscription/OAuth con riesgo de prohibición real (ChatGPT Web Codex, Claude Web, Codex, Muse Spark, Antigravity). Un proveedor de claves API solo activará el detector si el cuerpo del error contiene literalmente una de las subcadenas.

`autoDisableBannedScope` (`all` | `subscription`, `all` predeterminado) controla si una coincidencia también invierte `isActive=false`. `subscription` significa asientos de estilo de inicio de sesión (suscripciones pagas y cuentas gratuitas, incluidas sesiones de cookies web). Todavía registra `testStatus=banned` para claves API prepagas pero las deja en el grupo de enrutamiento. El diseño duradero es una anulación por proveedor y por cuenta; la enumeración global es el primer corte.

Con `autoDisableBannedAccounts` desactivado (el valor predeterminado), o fuera del alcance, una cuenta rechazada mantiene `isActive=true`. Todavía no recibe tráfico, porque el estado `banned` por sí solo lo excluye de la selección, y la prueba periódica de estado de las credenciales lo omite: una prueba de credenciales aprobada no prueba que el upstream haya levantado el rechazo. Los trabajos en segundo plano que llaman al upstream por sí solos (sincronización de modelos, verificación de estado del modelo, pings de cuota y reactivaciones, restablecimiento de créditos, registro diario) también omiten una cuenta `banned`. Una actualización de token, una prueba de conexión fallida o un nuevo tiempo de reutilización no reemplazan el estado `banned` de una cuenta que se dejó activa.

## Palabras clave prohibidas personalizadas

Agregar o eliminar palabras clave en** Configuración → Resiliencia → Palabras clave prohibidas** (persistió como la configuración global `customBannedSignals` a través de `PATCH /api/settings`). Ellos son** añadido a** la lista incorporada — nunca es un reemplazo — y se recarga en caliente al guardar (y al iniciar) a través de `setCustomBannedSignals()`. Cada palabra clave tiene un límite de 200 caracteres; no hay límite de longitud de matriz.

**⚠ Riesgo de falso positivo — elija frases específicas.** La detección es una coincidencia de subcadena sin procesar en todo el cuerpo de la respuesta, y una coincidencia es** permanente** (Reutilización de 1 año, recuperación manual). Una palabra clave amplia puede prohibir una conexión perfectamente saludable:

- **Malo:** `quota`, `limit`, `error`, `denied` — aparecen en muchos errores transitorios.
- **Bien:** oraciones de prohibición completa, por ejemplo, `your account has been suspended for`, `account permanently banned`, `violation of our terms`.

Prefiera la frase más larga e inequívoca que el proveedor devuelva en caso de prohibición real. En caso de duda, mire primero el `lastError` de la conexión y luego agregue el texto exacto.

## Recuperar una conexión marcada

Estados terminales `banned` / `deactivated`** nunca se recupera automáticamente** (Están excluidos del tick de recuperación proactiva — solo los tiempos de reutilización `unavailable` se recuperan por sí solos). Un operador debe borrarlos explícitamente:

1. **Vuelva a probar la conexión** — el tablero** Prueba** acción (`POST /api/providers/{id}/test`); una sonda exitosa restablece `testStatus` a `active` y borra los campos de error.
2. **Volver a autenticar/editar credenciales** — para proveedores OAuth, inicie sesión nuevamente; para proveedores de claves API, guarde una clave nueva. Las rutas create/import del proveedor establecen `isActive = true`. Una actualización de token por sí sola no borra una cuenta que se dejó activa.
3. **Vuelva a habilitar la conexión** — si se desactiva automáticamente el conjunto `isActive = false` (alcance `all` o `subscription` para una conexión OAuth/cookie/session ), vuelva a activarlo después de arreglar la cuenta. Si la cuenta se dejó activada, desactívela y vuelva a activarla. De cualquier manera, la siguiente prueba periódica de credenciales puede borrar el estado, excepto en las cuentas de Kimi Coding, cuyos rechazos no se borra ninguna prueba de conexión.

No hay un botón separado para "borrar bandera de prohibición" — la recuperación se vuelve a probar, volver a autenticar o volver a habilitar, lo que coincide con la regla general de estado terminal en [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md).

## Aislamiento de comprobaciones (prueba de todos los modelos)

Un **fallo originado en una comprobación** (operaciones de prueba de todos los
modelos / comprobaciones de estado ejecutadas dentro de `runAsProbe`) nunca elimina
una conexión del grupo (#9817): se **registra para aportar visibilidad**
(`last_error`, `last_error_type`, `error_code`, `last_error_at`), pero omite
**todas** las modificaciones de enrutamiento: periodos de recuperación, estados
terminales (`banned` / `deactivated` / `credits_exhausted`), bloqueos por modelo,
el disyuntor del proveedor, la caché de cuota de 5 minutos, la actualización del
token OAuth y la desactivación automática. Solo un fallo en la ruta de una solicitud
real provoca la desactivación. El error registrado es lo que permite que una cuenta
marcada sea visible en el panel mientras sigue atendiendo tráfico.

El único punto de decisión es `shouldIsolateProbeFailures()`
(`src/shared/utils/probeOrigin.ts`), que consulta **cada** ubicación que podría
modificar el estado de enrutamiento a partir de un fallo originado en una
comprobación:

- `markAccountUnavailable` (`auth.ts`) — solo registro (texto sin procesar de
  `lastError`, `lastErrorType`, `errorCode`, `lastErrorAt`; deliberadamente
  **sin** `backoffLevel`, ya que activaría la reducción automática durante la
  selección y borraría el registro)
- `maybeAutoDisableBannedAccount` — sin desactivación automática
- `chatCore` — FORBIDDEN, ACCOUNT_DEACTIVATED, QUOTA_EXHAUSTED (solo registro,
  sin estado terminal `credits_exhausted`), GEO_BLOCKED (sin exclusión de 24 h),
  MODEL_NOT_FOUND (sin `lockModel`), la conmutación por error mediante rotación
  de cuenta ante el 429 de codex (sin `markCodexScopeRateLimited`, sin
  `rate_limited_until` persistido, sin borrar la afinidad de sesión),
  `persistCodexQuotaState` (sin escritura del estado de cuota ni invalidación
  de la caché), `recordKeyHealthStatus` (el rotador de estado de claves permanece
  intacto)
- Actualización de OAuth — tanto la actualización proactiva en la base del ejecutor
  (`base.ts` `execute()`, sin consumir la rotación del token de actualización)
  como la ruta reactiva para 401/403 en `chatCore` (sin desactivación por `expired`)
- `chat.ts` — el disyuntor del proveedor y la caché de cuota de 5 minutos
  (`markAccountExhaustedFrom429`) nunca se degradan

El error registrado es lo que permite que una cuenta marcada sea visible en el panel
mientras sigue atendiendo tráfico. Nota: el registro de la comprobación almacena el
texto de error **sin procesar** (sin recortar), a diferencia del truncamiento
`slice(0,100)` de la ruta real.

Los operadores que utilicen la prueba de todos los modelos como herramienta de
mantenimiento pueden restaurar el comportamiento histórico (la comprobación cuenta
como una generación real) mediante cualquiera de estas opciones:

- el ajuste `probeCanDisable` (`POST /api/settings` con
  `{"probeCanDisable": true}`, o una edición directa de la base de datos
  `key_value`), o
- el indicador de funcionalidad **`PROBE_CAN_DISABLE=true`** (variable de entorno
  o anulación en la base de datos; prevalece sobre el ajuste).

Mecanismo de seguridad: si la consulta del indicador o de los ajustes produce una
excepción, el aislamiento permanece ACTIVADO.

## Archivos fuente

| Aspecto                                                       | Archivo                                                                                                       |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Tablas de señales + coincidencia                              | `open-sse/services/accountFallback.ts`                                                                        |
| Finalización / persistencia                                   | `src/sse/services/auth.ts` (`markAccountUnavailable`, `resolveTerminalConnectionStatus`, `clearAccountError`) |
| Ámbito de desactivación automática                            | `src/shared/utils/autoDisableBanned.ts`, `src/sse/services/autoDisableBannedAccount.ts`                       |
| Clasificación en línea                                        | `open-sse/handlers/chatCore.ts`, `open-sse/services/errorClassifier.ts`                                       |
| Exclusión de recuperación del estado terminal                 | `src/lib/quota/connectionRecovery.ts`                                                                         |
| Carga en tiempo de ejecución de palabras clave personalizadas | `src/lib/config/runtimeSettings.ts` (`setCustomBannedSignals`)                                                |
| Interfaz de configuración                                     | `src/app/(dashboard)/dashboard/settings/components/SecurityTab.tsx`                                           |
